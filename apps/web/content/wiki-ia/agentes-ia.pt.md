---
title: "Agentes de IA"
summary: "Sistemas em que um modelo decide por conta própria quais passos dar e quais ferramentas usar para cumprir um objetivo."
---

## O que é

Um agente é um modelo de linguagem que trabalha em loop: pensa, chama uma ferramenta, observa o resultado e decide o próximo passo, até concluir a tarefa. Diferente de um *workflow* fixo, o caminho não está escrito de antemão.

## Para que serve

- Tarefas abertas com muitas etapas: pesquisar, programar, analisar dados.
- Automatizar processos em que regras fixas não são suficientes.

## Exemplo

Um assistente de código recebe a tarefa "corrija o teste que está falhando": lê o erro, abre os arquivos, edita, roda os testes de novo e repete até que passem.

## Limitações

- São mais caros e lentos do que uma única chamada ao modelo.
- Podem errar em cadeia; convém dar a eles ferramentas limitadas e pontos de controle humanos.
- Muitas vezes um workflow simples resolve o problema melhor do que um agente.
