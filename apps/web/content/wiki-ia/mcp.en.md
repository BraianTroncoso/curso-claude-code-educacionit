---
title: "Model Context Protocol (MCP)"
summary: "Open standard for connecting AI models to tools, files, and external data in a uniform way."
---

## What it is

MCP is an open protocol that defines how an AI application (the *client*) connects to *servers* that expose tools, resources, and prompts. It's often compared to a "USB-C for AI": a single way to plug the model into many systems.

## What it's for

- Giving an assistant access to your database, your repository, or your calendar without writing a separate integration for each model.
- Reusing the same server from different compatible clients (coding assistants, desktop apps, custom agents).

## Example

A GitHub MCP server exposes tools like "list issues" or "create pull request." The assistant discovers them when it connects and calls them whenever the task requires it.

## Limitations

- Every server you connect expands what the model can do: you need to review permissions and origin before installing one.
- It exposes tools, but doesn't decide when it's appropriate to use them; that still depends on the model and the agent's design.
