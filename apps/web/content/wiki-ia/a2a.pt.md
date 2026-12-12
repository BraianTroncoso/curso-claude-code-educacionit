---
title: "Agent2Agent (A2A)"
summary: "Protocolo aberto para que agentes de IA de diferentes fornecedores se descubram e colaborem entre si."
---

## O que é

O A2A define como um agente delega uma tarefa a outro, mesmo que sejam feitos com frameworks diferentes ou rodem em empresas diferentes. Cada agente publica um "cartão" que descreve o que sabe fazer e como contatá-lo.

## Para que serve

- Montar fluxos em que um agente coordenador distribui trabalho entre agentes especialistas.
- Integrar agentes de terceiros sem conhecer seu código interno.

## Exemplo

Um agente de viagens pede a um agente de uma companhia aérea que cote voos e a outro de um hotel que verifique disponibilidade, e depois combina as respostas.

## Limitações

- É um padrão jovem: o suporte varia conforme o framework.
- Complementa o MCP, não o substitui: o MCP conecta um agente a ferramentas; o A2A conecta agentes entre si.
