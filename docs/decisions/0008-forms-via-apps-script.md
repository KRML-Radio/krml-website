# 0008. Website forms send email through one Google Apps Script

- Status: accepted
- Date: 2026-12-21

## Context
The session pitch and news tip (/community/), session inquiry (/watch/) and partner contact
(/partners/) forms showed a thank-you but sent nothing. The site has no server, and KRML already
uses Google Workspace.

Added 2026-12-29: a general contact form on /contact/ (approved by the station), which was a redirect to /community/ until then.

## Decision
One Apps Script web app (`docs/apps-script/forms.gs`), deployed from denise@krml.com (execute as
me, access: Anyone), receives all five forms and emails them. Its URL is `FORM_ENDPOINT` in
`data.js`; `submitSiteForm()` posts JSON as text/plain (no CORS preflight).
- The script chooses the recipient from the form type (krml@krml.com for general contact, craig@krml.com
  for sessions and news tips, salesteam@krml.com for partners); the request can't set it.
- It checks required fields, email format and lengths, drops messages with the hidden `website`
  trap field filled in, stops at 100 emails a day, and strips line breaks from single-line fields and reply-to.
- Each form has one fixed subject (since 2026-12-29), such as "New contact message", with nothing the visitor wrote
  in it. The name, artist or headline is the first line of the email.
- Messages are emailed only: not stored or logged. Analytics never get form contents.
- The page shows the thank-you only after the script says it sent; otherwise it keeps the input
  and shows the email address to write to.

## Consequences
- No new service or account; mail comes from denise@krml.com and counts against its daily quota.
- Changing the script means a new deployment version (Manage deployments → Edit → New version) so
  the URL stays the same. A new deployment gets a new URL that must go into `data.js`.
- If the deploying account loses access, the forms stop sending and show the fallback address.
