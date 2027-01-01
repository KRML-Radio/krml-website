# 0006. Host krml.com on GitHub Pages

- Status: accepted
- Date: 2026-12-18

## Context
The site is static files with no build step. The code already lives in the KRML-Radio GitHub
organization, and the WordPress host is being retired.

## Decision
Serve `main` with GitHub Pages at krml.com (apex A/AAAA records to GitHub, www CNAME to
krml-radio.github.io), with the domain verified for the organization. Pull-request previews
come from a separate preview host (Cloudflare Pages, checked again on 2026-12-29; not set up yet). Steps, DNS values and
rollback are in [docs/launch-plan.md](../launch-plan.md).

## Consequences
- Free hosting with HTTPS; a merge to `main` is a deploy. Since 2026-12-21 `main` requires a pull
  request with all four CI checks passing and the branch up to date, but no approving review
  (Craig approved the automated pipeline); auto-merge is on.
- No server code: no path rewriting (pages use `?partner=` / `?location=` and 404.html forwards
  old paths), no server-side redirects (old WordPress URLs get small redirect pages), and no
  custom response headers.
- `_headers` in the repo root is for the preview host only. It keeps *.pages.dev addresses out of search
  engines and has no effect on krml.com.
- The nightly events backup can't commit to protected `main`, so it writes to an
  `events-backup` branch that `data.js` reads from directly.
