# Characters

Read this page, then open only the file you need. Never open `geneva/index.html` or `borrowed.js` for a change here.

| What | Open | KB |
| --- | --- | --- |
| Faces, hair, hats and helmets, as small pixel pictures, and headPart, which puts a head together | `heads.js` | 5 |
| Clothes and armor of the upper body, and torsoPart, which puts it together | `clothes.js` | 3 |
| Who wears what: the player, passers-by, police, guards, hunters, fishers | `looks.js` | 4 |
| Drawing people: police, passers-by, guests in clubs and restaurants | `draw.js` | 1 |
| The animals of the forest | `animals.js` | 8 |
| Where everybody stands: passers-by and guests per scene (crowd), shopkeepers, police, guards, the camp (not in the mini game) | `places.js` | 10 |
| The cast list with roles and scenes, the stage, the shared pictures | `world.js` | 9 |

**A look** (looks.js, `lk`) names everything a person wears: `hs` hair, `hc` hair color, `sk` skin 0 to 4, `top` and `tc` upper body and its color, `in` shirt under it, `neon` light strips, `tr` trousers, `shoe`, `hat` and `hatc`, `vis` visor, `coat`, `bare` arms, `face` beard, `arm` armor per body part. Leave one out and the player's plain clothes are used.

**Police**: the helmet and vest are the pictures `wedge` in heads.js and clothes.js. Colors are `police` and `swat` (special unit) in `TIER` (clothes.js): A middle, M light, B bright edge, C dark, N lights. The visor color is `vis` in looks.js.

**The opening scene** (looks.js): `LKCAPT` captain, `LKHIGH` high-level guard, `LKCREW` airship soldier, `LKDECK` deckhand, `rebelLook(number)` rebel pilots, `uniformLook()` the player in the uniform of the Empire and `uniformLook(1)` the same after the fall, tattered (both keep the face, hair and skin the player chose; call them after `buildLook`), `deckLook(number)` the gun deck crew (number % 5 = gunner, loader, mechanic, medic, deckhand), `DKCREW` who of them runs where, `boardLook(number)` the rebels who board, `LKFRND` the friend, who stays masked until Michael decides who it is. The Empire is angular, near-black violet, with purple lights (`high`, `captain`, `crew` in `TIER`). Rebels are worn leather with orange. How they move, the restraints, the glider pack and the falcon belong to Animation.

**Cyber Seattle** (looks.js): `LKPG` security of the Space Needle and `LKPN` its lookouts with rifles (colors `needle` in `TIER`), `watchLook(number)` the watch of the fishing village (takes the place of the castle guards), `fisherLook(number)` the people who live there. The nice areas are pale and smooth, the village is handmade cloth with old electronics.

**Hats and vests on the full field** of 20 by 14 pixels are listed in `HATF` (with the row where the face starts to show) and `TORF`. They take their colors from `TIER`; all others keep to the small field.

**Passers-by and shopkeepers** get `mkLook(number)`: the same number always gives the same person. Changing `mkLook`, `TOPS`, `HAIRL` or the color lists changes everybody at once.

**Pictures of pixels** (heads.js, clothes.js) are rows of letters, one letter per pixel. The letters are colors, given in `headPart` and `torsoPart`.

**Who is where**: the list on the page is in world.js (`MAIN`, `SHOPS`, `CROWD`). The demo's own lists are in places.js. Change both, the page does not run places.js. A part of places.js (`mkCiv+2`) also sets out crates and benches of the streets.

**Not here**: armor sets, their protection and prices belong to Armor (their pictures and colors are still here, in clothes.js and heads.js). how a body moves and is drawn belongs to Animation. What people do (fear, crime, police) is still only in the demo.

**Rules**
- Leave the `//@ name hash` lines alone. For a new function, add a line `//@ itsName new` above it.
- `world.js` is only for testing. Nothing in it reaches the demo.
- `borrowed.js` holds copies of code of other apps. One more needed? `node apps/sync.mjs borrow characters <name>`. To change such code, ask the app that owns it.
- After a change: `node apps/check.mjs characters`. It tries every item on the page and reports errors.
- Into the demo only when Michael says so: `node apps/sync.mjs push characters`. Then test it in the demo itself.
- Need something from another part of the game? Look in `apps/pool/`. If it is missing, ask that app's chat to share it.
