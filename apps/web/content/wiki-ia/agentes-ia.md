---
title: Agentes de IA
summary: Sistemas donde un modelo decide por sí mismo qué pasos dar y qué herramientas usar para cumplir un objetivo.
category: agentes
status: en-adopcion
updated: 2026-12-10
sources:
  - { label: "Building effective agents (Anthropic)", url: "https://www.anthropic.com/research/building-effective-agents" }
  - { label: "Guía de agentes (OpenAI)", url: "https://developers.openai.com/api/docs/guides/agents" }
related: [subagentes, mcp, computer-use]
---

## Qué es

Un agente es un modelo de lenguaje que trabaja en bucle: piensa, llama a una herramienta, mira el resultado y decide el próximo paso, hasta terminar la tarea. A diferencia de un *workflow* fijo, el camino no está escrito de antemano.

## Para qué sirve

- Tareas abiertas con muchos pasos: investigar, programar, analizar datos.
- Automatizar procesos donde las reglas fijas no alcanzan.

## Ejemplo

Un asistente de código recibe "arreglá el test que falla": lee el error, abre los archivos, edita, vuelve a correr los tests y repite hasta que pasan.

## Limitaciones

- Son más caros y lentos que una llamada única al modelo.
- Pueden equivocarse en cadena; conviene darles herramientas acotadas y puntos de control humanos.
- Muchas veces un workflow simple resuelve el problema mejor que un agente.
