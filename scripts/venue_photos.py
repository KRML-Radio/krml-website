#!/usr/bin/env python3
"""Web copies of the venue photos on /go/ (run by hand, needs Pillow).

Usage: venue_photos.py FOLDER_WITH_THE_ORIGINALS
Writes img/venues/<name>-1600.webp and -800.webp: cropped, never enlarged, under 300 KB, with no hidden
data. The originals stay outside the repo. Where a photo sits in its frame is `position` in data.js.
"""
import os
import sys

from PIL import Image, ImageDraw, ImageEnhance, ImageFilter

OUT = os.path.join(os.path.dirname(os.path.dirname(os.path.abspath(__file__))), "img", "venues")
MAX_BYTES = 300 * 1000
# The part of each photo that is kept: left, top, right, bottom, from 0 to 1
CROPS = {
    "golden-state-theatre": (0.14, 0.08, 0.94, 0.88),
    "kuumbwa-jazz-center": (0.25, 0.005, 0.995, 0.75),  # the players, less of the audience
    "rio-theatre": (0.06, 0.11, 0.92, 0.76),            # most of the crowd is cut off
    "sunset-center": (0.15, 0.04, 0.995, 0.92),
}
# A band name on the screen that could look like the next show: blurred and darkened, same units
HIDE = {"golden-state-theatre": [(0.567, 0.432, 0.716, 0.540)]}

BRIGHTER = {"golden-state-theatre": 1.35}  # a very dark photo


def hide(image, box):
    w, h = image.size
    x0, y0, x1, y1 = box[0] * w, box[1] * h, box[2] * w, box[3] * h
    dark = image.filter(ImageFilter.GaussianBlur(w * 0.016)).point(lambda v: int(v * 0.5))
    mask = Image.new("L", image.size, 0)
    ImageDraw.Draw(mask).rectangle((x0, y0, x1, y1), fill=255)
    return Image.composite(dark, image, mask.filter(ImageFilter.GaussianBlur(w * 0.006)))


def main():
    os.makedirs(OUT, exist_ok=True)
    for name, (left, top, right, bottom) in CROPS.items():
        image = Image.open(os.path.join(sys.argv[1], name + ".png")).convert("RGB")
        for box in HIDE.get(name, []):
            image = hide(image, box)
        image = ImageEnhance.Brightness(image).enhance(BRIGHTER.get(name, 1))
        w, h = image.size
        image = image.crop((round(left * w), round(top * h), round(right * w), round(bottom * h)))
        for width in (1600, 800):
            copy = image.copy()
            copy.thumbnail((width, width * 2), Image.Resampling.LANCZOS)  # never enlarges
            clean = Image.new("RGB", copy.size)
            clean.paste(copy)
            path = os.path.join(OUT, f"{name}-{width}.webp")
            for quality in (82, 74, 66, 58, 50):
                clean.save(path, "WEBP", quality=quality, method=6)
                if os.path.getsize(path) <= MAX_BYTES:
                    break
            print(f"{os.path.basename(path)}: {clean.width} x {clean.height}, {os.path.getsize(path) // 1000} KB, quality {quality}")


if __name__ == "__main__":
    main()
