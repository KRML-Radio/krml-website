# 0009. Umami Cloud for analytics

- Status: accepted
- Date: 2026-12-22

## Context
`krmlTrack()` was called all over the site but only filled a list in the browser, so nobody could see
visits or clicks. The privacy policy promises no advertising cookies and no profiles across websites.

## Decision
Umami Cloud counts page views and a short list of clicks. `data.js` loads its script once on every page
that uses `data.js`; the old-address redirect pages don't load it.
- Counted only on krml.com and www.krml.com (`data-domains`), without query strings or `#` parts.
- Umami counts page views itself, so `page_view` is never forwarded.
- `KRML_UMAMI_EVENTS` in `data.js` is an allowlist from `krmlTrack` names to eight Umami events:
  `join_click`, `membership_click`, `rsvp_click`, `newsletter_prompt`, `listen_click`,
  `shop_click`, `add_to_calendar` and `form_submit`. Anything not listed stays in the browser.
- Only the event name is sent: no properties, names, emails or message text.
- `join_click` leaves for the Fourthwall membership page; `membership_click` looks at membership on this site.
- `rsvp_click` is every button labeled RSVP: the grand opener and all listed events, including the
  `krmlTrack` names that say "ticket". `ticket_click` is reserved for buttons that say tickets; there are none yet.

## Consequences
- Umami sets no cookies, so no cookie banner was added. /privacy/ names Umami.
- If Umami is blocked or down, the site works as before and those visits aren't counted.
- Sending a new event means adding one line to `KRML_UMAMI_EVENTS`. Don't add form or personal data.
- Clicks can't be split by show, event or product, because no properties are sent.
- The Website ID in `data.js` is public by design; it isn't a secret.
