#!/usr/bin/env python3
"""Flood-fill background removal via cv2.floodFill.
Removes only the background region connected to the image border, preserving
interior holes. Feathers alpha edges. No ML model download required."""
import sys
import numpy as np
import cv2
from PIL import Image, ImageFilter

def remove_bg(im, tol=30):
    rgb = np.asarray(im.convert("RGB"))
    h, w = rgb.shape[:2]
    # median bg color from border ring
    border = np.concatenate([
        rgb[:3].reshape(-1, 3), rgb[-3:].reshape(-1, 3),
        rgb[:, :3].reshape(-1, 3), rgb[:, -3:].reshape(-1, 3)])
    bg = np.median(border, axis=0)
    # flood fill from each border pixel with per-pixel tolerance
    mask = np.zeros((h + 2, w + 2), np.uint8)
    ff = rgb.copy()
    seeds = []
    for x in range(w):
        seeds.append((x, 0)); seeds.append((x, h - 1))
    for y in range(h):
        seeds.append((0, y)); seeds.append((w - 1, y))
    for x, y in seeds:
        if mask[y + 1, x + 1] == 0:
            cv2.floodFill(ff, mask, (x, y), (0, 0, 255), tol, tol, 4)
    bgmask = mask[1:-1, 1:-1] > 0
    # feather alpha
    alpha = np.where(bgmask, 0, 255).astype(np.uint8)
    alpha = cv2.GaussianBlur(alpha, (0, 0), 1.4)
    alpha[0, :] = alpha[-1, :] = alpha[:, 0] = alpha[:, -1] = 0
    out = np.dstack([rgb, alpha])
    return Image.fromarray(out, "RGBA")

def process(src, dst, max_in=1600, tol=30):
    im = Image.open(src).convert("RGB")
    if max(im.size) > max_in:
        im.thumbnail((max_in, max_in), Image.LANCZOS)
    raw = remove_bg(im, tol)
    bbox = raw.split()[-1].getbbox()
    if bbox:
        raw = raw.crop(bbox)
    raw.save(dst)
    return raw.size

if __name__ == "__main__":
    print(process(sys.argv[1], sys.argv[2]))
