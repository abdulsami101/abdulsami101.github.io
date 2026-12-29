---
title: "ONNX to TI TDA4VM guide"
excerpt: "A public guide to running an ONNX model on TI's TDA4VM automotive chip."
collection: portfolio
permalink: /portfolio/onnx-to-tda4vm/
context: "Open guide, 2026"
tools: "ONNX, TI TIDL, Docker"
repo: "https://github.com/abdulsami101/onnx-to-ti-tda4vm"
order: 5
steps: ["ONNX model", "Calibrate", "Quantize to 8 bits", "Compile with TIDL", "Run on the TDA4VM"]
problem: "Getting a trained model onto an automotive chip takes many small steps that are easy to get wrong."
built: "A public guide to the whole path, for detection, classification and segmentation models."
card: "/images/card-onnx.webp"
---

The guide uses TI's EdgeAI-TensorLab and covers:

- setting up the tools
- choosing calibration images and configuring quantization
- compiling and estimating speed
- packaging the result for the board
