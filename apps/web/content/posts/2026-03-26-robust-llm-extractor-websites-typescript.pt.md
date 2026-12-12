---
title: "Lightfeed Extractor: um Extrator Robusto Baseado em LLM para Websites em TypeScript"
excerpt: "Extrair dados estruturados da web há muito tempo é uma tarefa frágil e propensa a falhas. Vemos como o Lightfeed Extractor combina limpeza de HTML, suporte flexível a LLMs e validação com Zod em um pipeline TypeScript pronto para produção."
---

No campo da engenharia de dados, extrair informações estruturadas de fontes web tem sido tradicionalmente uma tarefa marcada por complexidade e fragilidade inerentes. Construir pipelines de dados dedicados a fazer scraping de sites, com o objetivo de obter conjuntos de dados coerentes para análise, modelagem ou ingestão em sistemas transacionais, é uma luta constante contra a variabilidade e a volatilidade do design web. A metodologia predominante envolveu a definição manual de seletores CSS ou expressões XPath, uma abordagem que, embora eficaz em condições estáticas, é intrinsecamente suscetível a falhas. A menor alteração na estrutura DOM de uma página, o reposicionamento de um elemento crítico ou a introdução de uma nova classe CSS podem invalidar completamente os seletores predefinidos, resultando em interrupções operacionais que costumam surgir em momentos críticos, exigindo intervenção manual e reescrita trabalhosa dos parsers afetados.

A ascensão dos Modelos de Linguagem de Grande Escala (LLMs) trouxe uma proposta aparentemente transformadora: a capacidade de processar HTML bruto e, por meio de instruções em linguagem natural, extrair dados estruturados em formatos como JSON. A premissa é atraente: delegar a complexidade da análise de estrutura e conteúdo a um modelo com capacidades semânticas avançadas, eliminando a necessidade de seletores rígidos. No entanto, a implementação prática dessa visão revela uma série de desafios não triviais que comprometem significativamente sua eficiência e confiabilidade.

## Desafios Inerentes à Extração de Dados Web com LLMs

Aplicar LLMs diretamente para extrair dados de páginas web apresenta obstáculos fundamentais que precisam ser enfrentados sistematicamente para alcançar uma solução robusta:

### Sobrecarga de Tokens e Ruído Contextual
O HTML de uma página web moderna não é um documento conciso e focado no conteúdo. Pelo contrário, está fortemente carregado de elementos de navegação, cabeçalhos, rodapés, scripts de rastreamento, anúncios e outros componentes estruturais que, embora essenciais para a experiência do usuário, são puro ruído do ponto de vista da extração de dados do conteúdo principal. Um documento HTML típico de uma página de produto, por exemplo, pode conter até 80% de elementos irrelevantes para a tarefa de extrair detalhes específicos do produto. Alimentar esse volume de informação contextual a um LLM consome uma parcela desproporcional do orçamento de tokens disponível, aumentando os custos computacionais e reduzindo a janela de contexto efetiva para a informação verdadeiramente relevante.

### Saída Estruturada Malformada (JSON)
Embora os LLMs sejam capazes de gerar JSON, sua confiabilidade na produção de estruturas aninhadas complexas ou arrays de objetos pode ser inconsistente. A probabilidade de um LLM gerar um JSON malformado — um colchete fora do lugar, uma vírgula faltando, uma string com escape incorreto — aumenta com a complexidade do esquema de saída desejado. Um único erro de formatação pode causar a falha catastrófica de um pipeline de dados downstream, interrompendo o fluxo de processamento e exigindo um tratamento de erros robusto, muitas vezes manual. Recuperar dados parciais de uma saída malformada é um desafio significativo.

### Idiossincrasias de URLs e Links
Links e referências de URL em conteúdo web são outro foco de complexidade. As URLs podem ser relativas, exigindo resolução para uma URL absoluta dentro do contexto da página atual. Além disso, é comum encontrar URLs com parâmetros de rastreamento embutidos que precisam ser limpos ou normalizados para evitar duplicatas ou referências erradas. Os links podem estar envolvidos em formatação Markdown dentro do texto que um LLM extrai, ou conter caracteres especiais que exigem escape adequado. Essas "pequenas" inconsistências são ampliadas exponencialmente ao processar milhares ou milhões de páginas, comprometendo a integridade dos dados extraídos.

### Lógica Repetida de Boilerplate
Implementar uma solução de extração baseada em LLM de forma ad hoc para cada projeto leva à reimplementação constante de uma série de etapas padrão. Entre elas: limpeza e pré-processamento de HTML, conversão para um formato mais amigável a LLMs (como Markdown), invocação do LLM, análise e validação da saída JSON, e implementação de mecanismos de recuperação de erros. Esse ciclo de desenvolvimento repetitivo consome recursos de engenharia valiosos e carece da padronização e reutilização que caracterizam sistemas de software maduros.

## Lightfeed Extractor: uma Solução Integrada e Robusta

Reconhecendo essas deficiências operacionais e de design, foi desenvolvido o Lightfeed Extractor — uma biblioteca TypeScript que encapsula e padroniza todo o pipeline, do HTML bruto aos dados estruturados e validados. Essa biblioteca foi projetada para mitigar os desafios mencionados, fornecendo uma base sólida para a construção de sistemas de extração de dados web em escala industrial.

### Conversão Inteligente de HTML para Markdown
Um dos pilares do Lightfeed Extractor é sua capacidade de pré-processar HTML de forma inteligente. Antes de ser enviado a um LLM, o documento HTML passa por um processo de limpeza com múltiplos objetivos:
1.  **Extração do Conteúdo Principal**: Identifica e isola o conteúdo central da página, removendo elementos periféricos como barras de navegação, cabeçalhos, rodapés, barras laterais e outros blocos não essenciais que contribuem para o ruído contextual. Isso é feito por meio de algoritmos heurísticos e análise da estrutura DOM, otimizando o orçamento de tokens do LLM e melhorando a relevância do contexto fornecido.
2.  **Conversão para Markdown**: O HTML relevante é transformado em Markdown limpo. O Markdown é inerentemente mais compacto e legível para LLMs do que o HTML bruto, o que facilita o processamento e reduz a probabilidade de erros de interpretação.
3.  **Inclusão Opcional de Imagens**: Permite a inclusão seletiva de informações sobre imagens (como seus atributos `alt` e `src`), o que é crucial em cenários de extração de dados nos quais as imagens carregam informação relevante.
4.  **Limpeza de URLs**: Normaliza e resolve URLs relativas para absolutas, remove parâmetros de rastreamento superfluos e trata outros problemas comuns relacionados a links, garantindo a consistência e a validade das referências de URL extraídas.

### Amplia Compatibilidade com LLMs
O Lightfeed Extractor foi projetado com a interoperabilidade em mente. Ele não impõe restrições sobre o provedor de LLM subjacente; em vez disso, integra-se com qualquer modelo compatível com a interface LangChain. Isso inclui, mas não se limita a, OpenAI (GPT-x), Google Gemini, Anthropic Claude e modelos de código aberto executados localmente por meio de plataformas como o Ollama. Essa abstração permite que os engenheiros escolham o LLM mais adequado às suas necessidades de custo, desempenho e privacidade, sem alterar a lógica central de extração.

### Extração Tipada e Validação com Zod
A confiabilidade da saída de dados é fundamental. O Lightfeed Extractor resolve o problema do JSON malformado e da validação de tipos por meio de uma integração profunda com o Zod, uma biblioteca de declaração e validação de esquemas em TypeScript. Os usuários definem os esquemas de dados desejados usando Zod, o que fornece validação em tempo de execução da estrutura e dos tipos de dados esperados.

Considere um esquema para extrair dados de uma página de produto:

```typescript
import { z } from 'zod';

const productSchema = z.object({
  name: z.string().describe("Full product name"),
  price: z.number().positive().describe("Product price in numeric format"),
  currency: z.string().length(3).describe("ISO 4217 currency code, e.g., 'USD', 'EUR'"),
  description: z.string().optional().describe("Detailed product description"),
  availability: z.enum(['in_stock', 'out_of_stock', 'pre_order']).describe("Product availability status"),
  sku: z.string().optional().describe("Product reference number"),
  images: z.array(z.object({
    url: z.string().url().describe("Product image URL"),
    altText: z.string().optional().describe("Image alt text")
  })).optional().describe("Array of URLs e.g. [{url: '...', altText: '...'}]"),
  specifications: z.record(z.string(), z.string()).optional().describe("Object with technical specifications (key-value)"),
  reviewsCount: z.number().int().nonnegative().optional().describe("Total number of reviews"),
  averageRating: z.number().min(0).max(5).optional().describe("Average review rating")
});

type Product = z.infer<typeof productSchema>;
```

Esse esquema não apenas define a estrutura esperada, como também inclui descrições semânticas (`.describe()`) que podem ser usadas para gerar prompts mais eficazes para o LLM. A validação do Zod é executada automaticamente sobre a saída do LLM, garantindo que os dados extraídos sigam estritamente a estrutura e os tipos definidos.

### Recuperação de Dados Parciais
Um dos diferenciais críticos do Lightfeed Extractor é sua estratégia de recuperação de erros. Em vez de falhar completamente diante de uma saída JSON malformada do LLM, a biblioteca tenta recuperar o máximo possível de dados válidos. Se um array de vinte produtos é processado e dezenove deles atendem ao esquema Zod, mas um está malformado, o Lightfeed Extractor retornará os dezenove produtos válidos junto com informações de erro sobre o produto com problema. Essa capacidade de "recuperação parcial" é fundamental para a resiliência em ambientes de produção, onde a perfeição é rara e a continuidade do processamento é essencial.

### Automação de Navegadores com Playwright
A extração de dados costuma exigir mais do que apenas processar HTML estático. Muitos sites dependem de JavaScript para carregar conteúdo dinamicamente ou implementam mecanismos anti-bot que exigem interação simulada com o navegador. O Lightfeed Extractor integra nativamente a automação de navegadores por meio do Playwright, uma poderosa biblioteca para controlar navegadores headless e com interface gráfica.

Isso possibilita:
*   **Renderização de Conteúdo Dinâmico**: Executar JavaScript para renderizar conteúdo que de outra forma não estaria presente no HTML inicial.
*   **Simulação de Interação**: Cliques, rolagem, preenchimento de formulários para acessar dados ocultos ou navegar por seções específicas.
*   **Contorno de Anti-bot**: Implementa patches e configurações para emular o comportamento de um navegador real, minimizando a detecção por sistemas de proteção anti-scraping.
A integração com o Playwright pode ser executada localmente, em ambientes serverless ou em infraestrutura remota, oferecendo flexibilidade operacional.

### Agente de Navegação Guiado por IA
Para cenários mais complexos que exigem interação dinâmica e adaptativa com um site, o Lightfeed Extractor é complementado pelo `@lightfeed/browser-agent`. Esse componente possibilita a navegação guiada por IA, na qual um LLM pode interpretar o conteúdo da página e decidir quais ações tomar (por exemplo, clicar em um botão de "próxima página", selecionar um filtro ou navegar para uma categoria específica) antes de iniciar o processo de extração. Isso eleva a capacidade de extração de dados de um modelo reativo para um modelo proativo e adaptativo.

## Implementação Técnica e Exemplos de Código

Usar o Lightfeed Extractor é simples e se integra perfeitamente a ambientes TypeScript.

### Instalação
A biblioteca é instalada via npm:

```bash
npm install @lightfeed/extractor zod
```

### Configurando o Extrator
Primeiro, instancie o extrator, fornecendo a ele um LLM compatível com LangChain. Aqui está um exemplo com OpenAI:

```typescript
import { Extractor } from '@lightfeed/extractor';
import { ChatOpenAI } from '@langchain/openai'; // Ou qualquer outro LLM compatível com LangChain
import { z } from 'zod';

// Define the data schema using Zod
const articleSchema = z.object({
  title: z.string().describe("Article's main title"),
  author: z.string().optional().describe("Article author's name"),
  publishDate: z.string().transform(str => new Date(str)).optional().describe("Publish date in YYYY-MM-DD format"),
  tags: z.array(z.string()).optional().describe("List of tags or categories"),
  contentSummary: z.string().optional().describe("A brief summary of the article's content"),
  mainImageUrl: z.string().url().optional().describe("Article's main image URL"),
});

// Initialize the LLM
const llm = new ChatOpenAI({
  model: "gpt-4o", // Or "gpt-3.5-turbo", etc.
  temperature: 0, // For more consistent output
  apiKey: process.env.OPENAI_API_KEY,
});

// Instantiate the extractor with the LLM
const extractor = new Extractor({ llm });
```

### Extração de Dados
Para realizar uma extração, chame o método `extract` com o HTML e o esquema Zod:

```typescript
async function extractArticleData(htmlContent: string) {
  try {
    const result = await extractor.extract({
      html: htmlContent,
      schema: articleSchema,
      instruction: "Extract the key information from the following blog article.",
      // HTML cleanup options
      htmlCleanOptions: {
        removeHeadings: false, // Keep headings
        removeFooters: true,
        removeNavigations: true,
        stripTags: ['script', 'style', 'noscript'], // Remove specific tags
        includeImages: false, // Don't include image info by default
        cleanUrls: true,
      },
      // Playwright configuration if JS rendering is needed
      playwrightOptions: {
        // browserType: 'chromium', // 'chromium', 'firefox', 'webkit'
        // launchOptions: { headless: true },
        // navigationOptions: { waitUntil: 'networkidle' }
      }
    });

    if (result.success) {
      console.log("Data successfully extracted:", result.data);
      // result.data is of type z.infer<typeof articleSchema>
      return result.data;
    } else {
      console.error("Extraction failed. Errors:", result.errors);
      if (result.partialData) {
        console.log("Partial data recovered:", result.partialData);
      }
      return null;
    }
  } catch (error) {
    console.error("Unexpected error during extraction:", error);
    return null;
  }
}

// Example usage with sample HTML
const sampleHtml = `
  <!DOCTYPE html>
  <html>
  <head><title>My Great Article</title></head>
  <body>
    <nav>...</nav>
    <header><h1>My Great Article</h1></header>
    <article>
      <h2>Introduction</h2>
      <p>This is an introductory paragraph about something interesting.</p>
      <p>Published on <time datetime="2023-10-26">October 26, 2023</time> by John Doe.</p>
      <img src="https://example.com/image.jpg" alt="Main image">
      <section>
        <h3>Main Content</h3>
        <p>Here goes the actual article content.</p>
        <p>Tags: <a href="#">Technology</a>, <a href="#">AI</a></p>
      </section>
    </article>
    <footer>...</footer>
  </body>
  </html>
`;

extractArticleData(sampleHtml);
```

### Tratamento de Saída e Erros
O objeto `result` retornado por `extract` contém uma propriedade booleana `success`. Se for `true`, os dados válidos estarão em `result.data`. Se for `false`, `result.errors` conterá detalhes sobre falhas de validação ou de parsing. Fundamentalmente, `result.partialData` conterá quaisquer dados que puderam ser extraídos e validados antes que ocorresse um erro irrecuperável.

```typescript
// Example of handling a result
const extractionResult = await extractor.extract({ html: malformedHtml, schema: articleSchema });

if (!extractionResult.success) {
  console.error("Extraction failed.");
  for (const error of extractionResult.errors) {
    console.error(`- Field: ${error.path.join('.') || 'N/A'}, Message: ${error.message}`);
  }
  if (extractionResult.partialData) {
    console.warn("Partial data recovered:", extractionResult.partialData);
    // Here you can decide what to do with the partial data
  }
}
```

A robustez dessa abordagem está na combinação de pré-processamento inteligente de conteúdo, uma interface de LLM flexível, validação estrita e recuperável com Zod, e a capacidade de interagir dinamicamente com páginas web por meio do Playwright.

## Conclusão

Extrair dados estruturados da web é uma tarefa complexa que exige uma abordagem multifacetada e robusta. Embora os LLMs ofereçam um potencial sem precedentes para interpretar e extrair informações de texto semiestruturado como o HTML, sua aplicação direta é dificultada por desafios práticos relacionados ao gerenciamento de tokens, à confiabilidade da saída e à diversidade das estruturas web. O Lightfeed Extractor foi desenvolvido para superar esses obstáculos, oferecendo uma solução abrangente e pronta para produção que otimiza o pré-processamento de HTML, garante dados type-safe com Zod, permite recuperação inteligente de erros e se integra a ferramentas poderosas de automação de navegadores. Ao encapsular a complexidade subjacente, ele permite que os engenheiros de dados se concentrem em definir os dados que desejam, em vez de gerenciar as idiossincrasias da web e dos LLMs. Essa biblioteca representa um avanço significativo rumo à democratização e ao fortalecimento dos pipelines de extração de dados web baseados em IA.

Para mais informações sobre como podemos ajudar a otimizar seus pipelines de dados e soluções de engenharia de IA, convidamos você a visitar [https://www.educacionit.com](https://www.educacionit.com) para serviços de consultoria.
</content>
