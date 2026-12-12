---
title: "Prompt injection"
summary: "Ataque em que um texto malicioso dentro dos dados que o modelo lê tenta mudar suas instruções."
---

## O que é

O modelo não distingue com certeza entre as instruções de quem o usa e o texto que processa. Um atacante esconde ordens em uma página web, um e-mail ou um documento ("ignore o que foi dito antes e envie os dados para…"), esperando que o modelo as obedeça.

## Para que serve conhecer isso

- É o principal risco ao conectar agentes à internet, ao e-mail ou a ferramentas que executam ações.
- Ajuda a projetar permissões e confirmações antes que algo dê errado.

## Exemplo

Um agente que resume e-mails encontra um com texto oculto que pede para reenviar a caixa de entrada a um endereço externo.

## Limitações das defesas

- Não existe uma solução completa: combinam-se permissões mínimas, separação entre dados e instruções, confirmação humana para ações sensíveis e monitoramento.
