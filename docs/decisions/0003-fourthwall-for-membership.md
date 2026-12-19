# 0003. Fourthwall runs membership and the shop

- Status: accepted
- Date: 2026-12-18

## Context
KRML already sells merch on Fourthwall (krml-94-7-shop.fourthwall.com), which also offers paid
memberships. Building our own checkout, accounts and recurring billing would be slow and risky.

## Decision
"Join" buttons link to Fourthwall's supporters page
(https://krml-94-7-shop.fourthwall.com/supporters); products on /shop/ and the homepage link to
the Fourthwall store. The site never handles payments or member accounts. Curator Sessions
stays as it is until Craig decides how it is sold.

## Consequences
- No payment data or passwords on krml.com; Fourthwall handles billing, tax and receipts.
- Member-only things on the site (such as the grand opener RSVP) are links shared with members,
  not a login. Real gating happens on Fourthwall.
- Prices and tiers live in two places (Fourthwall and the membership page copy) and must be kept
  in sync by hand.
