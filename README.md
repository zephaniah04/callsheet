# Callsheet (preview build)

One Android-style app with two looks over the same data:

- **Clean**: calm and minimal. Home, Calendar, Edits, Money, Team.
- **Quest**: the same season as a game. Base, a scrolling season map, Missions (edit bosses), Loot (payments), Guild.

The app asks for a mode on first open. Profile → Settings → Appearance (gear icon) switches it. Data and mode are saved in the browser (`localStorage`) for now; cloud sync comes with logins.

## Build

```
python3 build.py      # writes dist/callsheet.html
```

No dependencies. Open `dist/callsheet.html` in a browser.

## Source layout

```
src/
  shell/
    head.html     meta tags and font links
    frame.css     page frame, phone, shared tokens and toast
    modes.css     welcome picker and Appearance settings for both modes
    body.html     phone markup: both apps, picker, notes panel
    helpers.js    dates, money formatting, icons, demo data (seed), quick-add parser
    store.js      shared store: save/load, payments sync, mode switching, boot
  quest/
    quest.css     Quest look (Luckiest Guy + Fredoka, sky-to-violet world)
    quest.js      Quest screens, season map, profile, team and clients
  clean/
    clean.css     Clean look (Inter, near-white, hairline cards, light and dark)
    clean.js      Clean screens, sheets and actions
```

Order matters: CSS is frame → quest → clean → modes; JS is helpers → quest → clean → store (store boots the app last). All JS runs inside one closure opened in `helpers.js` and closed in `store.js`.

## Data model (shared store `S`)

`team`, `clients`, `profile`, `shoots`, `edits`, `payments`, `dailies`, `badges`, `xp`, `streak`. Dates are saved as `{__d: ms}` and revived on load.
