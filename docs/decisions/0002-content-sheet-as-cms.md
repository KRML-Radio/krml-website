# 0002. The Content-Sheet is the CMS for events

- Status: accepted
- Date: 2026-12-18

## Context
Events change daily and are entered by station staff who already work in KRML's Content-Sheet
(a Google Sheet). Editing `data.js` for each event would require a developer and a deploy.

## Decision
The Content-Sheet's "Website" tab is published as CSV and loaded by `loadEvents()` in
`data.js` on every page view. It contains only the header and rows whose Status is *Published*
or *Cancelled*. Sample events were removed. Every value is treated as plain text; only http/https
links are used. If the feed can't be loaded, the site falls back to a nightly backup
(`.github/workflows/events-backup.yml`), and an empty feed shows a "coming soon" message.

## Consequences
- Staff publish events without touching code; changes show up on the next page load.
- The published CSV is public: nothing private may go in the Website tab.
- The sheet's column names are a contract with the site. Renaming a column breaks the import;
  the nightly check opens an issue when titles, dates or statuses are wrong.
- Google could rate-limit or change published-CSV URLs; the backup covers short outages.
