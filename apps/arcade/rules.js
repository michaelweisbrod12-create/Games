// Every number of the arcade mode. Change the game here first.
const RULE = {
  hp: 80, zones: { head: 2, body: 1, legs: .6 }, // damage counts this many times
  jump: 372, gravity: 725, walk: 84, run: 146, aimWalk: 50, duck: 40, knifeRun: 176, // pixels a second, 8 pixels = 1 metre
  hurry: 75, hurryLoss: 4, // after this many seconds everybody loses health, so that no match lasts for ever
  countdown: 2.4, after: 4.2, knife: 45, knifeCd: .34,
  line: 8, lineKnife: 12, // a shot stays in the lane of the shooter and hits whoever is this close to it, in pixels
};
// The five levels of the gun ladder: whoever wins a match goes up one. The last one is the knife, a win with it wins the game.
// The numbers replace those of the Guns app for this mode only. range in pixels.
const LADDER = [
  { id: 'pistol', name: 'PULSE PISTOL', dmg: 13, cd: .2, mag: 12, reload: 1, range: 760, spr: 1 },
  { id: 'shotgun', name: 'SCATTERGUN', dmg: 10, cd: .75, mag: 5, reload: 1.7, range: 330, spr: 1 },
  { id: 'tesla', name: 'ARC RIFLE', dmg: 7, cd: .08, mag: 36, reload: 1.7, range: 700, spr: 1 },
  { id: 'rifle', name: 'CASCADE RIFLE', dmg: 60, cd: 1.15, mag: 4, reload: 2, range: 1700, spr: 1 },
  { id: 'knife', name: 'KNIFE', dmg: 45, cd: .34, mag: 0, reload: 0, range: 38, spr: 0 },
];
const PCOL = ['#38e8ff', '#ff4fa8', '#ffb02e', '#5cf07a'];
// what can be chosen before the game starts. The clothes, hair and colors are those of the Characters app
const ARMS = [null, 'scrap', 'bronze', 'steel', 'carbon', 'titan'], SKINN = ['LIGHT', 'PALE', 'TAN', 'BROWN', 'DARK'], EYEC = ['#24222e', '#2a5ab0', '#2a7a4a', '#c02040', '#20e8ff'];
const COLN = ['GREY', 'NAVY', 'PURPLE', 'TEAL', 'WINE', 'RUST', 'OLIVE', 'GREEN', 'WHITE'], TRN = ['BLACK', 'NAVY', 'PLUM', 'GREEN', 'BROWN', 'GREY'], SHN = ['GREY', 'BLACK', 'PINK', 'CYAN', 'GOLD'], NEN = ['VIOLET', 'CYAN', 'PINK', 'GREEN', 'AMBER', 'RED'];
