---
title: "Context window and prompt caching"
summary: "How much text a model can consider at once, and how to reuse the repeated portion so it's cheaper and faster."
---

## What it is

The *context window* is the maximum number of tokens (text fragments) the model processes in a single call: instructions, history, documents, and the response. *Prompt caching* stores the processing of a repeated prompt prefix so you don't pay for it in full on every call.

## What it's for

- Large windows let you pass in entire documents or whole repositories.
- Caching lowers cost and latency for agents and chats with long, fixed instructions.

## Example

An agent that always starts with the same 50-page manual caches it: the first call pays for the full manual, and subsequent calls pay for only a fraction.

## Limitations

- More context isn't always better: the model can overlook data buried in the middle.
- The cache expires after a while and only works if the beginning of the prompt is identical.
