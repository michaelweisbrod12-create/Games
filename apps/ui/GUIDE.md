# User Interface

All menus of the game on one page, with no game behind them. Read this page, then open only the file you need. Never open `geneva/index.html` or `borrowed.js` for a menu change.

| To change | Open | KB |
| --- | --- | --- |
| Text, panels, colors of the frames, bars, mouse pointer | `text.js` | 3 |
| Health, gold, clock, place name, item bar, police display | `hud.js` | 8 |
| Pause menu, settings, list of controls for keyboard and controller | `pause.js` | 7 |
| Loading screen | `loading.js` | 1 |
| Chest, bag slots, item pictures in them | `bag.js` | 3 |
| Workbench (gun attachments) | `workbench.js` | 3 |
| Wardrobe, mirror, kitchen | `home.js` | 4 |
| Armor cards and armor wardrobe | `armor.js` | 2 |
| Food store, gunsmith, armor store, fish market, hunting camp | `store.js` | 11 |
| Car dealer, workshop, construction office, and the frame all desks share | `desks.js` | 9 |
| Gas station | `gas.js` | 3 |
| Hospital, insurance, body shop, towing company | `care.js` | 6 |
| Airport check-in, aero shop | `airport.js` | 6 |
| Bar while a fish is on the line | `fishing.js` | 1 |
| Opening scene: SEATTLE title, cuts to black | `cinema.js` | 7 |
| Sample values, list of menus on the page | `world.js` | 6 |

**Drawing**: menus are drawn on 384 by 216 points. `R(g, x, y, w, h, color)` fills a box, `txt(text, x, y, color, 'center')` writes large text, `ptxt(g, text, x, y, color)` small capitals (`pfw(text)` is their width), `panel(x, y, w, h)` draws a frame. `mx` and `my` are the mouse. A menu usually has a `...Hit` function (what is under the mouse), a `draw...` function and a `...Click` function: change the places in all of them.

**Opening scene**: `joined.js` in Movement calls `cinema.js` in the demo. Its black cut (`cutTo`) is the only one in the game. Times, colors and the spot in the A are in `TIT`, the letters in `TITL`.
- Title: count seconds `q` from 0. Draw the battle, then `drawTitle(W, H, q)` on top. `titleCam(q, W, H)` gives the point `x, y` the camera flies to and the size `z` of the ship behind (1 = resting): put the opening of the ship on that point and scale around it, then the flight goes through the A straight into it. All black by `TIT.end`: then `cutTo(() => { inside of the ship }, { shut: 0, hold: 0 })` opens on the ship.
- Cuts: `cutTo(() => { change the scene }, { hit: true })` knocks the player out, stays black for 3 seconds (`hold`) and opens slowly. Without `hit` it is a plain fade. Call `cutTick(dt)` every step (true = the player cannot move) and `drawCut(W, H)` last.
- The battle on this page is a stand-in in `world.js`.

**Controllers** work in every menu here. The code is `../movement/pads.js`. A hint that names a key goes through `padTxt(...)`, so that it names the button instead when a controller is used. `CTRLP` in pause.js is the list of buttons.

**Place names** (top left): `placeName` in `hud.js`. Scenes 0 to 2 are written out there by tile, parts of scenes 3 to 9, 12 and 13 are in `SUBN`, and every other scene shows its name from Continuity (`SEC`). Names must match Continuity's; names of shops must match the signs, which Landscape draws.

**Rules**
- Leave the `//@ name hash` lines alone. For a new function, add a line `//@ itsName new` above it.
- `world.js` is only for this page. Nothing in it reaches the demo. Buttons that buy or repair show "This button works in the demo".
- A new menu gets a line in `MENUS` in `world.js`, so it shows up on the page.
- `borrowed.js` holds copies of code of other apps (cars, planes, guns, characters) that the menus draw. A menu needs one more? `node apps/sync.mjs borrow ui <name>`. To change such code, ask the app that owns it.
- After a change: `node apps/check.mjs ui`. It opens every menu and reports errors.
- Into the demo only when Michael says so: `node apps/sync.mjs push ui`. Then open the menu in the demo itself.
