// The guns that exist only in the arcade: how they look. Letters are the colors of ACOL, gx gy = the grip, f = the front hand, m = the muzzle, l = the laser.
Object.assign(GUNART, {
  smg: { g: ['....AAAAAAA.....', 'AAAABCCCCCCBAAAA', 'A..ABBZBZBBBBBBA', 'A..ABBBBBBBAAAA.', 'AAAAABAABEA.DDV.', '.....BA.AEA.....', '.....AA.AEA.....', '........AAA.....'], gx: 5, gy: 5, f: [12, 4], m: [16, 2], l: [14, 4] },
  burst: { g: ['.....AAAAAAA..........', '.....ACTTTBA..........', 'AAA.AAAAAAAAAAAAAAA...', 'ABBABBBCCCCCCBBBBBAAAA', 'ABBBBBBBTBTBTBBBBBBCCA', 'ABBAAABAABBAAAAAAAAAAA', 'AAA..BA.AEEA.DDDV.....', '.....AA.AEEA..........', '........AAAA..........'], gx: 5, gy: 6, f: [14, 5], m: [22, 4], l: [16, 6] },
  mini: { g: ['....AAAAAA.............', '...A......A............', '.AAAAAAAAAAAAAAAAAAAAAA', 'AABBBBBBBBAACCCCCCCCCCA', 'ABBTTTTBBBBAAAAAAAAAAAA', 'ABBBBBBBBBBACCCCCCCCCCA', 'AAABAAABBBAAAAAAAAAAAAA', '..BA..AEEEEA...........', '..AA..AEEEEA...........', '......AAAAAA...........'], gx: 2, gy: 7, f: [12, 6], m: [23, 4], l: [18, 6] },
  thump: { g: ['....AA...AAAAAAAAA..', 'AAA.AAAAAAECCCCCCAAA', 'ABBABBBBBAEBBBBBBAZA', 'ABBBBBBBBAEBBBBBBAZA', 'AAAABAAAAEEAAAAAAAAA', '....BA.AEEA.DDV.....', '....AA..AA..........'], gx: 4, gy: 5, f: [12, 4], m: [20, 2], l: [14, 5] },
  rocket: { g: ['.........AAA............', 'AA.......ATA.......AAA..', 'ACAAAAAAAAAAAAAAAAAABBZA', 'ABBBCCCCCCCCCCCCCCABBZZZ', 'ABBBBBBBZZBBBBBBBBABBZZZ', 'ABAAAAAAAAAAAAAAAAAABBZA', 'AA....BA.....BA....AAA..', '......BA.....BA.........', '......AA.....AA.........'], gx: 7, gy: 6, f: [14, 6], m: [24, 3], l: [16, 6] },
});
Object.assign(WEAP, {
  hunt: { ...WEAP.hunt, acc: .05, kickI: .4 },
  smg: { speed: 640, bloom: .04, maxB: .3, base: 0, pellets: 1, col: '#ffb040', shell: 1, acc: .11, kickI: .05 },
  burst: { speed: 860, bloom: .03, maxB: .2, base: 0, pellets: 1, col: '#5aa8ff', shell: 3, acc: .07, kickI: .08 },
  mini: { speed: 760, bloom: .02, maxB: .2, base: .03, pellets: 1, col: '#ffb040', shell: 3, acc: .12, kickI: .03 },
  thump: { speed: 300, bloom: .1, maxB: .2, base: 0, pellets: 1, col: '#ff8a30', flash: .1, shell: 2, acc: .05, kickI: .5 },
  rocket: { speed: 400, bloom: .1, maxB: .2, base: 0, pellets: 1, col: '#ff8a30', flash: .14, shell: 2, acc: .04, kickI: .6 },
});
for (const id of ['smg', 'burst', 'mini', 'thump', 'rocket']) { const G = GUNART[id], w = WEAP[id]; w.grid = G.g.map(r => '......' + r); w.grid.gun = G; w.muzzle = G.m[0] - G.gx + 5 }

// --- the path of a game: guns drawn by lot, the same for everybody, and the knife at the end ---
const LADDER = [], GUN = [];
function rollPath() {
  const M = mode(), pool = ARSENAL.filter(q => q.id !== M.always), L = ARSENAL.filter(q => q.id === M.always); while (L.length < M.levels - 1) L.push(...pool.splice(Math.random() * pool.length | 0, 1)); L.sort(() => Math.random() - .5); L.push(BLADE);
  LADDER.splice(0, LADDER.length, ...L); GUN.splice(0, GUN.length, ...L.map(q => { const w = WEAP[q.id]; return q === BLADE ? { ...w, ...q, knife: 1, grid: null } : { ...w, ...q, life: q.range / w.speed, nameUp: q.name } }));
}
