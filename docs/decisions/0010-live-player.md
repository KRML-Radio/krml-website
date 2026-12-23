# 0010. One live player in data.js

- Status: accepted
- Date: 2026-12-22

## Context
Every page had its own pretend player: a play button that only changed its icon, a "LIVE" badge that was
always on, a moving progress line and made-up show and song names.

## Decision
`data.js` holds one player, built on the browser's own audio element, for the AmperWave stream.
- Every play button has `data-krml-play`. The player bar, Listen Live and "Listen Anywhere" all follow the
  same state: stopped, connecting, playing or error.
- Nothing contacts AmperWave until someone presses play. Stopping drops the connection, so pressing play
  again is live.
- The pause icon and LIVE show only while sound is playing.
- While playing, the song name is read from AmperWave's public now-playing feed every 30 seconds and shown
  as plain text. If it is empty, unreadable or more than 20 minutes old, the bar says "KRML 94.7 Live".
- `listen_click` is counted when someone presses play. Stopping, trying again after an error and links to
  /listen/ are not counted.
- AmperWave's embedded player is not used, because it loads advertising trackers.

## Consequences
- Going to another page stops the music, because each page is a full page load. The visitor presses play again.
- iPhones don't let a page change the volume, so the slider is hidden there.
- `sw.js` leaves other addresses alone, so the stream and the song feed are never cached.
- If AmperWave changes either address, update the two constants at the top of the player in `data.js`.
