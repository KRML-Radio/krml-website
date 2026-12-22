#!/usr/bin/env python3
"""
Compare the text of a page on the new site with the same page on WordPress.
Use it for pages whose wording must match exactly, e.g. the FCC notice:

    python3 scripts/compare_wordpress_page.py https://krml.com/fcc-applications/ fcc-applications/index.html

Prints "identical" or a line-by-line diff of the visible text, plus any http(s) link that is on one
page but not the other. Exits 1 when they differ. Run by hand; not part of the site.
"""
import difflib, html, re, sys, urllib.request


def text_and_links(src, live):
    if live:
        m = re.search(r"<main[\s\S]*?</main>", src)
    else:
        m = re.search(r'<header class="legal-hero">[\s\S]*?</article>', src)
    block = m.group(0) if m else src
    block = re.sub(r"<(script|style)[\s\S]*?</\1>", "", block)
    block = re.sub(r"<!--[\s\S]*?-->", "", block)
    links = [html.unescape(h) for h in re.findall(r'href="([^"]+)"', block) if h.startswith("http")]
    block = re.sub(r"<(br|/p|/h\d|/li)[^>]*>", "\n", block)
    block = html.unescape(re.sub(r"<[^>]+>", " ", block))
    lines = [re.sub(r"\s+", " ", l).strip() for l in block.split("\n")]
    return [l for l in lines if l], links


def main():
    if len(sys.argv) != 3:
        sys.exit(__doc__)
    url, local = sys.argv[1], sys.argv[2]
    req = urllib.request.Request(url, headers={"User-Agent": "KRML page compare"})
    live_html = urllib.request.urlopen(req, timeout=60).read().decode("utf-8")
    live, live_links = text_and_links(live_html, True)
    ours, our_links = text_and_links(open(local, encoding="utf-8").read(), False)
    diff = list(difflib.unified_diff(live, ours, "WordPress", local, lineterm="", n=0))
    missing = sorted(set(live_links) - set(our_links))
    extra = sorted(set(our_links) - set(live_links))
    if not diff and not missing and not extra:
        print(f"identical ({len(live)} lines of text, {len(set(live_links))} links)")
        return
    print("\n".join(diff) if diff else "text identical")
    for l in missing:
        print("link only on WordPress:", l)
    for l in extra:
        print("link only on the new page:", l)
    sys.exit(1)


if __name__ == "__main__":
    main()
