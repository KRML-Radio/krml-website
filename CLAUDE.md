# CLAUDE.md — KRML.com

## Project Overview

**KRML 94.7** is the Cultural Operating System for Monterey Bay. The site is the daily interface to Monterey Bay culture — where music, place, and people meet in real time, and where that experience can be carried anywhere.

**Live site:** krml.com — served as static HTML (no build step required)

## Product Principle

> Freshness beats completeness.
> Taste beats volume.
> DJ-led beats algorithm-led.
> Place is the product.
> Membership is belonging.
> Merch is memory.
> The archive compounds the now.

Every homepage section drives one of: **Listen · Watch · Go · Join · Shop · Submit**

---

## Repository Structure

```
krml.com/
├── index.html               # Homepage — the big live player, Now and next, all major sections
├── data.js                  # Shows, people, shop, membership, partners + utilities + events feed loader
├── manifest.json            # PWA manifest
├── sw.js                    # Service worker — offline fallback for dead zones
├── listen/index.html        # Shows & Schedule: this week, mood picker, the people of KRML
├── discover/index.html      # Redirect to /listen/ (decision 0014)
├── stay/
│   └── index.html           # Hotel concierge white-label page (/stay/?partner=[partnerSlug])
├── culture/
│   └── index.html           # SEO archive (/culture/?location=[location])
├── contact/index.html       # General contact form, to krml@krml.com
├── newsletter/index.html    # Bay Notes: what it is, Kit signup, archive link
├── privacy/index.html       # Privacy policy ([Effective date] still highlighted)
├── accessibility-statement/index.html # Accessibility statement (copied from the WordPress page)
├── fcc-applications/index.html        # FCC public notice (regulatory: copy wording exactly)
├── blog/index.html          # All WordPress posts, newest first, ?category= filter (generated)
├── <post-slug>/index.html   # One folder per WordPress post, at its old address (generated)
├── category/                # Redirects from old WordPress category pages to /blog/?category= (generated)
├── img/blog/                # Post images (generated)
├── scripts/                 # Hand-run tools: WordPress import + verify, page compare, photo crop
├── docs/apps-script/forms.gs # Google Apps Script that emails the website forms
├── grand-opener/index.html  # Members-only grand opener, Jan 21 2027 + "Road to January 21" events
├── _headers                 # Preview host only (Cloudflare Pages): noindex on *.pages.dev, never krml.com
├── 404.html                 # Not-found page (GitHub Pages serves it for unknown paths)
├── content/events-backup.csv # Copy of the events feed (fallback; nightly copy lives on the events-backup branch)
├── .github/                 # CI: PR checks + nightly events backup (tools run in CI only);
│                            # main needs a PR with all 4 checks green, no approval; auto-merge on
├── COPYRIGHT                # All rights reserved (no open license)
└── CLAUDE.md                # This file
```

**Planned routes** (static directories to add):
- `/listen/` — Shows & Schedule: the week, every show, the people (the live player is on the homepage)
- `/watch/` — KRML Sessions, clips
- `/go/` — Events, venues, local guide
- `/community/` — Submissions, local involvement
- `/membership/` — Soundtrack Club
- `/partners/` — Advertisers, sponsors, hotels
- `/shop/` — Merch, Fourthwall integration

---

## Architecture

**Zero-dependency static site** — no build tools, no frameworks, no package.json.

- Pure HTML5 with embedded `<style>` and `<script>` blocks
- Vanilla JavaScript (ES6+)
- All CSS and JS inline within HTML files
- `data.js` loaded as a plain script tag — acts as the CMS layer
- Images served from root alongside HTML files

---

## Key Files

### `index.html` — Homepage
Sections (in order):
1. **GlobalAudioPlayer** — in the top bar, fixed at the bottom on phones. Live (see Live player).
2. **Navigation** — the sticky dark top bar, links to all primary routes
3. **Listen Live** (`#listen`) — the big player and the "Now and next" card (decision 0014)
4. **FeaturedSession** — hidden until KRML confirms the Sessions (see Real content only)
5. **EventsGrid** — Tonight/Weekend/Week filter toggle
6. **Shop preview** — The Bixby Bridge panel with one button to /shop/, and six products from `merchDrops` (`PREVIEW_IDS` in `renderMerch`)
7. **MembershipCards** — Three tiers, emotional framing first. 17px text, 15px from 768 to 1023px so three cards fit. Prices, quotes and buttons line up (subgrid). "Become a member" under them is the largest button: 20px, 64px tall, full width on phones
8. **Bay Notes signup** (`#newsletter`) — the Kit form, the same section as on every page
9. **Footer**

### Real content only
- Never add sample or invented shows, hosts, events, playlists, numbers, quotes or activity, not even as a
  placeholder. Leave the list empty: pages hide an empty block or show a short honest message.
- `KRML_CONFIRMED` at the top of `data.js` hides what KRML hasn't confirmed yet: `sessions` (homepage, /watch/,
  links to them), `otherWaysToListen` (Mobile App and Alexa / Sonos in the homepage player) `artists` (the Artists
  section on Shows & Schedule), `innovationOnTheEdge` (that show, under Coming soon) and `shopClaims` (shipping, materials, restock, "DJ designed" and member early access on /shop/). Change `false` to `true` to bring one back. Pages mark those parts with `data-when-confirmed="name"` (keep `hidden` in the HTML) and the
  message shown until then with `data-until-confirmed="name"`.
- The schedule on /listen/ and the homepage's "Now and next" are built from `shows` in `data.js`. `line` is a show's short line on
  its card: KRML's own words, shortened from its description.
  Days, times and hosts match krml.com/krml-calendar/ (checked 2026-12-22). Change them only there. Gaps stay
  empty, with the line "Between shows, it's KRML music."
- Claims still waiting for an answer from the station are listed in `docs/launch-plan.md` (1.4). The member quotes on
  /membership/ are real but stay `hidden` until that list is done.
- `merchDrops` lists every product in the Fourthwall store. Names, prices, descriptions and photos come from its product
  page (last checked 2026-12-27), and `price` is the starting price. `priceFrom: true` shows it as "From $28", for products whose larger sizes cost more. A price change is made there **and** in `data.js`.
  Photos are the store's 720px versions, `imageScale` evens out their size and `imageOnWhite` blends in a white background.
  /shop/ hides its filter bar while there is nothing to filter.
- `rightNowItems` is empty until the station writes real ones. `advertiserOfTheWeek` is `null` unless there is
  an advertiser this week, and goes back to `null` when the week is over.

### `data.js` — Content Models + Utilities
All content lives here **except events**. CMS-ready schemas for:
- `shows` · `djs` · `artists` · `venues`
- `sessions` · `rightNowItems` · `merchDrops`
- `membershipTiers` · `partners`

Key utilities exported to `window`:
- `KRML_DATA` — full data object
- `krmlTrack(event, props)` — analytics hook; sends the names in `KRML_UMAMI_EVENTS` to Umami
- `getActiveRightNowItems(items)` — filters expired
- `sortRightNow(items)` — P1 → P2 → P3, then by timestamp
- `getShowsOnDay(dayName)` — the shows and features on air that day, earliest first
- `getNowAndNext(limit, now)` — what is on air now, then the next shows, in Pacific time (homepage)
- `getShowHost(show)` — the host from `djs`, if there is one
- `formatAirTime(time)` — "17:00" as "5pm"
- `getUrgencyLabel(tier)` — "Now" / "Today" / "This Week"
- `formatEventTime(isoString)` — "Fri May 15 · 7:30pm"
- `loadEvents()` — fetches the Content-Sheet events feed once per page; resolves to `KRML_DATA.events` (empty on failure, never sample events)
- `getUpcomingEvents()` / `getEventsInWindow(filter)` — hides past events; Tonight / Weekend / This Week windows in Pacific time
- `escapeHTML(value)` — use for every feed value put into HTML
- `getEventsEmptyStateHTML()` — "New events are coming soon" state for /go/, the homepage and /stay/. All three keep the Bay Notes line
  beside the section's title instead, with or without events. It links to the signup on the same page. On /go/ and /stay/ `focusSignup(event)` moves the keyboard focus there too
- `getEventSourceCredit(event)` — "Listing from [name] · View full listing" for events with an optional `source: { name, url }`; empty string otherwise

### Events — Content-Sheet "Website" feed (not data.js)
Events are **not** edited in `data.js`. Staff manage them in KRML's Content-Sheet; the
"Website" tab is published as CSV (`KRML_EVENTS_FEED_URL` in `data.js`) and contains only
the header row plus rows whose Status is **Published** or **Cancelled** (cancelled events stay
listed with a "Cancelled" label, struck-through title and no RSVP). `loadEvents()` fetches it on page load.
- Every event card, the featured event and calendar rows offer "Add to calendar" (Google link + .ics built in the browser).
- /go/ has a desktop month view next to the list, and adds schema.org Event JSON-LD for upcoming events.
- /go/: the location list (`#heroLocation`) is in the title band beside the buttons and shows when there are upcoming events. Picking a town scrolls to the
  events and keeps the focus on the list. It is built from the events: only towns with upcoming ones, with how many, and never another town's events
  under a town. `findEventTown` in `data.js` finds the town: the last one of `EVENT_PLACES` named in the venue and address, otherwise the venue's in
  `EVENT_VENUE_TOWNS`. Without either, the event is only under All Locations. The bar under the band has only the date
  buttons and the count, and shows only when something is on in the next 7 days. The four controls are 15px and 44px tall. On phones the list has 16px text,
  like every form field.
- Columns: Status, Title, Short summary (1 line, for cards), Description, Start date, Start time,
  End time, Venue, Address, Audience, RSVP link, Capacity, Series, Image link, Image rights OK,
  Source, Source link
- Dates: "Fri Jan 8, 2027", 2027-01-08 or 1/8/2027. Times are Pacific. Blank Start time = all-day.
- Tonight, Weekend (Friday to Sunday) and This Week show on the homepage and /go/ only when something is on in the next
  7 days, and start on the first one with events (`getFirstEventsFilter`). Otherwise the next three events show under
  "Coming up". An empty choice says so and shows the next three. Cancelled events are listed but don't count as on.
- On /go/, "Coming up" looks like the "Events" row: Georgia, 20px bold, charcoal.
- Featured event on /go/ (`renderFeatured`): from 900px the picture is on the left (60%, 3:2) and the dark text panel on the right, otherwise the picture is on
  top. The picture grows with the text. From 900 to 1100px it goes on top too when the text makes the banner too tall (`fitFeatured`). Without a picture the text has the full width. Text order: "Cancelled" if it is, date and time (18px bold, light gold),
  title (Georgia, 34px, 28px on phones), venue 18px, address or town 17px, summary (three lines at most), tags, buttons (16px, 48px tall), a line, calendar
  links, "Listing from ...". RSVP is the gold button, otherwise "View full listing". "Share" opens the device's share menu or copies the link to the event.
- Series becomes a tag (e.g. "Road to January 21").
- Pictures (decision 0016): shown only if Image rights OK is TRUE. Image link is a direct https link or a Google Drive share link
  (`eventPictureAddress`). Cards use `getEventPictureHTML(event, withoutPicture)`, never `event.image` in an `<img>`: it shows the nightly copy,
  otherwise the original, otherwise the card without a picture. Cards don't wait for the list of copies. `getEventPicture(event)` is the address in use.
  `fitEventPicture` is the one rule for cropping: a picture fills its frame, favoring the upper part, unless that cuts off more than about a fifth.
  Then the whole picture is shown on fog. The featured event (`data-event-banner`) is different: photos fill it, and only a picture that would
  lose more than 40% (a tall poster) is whole, on charcoal. There a logo, or any picture with a plain or see-through border, is always whole, and the rest of its frame gets the border's color. The nightly job finds that color (`borders` in the list), so it starts with the saved copy.
- Homepage event cards (only there, /go/ and /stay/ have their own sizes), in this order: date and time 18px bold, title Georgia 26px bold,
  venue 17px, a thin line, then "Listing from ..." and "Add to calendar" at 16px in `--events-quiet` (`#3D3A37`) with their links on a second
  line (`twoLines` in `getEventSourceCredit` and `getAddToCalendarHTML`), then tags (12px) and RSVP (16px). 24px of space inside.
  The line is at the same height across a row (subgrid). A card with nothing under the line doesn't show it. "Coming up" is Georgia 20px bold.
- Venues on /go/ come from `venues` in `data.js`, and their shows from the events, whatever the filters say. Cancelled shows are left out. `findListedVenue`
  matches the name ("The Rio Theatre" is the Rio Theatre). First view (`renderVenues`): the venue with the soonest show, its next three shows beside it, and
  the next three venues as cards. The button opens one row per venue, and "Show fewer" goes back. Without any shows the list is there from the start.
  `photo.position` moves a photo, `color` shows when there is none (the schedule's dark colors, allowed here by the owner). Photos: `scripts/venue_photos.py`,
  credits in README.md. `venuesSectionOnly` keeps a venue from changing the event cards. No text under 16px here, buttons are 48px tall.
- Source credit ("Listing from …") only for Good Times, Santa Cruz Works and Partner venue rows.
- Only http/https links are used; every value is rendered as plain text.
- Past events (end, or start if no end; all-day events after their day) are hidden.
- To test with other data, a page may set `window.KRML_EVENTS_FEED_URL` (and `window.KRML_EVENT_PICTURES_URL` for the list of copies) before loading `data.js`.

### Events backup and CI (`.github/`)
- If the live feed can't be loaded, `loadEvents()` falls back to `KRML_EVENTS_BACKUP_URLS`: the nightly
  copy on the `events-backup` branch, then `/content/events-backup.csv` in this repo.
- `.github/workflows/events-backup.yml` (nightly, and on demand) fetches the feed, checks Status, Title
  and Start date on every row (`.github/scripts/backup_events.py`), commits the CSV to the
  `events-backup` branch only when it changed, and opens an issue when a check fails.
- The same job then copies the pictures of upcoming events to that branch (`.github/scripts/event_pictures.py`, `content/event-images/` and
  `content/event-images.json`). This comes after the CSV is saved and never fails the run. Skipped pictures are in the run summary.
  The job gets Pillow, pinned in the workflow. Drive link rules are in the script and in `data.js`: change both.
- `.github/workflows/pr-checks.yml` runs on every PR: Nu HTML Checker (errors only) plus the em dash check, internal links
  (`.github/scripts/check_links.py`), gitleaks, and axe on the main pages (`.github/scripts/a11y-check.mjs`).
  These tools are installed on the CI runner only; the site itself stays dependency-free.
- Links must be real files: GitHub Pages has no path routing, so use `/stay/?partner=slug` and
  `/culture/?location=slug` (404.html forwards the old path-style links).

### Live player (decision 0010)
- One player in `data.js` plays the AmperWave stream with the browser's own audio. Never add a second one,
  a library or AmperWave's embedded player, and never start it without a press.
- A play button is `<button type="button" data-krml-play="[where]">`. Its svg gets `data-player-icon`; if it has
  visible text, wrap that in `data-play-label`, otherwise `data.js` sets its `aria-label`.
- Screen readers hear the bar's button as "Play KRML" or "Pause KRML", on every page (`KRML_PLAYER_BUTTONS`).
- `data-player-line` is the bar's text line and `data-player-live` marks anything that says LIVE (keep it
  `hidden` in the HTML). A page can follow the player through the `krml:player` event.
- Nothing may contact AmperWave before a press, and stopping must disconnect. Song text goes in with
  `textContent` only. Don't show sample songs, shows or progress as if they were live.
- The homepage hero is the big player: `data-krml-play="home_hero"`, section id `listen`. It only follows the shared player.
- Every page has the player, blog posts through the template: one `.audio-player` inside the top bar (`.site-nav`),
  between the logo and the menu links. On phones it is fixed at the bottom instead (64px, with that much padding
  under the page). See "The top bar" below.
- Before play the bar says "KRML 94.7" and "Live from Monterey Bay". While playing, the first line is the song. From
  768px the LIVE badge takes the place of the second line. On phones it sits beside the text. The text links to /listen/.

### Keeping KRML playing between pages (decision 0011)
- While KRML plays, the page where play was pressed owns the audio and the next krml.com pages open in a
  full-window frame above it. Nothing playing means normal page loads. All of it is in `data.js`.
- Pages use plain links. Don't set `window.top`, `window.parent` or `history.back()` in a page, and don't move
  to another website with `location`: use a link, which opens in a new tab while playing.
- `krmlPlayer` works the same in the frame. Follow `krml:player` for the state, never read the audio element.
- Every new page needs `data.js`, or the music stops when someone opens it.
- `KRML_KEEP_PLAYING = false` in `data.js` turns this and the sharing between tabs off.
- After changing links, history, the player or Umami, test back, forward, refresh and pause on a later page.

### One KRML across open tabs (decision 0012)
- One tab makes the sound and holds a Web Lock. The others show the same state over a BroadcastChannel, control it,
  and take over when that tab closes or crashes. All of it is in `data.js`.
- `krmlSoundHere` says whether this tab makes the sound. Check it before touching `krmlAudio`.
- The state `tap` means the browser wants a press first: the bar shows "Tap to keep listening". Never show KRML as
  playing when it is silent.
- Test changes with two and three tabs: stop and volume from another tab, closing and refreshing the tab with the sound.

### Newsletter (Bay Notes) and forms
- The newsletter is Kit. Put `<div data-newsletter-slot></div>` where a signup should appear; `data.js`
  (`mountNewsletterForms`) loads the Kit form there. Form uid, archive URL and the "Submit an event"
  Google Form URL are constants at the top of the newsletter section in `data.js`.
- Every page has one Bay Notes signup, `<section class="bay-notes" id="newsletter">`, above the footer (on /newsletter/ right under the
  title). It is the homepage design: centered heading, one line (18px, 17px on phones, 600px wide at most), the Kit card at 1040px at most, the privacy line (15px). The HTML and CSS keep the card half photo, half form and 590px tall, which is what
  the whole guitarist needs. Under 640px the photo is on top. The slot keeps that height while Kit loads (396px is the form part on phones: measure it again after a text change). The HTML is the same on
  every page and its CSS is in the SITE STANDARD block. Add `bay-notes--line` where the section above is light, so the two look separate.
- The signup after an RSVP click (`.nl-prompt`, built by `data.js`) is separate. There is a
  Privacy link next to each signup. Every footer links Blog, Privacy, Accessibility and FCC Applications. RSVP links carry `data-rsvp`; clicking one offers
  Bay Notes once per visit.
- The Kit form adds Google's reCAPTCHA badge. On phones it sits at the end of the page, under the footer (SITE STANDARD block),
  so it never covers the page or the player. Don't hide it.
- Kit gives its card a 600px minimum width from 800px. The site removes it, so the card always fits its column: photo beside
  the form when there is 600px, above it when there isn't. Check signup changes with the real form loaded.
- /newsletter/ explains Bay Notes and links the Kit archive (hidden when the archive URL is "").
- Never add a form that "thanks" people without sending anything.
- The general contact (/contact/), session pitch and news tip (/community/), session inquiry (/watch/) and partner
  contact (/partners/) forms send through one Google Apps Script web app (`docs/apps-script/forms.gs`, URL in `FORM_ENDPOINT`
  in `data.js`). Use `submitSiteForm(form, type, onSuccess)`: it posts text/plain JSON, shows the
  thank-you only on success, and otherwise keeps the input and shows the right email address. The script,
  not the page, picks the recipient and a fixed subject with no visitor text in it. Each form has a hidden `website` trap field and a Privacy line.
  Never put names, emails or messages in `krmlTrack`.

### The top bar (decision 0013)
- One charcoal row, 88px high from 768px and 72px on phones (`--site-nav-h`), on every page, and it stays at the top while scrolling: logo, play button,
  player text, menu links, Membership.
- Sizes: logo 68px (52px on phones), play button 48px, player lines 16px and 13px. Menu links and Membership 16px from
  1280px, 14px from 1024px. The player at the bottom on phones keeps a 40px button and 14px and 12px text.
- It is as wide as the window: logo and player at the far left, links and Membership at the far right, 24px from the edges
  (16px on phones). Only the bar does this. The page below keeps its 1200px width.
- From 1024px the full row. From 768px to 1023px the links are in the slide-out menu. Under 768px the bar has the logo,
  Membership and the menu button, and the player is at the bottom of the screen.
- Never give `.site-nav` a `filter`, `backdrop-filter` or `transform`: the phone player would stick to the bar.
- Anything that sticks under the bar uses `top: var(--site-nav-h)`. `scroll-padding-top` keeps headings out from under it.
- /stay/ and /culture/ have the same bar with a back link (`.site-nav-back`) instead of the menu.

### Navigation and naming (keep these consistent)
- **Menu**, the same on every page and on phone and desktop: Home (`/`) · Shows & Schedule (`/listen/`) · Events (`/go/`) ·
  Sessions (`/watch/`) · Grand Opener (`/grand-opener/`) · Shop (`/shop/`) ·
  Membership (`/membership/`, the gold button). The menu markup (`nav.site-nav`) is identical on every page; the current page's link gets `aria-current="page"`
  (the mobile drawer uses `aria-current` only). /stay/ and /culture/ keep their simple back link instead.
- **Footer**: one `<footer class="site-footer">` on every page, in the homepage footer's design. Columns:
  Listen (Listen Live, Shows & Schedule, Sessions) · Around the Bay (Events, Blog, Bay Notes Newsletter, Archive) ·
  KRML (Membership, Shop, Get Involved, Partner With Us, Contact, Hotel Concierge); bottom line: Privacy, Accessibility,
  FCC Applications. Hotel Concierge is there because nothing else links to /stay/.
- Menu or footer changes go into every page **and** `scripts/wordpress/page.html.tmpl` (then re-run the importer).
- **Links:** anything that promises live listening ("Listen live", the slide-out menu's listen block) goes to `/#listen`.
  Links about shows, times or DJs go to `/listen/`, the people to `/listen/#djs` and one show to `/listen/#show-[id]`.
  Nothing links to /discover/. The player text in the top bar links to /listen/.
- **The naming rule:** menus and buttons say plainly what you'll get ("See all events", "Watch the session",
  "Become a member"). The personality goes in the headline and the line under it.
- **One name for each thing:** Events, Sessions, Membership, Bay Notes (the newsletter only; the posts are the
  Blog), Shows & Schedule, Get Involved (/community/), Partner With Us (/partners/), Contact (/contact/, in the footer only). "Soundtrack Club" is used only as
  the name of the $9 membership tier. Don't use "Cultural OS", "daily interface", "cultural interface" or
  "memory objects" in site text.
- **Titles:** browser titles follow "Page name | KRML 94.7 Monterey Bay". Each page has one h1, a small plain
  label above it and one short line below it. Keep Monterey touches light (about one per page) and never
  invent facts, events, numbers, quotes or people.

### Blog (generated from WordPress)
- `scripts/import_wordpress.py` (run by hand, Python + Pillow) writes `/<post-slug>/index.html`,
  `/blog/index.html`, `category/…` redirects, `img/blog/` and the blog block of `sitemap.xml`, using
  `scripts/wordpress/page.html.tmpl`. It is safe to re-run and only touches files listed in
  `scripts/wordpress/import-state.json`. `--wp-url` sets where WordPress lives.
- Don't hand-edit generated pages; change the template or the importer and re-run. Page-wide changes
  (nav, footer, CSS) must also go into the template.
- `scripts/verify_wordpress_import.py` checks count, old addresses, wp-content and images.
- Wording corrected on this site only goes in `scripts/wordpress/text-fixes.json` (pairs of old and new text per
  post); the importer reapplies it. So far: the author name in /larkin-poe/, which WordPress still lacks.
- Alt text for images with none in WordPress is in `scripts/wordpress/alt-text.json` (short, factual, look at
  the image, never guess who someone is); WordPress alt text wins. Images still without any are reported.
- Only YouTube, Vimeo, Spotify and SoundCloud embeds.
- Blog is linked from every footer, not from the top menu.

### Legal and regulatory pages
- /privacy/, /accessibility-statement/ and /fcc-applications/ are linked from every footer.
- /fcc-applications/ and /accessibility-statement/ copy the WordPress text exactly; check with
  `scripts/compare_wordpress_page.py`. Don't rewrite their wording. The one expected difference is the contact
  email on /accessibility-statement/: eng@krml.com here.

### `listen/index.html` — Shows & Schedule
- Order: page title, the schedule, mood picker, The people of KRML (`#djs`), then Artists (hidden until confirmed).
- The schedule has a Today / Week switch and is built only from `shows` in `data.js`, in Pacific time (decision 0015). Color is
  the part of the day a show starts in (`partOf`): morning from 5am, afternoon from noon, evening from 5pm, late night from 10pm.
- One day (`renderDay`): a card for each airing, with its time, name, `line` and length. `planRows` decides the rows: one for up to
  five cards, two for more, and more rows when a card would be narrower than 180px. On phones the cards are stacked.
  `placeNow` moves the marker for the current time every 15 seconds, on today only.
- The week (`renderWeek`): the next 7 days from today, with what is particular to each day. Features on Weekdays are listed once,
  under "Every weekday". A date opens that day.
- In the week, "Select a day to see everything on it." stands under the title. "Again at ..." lines (15px) come from the airings, also under
  "Every weekday" (`regularAirings`). "Between shows, it's KRML music." closes both views: Georgia, 20px, 18px on phones.
- Pressing an item opens its description, host, sponsor, times and tags (`toggleDetails`). The details come right after the button in
  the code, and the grid puts them under its whole row. Esc or a second press closes them. `/listen/#show-[id]` opens the next day
  the show is on with its details open: today until it ends, otherwise the next date, which can be next week. `activeDay` counts from
  this week's Sunday, so 7 and up is next week.
- A show marked `comingSoon` is listed under both views, unless its `whenConfirmed` name is still `false` in `KRML_CONFIRMED`.
  With none, the block doesn't show.
- The people come from `djs`, grouped by `category`: `dj` (On Air), `host` (Hosts), `team` (Station Team).
  Three in a row from 900px, two from 600px, and the cards of a last row that isn't full stretch. A group of one or two people gets a wide
  card each, with a 300px photo on the left. Phones: a 96px photo beside the name and role. `photoPosition` in `djs` moves a photo inside its frame.
- The mood picker's `MOODS` has 12 moods. Each names a show by id, a line about it and two more to try. Never write a time in it: `nextOnAir`
  says when the show is on next ("Today at 5pm"), from `data.js`.

### `stay/index.html` — Hotel Concierge
Reads the partner slug from `/stay/?partner=post-ranch` (GitHub Pages has no path routing;
404.html forwards old `/stay/post-ranch` links there). Renders:
- Partner-branded hero ("Curated by KRML")
- Filtered Right Now feed
- Nearby events grid
- Partner-specific member perks
- Take KRML With You block
- Membership CTA

### `culture/index.html` — SEO Archive
- Location tabs: All · Monterey · Carmel · Big Sur · Pacific Grove · Marina
- Type filters: Events · Sessions · DJ Picks · Surf · Notes
- Paginated archive grid of passed `rightNowItems`. While there are none, a short message shows and the tabs and filters are hidden
- Reads location from `/culture/?location=carmel` (404.html forwards old `/culture/carmel/archives` links)

### `sw.js` — Service Worker
- Caches shell (index.html, data.js, stay, culture)
- Network-first for HTML, cache-first for static assets
- Offline fallback: "You're offline. Here's what was happening around Monterey Bay the last time you checked."

---

## Right Now Feed Logic

Only /stay/ shows this feed now, and /culture/ keeps what has passed. The homepage no longer has it (decision 0014).

**Urgency tiers:**
- `P1_FLASH` — expires in under 4 hours. Dominates top of feed. Red accent.
- `P2_DAILY` — expires at midnight. Main daily feed. Gold accent.
- `P3_FEATURED` — 7-day stickiness. Muted accent.

**Expired items** leave /stay/ but persist in `/culture/?location=[location]`.

---

## Design System

**Palette:**
```
--color-sand:    #F5F3EF   (primary background)
--color-fog:     #E8ECEB   (surface variant)
--color-charcoal:#1F1F1F   (primary text, dark sections)
--color-ocean:   #2F5D62   (accent — links, CTAs, tags)
--color-gold:    #C9A66B   (secondary accent — player, labels, price)
```

**Typography:**
- Headlines: `Georgia, "Times New Roman", serif` — editorial weight
- Body: `-apple-system, BlinkMacSystemFont, "Segoe UI", Helvetica, Arial, sans-serif`

**Spacing scale:** 4 / 8 / 16 / 24 / 40 / 64 / 96px (`--space-1` through `--space-7`)

**Visual direction:** Modern coastal + editorial + cinematic.
Avoid: generic radio templates, stock imagery, tourist kitsch, cluttered event-board aesthetic.

---

## Analytics (Umami Cloud)

`data.js` loads Umami once per page and counts only on krml.com and www.krml.com (decision 0009).
- Umami counts page views itself: never forward `page_view`.
- `KRML_UMAMI_EVENTS` in `data.js` lists the `krmlTrack` names that are sent and the Umami event each becomes:
  `join_click` · `membership_click` · `rsvp_click` · `newsletter_prompt` · `listen_click` · `shop_click` ·
  `add_to_calendar` · `form_submit`. Names not listed stay in the browser.
- Every button labeled RSVP is `rsvp_click`. `ticket_click` is only for buttons that say tickets (none yet).
- `listen_click` is one press of play (`player_play`), not stopping, retrying or links to /listen/.
- Only the event name is sent. Never send properties, names, emails or message text.
- A new Join, listen, shop or RSVP button needs a `krmlTrack` name from that list.
- The site must work with Umami blocked. Test with a stand-in for `umami.track`, never the live service.

All user interactions call `krmlTrack(eventName, props)`. Events tracked in the page:
- `page_view` · `player_play` · `player_stop` · `player_retry` · `player_error` · `player_info_click`
- `feed_item_click` · `events_filter` · `event_card_click` · `event_ticket_click`
- `session_play` · `session_watch_click` · `session_event_click`
- `merch_shop_click` · `merch_alldrops_click`
- `membership_join_click` · `membership_tier_click` · `drawer_membership_click`
- `venue_show_click` · `venue_website_click` · `venues_show_all` · `venues_show_fewer` · `venue_shows_toggle`
- `not_found_listen_click` · `vibe_listen_click`
- `contact_form_submit` · `community_form_submit` · `session_inquiry_submit` · `partner_contact_submit` · `form_submit_success` · `form_submit_error` · `blog_filter` (never with form contents)
- `newsletter_prompt_shown` · `event_submit_form_open` · `event_add_to_calendar` · `concierge_page_view` · `archive_page_view`

`window.__krml_analytics` holds everything tracked on the current page, for debugging.

---

## Editing Guidelines

1. **All CSS in `<style>` blocks** at the top of each HTML file, organized by section
2. **All JS in `<script>` blocks** at the bottom of each HTML file
3. **Content in `data.js`** — this is the CMS layer, edit content here (events come from the Content-Sheet feed instead). Real content only
4. **Images go in the repository root** alongside HTML files
5. **Maintain the design system** — use CSS variables, do not hardcode colors
6. **Responsive breakpoints:** 640px, 768px, 1024px (mobile-first)
7. **Keep it vanilla** — no npm, no build tools, no external dependencies
8. **Every section must drive one of:** Listen · Watch · Go · Join · Shop · Submit

---

## Before you finish any change

Follow this from now on, on every change.

### Punctuation
- No em dashes anywhere visitors, search engines or share previews can see: pages, titles,
  descriptions, alt text, `data.js`, `manifest.json` and the blog posts. That includes `&mdash;` and
  spaced en dashes ( – ). En dashes in ranges with no spaces (7–10am) are fine.
- Fix each dash by reading the sentence: a comma, a period, parentheses or a small rewrite. Never
  swap in one character for all of them, and never a hyphen or a semicolon.
- Site copy: no semicolons. Colons only for times, labels and real lists.
- Blog posts: change only the dashes, keep every word, leave quotes as they are. In a post title, use a colon.
- Blog dash fixes live in `scripts/wordpress/dash-fixes.json` (pairs of old and new text per post);
  the importer reapplies them and lists any dash in a new post under "Dashes to review".
- Event text from the Content-Sheet is cleaned when it loads (`cleanEventDashes` in `data.js`).
- Don't change the wording of /privacy/, /fcc-applications/ or /accessibility-statement/.
- CI: the "HTML validation" job runs `python3 .github/scripts/check_dashes.py`; run it locally too.

### Accessibility (WCAG 2.1 AA)
- CI runs axe on every page type, listed in `.github/scripts/a11y-check.mjs`. Add new pages there, and anything that
  only shows after a click to `STEPS`.
- Never fade text with `opacity`. Quieter text is `--color-text-muted` on light and `rgba(245,243,239,.7)` or lighter on dark.
- Anything clickable is a link or a button that works with Enter and Space. A filter or tab button sets `aria-pressed`.

### The theme is locked
Don't change the sand, fog, charcoal, ocean and gold colors or add new ones; Georgia headlines or
the body font; photos, hero backgrounds, gradients, watermarks, logo, icons, the player bar, card
style, corner radius or shadows; or section order. No redesign, decoration, animation or framework.
The owner approved these changes to this, now part of the locked theme: the single dark top bar with the player in it
(decision 0013), and the live player as the homepage hero with one Shows & Schedule page (decision 0014).
The owner also approved a third: the schedule on /listen/ has its own colors for the time of day (decision 0015): a light and a dark one
for each part of the day, always with white text, and one for today. They are the `--sky-...` variables on `.schedule-section`. Use them nowhere else, except as plain colors for venues without a photo on /go/.
The "On now" label, the "Now 1:45pm" marker between shows and their lines are the light gold (`--color-gold-light`, `#E2C48A`) with `#0F2830` text, like "Today" in Week.

The homepage hero photo (`img/hero-mcway-falls.jpg`) and its position are set in one labeled place, "HERO PHOTO" in `index.html`. All hero text is
white and gold is only for the play button and the volume knob. The owner chose to show the photo without any shade: don't add one.
Only the "Now and next" card and six small boxes (`.hero-box`: "Listen Live" label, headline, subtitle, "On Air Now" label with its red dot, now playing text, volume) have a see-through background. They
share `--hero-box-color` and `--hero-box-border`, the volume box is darker, and everything inside them must pass AA.
Long song titles end in "..." and the now playing box never changes size.
The text in "Now and next" grows to fill its box, up to 1.5 times (`fitNowNext`): names 16 to 24px, times and hosts 13 to 19.5px. The box is never
bigger than with the smallest text, and a name takes two lines at most.
Photo source and license are recorded in README.md.

### The homepage is the standard
- Every page has the same block between `/* SITE STANDARD START */` and `/* SITE STANDARD END */` at
  the end of its `<style>` (and `scripts/wordpress/page.html.tmpl`): content width 1200px, side
  padding 16px (24px from 768px), the top bar (`.site-nav`, 88px, 72px on phones), page title (`h1.page-title`), section
  title (`h2.section-title-std`), button sizes and the 12px minimum. Change it in every page at once.
- Page-specific spacing and edges go in that page's `/* PAGE LAYOUT START */ … /* PAGE LAYOUT END */` block.
- Title band (the dark or photo band with the h1): 36px above its first line and below its last, 28px on phones, set in the SITE STANDARD
  block. The homepage and /grand-opener/ have their own. A new page's band class goes in that list, in every page.
- Text in the title band, in the same block: the label above the headline is 18px bold capitals (15px on phones) and the line under it is 22px
  (19px on phones), line height 1.5, `rgba(245,243,239,.88)`, 840px wide at most, with lines of even length (`text-wrap: balance`). A page sets only
  the label's color and the spacing. /stay/ keeps solid sand for its line, to stay readable over the photo. A new page's class names go in those two lists, in every page.
- Same content width and left edge for hero, sections and footer (the top bar is as wide as the window); same headline sizes and
  weight; sections 64px apart on phones and 96px from 768px (`--space-6`/`--space-7`). On the homepage, Events and the shop are closer:
  56px each, 40px on phones. Membership and Bay Notes (on every page) have the same 56px and 40px.
- Same button height, padding and shape for each button type; labels stay on one line.
- Cards in a row have equal heights, with titles, text and links aligned.
- On phones every form field has 16px text (SITE STANDARD block), or an iPhone zooms in when it is tapped.
- No text under 12px; text meets WCAG AA contrast using the existing colors.
- The player bar never covers the end of a page. No sideways scroll at any width down to 320px.

### Check before showing anything
After any visible change, screenshot every affected page at 1440, 1280, 768 and 390px, compare with
before, and fix anything misaligned, overlapping, cut off, wrapped badly or inconsistent before
showing it.

---

## Contact / Brand

- **Station:** KRML 94.7
- **Location:** Monterey Bay, California
- **Shop:** Fourthwall — `krml-94-7-shop.fourthwall.com`
- **Copyright:** 2026 KRML
