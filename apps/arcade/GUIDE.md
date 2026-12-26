# Arcade

Read this page, then open only the file you need. Never open `geneva/index.html` or `borrowed.js` for a change here.

Local versus game for 1 to 4 players on one screen, each with a controller. Press A to join, choose a look, choose the map and the kind of game (`MODES` in `rules.js`):
- **Matches**: the last one standing wins the match and goes up one gun. Five levels.
- **Continuous**: everybody comes back after two seconds. Three kills go one gun up, three deaths in a row without a kill one gun back. Ten levels, the rocket launcher is always among them. Broken obstacles stand again after a while, and new players drop straight in.
- **Rounds**: everybody has the same inaccurate rifle (`STARTER`). The last one standing gets a point, two points win a round, five rounds win the game. After each round all who did not win it choose one of five upgrades (39 `UPGRADES` in `rules.js`, put together by `fit` in `arsenal.js`: `p.gun` and `p.body`). No knife here. A shot that has bounced can hit whoever fired it (`canHit`), and explosions always could, with half the damage.
- **Sneak**: everybody is hidden in a crowd (see below). The last one not found wins the round, five rounds win the game.

In Matches and Continuous the guns are drawn by lot for every game and are the same for everybody (`rollPath`). The last one is always the knife, and going up from it wins the game.

| What | Open |
| --- | --- |
| **Numbers**: health, speeds, jump, sudden death, the three kinds of game, the upgrades, all guns and their damage | `rules.js` |
| Looks of the guns that exist only here, drawing the gun path | `arsenal.js` |
| The six maps: ground, tunnels, floors, forts, where obstacles and players start | `maps.js` |
| What the special upgrades of Rounds do: poison, bounces, homing, second life and so on | `perks.js` |
| Breakable obstacles: pictures, how much they take, breaking | `things.js` |
| Walking, jumping, sliding, aiming, shooting, knife, explosions, damage, coming back, going up and down, drawing a fighter | `fighters.js` |
| Camera that zooms for everybody, the spread tracer | `camera.js` |
| Computer opponents and how they find their way | `bots.js` |
| Buttons of the controllers, keyboard and mouse | `pads.js` |
| Join and look, map choice, health bars, results, podium, pause | `screens.js` |
| Sneak: the street, the crowd, hidden guns, its bots and its screens | `sneak.js` |
| The kinds of Sneak: roadblocks, errands, searchlight and so on | `sneakmodes.js` |
| Order of the game, rounds, main loop | `game.js` |
| Pictures, sparks, small helpers, stand-ins for the borrowed code | `engine.js` |

**Rules of the look**
- An amber edge means breakable. Dark steel with purple light is a fort and never breaks.
- Every fighter has a thin edge in the color of the player, and so has the tracer.
- Aiming never darkens the picture (Michael's wish). The tracer is as wide as the shot can miss right now: wider while running, jumping and firing, narrow while standing still.

**Depth**, as on the street of the full game: every floor is 18 pixels deep (`DM`; it was 32, and Michael found it too hard to hit anybody). `f.dz` is the lane, 0 at the wall, 18 at the camera, and everything is drawn that much lower. `ZO` is the lane of whoever acts right now: `solid`, `objAt` and `inBody` look at it, and every spark or shot remembers it. A shot stays in its lane and hits within `RULE.line` pixels of it (14, because Michael wanted people wider up and down), so only the far edge of the floor is safe. Whoever stands close behind an obstacle in the own lane is covered from every lane (`behind`). Obstacles stand at the wall (`w`), near the camera (`k`) or across the whole depth (`f`), and the lanes 7 to 11 stay free.

**Knife against knife**: the blade is held high, in the middle or low, wherever the player aims (`heightOf`), and stops every stab at that height from the front (`blocks`, `parry`). Whoever is blocked is thrown back and open for a moment. A small bar in front of the fighter shows the height.

The gun of a fighter is always `gunOf(f)`, never `GUN[f.lv]`, and heights of a body are multiplied by `f.sz`.

**Maps** are 2048 by 1152 pixels and mirrored: things and floors are given for the left half, `both(...)` or `mkThings` adds the right half. `M.floor` can be jumped up through and dropped down from, `M.slab` cannot, and neither lets a shot through. A storey is 88 pixels, a jump 95. Rooms and tunnels need 88 pixels, because the floor above covers 18 of them. `houses` are buildings whose front opens while somebody is inside. Michael wants the maps uncluttered: few obstacles, room to run. After moving floors, let bots play the map to the end, because they need a way to every place.

**Sneak** (`sneak.js`) has a world of its own: an endless street (`STREET`, `MAP.flat`), always at the same zoom, that moves to the right by itself. None of the six maps and nothing of `fighters.js` is used there.
- Players and strangers walk through the same `walkOn` and are drawn by the same `drawPerson`. Keep it that way: any difference gives a player away. No edge, name or color in the picture until somebody aims, is found, or the round is over. The only way to find yourself is that your person does what your controller says (Michael's rule), so the controller gives no hint either.
- Players do not wear the look they chose. Everybody on the street, player or stranger, gets a random one every round (`nextFace`), and nothing on the screen shows who looks how (Michael's wish).
- Ducking is LB on the controller in every game of the arcade (Michael's wish), B still does the same. Aiming closely is LT only.
- Ducking out of a run is a slide (`walkOn`), in every kind: fast, low and hard to hit. Some strangers who run slide too.
- One hit is enough. There are few bullets (when all players still in the round have none, each gets one, in every kind), a shot scares the people around it, and whoever drops out of the picture on the left is out. Late in a round the crowd gets smaller, so that every round ends.
- `furnish` places stands, parked cars and other things in five rows with ways between them. They stop shots and never break, so they have no amber edge. The computer opponents judge only by what can be seen (`watch`).
- The kinds of Sneak are in `sneakmodes.js`, one entry of `SNEAKS` each, chosen on the map screen; the last choice there is MIXED. Its first lines say what an entry can have. Numbers are `SKIND` in `rules.js`, where the ideas come from is in `SOURCES.md`.
- The settings screen (Y on the screen where the kind is chosen) has one slider for each line of `TUNE` in `rules.js`. A slider writes into `SNEAK` or `SKIND`, so read those numbers while playing and never copy them at the start. The values are kept in the browser (`arcade_sneak`), `SNEAK0` holds the original ones.
- A kind may change how the crowd behaves (`mind`), never mark a player.
- FINDERS KEEPERS: the guns on the street and how each is fired are `SGUNS` in `rules.js`. Guns appear slowly. Whoever walks over one takes it, strangers too, but strangers never go for one and never fire (Michael's rules), and nobody bends down or does anything else that shows it. Without a gun, or with an empty one, the fire button is a punch (`punchTick`). The screen shows a new gun some seconds late, so that a gun that is gone gives nobody away. All shots go through `gunNow(m)`: the hidden pistol, or what was picked up.
- The parked cars come from the Cars app: `node apps/arcade/bake.mjs cars`.

**A new gun** needs its numbers in `ARSENAL`, and a drawing and handling in `arsenal.js` unless the Guns app has it. `../guns/empire.js` is loaded as it is.

**Pictures** in `img/` come from the Landscape app. After Landscape has changed its look: `node apps/arcade/bake.mjs`.

**Rules**
- `borrowed.js` holds copies of code of other apps. One more needed? `node apps/sync.mjs borrow arcade <name>`. To renew them: `node apps/sync.mjs pull`.
- After a change: `node apps/check.mjs arcade`.
- One file to play without the internet: `node apps/arcade/single.mjs <file.html>`.
- Load data and pictures with `newest()` only. GitHub Pages lets browsers keep files for ten minutes, and an old `sheets.json` with new maps stops the game from starting.
- Nothing here goes into the demo; the arcade is a game of its own.
