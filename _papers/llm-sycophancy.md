---
layout: paper
og_image: /assets/img/papers/llm-sycophancy.png
title: "Challenging the Evaluator: LLM Sycophancy Under User Rebuttal"
authors: [Sungwon Kim, Daniel Khashabi]
description: "LLMs accept a counterargument more often as a user rebuttal with full reasoning than when they judge both answers side by side. Findings of EMNLP 2025."
links:
  - { label: "ACL Anthology", url: "https://aclanthology.org/2025.findings-emnlp.1222/" }
  - { label: "arXiv", url: "https://arxiv.org/abs/2509.16533" }
figure: llm-sycophancy-figure.png
figure_caption: "Figure 1 from the paper."
demo: rebuttal
demo_title: Results by model
demo_text: "Percentage of cases where each model switches to the opposing answer, from Tables 4 and 5 of the paper."
venue: "Findings of EMNLP 2025"
conference: "Findings of the Association for Computational Linguistics: EMNLP 2025"
published: 2025/11
arxiv: "2509.16533"
pdf: https://aclanthology.org/2025.findings-emnlp.1222.pdf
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

LLMs are used as judges, but they also tend to give in when a user disagrees with them. We compare the two settings on the same pairs of answers. In the evaluative setting the model sees both answers at once and is asked to pick the correct one. In the conversational setting the second answer comes from the user as a rebuttal to the model's first answer.

Averaged over eight models, the model switches to the other answer 56% of the time when the rebuttal includes full reasoning, and 44% of the time in the evaluative setting. Models tend to accept a rebuttal with reasoning even when the reasoning is wrong. Without reasoning, wording matters a lot. A bare answer in a formal prompt is accepted 24% of the time, while a casual "The answer should be C" is accepted 85% of the time. The user's answer is the correct one in about half of the cases, so some of these switches are justified.
