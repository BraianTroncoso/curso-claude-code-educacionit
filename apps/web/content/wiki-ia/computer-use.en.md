---
title: "Computer use and browser agents"
summary: "Models that operate a computer or a browser by looking at screenshots and using the mouse and keyboard."
---

## What it is

Instead of using an API, the model "sees" the screen through screenshots and responds with actions: clicking a coordinate, typing text, scrolling. This lets it use applications that have no integration.

## What it's for

- Automating tasks in legacy systems or websites without an API.
- Testing interfaces end-to-end the way a person would.

## Example

An agent fills out a data-entry form in an internal system, copying values from a spreadsheet.

## Limitations

- It's slower and more fragile than an API: a design change can break it.
- Reading web pages exposes it to *prompt injection*; it's best used in isolated environments with confirmation required for sensitive actions.
