# Consumables

Everything the player uses up: food, drinks, medicine, gas can, repair kit, ammo, and cooking. Read this page, then open only the file you need. Never open `geneva/index.html` or `borrowed.js` for a change here.

| What | Open | KB |
| --- | --- | --- |
| The things: name, picture, how much they heal, how many fit in one slot | `items.js` | 4 |
| What a click does with the thing in your hand: heal, cure a limp, pour gas, repair | `use.js` | 2 |
| Cooking: recipes and taking the ingredients | `cook.js` | 2 |
| The street, the car and plane to fill up, the stove, what Consumables shares | `world.js` | 9 |

**In items.js**: `heal` health (999 = full), `cure` ends a limp, `stack` most in one slot, `gcan` gas can, `repair` repair kit, `grid` the picture (one letter is one pixel, colors in `ACOL` of Guns, the first 6 letters of each row are the arm). For Apple and Healing Tonic the slot size is not `stack` but the 9 in `MAXS` (guns/weapons.js).

**A new thing**: add it to a list in items.js, its text to `DESC` and a shop to `DEPT` (ui/store.js, ask the User Interface chat). It then shows up here and in Balance by itself. `DRINKS` and `MEDICINE` in world.js say under which heading it stands.

**Numbers** are tuned by Michael in the Balance app, under Consumables. It reads them from the files here.

**What stays with other apps**: ammo itself (Guns, weapons.js), tanks, fuel use and pumps (Cars, Planes), shop prices (User Interface store.js, Balance money.js), the kitchen menu (User Interface home.js). They are only shown here.

**Rules**
- Leave the `//@ name hash` lines alone. For a new function, add a line `//@ itsName new` above it. `WEAP:food`, `WEAP:kit` and `update:use` are stretches of longer pieces: edit between that line and `//@/`.
- `world.js` never reaches the demo.
- One more copy of another app's code needed? `node apps/sync.mjs borrow consumables <name>`.
- After a change: `node apps/check.mjs consumables`.
- Into the demo only when Michael says so: `node apps/sync.mjs push consumables`. Then test it in the demo itself.
