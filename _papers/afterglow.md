---
layout: paper
og_image: /assets/img/papers/afterglow.png
title: "Afterglow: Forward Span Propagation for Query-Aware KV Cache Eviction"
authors: [Sungwon Kim]
description: "Afterglow carries query attention scores forward with decay so that KV cache eviction keeps more of the answer span."
links:
  - { label: "code (kvpress)", url: "https://github.com/NVIDIA/kvpress/pull/310" }
  - { label: "alphaXiv", url: "https://www.alphaxiv.org/abs/2610.afterglow-query-aware-kv-cache-eviction" }
demo: afterglow
demo_text: 'The query is "What is the access code?" The bar under each token is its score, and the tokens with the highest scores are kept. The scores are made up for this example. The update rule is the one in the paper, except that the method also skips the first four tokens.'
venue: "Under review, 2026"
published: 2026/10/10
bibtex: |
  @misc{kim2026afterglow,
    title  = {Afterglow: Forward Span Propagation for Query-Aware KV Cache Eviction},
    author = {Kim, Sungwon},
    year   = {2026},
    note   = {Under review}
  }
---

Query-aware KV cache eviction scores each context token by the attention it gets from the query. The first token of the answer usually gets a high score, and the tokens after it get much lower ones. At a small budget the start of the answer is kept and the rest is evicted, so the model returns a truncated or wrong answer.

In Afterglow, each token's score becomes the larger of its own score and the previous token's updated score multiplied by a decay. The high score at the start of the answer then carries over to the tokens that follow. This only makes sense when the answer is a contiguous span, so it does not help on tasks like common-word extraction or variable tracking.

No training is involved, and the update can be added on top of other query-aware scoring methods. It is currently first on the NVIDIA kvpress leaderboard among query-aware single-pass methods.
