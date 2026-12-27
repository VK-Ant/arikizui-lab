#!/usr/bin/env python3
"""Build index.html from modular HTML files under src/.

Usage:
    python build.py          # Validate src/ and write index.html
    python build.py --check  # Verify index.html is in sync with src/
    python build.py --list   # Print all registered pages grouped by domain
"""

from __future__ import annotations

import argparse
import json
import pathlib
import re
import sys

ROOT = pathlib.Path(__file__).resolve().parent
SRC = ROOT / "src"
MANIFEST_PATH = SRC / "manifest.json"

INCLUDE_RE = re.compile(r"^<!-- @include ([^\s]+) -->$", re.MULTILINE)
PAGES_MARKER = "<!-- @pages -->"


def load_manifest() -> dict:
    if not MANIFEST_PATH.exists():
        raise FileNotFoundError(f"Manifest not found: {MANIFEST_PATH}")
    return json.loads(MANIFEST_PATH.read_text(encoding="utf-8"))


def read_part(rel_path: str) -> str:
    path = (SRC / rel_path).resolve()
    if not path.is_relative_to(SRC.resolve()):
        raise ValueError(f"Include path escapes src/: {rel_path}")
    if not path.exists():
        raise FileNotFoundError(f"Missing source file: src/{rel_path}")
    return path.read_text(encoding="utf-8").replace("\r\n", "\n").rstrip("\n")


def validate_manifest(manifest: dict, template_text: str) -> list[str]:
    errors: list[str] = []
    seen_ids: set[str] = set()
    registered_pages: set[pathlib.Path] = set()

    for page in manifest.get("pages", []):
        pid = page["id"]
        rel_file = page["file"]
        if pid in seen_ids:
            errors.append(f"Duplicate page id in manifest.json: {pid}")
        seen_ids.add(pid)

        page_path = (SRC / rel_file).resolve()
        registered_pages.add(page_path)
        if not page_path.exists():
            errors.append(f"Missing page file for '{pid}': src/{rel_file}")
            continue

        content = page_path.read_text(encoding="utf-8")
        if f'id="pg-{pid}"' not in content:
            errors.append(f"Expected container id=\"pg-{pid}\" not found in src/{rel_file}")

    # Check for orphan HTML files under src/pages/
    pages_dir = SRC / "pages"
    if pages_dir.exists():
        for html_file in sorted(pages_dir.rglob("*.html")):
            if html_file.resolve() not in registered_pages:
                rel = html_file.relative_to(SRC).as_posix()
                errors.append(f"Unregistered page file (add to src/manifest.json): src/{rel}")

    # Check for orphan HTML files under src/layout/
    included_files = {
        (SRC / m.group(1)).resolve() for m in INCLUDE_RE.finditer(template_text)
    }
    layout_dir = SRC / "layout"
    if layout_dir.exists():
        for html_file in sorted(layout_dir.rglob("*.html")):
            if html_file.resolve() not in included_files:
                rel = html_file.relative_to(SRC).as_posix()
                errors.append(f"Unused layout partial (include in src/index.template.html): src/{rel}")

    return errors


def assemble(manifest: dict) -> tuple[str, list[str]]:
    template_path = ROOT / manifest["template"]
    template_text = template_path.read_text(encoding="utf-8").replace("\r\n", "\n")

    errors = validate_manifest(manifest, template_text)
    if errors:
        return "", errors

    # Expand layout includes
    def replace_include(match: re.Match[str]) -> str:
        return read_part(match.group(1))

    html = INCLUDE_RE.sub(replace_include, template_text)

    # Expand ordered page modules
    if PAGES_MARKER not in html:
        return "", [f"Missing '{PAGES_MARKER}' marker in {manifest['template']}"]

    page_blocks = [read_part(page["file"]) for page in manifest["pages"]]
    html = html.replace(PAGES_MARKER, "\n\n".join(page_blocks), 1)
    return html, []


def print_list(manifest: dict) -> None:
    grouped: dict[str, list[dict]] = {}
    for page in manifest["pages"]:
        grouped.setdefault(page["group"], []).append(page)

    print(f"{manifest['name']} — {len(manifest['pages'])} pages")
    for group, pages in grouped.items():
        print(f"\n[{group}]")
        for page in pages:
            print(f"  - {page['id']:<14} {page['title']:<32} src/{page['file']}")


def main() -> int:
    parser = argparse.ArgumentParser(description="Build index.html from src/ modules.")
    parser.add_argument("--check", action="store_true", help="Verify index.html matches src/.")
    parser.add_argument("--list", action="store_true", help="List all registered page modules.")
    args = parser.parse_args()

    manifest = load_manifest()
    if args.list:
        print_list(manifest)
        return 0

    output_path = ROOT / manifest["output"]
    built_html, errors = assemble(manifest)
    if errors:
        print("Build validation failed:", file=sys.stderr)
        for err in errors:
            print(f"  - {err}", file=sys.stderr)
        return 1

    if args.check:
        if not output_path.exists():
            print(f"Out of sync: {manifest['output']} does not exist.", file=sys.stderr)
            return 1
        current_html = output_path.read_text(encoding="utf-8").replace("\r\n", "\n")
        if current_html == built_html:
            print(f"OK: {manifest['output']} is in sync with src/ ({len(manifest['pages'])} pages).")
            return 0
        print(f"Out of sync: {manifest['output']} differs from src/. Run `python build.py`.", file=sys.stderr)
        return 1

    output_path.write_text(built_html, encoding="utf-8", newline="\n")
    print(f"Built {manifest['output']} from {len(manifest['pages'])} pages and layout partials.")
    return 0


if __name__ == "__main__":
    raise SystemExit(main())
