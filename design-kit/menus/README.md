# Menu review • 02 + 04, 05 and 07

Open index.html inside design-kit/menus. The controls above the preview change language, theme and page. Classic and the Play tab open Difficulty. How to Play opens the guide. Back and Got it return to the menu. The five difficulty choices and sudden death toggle are interactive. The menu back button links to the unchanged Home draft.

This is a design preview. Unbuilt destinations and starting a game emit menu-action with the selected id and state. Times and solve counts are sample records. Supply solved as a five-element array of counts in order from beginner through expert. Pass the player's best times as an array of seconds from 5×5 to 9×9, using null for an unplayed size. Labels come from messages.js. Timers and diagrams keep their reading order in Arabic.

## New image files

| Image | Use |
|---|---|
| live.svg | Live stream mode icon on 02 |
| touch.svg | Touch gesture marker on 07 |
| review/02-Modes-360.webp | Combined Game Modes menu at 360 × 970 |
| review/02-Modes-390.webp | Combined Game Modes menu at 390 × 970 |
| review/02-Modes-1366.webp | Combined Game Modes menu at 1366 × 900 |
| review/05-Difficulty-360.webp | Difficulty at 360 × 800 |
| review/05-Difficulty-390.webp | Difficulty at 390 × 844 |
| review/05-Difficulty-1366.webp | Difficulty at 1366 × 900 |
| review/07-How-to-Play-360.webp | Instructions at 360 × 1120 |
| review/07-How-to-Play-390.webp | Instructions at 390 × 1120 |
| review/07-How-to-Play-1366.webp | Instructions at 1366 × 900 |

Review sheets show English dark, English light, Arabic dark and Arabic light in reading order from the left. Desktop uses two rows. Review sheets are only for comparison. The UI draws live text and diagrams and never uses screenshots as controls.

## Shared files

The existing Home 2× and 3× PNG sheets and frame insets supply all controls. See [Home image inventory](../home/ART.md) and [individual PNG files](../home/exports/). Phone screenshots show full scrolling content. Game Modes is 970 px tall and How to play is 1120 px tall. Classic uses main and Daily puzzle uses secondary. The title uses daily, Back uses round, the grid uses small and daily, navigation and difficulty use tab, instructions use panel and daily, sudden death uses switch and panel, and Play and Got it use main. Additional illustrations use the existing core, tools, cast, royals, board and backgrounds assets. No changes to Home are required.

## Checks

Run node render.cjs --test for label fit, spacing and target sizes or node render.cjs for all comparison sheets. Requires sharp, @napi-rs/canvas and the supplied Open Sans ExtraBold and Noto Sans Arabic Bold installed locally. PAGE=help, PAGE=modes and PAGE=difficulty limit rendering to one screen. These are render checks. Live browser interaction and device testing are separate.

## Approved corrections

Daily puzzle uses daily-dark@2x.png, daily-dark@3x.png, daily-light@2x.png and daily-light@3x.png. These wordless 128 × 56 CSS pixel controls retain the purple face with the Classic sparkle ends. Preserve 44 CSS pixels on each horizontal end (88 px at 2× or 132 px at 3×) and 20 CSS pixels top and bottom for nine-slicing. The preview stretches the central column to width at a fixed display height. The original Home assets remain unchanged.

The press-and-hold illustration reuses touch.svg above a drawn cell with a contact ring. Refreshed review images are the 02 and 07 rows of the inventory above.
