---
title: "Synthetic data for rare cabin scenes"
excerpt: "A pipeline that creates labelled training images of things that are hard to film in a real car, such as pets, forgotten belongings and dangerous objects."
collection: portfolio
permalink: /portfolio/synthetic-cabin-data/
context: "DeltaX, 2026"
tools: "Python, PyTorch, Segment Anything models (SAM)"
order: 3
visual: synthetic
card: /images/synthetic-data-card.jpg
---

Some of the scenes a cabin camera must recognize are rare or impractical to record. This pipeline builds them instead: it cuts objects out of existing photos with Segment Anything and places them into images of car interiors, producing the labels at the same time.

I have used it to generate training images of cats and dogs, left-behind items, litter and dangerous objects, which support the in-cabin monitoring and robotaxi projects.
