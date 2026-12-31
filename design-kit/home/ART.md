# Home • image inventory

- ui/logo-ar.png and ui/logo-en.png are the Arabic and English title logos, respectively.
- ui/dark@2x.png and ui/dark@3x.png contain the dark control frames. ui/light@2x.png and ui/light@3x.png contain the light equivalents. Coordinates in ui/frames.js use CSS units multiplied by density. Sizes are horizontal × vertical insets. Keep the 44 px end caps of Play and Game Modes intact and vertically centered. Only the middle column stretches. Keep round controls and switch handles fixed. A loading spinner is drawn in code.
- Individual transparent files below are committed under exports/. Regenerate by running node build.cjs with sharp installed. Home reads the matching frames directly from the four PNG sheets. Controls outside Home are reserved for later screens.
- Existing artwork comes from ../assets. backgrounds/terrace.webp and backgrounds/courtyard.webp are the dark and light scenes. royals/queen-idle.png is the hero. cast/queen.png is the avatar. core/crown.png marks the title, points and daily progress. core/calendar.png, core/trophy.png and core/settings.png are the shortcuts. core/puzzle.png and core/chest.png illustrate the daily. core/palace.png, core/puzzle.png, core/queen.png and core/friends.png are navigation icons. Simple arrows use ../assets/glyphs/back.svg and next.svg.

| Export | Use | Fixed edge in file px | Fixed CSS px |
|---|---|---:|---:|
| dark-main-normal@2x.png | Play | 88 × 40 | 44 × 20 |
| dark-main-pressed@2x.png | Play | 88 × 40 | 44 × 20 |
| dark-main-disabled@2x.png | Play | 88 × 40 | 44 × 20 |
| dark-main-loading@2x.png | Play | 88 × 40 | 44 × 20 |
| dark-main-hover@2x.png | Play | 88 × 40 | 44 × 20 |
| dark-main-focus@2x.png | Play | 88 × 40 | 44 × 20 |
| dark-secondary-normal@2x.png | Game Modes | 88 × 40 | 44 × 20 |
| dark-secondary-pressed@2x.png | Game Modes | 88 × 40 | 44 × 20 |
| dark-secondary-disabled@2x.png | Game Modes | 88 × 40 | 44 × 20 |
| dark-secondary-loading@2x.png | Game Modes | 88 × 40 | 44 × 20 |
| dark-secondary-hover@2x.png | Game Modes | 88 × 40 | 44 × 20 |
| dark-secondary-focus@2x.png | Game Modes | 88 × 40 | 44 × 20 |
| dark-danger-normal@2x.png | Leave or delete | 40 × 40 | 20 × 20 |
| dark-danger-pressed@2x.png | Leave or delete | 40 × 40 | 20 × 20 |
| dark-danger-disabled@2x.png | Leave or delete | 40 × 40 | 20 × 20 |
| dark-danger-loading@2x.png | Leave or delete | 40 × 40 | 20 × 20 |
| dark-danger-hover@2x.png | Leave or delete | 40 × 40 | 20 × 20 |
| dark-danger-focus@2x.png | Leave or delete | 40 × 40 | 20 × 20 |
| dark-small-normal@2x.png | Calendar, rankings, settings | 40 × 40 | 20 × 20 |
| dark-small-pressed@2x.png | Calendar, rankings, settings | 40 × 40 | 20 × 20 |
| dark-small-disabled@2x.png | Calendar, rankings, settings | 40 × 40 | 20 × 20 |
| dark-small-loading@2x.png | Calendar, rankings, settings | 40 × 40 | 20 × 20 |
| dark-small-hover@2x.png | Calendar, rankings, settings | 40 × 40 | 20 × 20 |
| dark-small-focus@2x.png | Calendar, rankings, settings | 40 × 40 | 20 × 20 |
| dark-round-normal@2x.png | Icon-only controls | 52 × 52 | 26 × 26 |
| dark-round-pressed@2x.png | Icon-only controls | 52 × 52 | 26 × 26 |
| dark-round-disabled@2x.png | Icon-only controls | 52 × 52 | 26 × 26 |
| dark-round-loading@2x.png | Icon-only controls | 52 × 52 | 26 × 26 |
| dark-round-hover@2x.png | Icon-only controls | 52 × 52 | 26 × 26 |
| dark-round-focus@2x.png | Icon-only controls | 52 × 52 | 26 × 26 |
| dark-tab-normal@2x.png | Bottom navigation | 26 × 26 | 13 × 13 |
| dark-tab-pressed@2x.png | Bottom navigation | 26 × 26 | 13 × 13 |
| dark-tab-disabled@2x.png | Bottom navigation | 26 × 26 | 13 × 13 |
| dark-tab-loading@2x.png | Bottom navigation | 26 × 26 | 13 × 13 |
| dark-tab-hover@2x.png | Bottom navigation | 26 × 26 | 13 × 13 |
| dark-tab-focus@2x.png | Bottom navigation | 26 × 26 | 13 × 13 |
| dark-tab-selected@2x.png | Bottom navigation | 26 × 26 | 13 × 13 |
| dark-switch-normal@2x.png | Preferences | 40 × 40 | 20 × 20 |
| dark-switch-pressed@2x.png | Preferences | 40 × 40 | 20 × 20 |
| dark-switch-disabled@2x.png | Preferences | 40 × 40 | 20 × 20 |
| dark-switch-loading@2x.png | Preferences | 40 × 40 | 20 × 20 |
| dark-switch-hover@2x.png | Preferences | 40 × 40 | 20 × 20 |
| dark-switch-focus@2x.png | Preferences | 40 × 40 | 20 × 20 |
| dark-switch-on@2x.png | Preferences | 40 × 40 | 20 × 20 |
| dark-switch-on-pressed@2x.png | Preferences | 40 × 40 | 20 × 20 |
| dark-switch-on-disabled@2x.png | Preferences | 40 × 40 | 20 × 20 |
| dark-switch-on-loading@2x.png | Preferences | 40 × 40 | 20 × 20 |
| dark-switch-on-hover@2x.png | Preferences | 40 × 40 | 20 × 20 |
| dark-switch-on-focus@2x.png | Preferences | 40 × 40 | 20 × 20 |
| dark-panel-normal@2x.png | Points | 40 × 40 | 20 × 20 |
| dark-daily-normal@2x.png | Daily Puzzle | 40 × 40 | 20 × 20 |
| dark-bar-normal@2x.png | Header | 40 × 40 | 20 × 20 |
| dark-main-normal@3x.png | Play | 132 × 60 | 44 × 20 |
| dark-main-pressed@3x.png | Play | 132 × 60 | 44 × 20 |
| dark-main-disabled@3x.png | Play | 132 × 60 | 44 × 20 |
| dark-main-loading@3x.png | Play | 132 × 60 | 44 × 20 |
| dark-main-hover@3x.png | Play | 132 × 60 | 44 × 20 |
| dark-main-focus@3x.png | Play | 132 × 60 | 44 × 20 |
| dark-secondary-normal@3x.png | Game Modes | 132 × 60 | 44 × 20 |
| dark-secondary-pressed@3x.png | Game Modes | 132 × 60 | 44 × 20 |
| dark-secondary-disabled@3x.png | Game Modes | 132 × 60 | 44 × 20 |
| dark-secondary-loading@3x.png | Game Modes | 132 × 60 | 44 × 20 |
| dark-secondary-hover@3x.png | Game Modes | 132 × 60 | 44 × 20 |
| dark-secondary-focus@3x.png | Game Modes | 132 × 60 | 44 × 20 |
| dark-danger-normal@3x.png | Leave or delete | 60 × 60 | 20 × 20 |
| dark-danger-pressed@3x.png | Leave or delete | 60 × 60 | 20 × 20 |
| dark-danger-disabled@3x.png | Leave or delete | 60 × 60 | 20 × 20 |
| dark-danger-loading@3x.png | Leave or delete | 60 × 60 | 20 × 20 |
| dark-danger-hover@3x.png | Leave or delete | 60 × 60 | 20 × 20 |
| dark-danger-focus@3x.png | Leave or delete | 60 × 60 | 20 × 20 |
| dark-small-normal@3x.png | Calendar, rankings, settings | 60 × 60 | 20 × 20 |
| dark-small-pressed@3x.png | Calendar, rankings, settings | 60 × 60 | 20 × 20 |
| dark-small-disabled@3x.png | Calendar, rankings, settings | 60 × 60 | 20 × 20 |
| dark-small-loading@3x.png | Calendar, rankings, settings | 60 × 60 | 20 × 20 |
| dark-small-hover@3x.png | Calendar, rankings, settings | 60 × 60 | 20 × 20 |
| dark-small-focus@3x.png | Calendar, rankings, settings | 60 × 60 | 20 × 20 |
| dark-round-normal@3x.png | Icon-only controls | 78 × 78 | 26 × 26 |
| dark-round-pressed@3x.png | Icon-only controls | 78 × 78 | 26 × 26 |
| dark-round-disabled@3x.png | Icon-only controls | 78 × 78 | 26 × 26 |
| dark-round-loading@3x.png | Icon-only controls | 78 × 78 | 26 × 26 |
| dark-round-hover@3x.png | Icon-only controls | 78 × 78 | 26 × 26 |
| dark-round-focus@3x.png | Icon-only controls | 78 × 78 | 26 × 26 |
| dark-tab-normal@3x.png | Bottom navigation | 39 × 39 | 13 × 13 |
| dark-tab-pressed@3x.png | Bottom navigation | 39 × 39 | 13 × 13 |
| dark-tab-disabled@3x.png | Bottom navigation | 39 × 39 | 13 × 13 |
| dark-tab-loading@3x.png | Bottom navigation | 39 × 39 | 13 × 13 |
| dark-tab-hover@3x.png | Bottom navigation | 39 × 39 | 13 × 13 |
| dark-tab-focus@3x.png | Bottom navigation | 39 × 39 | 13 × 13 |
| dark-tab-selected@3x.png | Bottom navigation | 39 × 39 | 13 × 13 |
| dark-switch-normal@3x.png | Preferences | 60 × 60 | 20 × 20 |
| dark-switch-pressed@3x.png | Preferences | 60 × 60 | 20 × 20 |
| dark-switch-disabled@3x.png | Preferences | 60 × 60 | 20 × 20 |
| dark-switch-loading@3x.png | Preferences | 60 × 60 | 20 × 20 |
| dark-switch-hover@3x.png | Preferences | 60 × 60 | 20 × 20 |
| dark-switch-focus@3x.png | Preferences | 60 × 60 | 20 × 20 |
| dark-switch-on@3x.png | Preferences | 60 × 60 | 20 × 20 |
| dark-switch-on-pressed@3x.png | Preferences | 60 × 60 | 20 × 20 |
| dark-switch-on-disabled@3x.png | Preferences | 60 × 60 | 20 × 20 |
| dark-switch-on-loading@3x.png | Preferences | 60 × 60 | 20 × 20 |
| dark-switch-on-hover@3x.png | Preferences | 60 × 60 | 20 × 20 |
| dark-switch-on-focus@3x.png | Preferences | 60 × 60 | 20 × 20 |
| dark-panel-normal@3x.png | Points | 60 × 60 | 20 × 20 |
| dark-daily-normal@3x.png | Daily Puzzle | 60 × 60 | 20 × 20 |
| dark-bar-normal@3x.png | Header | 60 × 60 | 20 × 20 |
| light-main-normal@2x.png | Play | 88 × 40 | 44 × 20 |
| light-main-pressed@2x.png | Play | 88 × 40 | 44 × 20 |
| light-main-disabled@2x.png | Play | 88 × 40 | 44 × 20 |
| light-main-loading@2x.png | Play | 88 × 40 | 44 × 20 |
| light-main-hover@2x.png | Play | 88 × 40 | 44 × 20 |
| light-main-focus@2x.png | Play | 88 × 40 | 44 × 20 |
| light-secondary-normal@2x.png | Game Modes | 88 × 40 | 44 × 20 |
| light-secondary-pressed@2x.png | Game Modes | 88 × 40 | 44 × 20 |
| light-secondary-disabled@2x.png | Game Modes | 88 × 40 | 44 × 20 |
| light-secondary-loading@2x.png | Game Modes | 88 × 40 | 44 × 20 |
| light-secondary-hover@2x.png | Game Modes | 88 × 40 | 44 × 20 |
| light-secondary-focus@2x.png | Game Modes | 88 × 40 | 44 × 20 |
| light-danger-normal@2x.png | Leave or delete | 40 × 40 | 20 × 20 |
| light-danger-pressed@2x.png | Leave or delete | 40 × 40 | 20 × 20 |
| light-danger-disabled@2x.png | Leave or delete | 40 × 40 | 20 × 20 |
| light-danger-loading@2x.png | Leave or delete | 40 × 40 | 20 × 20 |
| light-danger-hover@2x.png | Leave or delete | 40 × 40 | 20 × 20 |
| light-danger-focus@2x.png | Leave or delete | 40 × 40 | 20 × 20 |
| light-small-normal@2x.png | Calendar, rankings, settings | 40 × 40 | 20 × 20 |
| light-small-pressed@2x.png | Calendar, rankings, settings | 40 × 40 | 20 × 20 |
| light-small-disabled@2x.png | Calendar, rankings, settings | 40 × 40 | 20 × 20 |
| light-small-loading@2x.png | Calendar, rankings, settings | 40 × 40 | 20 × 20 |
| light-small-hover@2x.png | Calendar, rankings, settings | 40 × 40 | 20 × 20 |
| light-small-focus@2x.png | Calendar, rankings, settings | 40 × 40 | 20 × 20 |
| light-round-normal@2x.png | Icon-only controls | 52 × 52 | 26 × 26 |
| light-round-pressed@2x.png | Icon-only controls | 52 × 52 | 26 × 26 |
| light-round-disabled@2x.png | Icon-only controls | 52 × 52 | 26 × 26 |
| light-round-loading@2x.png | Icon-only controls | 52 × 52 | 26 × 26 |
| light-round-hover@2x.png | Icon-only controls | 52 × 52 | 26 × 26 |
| light-round-focus@2x.png | Icon-only controls | 52 × 52 | 26 × 26 |
| light-tab-normal@2x.png | Bottom navigation | 26 × 26 | 13 × 13 |
| light-tab-pressed@2x.png | Bottom navigation | 26 × 26 | 13 × 13 |
| light-tab-disabled@2x.png | Bottom navigation | 26 × 26 | 13 × 13 |
| light-tab-loading@2x.png | Bottom navigation | 26 × 26 | 13 × 13 |
| light-tab-hover@2x.png | Bottom navigation | 26 × 26 | 13 × 13 |
| light-tab-focus@2x.png | Bottom navigation | 26 × 26 | 13 × 13 |
| light-tab-selected@2x.png | Bottom navigation | 26 × 26 | 13 × 13 |
| light-switch-normal@2x.png | Preferences | 40 × 40 | 20 × 20 |
| light-switch-pressed@2x.png | Preferences | 40 × 40 | 20 × 20 |
| light-switch-disabled@2x.png | Preferences | 40 × 40 | 20 × 20 |
| light-switch-loading@2x.png | Preferences | 40 × 40 | 20 × 20 |
| light-switch-hover@2x.png | Preferences | 40 × 40 | 20 × 20 |
| light-switch-focus@2x.png | Preferences | 40 × 40 | 20 × 20 |
| light-switch-on@2x.png | Preferences | 40 × 40 | 20 × 20 |
| light-switch-on-pressed@2x.png | Preferences | 40 × 40 | 20 × 20 |
| light-switch-on-disabled@2x.png | Preferences | 40 × 40 | 20 × 20 |
| light-switch-on-loading@2x.png | Preferences | 40 × 40 | 20 × 20 |
| light-switch-on-hover@2x.png | Preferences | 40 × 40 | 20 × 20 |
| light-switch-on-focus@2x.png | Preferences | 40 × 40 | 20 × 20 |
| light-panel-normal@2x.png | Points | 40 × 40 | 20 × 20 |
| light-daily-normal@2x.png | Daily Puzzle | 40 × 40 | 20 × 20 |
| light-bar-normal@2x.png | Header | 40 × 40 | 20 × 20 |
| light-main-normal@3x.png | Play | 132 × 60 | 44 × 20 |
| light-main-pressed@3x.png | Play | 132 × 60 | 44 × 20 |
| light-main-disabled@3x.png | Play | 132 × 60 | 44 × 20 |
| light-main-loading@3x.png | Play | 132 × 60 | 44 × 20 |
| light-main-hover@3x.png | Play | 132 × 60 | 44 × 20 |
| light-main-focus@3x.png | Play | 132 × 60 | 44 × 20 |
| light-secondary-normal@3x.png | Game Modes | 132 × 60 | 44 × 20 |
| light-secondary-pressed@3x.png | Game Modes | 132 × 60 | 44 × 20 |
| light-secondary-disabled@3x.png | Game Modes | 132 × 60 | 44 × 20 |
| light-secondary-loading@3x.png | Game Modes | 132 × 60 | 44 × 20 |
| light-secondary-hover@3x.png | Game Modes | 132 × 60 | 44 × 20 |
| light-secondary-focus@3x.png | Game Modes | 132 × 60 | 44 × 20 |
| light-danger-normal@3x.png | Leave or delete | 60 × 60 | 20 × 20 |
| light-danger-pressed@3x.png | Leave or delete | 60 × 60 | 20 × 20 |
| light-danger-disabled@3x.png | Leave or delete | 60 × 60 | 20 × 20 |
| light-danger-loading@3x.png | Leave or delete | 60 × 60 | 20 × 20 |
| light-danger-hover@3x.png | Leave or delete | 60 × 60 | 20 × 20 |
| light-danger-focus@3x.png | Leave or delete | 60 × 60 | 20 × 20 |
| light-small-normal@3x.png | Calendar, rankings, settings | 60 × 60 | 20 × 20 |
| light-small-pressed@3x.png | Calendar, rankings, settings | 60 × 60 | 20 × 20 |
| light-small-disabled@3x.png | Calendar, rankings, settings | 60 × 60 | 20 × 20 |
| light-small-loading@3x.png | Calendar, rankings, settings | 60 × 60 | 20 × 20 |
| light-small-hover@3x.png | Calendar, rankings, settings | 60 × 60 | 20 × 20 |
| light-small-focus@3x.png | Calendar, rankings, settings | 60 × 60 | 20 × 20 |
| light-round-normal@3x.png | Icon-only controls | 78 × 78 | 26 × 26 |
| light-round-pressed@3x.png | Icon-only controls | 78 × 78 | 26 × 26 |
| light-round-disabled@3x.png | Icon-only controls | 78 × 78 | 26 × 26 |
| light-round-loading@3x.png | Icon-only controls | 78 × 78 | 26 × 26 |
| light-round-hover@3x.png | Icon-only controls | 78 × 78 | 26 × 26 |
| light-round-focus@3x.png | Icon-only controls | 78 × 78 | 26 × 26 |
| light-tab-normal@3x.png | Bottom navigation | 39 × 39 | 13 × 13 |
| light-tab-pressed@3x.png | Bottom navigation | 39 × 39 | 13 × 13 |
| light-tab-disabled@3x.png | Bottom navigation | 39 × 39 | 13 × 13 |
| light-tab-loading@3x.png | Bottom navigation | 39 × 39 | 13 × 13 |
| light-tab-hover@3x.png | Bottom navigation | 39 × 39 | 13 × 13 |
| light-tab-focus@3x.png | Bottom navigation | 39 × 39 | 13 × 13 |
| light-tab-selected@3x.png | Bottom navigation | 39 × 39 | 13 × 13 |
| light-switch-normal@3x.png | Preferences | 60 × 60 | 20 × 20 |
| light-switch-pressed@3x.png | Preferences | 60 × 60 | 20 × 20 |
| light-switch-disabled@3x.png | Preferences | 60 × 60 | 20 × 20 |
| light-switch-loading@3x.png | Preferences | 60 × 60 | 20 × 20 |
| light-switch-hover@3x.png | Preferences | 60 × 60 | 20 × 20 |
| light-switch-focus@3x.png | Preferences | 60 × 60 | 20 × 20 |
| light-switch-on@3x.png | Preferences | 60 × 60 | 20 × 20 |
| light-switch-on-pressed@3x.png | Preferences | 60 × 60 | 20 × 20 |
| light-switch-on-disabled@3x.png | Preferences | 60 × 60 | 20 × 20 |
| light-switch-on-loading@3x.png | Preferences | 60 × 60 | 20 × 20 |
| light-switch-on-hover@3x.png | Preferences | 60 × 60 | 20 × 20 |
| light-switch-on-focus@3x.png | Preferences | 60 × 60 | 20 × 20 |
| light-panel-normal@3x.png | Points | 60 × 60 | 20 × 20 |
| light-daily-normal@3x.png | Daily Puzzle | 60 × 60 | 20 × 20 |
| light-bar-normal@3x.png | Header | 60 × 60 | 20 × 20 |