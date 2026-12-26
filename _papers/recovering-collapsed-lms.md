---
layout: paper
og_image: /assets/img/papers/recovering-collapsed-lms.png
permalink: /recovering-collapsed-lms/
title: "Recovering Collapsed Language Models in Weight Space Without External Data"
authors: [Sungwon Kim, Daniel Khashabi]
description: "Negating one more collapse update as a task vector partly recovers a collapsed language model without external data. EACL 2027."
links:
  - { label: "pdf", url: "/assets/pdf/Recovering_Collapsed_Language_Models_in_Weight_Space_Without_External_Data.pdf" }
  - { label: "code", url: "https://github.com/blindTissue/recovering_model_collapse" }
demo: collapse
demo_text: "Held-out C4 perplexity after subtracting α times the next collapse update, from Table 6 of the paper. The dashed line is the perplexity one generation earlier."
venue: "EACL 2027 (main conference)"
conference: "Conference of the European Chapter of the Association for Computational Linguistics (EACL)"
published: 2027
pdf: /assets/pdf/Recovering_Collapsed_Language_Models_in_Weight_Space_Without_External_Data.pdf
abstract: "Recursive training on self-generated outputs results in model degradation, a failure mode known as model collapse. Model collapse is commonly attributed to the continuous loss of low-probability tails. We hypothesize that the effect of model collapse is locally aligned across consecutive recursive training iterations. Furthermore, task arithmetic shows that negating a weight difference removes undesired behaviors learned in that update. Thus, we test whether negating a collapse update can partially recover a degraded model in a multi-model feedback loop, where distinct open-weight families pool and retrain on their own and other models’ outputs. We find that negating a collapse step lowers held-out perplexity at every evaluated checkpoint across full-parameter 1B–1.5B and QLoRA 7B–8B model setups. Task vector negation also improves fluency-sensitive benchmarks, while benchmarks on knowledge and truthfulness show little gain or degrade. The repair vector can also be formed from a single degraded checkpoint by briefly training it on its own generations. Trajectory analysis shows that adjacent updates share local alignment that fades with generational distance, enabling data-free recovery."
bibtex: |
  @inproceedings{kim2027recovering,
    title     = {Recovering Collapsed Language Models in Weight Space Without External Data},
    author    = {Kim, Sungwon and Khashabi, Daniel},
    booktitle = {Proceedings of the Conference of the European Chapter of the Association for Computational Linguistics (EACL)},
    year      = {2027}
  }
---

Model collapse happens when a generative model is trained repeatedly on generated text. Rare parts of the distribution are sampled less and less, and each round makes the model worse at modeling human text. It is usually treated as something to prevent, by keeping human data in the training mix or by filtering the generated data. We ask whether a model that has already collapsed can be partly recovered without external data.

The same sampling bias acts in every round, so we expected consecutive rounds to change the weights in a similar way. If so, the change from one more round can be treated as a task vector and subtracted from the current model:

> recovered = θᵢ − α (θᵢ₊₁ − θᵢ)

Here θᵢ is the model after i rounds of training on generated text, θᵢ₊₁ is the same model after one more round, and α is a scaling coefficient.

{% include paper_figure.liquid src="recovering-collapsed-lms-figure.png" caption="Figure 1 from the paper. The next collapse update is computed from the collapsed model and then negated." %}

## Collapse with several model families

Most studies train one model on its own outputs. Text on the web comes from many models, so we built a loop where three model families generate text, the outputs are pooled and shuffled, and every family trains on the pool. We ran it with Llama 3.2 1B, Gemma 3 1B and Qwen 2.5 1.5B using full-parameter training, and with Llama 3.1 8B, OLMo 3 7B and Qwen3 8B using QLoRA.

Every family collapsed in both settings, with perplexity rising at each generation. Mixing the outputs of different families did not prevent it.

## Recovery

Subtracting the next update lowers held-out C4 perplexity at every checkpoint we tested, for every α up to 2.5. With the best α, which is usually above 1, it often falls below that of the previous generation. If α is too large, perplexity goes up again, and for Llama 3.1 8B and Qwen3 8B it can end up worse than before. The demo below has the values for each model and generation.

In the 1B to 1.5B models, consecutive updates have a mean cosine similarity of 0.24, and it falls to about zero for updates eight generations apart. Subtracting a random direction of the same size leaves their perplexity close to that of the collapsed model. In the 7B and 8B models, the similarity of consecutive updates is only 0.009, which is small but still well above what random directions give.

The recovered weights end up farther from the previous checkpoint than the collapsed weights were, so the method does not simply undo the last round of training.

## With a single checkpoint

The next checkpoint is not always available. In that case we sample 5,000 continuations from the collapsed model, fine-tune it on them, and subtract that change. The collapsed models in the table are from generation 7.

| Perplexity on C4 | Collapsed | Recovered |
| ---------------- | --------- | --------- |
| Llama 3.2 1B     | 431.2     | 256.7     |
| Gemma 3 1B       | 271.8     | 168.9     |
| Qwen 2.5 1.5B    | 274.9     | 65.6      |
| Llama 3.1 8B     | 188.4     | 57.0      |
| OLMo 3 7B        | 89.4      | 35.2      |
| Qwen3 8B         | 66.9      | 28.3      |

This is a drop of 38% to 76%, with the best of four values of α for each model, chosen by the same perplexity.

## Downstream tasks

Perplexity improves more than downstream accuracy does. HellaSwag and SciQ improve consistently, and both reward fluent text. BoolQ and ARC-Challenge show no clear change, while OpenBookQA and TruthfulQA tend to get worse, mostly in the QLoRA models. We therefore do not claim that a recovered model is equivalent to an earlier checkpoint.
