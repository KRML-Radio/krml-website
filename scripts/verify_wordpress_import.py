#!/usr/bin/env python3
"""
Check the WordPress import (run by hand, after scripts/import_wordpress.py):

    python3 scripts/verify_wordpress_import.py                          # files only
    python3 scripts/verify_wordpress_import.py --serve http://127.0.0.1:8000   # also load every page and image

Checks that:
  - the number of published WordPress posts matches the post pages on the site
  - every post's WordPress address (its path) has an index.html here
  - no HTML file in the repository refers to wp-content
  - every image used by the blog pages exists (and, with --serve, loads with HTTP 200)
Exits 1 if anything fails.
"""
import argparse, json, os, re, sys, urllib.parse, urllib.request

ROOT = os.path.abspath(os.path.join(os.path.dirname(__file__), ".."))
UA = {"User-Agent": "KRML site import check"}


def get(url):
    req = urllib.request.Request(url, headers=UA)
    with urllib.request.urlopen(req, timeout=60) as res:
        return res.status, res.read(), res.headers


def main():
    ap = argparse.ArgumentParser()
    ap.add_argument("--wp-url", default="https://krml.com")
    ap.add_argument("--serve", help="base URL of a local preview, e.g. http://127.0.0.1:8000")
    args = ap.parse_args()
    problems = []

    posts, page = [], 1
    while True:
        _, body, headers = get(f"{args.wp_url.rstrip('/')}/wp-json/wp/v2/posts?per_page=100&page={page}&status=publish&_fields=id,slug,link")
        posts += json.loads(body)
        if page >= int(headers.get("X-WP-TotalPages") or 1):
            break
        page += 1

    state = json.load(open(os.path.join(ROOT, "scripts", "wordpress", "import-state.json"), encoding="utf-8"))
    on_site = {p["slug"] for p in state["posts"].values() if os.path.exists(os.path.join(ROOT, p["slug"], "index.html"))}
    wp_slugs = {p["slug"] for p in posts}
    print(f"WordPress published posts: {len(posts)}; post pages on the site: {len(on_site)}")
    if wp_slugs - on_site:
        problems += [f"no page for WordPress post /{s}/" for s in sorted(wp_slugs - on_site)]
    for p in posts:
        path = urllib.parse.urlparse(p["link"]).path
        if not os.path.exists(os.path.join(ROOT, path.strip("/"), "index.html")):
            problems.append(f"old address {path} has no page")

    html_files = []
    for d, dirs, files in os.walk(ROOT):
        dirs[:] = [x for x in dirs if x not in (".git", "node_modules")]
        html_files += [os.path.join(d, f) for f in files if f.endswith(".html")]
    images = set()
    blog_pages = {os.path.join(ROOT, "blog", "index.html")} | {os.path.join(ROOT, s, "index.html") for s in on_site}
    for f in html_files:
        text = open(f, encoding="utf-8").read()
        if "wp-content" in text:
            problems.append(f"{os.path.relpath(f, ROOT)} refers to wp-content")
        if f in blog_pages:
            images |= set(re.findall(r'<img[^>]+src="(/img/blog/[^"]+)"', text))
            images |= set(re.findall(r'content="https://krml\.com(/img/blog/[^"]+)"', text))
    for img in sorted(images):
        if not os.path.exists(os.path.join(ROOT, img.lstrip("/"))):
            problems.append(f"missing image {img}")
    print(f"HTML files checked for wp-content: {len(html_files)}; blog images referenced: {len(images)}")

    if args.serve:
        base = args.serve.rstrip("/")
        urls = ["/blog/"] + [urllib.parse.urlparse(p["link"]).path for p in posts] + sorted(images)
        for u in urls:
            try:
                status, _, _ = get(base + u)
            except Exception as err:  # noqa: BLE001
                status = err
            if status != 200:
                problems.append(f"{u} did not load ({status})")
        print(f"Loaded from {base}: {len(urls)} pages and images")

    if problems:
        print("\nProblems:")
        for p in problems:
            print("  - " + p)
        sys.exit(1)
    print("Import OK.")


if __name__ == "__main__":
    main()
