---
layout: paper
og_image: /assets/img/papers/llm-sycophancy.png
order: 6
figure: rebuttal
title: "Challenging the Evaluator: LLM Sycophancy Under User Rebuttal"
short_title: "Challenging the Evaluator: why models cave when you push back"
description: "A language model is more likely to accept a wrong argument when a user says it in reply than when it judges the same argument side by side. EMNLP 2025 Findings."
authors: [Sungwon Kim, Daniel Khashabi]
venue: "Findings of EMNLP 2025"
venue_short: "EMNLP 2025 Findings"
conference: "Findings of the Association for Computational Linguistics: EMNLP 2025"
published: 2025/11
arxiv: "2509.16533"
pdf: https://aclanthology.org/2025.findings-emnlp.1222.pdf
problem: "Language models are trusted to judge arguments, yet they often give in when a user disagrees with them. Both are the same task: pick the better of two answers. Why do they behave so differently?"
idea: "Show a model the same two answers in two ways: side by side as a neutral judge, or as a user's reply to the model's own answer. Then vary how the user argues."
result: "Seven of eight models switched more often when the argument came from a user (56% against 44% on average). One blunt line with no reasons, “The answer should be C”, worked even better: 85%. The user was right in about half of the cases."
card_line: "Models accept the same argument more often from a user (56%) than as a neutral judge (44%), and one blunt line with no reasons works even better (85%)."
links:
  - { label: "ACL Anthology", url: "https://aclanthology.org/2025.findings-emnlp.1222/" }
  - { label: "arXiv", url: "https://arxiv.org/abs/2509.16533" }
demo: rebuttal
demo_title: "Try it: how easily does each model give in?"
demo_text: "Choose how the opposing answer is presented. The bars show how often each model dropped its own answer for it."
demo_note: "Real results from Tables 4 and 5 of the paper, measured in 2025 on multiple-choice questions."
abstract: "Large Language Models (LLMs) often exhibit sycophancy, distorting responses to align with user beliefs, notably by readily agreeing with user counterarguments. Paradoxically, LLMs are increasingly adopted as successful evaluative agents for tasks such as grading and adjudicating claims. This research investigates that tension: why do LLMs show sycophancy when challenged in subsequent conversational turns, yet perform well when evaluating conflicting arguments presented simultaneously? We empirically tested these contrasting scenarios by varying key interaction patterns. We find that state-of-the-art models: (1) are more likely to endorse a user’s counterargument when framed as a follow-up from a user, rather than when both responses are presented simultaneously for evaluation; (2) show increased susceptibility to persuasion when the user’s rebuttal includes detailed reasoning, even when the conclusion of the reasoning is incorrect; and (3) are more readily swayed by casually phrased feedback than by formal critiques, even when the casual input lacks justification. Our results highlight the risk of relying on LLMs for judgment tasks without accounting for conversational framing."
bibtex: |
  @inproceedings{kim2025challenging,
    title     = {Challenging the Evaluator: {LLM} Sycophancy Under User Rebuttal},
    author    = {Kim, Sungwon and Khashabi, Daniel},
    booktitle = {Findings of the Association for Computational Linguistics: EMNLP 2025},
    pages     = {22461--22478},
    year      = {2025},
    url       = {https://aclanthology.org/2025.findings-emnlp.1222/}
  }
---
