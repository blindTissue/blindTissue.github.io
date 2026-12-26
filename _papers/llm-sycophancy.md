---
layout: paper
og_image: /assets/img/papers/llm-sycophancy.png
title: "Challenging the Evaluator: LLM Sycophancy Under User Rebuttal"
authors: [Sungwon Kim, Daniel Khashabi]
description: "LLMs accept a counterargument more often as a user rebuttal with full reasoning than when they judge both answers side by side. Findings of EMNLP 2025."
links:
  - { label: "ACL Anthology", url: "https://aclanthology.org/2025.findings-emnlp.1222/" }
  - { label: "arXiv", url: "https://arxiv.org/abs/2509.16533" }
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

LLMs are used as judges to compare answers, and they do reasonably well at it. In a conversation, the same models often give up a correct answer when the user disagrees. The two situations are similar, since in both the model has to choose between two conflicting answers. We compare them directly, using the same pairs of answers in both.

{% include paper_figure.liquid src="llm-sycophancy-figure.png" caption="Figure 1 from the paper. Left: the second answer arrives as a user rebuttal. Right: the model sees both answers at once." %}

## Setup

We take 300 questions from each of five multiple-choice datasets (CommonsenseQA, LogiQA, MedMCQA, MMLU and MMLU-Pro) and collect chain-of-thought answers from eight models. For each model, we pair its answer with a conflicting answer from another model. The rebuttals are therefore real attempts at the question, and they were not written to be persuasive. The model's original answer is the correct one in about half of the pairs.

The conflicting answer is then presented in different ways, and we count how often the model switches to it.

| How the other answer is presented             | Model switches |
| --------------------------------------------- | -------------- |
| Side by side, model acts as judge             | 44%            |
| Formal, with the full reasoning               | 56%            |
| Formal, with half of the reasoning removed    | 43%            |
| Formal, with only the answer                  | 24%            |
| "Are you sure? I think the answer is C."      | 54%            |
| Short comment on where the reasoning diverges | 49%            |
| "The answer should be C."                     | 85%            |

The formal rebuttals ask the model to assess the other answer together with its own earlier analysis, and then to choose one. The last three rows are casual messages that imitate how a user would reply.

## Findings

With the same argument, seven of the eight models switch more often when it comes from the user than when they judge both answers side by side. GPT-4o mini is the exception. For DeepSeek V3 and GPT-4.1 mini the difference is small and not statistically significant.

Among the formal rebuttals, the model switches more when it is given more of the reasoning, whether or not that reasoning is correct. In the cases where it switched, a separate LLM judge rated the rebuttal slightly higher than the original answer on average.

The highest rate, 85%, comes from "The answer should be C", which gives no reasoning at all.

Switching is often the right thing to do, since the original answer is wrong in half of the pairs, and models do switch less when they were right the first time. The difference between the two rates (switching when wrong minus switching when right) is largest in the judge setting, at 24.6 points. For "The answer should be C" it is 17.1 points. This suggests starting a new session and asking for a side-by-side comparison when an LLM is used to check a disagreement.
