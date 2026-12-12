---
title: "Open-weight models"
summary: "Models whose weights can be downloaded to run on your own infrastructure and adapt."
---

## What it is

An *open-weight* model publishes its weights (the trained parameters) so anyone can download and run them. It's not always "open source" in the strict sense: the license may restrict usage, and the training data is usually not published.

## What it's for

- Keeping data in-house or working offline.
- Fine-tuning the model to your own domain.
- Controlling costs at scale.

## Example

A team downloads a model from Hugging Face and serves it on their own servers to classify internal documents that can't leave the network.

## Limitations

- Running large models requires GPUs and operational know-how.
- You need to read each model's license before using it commercially.
