# Malikat • Moon Gardens

## Task for Claude

Work inside malikat-design-studio for all design updates. Preserve the approved Home design. Start with the current review in the repository README and the community, menus and puzzles subfolders. Leave queens-game untouched. Keep the current frontend structure, controls, routes and all gameplay options wherever possible. Change presentation where it improves readability, touch feedback and consistency. Preserve the engine, rules, saved progress, accounts, localization, accessibility settings, network protocol and database. Do not publish or change production services.

First inspect the actual project and list the screens it implements. Match each one to screens.json. Use the existing game as the authority for behavior. If you only have this kit, request the project files before claiming an integration. The reference mockups are visual direction. Their sample names, scores, puzzle states, ranks, currencies and timings are illustrative. Skip unsupported systems and record any gaps. Never use a complete mockup as a playable page.

Use the revised menus and puzzles folders for the latest controls. Daily allows one attempt. Exclude the retired training mode and stop-time controls from the interface.

## Quick tour

- Open index.html in a browser after extracting the folder. The searchable catalog works offline. The hero and reward controls are visual demos.
- reference/Existing-Frontend.html is an earlier offline prototype for comparison. It has local sample state and no functioning online service. Do not use it to overwrite the app.
- reference/*.webp contains compact previews of the remaining concepts. Use screens.json for the suggested scene, main illustration and layout of each preview. Resolve scene and feature by exact id in manifest.json.
- assets/ holds standalone art. PNG illustrations have transparent backgrounds. The 12 WebP environments are portrait backgrounds. The SVG controls, overlays, marks, lettering and effects are editable vectors. Illustrations are newly rendered variations on the reference art. They are flattened, with no editable character rigs or PSD layers.
- styles/tokens.json defines the theme and board colors. styles/malikat.css is a scoped starter stylesheet. Keep assets, atlas, styles and fonts as siblings if you copy it. catalog.js contains the local gallery data and is unnecessary in the game.
- Fonts include Open Sans ExtraBold and Noto Sans Arabic Bold with their licenses. Keep the notices with distributed fonts. Use system fonts for long text.

## Integration order

1. Compare the original navigation and event handlers with the intended working copy. Preserve element IDs, accessible names and focus behavior. Start with shared controls, typography, safe areas and dialog shells.
2. For screens 01–06, layer a centered cover background, optional shade, hero, live controls and bottom navigation. Keep the queen or cat clear of labels. Use the gold action for the primary choice, violet for alternatives and ruby for destructive actions. Use real text for localized titles. The English wordmark is optional.
3. For 07–11 and 22–24, build the puzzle and feedback states from live data. Keep logic, timers, undo behavior and hints intact. See board-demo.html for the graphic layers.
4. For 13–21, adapt account, kingdom and social views to real player state. Map existing unlocked items by ID. Do not award items based on the sample illustrations.
5. For 25–42, preserve lobby codes, reconnect behavior, player ordering, private roles, voting permissions and server outcomes. Only render a private role for its intended player. Follow the existing game flow if a concept differs.

## Sizes and layers

- All paths are relative to this folder. Prefer individual files on the web. For canvas, atlas/illustrations.json indexes the alternative PNG sheet in source pixels, with origin at the upper left. Use the full individual portraits and hero files for large displays. Keep aspect ratios intact.
- Button names follow shape-color-state. States are normal, pressed, focus and disabled. Render the label once as live text. Use real buttons. Target at least 44 CSS pixels for menu actions. Use visible focus and an accessible label for icon-only controls. The CSS .mk-action class supplies the gold states.
- styles/slices.json has top, right, bottom and left insets in original SVG units. Keep corners fixed when resizing. See .mk-card for a CSS border-image example. Keep round controls square in appearance. For SVG files with shared gradient IDs use img or CSS URLs, or prefix internal IDs when inlining.
- Board region index i uses tile and pattern number i+1. Tiles fill each square. Add optional patterns, boundaries, hint or error overlay, then the mark. Edge masks use top 1, right 2, bottom 4, left 8. Sum sides where the neighbor differs or is outside. Zero needs no file. Keep contrast mode patterned. Maintain LTR board coordinates, clock, codes and scores even when Arabic menus use RTL. Preserve all supported languages.
- atlas/spark.png, pulse.png and confetti.png each contain 12 horizontal frames of 160 × 160. Play once over 600 ms. Respect calm mode and prefers-reduced-motion. Individual frames are in assets/effects.
- Keep compact screen references, galleries and the comparison prototype out of production bundles. Lazy-load only assets used by each view.

## Acceptance checks

Test 320, 390 and 430 pixel widths, desktop, Arabic RTL, English, long translated labels and reduced motion. Check keyboard focus and disabled controls. Verify saved progress after reload, all board sizes, patterns, errors and restart. Test online flows with authorized test accounts when available. Report files changed, checks run and any untested features.
