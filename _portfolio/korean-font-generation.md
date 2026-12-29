---
title: "DK-Font: Diffusion-Based Korean Font Generation"
excerpt: "Generates Korean characters in a chosen style with a diffusion model."
collection: portfolio
permalink: /portfolio/dk-font/
thumbnail: /images/korean.PNG
thumbnail_alt: "Sixteen Korean characters, each shown as input, target style and generated result"
context: "Soongsil University, 2024"
visual: dkfont
order: 7
problem: "A Korean font needs thousands of characters, which takes a designer a long time to draw."
built: "A diffusion model that draws new Korean characters in the style of a reference."
result: "Published at ICOIN 2025."
card: "/images/walk-dk.webp"
---

## How it works

- One-shot generation of unseen characters from a single reference glyph.
- Multi-scale style injection combined with CLIP-guided perceptual loss.
- Structural consistency enforced through a Sobel-edge loss.

Published at ICOIN 2025: [Text-Conditioned Diffusion Model for High-Fidelity Korean Font Generation](/publication/2025-01-15-DKFont/).
