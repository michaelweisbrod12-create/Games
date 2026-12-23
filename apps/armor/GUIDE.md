# Armor

Read this page, then open only the file you need. Never open `geneva/index.html` or `borrowed.js` for a change here.

| What | Open | KB |
| --- | --- | --- |
| Sets that are not in the game yet: pictures, colors, points, ideas where to get them | `designs.js` | 8 |
| Sets in the game: protection, prices, names, what is owned, the icons | `armor.js` | 3 |
| The stage and the drawing of the gallery sets | `world.js` | 4 |

**The gallery** (designs.js) is only a proposal. Nothing in it reaches the demo until Michael picks a set. Names, points and places are suggestions.

**Armor points** are the share of damage a full set takes away. Each piece gives its part of it (`ARMW` in armor.js: helmet 25%, chestplate 40%, legplates 20%, boots 15%), and a full matching set gives 4% more. Michael tunes these in the Balance app.

**Putting a picked set into the game** touches other apps too, so ask their chats or Michael first:
- here: `ARMT`, `ARMN`, `ARMD`, `ARMG` (only if a shop sells it), `ARMCOL`, `armIcon`
- Characters: its colors in `TIER` (clothes.js), its pictures, and `headPart` and `torsoPart`, which pick the picture by set
- User Interface: the wardrobe has room for 6 sets (`drawArmWard`), shops sell by `armor` in `DEPT`
- places to find it: `initPick`, still only in the demo
Then take the set out of designs.js.

**Rules**
- Leave the `//@ name hash` lines alone. For a new function, add a line `//@ itsName new` above it.
- `world.js` and `designs.js` never reach the demo.
- `borrowed.js` holds copies of code of other apps. One more needed? `node apps/sync.mjs borrow armor <name>`.
- After a change: `node apps/check.mjs armor`. It tries every set and reports errors.
- Into the demo only when Michael says so: `node apps/sync.mjs push armor`. Then test it in the demo itself.
