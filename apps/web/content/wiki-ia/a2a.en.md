---
title: "Agent2Agent (A2A)"
summary: "Open protocol that lets AI agents from different vendors discover each other and collaborate."
---

## What it is

A2A defines how one agent delegates a task to another, even if they are built with different frameworks or run at different companies. Each agent publishes a "card" describing what it can do and how to contact it.

## What it's for

- Building flows where a coordinating agent distributes work among specialist agents.
- Integrating third-party agents without knowing their internal code.

## Example

A travel agent asks an airline agent to quote flights and a hotel agent to check availability, then combines the responses.

## Limitations

- It's a young standard: support varies by framework.
- It complements MCP rather than replacing it: MCP connects an agent to tools; A2A connects agents to each other.
