# 0005. Partner event listings only with permission

- Status: accepted
- Date: 2026-12-18

## Context
Other local calendars (Good Times, Santa Cruz Works, partner venues) list events KRML's audience
cares about. Scraping or copying them automatically would be easy but could breach their terms
and their trust.

## Decision
Events from another organization appear on krml.com only when that organization has agreed.
Such rows go through the Content-Sheet like any other event (imported as Draft and reviewed
before they are Published), and carry a "Listing from [name] · View full listing" credit
linking back to the source. Credits are shown only for Good Times, Santa Cruz Works and Partner
venue rows. For everything else, /go/ links out to those calendars under "More local events".

## Consequences
- A person reviews every outside listing before it appears.
- Sources get credit and traffic back, which keeps the relationships healthy.
- Coverage grows only as fast as partnerships do; "More local events" fills the gap.
- Images from partners are used only when the row's "Image rights OK" is TRUE.
