# Continuity

Read this page, then open only the file you need. Never open `geneva/index.html` or `borrowed.js` for a change here.

| What | Open | KB |
| --- | --- | --- |
| The list of scenes with their names and lengths | `scenes.js` | 1 |
| The ways between them: alleys, crossings, highway exits, ends of streets, the bus | `ways.js` | 2 |
| Going through on foot: doors, alleys, walking off the end of a street (not in the mini game) | `walk.js` | 5 |
| Driving through: crossings, ramps, the parking lot, the highway (not in the mini game) | `drive.js` | 6 |
| The stairs of the old town (not in the mini game) | `stairs.js` | 1 |
| The named places of the developer menu | `places.js` | 1 |
| Jumping to one of those places (not in the mini game) | `teleport.js` | 1 |
| Where each scene stands on the map (`WMAP`), and the map that opens with M in the game | `map.js` | 17 |
| Line colors, `ways()`, which works out every way from the lists above, and `gridCheck()` | `world.js` | 5 |

**Units**: a tile is 16 pixels, 8 pixels are 1 metre. `x` in the lists is in pixels, counted over the whole game. Every scene starts at its `x0` (tiles), see scenes.js.

**The grid** (Michael, 2026-12-28: no end of a scene leads to one in the opposite direction). `WMAP` in map.js gives every scene a row (0 north, 5 south) and columns (0 west, 22.6 east), so both this page and the map in the game come from one list. Whoever leaves at a right end arrives at a left end and the other way round, in the same row. Alleys and crossings run straight north or south. `gridCheck()` tests all of this, and the page does not start when a way breaks it. Between Downtown and Jackson Street the streets run 11, 15, 14, 10 from west to east. `rt:1` at a crossing in `XC` means: you come out at the right end of the street (Fifth Avenue).

**The map on M**: `drawMap` in map.js, open while `aptUI` is `'map'`, so the game stands still as with every other window. `MPL` holds the name, look and color of each scene. `mapArt` draws the big picture once for each window size, and finds room for the names by itself. `drawMap` adds you, your car, your home and the scene under the pointer. Z or the wheel makes it larger, WASD or dragging moves it, M, E or Esc closes it. User Interface calls it from `drawAptUI` and has a Map line in the pause menu, which is how a controller opens it.

**The push**: Continuity, Landscape (alley between Pike Street and Downtown, one house and two signs) and User Interface go in together.

**A new alley**: add a line `j(scene, tile, scene, tile)` in ways.js, at `ALE+1`. The first one is where you go down, the second where you come up. It appears on the map by itself. In the demo the picture of the alley is made by Landscape, also from this list, so check the look there.

**Ends of streets**: `ENDS` in ways.js. `'10+':[14,-1]` means: off the right end of scene 10 into scene 14, at its left end.

**Written out in code, not in a list**: old town to lake, lake to Chillon, the bridge, and the highway at Les Pâquis (`linkTick` in walk.js). `ways()` in world.js repeats these four.

**Cyber Seattle** (Michael, 2026-12-23): the world runs from the lab in the far west to the fishing village in the east. Scene numbers, places and lengths of the old scenes stay as they were, because other apps count in them. New is scene 25, Mount Olympus with the lab, 260 tiles: its right end joins the left end of the redwood forest, on foot only, and its left end is closed. The lab's gate is drawn at tile 100 of the scene (13748) but does not open yet: the plateau lies above the tile grid, so it cannot be a normal house door. The palace doors are out of `useDoor`; `palGo` is no longer called and can go when the palace leaves the demo. Before a push: the demo's world width `MW` must be at least 13912, and the ground, picture and house of scene 25 (Landscape) must go in together with this app.

**Pictures and names of houses** come from Landscape (`apps/pool/landscape.json`).

**Rules**
- Leave the `//@ name hash` lines alone. For a new function, add a line `//@ itsName new` above it.
- `world.js` is only for testing. Nothing in it reaches the demo.
- `borrowed.js` holds copies of code of other apps. One more needed? `node apps/sync.mjs borrow continuity <name>`. To change such code, ask the app that owns it.
- After a change: `node apps/check.mjs continuity`. It tries every item on the page and reports errors.
- Into the demo only when Michael says so: `node apps/sync.mjs push continuity`. Then test it in the demo itself.
- Need something from another part of the game? Look in `apps/pool/`. If it is missing, ask that app's chat to share it.
