---
title: Model Context Protocol (MCP)
summary: Estándar abierto para conectar modelos de IA con herramientas, archivos y datos externos de forma uniforme.
category: protocolos
status: en-adopcion
updated: 2026-12-10
sources:
  - { label: "Sitio oficial de MCP", url: "https://modelcontextprotocol.io" }
  - { label: "Especificación y SDKs en GitHub", url: "https://github.com/modelcontextprotocol" }
related: [a2a, agent-skills, agentes-ia]
---

## Qué es

MCP es un protocolo abierto que define cómo una aplicación de IA (el *cliente*) se conecta con *servidores* que exponen herramientas, recursos y prompts. Se lo suele comparar con un "USB-C para la IA": una sola forma de enchufar el modelo a muchos sistemas.

## Para qué sirve

- Darle a un asistente acceso a tu base de datos, tu repositorio o tu calendario sin escribir una integración distinta para cada modelo.
- Reutilizar el mismo servidor desde distintos clientes compatibles (asistentes de código, apps de escritorio, agentes propios).

## Ejemplo

Un servidor MCP de GitHub expone herramientas como "listar issues" o "crear pull request". El asistente las descubre al conectarse y las llama cuando la tarea lo necesita.

## Limitaciones

- Cada servidor que conectás amplía lo que el modelo puede hacer: hay que revisar permisos y origen antes de instalarlo.
- Expone herramientas, pero no decide cuándo conviene usarlas; eso sigue dependiendo del modelo y del diseño del agente.
