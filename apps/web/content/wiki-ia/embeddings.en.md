---
title: "Embeddings and vector databases"
summary: "Numeric representations of a text's meaning that enable similarity search instead of exact-word matching."
---

## What it is

An *embedding* is a list of numbers (a vector) that summarizes the meaning of a text. Texts with similar meaning end up close to each other. A *vector database* stores those vectors and quickly finds the ones closest to a query.

## What it's for

- Semantic search: "how do I change my password" finds "reset password."
- It's the foundation of the retrieval step in RAG, recommendations, and duplicate detection.

## Example

Using the `pgvector` extension, a Postgres table stores each article's embedding, and a query sorts results by distance to the question's embedding.

## Limitations

- Vectors from one embedding model don't work with another: switching models forces you to recompute everything.
- For proper nouns or exact codes, keyword search tends to work better; many systems combine both.
