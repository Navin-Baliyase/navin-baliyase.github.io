---
title: "Interactive Virtual Background"
eyebrow: "Systems Design / Desktop App"
status: "Early-stage POC + design doc"
statusType: poc
stack: "Electron · Three.js · MediaPipe"
dek: "A desktop app that replaces and animates a webcam background in real time, then exposes the composited feed to Meet/Zoom/Teams/Slack/Discord as a standard virtual camera device — outside the usual Rails/backend work."
description: "A from-scratch system design and early POC for a cross-platform virtual camera app — real-time segmentation and compositing with Electron, React, and Three.js."
date: 2026-08-17
updatedDate: 2026-08-18
thumb: /work/img/background/architecture.svg
about:
  name: "Interactive Virtual Background"
---
## Included deliberately unfinished

What's working: webcam capture with a live preview and FPS readout, a MediaPipe segmentation worker, a Three.js compositor, and a Linux virtual-camera bridge. What's below is the actual system design that drove those decisions, written before most of the code, not after.

## The real-time frame pipeline

Capture and segmentation run in a Web Worker with OffscreenCanvas — never on the renderer's main thread — so the settings UI stays responsive under segmentation load.

<div class="frame" style="background:#0e0f13"><img src="/work/img/background/architecture.svg" alt="Frame pipeline architecture diagram" loading="lazy"></div>
<p class="shot-cap">Capture → Segmentation → Compositor → Native Bridge → Virtual Camera → Meet/Zoom/Teams</p>

## Virtual camera delivery, per OS

The most platform-fragmented part of the whole system. Each OS gets its own genuinely native implementation behind one thin shared interface.

| OS | Detail |
|---|---|
| Linux | v4l2loopback kernel module + an ffmpeg pipe — built first, validates the whole pipeline |
| Windows | Media Foundation Virtual Camera API — a native, code-signed C++ component |
| macOS | CMIOExtension — its own signed + notarized system-extension target |

## Tradeoffs, made explicit

<div class="highlight">
<h3>Electron over Tauri</h3>
<p>macOS's WKWebView has historically had rougher WebGL/OffscreenCanvas/WASM-SIMD parity than Chromium — an unacceptable risk for a 30 FPS ML+GPU pipeline.</p>
</div>

<div class="highlight">
<h3>MediaPipe over a custom ONNX model</h3>
<p>MediaPipe hits the FPS target on mid-range hardware today, with the segmentation backend abstracted behind an interface so a higher-quality model can slot in later without a rewrite.</p>
</div>

<div class="highlight">
<h3>An adaptive quality controller, not a scheduler</h3>
<p>A hysteresis state machine watches actual frame time and steps a quality ladder up or down — it only ever swaps cheap parameters, never re-initializes the segmentation model.</p>
</div>

## Tech stack

| Layer | Detail |
|---|---|
| Shell | Electron (main + preload + renderer) |
| UI | React + TypeScript, Vite (electron-vite) |
| Segmentation | MediaPipe (WASM/WebGL), Web Worker + OffscreenCanvas |
| Compositing | Three.js (WebGL2) |
| Virtual camera (Linux) | v4l2loopback via an ffmpeg pipe |

*Application source is public — nothing here is abridged.*
