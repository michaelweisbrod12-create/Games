// Every number of the arcade mode. Change the game here first.
const RULE = {
  hp: 80, zones: { head: 1.35, body: 1, legs: .6 }, // damage counts this many times
  jump: 372, gravity: 725, walk: 84, run: 146, aimWalk: 50, duck: 40, knifeRun: 176, // pixels a second, 8 pixels = 1 metre
  hurry: 75, hurryLoss: 4, // after this many seconds everybody loses health, so that no match lasts for ever
  countdown: 2.4, after: 4.2, knife: 45, knifeCd: .34,
  line: 14, lineKnife: 16, // a shot stays in the lane of the shooter and hits whoever is this close to it, in pixels (the floor is 18 deep; it was 9 until Michael wanted people wider up and down)
  tallHit: 4, // a shot this far over somebody's head still hits them
};
// The four ways to play. The last level is always the knife, and what takes a level up there wins the game.
// MATCHES: the last one standing goes up. CONTINUOUS: everybody comes back all the time, `up` kills go one level up, `down` deaths in a row without a kill one level down.
// ROUNDS: everybody has the STARTER. The last one standing gets a point, `points` points win a round, `rounds` rounds win the game. After a round all others choose one of `cards` upgrades, within `think` seconds
const MODES = [{ name: 'MATCHES', levels: 5 }, { name: 'CONTINUOUS', levels: 10, on: 1, up: 3, down: 3, respawn: 2, safe: 1.6, rebuild: 25, always: 'rocket', newMap: 180 },
  { name: 'ROUNDS', levels: 1, rounds: 5, points: 2, cards: 5, think: 30 },
  { name: 'SNEAK', levels: 1, sneak: 1, goal: 5 }]; // seconds: until coming back, safe after that, until a broken obstacle stands again, until ALL MAPS changes the map
// SNEAK: hidden in a crowd that walks along a street, while the picture keeps moving to the right. The last one who was not found wins the round, `goal` rounds win the game.
const SNEAK = {
  zoom: 1.5, scroll: 17, // the picture always shows 384 * zoom pixels of the street and moves this many pixels a second
  people: 40, // strangers in the picture, the players come on top
  react: 1, // how readily the crowd reacts to shots, bombs, light, orders and players
  walk: 40, run: 92, duck: 20, // pixels a second, for players and strangers alike
  slide: .6, slideCd: .9, slideHit: .2, // seconds of a slide out of a run, until the next one, how many of the running strangers slide
  bullets: 6, refill: 7, cd: .45, err: .07, // bullets, seconds until one comes back (finding a player gives all of them back), pause between shots, how far a shot misses without aiming
  guns: 1, // how quickly guns appear in FINDERS KEEPERS
  range: Infinity, shot: 1, // how far a shot flies in pixels, how fast (1 = as in the other games)
  draw: .22, hide: 1.1, fear: 190, // seconds to draw the gun, how long it stays in the hand afterwards, how far around a shot people are frightened
  find: 6, late: 75, few: 12, after: 4.5, // seconds to find yourself, until the crowd gets smaller, how many stay in the end, seconds the result is shown
};
// The sliders on the settings screen of SNEAK, for all its kinds: name, what it says below, from, to, step, start, how it is written, what it sets.
// The start values must be those of SNEAK and SKIND. Whatever changes how people walk is the same for players and strangers.
const PC = v => v + '%', SNEAK0 = { ...SNEAK };
const TUNE = {
  people: ['PEOPLE IN THE CROWD', 'STRANGERS IN THE PICTURE. MORE PEOPLE HIDE YOU BETTER', 10, 100, 5, 40, v => v, v => { SNEAK.people = v }],
  react: ['CROWD REACTION', 'HOW MANY RUN FROM A SHOT, AND HOW FAST THE CROWD REACTS TO EVERYTHING', 25, 200, 25, 100, PC, v => { SNEAK.react = v / 100 }],
  fear: ['SCARE DISTANCE', 'HOW FAR AWAY PEOPLE ARE FRIGHTENED BY A SHOT', 0, 60, 4, 24, v => v ? v + ' M' : 'NOBODY', v => { SNEAK.fear = v === 24 ? SNEAK0.fear : v * 8 }],
  walk: ['WALKING SPEED', 'FOR EVERYBODY, SO THAT IT GIVES NOBODY AWAY. THE PICTURE KEEPS UP', 60, 200, 10, 100, PC, v => { for (const k of ['walk', 'run', 'duck']) SNEAK[k] = SNEAK0[k] * v / 100 }],
  scroll: ['PICTURE SPEED', 'HOW FAST THE PICTURE MOVES RIGHT, COMPARED TO WALKING', 40, 160, 10, 100, PC, v => { SNEAK.scroll = SNEAK0.scroll * v / 100 * SNEAK.walk / SNEAK0.walk }], // after walk
  bullets: ['BULLETS', 'AT THE START, AND THE MOST YOU CAN CARRY. GUNS YOU PICK UP GET MORE OR FEWER TOO', 1, 12, 1, 6, v => v, v => { SNEAK.bullets = v }],
  race: ['BULLETS IN A RACE', 'FOR THE WHOLE RACE', 1, 12, 1, 5, v => v, v => { SKIND.race.bullets = v }],
  refill: ['NEW BULLET AFTER', 'ONE BULLET COMES BACK EACH TIME. NEVER IN A RACE OR IN FINDERS KEEPERS', 1, 21, 1, 7, v => v > 20 ? 'NEVER' : v + ' S', v => { SNEAK.refill = v > 20 ? Infinity : v }],
  range: ['SHOT DISTANCE', 'HOW FAR A BULLET FLIES. THE PICTURE IS 72 M WIDE', 16, 72, 4, 72, v => v > 71 ? 'NO LIMIT' : v + ' M', v => { SNEAK.range = v > 71 ? Infinity : v * 8 }],
  guns: ['GUNS ON THE STREET', 'HOW QUICKLY NEW ONES APPEAR IN FINDERS KEEPERS', 50, 200, 25, 100, PC, v => { SNEAK.guns = v / 100 }],
  shot: ['BULLET SPEED', 'SLOW BULLETS CAN BE DODGED', 30, 150, 10, 100, PC, v => { SNEAK.shot = v / 100 }],
};
// The kinds of SNEAK (sneakmodes.js). Times in seconds, lengths in pixels, [from, to] = by lot in between
const SKIND = {
  roadblocks: { every: [290, 370], gap: 30 }, // how far apart, how wide a gap is
  errands: { stay: .8, told: 2.5 }, // how long to stand at a stand, how much later the others see it on your list
  cold: { reach: 50, push: 1.5, blind: .25 }, // from how far away people avoid a player, how strongly, how many of them notice nothing
  searchlight: { wide: 62, deep: 36 },
  speaker: { pause: [3, 6], hold: [2, 3], lag: [.15, .75], deaf: .07 }, // between two orders, how long one lasts, how late people obey, how many never do
  trigger: { guns: 6, pause: [5, 13], wait: .8, err: .13 }, // how many strangers carry a gun, between their shots, how long they aim, how far they miss
  glitch: .7, // how much of the time something is wrong with somebody
  raid: { pause: 2.3, fast: 1, fall: 1.6, wide: 36, deep: 22 }, // between two bombs at the start and after a minute, how long one falls, how far it reaches
  race: { far: 680, start: 170, bullets: 5 }, // where the finish line is, how wide the strip on the left is where everybody starts, bullets for the whole race
  finders: { every: [2, 4.5], most: 6, grow: .9, reach: 8, told: 2.5, punch: 20, rest: .6, hunt: 100 }, // between two new guns, how many lie in the picture at most, how long one takes to appear, how close somebody has to walk, how much later the screen shows it. How far a punch reaches, the pause after it, from how far away a bot goes for somebody
};
// The guns lying around in FINDERS KEEPERS. One hit is enough with all of them, so they differ in how they are fired. They look and sound as in ARSENAL.
// mag bullets, cd pause, err spread, range in pixels, draw seconds until it is in the hand, burst shots in one pull, pellets at once, through = how many people one bullet goes through,
// jump = how far it leaps to one more person, boom = [wide, deep] of the explosion, loud = how far it scares people (1 = as usual)
const SGUNS = [
  { id: 'pistol', mag: 6, cd: .4, err: .07, range: 900, draw: .22 },
  { id: 'epistol', mag: 4, cd: .5, err: .06, range: 420, draw: .16, loud: .25 }, // the quiet one
  { id: 'revolver', mag: 4, cd: .7, err: .05, range: 700, draw: .25, through: 1, loud: 1.4 },
  { id: 'smg', mag: 16, cd: .55, err: .13, range: 260, draw: .25, burst: 4 },
  { id: 'hornet', mag: 15, cd: .7, err: .1, range: 320, draw: .22, burst: 5 },
  { id: 'shotgun', mag: 3, cd: .9, err: .06, range: 150, draw: .35, pellets: 6, fan: .2, loud: 1.3 },
  { id: 'burst', mag: 9, cd: .7, err: .05, range: 800, draw: .35, burst: 3 },
  { id: 'dmr', mag: 4, cd: .7, err: .015, range: 1200, draw: .4 },
  { id: 'rifle', mag: 2, cd: 1.2, err: .02, range: 1200, draw: .5, through: 3, loud: 1.6 },
  { id: 'tesla', mag: 4, cd: .7, err: .05, range: 340, draw: .35, jump: 46 },
  { id: 'mini', mag: 36, cd: .9, err: .16, range: 420, draw: .8, burst: 12, loud: 1.4 },
  { id: 'thump', mag: 2, cd: 1, err: .05, range: 230, draw: .4, boom: [40, 25], loud: 1.4 },
  { id: 'rocket', mag: 1, cd: 1, err: .03, range: 1200, draw: .6, boom: [56, 34], loud: 1.8 },
];
// Every gun of the arcade. Each game draws as many as it has levels by lot. The numbers replace those of the Guns app for this mode only.
// range in pixels, burst = shots in one pull, boom = radius of the explosion, drop = how fast it falls, slow = how fast you walk with it
const ARSENAL = [
  { id: 'pistol', name: 'PULSE PISTOL', dmg: 13, cd: .2, mag: 12, reload: 1, range: 760, spr: 1 },
  { id: 'revolver', name: 'MAGNUM REVOLVER', dmg: 32, cd: .48, mag: 6, reload: 1.5, range: 860, spr: 1 },
  { id: 'epistol', name: 'EMPIRE SIDEARM', dmg: 17, cd: .24, mag: 10, reload: 1.1, range: 760, spr: 1 },
  { id: 'smg', name: 'VIPER SMG', dmg: 8, cd: .07, mag: 28, reload: 1.4, range: 520, spr: 1 },
  { id: 'shotgun', name: 'SCATTERGUN', dmg: 10, cd: .75, mag: 5, reload: 1.7, range: 330, spr: 1 },
  { id: 'tesla', name: 'ARC RIFLE', dmg: 7, cd: .08, mag: 36, reload: 1.7, range: 700, spr: 1 },
  { id: 'erifle', name: 'EMPIRE RIFLE', dmg: 13, cd: .13, mag: 24, reload: 1.8, range: 900, spr: 1 },
  { id: 'burst', name: 'TRIDENT CARBINE', dmg: 14, cd: .5, mag: 24, reload: 1.6, range: 950, spr: 1, burst: 3 },
  { id: 'rifle', name: 'CASCADE RIFLE', dmg: 60, cd: 1.15, mag: 4, reload: 2, range: 1700, spr: 1 },
  { id: 'hunt', name: 'HUNTING RIFLE', dmg: 80, cd: 1.6, mag: 3, reload: 2.4, range: 2000, spr: 1 },
  { id: 'mini', name: 'HAILSTORM', dmg: 6, cd: .045, mag: 90, reload: 3, range: 640, spr: 1, slow: .6 },
  { id: 'thump', name: 'THUMPER', dmg: 70, cd: .9, mag: 4, reload: 2.1, range: 900, spr: 1, boom: 52, drop: 260 },
  { id: 'dmr', name: 'LONGSIGHT RIFLE', dmg: 11, cd: .17, mag: 20, reload: 1.7, range: 1500, spr: 1 }, // the accurate one: hits exactly where it points, a little slower and weaker than the Empire Rifle
  { id: 'hornet', name: 'HORNET', dmg: 10, cd: .55, mag: 25, reload: 1.5, range: 620, spr: 1, burst: 5 },
  { id: 'rocket', name: 'ROCKET LAUNCHER', dmg: 100, cd: .5, mag: 1, reload: 1.7, range: 1500, spr: 1, boom: 68, trail: 1, slow: .85 },
], BLADE = { id: 'knife', name: 'KNIFE', dmg: 45, cd: .34, mag: 0, reload: 0, range: 38, spr: 0 },
  STARTER = { id: 'ranger', name: 'RANGER RIFLE', dmg: 11, cd: .45, mag: 5, reload: 1, range: 760, spr: 1 }; // weak on purpose, the upgrades make it good: slow, five shots, not accurate (see arsenal.js)
const HIDDEN = { ...ARSENAL[0], name: 'HIDDEN PISTOL' }; // the gun of SNEAK: one hit is enough there, its other numbers are in SNEAK
// The upgrades of ROUNDS: name, what is good, what is bad about it, what it changes. s starts as 1 for everything that is multiplied:
// dmg, rate (shots a second), mag, load (time to reload), err (how far shots miss), size, run, fast (speed of the shots). Added: rounds, armor, hp, shots, boom, heal.
// The other names are the special ones, see perks.js. A 1 at the end: it can be had only once, because a second one would do nothing. All others stack.
// The last 17 are modeled on cards of the Steam game ROUNDS, sources in ../upgrades/SOURCES.md. ../upgrades/ has the same upgrades with the numbers of the main game
const UPGRADES = [
  ['STEADY HANDS', '60% LESS SPREAD', '', s => { s.err *= .4 }],
  ['SNIPER BARREL', '85% LESS SPREAD, 40% MORE DAMAGE', '10% SLOWER FIRE', s => { s.err *= .15; s.dmg *= 1.4; s.rate *= .9 }],
  ['HOLLOW POINTS', '60% MORE DAMAGE', '', s => { s.dmg *= 1.6 }],
  ['HEAVY ROUNDS', 'TWICE THE DAMAGE', '15% SLOWER FIRE', s => { s.dmg *= 2; s.rate *= .85 }],
  ['GLASS CANNON', 'THREE TIMES THE DAMAGE', '20 LESS HEALTH', s => { s.dmg *= 3; s.hp -= 20 }],
  ['LIGHT TRIGGER', '50% FASTER FIRE', '', s => { s.rate *= 1.5 }],
  ['HAIR TRIGGER', 'TWICE AS FAST FIRE', '15% MORE SPREAD', s => { s.rate *= 2; s.err *= 1.15 }],
  ['BULLET HOSE', '3 TIMES AS FAST FIRE, 5 MORE ROUNDS', '25% LESS DAMAGE', s => { s.rate *= 3; s.rounds += 5; s.dmg *= .75 }],
  ['BIG MAGAZINE', '8 MORE ROUNDS', '', s => { s.rounds += 8 }],
  ['DRUM MAGAZINE', '3 TIMES THE ROUNDS', '15% SLOWER RELOAD', s => { s.mag *= 3; s.load *= 1.15 }],
  ['QUICK HANDS', '55% FASTER RELOAD', '', s => { s.load *= .45 }],
  ['SPEED LOADER', '75% FASTER RELOAD, 25% FASTER FIRE', '1 FEWER ROUND', s => { s.load *= .25; s.rate *= 1.25; s.rounds -= 1 }],
  ['PADDED VEST', '45 ARMOR', '', s => { s.armor += 45 }],
  ['PLATE ARMOR', '90 ARMOR', '8% SLOWER WALK', s => { s.armor += 90; s.run *= .92 }],
  ['JUGGERNAUT', '60 ARMOR, 60 HEALTH', '12% BIGGER', s => { s.armor += 60; s.hp += 60; s.size *= 1.12 }],
  ['SMALL FRAME', '22% SMALLER, 10% FASTER WALK', '', s => { s.size *= .78; s.run *= 1.1 }],
  ['POCKET SIZE', '40% SMALLER, 15% FASTER WALK', '10 LESS HEALTH', s => { s.size *= .6; s.run *= 1.15; s.hp -= 10 }],
  ['TWIN BARREL', '2 MORE BULLETS A SHOT', '25% LESS DAMAGE EACH', s => { s.shots += 2; s.dmg *= .75 }],
  ['BURST KIT', 'THREE SHOTS A PULL, 4 MORE ROUNDS', 'SHORT PAUSE AFTER IT', s => { s.burst = 3; s.rounds += 4 }, 1],
  ['EXPLOSIVE TIPS', 'BIG EXPLOSIONS, 30% MORE DAMAGE', '15% SLOWER FIRE', s => { s.boom += 44; s.dmg *= 1.3; s.rate *= .85 }],
  ['LIFE DRAIN', 'HEALS 60% OF YOUR DAMAGE', '', s => { s.heal += .6 }],
  ['RUNNING SHOES', '35% FASTER ON FOOT', '', s => { s.run *= 1.35 }],
  ['VENOM ROUNDS', 'POISON: 120% MORE OVER 3 SECONDS', '', s => { s.poison += 1.2 }],
  ['COLD ROUNDS', 'HITS SLOW BY 60% FOR 3 SECONDS', '', s => { s.cold = 3 }, 1],
  ['STUN ROUNDS', '1 HIT IN 3 STUNS', '', s => { s.stun += 1 / 3 }],
  ['SCAVENGER', 'A HIT GIVES 2 ROUNDS BACK', '', s => { s.refill = 2 }, 1],
  ['GROWING SHOTS', 'UP TO 3 TIMES THE DAMAGE FAR AWAY', '', s => { s.grow += 2 }],
  ['SMART ROUNDS', 'SHOTS TURN SHARPLY TOWARD ENEMIES', '10% SLOWER FIRE', s => { s.home = 1; s.rate *= .9 }, 1],
  ['RUBBER ROUNDS', '3 BOUNCES, 60% MORE DAMAGE', '10% SLOWER RELOAD, CAN HIT YOU TOO', s => { s.bounce += 3; s.dmg *= 1.6; s.load *= 1.1 }],
  ['TRICK SHOT', '3 BOUNCES, EACH DOUBLES THE DAMAGE', 'CAN HIT YOU TOO', s => { s.bounce += 3; s.trick += 1 }],
  ['BANK SHOT', '2 BOUNCES, EACH FLIES AT AN ENEMY', 'CAN HIT YOU TOO', s => { s.bounce += 2; s.bank = 1 }, 1],
  ['HIGH VELOCITY', 'SHOTS 2X AS FAST, 40% MORE DAMAGE', '', s => { s.fast = 2; s.dmg *= 1.4 }, 1],
  ['BIG CALIBER', '3 TIMES THE DAMAGE', '1 FEWER ROUND, 20% SLOWER RELOAD', s => { s.dmg *= 3; s.rounds -= 1; s.load *= 1.2 }],
  ['SECOND LIFE', 'GET UP AGAIN WITH FULL HEALTH, ONCE', '', s => { s.again = 1 }, 1],
  ['SLOW BLEED', '40 HEALTH, DAMAGE TAKES 4 SECONDS', '', s => { s.late = 4; s.hp += 40 }, 1],
  ['ADRENALINE', 'A HIT: 60% LESS DAMAGE TAKEN, 3 S', '', s => { s.nerve = .6 }, 1],
  ['BLOOD RUSH', 'A HIT: 70% FASTER ON FOOT, 3 S', '', s => { s.rush = .7 }, 1],
  ['UNTOUCHED', 'HALF DAMAGE ABOVE HALF HEALTH', '', s => { s.clean = .5 }, 1],
  ['LIFE LEECH', 'DRAINS ENEMIES WITHIN 12 M', '', s => { s.leech += 12 }],
];
const PCOL = ['#38e8ff', '#ff4fa8', '#ffb02e', '#5cf07a'];
// what can be chosen before the game starts. The clothes, hair and colors are those of the Characters app
const ARMS = [null, 'scrap', 'bronze', 'steel', 'carbon', 'titan'], SKINN = ['LIGHT', 'PALE', 'TAN', 'BROWN', 'DARK'], EYEC = ['#24222e', '#2a5ab0', '#2a7a4a', '#c02040', '#20e8ff'];
const COLN = ['GREY', 'NAVY', 'PURPLE', 'TEAL', 'WINE', 'RUST', 'OLIVE', 'GREEN', 'WHITE'], TRN = ['BLACK', 'NAVY', 'PLUM', 'GREEN', 'BROWN', 'GREY'], SHN = ['GREY', 'BLACK', 'PINK', 'CYAN', 'GOLD'], NEN = ['VIOLET', 'CYAN', 'PINK', 'GREEN', 'AMBER', 'RED'];
