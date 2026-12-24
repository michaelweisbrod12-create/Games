# Planes

Read this page, then open only the file you need. Never open `geneva/index.html` or `borrowed.js` for a change here.

| What | Open | KB |
| --- | --- | --- |
| The planes and their parts: numbers, prices, colors | `settings.js` | 5 |
| How weight, parts and height add up to what a plane can do | `numbers.js` | 3 |
| Flying: gas, takeoff, steering, landing, climbing in and out | `fly.js` | 14 |
| The hoverjet: how it floats, hits and climbs | `hover.js` | 6 |
| Hits, water, sinking, explosions, pieces | `damage.js` | 4 |
| How the planes look | `draw.js` | 15 |
| Speed, height, fuel and warnings on the screen | `hud.js` | 2 |
| Opening scene: the empire airship from outside, its gun posts, damage | `warship.js` | 12 |
| Opening scene: the rebel fighters, how they attack and go down | `rebels.js` | 6 |
| Opening scene: the big rebel transport, ropes and boarders | `transport.js` | 14 |
| Opening scene: the three tests, "Ship bursts from the cloud", "Defend the ship" and "Transport drops boarders" (stand-in sky, clouds and gun) | `opening.js` | 7 |
| The police gunship: look, hit area, flying and firing | `gunship.js` | 7 |
| Empty names of the removed city airships | `airship.js` | 1 |
| Other planes and guns that shoot at you: patrols, the police gunship's gun, flak, missiles (not in the mini game) | `enemies.js` | 14 |
| Airport, hangar, buying and saving planes (not in the mini game) | `airport.js` | 4 |
| Test airfield (runway, hills, lake), camera, what Planes shares | `world.js` | 7 |

**In `PTYPES` (settings.js)**: `T0` pull, `max` top speed at sea level, `vs` slowest speed it can fly, `H0` height where the pull runs out, `sp` seconds the engine needs to spool up, `turn` how fast the nose turns, `hp` health, `dmg` and `guns`. The hoverjet has `thr` instead. Parts are in `UPA`, weight, tank and fuel use in `PKG`.

**Opening scene**: the airship is Michael's own design, drawn three times finer, with purple lights. Keep its shape. `WSP` lists the points on the picture (deck, guns, lamps, engines), `REBT` the numbers of the fighters, `TRP` the points of the transport. How to use the transport: `newTransport`, `updTransport`, `drawTransport` (see the comments there). `throwPilot` opens the cockpit of a fighter that was hit and gives the start of the pilot's flight. Rebels are worn, patched and orange, the empire is dark, angular and purple. The real sky and rooms come from Landscape, the light from Lighting, the deck gun from Guns. `planes/#burst`, `planes/#defend` and `planes/#board` open the tests directly.

**Units**: positions are pixels, 1 pixel of height is 2 m. Speeds in the code are the km/h on the dial. The plane is `plane` (`x y vx vy pitch dir ground gu`), its middle is `PW` pixels above the wheels.

**Rules**
- Leave the `//@ name hash` lines alone. For a new function, add a line `//@ itsName new` above it.
- `world.js` is only for testing. Nothing in it reaches the demo. The same goes for `opening.js`.
- `borrowed.js` holds copies of code of other apps. One more needed? `node apps/sync.mjs borrow planes <name>`. To change such code, ask the app that owns it.
- After a change: `node apps/check.mjs planes`. It tries every item on the page and reports errors.
- Into the demo only when Michael says so: `node apps/sync.mjs push planes`. Then test it in the demo itself.
- Need something from another part of the game? Look in `apps/pool/`. If it is missing, ask that app's chat to share it.
