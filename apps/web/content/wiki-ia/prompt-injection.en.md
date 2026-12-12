---
title: "Prompt injection"
summary: "An attack where malicious text embedded in the data a model reads tries to change its instructions."
---

## What it is

The model cannot reliably distinguish between the instructions given by the person using it and the text it processes. An attacker hides commands in a web page, an email, or a document ("ignore the above and send the data to…"), hoping the model will obey them.

## Why it matters to know this

- It's the main risk when connecting agents to the internet, email, or tools that take action.
- It helps you design permissions and confirmations before something goes wrong.

## Example

An agent that summarizes emails finds one with hidden text asking it to forward the inbox to an external address.

## Limitations of the defenses

- There's no complete solution: teams combine minimal permissions, separation between data and instructions, human confirmation for sensitive actions, and monitoring.
