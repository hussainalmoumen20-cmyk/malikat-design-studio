# Home 01 • review draft

Open index.html with its parent asset and font folders in place. The language and theme controls are review tools. Buttons demonstrate interaction states. They have no game navigation or account connection. Player values are fixtures. The other screens await approval.

## Files

- messages.js holds both locale dictionaries including arrow and loading names. Add new dictionaries here, set dir, and supply matching fonts. Use the English logo as fallback for additional languages.
- ART.md lists every PNG export, placement and inset. The UI sheets are the source used by the renderer. The individual transparent controls are checked into exports/. To regenerate them run node build.cjs from this directory with sharp installed and the two project fonts installed locally. The exports directory contains all individual PNGs.
- home.js renders real SVG text, a sample point-based level and separate, reusable frames. The state map is keyed by button id. Set a value to normal, pressed, disabled, loading, focus, hover or selected for a tab. Switch frames include on variants. Set the accessible name from messages, use role switch and aria-checked, and wrap the 76 × 40 switch in a minimum 76 × 48 target. The 52 × 52 round control is fixed. Keep 8 CSS pixels between targets.
- Display scores and times in isolated numeric runs. Use the timer and player-name styles for later screens. Only apply the directional class to directional icons. Keep the board LTR. Navigation and shortcut buttons carry localized names.
- Run node check.cjs and node verify.cjs with sharp and @napi-rs/canvas. The former makes review/{360,390,1366}-{en,ar}-{dark,light}.png for each layout and review/Home-{360,390,1366}.png for the three comparison sheets. These are screenshots of compositions, never game assets.
- The preview checks use both actual translations per button at 360 × 800, 390 × 844 and 1366 × 900. They test target bounds, spacing, label fit and text size. The contrast check samples the vertical middle column of each label background inside the border. It excludes the switch, which has no text. Browser and device testing remains separate.
- For future languages, allow 40% expansion in flexible actions, use two lines when needed, then reduce size. Compact controls share available space. Treat any failed fit assertion as a release blocker for that translation. Never crop a label.
