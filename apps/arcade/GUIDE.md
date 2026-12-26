# Arcade

Read this page, then open only the file you need. Never open `geneva/index.html` or `borrowed.js` for a change here.

Local versus game for 1 to 4 players on one screen, each with a controller. Press A to join, choose a look, choose the map and the kind of game (`MODES` in `rules.js`):
- **Matches**: the last one standing wins the match and goes up one gun. Five levels.
- **Continuous**: everybody comes back after two seconds. Three kills go one gun up, three deaths in a row without a kill one gun back. Ten levels, the rocket launcher is always among them. Broken obstacles stand again after a while, and new players drop straight in.
- **Rounds**: everybody has the same inaccurate rifle (`STARTER`). The last one standing gets a point, two points win a round, five rounds win the game. After each round all who did not win it choose one of three upgrades (`UPGRADES` in `rules.js`, put together by `fit` in `arsenal.js`: `p.gun` and `p.body`). No knife here.

In the other two the guns are drawn by lot for every game and are the same for everybody (`rollPath`). The last one is always the knife, and going up from it wins the game.

| What | Open |
| --- | --- |
| **Numbers**: health, speeds, jump, sudden death, the three kinds of game, the upgrades, all guns and their damage | `rules.js` |
| Looks of the guns that exist only here, drawing the gun path | `arsenal.js` |
| The six maps: ground, tunnels, floors, forts, where obstacles and players start | `maps.js` |
| Breakable obstacles: pictures, how much they take, breaking | `things.js` |
| Walking, jumping, sliding, aiming, shooting, knife, explosions, damage, coming back, going up and down, drawing a fighter | `fighters.js` |
| Camera that zooms for everybody, the spread tracer | `camera.js` |
| Computer opponents and how they find their way | `bots.js` |
| Buttons of the controllers, keyboard and mouse | `pads.js` |
| Join and look, map choice, health bars, results, podium, pause | `screens.js` |
| Order of the game, rounds, main loop | `game.js` |
| Pictures, sparks, small helpers, stand-ins for the borrowed code | `engine.js` |

**Rules of the look**
- An amber edge means breakable. Dark steel with purple light is a fort and never breaks.
- Every fighter has a thin edge in the color of the player, and so has the tracer.
- Aiming never darkens the picture (Michael's wish). The tracer is as wide as the shot can miss right now: wider while running, jumping and firing, narrow while standing still.

**Depth**, as on the street of the full game: every floor is 18 pixels deep (`DM`; it was 32, and Michael found it too hard to hit anybody). `f.dz` is the lane, 0 at the wall, 18 at the camera, and everything is drawn that much lower. `ZO` is the lane of whoever acts right now: `solid`, `objAt` and `inBody` look at it, and every spark or shot remembers it. A shot stays in its lane and hits within `RULE.line` pixels of it, so from the middle it reaches everybody. Whoever stands close behind an obstacle in the own lane is covered from every lane (`behind`). Obstacles stand at the wall (`w`), near the camera (`k`) or across the whole depth (`f`), and the lanes 7 to 11 stay free.

**Knife against knife**: the blade is held high, in the middle or low, wherever the player aims (`heightOf`), and stops every stab at that height from the front (`blocks`, `parry`). Whoever is blocked is thrown back and open for a moment. A small bar in front of the fighter shows the height.

The gun of a fighter is always `gunOf(f)`, never `GUN[f.lv]`, and heights of a body are multiplied by `f.sz`.

**Maps** are 2048 by 1152 pixels and mirrored: things and floors are given for the left half, `both(...)` or `mkThings` adds the right half. `M.floor` can be jumped up through and dropped down from, `M.slab` cannot, and neither lets a shot through. A storey is 88 pixels, a jump 95. Rooms and tunnels need 88 pixels, because the floor above covers 18 of them. `houses` are buildings whose front opens while somebody is inside. Michael wants the maps uncluttered: few obstacles, room to run. After moving floors, let bots play the map to the end, because they need a way to every place.

**A new gun** needs its numbers in `ARSENAL`, and a drawing and handling in `arsenal.js` unless the Guns app has it. `../guns/empire.js` is loaded as it is.

**Pictures** in `img/` come from the Landscape app. After Landscape has changed its look: `node apps/arcade/bake.mjs`.

**Rules**
- `borrowed.js` holds copies of code of other apps. One more needed? `node apps/sync.mjs borrow arcade <name>`. To renew them: `node apps/sync.mjs pull`.
- After a change: `node apps/check.mjs arcade`.
- One file to play without the internet: `node apps/arcade/single.mjs <file.html>`.
- Load data and pictures with `newest()` only. GitHub Pages lets browsers keep files for ten minutes, and an old `sheets.json` with new maps stops the game from starting.
- Nothing here goes into the demo; the arcade is a game of its own.
