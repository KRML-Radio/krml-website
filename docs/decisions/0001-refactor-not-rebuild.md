# 0001. Refactor the existing static site, don't rebuild it

- Status: accepted
- Date: 2026-12-18

## Context
The new krml.com already exists as a working static prototype: every main section (listen, watch,
go, discover, membership, shop) is a hand-written HTML page sharing `data.js`. The open question
was whether to move to a framework or site builder before launch.

## Decision
Keep the zero-dependency static site and improve it in place: replace mock data with real
sources (Content-Sheet events, Fourthwall products, Kit forms), fix accessibility and broken
links, and add CI checks. No framework, no npm, no build step.

## Consequences
- Anyone can edit a page in a text editor and see the result by opening it; nothing to install.
- Hosting is just static files (see 0006), cheap and hard to break.
- Shared parts (nav, footer, newsletter band) are repeated in each page; changes to them touch
  every file. Acceptable at this size; revisit if the page count grows a lot.
- Tooling (validation, link and accessibility checks) runs in CI only, never in the site.
