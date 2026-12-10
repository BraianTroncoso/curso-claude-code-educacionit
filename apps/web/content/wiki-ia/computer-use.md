---
title: Computer use y agentes de navegador
summary: Modelos que operan una computadora o un navegador mirando capturas de pantalla y usando mouse y teclado.
category: herramientas
status: emergente
updated: 2026-12-10
sources:
  - { label: "Herramienta de computer use (Anthropic)", url: "https://platform.claude.com/docs/en/agents-and-tools/tool-use/computer-use-tool" }
  - { label: "Computer use (OpenAI)", url: "https://developers.openai.com/api/docs/guides/tools-computer-use" }
related: [agentes-ia, prompt-injection]
---

## Qué es

En lugar de usar una API, el modelo "ve" la pantalla mediante capturas y responde con acciones: hacer clic en una coordenada, escribir texto, hacer scroll. Así puede usar aplicaciones que no tienen integración.

## Para qué sirve

- Automatizar tareas en sistemas viejos o sitios web sin API.
- Probar interfaces de punta a punta como lo haría una persona.

## Ejemplo

Un agente completa un formulario de carga de datos en un sistema interno, copiando los valores de una planilla.

## Limitaciones

- Es más lento y frágil que una API: un cambio de diseño puede romperlo.
- Leer páginas web lo expone a *prompt injection*; conviene usarlo en entornos aislados y confirmar las acciones sensibles.
