---
title: "Prompt Engineering para Produtividade"
excerpt: "Prompt engineering não é uma habilidade mística — é um conjunto de técnicas concretas que melhoram drasticamente a qualidade das respostas dos LLMs. Aqui estão as que têm mais impacto no meu fluxo de trabalho."
---

Prompt engineering não é uma habilidade mística — é um conjunto de técnicas concretas que melhoram drasticamente a qualidade das respostas dos LLMs. Aqui estão as que têm mais impacto no meu fluxo de trabalho.

## Por que o prompting importa

Com o mesmo modelo (GPT-4o, Claude 3.5), um prompt bem construído pode:
- Reduzir alucinações em 60-70%
- Melhorar a consistência do formato de saída
- Obter respostas mais específicas e acionáveis
- Reduzir o número de iterações para chegar ao resultado

## Técnica 1: Atribuição de papel com contexto específico

```
❌ Ruim:
"Revise este código Python."

✅ Bom:
"Você é um engenheiro Python sênior especializado em data pipelines e performance.
Você tem 10 anos de experiência em sistemas de alta escala. Sua tarefa é revisar
o seguinte código e identificar:
1. Problemas de performance (memória, CPU, I/O)
2. Possíveis exceções não tratadas
3. Antipadrões específicos de Python
4. Sugestões com o fix concreto, não teoria geral.

Código:
[código aqui]"
```

## Técnica 2: Exemplos few-shot

Os exemplos são mais poderosos do que as instruções:

```
Classifique o seguinte ticket de suporte em uma categoria.

Categorias disponíveis: BILLING, TECHNICAL, ACCOUNT, DELIVERY, OTHER

Exemplos:
Input: "Meu pacote não chegou, já passaram 5 dias"
Output: DELIVERY

Input: "Fui cobrado duas vezes pelo mesmo pedido"
Output: BILLING

Input: "Não consigo fazer login na minha conta"
Output: ACCOUNT

Input: "O app fecha quando tento adicionar ao carrinho"
Output: TECHNICAL

Agora classifique este:
Input: "Quero mudar minha senha porque esqueci"
Output:
```

## Técnica 3: Chain of Thought (CoT)

Para tarefas de raciocínio, peça ao modelo que pense passo a passo:

```
Analise se esta campanha de email marketing foi bem-sucedida.
Pense passo a passo antes de dar sua conclusão.

Dados:
- Enviados: 50.000 emails
- Abertos: 8.500 (17% de taxa de abertura)
- Clicks: 1.200 (14,1% de CTR)
- Conversões: 48 (4% de taxa de conversão)
- Receita gerada: $14.400
- Custo da campanha: $2.800

Mostre seu raciocínio antes da conclusão final.
```

Isso produz análises mais profundas e com menos erros do que perguntar diretamente "foi bem-sucedida?".

## Técnica 4: Restrições explícitas

```
Escreva um email para rejeitar a proposta de um fornecedor.

RESTRIÇÕES (obrigatório cumprir todas):
- Máximo 150 palavras
- Tom profissional mas caloroso, não frio
- Não mencionar o motivo específico da rejeição
- Deixar a porta aberta para futuras colaborações
- Em português neutro
- Primeiro parágrafo: agradecimento
- Segundo parágrafo: decisão
- Terceiro parágrafo: futuro
```

## Técnica 5: Formato de saída explícito

```
Gere uma análise competitiva das seguintes 3 empresas.

FORMATO DE SAÍDA EXIGIDO:
## [Nome da Empresa]
**Forças**: [lista com bullets]
**Debilidades**: [lista com bullets]
**Oportunidade para nós**: [1-2 frases]
**Score competitivo**: [número de 1 a 10]

Não use outro formato. Não adicione introdução nem conclusão.
```

## Técnica 6: Iteração com feedback

Em vez de escrever o prompt perfeito desde o início, use um ciclo de melhoria:

```
Passo 1: "Resuma este documento em 3 bullets"
Passo 2: "O terceiro bullet está incompleto. Expanda-o com mais detalhes sobre X"
Passo 3: "Agora reescreva os 3 bullets em formato executivo, mais concreto"
```

## Técnica 7: Delimitadores para separar instruções de dados

```
Classifique o texto delimitado por aspas triplas segundo o sentimento.

Resposta: apenas "POSITIVO", "NEGATIVO" ou "NEUTRO". Sem explicação.

"""
O produto chegou antes do esperado e a qualidade superou minhas expectativas.
Definitivamente compraria novamente.
"""
```

Os delimitadores (```, ----, ===) evitam que o modelo confunda as instruções com o conteúdo.

## Template para tarefas de código

```
CONTEXTO: [Descreva o sistema/projeto em 2-3 linhas]

TAREFA: [O que exatamente você precisa que ele faça]

RESTRIÇÕES:
- [Restrição técnica 1]
- [Restrição técnica 2]

CÓDIGO EXISTENTE:
```python
[código aqui]
```

SAÍDA ESPERADA: [Descreva o output exato que você espera]

NOTA IMPORTANTE: [Qualquer contexto que o modelo não deve ignorar]
```

## Ferramentas para iterar prompts

- **PromptFlow** (Azure): Testes sistemáticos de prompts
- **LangSmith**: Rastreabilidade de chains do LangChain
- **Promptfoo**: Open source, CI/CD para prompts
- **Weights & Biases Prompts**: Para workflows de ML

Prompt engineering é uma habilidade que melhora com a prática. A chave: iterar rápido, medir o output e documentar o que funciona.
