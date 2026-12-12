---
title: "Claude Code"
summary: "A CLI agêntica da Anthropic para programar — lê seu repositório, edita arquivos, executa comandos e abre PRs a partir do terminal, do editor ou do navegador."
---

## O que é

Um assistente de código que roda no seu terminal (também como extensão de VS Code/JetBrains, app de desktop ou no navegador) e entende todo o seu repositório, não apenas o arquivo aberto.

## Para que serve

- Escrever features, corrigir bugs e escrever testes descrevendo a tarefa em linguagem natural.
- Trabalhar diretamente com o git: colocar mudanças em stage, escrever commits e abrir pull requests.
- Conectar-se às suas ferramentas via MCP (Jira, Slack, Google Drive) e automatizar tarefas repetitivas com skills, hooks e tarefas agendadas.

## Como começar

```
curl -fsSL https://claude.ai/install.sh | bash
```

Depois, dê `cd` no seu projeto e execute `claude`. Este mesmo repositório é construído e mantido com o Claude Code — você está vendo isso em ação em cada aula.

## Limitações

- A maioria dos usos exige uma assinatura paga do Claude (ou acesso via API).
- Como todo agente, convém revisar os diffs antes de aceitá-los em mudanças sensíveis.
