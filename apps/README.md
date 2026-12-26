# Project dashboard

Each app covers one part of the Seattle game. `geneva/index.html` is the master demo (the folder keeps the old name so that links still work).

Every app is a small game of its own and never loads the demo. Start with the app's `GUIDE.md`: it says which small file holds what. The shared base is described in `base/GUIDE.md`. Story has nothing written yet.

| App | Folder | Covers |
| --- | --- | --- |
| Movement | `movement/` | walking, jumping, sliding, jetpack, limping |
| Planes | `planes/` | flight, parts, drawing of the planes |
| Cars | `cars/` | driving, traffic, parts, drawing of the cars |
| Guns | `guns/` | weapons, aiming, shots, damage zones |
| Armor | `armor/` | armor sets, gallery of sets not in the game yet |
| Consumables | `consumables/` | food, drinks, medicine, gas can, repair kit, ammo, cooking |
| Lighting | `lighting/` | lamps, headlights, light canvas, storm |
| Landscape | `landscape/` | houses, streets, nature, background layers |
| Continuity | `continuity/` | how the scenes connect |
| Animation | `animation/` | poses and moves |
| Story | `story/` | nothing written yet |
| Characters | `characters/` | who is in the game and where |
| User Interface | `ui/` | HUD, menus, shops |
| Balance | `balance/` | all numbers of the game in one list, sent to the game from there |
| Upgrades | `upgrades/` | upgrades to choose from, 1 of 5, as in the Rounds mode of the arcade |
| Arcade | `arcade/` | versus game for 1 to 4 players on one screen, never goes into the demo |
| Sounds | `sounds/` | list of all sounds, drop files onto them, never plays in the game by itself |

## Shared data

`apps/pool/<app>.json` is what an app lets the others use. It is short on purpose, at most 6 KB, with pictures in files beside it. Only `node apps/check.mjs` writes it, from that app's own settings. An app lists what it uses in its `app.json`, and the check reports anything that is no longer shared.

An app that draws with code of another app keeps copies of it in a file listed under `borrowed` in its `app.json`. Nobody reads or edits that file: `pull` renews it and `push` leaves it out. If the app misses something after a change, `node apps/sync.mjs borrow <app> <piece>` copies that piece from the demo.

A very long function of the demo can be shared out between apps. `parts` in an `app.json` names a stretch of it by the text right before and after it. The app holds that stretch between `//@ update:fire <hash>` and `//@/`, and Movement's `update.js` has the mark `/*@ update:fire */` in its place. A stretch can also be part of a long table (`WEAP:food`), and can hold a stretch of another app (`update:use` inside `update:fire`). Leave the marks alone, `push` puts everything back together.

## Changing something

1. `node apps/sync.mjs pull <app>` brings the app's files up to date with the master demo. Pieces you changed are kept.
2. Edit the pieces in the app's files. Leave the `//@ name hash` line above each piece alone: it records what the master demo had, which is how a change is found. A comment above a new piece goes in front of its `//@` line, after a line `//@/`: inside the piece the demo would seem to have a different text.
3. Test it: `node apps/check.mjs <app>`, or open the app.
4. Commit only the app's folder. The dashboard then shows a red dot on that app.
5. `node apps/sync.mjs push <app>` writes the changed pieces into the master demo. **Do this only when Michael says so.** It stops if the master demo changed the same piece in the meantime.

`node apps/sync.mjs status` lists what has changed in every app.

After the master demo is edited directly, run `pull` before the next change in an app, so it starts from the current code. A new function gets a line `//@ itsName new` above it.

To open the apps on a computer, run `python3 -m http.server` in the repository folder and go to http://localhost:8000.
