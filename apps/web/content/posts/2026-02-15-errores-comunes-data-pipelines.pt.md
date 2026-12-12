---
title: "7 Erros Comuns em Pipelines de Dados em Produção (e Como Evitá-los)"
excerpt: "Depois de revisar centenas de pipelines de dados em produção, os mesmos erros de design aparecem repetidamente em escala. Aqui estão os 7 mais frequentes e como corrigi-los."
---

Depois de revisar centenas de pipelines de dados em produção, os mesmos erros aparecem uma vez após a outra. Não são erros de código — são erros de design que se tornam críticos em escala. Aqui estão os 7 mais frequentes e como evitá-los.

## 1. Não tratar idempotência

O erro mais comum e mais custoso. Um pipeline idempotente pode ser executado múltiplas vezes com o mesmo resultado. Sem idempotência, um retry por falha de rede duplica dados.

**Errado:**
```python
def load_orders(orders: list[dict]):
    conn.execute("INSERT INTO orders VALUES (%s)", orders)
```

**Correto:**
```python
def load_orders(orders: list[dict]):
    conn.execute("""
        INSERT INTO orders VALUES (%s)
        ON CONFLICT (order_id) DO UPDATE SET
          status = EXCLUDED.status,
          updated_at = EXCLUDED.updated_at
    """, orders)
```

No BigQuery, use `MERGE` em vez de `INSERT`. No Spark, use `DataFrame.write.mode("overwrite")` sobre partições específicas.

## 2. Processar tudo em memória

```python
# Pipeline que falha com 10M de registros
def process_all():
    df = pd.read_sql("SELECT * FROM events", conn)  # OOM em produção
    return df.groupby('user_id')['revenue'].sum()
```

**Correção**: Chunking com generators:

```python
def process_chunked(chunk_size: int = 100_000):
    query = "SELECT * FROM events"
    
    for chunk in pd.read_sql(query, conn, chunksize=chunk_size):
        yield chunk.groupby('user_id')['revenue'].sum()

result = pd.concat(process_chunked()).groupby(level=0).sum()
```

## 3. Ignorar o fuso horário

O bug mais silencioso de todos. Os dados chegam em UTC, são processados em Buenos Aires (UTC-3), e os relatórios de "vendas do dia" ficam incorretos no período noturno.

```python
from datetime import datetime, timezone
import pytz

# Errado - datetime sem timezone
created_at = datetime.now()

# Correto - sempre UTC internamente
created_at = datetime.now(timezone.utc)

# Para exibir ao usuário final
bsas_tz = pytz.timezone('America/Argentina/Buenos_Aires')
created_at_local = created_at.astimezone(bsas_tz)
```

**Regra de ouro**: Armazenar sempre em UTC. Converter apenas na camada de apresentação.

## 4. Não versionar os schemas

Os schemas de dados mudam. Sem versionamento, um campo novo na fonte pode quebrar todos os consumidores do pipeline.

```python
# Usando Pydantic para validação de schema
from pydantic import BaseModel, validator
from typing import Optional
from datetime import datetime

class OrderEvent(BaseModel):
    order_id: str
    seller_id: int
    buyer_id: int
    gmv: float
    currency: str = "ARS"
    created_at: datetime
    # Campo novo - Optional com default para backward compatibility
    payment_method: Optional[str] = None
    
    @validator('gmv')
    def gmv_must_be_positive(cls, v):
        if v < 0:
            raise ValueError('GMV cannot be negative')
        return v

# Se o campo for obrigatório, incrementar a versão major do schema
```

## 5. Logs insuficientes para debugging

Quando um pipeline falha em produção às 3h da manhã, os logs são a única coisa que você tem.

```python
import logging
import time
from functools import wraps

logger = logging.getLogger(__name__)

def log_execution(func):
    @wraps(func)
    def wrapper(*args, **kwargs):
        start = time.time()
        logger.info(f"Starting {func.__name__}", extra={
            'function': func.__name__,
            'args_count': len(args),
        })
        try:
            result = func(*args, **kwargs)
            elapsed = time.time() - start
            logger.info(f"Completed {func.__name__}", extra={
                'function': func.__name__,
                'elapsed_seconds': round(elapsed, 2),
                'records_processed': len(result) if hasattr(result, '__len__') else 'N/A',
            })
            return result
        except Exception as e:
            logger.error(f"Failed {func.__name__}: {e}", extra={
                'function': func.__name__,
                'error_type': type(e).__name__,
            }, exc_info=True)
            raise
    return wrapper
```

## 6. Sem circuit breakers para APIs externas

Um pipeline que chama uma API externa sem retry logic com backoff pode gerar cascatas de falhas.

```python
import time
import requests
from requests.adapters import HTTPAdapter
from urllib3.util.retry import Retry

def create_robust_session() -> requests.Session:
    session = requests.Session()
    
    retry_strategy = Retry(
        total=3,
        backoff_factor=2,  # 2s, 4s, 8s entre tentativas
        status_forcelist=[429, 500, 502, 503, 504],
        allowed_methods=["GET", "POST"],
    )
    
    adapter = HTTPAdapter(max_retries=retry_strategy)
    session.mount("https://", adapter)
    session.mount("http://", adapter)
    
    return session
```

## 7. Misturar transformação com carga

O padrão ELT (Extract, Load, Transform) no BigQuery é mais robusto que ETL (Extract, Transform, Load) porque:
- Os dados brutos sempre estão disponíveis para reprocessar
- As transformações podem mudar sem precisar re-extrair
- O debugging é mais simples

```python
# Errado: ETL clássico
def etl_pipeline():
    raw = extract_from_source()
    transformed = complex_transform(raw)  # Se falhar, você perdeu os dados raw
    load_to_warehouse(transformed)

# Correto: ELT
def elt_pipeline():
    raw = extract_from_source()
    load_raw(raw)                          # Primeiro carregar dados brutos
    run_dbt_transformations()              # Transformar com dbt/SQL
```

---

Esses 7 erros não são teoria — eu os vi em código de produção de times com anos de experiência. A diferença entre um pipeline amador e um profissional está nesses detalhes.
