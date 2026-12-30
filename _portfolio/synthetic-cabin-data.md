---
title: "Synthetic data for rare cabin scenes"
excerpt: "Creates labelled training images of things that are hard to film, such as pets and dangerous objects."
collection: portfolio
permalink: /portfolio/synthetic-cabin-data/
context: "DeltaX, 2026"
tools: "Python, PyTorch, Segment Anything models (SAM)"
order: 3
visual: synthetic
card: /images/synthetic-data-card.jpg
card_clip: /assets/media/synthetic-data.mp4
problem: "Some scenes a cabin camera must recognize are rare or impractical to record."
built: "A pipeline that cuts objects out of existing photos and places them into images of car interiors, with the labels made at the same time."
result: "Training images of cats and dogs, left-behind items, litter and dangerous objects, which support the in-cabin and robotaxi projects."
steps: ["Existing photos", "Cut out objects", "Place in a car interior", "Labelled image"]
inline_visuals: true
---

{% include visuals/synthetic.html %}

## How it works

{% include visuals/flow.html steps=page.steps %}

Segment Anything cuts out each object. Because the pipeline decides where the object goes, it already knows the correct box and name, so nobody has to label the image by hand.
