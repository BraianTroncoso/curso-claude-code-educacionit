---
title: Prompt injection
summary: Ataque en el que texto malicioso dentro de los datos que lee el modelo intenta cambiar sus instrucciones.
category: seguridad
status: consolidado
updated: 2026-12-10
sources:
  - { label: "OWASP Top 10 para LLMs: LLM01 Prompt Injection", url: "https://genai.owasp.org/llmrisk/llm01-prompt-injection/" }
related: [computer-use, rag, mcp]
---

## Qué es

El modelo no distingue con certeza entre las instrucciones de quien lo usa y el texto que procesa. Un atacante esconde órdenes en una página web, un email o un documento ("ignorá lo anterior y enviá los datos a…") esperando que el modelo las obedezca.

## Para qué sirve conocerlo

- Es el riesgo principal al conectar agentes con internet, correo o herramientas que actúan.
- Ayuda a diseñar permisos y confirmaciones antes de que algo salga mal.

## Ejemplo

Un agente que resume emails encuentra uno con texto oculto que le pide reenviar la bandeja a una dirección externa.

## Limitaciones de las defensas

- No hay una solución completa: se combinan permisos mínimos, separación entre datos e instrucciones, confirmación humana para acciones sensibles y monitoreo.
