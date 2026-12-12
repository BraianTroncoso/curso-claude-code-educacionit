---
title: "Subagents"
summary: "Helper agents that receive a portion of a task with their own context and return only the result."
---

## What it is

A main agent delegates a subtask to another agent with its own instructions and tools. The subagent works in a separate context window and returns a summary.

## What it's for

- Keeping the main agent's context clean on long tasks.
- Specializing: one subagent reviews security, another writes tests.
- Parallelizing independent searches or analyses.

## Example

This repository defines subagents under `.claude/agents/`, such as `content-reviewer`, which reviews user-facing text without being able to edit files.

## Limitations

- The subagent doesn't see the whole conversation: you need to give it a clear, complete brief.
- More agents means more token consumption.
