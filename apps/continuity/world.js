// Stand-ins for the Continuity page, and what it works out from the game's own lists. Nothing in this file goes into the demo.
const T = 16, GY = 30, VW = 384, OW = 1700, HMX = 1532, spawnApt = () => {};
// where each scene stands on the map: column and row. A new scene without a place goes to the bottom row.
const MAP = { 25: [0, 0], 24: [1, 0], 23: [2, 0], 21: [3, 0], 20: [4, 0], 22: [5, 1], 19: [3, 1], 18: [4, 2], 17: [5, 2.6], 5: [6, 3.2], 4: [6, 2.2], 3: [7, 1], 0: [9, 1], 1: [10, 1], 2: [11, 1], 11: [8, 2.2], 15: [8, 3.4], 14: [10, 3.5], 10: [10, 2.5], 16: [8, 0], 8: [7, 4.4], 6: [8, 5], 7: [9, 4.4], 9: [10, 4.4], 12: [10, 0], 13: [11, 0] };
const COLOR = { 'Walk or fly on': '#5ac8ff', Road: '#ffffff', Highway: '#ffb03a', Crossing: '#54f08c', Alley: '#ff4fb0', Bridge: '#a48cff', 'Fenced off': '#8a86a8' };
const len = s => SEC[s].x1 - SEC[s].x0, metres = tiles => Math.round(tiles * T / 8);

// every way, with the tile where it starts and the tile where you come out: {a, ax, b, bx, how}
function ways() {
  const L = [], add = (a, ax, b, bx, how) => { if (!L.some(q => q.a === a && q.b === b && Math.abs(q.ax - ax) < 9 && Math.abs(q.bx - bx) < 9 || q.a === b && q.b === a && Math.abs(q.ax - bx) < 9 && Math.abs(q.bx - ax) < 9)) L.push({ a, ax, b, bx, how }) }, tile = (s, x) => Math.round(x / T - SEC[s].x0);
  // these four are written out in linkTick (walk.js), not in a list
  add(0, len(0), 1, 0, 'Walk or fly on'); add(1, len(1), 2, 0, 'Walk or fly on'); add(0, 0, 3, len(3), 'Bridge'); add(3, 0, 22, len(22), 'Highway');
  for (const e of ALE) if (e.to) add(e.s, tile(e.s, e.x), e.to.s, tile(e.to.s, e.to.x), e.xc ? 'Crossing' : e.to.d === 'lr' ? 'Road' : 'Alley'); else L.push({ a: e.s, ax: tile(e.s, e.x), b: null, how: 'Fenced off' });
  for (const k in ENDS) { const e = ENDS[k], a = parseInt(k), ax = k.endsWith('+') ? len(a) : 0;
    if (Array.isArray(e)) add(a, ax, e[0], e[1] > 0 ? len(e[0]) : 0, 'Road'); else if (e.hw >= 0) add(a, ax, 22, tile(22, HEX[e.hw].cx), 'Highway'); else if (e.hw === -1) add(a, ax, 22, 0, 'Highway') }
  return L;
}
// the named places of a scene: houses from Landscape, and the list of the developer menu
const spots = s => [...(POOL.landscape.scenes[s]?.houses || '').split('|').filter(Boolean).map(q => { const i = q.indexOf(' '); return { x: +q.slice(0, i), name: q.slice(i + 1) } }), ...DVL().filter(q => q[1] === s && !q[3]).map(q => ({ x: Math.round(q[2]), name: q[0], place: 1 }))].sort((a, b) => a.x - b.x);
// --- what Continuity shares with the other apps (apps/pool/continuity.json) ---
const SHARE = () => ({ scenes: SEC.map((s, i) => ({ name: s.n, tiles: len(i) })), ways: ways().map(q => ({ from: q.a, at: q.ax, to: q.b, out: q.bx, how: q.how })) });
