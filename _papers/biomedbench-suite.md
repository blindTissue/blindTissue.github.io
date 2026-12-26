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

BiomedBench Suite combines [CARDBiomedBench]({{ '/papers/cardbiomedbench/' | relative_url }}) and [BiomedSQL]({{ '/papers/biomedsql/' | relative_url }}). LLMs are tested on biomedical research questions both as free-text QA and as text-to-SQL, and the results show similar weaknesses in the two. The best model answers 51% of the questions correctly in the QA setting. The best system reaches 62.6% execution accuracy in the SQL setting, where domain experts reach 90%.
