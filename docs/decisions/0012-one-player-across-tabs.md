# 0012. One KRML across open tabs

- Status: accepted
- Date: 2026-12-23

## Context
Pressing play in one tab only stopped KRML in the others. They didn't show what was playing or control it, and
closing the tab with the sound ended the music even with KRML open in another tab.

## Decision
One tab makes the sound (the lead) and every other tab shows and controls the same player
(`ONE KRML ACROSS OPEN TABS` in `data.js`), with built-in browser features only.
- The lead holds a Web Lock and sends its state, song and volume over a BroadcastChannel. The others wait in line
  for the lock while KRML plays. When the lead is closed, refreshed or crashes, the browser gives the lock to the
  next tab, which goes on playing. No timers or "still there?" messages are needed.
- Pressing play always takes the lock, because a press is what lets a tab make sound.
- If the browser refuses to start without a tap, or doesn't answer within 8 seconds, that tab gives the lock on. When
  no tab may start, they all show "Tap to keep listening". No tab shows KRML as playing then.
- Stopping stops every tab, and they stay stopped.
- `listen_click` counts the press. Taking over and "Tap to keep listening" aren't counted again.
- Without these features, or on an address without https, each tab plays by itself.

## Consequences
- A tab nobody has clicked in usually needs the tap. That is the browser's rule and can't be avoided.
- If a tab hangs instead of closing, the others wait until the browser ends it.
- A phone may pause tabs in the background. Such a tab takes over, or asks for a tap, when someone returns to it.
- Two browsers, or a normal and a private window, are separate and can both play.
