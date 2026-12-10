---
title: Ventana de contexto y prompt caching
summary: Cuánto texto puede considerar un modelo a la vez, y cómo reutilizar la parte repetida para que sea más barato y rápido.
category: modelos
status: consolidado
updated: 2026-12-10
sources:
  - { label: "Prompt caching (Anthropic)", url: "https://platform.claude.com/docs/en/build-with-claude/prompt-caching" }
  - { label: "Prompt caching (OpenAI)", url: "https://developers.openai.com/api/docs/guides/prompt-caching" }
related: [rag, agent-skills, subagentes]
---

## Qué es

La *ventana de contexto* es la cantidad máxima de tokens (fragmentos de texto) que el modelo procesa en una llamada: instrucciones, historial, documentos y respuesta. El *prompt caching* guarda el procesamiento de un comienzo de prompt que se repite para no pagarlo completo en cada llamada.

## Para qué sirve

- Ventanas grandes permiten pasar documentos o repositorios enteros.
- El caching baja costo y latencia en agentes y chats con instrucciones largas y fijas.

## Ejemplo

Un agente que siempre empieza con el mismo manual de 50 páginas lo cachea: la primera llamada paga el manual completo y las siguientes, solo una fracción.

## Limitaciones

- Más contexto no siempre es mejor: el modelo puede pasar por alto datos enterrados en el medio.
- El caché expira después de un tiempo y solo funciona si el comienzo del prompt es idéntico.
