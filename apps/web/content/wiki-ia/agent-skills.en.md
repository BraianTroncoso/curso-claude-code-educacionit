---
title: "Agent Skills"
summary: "Folders with instructions, scripts, and resources that an agent loads only when a task calls for them."
---

## What it is

A *skill* is a folder with a `SKILL.md` file (name, description, and instructions) and, optionally, scripts or templates. The agent first reads only the description and loads the rest once it decides the skill applies.

## What it's for

- Teaching an agent one of your team's procedures (for example, how to review a PR) without repeating it in every conversation.
- Saving context: the detailed instructions only come in when they're actually needed.

## Example

This very repository has the `review-pr` skill under `.claude/skills/`, which guides the review of changes against a list of risks.

## Limitations

- If the description is vague, the agent may fail to trigger it, or trigger it too often.
- A skill with scripts executes code: it's best to only use skills from trusted sources.
