---
title: "Lightfeed Extractor: A Robust LLM-Based Extractor for Websites in TypeScript"
excerpt: "Extracting structured data from the web has long been a fragile, failure-prone task. We look at how Lightfeed Extractor combines HTML cleanup, flexible LLM support, and Zod validation into a production-grade TypeScript pipeline."
---

In the field of data engineering, extracting structured information from web sources has traditionally been a task plagued by inherent complexity and fragility. Building data pipelines dedicated to scraping websites, in order to obtain coherent datasets for analysis, modeling, or ingestion into transactional systems, is a constant struggle against the variability and volatility of web design. The predominant methodology has involved manually defining CSS selectors or XPath expressions, an approach that, while effective under static conditions, is inherently susceptible to failure. The slightest change in a page's DOM structure, the relocation of a critical element, or the introduction of a new CSS class can completely invalidate predefined selectors, resulting in operational disruptions that often surface at critical moments, demanding manual intervention and laborious rewriting of the affected parsers.

The rise of Large Language Models (LLMs) presented a seemingly transformative proposal: the ability to process raw HTML and, through natural language instructions, extract structured data in formats like JSON. The premise is appealing: delegate the complexity of parsing structure and content to a model with advanced semantic capabilities, eliminating the need for rigid selectors. However, the practical implementation of this vision reveals a series of non-trivial challenges that significantly undermine its efficiency and reliability.

## Inherent Challenges in Web Data Extraction with LLMs

Directly applying LLMs to extract data from web pages presents fundamental obstacles that must be addressed systematically to achieve a robust solution:

### Token Overhead and Contextual Noise
The HTML of a modern web page is not a concise, content-focused document. On the contrary, it is heavily loaded with navigation elements, headers, footers, tracking scripts, ads, and other structural components that, while essential for user experience, are pure noise from the perspective of extracting data from the main content. A typical HTML document for a product page, for example, can contain up to 80% elements irrelevant to the task of extracting specific product details. Feeding this volume of contextual information to an LLM consumes a disproportionate share of the available token budget, increasing computational costs and reducing the effective context window for the truly relevant information.

### Malformed Structured Output (JSON)
Although LLMs are capable of generating JSON, their reliability in producing complex nested structures or arrays of objects can be inconsistent. The probability that an LLM will generate malformed JSON — a misplaced bracket, a missing comma, an improperly escaped string — increases with the complexity of the desired output schema. A single formatting error can cause the catastrophic failure of a downstream data pipeline, interrupting the processing flow and requiring robust, often manual, error handling. Recovering partial data from malformed output is a significant challenge.

### URL and Link Idiosyncrasies
Links and URL references in web content are another focal point of complexity. URLs can be relative, requiring resolution to an absolute URL within the context of the current page. In addition, it's common to find URLs with embedded tracking parameters that need to be cleaned or normalized to avoid duplicates or erroneous references. Links may be wrapped in Markdown formatting within the text an LLM extracts, or contain special characters requiring proper escaping. These "small" inconsistencies are magnified exponentially when processing thousands or millions of pages, compromising the integrity of the extracted data.

### Repeated Boilerplate Logic
Implementing an LLM-based extraction solution ad hoc for each project leads to constantly reimplementing a series of standard steps. These include: cleaning and preprocessing HTML, converting it to a more LLM-friendly format (like Markdown), invoking the LLM, parsing and validating the JSON output, and implementing error recovery mechanisms. This repetitive development cycle consumes valuable engineering resources and lacks the standardization and reusability that characterize mature software systems.

## Lightfeed Extractor: An Integrated, Robust Solution

Recognizing these operational and design shortcomings, Lightfeed Extractor was developed — a TypeScript library that encapsulates and standardizes the entire pipeline from raw HTML to validated, structured data. This library is designed to mitigate the aforementioned challenges, providing a solid foundation for building web data extraction systems at industrial scale.

### Smart HTML-to-Markdown Conversion
One of the pillars of Lightfeed Extractor is its ability to intelligently preprocess HTML. Before being fed to an LLM, the HTML document goes through a cleanup process with multiple goals:
1.  **Main Content Extraction**: Identifies and isolates the page's core content, removing peripheral elements such as navigation bars, headers, footers, sidebars, and other non-essential blocks that contribute contextual noise. This is achieved through heuristic algorithms and DOM structure analysis, optimizing the LLM's token budget and improving the relevance of the provided context.
2.  **Conversion to Markdown**: The relevant HTML is transformed into clean Markdown. Markdown is inherently more compact and readable for LLMs than raw HTML, which makes processing easier and reduces the likelihood of interpretive errors.
3.  **Optional Image Inclusion**: Allows selective inclusion of information about images (such as their `alt` and `src` attributes), which is crucial for data extraction scenarios where images carry significant information.
4.  **URL Cleanup**: Normalizes and resolves relative URLs to absolute ones, removes superfluous tracking parameters, and handles other common link-related issues, ensuring the consistency and validity of extracted URL references.

### Broad LLM Compatibility
Lightfeed Extractor was designed with interoperability in mind. It imposes no restrictions on the underlying LLM provider; instead, it integrates with any model compatible with the LangChain interface. This includes, but is not limited to, OpenAI (GPT-x), Google Gemini, Anthropic Claude, and open-source models run locally through platforms like Ollama. This abstraction allows engineers to select the LLM best suited to their cost, performance, and privacy requirements, without altering the core extraction logic.

### Typed Extraction and Validation with Zod
Data output reliability is paramount. Lightfeed Extractor addresses the problem of malformed JSON and type validation through deep integration with Zod, a TypeScript schema declaration and validation library. Users define their desired data schemas using Zod, which provides runtime validation of the expected data structure and types.

Consider a schema for extracting data from a product page:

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

This schema not only defines the expected structure, but also includes semantic descriptions (`.describe()`) that can be used to generate more effective prompts for the LLM. Zod validation runs automatically against the LLM's output, ensuring the extracted data strictly adheres to the defined structure and types.

### Partial Data Recovery
One of Lightfeed Extractor's critical differentiators is its error recovery strategy. Rather than failing completely on malformed JSON output from the LLM, the library attempts to recover as much valid data as possible. If an array of twenty products is processed and nineteen of them comply with the Zod schema but one is malformed, Lightfeed Extractor will return the nineteen valid products along with error information about the faulty one. This "partial recovery" capability is fundamental to resilience in production environments, where perfection is rare and continuity of processing is essential.

### Browser Automation with Playwright
Data extraction often requires more than just processing static HTML. Many websites rely on JavaScript to dynamically load content or implement anti-bot mechanisms that require simulated browser interaction. Lightfeed Extractor natively integrates browser automation through Playwright, a powerful library for controlling headless and headed browsers.

This enables:
*   **Dynamic Content Rendering**: Running JavaScript to render content that would otherwise not be present in the initial HTML.
*   **Interaction Simulation**: Clicks, scrolling, form filling to access hidden data or navigate specific sections.
*   **Anti-bot Bypass**: Implements patches and configurations to emulate real browser behavior, minimizing detection by anti-scraping protection systems.
Playwright integration can run locally, in serverless environments, or on remote infrastructure, providing operational flexibility.

### AI-Driven Browsing Agent
For more complex scenarios that require dynamic, adaptive interaction with a website, Lightfeed Extractor is complemented by `@lightfeed/browser-agent`. This component enables AI-guided navigation, where an LLM can interpret the page's content and decide which actions to take (for example, clicking a "next page" button, selecting a filter, or navigating to a specific category) before starting the extraction process. This elevates data extraction capability from a reactive model to a proactive, adaptive one.

## Technical Implementation and Code Examples

Using Lightfeed Extractor is straightforward and integrates seamlessly into TypeScript environments.

### Installation
The library is installed via npm:

```bash
npm install @lightfeed/extractor zod
```

### Configuring the Extractor
First, instantiate the extractor, providing it with a LangChain-compatible LLM. Here's an example with OpenAI:

```typescript
import { Extractor } from '@lightfeed/extractor';
import { ChatOpenAI } from '@langchain/openai'; // Or any other LangChain-compatible LLM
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

### Data Extraction
To perform an extraction, call the `extract` method with the HTML and the Zod schema:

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

### Handling Output and Errors
The `result` object returned by `extract` contains a boolean `success` property. If `true`, the valid data is found in `result.data`. If `false`, `result.errors` will contain details about validation or parsing failures. Crucially, `result.partialData` will contain any data that could be extracted and validated before an unrecoverable error occurred.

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

The robustness of this approach lies in the combination of intelligent content preprocessing, a flexible LLM interface, strict and recoverable validation with Zod, and the ability to dynamically interact with web pages through Playwright.

## Conclusion

Extracting structured data from the web is a complex task that requires a multifaceted, robust approach. While LLMs offer unprecedented potential for interpreting and extracting information from semi-structured text like HTML, their direct application is hampered by practical challenges related to token management, output reliability, and the diversity of web structures. Lightfeed Extractor was developed to overcome these obstacles, providing a comprehensive, production-grade solution that optimizes HTML preprocessing, ensures type-safe data with Zod, enables intelligent error recovery, and integrates with powerful browser automation tools. By encapsulating the underlying complexity, it lets data engineers focus on defining the data they want, rather than managing the idiosyncrasies of the web and LLMs. This library represents a significant step toward democratizing and strengthening AI-based web data extraction pipelines.

For more information on how we can help optimize your data pipelines and AI engineering solutions, we invite you to visit [https://www.educacionit.com](https://www.educacionit.com) for consulting services.
