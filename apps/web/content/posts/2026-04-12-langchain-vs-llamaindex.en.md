---
title: "LangChain vs LlamaIndex: An Honest Comparison"
excerpt: "After using both frameworks in real projects, here's an honest take on when to reach for LangChain, when LlamaIndex makes more sense, and when neither is worth the overhead."
---

LangChain and LlamaIndex are the two most popular frameworks for building LLM applications. After using both in real projects, here's the honest analysis.

## LangChain

LangChain is the more general-purpose framework: chains, agents, tools, memory, routing. If you want to orchestrate LLMs with external tools, LangChain has the ecosystem for it.

```python
from langchain_openai import ChatOpenAI
from langchain.agents import create_react_agent, AgentExecutor
from langchain.tools import tool
from langchain import hub

llm = ChatOpenAI(model="gpt-4o", temperature=0)

@tool
def search_database(query: str) -> str:
    """Search the internal database for relevant information."""
    results = db.execute(query)
    return str(results[:5])

@tool
def get_current_price(product_id: str) -> str:
    """Get the current price for a product."""
    return str(price_api.get(product_id))

tools = [search_database, get_current_price]
prompt = hub.pull("hwchase17/react")

agent = create_react_agent(llm, tools, prompt)
agent_executor = AgentExecutor(agent=agent, tools=tools, verbose=True)

result = agent_executor.invoke({"input": "What is the current price of product ABC123?"})
```

**Strengths**:
- Massive ecosystem of integrations
- Flexible agents with tool use
- Good documentation

**Weaknesses**:
- Excessive abstraction that makes debugging harder
- Frequent breaking changes between versions
- Overhead for simple use cases

## LlamaIndex

LlamaIndex is optimized for RAG and search over your own documents:

```python
from llama_index.core import VectorStoreIndex, SimpleDirectoryReader, Settings
from llama_index.llms.openai import OpenAI
from llama_index.embeddings.openai import OpenAIEmbedding

Settings.llm = OpenAI(model="gpt-4o")
Settings.embed_model = OpenAIEmbedding(model="text-embedding-3-small")

# Indexar documentos
documents = SimpleDirectoryReader("./docs").load_data()
index = VectorStoreIndex.from_documents(documents)

# Query engine con RAG automático
query_engine = index.as_query_engine(
    similarity_top_k=5,
    response_mode="compact"
)

response = query_engine.query(
    "¿Cuáles son los principales riesgos mencionados en los contratos?"
)
print(response)
```

**Strengths**:
- RAG out-of-the-box with very little code
- Excellent for structured documents
- Connectors for many sources (PDFs, Notion, databases)
- More stable than LangChain

**Weaknesses**:
- Less flexible for complex agent workflows
- Smaller ecosystem

## When to use each

| Use case | Recommendation |
|-------------|---------------|
| RAG over your own documents | LlamaIndex |
| Agents with multiple tools | LangChain |
| Chatbot over a knowledge base | LlamaIndex |
| Complex LLM pipeline | LangChain |
| New, simple project | LlamaIndex |
| Integration with external APIs | LangChain |

## The alternative: neither

For many use cases, the official OpenAI/Anthropic SDKs are enough, and simpler:

```python
from openai import OpenAI

client = OpenAI()

def rag_simple(query: str, context: str) -> str:
    response = client.chat.completions.create(
        model="gpt-4o",
        messages=[
            {"role": "system", "content": f"Context:\n{context}"},
            {"role": "user", "content": query}
        ]
    )
    return response.choices[0].message.content
```

If your use case fits in 20 lines of code with the direct SDK, you don't need a framework.

## Conclusion

- **LlamaIndex** for RAG and document search
- **LangChain** for agents and multi-tool pipelines
- **Direct SDK** for simple cases

Avoid the hype of adopting frameworks by default. Start simple, add abstraction when you actually need it.
