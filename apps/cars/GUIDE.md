# Cars

Read this page, then open only the file you need. The mini game does not use `geneva/index.html`, so never open that for a car change.

| To change | Open | KB |
| --- | --- | --- |
| Speed, power, grip, brakes, weight, tank, prices, parts, colours, lanes | `settings.js` | 5 |
| Gas, brake, reverse, handbrake, lane change, getting in and out | `drive.js` | 6 |
| Gears, turbo, engine revs, fuel use | `engine.js` | 4 |
| U-turn and handbrake turn | `turn.js` | 4 |
| Springs, tire smoke, skid marks | `body.js` | 2 |
| Collisions, damage, wrecks | `crash.js` | 4 |
| Other cars on the road | `traffic.js` | 6 |
| Shapes, wheels, lights, 3D turning view | `draw.js` | 12 |
| Speedometer, revs, fuel gauge | `dials.js` | 4 |
| How parts and wear add up to a car's numbers | `parts.js` | 5 |
| Test road, camera, what the page can switch on, what Cars shares | `world.js` | 7 |
| Buying, selling, fitting, saving (not in the mini game) | `shop.js` | 4 |
| Garage, gas stations, towing (not in the mini game) | `services.js` | 10 |

**In `CARM` (settings.js)**: `top` km/h, `acc` pull, `dr` air drag, `gr` gears as a share of top speed, `br` brakes, `ga` grip under power, `gb` grip under braking, `sh` seconds per gear change, `red` and `idle` revs, `pk` where the pull peaks, `hp` health, `st` looks. Weight, tank and fuel use are in `CKG`.

**Speeds** are in pixels per second. Times .45 gives km/h.

**Rules**
- Leave the `//@ name hash` lines alone. For a new function, add a line `//@ itsName new` above it.
- `world.js` is only for testing. Nothing in it reaches the demo.
- After a change: `node apps/check.mjs cars`. It tries every car and renews `apps/pool/cars.json`.
- Into the demo only when Michael says so: `node apps/sync.mjs push cars`. Then test driving in the demo itself.
- Need something from another part of the game? Look in `apps/pool/`. If it is missing, ask that app's chat to share it.
