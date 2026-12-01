# Callsheet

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

## Android app

**Download:** [latest APK on the Releases page](https://github.com/zephaniah04/callsheet/releases/latest). Open it on your phone and tap Install. To update, install the new APK over the old one; your data stays.

- Wrapped with Capacitor 7. App id `app.callsheet.tracker`. `www/index.html` is the full-screen app build.
- First open: pick Clean or Quest, then type your name and your role. The first-open date is saved and Profile counts days on Callsheet, shoots done, edits delivered and shoots coming up from it.
- Data is saved on the phone on every change (WebView storage plus a copy in Android preferences), and kept when a new APK is installed over the old one. There is no cloud sync yet.
- On launch the app asks GitHub for the latest release. If its tag is newer than the app's version, it shows an **Update** prompt that opens the release page.

### Releasing a new version

1. Bump `"version"` in `package.json` (for example `1.0.1`).
2. Merge to `main` (or push a matching tag `v1.0.1`).
3. The **Android APK** workflow sees there is no release v1.0.1 yet, builds `Callsheet-v1.0.1.apk`, signs it and publishes the release. Installed apps see the update next time they open. Pushes to `main` that keep the same version build nothing new.

Every release is signed with the same key, so updates install over the old app. The key is not in the repo: the workflow reads it from the `CALLSHEET_KEYSTORE_B64` and `CALLSHEET_KEYSTORE_PASSWORD` repository secrets. Never replace it with a different key, or phones will refuse the update and the app would have to be reinstalled (losing its data).
