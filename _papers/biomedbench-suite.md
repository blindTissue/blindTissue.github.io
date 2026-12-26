---
layout: paper
og_image: /assets/img/papers/biomedbench-suite.png
order: 9
title: "BiomedBench Suite: Benchmarks for Evaluating LLM Performance on Biomedical Reasoning Tasks"
short_title: "BiomedBench Suite: one set of questions, two ways to fail"
description: "Asks language models the same biomedical questions in words and as database queries, to find weaknesses that show up in both. ICML 2026 AI for Science Workshop."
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
venue: "ICML 2026 AI for Science Workshop"
venue_short: "ICML 2026 Workshop"
conference: "ICML 2026 AI for Science Workshop"
published: 2026
problem: "A single test can hide what a model does not understand about biomedical research."
idea: "Ask the same research questions in two ways: as written questions (CARDBiomedBench) and as database queries (BiomedSQL)."
result: "The same weaknesses appear in both. The best model gave good written answers 51% of the time, and the best system wrote correct queries 62.6% of the time, against 90% for experts."
card_line: "Asks the same biomedical questions in words and as database queries, and finds the same weaknesses in both."
links:
  - { label: "OpenReview", url: "https://openreview.net/forum?id=YnyrQE7O7C" }
---

This work combines two papers: [CARDBiomedBench]({{ '/papers/cardbiomedbench/' | relative_url }}) and [BiomedSQL]({{ '/papers/biomedsql/' | relative_url }}), where you can try an example question.
