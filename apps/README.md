# Project dashboard

Each app covers one part of the Geneva game. `geneva/index.html` is the master demo.

There are two kinds of apps for now:

- **Mini games** (those with an `app.json`, so far Cars and User Interface) run on their own small files and never load the demo. Start with the app's `GUIDE.md`. The shared base is described in `base/GUIDE.md`.
- **The others** still load the demo and add test tools to it. They become mini games one by one.

| App | Folder | Covers |
| --- | --- | --- |
| Movement | `movement/` | walking, jumping, sliding, jetpack, limping |
| Planes | `planes/` | flight, parts, drawing of the planes |
| Cars | `cars/` | driving, traffic, parts, drawing of the cars |
| Guns | `guns/` | weapons, aiming, shots, damage zones |
| Lighting | `lighting/` | lamps, headlights, light canvas, storm |
| Landscape | `landscape/` | scenes and background layers |
| Continuity | `continuity/` | how the scenes connect |
| Animation | `animation/` | poses and moves |
| Story | `story/` | nothing written yet |
| Characters | `characters/` | who is in the game and where |
| User Interface | `ui/` | HUD, menus, shops |

## Shared data

`apps/pool/<app>.json` is what an app lets the others use. It is short on purpose, at most 6 KB, with pictures in files beside it. Only `node apps/check.mjs` writes the file of a mini game, from that app's own settings. `pool/characters.json` was taken out of the demo by hand, until Characters is a mini game. An app lists what it uses in its `app.json`, and the check reports anything that is no longer shared.

An app that draws with code of another app keeps copies of it in a file listed under `borrowed` in its `app.json`. Nobody reads or edits that file: `pull` renews it and `push` leaves it out. If the app misses something after a change, `node apps/sync.mjs borrow <app> <piece>` copies that piece from the demo.

## Changing something

1. `node apps/sync.mjs pull <app>` brings the app's files up to date with the master demo. Pieces you changed are kept.
2. Edit the pieces in the app's files (`game.js` in the apps that are not mini games yet). Leave the `//@ name hash` line above each piece alone: it records what the master demo had, which is how a change is found.
3. Test it: `node apps/check.mjs <app>` for a mini game, or open the app.
4. Commit only the app's folder. The dashboard then shows a red dot on that app.
5. `node apps/sync.mjs push <app>` writes the changed pieces into the master demo. **Do this only when Michael says so.** It stops if the master demo changed the same piece in the meantime.

`node apps/sync.mjs status` lists what has changed in every app.

After the master demo is edited directly, run `pull` before the next change in an app, so it starts from the current code. In a mini game, a new function gets a line `//@ itsName new` above it. In a `game.js` it goes right under the piece that uses it.

To open the apps on a computer, run `python3 -m http.server` in the repository folder and go to http://localhost:8000.
