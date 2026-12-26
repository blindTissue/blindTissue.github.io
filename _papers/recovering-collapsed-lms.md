---
layout: paper
og_image: /assets/img/papers/recovering-collapsed-lms.png
permalink: /recovering-collapsed-lms/
order: 2
featured: true
figure: collapse
title: "Recovering Collapsed Language Models in Weight Space Without External Data"
short_title: "Recovering Collapsed Language Models, without outside data"
description: "Language models trained on their own output degrade. Training a model one more step in that direction, then subtracting the change, undoes part of the damage without any outside data. EACL 2027."
authors: [Sungwon Kim, Daniel Khashabi]
venue: "EACL 2027 (main conference)"
venue_short: "EACL 2027"
conference: "Conference of the European Chapter of the Association for Computational Linguistics (EACL)"
published: 2027
pdf: /assets/pdf/Recovering_Collapsed_Language_Models_in_Weight_Space_Without_External_Data.pdf
problem: "Models trained on text written by models get steadily worse. This is called model collapse, it is usually described as irreversible, and the known fixes need human-written text or an outside check."
idea: "Neighboring steps of collapse move the weights in a partly shared direction. So train the damaged model one step further on its own output, measure how the weights moved, and subtract that move."
result: "Perplexity (lower is better) fell at every checkpoint tested, for six models from 1 to 8 billion parameters that trained on each other's text. Starting from a single damaged checkpoint and only its own text, it fell 38% to 76% at the best strength."
card_problem: "Models trained on model-written text get steadily worse."
card_idea: "Steps of damage partly share a direction in the weights, so take one more step and subtract it."
card_result: "From a single damaged checkpoint, perplexity (lower is better) fell 38% to 76% in six models."
links:
  - { label: "PDF", url: "/assets/pdf/Recovering_Collapsed_Language_Models_in_Weight_Space_Without_External_Data.pdf" }
  - { label: "Code", url: "https://github.com/blindTissue/recovering_model_collapse" }
demo: collapse
demo_name: recovery
demo_title: "Try it: undo the damage"
demo_text: "Pick a model and how many rounds it has trained on model-written text. Then choose how much of the next round's damage to subtract."
demo_note: "Real results from Table 6 of the paper. Perplexity measures how badly a model predicts human-written text, so lower is better."
abstract: "Recursive training on self-generated outputs results in model degradation, a failure mode known as model collapse. Model collapse is commonly attributed to the continuous loss of low-probability tails. We hypothesize that the effect of model collapse is locally aligned across consecutive recursive training iterations. Furthermore, task arithmetic shows that negating a weight difference removes undesired behaviors learned in that update. Thus, we test whether negating a collapse update can partially recover a degraded model in a multi-model feedback loop, where distinct open-weight families pool and retrain on their own and other models’ outputs. We find that negating a collapse step lowers held-out perplexity at every evaluated checkpoint across full-parameter 1B–1.5B and QLoRA 7B–8B model setups. Task vector negation also improves fluency-sensitive benchmarks, while benchmarks on knowledge and truthfulness show little gain or degrade. The repair vector can also be formed from a single degraded checkpoint by briefly training it on its own generations. Trajectory analysis shows that adjacent updates share local alignment that fades with generational distance, enabling data-free recovery."
bibtex: |
  @inproceedings{kim2027recovering,
    title     = {Recovering Collapsed Language Models in Weight Space Without External Data},
    author    = {Kim, Sungwon and Khashabi, Daniel},
    booktitle = {Proceedings of the Conference of the European Chapter of the Association for Computational Linguistics (EACL)},
    year      = {2027}
  }
---

## What it does not fix

Recovery is partial: the repaired models are still worse than before collapse began. Fluency improves, but tests of knowledge and truthfulness show little gain or get worse. The largest models tested have 8 billion parameters.
