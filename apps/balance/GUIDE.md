# Balance

The master list of the game's numbers, 732 of them in 13 subsections, each with a box to type in. No mini game runs here. Never open `geneva/index.html` for a change here.

| What | Open |
| --- | --- |
| Which numbers are shown, their names, units and limits | `catalog.js` |
| The page | `index.html` |
| The game full screen, with the sent numbers in it | `play.html` |
| Writes numbers into the apps, and checks the list | `send.mjs` |
| How a number is found in the code and replaced | `../lib/numbers.js` |
| Code no other app owns, kept here for its numbers | `police.js`, `guards.js`, `hunting.js`, `life.js`, `money.js` |

**The numbers stay with their app.** The page reads them from the files listed at the top of catalog.js (gun damage from `guns/weapons.js`, and so on). Nothing is copied, so the boxes always show what the apps have.

**Send to the game** (button on the page) keeps the numbers in Michael's browser. The game window of the dashboard and `play.html` put them into the game when it starts. The demo itself, and other people, do not get them.

**When Michael pastes "Put these numbers into the game for good: {...}"** into the chat, that is his word to push these numbers:
1. `node apps/sync.mjs status`. Note apps that already had changes before this: pushing such an app would take those along, so ask Michael first.
2. `node apps/balance/send.mjs '{...}'` writes them into the files and names the apps.
3. `node apps/check.mjs <app>` for each of these apps (it also renews the shared data), then `node apps/sync.mjs push <app>` for each, then `node apps/sync.mjs pull`.
4. Pull request as usual.

**A new number**: add a line to catalog.js, then run `node apps/balance/send.mjs` without numbers. It checks that every number is found, in the apps and in the demo. New guns, cars, planes, animals, consumables and shop items appear by themselves.

**Texts that name a number**: healing amounts, rounds and scope zoom in the shop texts change along. Not so the knife ("40-80 damage"), the percentages of car and plane parts (`pc`) and the texts of compensator, laser and drum magazine. Change these by hand.

After a change: `node apps/check.mjs balance`.
