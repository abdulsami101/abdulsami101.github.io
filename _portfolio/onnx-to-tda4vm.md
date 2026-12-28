---
title: "ONNX to TI TDA4VM guide"
excerpt: "A public step-by-step guide to turning an ONNX model into quantized files that run on TI's TDA4VM automotive chip."
collection: portfolio
permalink: /portfolio/onnx-to-tda4vm/
context: "Open guide, 2026"
tools: "ONNX, TI TIDL, Docker"
repo: "https://github.com/abdulsami101/onnx-to-ti-tda4vm"
order: 5
steps: ["ONNX model", "Calibrate", "Quantize to 8 bits", "Compile with TIDL", "Run on the TDA4VM"]
---

Getting a trained model onto an automotive chip takes many small steps that are easy to get wrong. This guide covers the whole path using TI's EdgeAI-TensorLab: setting up the tools, choosing calibration images, configuring quantization, compiling, estimating speed, and packaging the result for the board.

It applies to detection, classification and segmentation models.
