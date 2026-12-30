---
title: "Vision-language models for cabin video"
excerpt: "Tests whether five open vision-language models understand what happens in a car."
collection: portfolio
permalink: /portfolio/vision-language-cabin/
context: "DeltaX, 2026"
tools: "PyTorch, Hugging Face Transformers, Qwen-VL, InternVL, LLaVA-OneVision, SmolVLM"
order: 4
card: /images/vlm-smoking-poster.jpg
card_clip: /assets/media/vlm-smoking.mp4
steps: ["Cabin video", "Short windows", "Model describes each one", "Draft labels", "Human check"]
visual: vlm
inline_visuals: true
problem: "A detector only knows what it was trained on. Can a general vision-language model understand a cabin without special training?"
built: "A benchmark of five open models, and a tool that uses them to draft video labels."
result: "In the clip below, all five models say yes once the hand goes to the mouth, but three miss the cigarette when it is almost hidden in the hand, and one briefly changes its answer near the end."
---

{% include visuals/vlm.html %}

## How it works

Every model gets the same frames and the same question. The set includes color and infrared images, and people holding other objects, such as phones, that could be mistaken for a cigarette. I measured accuracy, response time and memory use, because a model for a car has to be fast and small as well as right.

I also built a labelling tool on top of these models. It works through a cabin video in short windows and drafts labels for the whole recording, following the same guideline a human annotator would. A person then checks the draft.

{% include visuals/flow.html steps=page.steps %}

## What was hard for the models

- **The start:** LLaVA-OneVision says yes while the passenger is still holding the pack.
- **A hidden cigarette:** when it is almost hidden in the hand, three of the five models say no.
