---
layout: paper
og_image: /assets/img/papers/sparse-repairer.png
order: 5
figure: repair
title: "Sparse Attention with Entropy-Triggered KV Refresh"
short_title: "SparseRepairer: refresh the memory when the model is unsure"
description: "Fast sparse attention goes wrong at the moments a model is uncertain. SparseRepairer refreshes the cache at exactly those moments. With a live demo."
authors: [Yilin Guan, Sungwon Kim, Tianjian Li, Daniel Khashabi]
venue: "Preprint, November 2026"
venue_short: "Preprint, 2026"
published: 2026/11
arxiv: "2611.38285"
pdf: https://arxiv.org/pdf/2611.38285
problem: "Sparse attention makes each step cheaper by reading only part of the cache. In long reasoning, small errors build up in the cache, answers get worse, and the model rambles, which wastes the saving."
idea: "The damage shows at steps where the model is unsure what to say next. SparseRepairer watches that uncertainty (entropy). When it is high, it recomputes the recent cache with full attention, then goes back to the cheap mode."
result: "On 500 competition-style math problems, accuracy rose from 67% to 84% (full attention: 86%) and answers were about half as long. On long problems it matched full attention in 24% less time."
card_line: "Cheap attention fails when the model is unsure, so refresh the cache right then: 67% to 84% on MATH-500."
links:
  - { label: "arXiv", url: "https://arxiv.org/abs/2611.38285" }
demo: repair
demo_title: "Try it: when should the cache be refreshed?"
demo_text: "The line is how unsure the model is at each step. Dots mark refreshes. Compare refreshing when it is unsure with refreshing on a fixed schedule, using the same number of refreshes."
demo_note: "The uncertainty curve is made up. The refresh rule is the paper's: refresh when entropy passes the threshold, at least 8 tokens apart."
bars_title: "Accuracy on MATH-500, Qwen3 8B"
bars:
  - { label: "Full attention", value: 86.3 }
  - { label: "SparseRepairer", value: 83.9, main: true }
  - { label: "Refresh every 16 tokens", value: 81.0 }
  - { label: "Sparse attention only", value: 67.0 }
bars_note: "SparseRepairer also refreshed 23% less often than the fixed schedule. Gains are smaller on other benchmarks, and in two settings the fixed schedule does better."
abstract: "Sparse attention reduces the per-step decoding cost of language models trained with full attention. However, it can lower accuracy and lengthen generations, offsetting the per-step savings with additional tokens. We find that sparse-attention errors are most detrimental at steps where the full-attention next-token entropy is high: applying sparse attention only at these steps degrades accuracy far more than applying it at an equal number of randomly selected steps. We further find that most of the degradation at these high-entropy steps stems from errors accumulated in the key-value (KV) cache during earlier sparse decoding, which persist even when the current step uses full attention. Motivated by these findings, we propose SparseRepairer, a method which uses sparse next-token entropy to trigger a KV refresh: a full-attention pass that recomputes and replaces the cached KV states to yield the dense next-token distribution for sampling. Across three reasoning models and four benchmarks, SparseRepairer improves accuracy by up to 18.0 percentage points and reduces generation length by up to 49.1% over Quest, while achieving better accuracy–efficiency trade-offs than periodic refresh with both Quest and TidalDecode. With an optimized GPU implementation, SparseRepairer matches dense decoding accuracy with 23.6% lower wall-clock time and runs 7.9% faster than periodic refresh on 87 long-generation MATH-500 problems."
bibtex: |
  @misc{guan2026sparse,
    title         = {Sparse Attention with Entropy-Triggered KV Refresh},
    author        = {Guan, Yilin and Kim, Sungwon and Li, Tianjian and Khashabi, Daniel},
    year          = {2026},
    eprint        = {2611.38285},
    archivePrefix = {arXiv},
    primaryClass  = {cs.CL}
  }
---
