---
title: RAG (Retrieval-Augmented Generation)
summary: Técnica que busca información relevante en tus documentos y se la pasa al modelo antes de que responda.
category: datos-rag
status: consolidado
updated: 2026-12-10
sources:
  - { label: "Paper original de RAG (Lewis et al., 2020)", url: "https://arxiv.org/abs/2005.11401" }
  - { label: "Contextual Retrieval (Anthropic)", url: "https://www.anthropic.com/research/contextual-retrieval" }
related: [embeddings, ventana-de-contexto, prompt-injection]
---

## Qué es

RAG combina dos pasos: primero *recuperar* los fragmentos de documentos más relevantes para la pregunta y después *generar* la respuesta usando esos fragmentos como contexto.

## Para qué sirve

- Responder sobre información propia o reciente que el modelo no vio al entrenarse.
- Reducir respuestas inventadas y poder citar de dónde salió cada dato.

## Ejemplo

Un chatbot de soporte busca en los manuales de la empresa los tres párrafos más parecidos a la consulta y responde a partir de ellos.

## Limitaciones

- Si la búsqueda trae fragmentos malos, la respuesta también será mala.
- Requiere mantener actualizado el índice de documentos.
- Con ventanas de contexto grandes, a veces alcanza con pasar los documentos completos.
