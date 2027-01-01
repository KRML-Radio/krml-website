# 0016. Event pictures come from the sheet, with a nightly copy

- Status: accepted
- Date: 2026-12-31

## Context
Staff add a picture to an event by pasting a link in the Content-Sheet. Many of those pictures are on Google Drive, whose
share links open a page, not a picture. Pictures on other websites can disappear or be very large.

## Decision
- A picture shows only when "Image rights OK" is ticked. "Image link" takes a direct https link or a Google Drive share link.
  The Drive file must be shared with "Anyone with the link".
- The nightly job (`.github/scripts/event_pictures.py`) saves a WebP copy of each upcoming event's picture on the
  `events-backup` branch: at most 1200px wide, aiming for under 200 KB, upright, with location and all other hidden data removed.
  `content/event-images.json` there matches each link to its copy.
- Pages show the copy, otherwise the original link, otherwise the card as it is without a picture (`getEventPictureHTML` in `data.js`).
- A picture fills its frame and favors its upper part, so heads stay in view. If that would cut off more than about a fifth of it, the whole
  picture is shown on the site's plain fog color. One rule in `data.js` for every card.
- In the Events banner photos always fill the frame. Only a picture that would lose more than 40%, such as a tall poster, is shown whole, on
  the dark color of the text panel. From 900 to 1100px wide the picture goes above the text when a long text would crop it too much.
- Logos are never cut in the Events banner. The nightly job looks at a thin strip along each side of every copy. When most of it is see-through or one
  color, the list gets that color under `borders`. The banner then shows the whole picture and fills the rest of its frame with the same color. Behind a
  see-through logo that is white, or charcoal when the logo is light. Until the copy exists, the rule above applies. The cards don't use this.
- Links are treated as untrusted: https and public addresses only, on every redirect, with limits on time, file size and pixels,
  and only real JPG, PNG or WebP files.
- The events are saved first. A picture that can't be copied is listed in the run summary, and never fails the run or opens an issue.
- The copies use Pillow, in the nightly job only and with its version pinned. The site still has no dependencies.

## Consequences
- A new picture shows at once from its original link, and from the copy after the next night.
- A copy is not refreshed when the picture behind the same link changes. Paste a new link instead.
- Copies are deleted when the event is over or its box is unticked. Like every file in a public repo, they stay in the
  history of the `events-backup` branch. The station accepts that. Old versions are erased only if a picture's owner asks.
- The rules for Drive links are in both `data.js` and the script. Change both.
