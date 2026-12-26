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

KV cache eviction methods choose which tokens to drop, mostly from attention statistics, and are then evaluated by downstream accuracy. That does not tell us what happens to a specific piece of information once its cache entries are gone. It could still be recoverable, because every later token attended to the evicted tokens during prefill and may carry some of their content.

In this paper we evict chosen token positions and check whether the model can still recall what they said. We compare two kinds of information: facts ("doctor Alice") and sentiment ("dingy bowl").

{% include paper_figure.liquid src="what-survives-eviction-figure.png" caption="Figure 1 from the paper. Crossed-out text was in the context during prefill and then evicted from the cache." %}

## Setup

We prefill the full context, remove the chosen positions from the cache, and ask a question. The remaining keys are re-rotated so that the RoPE positions stay contiguous.

In the synthetic data, each context is a list of 20 randomly paired entities and attributes. The pairs are random so that the answer cannot be guessed from the surrounding text or from what the model already knows. We also use a needle-in-a-haystack setting, where one sentence is placed in about 4,096 tokens of Paul Graham essays. The main results are averages over eight instruction-tuned models from the Llama 3, Qwen3 and Gemma 3 families, from 0.6B to 8B.

## Evicting the whole pair

|                               | Factual | Sentiment |
| ----------------------------- | ------- | --------- |
| No eviction                   | 90.3%   | 93.6%     |
| Pair evicted                  | 0.1%    | 28.2%     |
| Pair was never in the context | 0.1%    | 30.4%     |

Evicting both words has about the same effect as never showing them to the model. The sentiment question has two possible answers, so guessing would give 50%. Accuracy falls below that because the model often declines to answer.

## Evicting one word of the pair

| Context            | Evicted | Factual | Sentiment |
| ------------------ | ------- | ------- | --------- |
| "doctor Alice"     | doctor  | 17.7%   | 92.5%     |
| "doctor Alice"     | Alice   | 1.3%    | 31.2%     |
| "Alice the doctor" | doctor  | 0.1%    | 41.3%     |
| "Alice the doctor" | Alice   | 47.9%   | 70.7%     |

The rows use the factual example, and the sentiment pairs follow the same two orders ("dingy bowl" and "bowl that was dingy"). The question gives the entity and asks for its job or its sentiment.

Recall partly recovers when the remaining word came after the evicted one. This is consistent with causal masking, since only the later word could attend to the earlier one during prefill. We see the same pattern when the question gives the job and asks for the person. Whether the word is a modifier, a noun or a predicate matters much less than the order.

## Mentioning the entity again

Next we add a later sentence about the same entity on an unrelated topic, such as "Alice also enjoys reading", and evict the original pair.

|                                | Factual | Sentiment |
| ------------------------------ | ------- | --------- |
| No eviction                    | 81.7%   | 86.6%     |
| Pair evicted                   | 1.4%    | 64.7%     |
| Pair and later mention evicted | 0.1%    | 28.0%     |

Keeping the later mention raises sentiment recall by 37 points and factual recall by about one. The haystack setting gives a similar result, with a gain of 14 points for sentiment and 0.7 for facts. We ran it only on the four models of 4B and above, because the smaller ones were sensitive to the prompt at this length. The sentiment gain is largest when the second mention comes right after the needle (about 20 points) and levels off near 10 points as the distance grows.

{% include paper_figure.liquid src="what-survives-eviction-distance.png" caption="Figure 7 from the paper. Gain in accuracy from keeping the later mention in the cache, by needle depth and by distance between the two mentions, averaged over four models. Left: factual. Right: sentiment." %}

One explanation would be that sentiment is easier because it has only two answers. We tested this by turning the factual question into a two-way choice (in the haystack setting too), and factual accuracy stayed at or below chance.

Average attention does not explain the gap either. Across the layers and heads of the Llama and Qwen models, the later mention attends slightly more to the factual attributes than to the sentiment words. In Llama 3.1 8B, a linear probe on the last layer at the later mention decodes both kinds of information with over 90% accuracy (the factual probe used clothing and color pairs), so some of the factual information is present there even though the model fails to use it when answering.

## What this means for eviction methods

A method that scores tokens one by one can remove an entire short phrase, and the fact is then lost. On the needle-in-a-haystack task of RULER at 16K tokens, with Llama 3.1 8B and 80% of the cache evicted, the eight eviction methods we ran keep less than 10% of the needle's entries in 17% of the cases. Most of these cases come from StreamingLLM, which keeps a sliding window, but it also happens with SnapKV (17% of its cases) and TOVA (10%). Accuracy in those cases is 0.1%, compared with 100% when more than 90% of the needle is kept.

We tried a simple wrapper that guarantees every phrase keeps a minimum share of its tokens. With 80% evicted, it raises Knorm, which scores tokens by the norm of their keys, from 26.8% to 53.4% on RULER at 4K tokens, using the best minimum share from our sweep. It does not help SnapKV, ExpectedAttention or TOVA at that ratio, and it gives small to moderate gains for SnapKV and ExpectedAttention when less is evicted.

## Evicted documents can still affect the answer

Agents sometimes drop retrieved documents from their context once they have summarized them. To test this case, we gave each model a positive or a negative document followed by the same neutral summary, evicted the document, and asked how the topic was portrayed. In seven of the eight models, the preference between "positive" and "negative" still followed the sentiment of the evicted document, although less strongly than with the document in the cache. The exception, Qwen3 0.6B, did not follow it even with the document in the cache.

{% include paper_figure.liquid src="what-survives-eviction-summary.png" caption="Figure 25 from the paper. A value of 2 means the answer flips completely with the sentiment of the document, and 0 means the document has no effect." %}

## Larger models and open questions

We repeated the main experiments on Muse Glimmer 30B and Qwen 3.6 27B, which use hybrid attention. The findings largely hold, with some differences that are listed in Appendix I. We have not tested models of 70B or above, or pure state-space models. The mechanism behind the gap between facts and sentiment is still open.
