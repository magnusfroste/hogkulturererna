#!/usr/bin/env python3
"""gor_ikon.py – ikoner för Högkulturerna: blå platta med pyramid i sandfärg
och en guldso l. Motiv ur spelet, ingen bokstav."""
import os
from PIL import Image, ImageDraw

HERE = os.path.join(os.path.dirname(os.path.abspath(__file__)), "public")
BLA, SAND, SKUGGA, GULD = "#3A5570", "#EAD9A8", "#C9B896", "#E8B94A"
S = 4  # supersampling


def platta(storlek, rund=True, marginal=0.0):
    n = storlek * S
    im = Image.new("RGBA", (n, n), (0, 0, 0, 0))
    d = ImageDraw.Draw(im)
    r = int(n * 0.22) if rund else 0
    d.rounded_rectangle([0, 0, n - 1, n - 1], radius=r, fill=BLA)
    k = 1 - marginal

    def p(x, y):
        return (n / 2 + (x - 0.5) * n * k, n / 2 + (y - 0.5) * n * k)

    sx, sy = p(0.695, 0.293)
    rr = n * k * 0.113
    d.ellipse([sx - rr, sy - rr, sx + rr, sy + rr], fill=GULD)
    d.polygon([p(0.187, 0.766), p(0.5, 0.293), p(0.813, 0.766)], fill=SAND)
    d.polygon([p(0.5, 0.293), p(0.813, 0.766), p(0.5, 0.766)], fill=SKUGGA)
    return im.resize((storlek, storlek), Image.LANCZOS)


SVG = """<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 512" role="img" aria-label="Högkulturerna">
  <rect width="512" height="512" rx="112" fill="#3A5570"/>
  <circle cx="356" cy="150" r="58" fill="#E8B94A"/>
  <path d="M96 392 L256 150 L416 392 Z" fill="#EAD9A8"/>
  <path d="M256 150 L416 392 L256 392 Z" fill="#C9B896"/>
</svg>
"""

if __name__ == "__main__":
    platta(512).save(os.path.join(HERE, "icon-512.png"))
    platta(192).save(os.path.join(HERE, "icon-192.png"))
    platta(512, marginal=0.20).save(os.path.join(HERE, "icon-maskable-512.png"))
    platta(180, rund=False).convert("RGB").save(os.path.join(HERE, "apple-touch-icon.png"))
    platta(48, rund=False).save(os.path.join(HERE, "favicon-48.png"))
    with open(os.path.join(HERE, "favicon.svg"), "w", encoding="utf-8") as f:
        f.write(SVG)
    print("ikoner skrivna")
