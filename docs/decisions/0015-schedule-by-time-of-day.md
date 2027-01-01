# 0015. The schedule shows the time of day in color

- Status: accepted
- Date: 2026-12-31

## Context
Today on Shows & Schedule was an hour grid. Most airings last five minutes, so the grid was mostly empty space around small
blocks. Week started on Sunday, so late in the week most of it was already over.

## Decision
The site owner approved this design and its new colors as an exception to the locked theme, for the schedule only.
- The colors show the part of the day a show starts in. Each part has a light and a dark one:

  | Part of the day | Light | Dark |
  |---|---|---|
  | Morning (5am to noon) | `#87705F` | `#503F36` |
  | Afternoon (noon to 5pm) | `#2A8277` | `#1A5A52` |
  | Evening (5pm to 10pm) | `#2A5F8A` | `#173A58` |
  | Late night (10pm to 5am) | `#2B3349` | `#1B2130` |

- On one day, the cards step evenly from the light color to the dark one through each part of the day. A card on its own, the
  week's time tiles and the color key use the light one.
- All text on the cards, time tiles and color key is white (`#FFFFFF`).
- The "Now 1:45pm" marker between shows, the pressed side of the Today / Week switch and the today block in Week are `#0F2830`
  with sand text (`#F5F3EF`). "Today" in Week is the site's light gold (`#E2C48A`).
- "On now" and the bar along the top of its card are that same light gold (`--color-gold-light`), with `#0F2830` text. The card
  keeps its own color.
- The colors are the `--sky-...` variables on `.schedule-section` in `listen/index.html`, so no other part of the site can use
  them by accident.
- Today is one card for each airing, in time order: one row for up to five, two rows for more. Between 768 and 1100px there are
  more rows when a card would be narrower than 180px. Rows break where the part of the day changes when that keeps them even.
- A marker shows the current Pacific time in front of the next card, or "On now" on the card that is on.
- Week is the next 7 days, starting today. Features that air every weekday are listed once, under the days.
- Details open under the row of the show that was pressed, or under the card on phones, and push the rest down.
- Each show can have a `line` in `data.js`, KRML's own words shortened from its description. Without one, the card has no line.
- The Today / Week switch is larger than the site's other small buttons (15px text), as in the approved preview.

## Consequences
- The part of the day is never only a color: cards and tiles show the time and say the part of the day to screen readers, and
  from 768px a label stands above the cards.
- When a feature airs during a show (Sunday at 5:45pm), "On now" is on the feature until it ends, then back on the show.
- Browsers without `color-mix()` (iPhones before iOS 16.2) show the light color on every card of a part of the day.
- When a description changes, check that its `line` still fits.
