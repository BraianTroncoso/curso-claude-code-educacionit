---
title: "Model Context Protocol (MCP)"
summary: "Padrão aberto para conectar modelos de IA a ferramentas, arquivos e dados externos de forma uniforme."
---

## O que é

O MCP é um protocolo aberto que define como uma aplicação de IA (o *cliente*) se conecta a *servidores* que expõem ferramentas, recursos e prompts. Costuma ser comparado a um "USB-C para a IA": uma única forma de conectar o modelo a muitos sistemas.

## Para que serve

- Dar a um assistente acesso ao seu banco de dados, ao seu repositório ou à sua agenda sem escrever uma integração diferente para cada modelo.
- Reutilizar o mesmo servidor a partir de diferentes clientes compatíveis (assistentes de código, apps de desktop, agentes próprios).

## Exemplo

Um servidor MCP do GitHub expõe ferramentas como "listar issues" ou "criar pull request". O assistente as descobre ao se conectar e as chama quando a tarefa exige.

## Limitações

- Cada servidor que você conecta amplia o que o modelo pode fazer: é preciso revisar permissões e origem antes de instalá-lo.
- Expõe ferramentas, mas não decide quando convém usá-las; isso ainda depende do modelo e do design do agente.
