#!/usr/bin/env python3
"""Stitch src/ section files into index.html (the file GitHub Pages serves).
Run this after editing anything in src/, then commit index.html."""
import pathlib

root = pathlib.Path(__file__).parent
src = root / "src"
order = (src / "order.txt").read_text().split()

parts = [(src / "head.html").read_text()]
for pid in order:
    parts.append((src / "pages" / f"{pid}.html").read_text())
parts.append((src / "foot.html").read_text())

(root / "index.html").write_text("".join(parts))
print(f"Built index.html from {len(order)} sections.")
