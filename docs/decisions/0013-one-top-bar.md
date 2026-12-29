# 0013. One dark top bar with the player in it

- Status: accepted
- Date: 2026-12-27

## Context
Computers and tablets had two bars at the top: the dark player and the light menu. Membership, Shows & DJs and Events
were in both on the homepage, and the player said "live" twice.

## Decision
One charcoal row, 88px high (72px on phones), on every page: logo, play button, player text, menu links and one Membership button. The
site owner approved this change to the locked theme for the menu and the player only.
- The logo is large, 68px (52px on phones), so it is clear that it can be clicked to go home.
- It is as wide as the window, with the player at the far left and the links at the far right. The page keeps its 1200px.
- The links are Home, Shows & Schedule, Events, Sessions, Grand Opener and Shop, then the Membership button. Home was added on
  2026-12-29. The logo still goes home too.
- The menu links need 1024px. Below that they are in the slide-out menu, and on phones the player stays at the bottom.
- The player element moved inside `.site-nav`. There is still one per page and `data.js` works as before.
- The homepage's three shortcuts are gone, with `player_membership_click`, `player_events` and `player_artist`.

## Consequences
- `.site-nav` can't have a blur, filter or transform, because that would trap the phone player inside it.
- The links to Fourthwall in the old homepage bar counted as `join_click`. The Membership button goes to /membership/ and
  counts as `membership_click`, so `join_click` may drop a little.
