# FitCord

A lightweight, privacy-first web app that compresses clips, images, audio, and files to fit under Discord's 10 MB upload limit—100% locally in the browser with zero server uploads and zero external dependencies.

**Live Demo:** `https://anuunez.github.io/fitcord/`

## Features

- **Size Presets:** One-click targets for **10 MB** (Discord Free), **25 MB** (Email), **50 MB** (Nitro Basic), or any custom MB value.
- **Video & Clip Compression:** Automatically calculates optimal video/audio bitrates and adjusts resolution (1080p → 720p → 480p) using native browser media APIs.
- **Smart Image Optimization:** Binary-searches the highest WebP or JPEG quality under your target size, downscaling only when required.
- **Audio Resampling:** Fast client-side audio resampling into Discord-playable WAV files.
- **Native ZIP + Auto-Split & Merge:** Compresses PDFs and arbitrary files into `.zip` using native `CompressionStream`. If a file still exceeds the limit, FitCord splits it into `.part001`, `.part002`, etc., and includes a built-in **Merge Parts** tab to reassemble them losslessly.
- **100% Private:** No backend, no tracking, no file uploads. Everything stays on your device.

## Running Locally

No build step required. Just clone the repo and open `index.html` in any modern browser:

```bash
git clone [https://github.com/ANuunez/fitcord.git](https://github.com/ANuunez/fitcord.git)
cd fitcord
