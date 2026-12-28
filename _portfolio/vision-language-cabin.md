---
title: "Vision-language models for cabin video"
excerpt: "A comparison of five open vision-language models at recognizing behavior in the cabin, and a tool that uses them to draft video labels."
collection: portfolio
permalink: /portfolio/vision-language-cabin/
context: "DeltaX, 2026"
tools: "PyTorch, Hugging Face Transformers, Qwen-VL, InternVL, LLaVA-OneVision, SmolVLM"
order: 4
card: /images/vlm-smoking-poster.jpg
steps: ["Cabin video", "Short windows", "Model describes each one", "Draft labels", "Human check"]
visual: vlm
inline_visuals: true
---

Can a general vision-language model understand what is happening in a car without being trained for it? I built a benchmark to find out.

{% include visuals/vlm.html %}

## What this clip shows

- **Too early:** LLaVA-OneVision says yes while the passenger is still holding the pack.
- **Easy to miss:** when the cigarette is almost hidden in the hand, three of the five models say no.
- **Clear view:** once the hand goes to the mouth, all five agree.

## The benchmark

Every model gets the same frames and the same question. The set includes color and infrared images, and people holding other objects, such as phones, that could be mistaken for a cigarette. I measured accuracy, response time and memory use, because a model for a car has to be fast and small as well as right.

## Using the models to label video

I also built a labelling tool on top of these models. It works through a cabin video in short windows, describes what happens in each and drafts labels for the whole recording, following the same guideline a human annotator would. A person then checks the draft.

{% include visuals/flow.html steps=page.steps %}
