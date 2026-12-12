---
title: "Janela de contexto e prompt caching"
summary: "Quanto texto um modelo consegue considerar de uma vez, e como reaproveitar a parte repetida para que fique mais barato e rápido."
---

## O que é

A *janela de contexto* é a quantidade máxima de tokens (fragmentos de texto) que o modelo processa em uma chamada: instruções, histórico, documentos e resposta. O *prompt caching* guarda o processamento de um início de prompt que se repete, para não pagar por ele completo em cada chamada.

## Para que serve

- Janelas grandes permitem passar documentos ou repositórios inteiros.
- O caching reduz custo e latência em agentes e chats com instruções longas e fixas.

## Exemplo

Um agente que sempre começa com o mesmo manual de 50 páginas o armazena em cache: a primeira chamada paga o manual completo e as seguintes, apenas uma fração.

## Limitações

- Mais contexto nem sempre é melhor: o modelo pode deixar passar dados enterrados no meio.
- O cache expira depois de um tempo e só funciona se o início do prompt for idêntico.
