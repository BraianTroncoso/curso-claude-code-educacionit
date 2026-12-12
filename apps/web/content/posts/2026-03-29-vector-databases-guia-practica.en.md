---
title: "Vector Databases: a Practical Guide"
excerpt: "Vector databases are the key infrastructure for RAG (Retrieval-Augmented Generation) systems. We evaluate Pinecone, Weaviate, Qdrant, and pgvector in production."
---

Vector databases are the key infrastructure for RAG (Retrieval-Augmented Generation) systems. We evaluate Pinecone, Weaviate, Qdrant, and pgvector in production. Here's the analysis.

## What is a vector database?

A vector database stores embeddings (numeric representations of text, images, audio) and allows searching by semantic similarity instead of exact equality.

```python
# Ejemplo conceptual
query = "cómo optimizo queries en BigQuery"
query_embedding = embed(query)  # [0.12, -0.34, 0.89, ...]

# Busca los documentos semánticamente más similares
results = vector_db.search(query_embedding, top_k=5)
# Devuelve documentos sobre BigQuery, SQL optimization, etc.
```

## pgvector: starting simple

If you're already using PostgreSQL, pgvector is the natural starting point:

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

**When to use pgvector**: < 1M vectors, you already have PostgreSQL, you don't want additional infrastructure.

## Pinecone: managed, frictionless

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

**When to use Pinecone**: > 1M vectors, you want a managed service, latency < 50ms is critical.

## Qdrant: open source and self-hosted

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

**When to use Qdrant**: Open source, self-hosted, you need complex filters, cost is a critical factor.

## Comparison

| Criterion | pgvector | Pinecone | Qdrant |
|----------|----------|----------|--------|
| Setup | Trivial | Trivial | Medium |
| Scale | < 1M | Unlimited | > 10M |
| Latency | 10-50ms | < 10ms | 5-20ms |
| Cost | Low | High | Very low |
| Filters | Full SQL | Limited | Advanced |
| Managed | Via RDS | Yes | Yes (cloud) |

## Recommendation

1. **Start with pgvector** if you already have PostgreSQL and your dataset is < 500K documents
2. **Migrate to Qdrant** when you need more than 1M vectors and self-hosting
3. **Use Pinecone** if budget isn't an issue and you want zero operations
</content>
