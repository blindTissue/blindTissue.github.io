---
layout: paper
og_image: /assets/img/papers/cardbiomedbench.png
order: 8
title: "CARDBiomedBench: A Benchmark for Evaluating Large Language Model Performance in Biomedical Research"
short_title: "CARDBiomedBench: is a medical answer right, and is it safe?"
description: "A question-and-answer benchmark that scores language models on correct biomedical answers and on knowing when not to answer. The Lancet Digital Health, 2026."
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
venue: "The Lancet Digital Health, January 2026"
venue_short: "Lancet Digital Health 2026"
journal: "The Lancet Digital Health"
published: 2026/01
doi: 10.1016/j.landig.2025.100943
problem: "A confident wrong answer in medicine is worse than no answer. Most tests of language models only count right answers."
idea: "Over 68,000 questions about brain diseases such as Alzheimer's and Parkinson's, scored twice: how often the answer is right, and how often the model holds back when it does not know."
result: "No model did both well. The most accurate gave a good answer 51% of the time; the most careful held back 75% of the time it should have, but answered well only 24% of the time."
card_line: "Scores medical answers on being right and on knowing when to hold back. No model did both well."
links:
  - { label: "The Lancet Digital Health", url: "https://www.sciencedirect.com/science/article/pii/S2589750025001256" }
  - { label: "Dataset", url: "https://huggingface.co/datasets/NIH-CARD/CARDBiomedBench" }
---
