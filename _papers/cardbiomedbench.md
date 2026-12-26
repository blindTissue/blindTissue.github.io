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

CARDBiomedBench has over 68,000 question and answer pairs on neurodegenerative diseases such as Alzheimer's and Parkinson's. We score both the quality of the answers and whether the model abstains when it does not know.

The model with the best answers was correct 51% of the time, and the one with the best safety rate (75%) was correct only 24% of the time, so no model did well on both.
