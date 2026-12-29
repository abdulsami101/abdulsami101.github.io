---
title: "In-cabin monitoring system"
excerpt: "Computer vision that follows what happens inside a car: which seats are taken, who is wearing a seatbelt, whether the driver is distracted and whether a child is on board."
collection: portfolio
permalink: /portfolio/in-cabin-monitoring/
context: "DeltaX, from 2025"
tools: "PyTorch, YOLOX, ONNX, TI TIDL, INT8 and FP16 quantization"
order: 1
visual: cabin
steps: ["Cabin camera", "Detector", "Status logic", "Live alerts"]
inline_visuals: true
card: /images/cabin-driver-poster.jpg
---

A car can only protect the people inside if it knows who is there and what they are doing. At DeltaX I work on the system that watches the cabin, from training data through to models that run on automotive chips.

{% include visuals/flow.html steps=page.steps %}

## The full system

Everything the system knows about the cabin comes together on one live dashboard: how alert the driver is, where they look, what they are doing, and who sits in each seat.

{% include visuals/cabin-dashboard.html %}

## Watching the driver

The system checks the seatbelt, whether a hand is on the wheel, whether a phone is in use and whether the driver is looking away. The camera is infrared, so it also works in the dark.

{% include visuals/cabin-driver.html %}

## Watching every seat

It also reports which seats are taken, who is wearing a seatbelt, and whether there is a child or a pet in the car.

<figure class="media">
  {% include clip.html name="cabin-four" width=960 height=720 label="Infrared camera view of four people in a car at night. Boxes mark each person and whether their seatbelt is on or off." %}
  <figcaption>Four people at night, front and back, each checked for a seatbelt. Faces are blurred.</figcaption>
</figure>

## From boxes to decisions

A detector only draws boxes, one frame at a time. A second step turns those boxes into states a car can act on, such as "seat occupied" or "hands off the wheel".

{% include visuals/cabin-diagram.html %}

## My role

- **Models:** training detectors based on YOLOX, using layers that automotive chips can run efficiently.
- **Status logic:** turning raw detections into seat and driver states.
- **Data:** merging, relabelling and checking the datasets behind each model version.
- **Testing:** a tool that scores the exported model itself, with per-class precision and recall, a confusion matrix and a visual report.
- **Deployment:** INT8 and FP16 quantization, and compilation from PyTorch through ONNX to TI TIDL for TDA4VM and AM6xA-class chips.
