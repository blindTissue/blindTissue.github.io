---
layout: paper
og_image: /assets/img/papers/biomedbench-suite.png
title: "BiomedBench Suite: Benchmarks for Evaluating LLM Performance on Biomedical Reasoning Tasks"
authors:
  [
    Mathew J. Koretsky,
    Maya Willey,
    Owen Bianchi,
    Chelsea X Alvarado,
    Tanay Nayak,
    Nicole Kuznetsov,
    Sungwon Kim,
    Michael Nalls,
    Daniel Khashabi,
    Faraz Faghri,
  ]
description: "Evaluates LLMs on the same biomedical tasks as free-text QA and as text-to-SQL. ICML 2026 AI for Science Workshop."
links:
  - { label: "openreview", url: "https://openreview.net/forum?id=YnyrQE7O7C" }
venue: "ICML 2026 AI for Science Workshop"
conference: "ICML 2026 AI for Science Workshop"
published: 2026
---

BiomedBench Suite brings together two benchmarks built on the same set of biomedical research questions, [CARDBiomedBench]({{ '/papers/cardbiomedbench/' | relative_url }}) and [BiomedSQL]({{ '/papers/biomedsql/' | relative_url }}). In the first, the model answers in free text from what it knows, and is scored on accuracy and on whether it declines to answer when it does not know. In the second, it has to write a SQL query against a biomedical database.

The best model in the free-text setting answers 51% of the questions correctly. The one with the best safety rate declines to answer 75% of the questions it does not get right, and answers 24% correctly.

In the text-to-SQL setting, the queries depend on conventions that the question does not state, such as significance thresholds and the trial phase of a drug. The best system, our BMSQL agent, reaches 62.6% execution accuracy, and domain experts reach 90%.
