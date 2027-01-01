#!/usr/bin/env python3
"""Decode the branded WhatsApp/OG preview image before the Vue build.

The image is stored as base64 text (public/og-image.jpg.b64) so it can be
pushed through the text-only snapshot flow. Decoding into public/ before
`npm run build` lets Vue copy it to dist/og-image.jpg.
"""
import base64
import pathlib
import sys

root = pathlib.Path(__file__).resolve().parent.parent
src = root / "public" / "og-image.jpg.b64"
dst = root / "public" / "og-image.jpg"

if not src.exists():
    sys.exit(f"missing {src}")

data = base64.b64decode(src.read_text())
if not data.startswith(b"\xff\xd8"):
    sys.exit("decoded og-image is not a JPEG")
dst.write_bytes(data)
print(f"restored {dst} ({len(data)} bytes)")
