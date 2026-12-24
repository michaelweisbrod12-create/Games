# Landscape

Read this page, then open only the file you need. Never open `geneva/index.html` or `borrowed.js` for a change here.

| What | Open | KB |
| --- | --- | --- |
| The map as a grid of tiles: air, street, earth, water, ladders, the steps of the old town, the lake bed, the gorge | `terrain.js` | 4 |
| Which house stands where in the old town, and its shops. How a house is put together (mkB) | `oldtown.js` | 6 |
| The five long canvases the city is painted on, and how to switch between them (wTo, mTo) | `canvases.js` | 1 |
| The ground of the old town: rock, bricks, street, trees, what is under it | `tiles.js` | 8 |
| House fronts, shop windows, signs, graffiti | `houses.js` | 15 |
| Fronts and rooms of car dealer, workshop, office, gas station, tow yard, body shop, hospital, insurance, garage | `shops.js` | 25 |
| Rooms you can enter: club, casino, restaurant, station, villa | `rooms.js` | 7 |
| Which house stands where in all newer streets and in the mountain towns, scene by scene | `newtown.js` | 10 |
| The Space Needle and its plaza (was the palace) | `castle.js` | 10 |
| The harbour with its ship and cranes, the hangar hideout, the wooden towers, the inside of the old town houses | `harbour.js` | 19 |
| Where crates, carts, benches and trash cans stand | `obstacles.js` | 3 |
| Loaded late: dark gaps between houses, and taking away what stands in front of a drive | `gaps.js` | 1 |
| Special houses: slum, club, casino, restaurant, hotel, station, villa, chalet, church, lamps, benches | `districts.js` | 20 |
| The airport | `airport.js` | 28 |
| Alleys between the streets | `alleys.js` | 16 |
| Empty lots, tents, the art park, gardens, pools, fountains | `parks.js` | 6 |
| Building the streets, the road, the pavement, stairs, crossings | `streets.js` | 26 |
| Background of the city: Rainier, the Cascades and the Olympics, far shore, four rows of city, lake forest | `far.js` | 26 |
| The lake: surface, light, weeds, fish, ships | `water.js` | 18 |
| Clouds, the high sky, the country seen from above | `sky.js` | 11 |
| Crates, stalls, benches, trash cans, the turning circle, the parking lot | `things.js` | 18 |
| The mountains behind the highway towns | `alps.js` | 6 |
| The highway and its signs | `highway.js` | 16 |
| The mountain road: heights, waterfalls, walls, signs | `hills.js` | 9 |
| The redwood forest: trees, bushes, ferns, creeks, light shafts | `forest.js` | 25 |
| The hunting camp | `camp.js` | 7 |
| The places of the opening scene: sky above the clouds, battle sky, and aboard the Empire airship: gun deck, captain's room, hold and cell, top deck | `opening.js` | 40 |
| The battle in the sky of the opening scene: far fleet, dogfights, flak, tracers, light in the clouds | `battlesky.js` | 17 |
| An older pine tree. The demo has two functions with this name and uses the newer one (in tiles.js) | `unused.js` | 1 |
| The order in which everything is drawn | `draw.js` | 10 |
| The camera, the layer picker, the picture list, what Landscape shares; empty stand-ins for people, cars and planes | `world.js` | 8 |

**The map is cyber Seattle.** Three files hold what is new:

- `seattle.js`: the fronts. `lookOf(b)` says which look a house gets: `grim` (run down: brick, rust, fire escapes, water tanks), `new` (nice areas: glass, light strips, green roofs) or `lodge` (mountain towns). `facadeX` draws the new ones, `facadeG` the grim ones.
- `village.js`: the fishing village on Alki (clay huts, thatch, nets, wires; the shop is The Net Loft at tile 976) and the icebreaker in the port (`iceShip`).
- `lab.js`: scene 25, the Empire's lab on Mount Olympus behind the redwood forest. `mkLab` paints the complex once, `labCols` the ground, `labFar` the background, `labLights` the light. The height of the ground is the list `PL` in hills.js (tiles from the right end, height in pixels). The gate is at tile 13748. All light is white or purple, as with everything of the Empire.

Going into the full game: scene 25 needs `MW` of at least 13912 there, and the scene list of the Continuity app. Push both together.

**How a scene is made**: the houses, streets and ground are painted once, at the start, onto five long canvases (`wc` old town, bay and fishing village; `wc2` scenes 3 to 9; `wc3` 10 to 13; `wc4` 14 to 16; `wc5` 17 to 21). The rest is drawn fresh every frame: sky, background layers, water, highway, mountain road, forest. The order is in `drawWorld` (draw.js).

**Where things are**: x is counted in tiles of 16 pixels from the left end of the map. `SEC` holds where each scene begins and ends (Continuity). `GY` = 30 is the row of the street.

**Background layers**: far.js builds each layer once (`CITY`, `CITY2` and so on). How fast a layer moves and how high it stands are the first numbers in the `lay(...)` lines of `drawWorld`: speed, height, distance from the ground. A new layer: build it in far.js, draw it in `drawWorld`, add its name to `layersOf` in world.js.

**A house**: oldtown.js (old town) and newtown.js (everything else, scene by scene) say where each house stands and what it is; `mkB` puts it together. How it looks: `facade` in houses.js for ordinary ones, districts.js and shops.js for special ones.

**The opening scene** (opening.js) stands apart from the map. `OPN` lists its places, each with its own width, 432 high, floor at y = 300 (`OPF`). `opPlace(o)` paints a place once; `opDraw(o, VWz, VHz)` draws it with camX, camY. Free spots and lights are in `o.X`: `gun` (foot of the mounted gun), `cell`, `edge`, `map`, `doors`, and `fix`, the list of lamps for Lighting as `{ k, x, y, w, h }` with the middle of the lamp as x, y. In the battle sky the ship goes between the layers "Cloud behind the ship" and "Cloud in front of the ship". The battle sky always has five layers: 0 sky, 1 far, 2 behind the ship, 3 and 4 in front of it. `opWar(L, 3)` (place `fight`) is the open sky for a long fight outside. Nothing in battlesky.js is stored: `bsEv` wakes each slot after changing waits and `bsX` puts each event far from the last ones, so it does not repeat. `bsFlash(x, y, size)` lights up the clouds where something blows up. The ship from outside and the fighters belong to Planes, the mounted gun to Guns.

**Style** (Michael): detail everywhere, one matching style. Everything of the Empire is dark and angular, and all its lights are purple. Use `opPoly`, `opStrip`, `opRib`, `opWall`, `opDoor`, `opBox`, `opFlag` and the colours in `EMP`.

**Not on the page**: people, cars, planes, animals, rain. They belong to other apps.

**Order of the files matters here**: the city is painted while the files load, so app.json lists them in the order in which they need each other. `borrowed2.js` is a copy like `borrowed.js`, loaded later.

**Rules**
- Leave the `//@ name hash` lines alone. For a new function, add a line `//@ itsName new` above it.
- `world.js` is only for testing. Nothing in it reaches the demo.
- `borrowed.js` holds copies of code of other apps. One more needed? `node apps/sync.mjs borrow landscape <name>`. To change such code, ask the app that owns it.
- After a change: `node apps/check.mjs landscape`. It tries every item on the page and reports errors.
- Into the demo only when Michael says so: `node apps/sync.mjs push landscape`. Then test it in the demo itself.
- Need something from another part of the game? Look in `apps/pool/`. If it is missing, ask that app's chat to share it.
