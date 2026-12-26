---
layout: paper
og_image: /assets/img/papers/vfold.png
title: "VFold: Symmetry-Aware Cross-Layer Value Cache Compression"
authors: [Neha Verma, Sungwon Kim, Kenton Murray, Kevin Duh]
description: "VFold aligns the value caches of adjacent layers and merges them, removing 25% of the KV cache without training."
links:
  - { label: "arXiv", url: "https://arxiv.org/abs/2610.12338" }
  - { label: "code", url: "https://github.com/nverma1/vfold" }
figure: vfold-figure.png
figure_caption: "Figure 1 from the paper. The alignment map T is folded into the weights offline, and the two layers then share one value cache."
venue: "Preprint, October 2026"
published: 2026/10/08
arxiv: "2610.12338"
pdf: https://arxiv.org/pdf/2610.12338
abstract: "While caching key-value (KV) states accelerates Large Language Model (LLM) decoding, this cache can dominate memory usage at long context lengths. One solution is to compress this memory by exploiting inter-layer cache similarities. However, most existing techniques necessitate architectural changes to LLMs and incur substantial overhead. In this work, we propose a symmetry-aware value cache merging strategy that reduces cache memory while avoiding both harmful performance degradation and architectural overhead during decoding. Furthermore, we show that this approach can be exploited alongside existing cache compression techniques, composing with high-ratio quantization or key cache pruning to reach compression ratios that neither method reaches alone, with minimal additional cost. Ultimately, our findings reveal a major source of underutilized capacity in the value cache, offering a simple yet highly effective direction for scaling context windows under memory constraints."
bibtex: |
  @misc{verma2026vfold,
    title         = {VFold: Symmetry-Aware Cross-Layer Value Cache Compression},
    author        = {Verma, Neha and Kim, Sungwon and Murray, Kenton and Duh, Kevin},
    year          = {2026},
    eprint        = {2610.12338},
    archivePrefix = {arXiv},
    primaryClass  = {cs.CL}
  }
---

At long contexts the KV cache can take more memory than the model weights. Adjacent layers store related values, but in different bases, so averaging them directly hurts accuracy.

VFold aligns the values of one layer to the other and folds the map and its inverse into the weights, which by itself leaves the output of the model unchanged. The two layers can then share one averaged value cache. This halves the value cache, which removes 25% of the full KV cache, and keeps at least 98% of the full-cache performance on RULER and LongBench across three models. We also combine it with 4-bit quantization and with key pruning. No training is needed.

All compressed methods in the table reduce the KV cache by 25%. The gap to CommonKV depends on the model: on Mistral Small 24B the two score about the same.

| RULER 16K, Llama 3.1 8B     | Accuracy |
| --------------------------- | -------- |
| Full cache                  | 92.5%    |
| VFold                       | 91.1%    |
| Averaging without alignment | 79.6%    |
| CommonKV                    | 76.9%    |
| MiniCache (values only)     | 63.9%    |
