# Project dashboard

Each app covers one part of the Geneva game. `geneva/index.html` is the master demo. The apps load it live and never change it.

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

## Changing something

1. `node apps/sync.mjs pull <app>` brings `apps/<app>/game.js` up to date with the master demo. Pieces you changed are kept.
2. Edit the pieces in `apps/<app>/game.js`. Leave the `//@ name hash` line above each piece alone: it records what the master demo had, which is how a change is found.
3. Open the app to test. It plays the master demo with your changed pieces on top.
4. Commit only the app's folder. The dashboard then shows a red dot on that app.
5. `node apps/sync.mjs push <app>` writes the changed pieces into the master demo. **Do this only when Michael says so.** It stops if the master demo changed the same piece in the meantime.

`node apps/sync.mjs status` lists what has changed in every app.

After the master demo is edited directly, run `pull` before the next change in an app, so it starts from the current code. New helper functions go right under the piece that uses them.

To open the apps on a computer, run `python3 -m http.server` in the repository folder and go to http://localhost:8000.
