---
layout: paper
og_image: /assets/img/papers/afterglow.png
title: "Afterglow: Propagating Importance Forward to Retain Answer Spans in Query-Aware KV Cache Eviction"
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
    title  = {Afterglow: Propagating Importance Forward to Retain Answer Spans in Query-Aware KV Cache Eviction},
    author = {Kim, Sungwon},
    year   = {2026},
    note   = {Under review}
  }
---

When the question is known before the context is compressed, eviction can be query-aware: each context token is scored by the attention the question pays to it, and the tokens with the lowest scores are evicted. SnapKV and several later methods work this way.

These scores are good at finding where the answer starts. The first token of the answer usually gets a high score, but the attention drops quickly over the tokens that follow. At a small budget the start of the answer is kept and the rest is evicted, so the model starts the answer correctly and then truncates it or gets the rest wrong. This is a problem when the answer has to be copied exactly, such as an ID, a value or a title.

Afterglow changes the scores before the eviction step. Each token gets the larger of its own score and the updated score of the previous token multiplied by a decay γ between 0 and 1:

> s′(t) = max( s(t), γ · s′(t − 1) )

Here s(t) is the original score of the token at position t.

A high score at the start of the answer then carries over to the tokens after it and fades with distance. The first four tokens of the context are left out as sources. They act as attention sinks and tend to have high scores whatever the question is, so they would raise the scores of unrelated tokens next to them.

The budget stays the same. The raised tokens compete with all the others, so keeping more of the answer means evicting something else. No training is involved. The update runs on the scores of an existing method, and with a rescaling by powers of γ it becomes a cumulative maximum, so it can be computed for all layers and heads at once.

## When it helps

Afterglow is meant for questions whose answer is one contiguous span of the context. It does not help when the answer is spread out, as in common-word extraction or variable tracking. It also needs the question to be known, since query-agnostic scores have no peak at the start of the answer to carry forward.

The method has been merged into NVIDIA's kvpress library. It is currently first on the kvpress leaderboard among query-aware single-pass methods.
