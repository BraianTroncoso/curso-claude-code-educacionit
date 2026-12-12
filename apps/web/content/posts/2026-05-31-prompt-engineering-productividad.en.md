---
title: "Prompt Engineering for Productivity"
excerpt: "Prompt engineering isn't a mystical skill — it's a concrete set of techniques that dramatically improve the quality of LLM responses. Here are the ones with the biggest impact on my workflow."
---

Prompt engineering isn't a mystical skill — it's a concrete set of techniques that dramatically improve the quality of LLM responses. Here are the ones with the biggest impact on my workflow.

## Why prompting matters

With the same model (GPT-4o, Claude 3.5), a well-built prompt can:
- Reduce hallucinations by 60-70%
- Improve the consistency of the output format
- Get more specific, actionable answers
- Reduce the number of iterations needed to reach the result

## Technique 1: Role assignment with specific context

```
❌ Bad:
"Review this Python code."

✅ Good:
"You are a senior Python engineer specialized in data pipelines and performance.
You have 10 years of experience in high-scale systems. Your task is to review
the following code and identify:
1. Performance issues (memory, CPU, I/O)
2. Possible unhandled exceptions
3. Python-specific antipatterns
4. Suggestions with a concrete fix, not general theory.

Code:
[code here]"
```

## Technique 2: Few-shot examples

Examples are more powerful than instructions:

```
Classify the following support ticket into a category.

Available categories: BILLING, TECHNICAL, ACCOUNT, DELIVERY, OTHER

Examples:
Input: "My package hasn't arrived, it's already been 5 days"
Output: DELIVERY

Input: "I was charged twice for the same order"
Output: BILLING

Input: "I can't log in to my account"
Output: ACCOUNT

Input: "The app crashes when I try to add to cart"
Output: TECHNICAL

Now classify this one:
Input: "I want to change my password because I forgot it"
Output:
```

## Technique 3: Chain of Thought (CoT)

For reasoning tasks, ask the model to think step by step:

```
Analyze whether this email marketing campaign was successful.
Think step by step before giving your conclusion.

Data:
- Sent: 50,000 emails
- Opened: 8,500 (17% open rate)
- Clicks: 1,200 (14.1% CTR)
- Conversions: 48 (4% conversion rate)
- Revenue generated: $14,400
- Campaign cost: $2,800

Show your reasoning before the final conclusion.
```

This produces deeper, less error-prone analysis than directly asking "was it successful?".

## Technique 4: Explicit constraints

```
Write an email rejecting a vendor's proposal.

CONSTRAINTS (all mandatory):
- Maximum 150 words
- Professional but warm tone, not cold
- Do not mention the specific reason for rejection
- Leave the door open for future collaboration
- In neutral English
- First paragraph: thanks
- Second paragraph: decision
- Third paragraph: future
```

## Technique 5: Explicit output format

```
Generate a competitive analysis of the following 3 companies.

REQUIRED OUTPUT FORMAT:
## [Company Name]
**Strengths**: [bulleted list]
**Weaknesses**: [bulleted list]
**Opportunity for us**: [1-2 sentences]
**Competitive score**: [number from 1 to 10]

Don't use any other format. Don't add an introduction or conclusion.
```

## Technique 6: Iteration with feedback

Instead of writing the perfect prompt upfront, use an improvement cycle:

```
Step 1: "Summarize this document in 3 bullets"
Step 2: "The third bullet is incomplete. Expand it with more detail about X"
Step 3: "Now rewrite the 3 bullets in executive format, more concrete"
```

## Technique 7: Delimiters to separate instructions from data

```
Classify the text delimited by triple quotes according to sentiment.

Answer: only "POSITIVE", "NEGATIVE", or "NEUTRAL". No explanation.

"""
The product arrived earlier than expected and the quality exceeded my expectations.
I would definitely buy again.
"""
```

Delimiters (```, ----, ===) prevent the model from confusing instructions with content.

## Template for code tasks

```
CONTEXT: [Describe the system/project in 2-3 lines]

TASK: [What exactly you need it to do]

CONSTRAINTS:
- [Technical constraint 1]
- [Technical constraint 2]

EXISTING CODE:
```python
[code here]
```

EXPECTED OUTPUT: [Describe the exact output you expect]

IMPORTANT NOTE: [Any context the model shouldn't ignore]
```

## Tools for iterating on prompts

- **PromptFlow** (Azure): Systematic prompt testing
- **LangSmith**: Traceability for LangChain chains
- **Promptfoo**: Open source, CI/CD for prompts
- **Weights & Biases Prompts**: For ML workflows

Prompt engineering is a skill that improves with practice. The key: iterate fast, measure the output, and document what works.
