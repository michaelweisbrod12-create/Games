# Upgrades

Read this page, then open only the file you need. Never open `geneva/index.html` or `borrowed.js` for a change here.

The 22 upgrades of the arcade's Rounds mode for the main game, and 17 extra ones modeled on cards of the Steam game ROUNDS: choose 1 of 3 random ones, most of the strong ones with a drawback. **Not in the demo yet.**

| What | Open |
| --- | --- |
| The 39 upgrades with their numbers and texts, how often each can be taken (`UPG`), how fast they are earned (`UPR`), saving | `upgrades.js` |
| What they do to guns, shots, hits, health | `effects.js` |
| The three cards, keys and mouse for them, the bar | `cards.js` |
| The test fight and the hooks into code of other apps | `fight.js` |
| Where the extra upgrades come from, and which cards were left out | `SOURCES.md` |
| Stand-ins for the rest of the game | `world.js` |

- The texts in `UPG` are written by hand: change them together with the numbers in `f`.
- Differences from the arcade: health, armor and rounds are shares, not points, because health and magazines are bigger here. Each upgrade can be taken 1 to 3 times (`max`), because these are kept for good.
- `upFit()` rewrites the numbers in `WEAP` from the ones it found the first time (`UPW`). Tiers and attachments count on top.
- The guns come straight from `../guns/`, so a change there shows here at once.
- How upgrades are earned (beaten enemies fill a bar, U opens the cards) is a suggestion until Michael has decided.

**What the push needs** (only when Michael says so). `fight.js` does all of this with stand-ins, marked "hook"; in the demo it goes into the apps that own the code:
- Guns, `update:fire`: at the start `const upN=BUL.length;fire=upFire(fire);`, at the end `upShots(upN);`
- Guns, `hitCop`: `upHit(c,b,dm)` after the damage, `upKill(c)` where somebody dies. Check that only the player's hits get there. Planes are not counted yet.
- Movement, `update`: `upTick(dt)` after the loop over `BUL`; stop the game while `UPC` is set, as with `paused`; key U calls `upOpen()`, and `upKey` and `upClick` get keys and clicks while `UPC` is set. Empty `UPB` in `respawn`.
- Movement: `upRun()` on the walking speeds in `foot.js`; rename `hurtPlayer` to `hurtNow` and make `hurtPlayer` call `upHurt`; no `regen` while `pl.upLate>0`; set `pl.upLate`, `pl.upHot` and `pl.upLife` to 0 in `respawn`; `upMax()` in place of `MAXHP` everywhere (health bar, food, hospital, `regen`, `respawn`).
- Animation and Balance: `UPS.size` for drawing the player, for `gunAt` and `pl.mzp`, and for where enemy shots hit.
- User Interface: `upBar` under the health, `upDraw` over everything. Call `upFit()` once at the start, after all guns are there.

**Rules**
- Leave the `//@ name hash` lines alone. For a new function, add a line `//@ itsName new` above it.
- `world.js` and `fight.js` never reach the demo.
- After a change: `node apps/check.mjs upgrades`.
