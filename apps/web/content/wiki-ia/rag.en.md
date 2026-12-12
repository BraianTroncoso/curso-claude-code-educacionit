---
title: "RAG (Retrieval-Augmented Generation)"
summary: "Technique that searches your documents for relevant information and feeds it to the model before it answers."
---

## What it is

RAG combines two steps: first *retrieving* the document fragments most relevant to the question, then *generating* the answer using those fragments as context.

## What it's for

- Answering questions about proprietary or recent information the model never saw during training.
- Reducing made-up answers and being able to cite where each piece of data came from.

## Example

A support chatbot searches the company's manuals for the three paragraphs most similar to the query and answers based on them.

## Limitations

- If the search retrieves poor fragments, the answer will be poor too.
- It requires keeping the document index up to date.
- With large context windows, it's sometimes enough to just pass in the full documents.
