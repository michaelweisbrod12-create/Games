# Guns

Read this page, then open only the file you need. Never open `geneva/index.html` or `borrowed.js` for a change here.

| What | Open | KB |
| --- | --- | --- |
| The weapons: damage, rounds, speed, prices, attachments | `weapons.js` | 6 |
| How the guns look, and lasers | `art.js` | 7 |
| Aim, spread, muzzle flash, tracers, reloading | `shoot.js` | 3 |
| Pulling the trigger: firing, spread, kick, flash, shell, reloading. Using food, tonics and kits is `use.js` in Consumables | `fire.js` | 4 |
| Damage zones, ricochets, sparks, what stops a bullet | `hits.js` | 6 |
| The five tiers: names, colors, bonuses, how often each drops, the glow | `tiers.js` | 4 |
| Things on the ground: dropping with Q, picking up with E, trash cans | `ground.js` | 6 |
| Hats and pieces that fly off, enemies letting go of their gun | `debris.js` | 1 |
| Aiming light: what you see over the barrel | `sights.js` | 8 |
| The rifle scope | `scope.js` | 6 |
| Is there a workbench near? (not in the mini game) | `town.js` | 1 |
| Gun jams | `jam.js` | 3 |
| Guns of the Empire guards: numbers, art, purple tracers (`EMPT`) | `empire.js` | 3 |
| The deck gun of the airship (numbers in `DGS`, art in `DGA`) and the stray shot of the opening | `deckgun.js` | 9 |
| The six guns on the airship's back seen from outside: a soldier on each, taking a gun, explosions that throw you off, the soldiers' rifles (numbers in `CGN`) | `crew.js` | 11 |
| Test fight on the airship: waves, simple rebels, plain sky. Never goes into the demo | `fight.js` | 14 |
| Shooting range, dummy, what Guns shares | `world.js` | 10 |

**In `WEAP` (weapons.js)**: `dmg` damage, `cd` seconds between shots, `mag` rounds, `reload` seconds, `speed` and `life` of the bullet (range), `pellets`, `acc` error while moving, `base` error always there, `bloom` error added by each shot, `maxB` its limit, `kickI` recoil, `scope`. Attachments are in `ATT` and `attMods`. Damage zones are in `ZM` (hits.js).

**Pictures** (art.js): `GUNART` holds each gun as rows of letters, one letter is one pixel, colors in `ACOL` (weapons.js).

**Firing itself** is fire.js, a stretch of the demo's long function `update`. Edit between `//@ update:fire` and `//@/`, push puts it back into its place. How bullets fly on (`shotsTick` in world.js) is a short copy, the real one is in Movement's update.js.

**Opening scene**: the page opens straight in the fight with `#fight`, in the stray shot with `#stray`. The deck gun puts its shells in `BUL` like every gun, so the demo's `hitAir` decides what they hit. `strayShot(x, y)` sends the shot to a point, `strayStep(dt)` returns true in the step it hits. A gun with `trc` in its numbers has tracers and flames in those colors. The rebel's picture comes from Planes: `rebel` in `pool/planes.json` is used as soon as it is there.

**Guns on the airship's back** (crew.js): `C = cgMake(ship)`, then each step `cgStep(C, dt, foes, fire, tx, ty)` and draw with `cgDraw(C, look)` after `drawWarship`. `cgNear`, `cgTake(C, i)`, `cgLeave(C)`; while `cgBusy(C)` do not walk the player. `cgBlast(C, x, k)` is an explosion that throws whoever is close, `cgFloor(ship, x)` the height of the ship's back. `C.rain = 0` stops the shells, `C.calm = 1` stops the soldiers firing. `cgRifle` is the Empire rifle on foot. Order and camera of the scene are Movement's (joined.js).

**Tiers**: any gun can have any tier, `tier` 0 to 4 on the item in the bag. Change bonuses and odds in `GTR` (tiers.js). `attMods` hands them on: `dmg`, `spr`, `rel`. Common has exactly the numbers of weapons.js. An enemy's gun gets a random tier (`tierRoll`), can be picked up and disappears after 90 s.

**Rules**
- Leave the `//@ name hash` lines alone. For a new function, add a line `//@ itsName new` above it.
- `world.js` is only for testing. Nothing in it reaches the demo.
- `borrowed.js` holds copies of code of other apps. One more needed? `node apps/sync.mjs borrow guns <name>`. To change such code, ask the app that owns it.
- After a change: `node apps/check.mjs guns`. It tries every item on the page and reports errors.
- Into the demo only when Michael says so: `node apps/sync.mjs push guns`. Then test it in the demo itself.
- Need something from another part of the game? Look in `apps/pool/`. If it is missing, ask that app's chat to share it.
