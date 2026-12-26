---
layout: paper
og_image: /assets/img/papers/what-survives-eviction.png
order: 3
featured: true
figure: eviction
title: "What Survives Eviction? Information Recall Locality in Transformer KV Caches"
short_title: "What Survives Eviction? What a model still knows after its cache is deleted"
description: "Delete a fact from a language model's cache and it is gone. Delete a feeling and later mentions partly bring it back. TMLR 2026, with real results to explore."
authors: [Sungwon Kim, Daniel Khashabi]
venue: "Transactions on Machine Learning Research (TMLR), October 2026"
venue_short: "TMLR 2026"
journal: "Transactions on Machine Learning Research"
published: 2026/10
pdf: https://openreview.net/pdf?id=eAMLpW74rV
problem: "Many methods save memory by deleting parts of a model's cache. Later tokens have already seen the deleted ones, so does the model still know what they said?"
idea: "Put a pair such as “doctor Alice” in the text, delete chosen tokens from the cache after reading, and ask about it. Compare facts (Alice's job) with feelings (was the concert good?)."
result: "Facts live almost only where they were written. Even if Alice is mentioned again later, deleting the pair drops right answers from 82% to 1%. Feelings spread to later words: right answers drop from 87% to 65%, where guessing gives 50%."
card_problem: "If part of a model's cache is deleted, does it still know what was there?"
card_idea: "Delete chosen words after reading, then ask about them."
card_result: "Facts vanish (82% right to 1%). Feelings partly survive (87% to 65%) if the subject comes up again."
links:
  - { label: "OpenReview", url: "https://openreview.net/forum?id=eAMLpW74rV" }
  - { label: "Code", url: "https://github.com/blindTissue/recall_locality" }
demo: eviction
demo_name: eviction
demo_title: "Try it: delete words from the model's memory"
demo_text: "The model has read the whole text. Tap a word to delete it from the cache, then see how often the model still answers correctly."
demo_note: "Real results: accuracy averaged over eight models from 0.6 to 8 billion parameters. Guessing would score 50% on the feeling question; models often decline to answer instead, which counts as wrong."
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
