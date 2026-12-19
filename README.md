# krml.com

The website of **KRML 94.7**, Monterey Bay's local radio station: what's on the air, what's
happening around the Bay, and how to join, shop and get involved.

It is a plain static site: HTML, CSS and JavaScript with no framework, no npm and no build
step. What's in the repo is what gets served.

## Run it locally

```
python3 -m http.server 8000
```
then open http://localhost:8000. Any static file server works; pages use root paths
(`/data.js`, `/img/…`), so serve the repo root, not a subfolder.

## Where things live

| What | Where |
|---|---|
| Pages | `index.html`, and `<section>/index.html` (listen, watch, go, discover, membership, shop, newsletter, grand-opener, privacy, community, partners, culture, stay) |
| Shared content (shows, DJs, merch, partners…) and helpers | `data.js` |
| Events | Content-Sheet "Website" tab, published as CSV; loaded by `loadEvents()` in `data.js` |
| Events backup | `content/events-backup.csv` and the `events-backup` branch (nightly) |
| Images, icons | `img/`, `icons/` |
| Offline support | `sw.js`, `manifest.json` |
| Old WordPress URLs | small redirect pages, e.g. `live-radio/index.html` |
| CI | `.github/workflows/`, `.github/scripts/` |
| Launch steps | [`docs/launch-plan.md`](docs/launch-plan.md) |
| Why things are the way they are | [`docs/decisions/`](docs/decisions/) |
| Editing conventions | [`CLAUDE.md`](CLAUDE.md) |

## Editing content

- **Events:** add or change rows in the Content-Sheet and set Status to *Published* (or
  *Cancelled*). The site picks them up on the next page load. Don't edit events in `data.js`.
- **Everything else:** `data.js`.
- **Newsletter:** Bay Notes runs on Kit. The form id and archive link are constants at the top of
  the newsletter section in `data.js`.

## Checks

Every pull request runs (`.github/workflows/pr-checks.yml`):
- HTML validation (Nu HTML Checker, errors only)
- internal link check (`python3 .github/scripts/check_links.py`, runs locally too)
- gitleaks secret scan
- axe accessibility check on the main pages

These tools run in CI only; the site itself has no dependencies. A nightly workflow backs up
the events feed and opens an issue if the feed has problems.

## Decisions

1. [Refactor, don't rebuild](docs/decisions/0001-refactor-not-rebuild.md)
2. [The Content-Sheet is the events CMS](docs/decisions/0002-content-sheet-as-cms.md)
3. [Fourthwall for membership](docs/decisions/0003-fourthwall-for-membership.md)
4. [Kit for the newsletter](docs/decisions/0004-kit-for-newsletter.md)
5. [Partner event feeds by permission only](docs/decisions/0005-partner-feeds-by-permission.md)
6. [Host on GitHub Pages](docs/decisions/0006-github-pages-hosting.md)
