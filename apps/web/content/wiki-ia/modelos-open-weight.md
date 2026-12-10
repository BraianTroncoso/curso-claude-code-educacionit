---
title: Modelos open-weight
summary: Modelos cuyos pesos se pueden descargar para correrlos en infraestructura propia y adaptarlos.
category: modelos
status: consolidado
updated: 2026-12-10
sources:
  - { label: "Documentación de modelos en Hugging Face", url: "https://huggingface.co/docs/hub/models" }
  - { label: "Definición de IA de código abierto (OSI)", url: "https://opensource.org/ai/open-source-ai-definition" }
related: [modelos-de-razonamiento, embeddings]
---

## Qué es

Un modelo *open-weight* publica sus pesos (los parámetros entrenados) para que cualquiera los descargue y ejecute. No siempre es "código abierto" en sentido estricto: la licencia puede limitar usos y los datos de entrenamiento suelen no publicarse.

## Para qué sirve

- Mantener los datos dentro de la empresa o trabajar sin conexión.
- Ajustar el modelo (*fine-tuning*) a un dominio propio.
- Controlar costos a gran escala.

## Ejemplo

Un equipo descarga un modelo desde Hugging Face y lo sirve en sus propios servidores para clasificar documentos internos que no pueden salir de la red.

## Limitaciones

- Correr modelos grandes requiere GPUs y conocimiento de operación.
- Hay que leer la licencia de cada modelo antes de usarlo comercialmente.
