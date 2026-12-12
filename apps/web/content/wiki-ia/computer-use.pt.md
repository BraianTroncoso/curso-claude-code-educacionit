---
title: "Computer use e agentes de navegador"
summary: "Modelos que operam um computador ou um navegador olhando capturas de tela e usando mouse e teclado."
---

## O que é

Em vez de usar uma API, o modelo "vê" a tela por meio de capturas de tela e responde com ações: clicar em uma coordenada, digitar texto, rolar a página. Assim consegue usar aplicações que não têm integração.

## Para que serve

- Automatizar tarefas em sistemas antigos ou sites sem API.
- Testar interfaces de ponta a ponta como uma pessoa faria.

## Exemplo

Um agente preenche um formulário de carregamento de dados em um sistema interno, copiando os valores de uma planilha.

## Limitações

- É mais lento e frágil do que uma API: uma mudança de design pode quebrá-lo.
- Ler páginas da web o expõe a *prompt injection*; convém usá-lo em ambientes isolados e confirmar as ações sensíveis.
