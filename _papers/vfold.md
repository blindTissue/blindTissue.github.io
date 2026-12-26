---
layout: paper
og_image: /assets/img/papers/vfold.png
order: 4
figure: vfold
title: "VFold: Symmetry-Aware Cross-Layer Value Cache Compression"
short_title: "VFold: two layers, one cache"
description: "Neighboring layers of a language model store related values in different coordinates. VFold lines them up so two layers share one cache. With a live demo."
authors: [Neha Verma, Sungwon Kim, Kenton Murray, Kevin Duh]
venue: "Preprint, October 2026"
venue_short: "Preprint, 2026"
published: 2026/10/08
arxiv: "2610.12338"
pdf: https://arxiv.org/pdf/2610.12338
problem: "At long lengths, a model's cache can take more memory than the model itself. Neighboring layers store related values, but averaging them directly loses accuracy."
idea: "The two layers hold similar information in different coordinates. VFold turns one layer's values to match the other's and builds the reverse turn into the model's weights, so the model computes exactly the same thing. Then the two layers can share one averaged cache."
result: "Half the value cache (a quarter of all cache memory) is gone, and at least 98% of full accuracy stays on two long-text benchmarks across three models, with no retraining."
card_line: "Lines up neighboring layers so they share one cache: a quarter less cache memory, at least 98% of the accuracy."
links:
  - { label: "arXiv", url: "https://arxiv.org/abs/2610.12338" }
  - { label: "Code", url: "https://github.com/nverma1/vfold" }
demo: vfold
demo_title: "Try it: share one cache between two layers"
demo_text: "Each dot is what one layer stores for one token. Lines join the same token in both layers. Turn alignment on, then change how differently the second layer is turned."
demo_note: "A two-dimensional toy with made-up points and a simple least-squares fit, computed live. Real value vectors have over a hundred dimensions, and VFold also matches up attention heads. On real text, the paper's aligned average reaches a similarity of about 0.85 to both layers."
bars_title: "Accuracy on RULER at 16,000 tokens, Llama 3.1 8B"
bars:
  - { label: "Full cache", value: 92.5 }
  - { label: "VFold", value: 91.1, main: true }
  - { label: "Averaging without alignment", value: 79.6 }
  - { label: "CommonKV", value: 76.9 }
  - { label: "MiniCache (values only)", value: 63.9 }
bars_note: "All compressed methods use 25% less cache memory. On Mistral Small 24B, VFold and CommonKV score about the same."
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
