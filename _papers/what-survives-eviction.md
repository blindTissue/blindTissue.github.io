---
layout: paper
og_image: /assets/img/papers/what-survives-eviction.png
title: "What Survives Eviction? Information Recall Locality in Transformer KV Caches"
authors: [Sungwon Kim, Daniel Khashabi]
description: "We evict chosen tokens from the KV cache and measure how much of their information the model can still recall. TMLR 2026."
links:
  - { label: "openreview", url: "https://openreview.net/forum?id=eAMLpW74rV" }
  - { label: "code", url: "https://github.com/blindTissue/recall_locality" }
demo: eviction
demo_text: "Click a word to evict its tokens from the cache. The accuracy is from the paper, averaged over eight models. The two modes (mentioned once, mentioned again) average over different prompt formats, so they should not be compared with each other."
venue: "Transactions on Machine Learning Research (TMLR), October 2026"
journal: "Transactions on Machine Learning Research"
published: 2026/10
pdf: https://openreview.net/pdf?id=eAMLpW74rV
abstract: "During autoregressive generation, transformer-based language models rely on the KV cache as their record of prior context. We study information recall locality in LLMs. Specifically, we ask whether transformer-based language models can recall the information that token(s) carried after their original KV cache entries are removed. We study this question on a suite of association recall tasks in which we measure the recall of factual and sentiment information (e.g., “doctor Alice” vs. “dingy bowl”), under various KV cache eviction scenarios. Our evaluation of eight instruction-tuned models (0.6B–8B parameters), with two larger hybrid-attention models (27B and 30B) that largely reproduce the same patterns, leads to three observed patterns: (1) When all token-caches of a target association are evicted, factual recall drops to near zero and sentiment recall falls to the level of settings where the association was never present, in the eight main models. (2) When only one side of an associated pair is evicted (the entity or the attribute), partial recovery occurs if the surviving side appeared after the evicted one in the original context. (3) For sentiment, re-mentioning the target entity later in the context partially recovers the evicted information, whereas factual recall benefits little from such re-mention. These results show that recall from the KV cache is strongly local for factual information, while sentiment information is more readily recoverable from later cache entries of the associated entity."
bibtex: |
  @article{kim2026what,
    title   = {What Survives Eviction? Information Recall Locality in Transformer {KV} Caches},
    author  = {Kim, Sungwon and Khashabi, Daniel},
    journal = {Transactions on Machine Learning Research},
    issn    = {2835-8856},
    year    = {2026},
    url     = {https://openreview.net/forum?id=eAMLpW74rV}
  }
---

KV cache eviction removes the entries of past tokens, but later tokens have already attended to them. We ask how much of the evicted information the model can still recall.

We place associations such as "doctor Alice" (factual) or "dingy bowl" (sentiment) in the context, evict chosen tokens after prefill, and then query the model. The table shows accuracy averaged over eight models from 0.6B to 8B, when the entity is mentioned again later in the context.

|                                | Factual | Sentiment |
| ------------------------------ | ------- | --------- |
| No eviction                    | 81.7%   | 86.6%     |
| Pair evicted                   | 1.4%    | 64.7%     |
| Pair and later mention evicted | 0.1%    | 28.0%     |

Factual recall is mostly local to the evicted tokens. Sentiment partly carries over to the later mention of the entity. If only one word of the pair is evicted, recall partly recovers, mainly when the remaining word came second. Random guessing would score 50% on the sentiment question. The model can go below that because it often declines to answer.
