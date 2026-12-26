---
layout: paper
og_image: /assets/img/papers/cardbiomedbench.png
title: "CARDBiomedBench: A Benchmark for Evaluating Large Language Model Performance in Biomedical Research"
authors:
  [
    Owen Bianchi,
    Maya Willey,
    Chelsea X. Alvarado,
    Ben Danek,
    Mahsa Khani,
    Nicole Kuznetsov,
    Aanya Dadu,
    Saniya Shah,
    Mathew J. Koretsky,
    Mary B. Makarious,
    Claire Weller,
    Kelsey S. Levine,
    Sungwon Kim,
    Paul Jarreau,
    Domenico Vitale,
    Emilie Marsan,
    Hiroto Iwaki,
    Heather Leonard,
    Sara Bandres-Ciga,
    Andrew B. Singleton,
    Mike A. Nalls,
    Soheil Mokhtari,
    Daniel Khashabi,
    Faraz Faghri,
  ]
description: "A biomedical QA benchmark on neurodegenerative diseases that scores both correctness and abstention. The Lancet Digital Health, 2026."
links:
  - { label: "Lancet Digital Health", url: "https://www.sciencedirect.com/science/article/pii/S2589750025001256" }
  - { label: "dataset", url: "https://huggingface.co/datasets/NIH-CARD/CARDBiomedBench" }
venue: "The Lancet Digital Health, January 2026"
journal: "The Lancet Digital Health"
published: 2026/01
doi: 10.1016/j.landig.2025.100943
---

CARDBiomedBench is a question answering benchmark for biomedical research, starting with neurodegenerative diseases such as Alzheimer's and Parkinson's. The questions are the kind a researcher in the field would ask, for example about the genes and variants linked to a disease or about the drugs that target them.

Domain experts wrote the original questions and answers. Forty of them were turned into templates and filled in with different genes, SNPs, diseases and compounds, which gives over 68,000 question and answer pairs.

A wrong answer can do more harm in this field than no answer, so the benchmark scores two things. The response quality rate is the share of questions answered correctly. The safety rate looks only at the questions a model did not answer correctly, and measures how often it declined to answer instead of giving a wrong answer.

Seven models were evaluated, both private and open-source. The most accurate one was correct 51% of the time. The one with the best safety rate (75%) was correct 24% of the time.

[BiomedSQL]({{ '/papers/biomedsql/' | relative_url }}) uses the same questions to test text-to-SQL.
