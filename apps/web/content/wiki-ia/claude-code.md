---
title: Claude Code
summary: La CLI agéntica de Anthropic para programar — lee tu repo, edita archivos, corre comandos y abre PRs desde la terminal, el editor o el navegador.
category: mundo-claude
status: en-adopcion
updated: 2026-12-11
sources:
  - { label: "Documentación oficial de Claude Code", url: "https://code.claude.com/docs/en/overview" }
  - { label: "Código y changelog en GitHub", url: "https://github.com/anthropics/claude-code" }
related: [mcp, agent-skills, subagentes]
---

## Qué es

Un asistente de código que corre en tu terminal (también como extensión de VS Code/JetBrains, app de escritorio o en el navegador) y entiende todo tu repositorio, no solo el archivo abierto.

## Para qué sirve

- Escribir features, arreglar bugs y escribir tests describiendo la tarea en lenguaje natural.
- Trabajar directo con git: stagear cambios, escribir commits y abrir pull requests.
- Conectarse a tus herramientas vía MCP (Jira, Slack, Google Drive) y automatizar tareas repetitivas con skills, hooks y tareas programadas.

## Cómo empezar

```
curl -fsSL https://claude.ai/install.sh | bash
```

Después, `cd` a tu proyecto y corré `claude`. Este mismo repositorio se construye y mantiene con Claude Code — lo estás viendo en acción en cada clase.

## Limitaciones

- La mayoría de los usos requiere una suscripción paga de Claude (o acceso vía API).
- Como todo agente, conviene revisar los diffs antes de aceptarlos en cambios sensibles.
