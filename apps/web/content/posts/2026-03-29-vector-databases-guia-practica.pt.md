---
title: "Bancos de Dados Vetoriais: um Guia Prático"
excerpt: "Bancos de dados vetoriais são a infraestrutura-chave para sistemas RAG (Retrieval-Augmented Generation). Avaliamos Pinecone, Weaviate, Qdrant e pgvector em produção."
---

Bancos de dados vetoriais são a infraestrutura-chave para sistemas RAG (Retrieval-Augmented Generation). Avaliamos Pinecone, Weaviate, Qdrant e pgvector em produção. Aqui está a análise.

## O que é um banco de dados vetorial?

Um vector database armazena embeddings (representações numéricas de texto, imagens, áudio) e permite buscar por similaridade semântica em vez de igualdade exata.

```python
# Ejemplo conceptual
query = "cómo optimizo queries en BigQuery"
query_embedding = embed(query)  # [0.12, -0.34, 0.89, ...]

# Busca los documentos semánticamente más similares
results = vector_db.search(query_embedding, top_k=5)
# Devuelve documentos sobre BigQuery, SQL optimization, etc.
```

## pgvector: começando de forma simples

Se você já usa PostgreSQL, o pgvector é o ponto de partida natural:

```sql
-- Instalar extensión
CREATE EXTENSION vector;

-- Tabla con embeddings
CREATE TABLE documents (
  id SERIAL PRIMARY KEY,
  content TEXT,
  embedding vector(1536),  -- OpenAI ada-002 dimension
  metadata JSONB
);

-- Índice para búsqueda aproximada
CREATE INDEX ON documents USING ivfflat (embedding vector_cosine_ops)
WITH (lists = 100);

-- Búsqueda por similitud
SELECT content, 1 - (embedding <=> $1::vector) as similarity
FROM documents
ORDER BY embedding <=> $1::vector
LIMIT 10;
```

**Quando usar pgvector**: < 1M vetores, você já tem PostgreSQL, não quer infraestrutura adicional.

## Pinecone: gerenciado, sem fricção

```python
import pinecone
from openai import OpenAI

pinecone.init(api_key="...", environment="us-east-1-aws")
index = pinecone.Index("my-index")
openai_client = OpenAI()

def upsert_document(doc_id: str, text: str, metadata: dict):
    response = openai_client.embeddings.create(
        input=text,
        model="text-embedding-ada-002"
    )
    embedding = response.data[0].embedding
    
    index.upsert(vectors=[(doc_id, embedding, metadata)])

def search(query: str, top_k: int = 5, filter: dict = None) -> list:
    response = openai_client.embeddings.create(
        input=query,
        model="text-embedding-ada-002"
    )
    query_embedding = response.data[0].embedding
    
    results = index.query(
        vector=query_embedding,
        top_k=top_k,
        filter=filter,
        include_metadata=True
    )
    
    return results.matches
```

**Quando usar Pinecone**: > 1M vetores, você quer um serviço gerenciado, latência < 50ms é crítica.

## Qdrant: código aberto e self-hosted

```python
from qdrant_client import QdrantClient
from qdrant_client.models import Distance, VectorParams, PointStruct

client = QdrantClient(host="localhost", port=6333)

client.create_collection(
    collection_name="documents",
    vectors_config=VectorParams(size=1536, distance=Distance.COSINE),
)

client.upsert(
    collection_name="documents",
    points=[
        PointStruct(
            id=1,
            vector=embedding,
            payload={"content": text, "source": "blog"}
        )
    ]
)

results = client.search(
    collection_name="documents",
    query_vector=query_embedding,
    limit=5,
    query_filter=Filter(must=[FieldCondition(key="source", match=MatchValue(value="blog"))])
)
```

**Quando usar Qdrant**: Código aberto, self-hosted, você precisa de filtros complexos, custo é um fator crítico.

## Comparação

| Critério | pgvector | Pinecone | Qdrant |
|----------|----------|----------|--------|
| Configuração | Trivial | Trivial | Médio |
| Escala | < 1M | Ilimitada | > 10M |
| Latência | 10-50ms | < 10ms | 5-20ms |
| Custo | Baixo | Alto | Muito baixo |
| Filtros | SQL completo | Limitado | Avançado |
| Gerenciado | Via RDS | Sim | Sim (cloud) |

## Recomendação

1. **Comece com pgvector** se você já tem PostgreSQL e seu dataset tem menos de 500 mil documentos
2. **Migre para Qdrant** quando precisar de mais de 1 milhão de vetores e de self-hosting
3. **Use Pinecone** se o orçamento não for problema e você quiser zero operações
</content>
