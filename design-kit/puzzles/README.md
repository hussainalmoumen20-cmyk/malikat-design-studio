# Puzzle design review • lessons and one-try Daily

Open index.html with the design-kit directory intact. Switch language, theme and page using the preview controls. The design uses live text, the Home font files, ../home/ui/frames.js and the [approved PNG controls](../home/ART.md). There are no new raster controls. The guide uses the gold main frame with sparkle ends. The timer is always active during play.

## Lessons

The four original short names, lesson introductions, task and title template in messages.js match web/text-en.js and web/text.js in queens-game at b8f356577bf0e44a49510ae899b98514ca5889ae. Additional plain-language subtitles identify the techniques. The fixed lesson positions, prefilled cells and accepted answers in boards.js were derived using web/lesson.js and web/engine.js at the same revision. Each lesson asks for one next queen. Show hint highlights the answer.

## Daily

The preview persists one attempt per UTC day in browser storage when available. It uses sample records for rank, solved count, streak, time and champion. Connect to authoritative daily state for production. Each mistake adds 15 seconds and each requested hint adds 30 seconds. A gifted hint is separate from a requested hint. Rank appears only when available. The archive button emits menu-action with id archive.

Daily never shows a gift. Classic starts without a gift unless the host supplies window.classicGift with a nonempty sender string. When used, the gift disappears. The named-gift screenshots explicitly supply sample data. At the checked source revision, web/game.js excludes Daily from giftsAllowed. The optional display is a design request for a future integration. The original game was read only.

## Finished images

All comparison sheets are in review/. Each contains English dark, English light, Arabic dark and Arabic light in that order. Desktop wraps onto two rows. The 360 and 390 px phone sheets include the entire scrollable page. These images serve as references only.

| Use | Phone 360 | Phone 390 | Desktop 1366 |
|---|---|---|---|
| Four lessons | 08-Lessons-360.webp | 08-Lessons-390.webp | 08-Lessons-1366.webp |
| Guided lesson, Pairs | 09-Guided-360.webp | 09-Guided-390.webp | 09-Guided-1366.webp |
| Classic | 10-Classic-360.webp | 10-Classic-390.webp | 10-Classic-1366.webp |
| Classic with received hint | 10-Gift-360.webp | 10-Gift-390.webp | 10-Gift-1366.webp |
| Daily, single attempt | 11-Daily-360.webp | 11-Daily-390.webp | 11-Daily-1366.webp |
| Daily without a gift | 11-NoGift-360.webp | 11-NoGift-390.webp | 11-NoGift-1366.webp |
| Daily score and rank | 11-Solved-360.webp | 11-Solved-390.webp | 11-Solved-1366.webp |

The revised mode menu sheets are ../menus/review/02-Modes-360.webp, 02-Modes-390.webp and 02-Modes-1366.webp.

## Checks

Run node test.cjs for lesson solution and sample interaction checks. Run node render.cjs --test for text fit and button geometry, or node render.cjs to regenerate all sheets. Requires sharp, @napi-rs/canvas and the project fonts installed. The 48 px button and 8 px gap checks exclude adjacent board cells and row or column selectors, which scale with board size. Physical device behavior and online services are not tested.
