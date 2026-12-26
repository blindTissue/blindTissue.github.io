---
layout: paper
og_image: /assets/img/papers/afterglow.png
order: 1
featured: true
figure: afterglow
title: "Afterglow: Forward Span Propagation for Query-Aware KV Cache Eviction"
short_title: "Afterglow: keep the whole answer, not just its first word"
description: "When a language model trims its memory, it keeps the start of an answer and loses the rest. Afterglow carries importance forward so the whole answer stays. With a live demo."
authors: [Sungwon Kim]
venue: "Under review, 2026"
venue_short: "Under review, 2026"
published: 2026/10/10
problem: "Language models save memory by deleting most of what they have read (their KV cache). Methods that use the question to decide what to keep find where an answer starts, then delete the rest of it, so the model gives cut-off or garbled answers."
idea: "Attention to an answer peaks on its first token and fades. Afterglow lets each token inherit a slowly fading share of the scores before it, so a high score at the start carries across the whole answer. No training, and it plugs into existing methods."
result: "First on NVIDIA's kvpress leaderboard among query-aware methods that read the text once."
card_problem: "Trimming a model's memory keeps the start of an answer and deletes the rest."
card_idea: "Each token inherits a fading share of the importance before it."
card_result: "First on NVIDIA's kvpress leaderboard among single-pass query-aware methods."
links:
  - { label: "Code in NVIDIA kvpress", url: "https://github.com/NVIDIA/kvpress/pull/310" }
  - { label: "alphaXiv", url: "https://www.alphaxiv.org/abs/2610.afterglow-query-aware-kv-cache-eviction" }
demo: afterglow
demo_name: Afterglow
demo_title: "Try it: can the model still read the code?"
demo_text: "The question is “What is the access code?” The bar under each token is its importance. Only the highest-scoring tokens are kept; the rest are crossed out."
demo_note: "The scores here are made up to show the pattern the paper describes. The rule is the real one: each token takes the larger of its own score and the previous token's score times the decay. The method also skips the first four tokens, which the demo leaves out."
bibtex: |
  @misc{kim2026afterglow,
    title  = {Afterglow: Forward Span Propagation for Query-Aware KV Cache Eviction},
    author = {Kim, Sungwon},
    year   = {2026},
    note   = {Under review}
  }
---

## When it does not help

Afterglow needs the question, because the question is what marks where an answer starts. It helps when the answer is one continuous piece of text, such as a name, a code or a title. It does not help when the answer is scattered across the text, for example counting words or following a chain of variables.
