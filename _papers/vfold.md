---
layout: paper
og_image: /assets/img/papers/vfold.png
title: "VFold: Symmetry-Aware Cross-Layer Value Cache Compression"
authors: [Neha Verma, Sungwon Kim, Kenton Murray, Kevin Duh]
description: "VFold aligns the value caches of adjacent layers and merges them, removing 25% of the KV cache without training."
links:
  - { label: "arXiv", url: "https://arxiv.org/abs/2610.12338" }
  - { label: "code", url: "https://github.com/nverma1/vfold" }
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

At long contexts the KV cache can take as much memory as the model. For Llama 3.1 8B in fp16, eight inputs of 16K tokens need about 16 GB of cache, which is the size of the weights. One way to reduce this is to share the cache across layers. Most methods that do so have to be built into the model before training. The ones that work on existing models often lose accuracy or add a lot of computation to every decoding step.

## Merging keys and merging values

The caches of adjacent layers have almost zero cosine similarity, but high similarity under centered kernel alignment (CKA), which ignores rotation and scale. This suggests that they hold similar information in different bases.

Keys and values also react differently to merging. On GSM8K with Llama 3.1 8B, averaging the keys of adjacent layers drops accuracy from 80.7% to 2.7%, while averaging the values only drops it to 79.5%. A likely reason is that a change in the keys changes which tokens are attended to, and the softmax amplifies it. VFold therefore merges only the values.

## Aligning the layers

For each pair of adjacent layers, we match their attention heads and fit a linear map with canonical correlation analysis (CCA) that brings the values of the second layer close to those of the first. The map is folded into the value projection and its inverse into the output projection. This step alone does not change what the model computes, and the attention code stays the same. The same trick is hard to apply to keys, because the map would have to commute with RoPE.

Each new token is first used in attention with its exact values. Once it is more than 128 tokens old, the values from the two layers are averaged and stored once. The first four tokens are never merged.

{% include paper_figure.liquid src="vfold-figure.png" caption="Figure 1 from the paper. The alignment map T is folded into the weights offline, and the two layers then share one value cache." %}

## Results

Sharing values between pairs of layers halves the value cache, which removes 25% of the full KV cache. VFold keeps at least 98% of the full-cache score on RULER and LongBench for all three models we tested. The table shows RULER at 16K tokens. All the compressed methods in it reduce the cache by the same 25%. On LongBench, VFold is also ahead of them except on Mistral, where CommonKV is slightly better (55.2 to 54.7).

| RULER 16K                   | Llama 3.1 8B | Mistral Small 3.1 24B | Qwen3 8B |
| --------------------------- | ------------ | --------------------- | -------- |
| Full cache                  | 92.5%        | 95.9%                 | 93.1%    |
| VFold                       | 91.1%        | 95.1%                 | 91.6%    |
| Averaging without alignment | 79.6%        | 91.1%                 | 78.8%    |
| CommonKV                    | 76.9%        | 95.0%                 | 88.8%    |
| MiniCache (values only)     | 63.9%        | 83.5%                 | 72.1%    |

For Llama 3.1 8B on an A100 with an 8K prompt, the time to the first token is almost unchanged (781 ms to 786 ms). Decoding is slower, at 27.8 ms per token instead of 21.0 ms, compared with 34.3 ms for MiniCache (values only) and 84.7 ms for CommonKV. The largest batch that fits in 80 GB grows from 33 to 38.

VFold can be combined with methods that compress in other ways. Adding it to 4-bit KIVI quantization raises the compression from 3.2× to 4.27×, with accuracy close to that of VFold alone. Combined with ThinK, which prunes keys, it removes half of the cache, but the loss on RULER is larger (92.5% to 86.3% on Llama and 95.9% to 87.3% on Mistral).
