#!/usr/bin/env python3
"""Internal link check: every site-relative link or asset in the HTML pages, data.js
and manifest.json must point at a file in the repo (case-sensitive, like GitHub Pages).

Standard library only. Run from the repo root: python3 .github/scripts/check_links.py
"""
import os
import re
import subprocess
import sys
from urllib.parse import unquote

ROOT = os.getcwd()
FILES = subprocess.run(["git", "ls-files", "*.html", "data.js", "manifest.json", "sw.js"],
                       capture_output=True, text=True, check=True).stdout.split()
# href="/x", src='/x', url(/x), "photo": "/img/x.jpg" — site-relative paths only
PATTERNS = [
    re.compile(r'(?:href|src|content|action)\s*=\s*["\'](/[^"\'\s]*)["\']'),
    re.compile(r'url\(\s*["\']?(/[^"\')\s]+)["\']?\s*\)'),
    re.compile(r'["\'](/(?:img|icons|content)/[^"\'\s]+)["\']'),
]


def exists_exact(rel):
    """True if rel exists with exactly this capitalisation."""
    path = ROOT
    for part in [p for p in rel.split("/") if p]:
        try:
            names = os.listdir(path)
        except NotADirectoryError:
            return False
        if part not in names:
            return False
        path = os.path.join(path, part)
    return True


def target_ok(link):
    path = unquote(link.split("#", 1)[0].split("?", 1)[0])
    if path in ("", "/"):
        return True
    rel = path.lstrip("/")
    if exists_exact(rel):
        full = os.path.join(ROOT, rel)
        return not os.path.isdir(full) or exists_exact(rel.rstrip("/") + "/index.html")
    return exists_exact(rel + ".html")


def main():
    broken = []
    for f in FILES:
        text = open(f, encoding="utf-8").read()
        for pat in PATTERNS:
            for m in pat.finditer(text):
                link = m.group(1)
                if link.startswith("//") or "${" in link or "{{" in link:
                    continue  # protocol-relative or built at runtime
                if not target_ok(link):
                    line = text.count("\n", 0, m.start()) + 1
                    broken.append(f"{f}:{line}: {link}")
    broken = sorted(set(broken))
    if broken:
        print("Broken internal links:")
        print("\n".join("  " + b for b in broken))
        return 1
    print(f"Internal links OK ({len(FILES)} files checked)")
    return 0


if __name__ == "__main__":
    sys.exit(main())
