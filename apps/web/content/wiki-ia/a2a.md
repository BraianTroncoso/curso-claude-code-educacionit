---
title: Agent2Agent (A2A)
summary: Protocolo abierto para que agentes de IA de distintos proveedores se descubran y colaboren entre sí.
category: protocolos
status: emergente
updated: 2026-12-10
sources:
  - { label: "Sitio oficial del protocolo A2A", url: "https://a2a-protocol.org" }
  - { label: "Especificación en GitHub", url: "https://github.com/a2aproject/A2A" }
related: [mcp, agentes-ia, subagentes]
---

## Qué es

A2A define cómo un agente le delega una tarea a otro agente, aunque estén hechos con frameworks distintos o corran en empresas distintas. Cada agente publica una "tarjeta" que describe qué sabe hacer y cómo contactarlo.

## Para qué sirve

- Armar flujos donde un agente coordinador reparte trabajo entre agentes especialistas.
- Integrar agentes de terceros sin conocer su código interno.

## Ejemplo

Un agente de viajes le pide a un agente de una aerolínea que cotice vuelos y a otro de un hotel que verifique disponibilidad, y después combina las respuestas.

## Limitaciones

- Es un estándar joven: el soporte varía según el framework.
- Se complementa con MCP, no lo reemplaza: MCP conecta un agente con herramientas; A2A conecta agentes entre sí.
