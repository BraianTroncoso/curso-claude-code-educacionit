---
title: "Reasoning models"
summary: "Models that spend tokens \"thinking\" step by step before answering, improving performance on hard problems."
---

## What it is

Before giving the final answer, the model generates internal reasoning: it frames the problem, tries different paths, and checks its work. Many providers let you control how much "effort" or thinking budget to use.

## What it's for

- Math, programming, planning, and multi-step analysis.
- Agent tasks where it pays to think before acting.

## Example

Faced with a hard bug, the model reviews hypotheses and discards the ones that don't match the error before proposing a fix.

## Limitations

- More thinking means more tokens: higher cost and latency.
- For simple tasks (summarizing, classifying) it usually doesn't help.
