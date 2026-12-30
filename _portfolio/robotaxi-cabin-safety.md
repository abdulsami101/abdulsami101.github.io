---
title: "Robotaxi cabin safety"
excerpt: "Spots dangerous objects, belongings left behind and passengers who are lying down."
collection: portfolio
permalink: /portfolio/robotaxi-cabin-safety/
context: "DeltaX, 2026"
tools: "PyTorch, RF-DETR, ONNX, TensorRT, NVIDIA Jetson"
order: 2
visual: robotaxi
steps: ["Two cabin cameras", "Find people and objects", "Find body points", "Live status"]
inline_visuals: true
card: /images/robotaxi-hammer-poster.jpg
card_clip: /assets/media/robotaxi-hammer.mp4
problem: "A robotaxi has no driver to notice a weapon, a forgotten bag or a passenger who has collapsed."
built: "A detector for people and objects, and a way to tell sitting from lying down using 17 body points."
---

{% include visuals/robotaxi-dashboard.html %}

## How it works

{% include visuals/flow.html steps=page.steps %}

The detector looks for objects such as knives, scissors, hammers and wrenches. They are often small, partly hidden by a hand, and moving. For posture, the system finds 17 body points on each person.

{% include visuals/posture.html %}

## My work in detail

- **Detector:** fine-tuning RF-DETR, a transformer-based detector, on a mix of public images and in-cabin recordings.
- **Posture:** recognizing sitting and lying down from body keypoints.
- **Analysis:** breaking results down by scenario, camera, object size and lighting, to find where the model fails.
- **Deployment:** preparing the model for NVIDIA Jetson through ONNX and TensorRT, with a check that the exported model matches the original.

## What was hard

Test recordings repeat the same people, seats and objects. If near-identical recordings land in both training and testing, the scores look better than the model really is. I split the data so that the same combination of person, seat and object never appears in both.

## More examples

### Dangerous objects

{% include visuals/robotaxi.html %}

<figure class="media">
  {% include clip.html name="robotaxi-hammer" width=960 height=540 label="A passenger on the back seat holds up a hammer. The detector draws a red box labelled hammer around it." %}
  <figcaption>The detector follows a hammer as the passenger moves it.</figcaption>
</figure>

### Belongings left behind

When a passenger leaves, the car should know if a phone, wallet, laptop or bag is still on the seat.

<figure class="media">
  {% include clip.html name="robotaxi-bag" width=960 height=540 label="A passenger gets out of the back seat of a car. The detector keeps its box on the bag they left behind." %}
  <figcaption>The passenger gets out, and the bag they left is still flagged.</figcaption>
</figure>

### Sitting or lying down

A passenger lying across the seat may need help.

<figure class="media">
  {% include clip.html name="robotaxi-posture" width=984 height=800 label="Infrared view of a passenger on the back seat with body points joined by lines. As they lie down, the label changes from sitting to lying." %}
  <figcaption>As the passenger lies down, the label changes from SITTING to LYING. The face is blurred.</figcaption>
</figure>
