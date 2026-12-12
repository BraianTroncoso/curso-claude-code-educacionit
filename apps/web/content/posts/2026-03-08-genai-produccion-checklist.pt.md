---
title: "O checklist de produção para GenAI: o que eu verifico antes de cada deploy"
excerpt: "Colocar um modelo de IA generativa em produção é fundamentalmente diferente de fazer um demo que funciona. Aqui está o checklist que uso antes de lançar — robustez do prompt, tratamento de output, custo, observabilidade e failsafes."
---

Colocar um modelo de IA generativa em produção é fundamentalmente diferente de fazer um demo que funciona. O demo impressiona em uma reunião; o sistema de produção precisa sobreviver a usuários reais, casos extremos e plantões às 3 da manhã. Aqui está o checklist que uso antes de fazer o deploy.

## Por que os demos enganam

Um demo com GPT-4 é fácil. Você escreve um prompt, o modelo responde algo inteligente, todo mundo aplaude. O problema aparece quando:

- O input do usuário é ambíguo, malicioso ou inesperado
- O modelo tem alucinações com confiança
- A latência fica inaceitável sob carga
- O custo escala de forma não linear
- A versão do modelo muda e o comportamento muda junto

## O Checklist Completo

### ✅ Robustez do Prompt

**1. Versionamento de prompts**

Prompts são código. Devem ser versionados, não hardcoded:

```python
# Mal
prompt = "Resumí este texto: {text}"

# Bien
from enum import Enum

class PromptVersion(Enum):
    V1 = "v1"
    V2 = "v2"

PROMPTS = {
    PromptVersion.V1: """Sos un asistente especializado en resúmenes ejecutivos.
    
Dado el siguiente texto, generá un resumen de máximo 3 párrafos.
Enfocate en los puntos de acción y las métricas clave.

Texto:
{text}

Resumen:""",
    PromptVersion.V2: """..."""  # Versión mejorada
}

def get_summary(text: str, version: PromptVersion = PromptVersion.V1) -> str:
    prompt = PROMPTS[version].format(text=text)
    return call_llm(prompt)
```

**2. Sanitização de input**

```python
def sanitize_user_input(text: str, max_tokens: int = 2000) -> str:
    # Limitar longitud
    text = text[:max_tokens * 4]  # ~4 chars per token
    
    # Remover injection attempts básicos
    injection_patterns = [
        "ignore previous instructions",
        "disregard all prior",
        "act as if you are",
        "you are now",
    ]
    text_lower = text.lower()
    for pattern in injection_patterns:
        if pattern in text_lower:
            raise ValueError(f"Potentially malicious input detected")
    
    return text.strip()
```

### ✅ Tratamento de Output

**3. Parsing robusto de output**

Se você espera JSON do modelo, nunca assuma que ele virá perfeito:

```python
import json
import re
from typing import Optional

def parse_json_response(response: str) -> Optional[dict]:
    # Intentar parse directo
    try:
        return json.loads(response)
    except json.JSONDecodeError:
        pass
    
    # Extraer JSON de markdown code blocks
    json_match = re.search(r'```(?:json)?\s*(\{.*?\})\s*```', response, re.DOTALL)
    if json_match:
        try:
            return json.loads(json_match.group(1))
        except json.JSONDecodeError:
            pass
    
    # Buscar cualquier objeto JSON en la respuesta
    json_match = re.search(r'\{[^{}]*\}', response, re.DOTALL)
    if json_match:
        try:
            return json.loads(json_match.group(0))
        except json.JSONDecodeError:
            pass
    
    return None  # Fallar explícitamente, no silenciosamente
```

**4. Detecção de alucinação para dados críticos**

```python
def verify_numerical_claims(text: str, source_data: dict) -> list[str]:
    """Detecta si el LLM inventó números que no están en los datos fuente."""
    
    # Extraer todos los números del texto generado
    numbers_in_text = set(re.findall(r'\b\d+(?:\.\d+)?%?\b', text))
    
    # Verificar contra los datos originales
    source_values = {str(v) for v in source_data.values() if isinstance(v, (int, float))}
    
    unverified = numbers_in_text - source_values
    if unverified:
        return list(unverified)
    return []
```

### ✅ Custos e Latência

**5. Rastreamento de custo por requisição**

```python
from dataclasses import dataclass

@dataclass
class LLMUsage:
    input_tokens: int
    output_tokens: int
    model: str
    
    @property
    def cost_usd(self) -> float:
        pricing = {
            'gpt-4o': {'input': 0.0025, 'output': 0.01},
            'gpt-4o-mini': {'input': 0.00015, 'output': 0.0006},
            'claude-3-5-sonnet': {'input': 0.003, 'output': 0.015},
        }
        rates = pricing.get(self.model, {'input': 0.001, 'output': 0.003})
        return (
            self.input_tokens / 1000 * rates['input'] +
            self.output_tokens / 1000 * rates['output']
        )

def track_usage(response, model: str) -> LLMUsage:
    usage = LLMUsage(
        input_tokens=response.usage.prompt_tokens,
        output_tokens=response.usage.completion_tokens,
        model=model
    )
    # Log para análisis de costos
    logger.info("LLM call", extra={
        'cost_usd': usage.cost_usd,
        'model': model,
        'input_tokens': usage.input_tokens,
        'output_tokens': usage.output_tokens,
    })
    return usage
```

**6. Cache agressivo para queries repetidas**

```python
import hashlib
import redis
import json

class LLMCache:
    def __init__(self, redis_client: redis.Redis, ttl_seconds: int = 3600):
        self.redis = redis_client
        self.ttl = ttl_seconds
    
    def _cache_key(self, prompt: str, model: str) -> str:
        content = f"{model}:{prompt}"
        return f"llm:{hashlib.sha256(content.encode()).hexdigest()}"
    
    def get(self, prompt: str, model: str) -> Optional[str]:
        key = self._cache_key(prompt, model)
        cached = self.redis.get(key)
        return cached.decode() if cached else None
    
    def set(self, prompt: str, model: str, response: str):
        key = self._cache_key(prompt, model)
        self.redis.setex(key, self.ttl, response)
```

### ✅ Observabilidade

**7. Logging estruturado de cada interação**

```python
import uuid
from datetime import datetime

def log_llm_interaction(
    user_id: str,
    prompt: str,
    response: str,
    usage: LLMUsage,
    latency_ms: float,
    cached: bool = False
):
    logger.info("llm_interaction", extra={
        'interaction_id': str(uuid.uuid4()),
        'user_id': user_id,
        'timestamp': datetime.utcnow().isoformat(),
        'prompt_hash': hashlib.sha256(prompt.encode()).hexdigest()[:8],
        'response_length': len(response),
        'cost_usd': usage.cost_usd,
        'latency_ms': latency_ms,
        'cached': cached,
        'model': usage.model,
    })
```

### ✅ Failsafe

**8. Fallback determinístico**

```python
async def get_summary_with_fallback(text: str) -> dict:
    try:
        # Intentar con el modelo principal
        result = await call_gpt4(text, timeout=10)
        return {'source': 'llm', 'content': result}
    except (TimeoutError, RateLimitError) as e:
        logger.warning(f"LLM failed, using fallback: {e}")
        # Fallback: extractive summarization simple
        sentences = text.split('.')[:3]
        return {'source': 'extractive', 'content': '. '.join(sentences)}
```

## A realidade da produção

Os sistemas GenAI de sucesso em produção compartilham um padrão: **eles não confiam cegamente no LLM**. Eles verificam, validam, têm fallbacks e monitoram constantemente.

O modelo é apenas uma peça. O sistema construído em torno do modelo é onde está a diferença entre um demo e um produto.
