# 0007. Move the WordPress posts into the static site

- Status: accepted
- Date: 2026-12-21

## Context
krml.com's WordPress has 48 published posts (Dec 2023 to now, mostly Craig's columns) at
addresses like `krml.com/<post-slug>/`, and is still publishing. Those addresses are linked from
newsletters and search results, so they must keep working after the DNS switch. GitHub Pages has
no server code, so there is no database, no server-side redirect and no build step.

## Decision
`scripts/import_wordpress.py`, run by hand, reads the WordPress REST API and writes each post to
`/<post-slug>/index.html` in the site's design, plus `/blog/` (newest first, `?category=` filter),
redirect pages for the old `/category/…/` addresses, the images (`/img/blog/`, at most 1600px wide,
metadata removed) and the blog block of `sitemap.xml`.
- The wording is kept; scripts, inline styles, Elementor wrappers, plugin images and tracking
  parameters are removed. Only YouTube, Vimeo, Spotify and SoundCloud embeds are allowed.
- The WPForms "Get the Mystery Gardener by email" signup, its heading and intro are removed; the
  Bay Notes band above every footer is the signup (no Mystery Gardener emails are promised).
- Missing alt text is reported, never invented.
- It is safe to re-run: unchanged files are not touched, pages it didn't create are never
  overwritten, and posts removed from WordPress are reported, not deleted. What it owns is listed
  in `scripts/wordpress/import-state.json`.
- `--wp-url` points it at WordPress wherever it lives after the switch.
- `scripts/verify_wordpress_import.py` checks the post count, every old address, wp-content
  references and images.

## Consequences
- Old post addresses keep working, with no WordPress or database to run after the switch.
- Until WordPress is retired, new posts appear on the new site only after someone re-runs the import
  and merges the result. Run it once more just before the switch.
- Generated pages should be changed through the import (template: `scripts/wordpress/page.html.tmpl`),
  not by hand: a re-run overwrites hand edits to a post that changed on WordPress.
- Images are copied into the public repo; KRML is responsible for having the right to use them.
