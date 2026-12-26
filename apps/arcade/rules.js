// Every number of the arcade mode. Change the game here first.
const RULE = {
  hp: 80, zones: { head: 2, body: 1, legs: .6 }, // damage counts this many times
  jump: 372, gravity: 725, walk: 84, run: 146, aimWalk: 50, duck: 40, knifeRun: 176, // pixels a second, 8 pixels = 1 metre
  hurry: 75, hurryLoss: 4, // after this many seconds everybody loses health, so that no match lasts for ever
  countdown: 2.4, after: 4.2, knife: 45, knifeCd: .34,
  line: 9, lineKnife: 14, // a shot stays in the lane of the shooter and hits whoever is this close to it, in pixels
};
// The four ways to play. The last level is always the knife, and what takes a level up there wins the game.
// MATCHES: the last one standing goes up. CONTINUOUS: everybody comes back all the time, `up` kills go one level up, `down` deaths in a row without a kill one level down.
// ROUNDS: everybody has the STARTER. The last one standing gets a point, `points` points win a round, `rounds` rounds win the game. After a round all others choose one of `cards` upgrades, within `think` seconds
const MODES = [{ name: 'MATCHES', levels: 5 }, { name: 'CONTINUOUS', levels: 10, on: 1, up: 3, down: 3, respawn: 2, safe: 1.6, rebuild: 25, always: 'rocket', newMap: 180 },
  { name: 'ROUNDS', levels: 1, rounds: 5, points: 2, cards: 3, think: 25 },
  { name: 'SNEAK', levels: 1, sneak: 1, goal: 5 }]; // seconds: until coming back, safe after that, until a broken obstacle stands again, until ALL MAPS changes the map
// SNEAK: hidden in a crowd that walks along a street, while the picture keeps moving to the right. The last one who was not found wins the round, `goal` rounds win the game.
const SNEAK = {
  zoom: 1.5, scroll: 17, // the picture always shows 384 * zoom pixels of the street and moves this many pixels a second
  crowd: 42, doubles: 5, // people in the picture, players too, and how many strangers look exactly like each player
  walk: 40, run: 92, duck: 20, // pixels a second, for players and strangers alike
  bullets: 6, refill: 7, cd: .45, err: .07, // bullets, seconds until one comes back (finding a player gives all of them back), pause between shots, how far a shot misses without aiming
  draw: .22, hide: 1.1, fear: 190, // seconds to draw the gun, how long it stays in the hand afterwards, how far around a shot people are frightened
  find: 6, late: 75, few: 12, after: 4.5, // seconds to find yourself, until the crowd gets smaller, how many stay in the end, seconds the result is shown
};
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
  STARTER = { id: 'ranger', name: 'RANGER RIFLE', dmg: 13, cd: .2, mag: 12, reload: 1, range: 760, spr: 1 }; // the Pulse Pistol as a rifle, only less accurate (see arsenal.js)
const HIDDEN = { ...ARSENAL[0], name: 'HIDDEN PISTOL' }; // the gun of SNEAK: one hit is enough there, its other numbers are in SNEAK
// The upgrades of ROUNDS: name, what is good, what is bad about it, what it changes. s starts as 1 for everything that is multiplied:
// dmg, rate (shots a second), mag, load (time to reload), err (how far shots miss), size, run. Added: rounds, armor, hp, shots, boom, heal
const UPGRADES = [
  ['STEADY HANDS', '35% LESS SPREAD', '', s => { s.err *= .65 }],
  ['SNIPER BARREL', '60% LESS SPREAD', '20% SLOWER FIRE', s => { s.err *= .4; s.rate *= .8 }],
  ['HOLLOW POINTS', '25% MORE DAMAGE', '', s => { s.dmg *= 1.25 }],
  ['HEAVY ROUNDS', '50% MORE DAMAGE', '20% SLOWER FIRE', s => { s.dmg *= 1.5; s.rate *= .8 }],
  ['GLASS CANNON', '80% MORE DAMAGE', '25 LESS HEALTH', s => { s.dmg *= 1.8; s.hp -= 25 }],
  ['LIGHT TRIGGER', '20% FASTER FIRE', '', s => { s.rate *= 1.2 }],
  ['HAIR TRIGGER', '45% FASTER FIRE', '30% MORE SPREAD', s => { s.rate *= 1.45; s.err *= 1.3 }],
  ['BULLET HOSE', '80% FASTER FIRE', '25% LESS DAMAGE', s => { s.rate *= 1.8; s.dmg *= .75 }],
  ['BIG MAGAZINE', '6 MORE ROUNDS', '', s => { s.rounds += 6 }],
  ['DRUM MAGAZINE', 'TWICE THE ROUNDS', '35% SLOWER RELOAD', s => { s.mag *= 2; s.load *= 1.35 }],
  ['QUICK HANDS', '30% FASTER RELOAD', '', s => { s.load *= .7 }],
  ['SPEED LOADER', '55% FASTER RELOAD', '3 FEWER ROUNDS', s => { s.load *= .45; s.rounds -= 3 }],
  ['PADDED VEST', '20 ARMOR', '', s => { s.armor += 20 }],
  ['PLATE ARMOR', '45 ARMOR', '12% SLOWER WALK', s => { s.armor += 45; s.run *= .88 }],
  ['JUGGERNAUT', '35 ARMOR, 30 HEALTH', '15% BIGGER', s => { s.armor += 35; s.hp += 30; s.size *= 1.15 }],
  ['SMALL FRAME', '12% SMALLER', '', s => { s.size *= .88 }],
  ['POCKET SIZE', '28% SMALLER', '15 LESS HEALTH', s => { s.size *= .72; s.hp -= 15 }],
  ['TWIN BARREL', 'ONE MORE BULLET A SHOT', '35% LESS DAMAGE EACH', s => { s.shots++; s.dmg *= .65 }],
  ['BURST KIT', 'THREE SHOTS A PULL', 'LONG PAUSE AFTER IT', s => { s.burst = 3 }],
  ['EXPLOSIVE TIPS', 'SHOTS EXPLODE', '30% SLOWER FIRE', s => { s.boom += 26; s.rate *= .7 }],
  ['LIFE DRAIN', 'HEALS 25% OF YOUR DAMAGE', '10% LESS DAMAGE', s => { s.heal += .25; s.dmg *= .9 }],
  ['RUNNING SHOES', '15% FASTER ON FOOT', '', s => { s.run *= 1.15 }],
];
const PCOL = ['#38e8ff', '#ff4fa8', '#ffb02e', '#5cf07a'];
// what can be chosen before the game starts. The clothes, hair and colors are those of the Characters app
const ARMS = [null, 'scrap', 'bronze', 'steel', 'carbon', 'titan'], SKINN = ['LIGHT', 'PALE', 'TAN', 'BROWN', 'DARK'], EYEC = ['#24222e', '#2a5ab0', '#2a7a4a', '#c02040', '#20e8ff'];
const COLN = ['GREY', 'NAVY', 'PURPLE', 'TEAL', 'WINE', 'RUST', 'OLIVE', 'GREEN', 'WHITE'], TRN = ['BLACK', 'NAVY', 'PLUM', 'GREEN', 'BROWN', 'GREY'], SHN = ['GREY', 'BLACK', 'PINK', 'CYAN', 'GOLD'], NEN = ['VIOLET', 'CYAN', 'PINK', 'GREEN', 'AMBER', 'RED'];
