---
title: "RAG (Retrieval-Augmented Generation)"
summary: "Técnica que busca informação relevante nos seus documentos e a passa para o modelo antes de ele responder."
---

## O que é

O RAG combina duas etapas: primeiro *recuperar* os trechos de documentos mais relevantes para a pergunta e depois *gerar* a resposta usando esses trechos como contexto.

## Para que serve

- Responder sobre informações próprias ou recentes que o modelo não viu durante o treinamento.
- Reduzir respostas inventadas e conseguir citar de onde saiu cada dado.

## Exemplo

Um chatbot de suporte busca nos manuais da empresa os três parágrafos mais parecidos com a consulta e responde a partir deles.

## Limitações

- Se a busca trouxer trechos ruins, a resposta também será ruim.
- Exige manter o índice de documentos atualizado.
- Com janelas de contexto grandes, às vezes basta passar os documentos completos.
