---
title: "Embeddings e bancos vetoriais"
summary: "Representações numéricas do significado de um texto que permitem buscar por similaridade em vez de por palavras exatas."
---

## O que é

Um *embedding* é uma lista de números (um vetor) que resume o significado de um texto. Textos com significado parecido ficam próximos entre si. Um *banco vetorial* armazena esses vetores e encontra rapidamente os mais próximos de uma consulta.

## Para que serve

- Busca semântica: "como troco minha senha" encontra "redefinir senha".
- É a base da etapa de recuperação em RAG, recomendações e detecção de duplicados.

## Exemplo

Com a extensão `pgvector`, uma tabela do Postgres armazena o embedding de cada artigo, e uma consulta ordena os resultados pela distância ao embedding da pergunta.

## Limitações

- Os vetores de um modelo de embeddings não funcionam com outro: trocar de modelo obriga a recalcular tudo.
- Para nomes próprios ou códigos exatos, a busca por palavras-chave costuma funcionar melhor; muitos sistemas combinam as duas.
