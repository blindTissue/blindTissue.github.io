---
layout: paper
og_image: /assets/img/papers/biomedsql.png
order: 7
title: "BiomedSQL: Text-to-SQL for Scientific Reasoning on Biomedical Knowledge Bases"
short_title: "BiomedSQL: asking a medical database the right question"
description: "68,000 biomedical questions that test whether language models know the scientific rules behind a database query. COLM 2026."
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
venue: "Conference on Language Modeling (COLM) 2026"
venue_short: "COLM 2026"
conference: "Third Conference on Language Modeling"
published: 2026
arxiv: "2505.20321"
pdf: https://arxiv.org/pdf/2505.20321
problem: "Scientists want to question large medical databases in plain English. The right query often depends on a rule nobody states, such as how strong the evidence must be before a gene counts as linked to a disease."
idea: "A benchmark of 68,000 questions, queries and answers over a real biomedical database, where each question needs that kind of unstated knowledge."
result: "The best system, the team's own multi-step agent, got 62.6% of queries right. Experts got 90%."
card_line: "68,000 questions whose queries need unstated scientific rules: the best system gets 63%, experts 90%."
links:
  - { label: "OpenReview", url: "https://openreview.net/forum?id=SC7liryuqr" }
  - { label: "arXiv", url: "https://arxiv.org/abs/2505.20321" }
  - { label: "Dataset", url: "https://huggingface.co/datasets/NIH-CARD/BiomedSQL" }
  - { label: "Code", url: "https://github.com/NIH-CARD/biomedsql" }
demo: sql
demo_title: "Try it: the rule nobody mentioned"
demo_text: "Question: “Are there any C9orf72 gene mutations that increase the risk of Parkinson's disease?” Add the rule a geneticist would use and see the answer change."
demo_note: "The example question and rows are from Figure 1 of the paper, which shows three of the matching rows."
bars_title: "Share of queries that returned the right data"
bars:
  - { label: "Experts", value: 90.0 }
  - { label: "BMSQL, the team's agent", value: 62.6, main: true }
  - { label: "GPT-o3-mini", value: 59.0 }
bars_note: "From the May 2025 arXiv version."
abstract: "Biomedical researchers increasingly rely on large-scale structured databases for complex analytical tasks. However, current text-to-SQL systems often struggle to map qualitative scientific questions into executable SQL, particularly when implicit domain reasoning is required. We introduce BiomedSQL, the first benchmark explicitly designed to evaluate scientific reasoning in text-to-SQL generation over a real-world biomedical knowledge base. BiomedSQL comprises 68,000 question/SQL query/answer triples grounded in a harmonized BigQuery knowledge base that integrates gene–disease associations, causal inference from omics data, and drug approval records. Each question requires models to infer domain-specific criteria, such as genome-wide significance thresholds, effect directionality, or trial phase filtering, rather than rely on syntactic translation alone. We evaluate a range of open- and closed-source LLMs across prompting strategies and interaction paradigms. Our results reveal a substantial performance gap: GPT-o3-mini achieves 59.0% execution accuracy, while our custom multi-step agent, BMSQL, reaches 62.6%, both well below the expert baseline of 90.0%. BiomedSQL provides a new foundation for advancing text-to-SQL systems capable of supporting scientific discovery through robust reasoning over structured biomedical knowledge bases."
---
