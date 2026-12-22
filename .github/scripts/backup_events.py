#!/usr/bin/env python3
"""Nightly backup of the Content-Sheet "Website" events feed.

Fetches the published CSV (URL read from data.js), checks every row, and writes
the CSV to the path given as the first argument. Exits 1 (and writes the problems
to the path given as the second argument) when the feed can't be fetched or a row
fails a check; the existing backup is left alone in that case.

Checks on every row: Status is Published or Cancelled, Title is filled in, and
Start date is a date data.js can read ("Fri Jan 8, 2027", 2027-01-08 or 1/8/2027).

Standard library only.  Usage: backup_events.py OUT.csv PROBLEMS.md
"""
import csv
import io
import re
import sys
import urllib.request
from datetime import date

REQUIRED_COLUMNS = ["Status", "Title", "Start date"]
STATUSES = {"published", "cancelled", "canceled"}
MONTHS = {m: i + 1 for i, m in enumerate(
    ["jan", "feb", "mar", "apr", "may", "jun", "jul", "aug", "sep", "oct", "nov", "dec"])}


def feed_url():
    with open("data.js", encoding="utf-8") as f:
        m = re.search(r'const KRML_EVENTS_FEED_URL\s*=\s*"([^"]+)"', f.read())
    if not m:
        raise SystemExit("KRML_EVENTS_FEED_URL not found in data.js")
    return m.group(1)


def parse_date(value):
    """Same formats as parseSheetDate() in data.js. Returns a date or None."""
    s = value.strip()
    try:
        m = re.fullmatch(r"(\d{4})-(\d{1,2})-(\d{1,2})", s)
        if m:
            return date(int(m[1]), int(m[2]), int(m[3]))
        m = re.fullmatch(r"(\d{1,2})/(\d{1,2})/(\d{4})", s)
        if m:
            return date(int(m[3]), int(m[1]), int(m[2]))
        m = re.fullmatch(r"(?:[A-Za-z]+,?\s+)?([A-Za-z]{3})[a-z]*\.?\s+(\d{1,2}),?\s+(\d{4})", s)
        if m and m[1].lower() in MONTHS:
            return date(int(m[3]), MONTHS[m[1].lower()], int(m[2]))
    except ValueError:
        return None
    return None


def check(text):
    problems = []
    rows = list(csv.reader(io.StringIO(text)))
    if not rows:
        return ["The feed is empty (not even a header row)."], 0
    header = [h.strip() for h in rows[0]]
    missing = [c for c in REQUIRED_COLUMNS if c not in header]
    if missing:
        return ["Missing column(s): " + ", ".join(missing)], 0
    col = {name: header.index(name) for name in REQUIRED_COLUMNS}
    count = 0
    for n, row in enumerate(rows[1:], start=2):
        if not any(cell.strip() for cell in row):
            continue
        count += 1
        get = lambda name: row[col[name]].strip() if col[name] < len(row) else ""
        title = get("Title")
        label = f"Row {n}" + (f" ({title})" if title else "")
        if get("Status").lower() not in STATUSES:
            problems.append(f"{label}: Status is \"{get('Status')}\" (expected Published or Cancelled)")
        if not title:
            problems.append(f"{label}: Title is blank")
        if not get("Start date"):
            problems.append(f"{label}: Start date is blank")
        elif parse_date(get("Start date")) is None:
            problems.append(f"{label}: Start date \"{get('Start date')}\" isn't a date the site can read")
    return problems, count


def main():
    out_path, problems_path = sys.argv[1], sys.argv[2]
    url = feed_url()
    try:
        req = urllib.request.Request(url, headers={"User-Agent": "krml-events-backup"})
        with urllib.request.urlopen(req, timeout=60) as res:
            text = res.read().decode("utf-8-sig")
    except Exception as exc:  # network, HTTP error, timeout
        problems, count = [f"Couldn't fetch the Website feed: {exc}"], 0
    else:
        problems, count = check(text)
    if problems:
        with open(problems_path, "w", encoding="utf-8") as f:
            f.write("\n".join("- " + p for p in problems) + "\n")
        print("\n".join(problems))
        return 1
    with open(out_path, "w", encoding="utf-8", newline="") as f:
        f.write(text)
    print(f"OK: {count} event row(s) checked")
    return 0


if __name__ == "__main__":
    sys.exit(main())
