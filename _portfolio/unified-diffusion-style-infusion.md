---
title: "Unified Diffusion Model with Multi-Scale Style Infusion"
excerpt: "Generates Korean, Chinese and Latin fonts with one model trained in a single stage."
collection: portfolio
permalink: /portfolio/unified-diffusion-style-infusion/
context: "Soongsil University"
order: 8
problem: "Many font generation methods train in two separate stages, which costs more to train and can give less consistent results."
built: "One diffusion model that learns style and structure together, in a single stage."
card: "/images/walk-sami.webp"
---

## How it works

- Multi-scale style infusion: style vectors injected at the encoder, bottleneck, and decoder stages of the U-Net.
- Sobel-based structural consistency loss enforcing stroke-level fidelity during denoising.
- CLIP-based style loss for perceptual alignment between reference and generated glyphs.
- Korean, Chinese, and Latin script generation from minimal reference samples.

Research ongoing; code and an extended journal manuscript are in preparation.
