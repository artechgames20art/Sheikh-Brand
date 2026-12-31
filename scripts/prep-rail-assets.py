#!/usr/bin/env python3
"""Prep LOAMY-style rail assets for SHEIKH BRAND:
- rembg background removal on all source images
- trim to content, save transparent PNGs
- half-size fronts for first paint / phones
- write manifest.json with content boxes
"""
import json, os, sys
from PIL import Image
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from bg_remove import process as proc  # noqa: E402

SRC = "public/images/products"
OUT = "public/assets/rail/cut"
BUNCH = "public/assets/rail/bunches"
MODELS = "public/assets/rail/models"
os.makedirs(OUT, exist_ok=True)

manifest = {}

def add(aid, path, w, h, half=None):
    manifest[aid] = {"path": path, "w": w, "h": h}
    if half:
        hw, hh = half
        manifest[aid + "-half"] = {"path": path.replace(".png", "-half.png"), "w": hw, "h": hh}

def cut(src, out, max_in=1600, tol=30):
    return proc(src, out, max_in=max_in, tol=tol)

# ---- products: 12 pieces, front = img1, back = img2 ----
products = [
    ("p1-heritage-gold", "watch-heritage-gold"),
    ("p2-royal-champagne", "watch-royal-champagne"),
    ("p3-skeleton-genesis", "watch-skeleton-gold"),
    ("p4-heritage-wallet", "accessory-wallet"),
    ("p5-noir-black", "watch-noir-black"),
    ("p6-celestial-steel", "watch-celestial-steel"),
    ("p7-chronograph-majesty", "watch-chronograph-gold"),
    ("p8-classic-rose", "watch-classic-rose"),
    ("p9-explorer-field", "watch-explorer-field"),
    ("p10-aurora-sunglasses", "accessory-sunglasses"),
    ("p11-ember-cufflinks", "accessory-cufflinks"),
    ("p12-luxury-pen", "accessory-pen"),
]
for aid, stem in products:
    for view, idx in (("front", 1), ("back", 2)):
        src = f"{SRC}/{stem}-{idx}.jpg"
        out = f"{OUT}/{aid}-{view}.png"
        w, h = cut(src, out)
        add(f"{aid}-{view}", f"/assets/rail/cut/{aid}-{view}.png", w, h)
    # half-size front
    src = f"{SRC}/{stem}-1.jpg"
    out = f"{OUT}/{aid}-front-half.png"
    w, h = cut(src, out, max_in=900)
    add(f"{aid}-front", f"/assets/rail/cut/{aid}-front.png", w, h, half=(w, h))

# ---- models ----
for m in ("m1", "m2", "m3"):
    for view in ("front", "back"):
        src = f"{MODELS}/{m}-{view}.png"
        out = f"{OUT}/{m}-{view}.png"
        w, h = cut(src, out)
        add(f"{m}-{view}", f"/assets/rail/cut/{m}-{view}.png", w, h)

# ---- tote ----
w, h = cut(f"{MODELS}/../tote.png", f"{OUT}/tote.png")
add("tote", "/assets/rail/cut/tote.png", w, h)

# ---- bunches ----
for i in (1, 2, 3):
    src = f"{BUNCH}/bunch-{i}.png"
    out = f"{OUT}/bunch-{i}.png"
    w, h = cut(src, out)
    add(f"bunch-{i}", f"/assets/rail/cut/bunch-{i}.png", w, h)

with open("public/assets/rail/manifest.json", "w") as f:
    json.dump(manifest, f, indent=1)
print("OK", len(manifest), "assets")
