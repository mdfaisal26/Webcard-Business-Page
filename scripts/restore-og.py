#!/usr/bin/env python3
"""Decode base64-stored binary assets before the Vue build.

Binary assets are stored as base64 text (*.b64 beside the real file) so they
can be pushed through the text-only snapshot flow. Decoding before
`npm run build` lets webpack/public copying pick up the real files:
- public/og-image.jpg      branded WhatsApp/OG preview (1200x630)
- public/logo.png          optimized 192px favicon (was 600px, ~247KB)
- public/hero-aliya.webp   Aliya & Ranbir hero couple photo (720w)
- src/assets/Wed-bg.webp   hero background, desktop 1440w (was 1920px JPG ~557KB)
- src/assets/Wed-bg-mobile.webp  hero background, mobile 900w
- src/assets/Faisal img.jpeg / Hassan img.jpeg  portraits at 600px
"""
import base64
import pathlib
import sys

root = pathlib.Path(__file__).resolve().parent.parent

ASSETS = [
    ("public/og-image.jpg.b64", "public/og-image.jpg", b"\xff\xd8"),
    ("public/logo.png.b64", "public/logo.png", b"\x89PNG"),
    ("public/hero-aliya.webp.b64", "public/hero-aliya.webp", b"RIFF"),
    ("public/hero-celebrity-2027.mp4.b64", "public/hero-celebrity-2027.mp4", b"ftyp"),
    ("public/hero-celebrity-2027-poster.jpg.b64", "public/hero-celebrity-2027-poster.jpg", b"\xff\xd8"),
    ("public/how-mandap-2027.webp.b64", "public/how-mandap-2027.webp", b"RIFF"),
    ("public/how-qr-vihaan-2027.png.b64", "public/how-qr-vihaan-2027.png", b"\x89PNG"),
    ("public/how-cover-vihaan-2027.jpg.b64", "public/how-cover-vihaan-2027.jpg", b"\xff\xd8"),
    ("src/assets/Wed-bg.webp.b64", "src/assets/Wed-bg.webp", b"RIFF"),
    ("src/assets/Wed-bg-mobile.webp.b64", "src/assets/Wed-bg-mobile.webp", b"RIFF"),
    ("src/assets/Faisal img.jpeg.b64", "src/assets/Faisal img.jpeg", b"\xff\xd8"),
    ("src/assets/Hassan img.jpeg.b64", "src/assets/Hassan img.jpeg", b"\xff\xd8"),
]

for src_rel, dst_rel, magic in ASSETS:
    src = root / src_rel
    dst = root / dst_rel
    if not src.exists():
        sys.exit(f"missing {src}")
    data = base64.b64decode(src.read_text())
    ok = data[4:8] == magic if dst_rel.endswith(".mp4") else data.startswith(magic)
    if not ok:
        sys.exit(f"decoded {dst_rel} has unexpected format")
    dst.write_bytes(data)
    print(f"restored {dst} ({len(data)} bytes)")
