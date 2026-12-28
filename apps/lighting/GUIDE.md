# Lighting

Read this page, then open only the file you need. Never open `geneva/index.html` or `borrowed.js` for a change here.

| What | Open | KB |
| --- | --- | --- |
| The light canvas: opening it, cutting people, cars and houses out of it | `canvas.js` | 3 |
| Traced light on the graphics card: shadows from the pictures, bounced light (GI), corner shadows (AO), fog, dust, sun rays of the opening | `trace.js` | 21 |
| Light on the ground: rays that stop at cars, people and crates | `ground.js` | 3 |
| Light in the air: rays that stop at people and crates; the police gunship's lamps and searchlight | `air.js` | 5 |
| Street lamps, fire barrels, club lights, bulbs and beams, the flat, muzzle flashes | `lamps.js` | 3 |
| Neon signs, holograms | `neon.js` | 2 |
| Headlights, brake lights, police lights and traffic lights | `cars.js` | 6 |
| Time of day, sky colors, sun and moon, storm, rain, lightning | `sky.js` | 4 |
| Forest, hunting camp and highway tunnel | `wild.js` | 4 |
| Lights of single places: airfield, police planes, hoverjet, parking lot, garage, van, alleys, police zone, armor to pick up, jetpack, neon of the far city (not in the mini game) | `places.js` | 10 |
| Opening scene: sun above the clouds, white-out, gunfire, ship lamps, door and cell light | `opening.js` | 7 |
| The 8 opening places on the page. Sky and rooms are loaded from `../landscape/opening.js`, the airship and rebels are pictures from Planes | `openstage.js` | 12 |
| Old car lights that the demo no longer uses | `unused.js` | 3 |
| The 16 places on the page, their walls, cars and people | `world.js` | 17 |

**How the light works**: the picture is drawn first, then darkened with the color of the hour (`ambNow`). All light goes onto a canvas of its own (`LIT`) and is added on top. Whatever stands in front is cut out of the light first (`cutOut`). The order is in `scene` in world.js, a copy of the order in the demo's `drawWorld` (Landscape).

**Traced light** (Michael, 2026-12-28: GI, AO, ray tracing from the pictures and not from boxes, slight fog, no light through solid things). When the browser has a graphics card, `litOpen` starts it and `flashLights` ends it (`lxRun`).
- A light is one call: `lxAdd(x, y, z, reach, color, strength, {w: width, dir: [x,y,z], half: angle, flat: 1, fog: 0..1})`. z = distance in front of the wall. Shadows, bounce and fog follow by themselves.
- `lxDepth` makes a depth picture out of the drawn people, crates and cars, so shadows have their exact outline. `lxWall` and `lxGround` (places.js) say where walls and ground are. The page has simple ones in world.js.
- Overall look: the last shader `last` in `lxSrc` (`D.rgb*` lamps, `I.rgb*` bounced light, `fog`). Bright paint gets less light, so shop fronts do not burn out.
- `LX.q` is the quality, 3 to 1. It drops by itself when pictures come too slowly; at 0, or without a graphics card, the older light below takes over. Keep both working. For tests without a card set `window.LXSOFT = 1` before the page loads.
- The sun of the opening: `lxRays`. `lxRidge` draws what stands in front of it (mountains, clouds).

**The two kinds of older light**: `rayGlow` (air.js) is a round light that people and crates block. `gPool` and `beam` (ground.js, cars.js) lie on the ground and stop at cars and feet. `glow` and `glowE` (canvas.js) are plain soft spots without shadows, and cheap.

**Strengths**: the last number in `glow(x, y, size, color, strength)`. Street lamps: `lampParts`. Headlights: `carGround` for the beam, `carBulbs` for the lamps themselves.

**Rule from Michael**: no light may follow the player around.

**A new place on the page**: add an entry to `PLACES` in world.js. "Lights on" switches the light canvas off, to see what it adds.

**Where lamps and signs hang in the city** belongs to Landscape. Lights of single places (parking lot, garage, airfield) are in places.js and only run in the demo.

**Light on the floor** (Michael, 2026-12-24: people and their shadow stand in front of it): draw it inside `onFloor(x,y,rx,ry,()=>…)` in canvas.js. It cuts out whoever stands there. Used by street lamps, neon reflections, fire barrels, the camp and the gunship's searchlight. After a push, Landscape's page needs it too: `node apps/sync.mjs borrow landscape onFloor lampFloor`.

**The police gunship**: `gunLights(z)` in air.js. Its points (`GNS`) and picture (`gunPic`) belong to Planes, so Planes must be pushed into the demo before Lighting, or together with it.

**The opening scene** (in the demo since 2026-12-23, joined in Movement's `joined.js`; coordinates are those of the world unless noted)
- `opLamps(list, strength, box)` lights a room from a list of its fixtures: `{k:'lamp',x,y,r}`, `strip` (x,y,w,h), `blink`, `door` (gap x,y,w,h; d = side the light falls to; b = distance of the light behind it), `bars` (window x,y,w,h, n gaps), `spot` (x,y, `to:{x,y}`). `fl:1` flickers, `c` and `e` are color and core. `box` keeps the light inside the room.
- Light of `door` and `bars` ends at the floor: `fy`, or the foot of the door, or the floor of Landscape's rooms.
- The strengths of the lamps in the demo are set in `osPlace` and `osRoom` (`../movement/joined.js`). `openstage.js` holds the same numbers for the page: change both.
- `opShot(x,y,angle,'emp'|'reb',big)` and `opFlak(x,y,size,side)` start gunfire, `opTick(dt)` moves it, `opFire()` draws it. Empire purple, rebels orange.
- `opSun(x,y,strength,W)` and `opWhite(0..1,W,H)` work on the screen. `opRim(ux,uy,color,strength,W,H)` lights the edge of everything drawn in `streetLayer`, on the side the arrow points to.
- Knock-outs and blackouts belong to User Interface (`cutTo`, `cinema.js`). The page uses a borrowed copy.
- `OPC.amb` holds how dark each place is.

**Rules**
- Leave the `//@ name hash` lines alone. For a new function, add a line `//@ itsName new` above it.
- `world.js` is only for testing. Nothing in it reaches the demo.
- `borrowed.js` holds copies of code of other apps. One more needed? `node apps/sync.mjs borrow lighting <name>`. To change such code, ask the app that owns it.
- After a change: `node apps/check.mjs lighting`. It tries every item on the page and reports errors.
- Into the demo only when Michael says so: `node apps/sync.mjs push lighting`. Then test it in the demo itself.
- Need something from another part of the game? Look in `apps/pool/`. If it is missing, ask that app's chat to share it.
