---
title: "Agent Skills"
summary: "Pastas com instruções, scripts e recursos que um agente carrega somente quando a tarefa exige."
---

## O que é

Uma *skill* é uma pasta com um arquivo `SKILL.md` (nome, descrição e instruções) e, opcionalmente, scripts ou modelos. O agente lê primeiro apenas a descrição e carrega o restante quando decide que a skill se aplica.

## Para que serve

- Ensinar a um agente um procedimento da sua equipe (por exemplo, como revisar um PR) sem repeti-lo em cada conversa.
- Economizar contexto: as instruções detalhadas só entram quando são necessárias.

## Exemplo

Este mesmo repositório tem a skill `review-pr` em `.claude/skills/`, que orienta a revisão de mudanças com base em uma lista de riscos.

## Limitações

- Se a descrição for vaga, o agente pode não ativá-la ou ativá-la em excesso.
- Uma skill com scripts executa código: convém usar apenas skills de fontes confiáveis.
