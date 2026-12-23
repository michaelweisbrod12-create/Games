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
| The big airship (not in the mini game) | `airship.js` | 8 |
| Other planes and guns that shoot at you: patrols, airship guns, flak, missiles (not in the mini game) | `enemies.js` | 14 |
| Airport, hangar, buying and saving planes (not in the mini game) | `airport.js` | 4 |
| Test airfield (runway, hills, lake), camera, what Planes shares | `world.js` | 7 |

**In `PTYPES` (settings.js)**: `T0` pull, `max` top speed at sea level, `vs` slowest speed it can fly, `H0` height where the pull runs out, `sp` seconds the engine needs to spool up, `turn` how fast the nose turns, `hp` health, `dmg` and `guns`. The hoverjet has `thr` instead. Parts are in `UPA`, weight, tank and fuel use in `PKG`.

**Units**: positions are pixels, 1 pixel of height is 2 m. Speeds in the code are the km/h on the dial. The plane is `plane` (`x y vx vy pitch dir ground gu`), its middle is `PW` pixels above the wheels.

**Rules**
- Leave the `//@ name hash` lines alone. For a new function, add a line `//@ itsName new` above it.
- `world.js` is only for testing. Nothing in it reaches the demo.
- `borrowed.js` holds copies of code of other apps. One more needed? `node apps/sync.mjs borrow planes <name>`. To change such code, ask the app that owns it.
- After a change: `node apps/check.mjs planes`. It tries every item on the page and reports errors.
- Into the demo only when Michael says so: `node apps/sync.mjs push planes`. Then test it in the demo itself.
- Need something from another part of the game? Look in `apps/pool/`. If it is missing, ask that app's chat to share it.
