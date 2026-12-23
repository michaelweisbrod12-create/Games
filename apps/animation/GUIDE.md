# Animation

Read this page, then open only the file you need. Never open `geneva/index.html` or `borrowed.js` for a change here.

| What | Open | KB |
| --- | --- | --- |
| The poses and how the body moves between them: stand, walk, run, jump, crouch, fall | `poses.js` | 4 |
| Drawing the body from its parts | `rig.js` | 9 |
| Punches, kicks and knife: timing and poses | `melee.js` | 4 |
| What a punch, kick or stab does to the other | `hits.js` | 7 |
| Fighting back, fear, wrestling for the gun (not in the mini game) | `fights.js` | 2 |
| Knocked out, blood, thrown out of the car | `falls.js` | 5 |
| Swimming | `swim.js` | 1 |
| Getting into and out of cars, doors of buildings (not in the mini game) | `cardoors.js` | 7 |
| The list of moves on the page, the stage, the dummy | `world.js` | 6 |

**A pose** (poses.js, `POSE`) is a row of 11 numbers: how far the hip drops, lean of the body, tilt of the head, front leg (thigh, knee), back leg (thigh, knee), front arm (shoulder, elbow), back arm (shoulder, elbow). Angles are in radians, forwards is positive. `poseFor` picks the pose and how fast the body moves into it (the second number, higher is faster).

**A strike** (melee.js, `ATK`): `d` seconds, `h` the moment it lands as a share of that, `r` reach. The poses of a strike are in `atkPose`.

**A new move on the page**: add a line to `MOVES` in world.js. "One step" on the page shows a move picture by picture.

**Not here**: walking speeds and the jump belong to Movement. `../base/walker.js` is a short stand-in with the same speeds.

**Rules**
- Leave the `//@ name hash` lines alone. For a new function, add a line `//@ itsName new` above it.
- `world.js` is only for testing. Nothing in it reaches the demo.
- `borrowed.js` holds copies of code of other apps. One more needed? `node apps/sync.mjs borrow animation <name>`. To change such code, ask the app that owns it.
- After a change: `node apps/check.mjs animation`. It tries every item on the page and reports errors.
- Into the demo only when Michael says so: `node apps/sync.mjs push animation`. Then test it in the demo itself.
- Need something from another part of the game? Look in `apps/pool/`. If it is missing, ask that app's chat to share it.
