---
title: "DK-Font: Diffusion-Based Korean Font Generation"
excerpt: "A multilingual font generation framework built on diffusion models, focused on Korean glyph synthesis and style transfer from a handful of reference characters."
collection: portfolio
permalink: /portfolio/dk-font/
thumbnail: /images/korean.PNG
thumbnail_alt: "Sixteen Korean characters, each shown as input, target style and generated result"
context: "Soongsil University, 2024"
visual: dkfont
order: 7
---

This project explores diffusion models for generating high-quality Korean fonts. The goal is to produce structurally consistent and stylistically accurate glyph images learned from both printed and handwritten samples.

**Key contributions**

- Few-shot generation of unseen characters from 3–5 reference glyphs.
- Multi-scale style injection combined with CLIP-guided perceptual loss.
- Structural consistency enforced through a Sobel-edge loss.

Published at ICOIN 2025: [Text-Conditioned Diffusion Model for High-Fidelity Korean Font Generation](/publication/2025-01-15-DKFont/).
