// The guns that exist only in the arcade: how they look. Letters are the colors of ACOL, gx gy = the grip, f = the front hand, m = the muzzle, l = the laser.
Object.assign(GUNART, {
  smg: { g: ['....AAAAAAA.....', 'AAAABCCCCCCBAAAA', 'A..ABBZBZBBBBBBA', 'A..ABBBBBBBAAAA.', 'AAAAABAABEA.DDV.', '.....BA.AEA.....', '.....AA.AEA.....', '........AAA.....'], gx: 5, gy: 5, f: [12, 4], m: [16, 2], l: [14, 4] },
  burst: { g: ['.....AAAAAAA..........', '.....ACTTTBA..........', 'AAA.AAAAAAAAAAAAAAA...', 'ABBABBBCCCCCCBBBBBAAAA', 'ABBBBBBBTBTBTBBBBBBCCA', 'ABBAAABAABBAAAAAAAAAAA', 'AAA..BA.AEEA.DDDV.....', '.....AA.AEEA..........', '........AAAA..........'], gx: 5, gy: 6, f: [14, 5], m: [22, 4], l: [16, 6] },
  mini: { g: ['....AAAAAA.............', '...A......A............', '.AAAAAAAAAAAAAAAAAAAAAA', 'AABBBBBBBBAACCCCCCCCCCA', 'ABBTTTTBBBBAAAAAAAAAAAA', 'ABBBBBBBBBBACCCCCCCCCCA', 'AAABAAABBBAAAAAAAAAAAAA', '..BA..AEEEEA...........', '..AA..AEEEEA...........', '......AAAAAA...........'], gx: 2, gy: 7, f: [12, 6], m: [23, 4], l: [18, 6] },
  thump: { g: ['....AA...AAAAAAAAA..', 'AAA.AAAAAAECCCCCCAAA', 'ABBABBBBBAEBBBBBBAZA', 'ABBBBBBBBAEBBBBBBAZA', 'AAAABAAAAEEAAAAAAAAA', '....BA.AEEA.DDV.....', '....AA..AA..........'], gx: 4, gy: 5, f: [12, 4], m: [20, 2], l: [14, 5] },
  rocket: { g: ['.........AAA............', 'AA.......ATA.......AAA..', 'ACAAAAAAAAAAAAAAAAAABBZA', 'ABBBCCCCCCCCCCCCCCABBZZZ', 'ABBBBBBBZZBBBBBBBBABBZZZ', 'ABAAAAAAAAAAAAAAAAAABBZA', 'AA....BA.....BA....AAA..', '......BA.....BA.........', '......AA.....AA.........'], gx: 7, gy: 6, f: [14, 6], m: [24, 3], l: [16, 6] },
  dmr: { g: ['.......AAAAAAAA..............', '.......ATBBBBTA..............', '........AA..AA...............', 'AAA..AAAAAAAAAAAAAAA.........', 'ABBAABCCCCCCCCCCCCCAAAAAAAAAA', 'ABBBBBBBZZBBBBBBBBBCCCCCCCCCA', 'ABBAAABAABBAAAAAAAAAAAAAAAAAA', 'AAA..BA.AEEA.DDDV............', '.....AA.AEEA.................', '........AAAA.................'], gx: 5, gy: 7, f: [15, 6], m: [29, 5], l: [16, 7] },
  hornet: { g: ['..AAAAAAAAAA..', 'AAACCCCCCCCAAA', 'ABBTBTBTBTBBCA', 'ABBBBBBBBBAAAA', '.ABAABAEEA....', '.ABA.AAEEA....', '.AAA..AEEA....', '......AAAA....'], gx: 2, gy: 5, f: [10, 3], m: [14, 2], l: [11, 4] },
  ranger: { g: ['......AA.AA............', 'AAAA..AAAAAAAAAAAA.....', 'ABBBAABCCCCCCCCCCAAAAAA', 'ABZBBBBBBBBZZZZZBBCCCCA', 'ABBBAABAABBAAAAAAAAAAAA', 'AAAA.BA.AEA............', '.....AA.AEA............', '........AAA............'], gx: 5, gy: 5, f: [14, 4], m: [23, 3], l: [16, 4] },
});
Object.assign(WEAP, {
  hunt: { ...WEAP.hunt, acc: .05, kickI: .4 },
  smg: { speed: 640, bloom: .04, maxB: .3, base: 0, pellets: 1, col: '#ffb040', shell: 1, acc: .11, kickI: .05 },
  burst: { speed: 860, bloom: .03, maxB: .2, base: 0, pellets: 1, col: '#5aa8ff', shell: 3, acc: .07, kickI: .08 },
  mini: { speed: 760, bloom: .02, maxB: .2, base: .03, pellets: 1, col: '#ffb040', shell: 3, acc: .12, kickI: .03 },
  thump: { speed: 300, bloom: .1, maxB: .2, base: 0, pellets: 1, col: '#ff8a30', flash: .1, shell: 2, acc: .05, kickI: .5 },
  dmr: { speed: 1000, bloom: .006, maxB: .04, base: 0, pellets: 1, col: '#8affc0', shell: 3, acc: .022, kickI: .03 },
  hornet: { speed: 700, bloom: .025, maxB: .2, base: 0, pellets: 1, col: '#ffd040', shell: 1, acc: .09, kickI: .05 },
  ranger: { speed: 720, bloom: .05, maxB: .3, base: .042, pellets: 1, col: '#ffb040', shell: 3, acc: .2, kickI: .12 },
  rocket: { speed: 400, bloom: .1, maxB: .2, base: 0, pellets: 1, col: '#ff8a30', flash: .14, shell: 2, acc: .04, kickI: .6 },
});
for (const id of ['smg', 'burst', 'mini', 'thump', 'rocket', 'dmr', 'hornet', 'ranger']) { const G = GUNART[id], w = WEAP[id]; w.grid = G.g.map(r => '......' + r); w.grid.gun = G; w.muzzle = G.m[0] - G.gx + 5 }

// --- the path of a game: guns drawn by lot, the same for everybody, and the knife at the end ---
const LADDER = [], GUN = [];
function rollPath() {
  const M = mode(), pool = ARSENAL.filter(q => q.id !== M.always), L = ARSENAL.filter(q => q.id === M.always); while (L.length < M.levels - 1) L.push(...pool.splice(Math.random() * pool.length | 0, 1)); L.sort(() => Math.random() - .5); L.push(M.sneak ? HIDDEN : M.rounds ? STARTER : BLADE);
  LADDER.splice(0, LADDER.length, ...L); GUN.splice(0, GUN.length, ...L.map(q => { const w = WEAP[q.id]; return q === BLADE ? { ...w, ...q, knife: 1, grid: null } : { ...w, ...q, life: q.range / w.speed, nameUp: q.name } }));
}

// the gun of a fighter: everybody's own in ROUNDS, else the one of the level
const gunOfP = p => p.gun || GUN[p.level], gunOf = f => f.p.gun || GUN[f.lv];
// ROUNDS: the gun and the body somebody has with all upgrades so far
function fit(p) {
  const s = { dmg: 1, rate: 1, mag: 1, load: 1, err: 1, size: 1, run: 1, rounds: 0, armor: 0, hp: 0, shots: 0, boom: 0, heal: 0, burst: 0, fast: 1, poison: 0, cold: 0, stun: 0, refill: 0, grow: 0, home: 0, bounce: 0, trick: 0, bank: 0, again: 0, late: 0, nerve: 0, rush: 0, clean: 0, leech: 0 }, w = GUN[0]; for (const i of p.ups) UPGRADES[i][3](s);
  p.gun = { ...w, dmg: w.dmg * s.dmg, cd: Math.max(.04, w.cd / s.rate * (s.burst ? 1.6 : 1)), mag: Math.max(2, Math.round(w.mag * s.mag + s.rounds)), reload: Math.max(.25, w.reload * s.load), spr: s.err, base: w.base * s.err + (s.shots ? .03 : 0), pellets: 1 + s.shots, boom: s.boom || undefined, burst: s.burst, heal: s.heal, speed: w.speed * s.fast };
  for (const k of ['poison', 'cold', 'stun', 'refill', 'grow', 'home', 'bounce', 'trick', 'bank', 'again', 'late', 'nerve', 'rush', 'clean', 'leech']) p.gun[k] = s[k]; // see perks.js
  p.body = { hp: Math.max(25, RULE.hp + s.hp), armor: s.armor, size: clamp(s.size, .5, 1.35), run: clamp(s.run, .6, 1.9) };
}
