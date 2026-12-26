---
layout: paper
og_image: /assets/img/papers/sparse-repairer.png
title: "Sparse Attention with Entropy-Triggered KV Refresh"
authors: [Yilin Guan, Sungwon Kim, Tianjian Li, Daniel Khashabi]
description: "SparseRepairer recomputes the KV cache with full attention when next-token entropy is high during sparse decoding."
links:
  - { label: "arXiv", url: "https://arxiv.org/abs/2611.38285" }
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

Reasoning models generate thousands of tokens, and each decoding step has to read the KV cache of all previous tokens. Query-aware sparse attention methods such as Quest read only the part that looks relevant to the current step. They work on pretrained models, but the generation drifts away from what full attention would have produced. With Qwen3-8B on MATH-500, Quest lowers accuracy from 86.3% to 67.0%. It also makes the outputs more than twice as long, which cancels out the savings.

## Where the errors come from

We first looked for the steps where sparse attention does the most damage. We decoded with full attention and switched to sparse attention only at selected steps, using Qwen3-8B on MATH-500. When those were the steps with high next-token entropy, about 15% of all steps, accuracy dropped by 10.8 points. With the same number of random steps it dropped by 1.4 points. On GPQA-Diamond the outputs also became longer, but accuracy changed little.

At the high-entropy steps there are two possible sources of error. The current step reads only part of the cache, and the cache itself was computed with sparse attention in earlier steps. Tested separately, the first costs 1.2 points and the second costs 8.0. Switching the current step back to full attention is therefore not enough, and the cache has to be recomputed too.

## Method

SparseRepairer decodes with sparse attention and tracks the entropy of the next-token distribution. When the entropy passes a threshold and at least 8 tokens have passed since the last refresh, it recomputes the KV entries added since the last refresh with full attention, and samples the next token from the resulting distribution. Then it goes back to sparse attention. The entropy under sparse attention predicts well whether the entropy under full attention is high (AUROC of 0.94 to 0.97), so no extra full-attention pass is needed to decide when to refresh.

{% include paper_figure.liquid src="sparse-repairer-figure.png" caption="Figure 1 from the paper." %}

## Results

| MATH-500, Qwen3-8B             | Accuracy | Tokens generated |
| ------------------------------ | -------- | ---------------- |
| Full attention                 | 86.3%    | 5,413            |
| SparseRepairer                 | 83.9%    | 6,932            |
| Refresh every 16 tokens (ReSA) | 81.0%    | 8,149            |
| Quest (no refresh)             | 67.0%    | 13,274           |

SparseRepairer uses 23% fewer refreshes per problem here than refreshing every 16 tokens. We also tested Qwen3-4B and DeepSeek-R1-Distill-Llama-8B, and AIME 2025, GPQA-Diamond and LiveCodeBench. MATH-500 with Qwen3-8B shows one of the largest gains over Quest. Periodic refresh has higher accuracy in two of the 24 comparisons, LiveCodeBench with Qwen3-4B and AIME with the DeepSeek model, both against refreshing every 32 tokens.

For wall-clock time, we built a GPU implementation and ran it with Qwen3-8B on 87 MATH-500 problems where full attention generates more than 8,000 tokens. With a budget of 2,048 cached tokens read per step, SparseRepairer has the same accuracy as full attention and takes 23.6% less time. With the smaller budget of 448 tokens used in the table above, it gets 65.5% on these problems, compared with 75.9% for full attention, and the time saved is only 4.4%.
