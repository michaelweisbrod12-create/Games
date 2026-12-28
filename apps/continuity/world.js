// Stand-ins for the Continuity page, and what it works out from the game's own lists. Nothing in this file goes into the demo.
const T = 16, GY = 30, VW = 384, OW = 1700, HMX = 1532, spawnApt = () => {};
// for the map on M: you stand in Georgetown, the car is in Downtown
const cv = document.createElement('canvas'), HUDC = cv, g = cv.getContext('2d'), K = {}, UIB = [], OSC = { on: false }, plane = { x: 0 }, pl = { x: 1500 * T, dying: 0 }, CAR = { x: 150 * T, gar: 0 };
let mx = -99, my = -99, aptUI = null, aimMode = 'mouse', paused = false, AT = null, JAM = null, wsOpen = false, shopOpen = null, chestOpen = false, mdown = false, rdown = false, prevUse = false;
cv.width = 768; cv.height = 432; cv.addEventListener('mousemove', e => { const r = cv.getBoundingClientRect(); mx = (e.clientX - r.left) / r.width * VW; my = (e.clientY - r.top) / r.height * 216 });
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
// does the map make sense? Whoever leaves a scene at its left end must arrive at a right end and the other way round, straight on in the
// same row. Alleys and crossings run straight north or south, and a street that goes down leads to a row further south.
function gridCheck() {
  const bad = [], end = (s, x) => x <= 4 ? -1 : x >= len(s) - 4 ? 1 : 0;
  for (const { a, ax, b, bx, how } of ways()) if (b !== null) {
    const ea = end(a, ax), eb = end(b, bx), [ra] = WMAP[a], [rb] = WMAP[b], dx = Math.abs(mapCol(a, ax) - mapCol(b, bx)), name = `${SEC[a].n} to ${SEC[b].n}`;
    if (a === 22 || b === 22) { if (ea && ea === eb) bad.push(name + ': turns you around'); if (ea && eb && (ra !== rb || dx > .05)) bad.push(name + ': not side by side'); else if (!(ea && eb) && dx > .8) bad.push(name + ': exit too far away'); continue }
    if (ra === rb) { if (ea !== -eb || !ea) bad.push(name + ': turns you around'); if (dx > .05) bad.push(name + ': not side by side') } else if (dx > .1) bad.push(name + ': not straight north or south, ' + dx.toFixed(2));
  }
  for (const e of ALE) if (e.to && Math.sign(WMAP[e.to.s][0] - WMAP[e.s][0]) !== (e.d === 'dn' ? 1 : -1)) bad.push(`${SEC[e.s].n} to ${SEC[e.to.s].n}: goes ${e.d}, but the map says otherwise`);
  return bad;
}
// the named places of a scene: houses from Landscape, and the list of the developer menu
const spots = s => [...(POOL.landscape.scenes[s]?.houses || '').split('|').filter(Boolean).map(q => { const i = q.indexOf(' '); return { x: +q.slice(0, i), name: q.slice(i + 1) } }), ...DVL().filter(q => q[1] === s && !q[3]).map(q => ({ x: Math.round(q[2]), name: q[0], place: 1 }))].sort((a, b) => a.x - b.x);
// --- what Continuity shares with the other apps (apps/pool/continuity.json) ---
const SHARE = () => ({ scenes: SEC.map((s, i) => ({ name: s.n, tiles: len(i) })), ways: ways().map(q => ({ from: q.a, at: q.ax, to: q.b, out: q.bx, how: q.how })) });
