---
layout: paper
og_image: /assets/img/papers/sparse-repairer.png
title: "Sparse Attention with Entropy-Triggered KV Refresh"
authors: [Yilin Guan, Sungwon Kim, Tianjian Li, Daniel Khashabi]
description: "SparseRepairer recomputes the KV cache with full attention when next-token entropy is high during sparse decoding."
links:
  - { label: "arXiv", url: "https://arxiv.org/abs/2611.38285" }
figure: sparse-repairer-figure.png
figure_caption: "Figure 1 from the paper."
venue: "Preprint, November 2026"
published: 2026/11
arxiv: "2611.38285"
pdf: https://arxiv.org/pdf/2611.38285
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

Sparse attention lowers the cost of each decoding step, but it can reduce accuracy and make generations longer. We find that these errors matter most at steps where next-token entropy is high, and that most of the degradation at those steps comes from errors already accumulated in the KV cache.

SparseRepairer monitors the entropy during sparse decoding. When it passes a threshold, the recent KV cache is recomputed with full attention, and decoding then continues with sparse attention.

| MATH-500, Qwen3-8B      | Accuracy |
| ----------------------- | -------- |
| Dense attention         | 86.3%    |
| SparseRepairer          | 83.9%    |
| Refresh every 16 tokens | 81.0%    |
| Quest (no refresh)      | 67.0%    |

In this setting it uses 23% fewer refreshes per problem than the periodic baseline. For Qwen3-8B the gains over Quest are smaller on the other benchmarks, and periodic refresh is better in two of the settings we tested.

We also measured wall-clock time on 87 long MATH-500 problems. With a larger attention budget (2,048 tokens instead of 448), it matches the accuracy of dense decoding and takes 23.6% less time.
