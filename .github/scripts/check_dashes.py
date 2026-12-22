#!/usr/bin/env python3
"""Fail if an em dash appears anywhere visitors, search engines or share previews can see.

KRML's writing rule: no em dashes (and no spaced en dashes used like them). En dashes in ranges
with no spaces around them (times, dates) are fine. Fix each one by reading the sentence (comma,
period, parentheses or a small rewrite), never with a hyphen or a semicolon. Blog posts are fixed
through scripts/wordpress/dash-fixes.json so a re-import keeps the fixes. Run from the repository root:
    python3 .github/scripts/check_dashes.py
"""
import re
import subprocess
import sys

EM = chr(0x2014)
EN = chr(0x2013)
PATTERN = re.compile(EM + r"|&mdash;|&#8212;|&#x2014;|\s" + EN + r"\s|\s&ndash;\s|\s&#8211;\s|\\u2014|\s\\u2013\s", re.I)
# A line right after the comment "check_dashes: allowed" is skipped (for code that removes dashes).
ALLOW = "check_dashes: allowed"
# Everything the site serves as text. Tools and CI files (scripts/, .github/, docs/) and the events
# CSV (cleaned when the page loads it) are not part of the visible site.
SUFFIXES = (".html", ".js", ".json", ".webmanifest", ".xml", ".txt", ".tmpl")
SKIP_PREFIXES = (".github/", "scripts/", "docs/", "content/")


def main():
    files = subprocess.run(["git", "ls-files"], capture_output=True, text=True, check=True).stdout.split("\n")
    files.append("scripts/wordpress/page.html.tmpl")  # the blog template is copied into every post
    problems = 0
    for path in sorted(set(files)):
        if not path.endswith(SUFFIXES):
            continue
        if path.startswith(SKIP_PREFIXES) and not path.endswith(".tmpl"):
            continue
        try:
            text = open(path, encoding="utf-8").read()
        except (FileNotFoundError, UnicodeDecodeError):
            continue
        lines = text.split("\n")
        for number, line in enumerate(lines, 1):
            if number > 1 and ALLOW in lines[number - 2]:
                continue
            for m in PATTERN.finditer(line):
                start = max(0, m.start() - 50)
                print(f"{path}:{number}: ...{line[start:m.end() + 50].strip()}...")
                problems += 1
    if problems:
        print(f"\n{problems} em dash(es) found. Replace each by reading the sentence: a comma, a period, "
              "parentheses or a small rewrite (never a hyphen or a semicolon).")
        return 1
    print("No em dashes found.")
    return 0


if __name__ == "__main__":
    sys.exit(main())
