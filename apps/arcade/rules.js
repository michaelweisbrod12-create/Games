// Every number of the arcade mode. Change the game here first.
const RULE = {
  hp: 80, zones: { head: 2, body: 1, legs: .6 }, // damage counts this many times
  jump: 372, gravity: 725, walk: 84, run: 146, aimWalk: 50, duck: 40, knifeRun: 176, // pixels a second, 8 pixels = 1 metre
  hurry: 75, hurryLoss: 4, // after this many seconds everybody loses health, so that no match lasts for ever
  countdown: 2.4, after: 4.2, knife: 45, knifeCd: .34,
  line: 9, lineKnife: 14, // a shot stays in the lane of the shooter and hits whoever is this close to it, in pixels
};
// The two ways to play. The last level is always the knife, and what takes a level up there wins the game.
// MATCHES: the last one standing goes up. CONTINUOUS: everybody comes back all the time, `up` kills go one level up, `down` deaths in a row without a kill one level down
const MODES = [{ name: 'MATCHES', levels: 5 }, { name: 'CONTINUOUS', levels: 10, on: 1, up: 3, down: 3, respawn: 2, safe: 1.6, rebuild: 25, always: 'rocket', newMap: 180 }]; // seconds: until coming back, safe after that, until a broken obstacle stands again, until ALL MAPS changes the map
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
  { id: 'rocket', name: 'ROCKET LAUNCHER', dmg: 100, cd: .5, mag: 1, reload: 1.7, range: 1500, spr: 1, boom: 68, trail: 1, slow: .85 },
], BLADE = { id: 'knife', name: 'KNIFE', dmg: 45, cd: .34, mag: 0, reload: 0, range: 38, spr: 0 };
const PCOL = ['#38e8ff', '#ff4fa8', '#ffb02e', '#5cf07a'];
// what can be chosen before the game starts. The clothes, hair and colors are those of the Characters app
const ARMS = [null, 'scrap', 'bronze', 'steel', 'carbon', 'titan'], SKINN = ['LIGHT', 'PALE', 'TAN', 'BROWN', 'DARK'], EYEC = ['#24222e', '#2a5ab0', '#2a7a4a', '#c02040', '#20e8ff'];
const COLN = ['GREY', 'NAVY', 'PURPLE', 'TEAL', 'WINE', 'RUST', 'OLIVE', 'GREEN', 'WHITE'], TRN = ['BLACK', 'NAVY', 'PLUM', 'GREEN', 'BROWN', 'GREY'], SHN = ['GREY', 'BLACK', 'PINK', 'CYAN', 'GOLD'], NEN = ['VIOLET', 'CYAN', 'PINK', 'GREEN', 'AMBER', 'RED'];
