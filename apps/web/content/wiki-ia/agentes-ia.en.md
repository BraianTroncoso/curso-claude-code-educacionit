---
title: "AI Agents"
summary: "Systems where a model decides on its own what steps to take and which tools to use to accomplish a goal."
---

## What it is

An agent is a language model that works in a loop: it thinks, calls a tool, looks at the result, and decides the next step, until the task is done. Unlike a fixed *workflow*, the path isn't written in advance.

## What it's for

- Open-ended, multi-step tasks: researching, coding, analyzing data.
- Automating processes where fixed rules aren't enough.

## Example

A coding assistant is told "fix the failing test": it reads the error, opens the files, edits them, reruns the tests, and repeats until they pass.

## Limitations

- They're more expensive and slower than a single model call.
- Errors can compound; it's best to give them narrow tools and human checkpoints.
- A simple workflow often solves the problem better than an agent.
