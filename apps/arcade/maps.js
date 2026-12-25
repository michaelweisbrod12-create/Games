// The three maps. A map is one big picture of 2048 by 1152 pixels plus a grid that knows for every pixel whether it is solid.
// Each map says: sky and background layers, back(c) = what is painted behind, shape(M) = the solid ground, front(c) = what is painted
// on top, things = the breakable obstacles (things.js), spawn = four places to start.
const W = 2048, H = 1152, MAT = new Uint8Array(W * H), PLT = new Uint8Array(W * H); // MAT: material, 0 = air. PLT: 1 = a floor you can jump up through
const CONC = 1, EARTH = 2, ROCK = 3, STEEL = 4, WOOD = 5;
let MAP = null, WORLD = null;
const matAt = (x, y) => { x |= 0; y |= 0; return x < 0 || x >= W || y >= H ? STEEL : y < 0 ? 0 : MAT[y * W + x] };
const solid = (x, y) => matAt(x, y) > 0 || objAt(x, y) > 0;
const pltAt = (x, y) => { x |= 0; y |= 0; return x >= 0 && y >= 0 && x < W && y < H && PLT[y * W + x] > 0 };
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
  floor(x, y, w) { PLT.fill(1, y * W + x, y * W + x + w); FLOORS.push([x, y, w]) },
  // a bunker: thick roof, walls with a door on both sides, nothing breaks it
  bunker(m, x, y, w, h, t = 12, door = 46) { M.box(m, x, y - h, w, h); M.hole(x + t, y - h + t, w - 2 * t, h - t); M.hole(x, y - door, t, door); M.hole(x + w - t, y - door, t, door) },
  // stairs in a shaft that can be jumped up
  shaft(x, y0, y1, w, floors) { M.hole(x, y0, w, y1 - y0); for (const y of floors) M.floor(x, y, w) },
};
let FLOORS = [];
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
function paintGround(c) {
  const im = c.getImageData(0, 0, W, H), D = im.data, dep = new Uint16Array(W);
  for (let y = 0, i = 0; y < H; y++) for (let x = 0; x < W; x++, i++) {
    const m = MAT[i]; if (!m) { dep[x] = 0; continue } const d = y && MAT[i - W] === m ? dep[x] = dep[x] + 1 : dep[x] = MAT[i - W] ? 9 : 0;
    const C = matColor(m, x, y, d, x > 0 && !MAT[i - 1] || x < W - 1 && !MAT[i + 1], y < H - 1 && !MAT[i + W]), k = d > 60 ? Math.max(.42, 1 - (d - 60) / 260) : 1, j = i * 4; D[j] = C[0] * k; D[j + 1] = C[1] * k; D[j + 2] = C[2] * k; D[j + 3] = 255;
  }
  c.putImageData(im, 0, 0);
}
// floors you can jump up through and drop down from: thin, with lights (city), planks (forest), planks with snow (mountain)
function paintFloor(c, [x, y, w], look) {
  if (look === 'steel') { R(c, x, y, w, 7, '#0d0b1c'); R(c, x, y, w, 1, '#9a94d8'); R(c, x + 1, y + 1, w - 2, 3, '#474374'); for (let i = 3; i < w - 3; i += 8) R(c, x + i, y + 4, 4, 2, '#2c2950'); for (let i = 10; i < w - 8; i += 32) R(c, x + i, y + 5, 8, 1, '#38e8ff') }
  else { R(c, x, y, w, 7, '#170e12'); for (let i = 0; i < w; i += 14) { const q = Math.min(13, w - i); R(c, x + i, y, q, 5, i % 28 ? '#7f4a3c' : '#8f5a45'); R(c, x + i, y, q, 1, '#c48a64'); R(c, x + i + 2, y + 3, 1, 1, '#36212a') } R(c, x, y + 5, w, 1, '#4b2c30'); if (look === 'snow') for (let i = 0; i < w; i++) { const q = 1 + hsh(x + i >> 1, y, 3) % 3; R(c, x + i, y, 1, q, q > 2 ? '#c4d0f4' : '#ffffff') } }
}
const shine = (c, x, y, r, col, a) => { c.globalCompositeOperation = 'lighter'; c.globalAlpha = a; c.drawImage(gspr(col), x - r, y - r, r * 2, r * 2); c.globalAlpha = 1; c.globalCompositeOperation = 'source-over' };
const shadeBox = (c, x, y, w, h, a) => { c.fillStyle = `rgba(9,7,26,${a})`; c.fillRect(x, y, w, h) };
// the wall behind a tunnel or a room, so that the sky does not show in it
function caveWall(c, x, y, w, h, A, B, step = 9, top = null) { const im = c.getImageData(x, y, w, h), D = im.data, a = HX(A), b = HX(B); for (let j = 0, i = 0; j < h; j++) for (let k = 0; k < w; k++, i += 4) { const X = x + k, Y = y + j; if (top && Y < top(X) + 5) continue; const v = hsh(X / step | 0, Y / (step * .7) | 0, 2) % 3, C = v ? a : b, q = hsh(X, Y, 1) % 12 === 0 ? .8 : 1; D[i] = C[0] * q; D[i + 1] = C[1] * q; D[i + 2] = C[2] * q; D[i + 3] = 255 } c.putImageData(im, x, y) }

// --- 1. the city ---
const ST = 896; // height of the street
function house(c, x, w, floors, y0, y1) { // the inside of an open building
  R(c, x, y0, w, y1 - y0, '#17152e'); const fl = [...floors, y1];
  for (let i = 1; i < fl.length; i++) { const top = fl[i - 1], h = fl[i] - top; R(c, x, top + 7, w, h - 7, i % 2 ? '#25224a' : '#211e40'); for (let k = 0; k < w; k += 24) R(c, x + k, top + 7, 1, h - 7, '#1a1836'); R(c, x, fl[i] - 9, w, 2, '#38356a');
    for (let k = 22; k < w - 40; k += 64) { const q = hsh(x + k, i, 5) % 4; R(c, x + k, top + 16, 30, 26, '#0c0a1a'); R(c, x + k + 1, top + 17, 28, 24, ['#3a4f8a', '#27305e', '#7a5a48', '#4a3a86'][q]); R(c, x + k + 1, top + 17, 28, 3, ['#5a78c0', '#3a4884', '#c08a58', '#7058c0'][q]); R(c, x + k + 14, top + 17, 1, 24, '#0c0a1a'); R(c, x + k, top + 28, 30, 1, '#0c0a1a') }
    for (let k = 52; k < w; k += 128) { R(c, x + k - 6, top + 7, 12, 2, '#e8faff'); shine(c, x + k, top + 12, 44, '#7a9cff', .5) } }
}
const CITY_MAP = {
  id: 'city', name: 'CITY', note: 'ROOFTOPS, SUBWAY, BUNKER', floors: 'steel',
  sky: ['#120e33', '#231f58', '#33286c', '#48307e', '#64388c', '#884494', '#b05292', '#d6688a'],
  layers: [{ s: 'city', p: 'pano', f: .1, y: 770, k: 2 }, { s: 'city', p: 'c2', f: .25, y: 800, k: 2 }, { s: 'city', p: 'c1', f: .4, y: 810, k: 2, haze: '58,40,104' }, { s: 'city', p: 'c3', f: .6, y: 850, k: 2, haze: '44,30,84' }],
  spawn: [[60, 880], [1988, 880], [250, 690], [1798, 690]],
  shape() {
    M.ground(CONC, () => ST);
    both((X, s) => { // stairs down to the subway under a grating, the building, the way over the roofs
      const st = straight(s > 0 ? [[470, ST], [630, 1056]] : [[W - 630, 1056], [W - 470, ST]]); for (let x = X(470, 160); x < X(470, 160) + 160; x++) for (let y = ST; y < Math.round(st(x)); y++) MAT[y * W + x] = 0;
      M.floor(X(470, 152), ST, 152);
      const bx = X(96, 304); M.box(CONC, X(96, 10), 692, 10, ST - 692); M.box(CONC, X(390, 10), 692, 10, ST - 692); for (const y of [ST, 832, 768]) { M.hole(X(390, 10), y - 46, 10, 46); M.hole(X(96, 10), y - 46, 10, 46) }
      for (const y of [832, 768, 704]) M.floor(bx + 10, y, 284); M.box(CONC, X(240, 16), 832 + 7, 16, 14);
      M.floor(X(432, 140), 730, 140); M.box(STEEL, X(716, 44), ST - 26, 44, 26); M.floor(X(868, 36), 854, 36); M.box(STEEL, X(790, 30), 750 - 28, 30, 28);
    });
    M.hole(620, 1000, 808, 56); M.shaft(1004, ST, 1056, 40, [ST, 948, 1000]);
    M.bunker(STEEL, 904, ST, 240, 80); M.floor(640, 750, 768); M.box(STEEL, 976, 750 - 32, 96, 32);
  },
  back(c) {
    const put = (n, x) => { const q = IMG.city[n]; c.drawImage(q, x, ST - q.height) }; put('c4', -60); put('h8', -60); put('h5', 1890); put('h1', 402); put('h0', 560); put('h4', 704); put('h2', 1270); put('h7', 1452); put('h3', 1960); put('h6', 1494);
    c.globalCompositeOperation = 'source-atop'; shadeBox(c, 0, 0, W, ST, .46); c.globalCompositeOperation = 'source-over';
    both((X) => house(c, X(100, 296), 296, [704, 768, 832], 704, ST));
    caveWall(c, 460, ST, 1128, 164, '#1b1932', '#1f1d3a', 14); for (let x = 640; x < 1410; x += 64) { R(c, x, 1000, 6, 56, '#2c2950'); R(c, x, 1000, 1, 56, '#4a467e'); R(c, x + 24, 1003, 22, 2, '#e8faff'); shine(c, x + 35, 1008, 40, '#6a8cff', .45) } for (let x = 630; x < 1420; x += 3) if (hsh(x, 3, 3) % 5) R(c, x, 1034, 2, 1, x % 9 ? '#38e8ff' : '#ff4fa8');
    R(c, 916, 828, 216, 68, '#15111f'); for (let x = 928; x < 1130; x += 26) R(c, x, 834, 1, 62, '#241f36'); for (const x of [950, 1098]) { R(c, x - 7, 830, 14, 2, '#d8b0ff'); shine(c, x, 836, 46, '#a050ff', .7) }
    for (const x of [684, 852, 1184, 1352]) { R(c, x, 757, 12, ST - 757, '#0f0d20'); R(c, x + 1, 757, 10, ST - 757, '#2c2950'); R(c, x + 2, 757, 2, ST - 757, '#5c589a'); R(c, x - 6, 757, 24, 6, '#38356a') }
  },
  front(c) {
    R(c, 976, 716, 96, 2, '#f0f2ff'); for (let i = 0; i < 6; i++) { R(c, 982 + i * 15, 724, 10, 8, '#0c0a1a'); R(c, 983 + i * 15, 725, 8, 6, i % 3 ? '#7ae0ff' : '#ffc874') }
    both((X) => { ptxt(c, 'SUBWAY', X(478, 22), ST + 12, '#8ff0ff'); R(c, X(716, 44), ST - 22, 44, 4, '#e0b030'); for (let i = 0; i < 44; i += 8) R(c, X(716, 44) + i, ST - 22, 4, 4, '#1a1420'); for (const x of [430, 676, 846]) { R(c, X(x, 2), ST - 58, 2, 58, '#8c8ebc'); R(c, X(x + 2, 2) - 5, ST - 60, 12, 3, '#c8ccec'); shine(c, X(x, 2), ST - 54, 60, '#c8b8ff', .55); shine(c, X(x, 2), ST - 56, 8, '#ffffff', .9) } });
  },
  things: [['panel', 395, ST], ['panel', 395, 832], ['panel', 101, 768], ['crate', 180, ST], ['crate', 202, ST], ['crate', 191, 870], ['trunks', 320, 832], ['boiler', 160, 832], ['pipes', 290, 768], ['crate', 190, 768], ['sandbag', 140, 704], ['sandbag', 350, 704], ['gears', 250, 704], ['kiosk', 425, ST], ['barrels', 660, ST], ['crates2', 690, ST], ['coalcart', 800, ST], ['sandbag', 850, ST], ['mailbox', 780, ST], ['crate', 500, 730], ['barricade', 690, 750], ['crate', 880, 750], ['crate', 902, 750], ['sandbag', 930, 816], ['barrels', 700, 1056], ['crate', 780, 1056], ['crate', 802, 1056], ['crate', 791, 1030], ['panel2', 880, 1056], ['booth', 960, ST], ['planter', 60, ST], ['column', 24, ST]],
};

// --- 2. the redwood forest ---
const FG0 = line([[0, 892], [180, 884], [380, 892], [560, 892], [700, 880], [850, 890], [935, 982], [1024, 986], [1113, 982], [1198, 890], [1348, 880], [1488, 892], [1668, 892], [1868, 884], [2048, 892]]);
const FOREST_MAP = {
  id: 'forest', name: 'FOREST', note: 'TREE DECKS, HOLLOW LOG, BURROWS', floors: 'planks',
  sky: ['#6f9484', '#88a893', '#a3bb9c', '#c3d6ae', '#dfe6b4', '#dfe6b4', '#c3d6ae', '#9fbfa4'],
  layers: [{ s: 'forest', p: 'l1', f: .16, y: 900, k: 1.5, wrap: 1, haze: '190,210,160' }, { s: 'forest', p: 'l2', f: .36, y: 930, k: 1.5, wrap: 1, haze: '140,170,130' }, { s: 'forest', p: 'l3', f: .62, y: 960, k: 1.4, wrap: 1, haze: '70,100,80' }],
  spawn: [[70, 870], [1978, 870], [590, 690], [1458, 690]],
  shape() {
    M.ground(EARTH, FG0);
    both((X, s) => { // the burrow: in through a hole near the edge, along under the log cabin, out into the creek
      const p = [[150, 888], [270, 1010], [360, 1044], [690, 1044], [780, 1030], [900, 984], [960, 984]]; M.tunnel(s > 0 ? p : p.map(([x, y]) => [W - x, y]).reverse(), 48, 5); M.floor(X(150, 90), Math.round(FG0(195)), 90);
      M.shaft(X(596, 36), 880, 1044, 36, [892, 944, 996]);
      M.bunker(WOOD, X(396, 150), 892, 150, 76, 12); M.floor(X(546, 34), 852, 34); // log cabin with a ledge to climb up on
      for (const [x, y, w] of [[120, 822, 150], [150, 756, 150], [560, 780, 130], [530, 704, 170], [280, 700, 150], [170, 640, 130]]) M.floor(X(x, w), y, w);
      M.floor(X(700, 324), 704, 324);
    });
    M.box(WOOD, 866, 828, 316, 66); M.hole(866, 840, 316, 45); M.hole(1000, 828, 48, 12); M.floor(1000, 828, 48); // the hollow log, with a hole in the middle
  },
  back(c) {
    const tree = (n, x, y) => { const q = IMG.forest[n]; const X = x - (q.width >> 1), Y = y - q.height + 10; c.drawImage(q, 0, 0, q.width, 1, X, 0, q.width, Y); c.drawImage(q, 0, 6, q.width, 170, X - 6, Y - 150, q.width, 170); c.drawImage(q, X, Y) }, bit = (n, x, y) => { const q = IMG.forest[n]; c.drawImage(q, x - (q.width >> 1), y - q.height + 2) };
    for (const [n, x] of [['s2', 60], ['s4', 340], ['s1', 470], ['s5', 740], ['s0', 830], ['s1', 1010], ['s2', 1250], ['s4', 1330], ['s3', 1500], ['s5', 1730], ['s2', 1990]]) bit(n, x, FG0(x) + 4);
    tree('t1', 205, 890); tree('t3', 640, 890); tree('t4', 1410, 890); tree('t0', 1840, 890); for (let i = 0; i < 90; i++) { const q = IMG.forest['b' + [1, 4, 3, 0][i % 4]], x = i * 23 - 40, y = -30 + hsh(i, 4, 4) % 60; c.drawImage(q, x, y, q.width * 2, q.height * 2) } c.globalCompositeOperation = 'source-atop'; shadeBox(c, 0, 0, W, 900, .26); c.globalCompositeOperation = 'source-over';
    caveWall(c, 140, 886, 700, 170, '#241a20', '#2a1e24', 11, FG0); caveWall(c, 1208, 886, 700, 170, '#241a20', '#2a1e24', 11, FG0);
    both((X) => { R(c, X(408, 126), 828, 126, 64, '#231519'); for (let y = 834; y < 892; y += 9) R(c, X(408, 126), y, 126, 1, '#36212a'); shine(c, X(471), 846, 60, '#ffb050', .6); R(c, X(468, 6), 838, 6, 8, '#ffe0a0'); for (const x of [260, 420, 560, 680]) shine(c, X(x), 1012, 46, '#3fd0a0', .35) });
    both((X) => { for (const x of [286, 420]) { R(c, X(x, 5), 700, 5, FG0(x) - 696, '#170e12'); R(c, X(x, 5) + 1, 700, 3, FG0(x) - 696, '#643a35') } });
    R(c, 866, 838, 316, 48, '#1c1014'); for (let x = 866; x < 1182; x += 7) R(c, x, 842 + hsh(x, 1, 1) % 30, 5, 1, '#36212a'); for (const x of [930, 1118]) shine(c, x, 862, 44, '#ffb050', .4);
    for (let x = 940; x < 1110; x += 2) R(c, x, 976 + hsh(x, 2, 2) % 3, 2, 14, '#3a6f86');
  },
  front(c) {
    for (let x = 700; x < 1348; x += 27) { R(c, x, 684, 1, 21, '#4b2c30') } R(c, 700, 684, 648, 1, '#c48a64'); R(c, 700, 693, 648, 1, '#8f5a45');
    for (let i = 0; i < 70; i++) { const x = 20 + i * 29 + hsh(i, 1, 9) % 18, y = Math.round(FG0(x)); if (MAT[(y + 4) * W + x] !== EARTH || x > 920 && x < 1130) continue; const q = IMG.forest['b' + [6, 7, 0, 6, 7, 4][i % 6]]; c.globalAlpha = 1; c.drawImage(q, 0, 0, q.width, q.height, x - q.width * .3, y - q.height * .5 + 2, q.width * .6, q.height * .5) }
    for (let i = 0; i < 46; i++) { const x = hsh(i, 3, 9) % W, y = Math.round(FG0(x)); if (MAT[y * W + x] === EARTH) { R(c, x, y - 3, 1, 4, '#e8dcc8'); R(c, x - 1, y - 4, 3, 1, ['#c0344a', '#5af0c8', '#e8e0f4'][i % 3]) } }
  },
  things: [['palis', 402, 892], ['palis2', 540, 892], ['logs', 330, 892], ['logs', 460, 816], ['stump', 90, 892], ['stump', 740, 892], ['box', 800, 892], ['box', 822, 892], ['box', 811, 860], ['logs', 640, 892], ['logs', 630, 704], ['box', 180, 822], ['barrels', 230, 756], ['logs', 340, 700], ['box', 200, 640], ['palis3', 830, 704], ['box', 920, 704], ['logs', 930, 828], ['rock', 960, 984], ['rock', 420, 1044], ['palis2', 520, 1044], ['box', 680, 1044], ['palis2', 890, 885], ['stump', 280, 892]],
};

// --- 3. the mountain ---
const MG0 = line([[0, 1004], [210, 1000], [340, 930], [470, 924], [560, 852], [700, 850], [800, 772], [890, 766], [940, 700], [1108, 700], [1158, 766], [1248, 772], [1348, 850], [1488, 852], [1578, 924], [1708, 930], [1838, 1000], [2048, 1004]]);
const MOUNTAIN_MAP = {
  id: 'mountain', name: 'MOUNTAIN', note: 'SUMMIT FORT, TWO MINES, ICE', floors: 'snow',
  sky: ['#1b1a52', '#2c2a6e', '#443c8c', '#6a56a8', '#946fb8', '#c08cc0', '#e8a8bc', '#ffc8b0'],
  layers: [{ s: 'mountain', p: 'a', f: .1, y: 820, k: 2, haze: '150,130,200' }, { s: 'mountain', p: 'b', f: .25, y: 920, k: 2, haze: '104,100,172' }, { s: 'mountain', p: 'c', f: .45, y: 960, k: 2, haze: '90,96,160' }, { s: 'mountain', p: 'd', f: .62, y: 1040, k: 2 }],
  spawn: [[60, 990], [1988, 990], [620, 840], [1428, 840]],
  shape() {
    M.ground(ROCK, MG0);
    M.tunnel([[205, 1000], [1843, 1000]], 52, 6); M.tunnel([[690, 850], [1358, 850]], 50, 6);
    M.shaft(1004, 700, 1000, 40, [700, 744, 796, 850, 900, 950]);
    M.bunker(STEEL, 934, 700, 180, 80); M.box(STEEL, 1000, 604, 48, 16);
    both((X) => { M.floor(X(898, 36), 658, 36); for (const [x, y, w] of [[356, 866, 120], [240, 806, 130], [420, 790, 120], [580, 780, 110], [700, 716, 110], [540, 706, 100], [800, 650, 70]]) M.floor(X(x, w), y, w);
      M.box(STEEL, X(520, 28), 806, 28, 60); M.shaft(X(560, 36), 846, 1000, 36, [852, 900, 950]); M.box(STEEL, X(130, 40), 974, 40, 30) });
  },
  back(c) {
    for (const [x, k] of [[30, 1], [110, 4], [300, 1], [400, 4], [610, 1], [1420, 4], [1500, 1], [1650, 4], [1760, 1], [1930, 4], [2010, 1]]) { const q = IMG.forest['s' + k]; c.drawImage(q, x - (q.width >> 1), MG0(x) - q.height + 6) } c.globalCompositeOperation = 'source-atop'; c.fillStyle = 'rgba(40,50,120,.4)'; c.fillRect(0, 0, W, H); c.globalCompositeOperation = 'source-over';
    caveWall(c, 300, 938, 1448, 66, '#232348', '#292a52', 13, MG0); caveWall(c, 780, 780, 488, 74, '#232348', '#292a52', 13, MG0); caveWall(c, 1000, 700, 48, 300, '#232348', '#292a52', 13, MG0); both((X) => caveWall(c, X(556, 44), 870, 44, 130, '#232348', '#292a52', 13, MG0));
    for (let x = 360; x < 1700; x += 90) { R(c, x, 946, 5, 54, '#4b2c30'); R(c, x + 44, 946, 5, 54, '#4b2c30'); R(c, x - 3, 946, 55, 4, '#643a35'); R(c, x + 22, 950, 3, 5, '#ffe0a0'); shine(c, x + 23, 954, 50, '#ffa040', .5) } R(c, 300, 997, 1448, 1, '#8c8ebc');
    for (let x = 820; x < 1240; x += 70) shine(c, x, 812, 44, '#38c8ff', .45); for (let x = 806; x < 1250; x += 17) { const y = 800 + hsh(x, 1, 4) % 8, h = 5 + hsh(x, 2, 4) % 12; for (let i = 0; i < h; i++) R(c, x + (i >> 2), y + i, Math.max(1, 5 - (i >> 1)), 1, i < 3 ? '#e4ecff' : '#8fd8ff') }
    R(c, 946, 632, 156, 68, '#15111f'); for (let x = 956; x < 1100; x += 24) R(c, x, 636, 1, 64, '#241f36'); for (const x of [975, 1073]) { R(c, x - 7, 634, 14, 2, '#d8b0ff'); shine(c, x, 640, 46, '#a050ff', .7) }
    both((X) => { for (const [x, y0, x1] of [[366, 866], [466, 866], [250, 806], [360, 806], [430, 790], [530, 790], [590, 780], [680, 780], [710, 716], [550, 706], [630, 706], [806, 650], [862, 650]].map(([x, y]) => [x, y, MG0(x) + 6])) { R(c, X(x, 4), y0, 4, x1 - y0, '#170e12'); R(c, X(x, 4) + 1, y0, 2, x1 - y0, '#643a35') } });
  },
  front(c) { R(c, 1022, 560, 3, 44, '#5a5080'); R(c, 1025, 562, 30, 16, '#2b263f'); R(c, 1025, 562, 30, 2, '#a050ff'); R(c, 1034, 567, 8, 7, '#a050ff'); shine(c, 1023, 558, 16, '#a050ff', .9) },
  things: [['ice', 312, 1000], ['ice', 860, 1000], ['ice', 742, 850], ['rock', 440, 924], ['rock', 150, 1002], ['box', 640, 852], ['box', 662, 852], ['box', 651, 826], ['iceb', 850, 768], ['iceb', 872, 768], ['iceb', 380, 928], ['sandbag', 960, 620], ['box', 420, 866], ['barrels', 300, 806], ['iceb', 470, 790], ['iceb', 640, 780], ['sandbag', 750, 716], ['iceb', 580, 706], ['iceb', 480, 1000], ['iceb', 502, 1000], ['iceb', 491, 976], ['box', 700, 1000], ['barrels', 930, 1000], ['box', 900, 850], ['box', 922, 850], ['sandbag', 965, 700], ['logs', 540, 1000]],
};
const MAPS = [CITY_MAP, FOREST_MAP, MOUNTAIN_MAP], PAINTED = new Map(); // a map is painted once and kept
function loadMap(m) {
  let q = PAINTED.get(m);
  if (!q) {
    MAT.fill(0); PLT.fill(0); FLOORS = []; m.shape();
    const pic = canvas(W, H, c => { m.back(c); const g0 = canvas(W, H, k => paintGround(k)).getContext('2d'); c.drawImage(g0.canvas, 0, 0); for (const f of FLOORS) paintFloor(c, f, m.floors); m.front(c) });
    PAINTED.set(m, q = { pic, mat: MAT.slice(), plt: PLT.slice() });
  } else { MAT.set(q.mat); PLT.set(q.plt) }
  MAP = m; WORLD = q.pic; mkThings(m); q.nav ??= mkNav(); NAV = q.nav;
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
