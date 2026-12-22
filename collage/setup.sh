#!/bin/bash
# One-time per session: python deps + model files (GitHub releases, all free/open licence)
set -e; cd "$(dirname "$0")"; mkdir -p models
python3 -m pip install -q --break-system-packages kokoro-onnx soundfile onnxruntime opencv-python-headless scipy pillow numpy playwright
get(){ [ -s "models/$1" ] || curl -fsSL --retry 2 -o "models/$1" "$2"; }
K=https://github.com/thewh1teagle/kokoro-onnx/releases/download/model-files-v1.0
get kokoro.onnx $K/kokoro-v1.0.onnx; get voices.bin $K/voices-v1.0.bin
get isnet.onnx https://github.com/danielgatis/rembg/releases/download/v0.0.0/isnet-general-use.onnx
fc-list | grep -qi "Anton" && fc-list | grep -qi "Archivo Black" || {
  mkdir -p ~/.fonts; G=https://raw.githubusercontent.com/google/fonts/main/ofl
  curl -fsSL -o ~/.fonts/Anton-Regular.ttf $G/anton/Anton-Regular.ttf; curl -fsSL -o ~/.fonts/ArchivoBlack-Regular.ttf $G/archivoblack/ArchivoBlack-Regular.ttf; fc-cache -f; }
python3 -c "from playwright.sync_api import sync_playwright as s
with s() as p: p.chromium.launch().close()" || python3 -m playwright install chromium
ls -la models
