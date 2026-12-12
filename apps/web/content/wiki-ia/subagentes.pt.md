---
title: "Subagentes"
summary: "Agentes auxiliares que recebem parte da tarefa com seu próprio contexto e devolvem apenas o resultado."
---

## O que é

Um agente principal delega uma subtarefa a outro agente com instruções e ferramentas próprias. O subagente trabalha em uma janela de contexto separada e devolve um resumo.

## Para que serve

- Manter limpo o contexto do agente principal em tarefas longas.
- Especializar: um subagente revisa segurança, outro escreve testes.
- Paralelizar buscas ou análises independentes.

## Exemplo

Este repositório define subagentes em `.claude/agents/`, como o `content-reviewer`, que revisa textos visíveis sem poder editar arquivos.

## Limitações

- O subagente não vê toda a conversa: é preciso dar a ele um encargo claro e completo.
- Mais agentes implica mais consumo de tokens.
