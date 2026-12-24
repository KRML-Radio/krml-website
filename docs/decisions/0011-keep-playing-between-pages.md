# 0011. KRML keeps playing between pages

- Status: accepted
- Date: 2026-12-22

## Context
Every page is a full page load, so the music stopped at every link. The site has no framework or build
step, and each page has its own inline scripts, so swapping page contents in one document would clash.

## Decision
While KRML plays, the page where play was pressed stays open and owns the audio. The next krml.com pages
load in one full-window frame above it (`KEEP PLAYING BETWEEN PAGES` in `data.js`).
- If nothing is playing, or after the visitor pauses, links are normal page loads.
- Only the owner page writes browser history, one entry per page. Every page gets a new iframe, which adds no
  entry. Letting the frame make its own entries was rejected: browsers mix the two histories in different ways.
- The next page loads behind the one on screen and takes its place once it is ready, so the player doesn't blink.
- The address and title always follow the page shown, so refresh, bookmarks and copied links work.
- The page in the frame has no player of its own. Its bar and Listen Live show and control the owner's.
- Links to other websites open in a new tab while KRML plays, and are never shown in the frame.
- The covered page is hidden from view, the keyboard and screen readers, and its videos are stopped.
- Umami in the frame counts that page. The owner doesn't count address changes, only its own return.
- Several open tabs share one player: see decision 0012.
- If a page isn't ready within 15 seconds, or isn't ours, it loads normally and the music stops.

## Consequences
- A refresh stops the music, and so does leaving krml.com in the same tab.
- Two pages are open at once, which uses more memory. A phone short of memory may reload the tab.
- On phones the browser's address bar may stay visible, because the page in the frame does the scrolling.
- Printing while KRML plays prints the frame's visible part only. Pause and open the page again to print it.
- A page must include `data.js` to open in the frame. Redirect pages are fine.
