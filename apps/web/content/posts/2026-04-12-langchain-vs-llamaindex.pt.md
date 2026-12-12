---
title: "LangChain vs LlamaIndex: Uma Comparação Honesta"
excerpt: "Depois de usar os dois frameworks em projetos reais, aqui vai uma visão honesta sobre quando usar LangChain, quando LlamaIndex faz mais sentido e quando nenhum dos dois vale o overhead."
---

LangChain e LlamaIndex são os dois frameworks mais populares para construir aplicações com LLMs. Depois de usar os dois em projetos reais, aqui vai a análise honesta.

## LangChain

LangChain é o framework mais geral: chains, agentes, ferramentas, memória, routing. Se você quer orquestrar LLMs com ferramentas externas, o LangChain tem o ecossistema para isso.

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

**Pontos fortes**:
- Ecossistema enorme de integrações
- Agentes flexíveis com tool use
- Boa documentação

**Pontos fracos**:
- Abstração excessiva que dificulta o debugging
- Breaking changes frequentes entre versões
- Overhead para casos simples

## LlamaIndex

O LlamaIndex é otimizado para RAG e busca sobre documentos próprios:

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

**Pontos fortes**:
- RAG pronto para uso, com muito pouco código
- Excelente para documentos estruturados
- Conectores para muitas fontes (PDFs, Notion, bancos de dados)
- Mais estável que o LangChain

**Pontos fracos**:
- Menos flexível para workflows complexos de agentes
- Ecossistema menor

## Quando usar cada um

| Caso de uso | Recomendação |
|-------------|---------------|
| RAG sobre documentos próprios | LlamaIndex |
| Agentes com múltiplas ferramentas | LangChain |
| Chatbot sobre knowledge base | LlamaIndex |
| Pipeline complexo de LLMs | LangChain |
| Projeto novo e simples | LlamaIndex |
| Integração com APIs externas | LangChain |

## A alternativa: nenhum dos dois

Para muitos casos de uso, os SDKs oficiais da OpenAI/Anthropic já são suficientes, e mais simples:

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

Se o seu caso de uso cabe em 20 linhas de código com o SDK direto, você não precisa de um framework.

## Conclusão

- **LlamaIndex** para RAG e busca em documentos
- **LangChain** para agentes e pipelines com múltiplas ferramentas
- **SDK direto** para casos simples

Evite o hype de adotar frameworks por padrão. Comece simples, adicione abstração quando realmente precisar dela.
