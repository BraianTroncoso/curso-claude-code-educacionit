---
title: Subagentes
summary: Agentes auxiliares que reciben una parte de la tarea con su propio contexto y devuelven solo el resultado.
category: agentes
status: en-adopcion
updated: 2026-12-10
sources:
  - { label: "Subagentes en Claude Code", url: "https://code.claude.com/docs/en/sub-agents" }
  - { label: "Agents SDK de OpenAI: handoffs", url: "https://openai.github.io/openai-agents-python/handoffs/" }
related: [agentes-ia, a2a, ventana-de-contexto]
---

## Qué es

Un agente principal delega una subtarea a otro agente con instrucciones y herramientas propias. El subagente trabaja en una ventana de contexto separada y devuelve un resumen.

## Para qué sirve

- Mantener limpio el contexto del agente principal en tareas largas.
- Especializar: un subagente revisa seguridad, otro escribe tests.
- Paralelizar búsquedas o análisis independientes.

## Ejemplo

Este repositorio define subagentes en `.claude/agents/`, como `content-reviewer`, que revisa textos visibles sin poder editar archivos.

## Limitaciones

- El subagente no ve toda la conversación: hay que darle un encargo claro y completo.
- Más agentes implica más consumo de tokens.
