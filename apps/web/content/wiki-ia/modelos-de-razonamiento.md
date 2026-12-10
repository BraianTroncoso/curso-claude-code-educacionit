---
title: Modelos de razonamiento
summary: Modelos que dedican tokens a "pensar" paso a paso antes de responder, mejorando en problemas difíciles.
category: modelos
status: consolidado
updated: 2026-12-10
sources:
  - { label: "Guía de modelos de razonamiento (OpenAI)", url: "https://developers.openai.com/api/docs/guides/reasoning" }
  - { label: "Extended thinking (Anthropic)", url: "https://platform.claude.com/docs/en/build-with-claude/extended-thinking" }
related: [agentes-ia, ventana-de-contexto, modelos-open-weight]
---

## Qué es

Antes de dar la respuesta final, el modelo genera un razonamiento interno: plantea el problema, prueba caminos y verifica. Muchos proveedores permiten regular cuánto "esfuerzo" o presupuesto de pensamiento usar.

## Para qué sirve

- Matemática, programación, planificación y análisis con varios pasos.
- Tareas de agentes donde conviene pensar antes de actuar.

## Ejemplo

Ante un bug difícil, el modelo repasa hipótesis y descarta las que no encajan con el error antes de proponer el arreglo.

## Limitaciones

- Más pensamiento implica más tokens: mayor costo y demora.
- Para tareas simples (resumir, clasificar) no suele aportar.
