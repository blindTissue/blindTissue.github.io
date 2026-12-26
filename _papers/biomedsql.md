---
layout: paper
og_image: /assets/img/papers/biomedsql.png
title: "BiomedSQL: Text-to-SQL for Scientific Reasoning on Biomedical Knowledge Bases"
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
description: "A text-to-SQL benchmark of 68,000 questions that require biomedical domain knowledge. COLM 2026."
links:
  - { label: "openreview", url: "https://openreview.net/forum?id=SC7liryuqr" }
  - { label: "arXiv", url: "https://arxiv.org/abs/2505.20321" }
  - { label: "dataset", url: "https://huggingface.co/datasets/NIH-CARD/BiomedSQL" }
  - { label: "code", url: "https://github.com/NIH-CARD/biomedsql" }
figure: biomedsql-figure.png
figure_caption: "Figure 1 from the paper."
venue: "Conference on Language Modeling (COLM) 2026"
conference: "Third Conference on Language Modeling"
published: 2026
arxiv: "2505.20321"
pdf: https://arxiv.org/pdf/2505.20321
abstract: "Biomedical researchers increasingly rely on large-scale structured databases for complex analytical tasks. However, current text-to-SQL systems often struggle to map qualitative scientific questions into executable SQL, particularly when implicit domain reasoning is required. We introduce BiomedSQL, the first benchmark explicitly designed to evaluate scientific reasoning in text-to-SQL generation over a real-world biomedical knowledge base. BiomedSQL comprises 68,000 question/SQL query/answer triples grounded in a harmonized BigQuery knowledge base that integrates gene–disease associations, causal inference from omics data, and drug approval records. Each question requires models to infer domain-specific criteria, such as genome-wide significance thresholds, effect directionality, or trial phase filtering, rather than rely on syntactic translation alone. We evaluate a range of open- and closed-source LLMs across prompting strategies and interaction paradigms. Our results reveal a substantial performance gap: GPT-o3-mini achieves 59.0% execution accuracy, while our custom multi-step agent, BMSQL, reaches 62.6%, both well below the expert baseline of 90.0%. BiomedSQL provides a new foundation for advancing text-to-SQL systems capable of supporting scientific discovery through robust reasoning over structured biomedical knowledge bases."
---

BiomedSQL has 68,000 question, SQL query and answer triples over a BigQuery database of gene-disease associations, omics data and drug approvals. The questions leave out the domain knowledge that the query needs. In the example below, the question asks whether any C9orf72 mutations increase the risk of Parkinson's disease. The correct query has to filter on the genome-wide significance threshold (p < 5e-8) and on a positive effect size, but the question does not give the threshold and only implies the direction.

|                                                | Execution accuracy |
| ---------------------------------------------- | ------------------ |
| Domain experts                                 | 90.0%              |
| BMSQL (our multi-step agent, with GPT-o3-mini) | 62.6%              |
| GPT-o3-mini (best prompt)                      | 59.0%              |

These numbers are from the May 2025 arXiv version.
