---
title: Agent Skills
summary: Carpetas con instrucciones, scripts y recursos que un agente carga solo cuando la tarea las necesita.
category: agentes
status: en-adopcion
updated: 2026-12-10
sources:
  - { label: "Especificación abierta de Agent Skills", url: "https://agentskills.io" }
  - { label: "Documentación de Agent Skills (Anthropic)", url: "https://platform.claude.com/docs/en/agents-and-tools/agent-skills/overview" }
related: [agentes-ia, mcp, ventana-de-contexto]
---

## Qué es

Una *skill* es una carpeta con un archivo `SKILL.md` (nombre, descripción e instrucciones) y, opcionalmente, scripts o plantillas. El agente lee primero solo la descripción y carga el resto cuando decide que la skill aplica.

## Para qué sirve

- Enseñarle a un agente un procedimiento de tu equipo (por ejemplo, cómo revisar un PR) sin repetirlo en cada conversación.
- Ahorrar contexto: las instrucciones detalladas entran solo cuando hacen falta.

## Ejemplo

Este mismo repositorio tiene la skill `review-pr` en `.claude/skills/`, que guía la revisión de cambios contra una lista de riesgos.

## Limitaciones

- Si la descripción es vaga, el agente puede no activarla o activarla de más.
- Una skill con scripts ejecuta código: conviene usar solo skills de fuentes confiables.
