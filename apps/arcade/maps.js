// The three maps. A map is 2048 by 1152 pixels plus a grid that knows for every pixel whether it is solid.
// Depth: every floor is DM deep. A lane z runs from 0 (at the wall) to DM (nearest to the camera); everything is drawn z pixels lower.
// Walls and floors reach over the whole depth. So the picture has three parts: BACK = walls behind and tops of the ground,
// SLABS = floors, drawn between the people, FACE = the front of the ground and of walls, always on top.
// Each map says: sky and background layers, shape() = the solid ground, back(c) = painted on the wall behind, front(c) = painted
// on the front, houses = buildings with a front that opens, things = the breakable obstacles (things.js), spawn = four places to start.
const W = 2048, H = 1152, DM = 32, MAT = new Uint8Array(W * H), PLT = new Uint8Array(W * H); // MAT: material, 0 = air. PLT: a floor you can jump up through, 1 = its top, 2 = below that. Nothing can be shot through
const CONC = 1, EARTH = 2, ROCK = 3, STEEL = 4, WOOD = 5;
let MAP = null, BACK = null, FACE = null, SLABS = [];
const matAt = (x, y) => { x |= 0; y |= 0; return x < 0 || x >= W || y >= H ? STEEL : y < 0 ? 0 : MAT[y * W + x] };
const solid = (x, y) => matAt(x, y) > 0 || objAt(x, y) > 0; // obstacles count only in the lane ZO
const pltAt = (x, y) => { x |= 0; y |= 0; return x >= 0 && y >= 0 && x < W && y < H && PLT[y * W + x] === 1 };
const stops = (x, y) => solid(x, y) || y >= 0 && y < H && x >= 0 && x < W && PLT[(y | 0) * W + (x | 0)] > 0; // for shots and sight
const floorAt = (x, y) => solid(x, y) || pltAt(x, y);
const dropTo = (x, y) => { while (y < H && !floorAt(x, y)) y++; return y };

// --- tools for shape() ---
const line = pts => x => { let i = 0; while (i < pts.length - 2 && x > pts[i + 1][0]) i++; const [x0, y0] = pts[i], [x1, y1] = pts[i + 1], u = clamp((x - x0) / (x1 - x0), 0, 1); return y0 + (y1 - y0) * u * u * (3 - 2 * u) };
const straight = pts => x => { let i = 0; while (i < pts.length - 2 && x > pts[i + 1][0]) i++; const [x0, y0] = pts[i], [x1, y1] = pts[i + 1]; return y0 + (y1 - y0) * clamp((x - x0) / (x1 - x0), 0, 1) };
const M = {
  box(m, x, y, w, h) { for (let j = Math.max(0, y | 0); j < Math.min(H, y + h); j++) MAT.fill(m, j * W + Math.max(0, x | 0), j * W + Math.min(W, x + w | 0)) },
  hole(x, y, w, h) { M.box(0, x, y, w, h) },
  ground(m, f) { for (let x = 0; x < W; x++) for (let y = Math.max(0, Math.round(f(x))); y < H; y++) MAT[y * W + x] = m },
  // a passage: its floor follows the points, h high
  tunnel(pts, h, rough = 0) { const f = straight(pts); for (let x = pts[0][0]; x < pts[pts.length - 1][0]; x++) { const y1 = Math.round(f(x)), y0 = y1 - h - (rough ? hsh(x >> 3, 1, 7) % rough : 0); for (let y = y0; y < y1; y++) MAT[y * W + x] = 0 } },
  floor(x, y, w) { PLT.fill(1, y * W + x, y * W + x + w); for (let j = 1; j < 6; j++) PLT.fill(2, (y + j) * W + x, (y + j) * W + x + w); FLOORS.push([x, y, w, 0]) },
  // a solid floor, t thick, that cannot be jumped through
  slab(m, x, y, w, t = 8) { M.box(m, x, y, w, t); FLOORS.push([x, y, w, m]) },
  // a bunker: thick roof, walls with a door on both sides, nothing breaks it
  bunker(m, x, y, w, h, t = 10, door = 56) { M.box(m, x, y - h, w, h); FLOORS.push([x, y - h, w, m]); M.hole(x + t, y - h + t, w - 2 * t, h - t); M.hole(x, y - door, t, door); M.hole(x + w - t, y - door, t, door) },
  // stairs in a shaft that can be jumped up
  shaft(x, y0, y1, w, floors) { M.hole(x, y0, w, y1 - y0); for (const y of floors) M.floor(x, y, w) },
};
let FLOORS = []; // [x, y, width, material of a solid one]
const both = f => { f(x => x, 1); f((x, w = 0) => W - x - w, -1) }; // the same on the left and mirrored on the right

// --- the look of the materials, pixel by pixel. d = how far below the surface ---
const HX = s => { const n = parseInt(s.slice(1), 16); return [n >> 16, n >> 8 & 255, n & 255] }, PAL = o => Object.fromEntries(Object.entries(o).map(([k, v]) => [k, Array.isArray(v) ? v.map(HX) : HX(v)]));
const CP = PAL({ top: ['#8a86c4', '#5c5a8e', '#3d3b66'], a: '#262444', b: '#211f3c', seam: '#17152c', hi: '#302d54', edge: '#0f0d20' });
const EP = { forest: PAL({ top: ['#79ab5a', '#4d8449', '#33603c', '#234232'], a: '#3a2a2c', b: '#312327', seam: '#241a1f', hi: '#4c3836', edge: '#140e12', stone: '#5a5058' }) };
const RP = PAL({ top: ['#ffffff', '#e4ecff', '#b9c6f0', '#8f9cd2'], a: '#4c4f80', b: '#3f4170', seam: '#30315a', hi: '#6468a0', edge: '#17162e' });
const SP = PAL({ top: ['#b9aee0', '#5a5080', '#332c4c'], a: '#2b263f', b: '#241f36', seam: '#120f1e', hi: '#40385e', edge: '#08060e', light: '#a050ff', warn: '#e0b030' });
const WP = PAL({ top: ['#d69a70', '#9a5c46', '#7f4a3c'], a: '#643a35', b: '#4b2c30', seam: '#36212a', hi: '#7f4a3c', edge: '#1a0f14' });
function matColor(m, x, y, d, side, under) {
  const n = hsh(x, y, 3) % 100;
  if (m === CONC) { if (d < 3) return CP.top[d]; if (side) return CP.edge; const by = y / 18 | 0, bx = (x + (by & 1 ? 20 : 0)) % 40; if (y % 18 === 0 || bx === 0) return CP.seam; if (y % 18 === 1 || bx === 1) return CP.hi; return n < 6 ? CP.seam : (hsh((x + (by & 1 ? 20 : 0)) / 40 | 0, by, 5) & 1) ? CP.a : CP.b }
  if (m === EARTH) { const E = EP.forest, q = 5 + hsh(x >> 1, 9, 4) % 5; if (d < q && y > FG0(x) + 16) return d < 2 ? E.stone : E.hi; if (d < q) return E.top[Math.min(3, (d / 2 | 0) + (n < 30 ? 1 : 0))]; if (side) return E.edge; if (hsh(x >> 3, y >> 2, 6) % 23 === 0) return (y & 3) === 0 ? E.hi : E.stone; return n < 8 ? E.hi : n < 20 ? E.seam : hsh(x >> 4, y >> 3, 8) & 1 ? E.a : E.b }
  if (m === ROCK) { const q = 6 + hsh(x >> 2, 9, 4) % 7; if (d < 3 && y > MG0(x) + 16) return RP.top[3 - (d < 1 ? 1 : 0)]; if (d < q && y <= MG0(x) + 16) return RP.top[clamp((d / 3 | 0) + (n < 25 ? 1 : 0), 0, 3)]; if (side) return RP.edge; const v = (x + y * 1.7 + (hsh(x >> 4, y >> 4, 2) % 24)) % 46; return v < 2 ? RP.seam : v < 5 ? RP.hi : v < 24 ? n < 7 ? RP.b : RP.a : n < 7 ? RP.a : RP.b }
  if (m === WOOD) { if (d < 3) return WP.top[d]; if (side) return WP.edge; const v = (y + (hsh(x >> 5, 1, 2) % 3)) % 9; return v === 0 ? WP.seam : v === 1 ? WP.hi : hsh(x >> 3, y, 4) % 9 === 0 ? WP.seam : v < 5 ? WP.a : WP.b }
  if (d < 3) return SP.top[d]; if (side || under) return SP.edge; if (d === 5 || d === 6) return x % 48 < 30 ? SP.light : SP.seam; if (x % 24 === 0 || y % 24 === 0) return SP.seam; if (x % 24 === 1 || y % 24 === 1) return SP.hi; if ((x % 24 === 4 || x % 24 === 21) && (y % 24 === 4 || y % 24 === 21)) return SP.top[1]; return n < 5 ? SP.b : SP.a;
}
// the top of a floor as it is seen from the front, k = how far from the wall
function topColor(m, x, k, out) {
  const n = hsh(x, k, 6) % 100, far = k < 4 ? .72 : k < 7 ? .86 : 1; let c;
  if (m === CONC && out) c = k < 15 ? (x % 26 === 0 || k === 7 ? [74, 71, 118] : n < 6 ? [92, 89, 140] : [104, 100, 156]) : k < 17 ? [160, 156, 214] : k === 17 ? [18, 16, 34] : k === 25 && x % 44 < 22 ? [214, 196, 120] : n < 10 ? [40, 38, 66] : [47, 45, 76];
  else if (m === CONC) c = x % 32 === 0 || k % 11 === 0 ? [58, 55, 96] : ((x / 32 | 0) + (k / 11 | 0)) % 2 ? [82, 78, 130] : [74, 70, 120];
  else if (m === EARTH) c = out ? EP.forest.top[n < 14 ? 0 : n < 50 ? 1 : 2] : n < 12 ? EP.forest.stone : n < 40 ? EP.forest.hi : [88, 66, 62];
  else if (m === ROCK) c = out ? RP.top[n < 60 ? 0 : n < 90 ? 1 : 2] : n < 14 ? RP.hi : n < 26 ? RP.b : [90, 94, 148];
  else if (m === WOOD) c = k % 8 === 0 ? WP.seam : hsh(x >> 5, k >> 3, 2) % 2 ? [150, 98, 74] : [138, 86, 66];
  else c = x % 40 === 0 || k === 16 ? SP.seam : k === 30 ? SP.light : n < 6 ? SP.a : [62, 55, 92];
  return c.map(v => v * far);
}
function paintGround(b, f) { // b = tops of the ground, f = the front, DM lower
  const im = f.createImageData(W, H), D = im.data, ib = b.getImageData(0, 0, W, H), B = ib.data, dep = new Uint16Array(W), seen = new Uint8Array(W);
  for (let y = 0, i = 0; y < H; y++) for (let x = 0; x < W; x++, i++) {
    const m = MAT[i]; if (!m) { dep[x] = 0; continue } const first = y && !MAT[i - W], d = y && MAT[i - W] === m ? dep[x] = dep[x] + 1 : dep[x] = MAT[i - W] ? 9 : 0;
    if (first) { const out = !seen[x] && y <= MAP.line(x) + 3 && !(MAP.inside && MAP.inside(x)); for (let k = 0; k < DM && y + k < H; k++) { const C = topColor(m, x, k, out), j = (i + k * W) * 4; B[j] = C[0]; B[j + 1] = C[1]; B[j + 2] = C[2]; B[j + 3] = 255 } } seen[x] = 1;
    if (y + DM >= H) continue; const C = matColor(m, x, y, d, x > 0 && !MAT[i - 1] || x < W - 1 && !MAT[i + 1], y < H - 1 && !MAT[i + W]), k = d > 40 ? Math.max(.3, 1 - (d - 40) / 160) : .92, j = (i + DM * W) * 4; D[j] = C[0] * k; D[j + 1] = C[1] * k; D[j + 2] = C[2] * k; D[j + 3] = 255;
  }
  b.putImageData(ib, 0, 0); f.putImageData(im, 0, 0);
}
// a floor between the people: its top, and its front edge if it can be jumped through (steel in the city, planks, planks with snow)
function slabPic([x, y, w, m], look) {
  return canvas(w, DM + 8, c => { const im = c.createImageData(w, DM), D = im.data, mm = m || (look === 'steel' ? STEEL : WOOD); for (let k = 0, j = 0; k < DM; k++) for (let i = 0; i < w; i++, j += 4) { const snow = look === 'snow' && !m && (k < 4 || k > 26 || hsh(x + i >> 4, k >> 2, 8) % 7 > 0), C = snow ? [214, 224, 250] : topColor(mm, x + i, k, 0); D[j] = C[0]; D[j + 1] = C[1]; D[j + 2] = C[2]; D[j + 3] = 255 } c.putImageData(im, 0, 0); if (m) return;
    const e = DM; if (look === 'steel') { R(c, 0, e, w, 7, '#0d0b1c'); R(c, 0, e, w, 1, '#9a94d8'); R(c, 1, e + 1, w - 2, 3, '#474374'); for (let i = 10; i < w - 8; i += 32) R(c, i, e + 5, 8, 1, '#38e8ff') }
    else { R(c, 0, e, w, 7, '#170e12'); for (let i = 0; i < w; i += 14) { const q = Math.min(13, w - i); R(c, i, e, q, 5, i % 28 ? '#7f4a3c' : '#8f5a45'); R(c, i, e, q, 1, '#c48a64') } if (look === 'snow') for (let i = 0; i < w; i++) { const q = 1 + hsh(x + i >> 1, y, 3) % 3; R(c, i, e, 1, q, '#ffffff') } } });
}
const shine = (c, x, y, r, col, a) => { c.globalCompositeOperation = 'lighter'; c.globalAlpha = a; c.drawImage(gspr(col), x - r, y - r, r * 2, r * 2); c.globalAlpha = 1; c.globalCompositeOperation = 'source-over' };
const shadeBox = (c, x, y, w, h, a) => { c.fillStyle = `rgba(9,7,26,${a})`; c.fillRect(x, y, w, h) };
// the wall behind a tunnel or a room, so that the sky does not show in it
function caveWall(c, x, y, w, h, A, B, step = 9, top = null) { const im = c.getImageData(x, y, w, h), D = im.data, a = HX(A), b = HX(B); for (let j = 0, i = 0; j < h; j++) for (let k = 0; k < w; k++, i += 4) { const X = x + k, Y = y + j; if (top && Y < top(X) + 5) continue; const v = hsh(X / step | 0, Y / (step * .7) | 0, 2) % 3, C = v ? a : b, q = hsh(X, Y, 1) % 12 === 0 ? .8 : 1; D[i] = C[0] * q; D[i + 1] = C[1] * q; D[i + 2] = C[2] * q; D[i + 3] = 255 } c.putImageData(im, x, y) }

// --- 1. the city: a building on each side, a street with a bunker in the middle, the subway below ---
const ST = 880, SY = 1030, BW = 340; // height of the street and of the subway, width of a building
function rooms(c, x, w, A, B, seed) { // the walls inside a building, one storey after the other
  for (let i = 1; i < 4; i++) { const y1 = ST - 264 + i * 88, y0 = y1 - 80; R(c, x, y0, w, 80, i % 2 ? A : B); for (let k = 0; k < w; k += 34) R(c, x + k, y0, 1, 80, 'rgba(0,0,0,.18)'); R(c, x, y1 - 12, w, 1, 'rgba(255,255,255,.16)'); R(c, x, y1 - 11, w, 11, 'rgba(0,0,0,.2)');
    for (let k = 30; k < w - 50; k += 92) { const q = hsh(k, i, seed) % 3; R(c, x + k, y1 - 46, 40, 26, '#0c0a1a'); R(c, x + k + 1, y1 - 45, 38, 24, ['#35508c', '#27305e', '#54408c'][q]); R(c, x + k + 1, y1 - 45, 38, 4, ['#6a90d0', '#3a4884', '#8a68c8'][q]); R(c, x + k + 20, y1 - 45, 1, 24, '#0c0a1a') }
    for (const k of [80, 250]) { R(c, x + k - 9, y1 - 48, 18, 2, '#f4fbff'); shine(c, x + k, y1 - 44, 60, '#9ab8ff', .55) } }
}
const CITY_MAP = {
  id: 'city', name: 'CITY', note: 'TWO BUILDINGS, STREET, SUBWAY', floors: 'steel', line: () => ST, inside: x => x < BW || x >= W - BW,
  sky: ['#120e33', '#231f58', '#33286c', '#48307e', '#64388c', '#884494', '#b05292', '#d6688a'],
  layers: [{ s: 'city', p: 'pano', f: .1, y: 770, k: 2 }, { s: 'city', p: 'c2', f: .25, y: 800, k: 2 }, { s: 'city', p: 'c1', f: .4, y: 810, k: 2, haze: '58,40,104' }],
  spawn: [[120, 860], [1928, 860], [600, 860], [1448, 860]],
  shape() {
    M.ground(CONC, () => ST); M.hole(560, SY - 88, 928, 88);
    both((X) => { // three storeys and a roof; hatches lead up, a door leads to the street and one to the balcony
      for (const y of [ST - 88, ST - 176, ST - 264]) M.slab(CONC, X(0, BW), y, BW); M.box(CONC, X(BW - 12, 12), ST - 264, 12, 264); for (const y of [ST, ST - 88]) M.hole(X(BW - 12, 12), y - 58, 12, 58);
      for (const [x, y] of [[50, ST - 88], [220, ST - 176], [50, ST - 264]]) { M.hole(X(x, 56), y, 56, 8); M.floor(X(x, 56), y, 56) }
      M.floor(X(BW, 110), ST - 88, 110); M.floor(X(620, 150), ST - 88, 150);
      M.shaft(X(580, 56), ST, SY, 56, [ST, 955]);
    });
    M.bunker(STEEL, 914, ST, 220, 88); M.floor(860, ST - 176, 328);
  },
  houses: [{ x: 0, w: BW, pics: [['h3', 0]] }, { x: W - BW, w: BW, pics: [['h6', 0], ['h1', 172]] }],
  back(c) {
    const put = (n, x) => { const q = IMG.city[n]; c.drawImage(q, x, ST - q.height) }; put('h0', 420); put('h4', 704); put('h2', 1420);
    c.globalCompositeOperation = 'source-atop'; shadeBox(c, 0, 0, W, ST, .5); c.globalCompositeOperation = 'source-over';
    rooms(c, 0, BW, '#4a5a86', '#42507a', 4); rooms(c, W - BW, BW, '#5a4470', '#4e3c64', 9);
    caveWall(c, 560, SY - 88, 928, 88, '#26244a', '#2b2952', 14); for (let x = 640; x < 1410; x += 128) { R(c, x - 14, SY - 50, 28, 2, '#e8faff'); shine(c, x, SY - 44, 56, '#6a8cff', .5) } R(c, 560, SY - 22, 928, 2, '#38e8ff');
    R(c, 924, ST - 78, 200, 78, '#1b1628'); for (let x = 940; x < 1120; x += 40) R(c, x, ST - 78, 1, 78, '#2b2440'); for (const x of [964, 1084]) { R(c, x - 9, ST - 45, 18, 2, '#d8b0ff'); shine(c, x, ST - 40, 56, '#a050ff', .7) }
  },
  front(c) { both((X) => { for (const x of [480]) { R(c, X(x, 2), ST - 62, 2, 78, '#8c8ebc'); R(c, X(x, 2) - 5, ST - 64, 12, 3, '#c8ccec'); shine(c, X(x, 2), ST - 58, 64, '#c8b8ff', .5) } }) }, frontAt: 16,
  things: [['panel', 334, ST, 'f'], ['crate', 180, ST, 'w'], ['trunks', 250, ST - 88, 'k'], ['boiler', 150, ST - 176, 'w'], ['sandbag', 250, ST - 264, 'k'], ['coalcart', 540, ST, 'k'], ['kiosk', 690, ST, 'w'], ['sandbag', 820, ST, 'k'], ['crates2', 740, SY, 'w'], ['panel2', 900, SY, 'f'], ['crate', 900, ST - 176, 'k']],
};

// --- 2. the redwood forest: a wide floor, a log cabin on each side, tree decks and a bridge, a burrow below ---
const FG0 = line([[0, 880], [700, 880], [860, 896], [1188, 896], [1348, 880], [2048, 880]]);
const FOREST_MAP = {
  id: 'forest', name: 'FOREST', note: 'CABINS, TREE DECKS, BURROW', floors: 'planks', line: x => FG0(x),
  sky: ['#6f9484', '#88a893', '#a3bb9c', '#c3d6ae', '#dfe6b4', '#dfe6b4', '#c3d6ae', '#9fbfa4'],
  layers: [{ s: 'forest', p: 'l1', f: .16, y: 900, k: 1.5, wrap: 1, haze: '190,210,160' }, { s: 'forest', p: 'l2', f: .36, y: 930, k: 1.5, wrap: 1, haze: '140,170,130' }, { s: 'forest', p: 'l3', f: .62, y: 960, k: 1.4, wrap: 1, haze: '70,100,80' }],
  spawn: [[80, 860], [1968, 860], [780, 860], [1268, 860]],
  shape() {
    M.ground(EARTH, FG0); M.tunnel([[360, 1036], [1688, 1036]], 88, 5);
    both((X) => { M.shaft(X(380, 56), 876, 1036, 56, [880, 958]); M.bunker(WOOD, X(520, 170), 880, 170, 88); for (const [x, y, w] of [[140, 792, 180], [250, 704, 200], [560, 704, 200]]) M.floor(X(x, w), y, w) });
    M.floor(840, 704 + 88, 368); M.shaft(996, 890, 1036, 56, [896, 966]);
  },
  back(c) {
    const tree = (n, x, y) => { const q = IMG.forest[n]; const X = x - (q.width >> 1), Y = y - q.height + 10; c.drawImage(q, 0, 0, q.width, 1, X, 0, q.width, Y); c.drawImage(q, 0, 6, q.width, 170, X - 6, Y - 150, q.width, 170); c.drawImage(q, X, Y) }, bit = (n, x, y) => { const q = IMG.forest[n]; c.drawImage(q, x - (q.width >> 1), y - q.height + 2) };
    for (const [n, x] of [['s2', 60], ['s1', 470], ['s0', 860], ['s1', 1200], ['s2', 1990]]) bit(n, x, FG0(x) + 4);
    tree('t1', 230, 880); tree('t0', 1810, 880); for (let i = 0; i < 90; i++) { const q = IMG.forest['b' + [1, 4, 3, 0][i % 4]], x = i * 23 - 40, y = -30 + hsh(i, 4, 4) % 60; c.drawImage(q, x, y, q.width * 2, q.height * 2) } c.globalCompositeOperation = 'source-atop'; shadeBox(c, 0, 0, W, 900, .3); c.globalCompositeOperation = 'source-over';
    caveWall(c, 360, 880, 1328, 156, '#33252b', '#3a2a30', 11, FG0); for (let x = 420; x < 1660; x += 150) shine(c, x, 992, 56, '#3fd0a0', .4);
    both((X) => { R(c, X(530, 150), 802, 150, 78, '#3a242a'); for (let y = 808; y < 880; y += 9) R(c, X(530, 150), y, 150, 1, '#4b2c30'); R(c, X(602, 6), 838, 6, 8, '#ffe0a0'); shine(c, X(605), 846, 64, '#ffb050', .7) });
  },
  front() {},
  things: [['palis', 526, 880, 'f'], ['logs', 300, 880, 'w'], ['stump', 180, 880, 'k'], ['box', 610, 880, 'k'], ['logs', 800, 880, 'k'], ['rock', 930, 896, 'w'], ['box', 200, 792, 'k'], ['logs', 340, 704, 'w'], ['box', 660, 704, 'k'], ['rock', 560, 1036, 'k'], ['palis2', 820, 1036, 'f'], ['box', 920, 792, 'w']],
};

// --- 3. the mountain: two terraces up to a bunker, a mine at the bottom and an ice cave above it ---
const MG0 = line([[0, 1010], [230, 1010], [430, 870], [720, 870], [870, 735], [1178, 735], [1328, 870], [1618, 870], [1818, 1010], [2048, 1010]]);
const MOUNTAIN_MAP = {
  id: 'mountain', name: 'MOUNTAIN', note: 'SUMMIT FORT, MINE, ICE CAVE', floors: 'snow', line: x => MG0(x),
  sky: ['#1b1a52', '#2c2a6e', '#443c8c', '#6a56a8', '#946fb8', '#c08cc0', '#e8a8bc', '#ffc8b0'],
  layers: [{ s: 'mountain', p: 'a', f: .1, y: 820, k: 2, haze: '150,130,200' }, { s: 'mountain', p: 'b', f: .25, y: 920, k: 2, haze: '104,100,172' }, { s: 'mountain', p: 'c', f: .45, y: 960, k: 2, haze: '90,96,160' }, { s: 'mountain', p: 'd', f: .62, y: 1040, k: 2 }],
  spawn: [[70, 990], [1978, 990], [580, 850], [1468, 850]],
  shape() {
    M.ground(ROCK, MG0); M.tunnel([[231, 1010], [1817, 1010]], 88, 4); M.tunnel([[721, 870], [1327, 870]], 88, 4); M.shaft(996, 735, 1010, 56, [735, 802, 870, 940]);
    M.bunker(STEEL, 914, 735, 220, 88);
    both((X) => { for (const [x, y, w] of [[190, 930, 130], [500, 782, 150], [640, 694, 130]]) M.floor(X(x, w), y, w); M.floor(X(690, 100), 800, 100) });
  },
  back(c) {
    for (const [x, k] of [[40, 1], [130, 4], [540, 1], [1490, 4], [1920, 1], [2010, 4]]) { const q = IMG.forest['s' + k]; c.drawImage(q, x - (q.width >> 1), MG0(x) - q.height + 6) } c.globalCompositeOperation = 'source-atop'; shadeBox(c, 0, 0, W, 1020, .3); c.globalCompositeOperation = 'source-over';
    caveWall(c, 300, 918, 1448, 92, '#2b2b56', '#32325f', 13, MG0); caveWall(c, 780, 740, 488, 130, '#2b2b56', '#32325f', 13, MG0); caveWall(c, 996, 735, 56, 275, '#2b2b56', '#32325f', 13, MG0);
    for (let x = 440; x < 1640; x += 160) { R(c, x, 950, 6, 60, '#643a35'); R(c, x + 60, 950, 6, 60, '#643a35'); R(c, x - 4, 954, 74, 5, '#7f4a3c'); shine(c, x + 33, 970, 60, '#ffa040', .5) } for (let x = 840; x < 1240; x += 96) shine(c, x, 832, 56, '#38c8ff', .5);
    R(c, 924, 657, 200, 78, '#1b1628'); for (let x = 940; x < 1120; x += 40) R(c, x, 657, 1, 78, '#2b2440'); for (const x of [964, 1084]) { R(c, x - 9, 690, 18, 2, '#d8b0ff'); shine(c, x, 696, 56, '#a050ff', .7) }
    both((X) => { for (const [x, y] of [[506, 782], [640, 782], [646, 694], [760, 694]]) R(c, X(x, 4), y, 4, MG0(x) - y + 6, '#4b2c30') });
  },
  front(c) { R(c, 1022, 560, 3, 60, '#5a5080'); R(c, 1025, 562, 30, 16, '#2b263f'); R(c, 1025, 562, 30, 2, '#a050ff'); R(c, 1034, 567, 8, 7, '#a050ff'); shine(c, 1023, 558, 16, '#a050ff', .9) }, frontAt: 30,
  things: [['rock', 160, 1010, 'k'], ['ice', 400, 1010, 'f'], ['box', 540, 1010, 'w'], ['iceb', 700, 1010, 'k'], ['ice', 860, 870, 'f'], ['box', 470, 870, 'k'], ['iceb', 610, 870, 'w'], ['iceb', 560, 782, 'k'], ['box', 700, 694, 'w'], ['sandbag', 890, 735, 'k'], ['box', 940, 870, 'w'], ['rock', 880, 1010, 'w']],
};
const MAPS = [CITY_MAP, FOREST_MAP, MOUNTAIN_MAP], PAINTED = new Map(); // a map is painted once and kept
function loadMap(m) {
  let q = PAINTED.get(m); MAP = m;
  if (!q) {
    MAT.fill(0); PLT.fill(0); FLOORS = []; m.shape(); const face = canvas(W, H), f = face.getContext('2d'), back = canvas(W, H, c => { m.back(c); paintGround(c, f) });
    const front = canvas(W, H, c => m.front(c)); (m.frontAt < DM ? back.getContext('2d') : f).drawImage(front, 0, m.frontAt || 0);
    const slabs = FLOORS.map(s => ({ x: s[0], y: s[1], w: s[2], pic: slabPic(s, m.floors) })).sort((p, r) => r.y - p.y);
    // the front of a building: closed while nobody is in it
    const houses = (m.houses || []).map(h => ({ ...h, open: 0, pic: canvas(h.w, 254, c => { R(c, 0, 14, h.w, 240, '#191735'); for (const [n, x] of h.pics) { const p = IMG.city[n]; c.drawImage(p, x, 254 - p.height) } }) }));
    PAINTED.set(m, q = { back, face, slabs, houses, mat: MAT.slice(), plt: PLT.slice() });
  } else { MAT.set(q.mat); PLT.set(q.plt) }
  BACK = q.back; FACE = q.face; SLABS = q.slabs; HOUSES = q.houses; for (const h of HOUSES) h.open = 0; mkThings(m); q.nav ??= mkNav(); NAV = q.nav;
}
let HOUSES = [];
const housesTick = dt => { for (const h of HOUSES) { const n = F.some(f => (!f.dead || f.dt < 2) && f.x > h.x && f.x < h.x + h.w && f.y > ST - 263); h.open = clamp(h.open + (n ? 5 : -2.5) * dt, 0, 1) } };
// everything that stands in the world, from the back to the front. ents = people and obstacles: { y: the floor under them, z: lane, draw }
function paintPlace(w, h, ents, over) {
  g.drawImage(BACK, camX, camY, w, h, 0, 0, w, h); ents.sort((a, b) => a.z - b.z); let left = ents;
  for (let i = 0; i <= SLABS.length;) { const y = SLABS[i] ? SLABS[i].y : -1e9, now = left.filter(e => e.y > y + 1); if (now.length) { for (const e of now) e.draw(); left = left.filter(e => e.y <= y + 1) } if (!SLABS[i]) break; for (; SLABS[i] && SLABS[i].y === y; i++) { const s = SLABS[i]; if (s.x < camX + w && s.x + s.w > camX) g.drawImage(s.pic, s.x - camX, y - camY) } }
  if (over) over(); g.drawImage(FACE, camX, camY, w, h, 0, 0, w, h); for (const q of HOUSES) if (q.open < 1) { g.globalAlpha = 1 - q.open; g.drawImage(q.pic, q.x - camX, ST + DM - 254 - camY); g.globalAlpha = 1 }
}
// sky and background layers. Each moves a little slower than the ground: f = 1 moves with it, 0 stands still
const SKYM = new Map(), SKYC = (S, u) => { const k = S[0] + (u * 5 | 0); let q = SKYM.get(k); if (!q) { const a = HX(S[u | 0]), b = HX(S[(u | 0) + 1]), f = (u * 5 | 0) / 5 % 1; SKYM.set(k, q = rgbHex(a.map((v, i) => mix(v, b[i], f)))) } return q }, rgbHex = a => '#' + a.map(v => Math.round(v).toString(16).padStart(2, '0')).join('');
function paintSky(w, h) {
  const S = MAP.sky, cx = camX + w / 2 - W / 2, cy = camY + h / 2 - 760; for (let y = 0; y < h; y += 4) { const u = clamp((y + camY + 250) / 1050, 0, .999) * (S.length - 1); R(g, 0, y, w, 4, SKYC(S, u)) }
  for (const L of MAP.layers) {
    const q = IMG[L.s][L.p], qw = q.width * L.k, qh = q.height * L.k, bottom = Math.round(L.y - camY + (1 - L.f) * cy * .8); let x = Math.round(W / 2 - qw / 2 - camX + (1 - L.f) * cx); if (L.wrap) { x = x % qw; if (x > 0) x -= qw }
    for (; x < w; x += qw) { g.drawImage(q, x, bottom - qh, qw, qh); if (bottom < h) g.drawImage(q, 0, q.height - 1, q.width, 1, x, bottom - 1, qw, h - bottom + 1); if (L.wrap && bottom - qh > 0) g.drawImage(q, 0, 0, q.width, 1, x, 0, qw, bottom - qh + 1); if (!L.wrap) break }
    if (L.haze) { const gr = g.createLinearGradient(0, bottom - 150, 0, bottom); gr.addColorStop(0, `rgba(${L.haze},0)`); gr.addColorStop(1, `rgba(${L.haze},.5)`); g.fillStyle = gr; g.fillRect(0, bottom - 150, w, 150); g.fillStyle = `rgba(${L.haze},.5)`; if (bottom < h) g.fillRect(0, bottom, w, h - bottom) }
  }
}
