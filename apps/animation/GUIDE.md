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
| Shot down: 12 falls, one per area hit (head, chest, stomach, legs) and direction (front, behind, above) | `shot.js` | 6 |
| Opening scene on the airship: guard grabs you, friend fits the glider, captain kicks you off, guards at attention; bonds, glider pack, detonators | `opening.js` | 9 |
| The falcon of the title: drawing, glide, flap, dive, hit by a bullet, blood | `falcon.js` | 8 |
| A rebel thrown out of his plane: flies, smashes onto the deck, gets up, shoots | `thrown.js` | 5 |
| Swimming | `swim.js` | 1 |
| Getting into and out of cars, doors of buildings (not in the mini game) | `cardoors.js` | 7 |
| The list of moves on the page, the stage, the dummy | `world.js` | 6 |

**A pose** (poses.js, `POSE`) is a row of 11 numbers: how far the hip drops, lean of the body, tilt of the head, front leg (thigh, knee), back leg (thigh, knee), front arm (shoulder, elbow), back arm (shoulder, elbow). Angles are in radians, forwards is positive. `poseFor` picks the pose and how fast the body moves into it (the second number, higher is faster).

**A strike** (melee.js, `ATK`): `d` seconds, `h` the moment it lands as a share of that, `r` reach. The poses of a strike are in `atkPose`.

**A fall** (shot.js, `SHOT`): poses with the second they are reached. `shotOf` picks it from `o.hb = {h, vx, vy, t}`: height of the hit above the feet, flight of the shot, time. The code that lands a shot has to set it: `hitCop` (Guns) and the player's hits in `update` (Movement). Without it the fall goes by where the player stands and is always a chest hit for guns.

**A part of the opening scene** (opening.js, `ACTS`): for each person a row of `[second, x, pose, extras]`, poses in `ACTP`. Start it with `S = actGo('grab', {you: pl, guard: someone}, x)`, call `actTick(S, dt, f)` every step (`f` gets the moments in `ev`: hit, dark, thud ...), end it with `actEnd(S)`. Draw everybody with `drawRig(o, look, {noArm: 1, rot: o.rotA, noShadow: !o.ground})`, you last, and then again whoever has `o.hk.F` with `armOnly: 1`, so the hand lies on you. A look with `glove: colour` gets gloves. The scenery, the looks and the black screen belong to other apps.

**The falcon** (falcon.js): `drawFalcon(x, y, q, size)`, with q from `falGlide(s)`, `falFlap(s)`, `falDive(s, k)` or `falHit(s, q)`. It stays in place: the scene moves it. When the bullet hits: `falFeathers`, `falBlood(x, y)`, then `falDrip(dt, x, y, vx, vy, s)` every step; the stain on the breast comes with `falHit`.

**The thrown rebel** (thrown.js): `rebThrow(o, x, y, to, floor, secs)`, then `rebTick(o, dt, tx, ty, f)` every step, where `f` gets 'thud', 'up' and 'shot'. While `o.act` is set draw him with `{noArm: 1, rot: o.rotA, noShadow: !o.ground}`, after that with his gun. The scene adds the bullets. Poses in `RBQ`, timing on the ground in `RBK`.

**Limping** (poses.js `poseFor`, rig.js `limpArm`): the free hand holds the near leg, the far hand if the near one has a gun or knife.

**A new move on the page**: add a line to `MOVES` in world.js. "One step" on the page shows a move picture by picture.

**Not here**: walking speeds and the jump belong to Movement. `../base/walker.js` is a short stand-in with the same speeds.

**Rules**
- Leave the `//@ name hash` lines alone. For a new function, add a line `//@ itsName new` above it.
- `world.js` is only for testing. Nothing in it reaches the demo.
- `borrowed.js` holds copies of code of other apps. One more needed? `node apps/sync.mjs borrow animation <name>`. To change such code, ask the app that owns it.
- After a change: `node apps/check.mjs animation`. It tries every item on the page and reports errors.
- Into the demo only when Michael says so: `node apps/sync.mjs push animation`. Then test it in the demo itself.
- Need something from another part of the game? Look in `apps/pool/`. If it is missing, ask that app's chat to share it.
