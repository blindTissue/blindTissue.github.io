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
figure: recovering-collapsed-lms-figure.png
figure_caption: "Figure 1 from the paper. The next collapse update is computed from the collapsed model and then negated."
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

When a language model is trained on generated text over several generations, it gets worse at modeling human text. This is known as model collapse. Existing fixes mostly rely on human data or an external verifier.

We found that consecutive collapse updates are partly aligned in weight space (only weakly for the 7B and 8B models). So we train the collapsed model for one more generation, take the change in the weights as a task vector, and subtract it. In our setup, several model families train on text pooled from all of them, and subtracting the vector lowers held-out perplexity at every checkpoint we tested across six models from 1B to 8B. If only one collapsed checkpoint is available, training it on its own generations also gives a usable vector. With the best scaling coefficient, perplexity drops by 38% to 76% depending on the model.

Fluency-sensitive benchmarks also improve, but knowledge and truthfulness benchmarks show little gain or get worse, so this is only a partial recovery.
