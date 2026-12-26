# Movement

Read this page, then open only the file you need. Never open `geneva/index.html` or `borrowed.js` for a change here.

| What | Open | KB |
| --- | --- | --- |
| On foot, every step: slide, climb, jump, jetpack, walk, run, gravity, landing | `foot.js` | 4 |
| The camera | `camera.js` | 2 |
| What the player starts with, and health | `player.js` | 1 |
| Bumping into walls, landing on floors, roofs, platforms and stairs | `solid.js` | 3 |
| Stepping towards the wall or the road (W and S), boxes in the way, the kerb | `depth.js` | 5 |
| Swimming | `swim.js` | 2 |
| Crouching behind things | `cover.js` | 2 |
| The jetpack: sparks, flame, wings, direction | `jetpack.js` | 3 |
| The camera in rooms | `room.js` | 1 |
| For story scenes: the swaying deck of an airship (`SWAY`), a list of camera shots (`PAN`), taking the controls away when held, tied up or thrown off (`TIED`) | `scripted.js` | 5 |
| **The opening scene in the demo**, from the start screen to the kick: joins the parts of all apps (not in the mini game) | `joined.js` | 41 |
| The opening scene up to the fall: timing, camera, and simple stand-ins for people, ship and sky (only for testing) | `opening.js` | 27 |
| The rest of the big step function: reading keys, doors, menus, shooting, bullets, hints (not in the mini game) | `update.js` | 21 |
| The camera at crossings, alleys and the turning circle. Health and jetpack fuel at the start (not in the mini game) | `places.js` | 1 |
| Game controllers, for the whole game: what each button does, the arrow in the menus, the words of the hints | `pads.js` | 16 |
| **Two players**: who is who, the second controller joining, one picture or two halves, riding along, getting back up | `coop.js` | 15 |
| Two players on the screen: halves, bars, name tags. Also pieces of the demo no other app holds (`draw`, `drawStreet`) (not in the mini game) | `coopdraw.js` | 7 |
| The first 12 scenarios on the page, the tile map, the keys | `world.js` | 10 |

**A new scenario**: add an entry to `SCENES` in world.js. Either `hill(x)` gives the height of the ground in pixels, or `build()` sets tiles, platforms and boxes. A tile is 16 pixels, 8 pixels are 1 metre, a storey is 5 tiles.

**The opening scene in the demo** is joined.js. `OSC` is its state, `osTitle`, `osDeck`, `osCabin`, `osCell`, `osTop` are the parts, each a list of steps. `OSL` holds the spoken lines, `OSW` the rebel planes per wave, `OSD` what a hit costs the airship or you. The attack (`osDeck`) starts inside the gun deck and goes on outside (`osOuter`, mode `hull`): there the airship stands still, picture x = world x, `osY(x)` is the floor and `OSO` holds the ladder, the hatch and where people run. `osCrash` is the rebel who falls out of his plane, `osBoarders` the transport and the fight on the top deck, `osFighter` how soldiers and boarders shoot. The camera is `osLook`: on a gun it goes back until 1220 of the 1600 pixels of the airship show. The gun crews and the shells that throw you off are `crew.js` in Guns. While `OSC.on` is set, `osStep` and `osDraw` run in place of the city's step and picture. `osEnd` leads to the flat: the fall belongs there once it is built. `OSC.look` is what you wear: `uniformLook()` from Characters. After the fall it should be `uniformLook(1)`, the tattered one. In dev mode the list of places starts with "Opening scene".

**The opening scene on the page** is a list of steps per part in opening.js (`titleScene`, `deckScene`, `grabScene`, `friendScene`, `kickScene`): `yield 2` waits two seconds, `panTo([...])` starts camera shots, `tieTo('grab')` takes the controls, `swayHit(side, force)` is a hit on the ship. Real people, ship, sky and letters come from Characters, Landscape and User Interface. Hands behind the back needs a pose from Animation, for `TIED.k` = `bound` and `kick`.

**Speeds and jump** are in foot.js. In the line with `sp=`: 34 crouched, 78 walking, 128 running, in pixels per second. The jump is `-238`, gravity `640`, the slide `70+190`. The page shows how high and how far the last jump went.

**A stretch of a long function**: the demo does everything in one function, `update`. foot.js and camera.js each hold a stretch of it, between `//@ update:foot` and `//@/`. Edit there. `push` puts the stretch back into its place. The rest of `update` is in update.js, with a mark where each stretch belongs. Leave the marks alone, and only read update.js for the order of things or for shooting, doors and hints.

**Controllers** (pads.js) press the keys and mouse buttons the game already knows (`padKey`), so a new feature that listens to a key works at once if a button is mapped to that key. `padPlay` holds the buttons on foot, in the car, in the plane and in the opening scene, `padMenu` those in menus. The arrow finds the buttons of a menu by itself (`padSpots`). A new kind of menu needs its name in `padWhere` and `padMenus`. Hints are written for the keyboard, `padTxt('E  Exit')` turns them into the controller's words. `aimMode` is `pad` or `mouse`, whichever was used last. The list of buttons in the pause menu is `CTRLP` in User Interface (pause.js): change it together with pads.js.

**Two players** (coop.js). The game code knows one player (`pl`, `HB`, `camX`, `prompt`). `CO.S` keeps a set of these for each player and `coBe(0)` or `coBe(1)` puts one in place. `coGet` and `coSet` list what belongs to a player: a new variable that is about one player goes into both, in the same order. Every step, `coTick` runs `update` for the leader with the whole world, then for the partner with only the parts about a player (`CO.two` is set). So a new line in `update` about the world must be skipped when `CO.two` is set. To draw something for both players wrap it in `coBoth(...)`. Guards that look for the player call `coAim(c)` first, which picks the nearer one. The picture splits at half a screen apart (`coFrame`), and the halves start exactly where the single picture was. Both players share the scene: whoever leaves it takes the other along (`coGather`).

**Pushing two players into the demo**: movement, ui, guns, cars, planes, landscape, lighting, balance and armor belong together. None of them works alone.

**Poses** (how the legs move) belong to Animation. Falling damage is `fallLand` in solid.js.

**Rules**
- Leave the `//@ name hash` lines alone. For a new function, add a line `//@ itsName new` above it.
- `world.js` and `opening.js` are only for testing. Nothing in them reaches the demo.
- `borrowed.js` holds copies of code of other apps. One more needed? `node apps/sync.mjs borrow movement <name>`. To change such code, ask the app that owns it.
- After a change: `node apps/check.mjs movement`. It tries every item on the page and reports errors.
- Into the demo only when Michael says so: `node apps/sync.mjs push movement`. Then test it in the demo itself.
- Need something from another part of the game? Look in `apps/pool/`. If it is missing, ask that app's chat to share it.
