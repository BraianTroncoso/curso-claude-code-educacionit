---
title: "Claude Code"
summary: "Anthropic's agentic CLI for coding — it reads your repo, edits files, runs commands, and opens PRs from the terminal, your editor, or the browser."
---

## What it is

A coding assistant that runs in your terminal (also available as a VS Code/JetBrains extension, a desktop app, or in the browser) and understands your entire repository, not just the open file.

## What it's for

- Writing features, fixing bugs, and writing tests by describing the task in natural language.
- Working directly with git: staging changes, writing commits, and opening pull requests.
- Connecting to your tools via MCP (Jira, Slack, Google Drive) and automating repetitive tasks with skills, hooks, and scheduled tasks.

## Getting started

```
curl -fsSL https://claude.ai/install.sh | bash
```

Then `cd` into your project and run `claude`. This very repository is built and maintained with Claude Code — you're seeing it in action in every class.

## Limitations

- Most uses require a paid Claude subscription (or API access).
- As with any agent, it's best to review diffs before accepting them for sensitive changes.
