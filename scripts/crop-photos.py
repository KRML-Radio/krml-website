#!/usr/bin/env python3
"""
KRML photo cropper — run from ~/krml-website/
Crops team photos to 400x400 square, optimized for headshots (top-biased crop).
Usage: python3 scripts/crop-photos.py
"""

from PIL import Image
import os

# Map: source filename → output filename
PHOTOS = {
    "img/Jeff-White.png":            "img/jeff-white.jpg",
    "img/Jasmine-Jones.png":         "img/jasmine-jones.jpg",
    "img/perri-chaney-original.jpg": "img/perri-chaney.jpg",
    "img/rhonda-Howard-vachon.png":  "img/rhonda-howard.jpg",
    "img/Craig-vachon.jpeg":         "img/craig-vachon.jpg",
}

# How far from the top to start the crop (0.0 = top, 0.5 = center)
# 0.2 works well for most headshots — keeps face in frame
TOP_BIAS = 0.2
OUTPUT_SIZE = 400

def crop_headshot(src, dst, top_bias=TOP_BIAS, size=OUTPUT_SIZE):
    img = Image.open(src).convert("RGB")
    w, h = img.size

    if w > h:
        # Landscape — crop width to match height, centered horizontally
        offset = (w - h) // 2
        img = img.crop((offset, 0, offset + h, h))
    elif h > w:
        # Portrait — crop height, biased toward top for faces
        crop_top = int((h - w) * top_bias)
        img = img.crop((0, crop_top, w, crop_top + w))

    img = img.resize((size, size), Image.LANCZOS)
    img.save(dst, "JPEG", quality=85, optimize=True)
    kb = os.path.getsize(dst) // 1024
    print(f"  ✓  {src}  →  {dst}  ({kb}KB)")

print("KRML Photo Cropper")
print("=" * 40)

missing = []
for src, dst in PHOTOS.items():
    if not os.path.exists(src):
        missing.append(src)
        print(f"  ✗  {src}  — not found, skipping")
        continue
    crop_headshot(src, dst)

print()
if missing:
    print(f"Skipped {len(missing)} missing files.")
print("Done. Commit img/*.jpg and run your normal merge.")
