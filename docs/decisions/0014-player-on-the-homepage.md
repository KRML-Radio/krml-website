# 0014. The live player opens the homepage, and one Shows & Schedule page

- Status: accepted
- Date: 2026-12-27

## Context
The big live player was on /listen/, one click away from the page most people open first. /listen/ and /discover/ both
listed shows, times and DJs, each with something the other lacked.

## Decision
The site owner approved these as exceptions to the locked theme and section order.
- The homepage opens with the player from /listen/ (`/#listen`). It replaces "What's happening here, right now.", its
  buttons and the hidden Right Now feed. It follows the one shared player in `data.js` (decision 0010).
- Next to it, "Now and next" lists four entries from the shows list, in Pacific time (`getNowAndNext`). It checks again
  every minute.
- /listen/ is now Shows & Schedule: the week, the mood picker and the people. Each show opens to its full description.
- /discover/ redirects to /listen/. /shows/, /our-team/ and /live-radio/ go straight to their new place.
- The menu has one item, Shows & Schedule, instead of Listen Live and Shows & DJs.
- Artists and the show "Innovation on the Edge" are hidden until the station confirms them (`KRML_CONFIRMED`). The data
  stays.

## Consequences
- Right Now items, when the station writes them, show on /stay/ and later in /culture/, not on the homepage.
- Without JavaScript, /discover/#djs lands at the top of /listen/, because a plain redirect can't read the #djs part.
- The mood picker's notes repeat a show's day and time in words. Change them when the schedule changes.
