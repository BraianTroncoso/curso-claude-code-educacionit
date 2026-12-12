---
title: "Otimizando Revisões de Código com Múltiplos Agentes e Gestão de Estado Persistente via adamsreview"
excerpt: "adamsreview é uma extensão para o Claude Code que introduz um fluxo de revisão de código multiagente com sub-agentes paralelos, pass de validação dedicados e estado persistente armazenado em artefatos JSON."
---

# Otimizando Revisões de Código com Múltiplos Agentes e Gestão de Estado Persistente via adamsreview

A revisão de código é uma prática fundamental no desenvolvimento de software, essencial para garantir a qualidade, a segurança e a manutenibilidade do código. Tradicionalmente, esse processo tem sido realizado de forma manual, confiando na experiência e na diligência dos desenvolvedores para identificar erros e possíveis melhorias. No entanto, o advento da inteligência artificial, e em particular dos modelos de linguagem grandes (LLMs) como o Claude, abriu novos caminhos para automatizar e melhorar significativamente esse processo. Apesar dos avanços, as ferramentas de revisão de código baseadas em IA existentes frequentemente apresentam limitações quanto à profundidade da análise, à gestão do contexto e à capacidade de abordar revisões complexas de maneira sistemática.

Este artigo técnico apresenta o `adamsreview`, uma extensão para o Claude Code projetada para superar essas limitações. O `adamsreview` introduz uma abordagem de revisão de código multiagente, que opera em várias etapas e emprega técnicas avançadas como a paralelização de sub-agentes, passes de validação dedicados, gestão de estado persistente por meio de artefatos JSON e a opção de consolidar revisões mediante um ensemble de modelos (incluindo o Codex) e comentários automatizados de bots de PR. O objetivo é fornecer uma análise mais exaustiva e precisa do que as soluções integradas ou de terceiros, reduzindo ao mesmo tempo os falsos positivos.

## Arquitetura e Componentes do adamsreview

O `adamsreview` é concebido como um conjunto de seis comandos slash (`/review`, `/codex-review`, `/add`, `/promote`, `/walkthrough`, `/fix`) integrados ao ambiente do Claude Code. Esses comandos são projetados para interagir de maneira coerente e escalar a complexidade da revisão de código, desde uma análise inicial até a correção dos erros identificados.

### 1. Comandos Principais e Fluxo de Trabalho

*   `/review`: Inicia uma revisão de código padrão, semelhante ao comando `/review` integrado ao Claude Code, mas com a capacidade subjacente de uma análise mais profunda e em múltiplas etapas.
*   `/codex-review`: Permite a integração do Codex (ou outros modelos de código) para uma revisão complementar ou paralela, aproveitando as forças específicas de diferentes modelos.
*   `/add`: Adiciona novas funcionalidades ou arquivos à revisão em andamento, permitindo uma iteração incremental sobre a base de código.
*   `/promote`: Promove os achados ou sugestões de uma etapa de revisão para uma etapa superior ou para a consideração final.
*   `/walkthrough`: Facilita uma interação guiada com o usuário para discutir achados complexos ou elementos que requerem julgamento humano.
*   `/fix`: Dispara o processo de correção dos erros identificados, envolvendo agentes dedicados e validações posteriores.

O fluxo de trabalho geral é projetado para ser iterativo e modular. Um comando inicial como `/review` pode disparar uma série de sub-agentes que analisam diferentes aspectos do código (lógica, segurança, estilo, desempenho). Os resultados dessas sub-revisões são agregados e gerenciados por meio do estado persistente.

### 2. Gestão de Estado Persistente (Artefatos JSON)

Uma das inovações-chave do `adamsreview` é seu mecanismo de gestão de estado persistente. Diferente das ferramentas que dependem exclusivamente da memória volátil da sessão do LLM, o `adamsreview` armazena o estado da revisão (achados, comentários, decisões, contexto relevante) em arquivos JSON no disco.

#### Propósito da Gestão de Estado

*   **Persistência do Contexto:** Permite que o contexto da revisão persista através de interações separadas ou reinícios da sessão do Claude Code. Isso é crucial para revisões de longa duração ou para retomar uma revisão em um momento posterior.
*   **Modularidade e Reutilização:** O estado armazenado pode ser carregado e modificado por diferentes comandos ou agentes, permitindo um fluxo de trabalho mais granular. Por exemplo, um agente de correção pode carregar o estado dos erros identificados por um agente de revisão e depois atualizá-lo com as soluções aplicadas.
*   **Depuração e Auditoria:** Os arquivos JSON servem como um registro detalhado do processo de revisão, facilitando a depuração da própria ferramenta e fornecendo uma trilha de auditoria das decisões tomadas durante a revisão.
*   **Integração Externa:** O formato JSON permite uma fácil integração com ferramentas externas ou scripts de automação.

#### Implementação e Manipulação

O sistema inclui scripts integrados para manter esses artefatos JSON atualizados. Esses scripts são responsáveis por serializar o estado da revisão, atualizá-lo com novos achados ou modificações e desserializá-lo para uso por outros componentes.

Exemplo conceitual de estrutura de arquivo JSON para o estado da revisão:

```json
{
  "reviewId": "pr-123-commit-abc",
  "timestamp": "2023-10-27T10:00:00Z",
  "filesReviewed": [
    {
      "fileName": "src/utils.py",
      "changes": {
        "addedLines": [10, 11, 12],
        "modifiedLines": [25, 26],
        "deletedLines": [5]
      },
      "findings": [
        {
          "findingId": "f1",
          "severity": "critical",
          "type": "bug",
          "description": "Potential null pointer dereference if 'config' is None.",
          "lines": [11, 12],
          "agent": "claude-opus-review-logic",
          "status": "open",
          "comments": []
        },
        {
          "findingId": "f2",
          "severity": "medium",
          "type": "style",
          "description": "Line exceeds 80 characters limit.",
          "lines": [25],
          "agent": "claude-opus-review-style",
          "status": "open",
          "comments": []
        }
      ]
    },
    {
      "fileName": "src/main.py",
      "changes": {},
      "findings": []
    }
  ],
  "summary": {
    "totalFindings": 2,
    "critical": 1,
    "medium": 1,
    "low": 0,
    "fixed": 0
  },
  "configuration": {
    "model": "claude-3-opus-20240229",
    "reviewDepth": "deep",
    "parallelAgents": 4
  }
}
```

A manipulação desse estado é feita por meio de chamadas internas a funções de serialização/desserialização e por meio dos scripts utilitários que o usuário pode executar para atualizar ou carregar o estado.

### 3. Agentes Paralelos e Passes de Validação

O `adamsreview` usa uma abordagem de múltiplos agentes, em que cada agente é especializado em uma tarefa específica. Esses agentes podem ser executados em paralelo para acelerar o processo de revisão.

#### Paralelização de Sub-Agentes

Em vez de um único LLM tentando abarcar todos os aspectos da revisão, o `adamsreview` pode desmembrar a tarefa em subtarefas atribuídas a agentes específicos. Por exemplo:

*   **Agente de Lógica:** Foca na correção de erros algorítmicos, condições de corrida e tratamento de exceções.
*   **Agente de Segurança:** Busca vulnerabilidades como injeções de SQL, XSS e manuseio inseguro de credenciais.
*   **Agente de Estilo e Convenções:** Verifica a conformidade com guias de estilo (PEP 8 para Python, etc.) e convenções da equipe.
*   **Agente de Desempenho:** Identifica possíveis pontos de estrangulamento, uso ineficiente de memória ou CPU.
*   **Agente de Documentação:** Revisa a qualidade e a completude dos comentários e da documentação.

Esses agentes são executados em paralelo, cada um processando sua porção do código ou seu aspecto de análise, e depois seus resultados são agregados.

#### Passes de Validação

A revisão não se limita a uma única passagem. O `adamsreview` pode implementar múltiplas passagens de validação:

*   **Primeira Passagem (Análise Inicial):** Execução de todos os agentes especializados em paralelo para identificar os achados iniciais.
*   **Passagem de Consolidação:** Agregação e eliminação de duplicados dos achados da primeira passagem. Os achados são armazenados no estado JSON.
*   **Passagem de Correção:** Se o comando `/fix` for acionado, agentes específicos tentam corrigir os problemas identificados.
*   **Passagem de Regressão:** Depois de aplicar as correções, executa-se uma passagem de validação para garantir que as correções não tenham introduzido novos erros (regressões) em outras partes do código. Essa passagem pode ser menos exaustiva, mas focada em verificar a integridade geral.

### 4. O Comando `/walkthrough` e a Interação Humana

Um dos desafios da automação de revisões de código é a interpretação de achados ambíguos ou a necessidade de julgamentos contextuais que apenas um humano pode fornecer. O comando `/walkthrough` aborda isso utilizando a função `AskUserQuestion` do Claude.

Quando o comando `/walkthrough` é acionado, o `adamsreview` pode apresentar ao usuário uma lista de achados que requerem sua atenção. Para cada achado, ele pode:

*   **Descrever o achado:** Explicar o problema potencial, as linhas de código afetadas e a razão pela qual foi marcado.
*   **Pedir esclarecimento:** Se o achado for ambíguo ou seu impacto não estiver claro, pode usar `AskUserQuestion` para solicitar que o usuário confirme se o problema é real ou se há uma justificativa para o comportamento observado.
*   **Solicitar ação:** Pedir ao usuário que decida se o achado deve ser corrigido, ignorado ou se precisa de mais informações.

Esse processo interativo garante que as revisões se mantenham precisas e evita a geração excessiva de "ruído" ou falsos positivos que obriguem o desenvolvedor a revisar manualmente cada ponto.

### 5. O Comando `/fix` e a Gestão de Correções

O comando `/fix` é projetado para automatizar a correção dos erros identificados. Esse processo é realizado em várias etapas:

1.  **Agrupamento de Correções:** Os achados são agrupados por tipo ou por arquivo para otimizar o processo de correção.
2.  **Implantação de Agentes de Correção:** Agentes especializados (possivelmente usando modelos como o Claude Opus ou até abordagens de codificação mais diretas) se encarregam de gerar as modificações de código necessárias para abordar cada achado.
3.  **Aplicação de Mudanças (Preliminar):** As correções propostas são aplicadas ao código, mas ainda não são confirmadas permanentemente.
4.  **Revisão Pós-Correção:** O código modificado é submetido novamente a uma análise (potencialmente com um modelo como o Opus) para verificar a eficácia das correções e detectar regressões.
5.  **Commit dos Sobreviventes:** Somente as correções que passam a validação pós-correção são aplicadas permanentemente (por exemplo, por meio de um commit de rascunho ou da preparação de um PR). As regressões ou correções que falharam são revertidas ou marcadas para revisão manual.

Essa abordagem de "correção e validação" ajuda a manter a integridade do código à medida que correções automáticas são aplicadas.

### 6. Ensemble de Modelos e Codex CLI

A flexibilidade para integrar diferentes modelos de IA é uma característica distintiva do `adamsreview`. Além do Claude, o comando `/codex-review` permite a execução de revisões utilizando o Codex CLI, aproveitando a robustez dos modelos de código da OpenAI.

#### Ensemble de Revisão

A ideia do ensemble é combinar as forças de múltiplos modelos. Por exemplo:

*   O Claude Opus poderia ser o motor principal de revisão, com sua ampla capacidade de compreensão contextual e raciocínio.
*   O Codex poderia ser usado para identificar padrões de código específicos ou para verificar a sintaxe e a semântica de forma mais precisa em certas linguagens.

Os resultados desses diferentes modelos são fundidos, e as discrepâncias ou os achados complementares são reportados. Isso pode levar a uma cobertura mais completa e a uma maior confiança nos achados.

#### Integração com Comentários de Bots de PR

A automação do `adamsreview` se estende à comunicação. Os achados e as decisões do processo de revisão podem ser automaticamente publicados como comentários em Pull Requests (PRs) por meio da integração com bots de PR. Isso mantém as equipes informadas sobre o estado da revisão e os problemas identificados sem necessidade de intervenção manual.

### 7. Diferenças em Relação ao `/ultrareview` e Considerações de Custo

É importante distinguir o `adamsreview` de comandos como o `/ultrareview` do Claude. Enquanto o `/ultrareview` pode oferecer uma revisão de alto nível, frequentemente é cobrado contra o "Extra Usage Pool" da assinatura do Claude, o que pode gerar custos adicionais significativos. O `adamsreview`, ao ser executado dentro da assinatura padrão do Claude Code (recomenda-se o plano Max por sua maior cota de tokens e capacidade de processamento), oferece uma alternativa mais previsível em termos de custos, aproveitando a infraestrutura já paga.

## Implementação Prática e Casos de Uso

A implementação do `adamsreview` é feita por meio da instalação do plugin no Claude Code:

```bash
/plugin marketplace add adamjgmiller/adamsreview
/plugin install adamsreview@adamsreview
```

Uma vez instalado, os comandos podem ser invocados diretamente na interface do Claude Code.

### Exemplo de Fluxo de Trabalho para um PR

1.  **Início da Revisão:** O desenvolvedor abre um Pull Request e, na conversa do Claude Code, invoca:
    `/adamsreview review --repo <url_del_repo> --branch <nombre_de_la_rama>`
    ou, se já estiver no contexto de um PR:
    `/adamsreview review`

2.  **Análise Inicial:** O `adamsreview` detecta as mudanças no PR, inicia os agentes de revisão paralelos (lógica, segurança, estilo, etc.) e armazena os achados iniciais em um arquivo JSON (`review_state.json` no diretório de trabalho).

3.  **Revisão dos Achados (Opcional):** Se houver achados que requerem esclarecimento, o desenvolvedor pode invocar:
    `/adamsreview walkthrough`
    O Claude interage com o desenvolvedor para discutir os pontos sensíveis. As decisões (corrigir, ignorar) são atualizadas em `review_state.json`.

4.  **Correção de Erros:** O desenvolvedor pode decidir automatizar a correção dos erros marcados:
    `/adamsreview fix`
    Os agentes de correção atuam, aplicam as mudanças propostas e é realizada uma passagem de validação de regressão. As mudanças bem-sucedidas são preparadas para serem commitadas.

5.  **Revisão Complementar (Opcional):** Se for desejada uma perspectiva adicional, pode-se executar uma revisão com outro modelo:
    `/adamsreview codex-review`
    Os achados do Codex são fundidos com o estado existente.

6.  **Promoção e Finalização:** Os achados finais e as correções aplicadas podem ser "promovidos" para gerar um relatório resumido ou para serem automaticamente comentados no PR:
    `/adamsreview promote --level final`

### Principais Benefícios Observados

*   **Maior Detecção de Bugs:** Nas revisões do próprio autor, o `adamsreview` identificou significativamente mais erros reais em comparação com o `/review` e o `/ultrareview` do Claude Code, o CodeRabbit, o Greptile e a revisão integrada do Codex.
*   **Redução de Falsos Positivos:** A abordagem multiagente e as passagens de validação contribuem para uma maior precisão, minimizando alertas irrelevantes.
*   **Profundidade de Análise:** A execução de múltiplos agentes especializados e a gestão de estado permitem uma análise mais profunda e matizada do que uma única passagem de um único modelo.
*   **Eficiência e Escalabilidade:** A paralelização e a persistência do estado agilizam o processo de revisão, tornando-o mais escalável para projetos grandes e revisões contínuas.
*   **Interação Controlada:** O comando `/walkthrough` permite um controle humano eficaz sobre os achados ambíguos, mantendo o equilíbrio entre automação e julgamento especializado.

## Considerações Técnicas e Direções Futuras

A implementação eficaz do `adamsreview` se baseia em vários pilares técnicos:

*   **Orquestração de Agentes:** Um componente central é o orquestrador que gerencia a criação, execução, comunicação e agregação de resultados dos múltiplos agentes.
*   **Serialização Eficiente:** A escolha do JSON como formato de estado é uma decisão prática por sua ubiquidade e facilidade de parsing, mas, para estados muito grandes, poderiam ser explorados formatos binários ou bancos de dados leves.
*   **Gestão de Contexto do LLM:** A chave para o sucesso é como os fragmentos de código, os achados e o estado são passados aos modelos de IA. Isso implica estratégias cuidadosas de chunking, summarization e prompt engineering para cada agente e cada etapa.
*   **Gestão de Dependências e Ambiente:** Garantir que os scripts utilitários e os comandos do plugin funcionem corretamente dentro do ambiente do Claude Code é fundamental.

As futuras direções de desenvolvimento poderiam incluir:

*   **Integração de Modelos Adicionais:** Ampliar a compatibilidade com outros LLMs ou ferramentas de análise estática especializadas.
*   **Aprendizagem Contínua:** Permitir que o sistema aprenda com as correções do usuário para refinar seus modelos de detecção de erros e suas estratégias de correção.
*   **Análise Preditiva de Riscos:** Utilizar métricas de código e padrões de mudanças para prever áreas de alto risco que requeiram revisões mais exaustivas.
*   **Suporte para Múltiplas Linguagens:** Melhorar a adaptabilidade a um espectro mais amplo de linguagens de programação.
*   **Interface Gráfica/Visualização:** Desenvolver ferramentas complementares para visualizar o estado da revisão e os achados de maneira mais intuitiva.

## Conclusão

O `adamsreview` representa um avanço significativo na aplicação de IA para a revisão de código, indo além das soluções existentes ao implementar um framework robusto de múltiplos agentes, gestão de estado persistente e fluxos de trabalho interativos. Ao abordar as limitações de profundidade, contexto e precisão, o `adamsreview` tem o potencial de transformar a forma como os desenvolvedores abordam a qualidade do código, permitindo a detecção precoce de erros e a melhoria contínua do software. Essa abordagem não apenas aumenta a eficiência, mas também fomenta uma cultura de código mais sólida e segura.

Para quem busca otimizar seus processos de desenvolvimento de software por meio de soluções avançadas de engenharia de dados e inteligência artificial, [https://www.educacionit.com](https://www.educacionit.com) oferece serviços de consultoria especializada para implementar e adaptar essas tecnologias às suas necessidades específicas.
