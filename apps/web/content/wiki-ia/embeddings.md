---
title: Embeddings y bases vectoriales
summary: Representaciones numéricas del significado de un texto que permiten buscar por similitud en lugar de por palabras exactas.
category: datos-rag
status: consolidado
updated: 2026-12-10
sources:
  - { label: "Guía de embeddings (OpenAI)", url: "https://developers.openai.com/api/docs/guides/embeddings" }
  - { label: "pgvector: búsqueda vectorial en Postgres", url: "https://github.com/pgvector/pgvector" }
related: [rag]
---

## Qué es

Un *embedding* es una lista de números (un vector) que resume el significado de un texto. Textos con significado parecido quedan cerca entre sí. Una *base vectorial* guarda esos vectores y encuentra rápido los más cercanos a una consulta.

## Para qué sirve

- Búsqueda semántica: "cómo cambio mi clave" encuentra "restablecer contraseña".
- Es la base del paso de recuperación en RAG, recomendaciones y detección de duplicados.

## Ejemplo

Con la extensión `pgvector`, una tabla de Postgres guarda el embedding de cada artículo y una consulta ordena por distancia al embedding de la pregunta.

## Limitaciones

- Los vectores de un modelo de embeddings no sirven con otro: cambiar de modelo obliga a recalcular todo.
- Para nombres propios o códigos exactos, la búsqueda por palabras clave suele funcionar mejor; muchos sistemas combinan ambas.
