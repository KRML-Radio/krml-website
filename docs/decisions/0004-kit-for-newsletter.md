# 0004. Kit for the Bay Notes newsletter

- Status: accepted
- Date: 2026-12-18

## Context
The old site's newsletter forms didn't send anything anywhere. KRML chose Kit (krml.kit.com) for
Bay Notes.

## Decision
Every signup on the site is Kit's own embedded form, mounted by `mountNewsletterForms()` in
`data.js` wherever a page has `<div data-newsletter-slot>`. Every page has one above the footer, with a
Privacy link next to it; RSVP clicks offer it once per visit. /newsletter/ explains Bay Notes and
links Kit's archive. No form on the site may "thank" someone without actually sending their
details somewhere.

## Consequences
- Subscribers, consent and unsubscribes are managed in Kit.
- The form loads Kit's script and Google reCAPTCHA (third-party requests and a cookie warning in
  Lighthouse's best-practices score). The privacy policy should name Kit.
- Changing the form means changing one constant in `data.js`.
