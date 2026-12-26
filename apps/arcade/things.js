// The breakable obstacles: how much they take, how they look, how they crack, fall and burst.
// `both` = every entry of a map's list stands on the left and mirrored on the right.
const KIND = { // hp, colors of the pieces when it bursts. art: a picture of Landscape or a drawing below
  crate: [70, '#4a5285', '#7a5cff'], box: [70, '#8f5a45', '#c48a64'], crates2: [80, '#4a5285', '#ff4fa8'], barrels: [90, '#3b4177', '#ffb03a'], sandbag: [150, '#54609e', '#4d5582'], kiosk: [130, '#3d685f', '#828bbe'], column: [160, '#464a65', '#cc1e7b'], boiler: [150, '#2c3152', '#2affa0'], pipes: [140, '#5e6082', '#898ba9'],
  mailbox: [80, '#24d8f4', '#61e3f7'], trunks: [80, '#363a61', '#7a5cff'], barricade: [90, '#0ed4f2', '#3b4177'], booth: [110, '#473473', '#9cc4dc'], coalcart: [130, '#d2d8f0', '#ff8a2a'], planter: [80, '#5f6284', '#3a7466'], hay: [70, '#1b8fae', '#5ae1f6'], gears: [160, '#2c3152', '#c8cee8'],
  window: [16, '#c8f4ff', '#8ae8ff'], panel: [100, '#8ae8ff', '#5a6cae'], panel2: [130, '#8ae8ff', '#5a6cae'], palis: [110, '#8f5a45', '#c48a64'], palis2: [100, '#8f5a45', '#c48a64'], palis3: [110, '#8f5a45', '#c48a64'], logs: [120, '#9a5c46', '#d69a70'], stump: [150, '#7f4a3c', '#79ab5a'], rock: [170, '#646480', '#8f8fae'], ice: [110, '#b8f0ff', '#8fd8ff'], iceb: [70, '#b8f0ff', '#ffffff'],
};
// Every obstacle stands in some lanes: 'w' at the wall, 'k' near the camera, 'f' across the whole depth. The lanes 7 to 11 between w and k stay free.
const LANES = { w: [0, 6], k: [12, 18], f: [0, DM] }, THINGS = [], BINS = Array.from({ length: (W >> 6) + 1 }, () => []);
const objIn = (o, x, y) => { const i = x - o.x, j = y - o.y; return i >= 0 && j >= 0 && i < o.a.w && j < o.a.h && o.a.on[j * o.a.w + i] > 0 };
// the obstacle at a point in the lane ZO, as its number, or 0
const objAt = (x, y, skip) => { x |= 0; y |= 0; const L = BINS[x >> 6]; if (L) for (const o of L) if (ZO > o.z0 - 1 && ZO < o.z1 + 1 && o !== skip && objIn(o, x, y)) return o.i; return 0 };
const binIt = () => { for (const L of BINS) L.length = 0; for (const o of THINGS) if (!o.gone) for (let b = Math.max(0, o.x >> 6); b <= Math.min(W >> 6, o.x + o.a.w >> 6); b++) BINS[b].push(o) };
const palisade = h => () => canvas(16, h, c => { for (let i = 0; i < 3; i++) { const x = i * 5 + (i ? 0 : 0), y = i === 1 ? 0 : 3; R(c, x, y + 2, 6, h - y - 2, '#170e12'); R(c, x + 1, y + 3, 4, h - y - 3, i === 1 ? '#8f5a45' : '#7f4a3c'); R(c, x + 1, y + 3, 1, h - y - 3, '#c48a64'); R(c, x + 2, y, 2, 3, '#d69a70') } for (const y of [12, h - 12]) { R(c, 0, y, 16, 4, '#170e12'); R(c, 0, y + 1, 16, 2, '#d8b480') } });
const glass = h => () => canvas(10, h, c => { R(c, 0, 0, 10, h, '#0c0a1a'); R(c, 1, 1, 8, h - 2, '#2a3f78'); R(c, 1, 1, 3, h - 2, '#4a6cb8'); for (let y = 4; y < h - 4; y += 11) { R(c, 2, y, 6, 1, '#8ae8ff'); R(c, 6, y + 4, 2, 3, '#c8f4ff') } R(c, 0, (h >> 1) - 1, 10, 2, '#8ae8ff') });
const iceArt = (w, h) => () => canvas(w, h, c => { for (let y = 0; y < h; y++) { const q = Math.round(hsh(y >> 2, w, 3) % 3 * (h > 30 ? 1 : 0)); R(c, q, y, w - q * 2, 1, '#1b3a66'); R(c, q + 1, y, w - q * 2 - 2, 1, (y >> 3) % 2 ? '#6ab8ec' : '#7ac8f4') } R(c, 2, 0, w - 4, 3, '#ffffff'); for (let i = 0; i < h - 6; i += 9) { for (let k = 0; k < 6; k++) R(c, 3 + k, 6 + i + 5 - k, 2, 1, '#d8f8ff') } R(c, w - 5, 5, 1, h - 9, '#3f88c8') });
const ART = {
  box: () => canvas(22, 22, c => { R(c, 0, 0, 22, 22, '#170e12'); for (let i = 0; i < 4; i++) { R(c, 1, 1 + i * 5, 20, 5, i % 2 ? '#7f4a3c' : '#8f5a45'); R(c, 1, 1 + i * 5, 20, 1, '#a86c50'); R(c, 1, 5 + i * 5, 20, 1, '#4b2c30') } for (let i = 0; i < 18; i++) R(c, 2 + i, 2 + i, 2, 1, '#c48a64'); R(c, 1, 1, 3, 20, '#9a5c46'); R(c, 18, 1, 3, 20, '#7f4a3c'); for (const [x, y] of [[2, 2], [19, 2], [2, 19], [19, 19]]) R(c, x, y, 1, 1, '#ffd0a0') }),
  window: () => canvas(8, 41, c => { R(c, 0, 0, 8, 41, '#0c0a1a'); R(c, 1, 1, 6, 39, '#5a8ad0'); R(c, 1, 1, 2, 39, '#a8dcff'); for (let i = 0; i < 5; i++) R(c, 5 - i, 8 + i * 3, 1, 4, '#e0f8ff'); R(c, 0, 20, 8, 1, '#0c0a1a') }),
  panel: glass(46), panel2: glass(56), palis: palisade(46), palis2: palisade(45), palis3: palisade(40), ice: iceArt(18, 50), iceb: iceArt(22, 23),
  logs: () => canvas(36, 23, c => { for (const [x, y] of [[0, 12], [12, 12], [24, 12], [6, 1], [18, 1]]) { disc(c, x + 5.5, y + 5, 5, '#170e12'); disc(c, x + 5.5, y + 5, 4, '#9a5c46'); disc(c, x + 5.5, y + 5, 2, '#d69a70'); R(c, x + 5, y + 5, 1, 1, '#7f4a3c') } }),
  stump: () => canvas(34, 24, c => { for (let y = 0; y < 24; y++) { const q = Math.round(5 * (1 - (y / 23) ** 3)); R(c, q, y, 34 - q * 2, 1, '#170e12'); R(c, q + 1, y, 32 - q * 2, 1, y % 5 ? '#643a35' : '#4b2c30'); for (let x = q + 3; x < 32 - q; x += 5) R(c, x, y, 1, 1, '#9a5c46') } R(c, 6, 0, 22, 3, '#d69a70'); R(c, 10, 1, 14, 1, '#9a5c46'); for (let i = 0; i < 26; i++) R(c, 3 + hsh(i, 1, 1) % 27, 9 + hsh(i, 2, 1) % 14, 2, 1, i % 2 ? '#4d8449' : '#79ab5a') }),
  rock: () => canvas(36, 26, c => { for (let y = 0; y < 26; y++) { const q = Math.round(10 * (1 - y / 26) ** 1.6), r = Math.round(7 * (1 - y / 26) ** 2.2); R(c, q, y, 36 - q - r, 1, '#15131f'); R(c, q + 1, y + 1, 34 - q - r, 1, '#4c4c68') } for (let y = 3; y < 24; y++) { const q = Math.round(10 * (1 - y / 26) ** 1.6); R(c, q + 2, y, Math.max(3, 15 - (y >> 1)), 1, '#7a7a98'); R(c, q + 2, y, 4, 1, '#9a9ab8') } for (let i = 0; i < 9; i++) R(c, 16 + i, 6 + i * 2, 1, 2, '#2c2c40') }),
};
const artOf = k => PCACHE.get('thing' + k) || (() => { const pic = IMG.things[k] || ART[k](), w = pic.width, h = pic.height, D = pic.getContext('2d').getImageData(0, 0, w, h).data, on = new Uint8Array(w * h); for (let i = 0; i < w * h; i++) on[i] = D[i * 4 + 3] > 40 ? 1 : 0;
  // three states: whole, cracked, nearly gone
  const st = [0, 1, 2].map(n => canvas(w, h, c => { c.drawImage(pic, 0, 0); if (!n) return; c.globalCompositeOperation = 'source-atop'; for (let i = 0; i < 2 + n * 3; i++) { let x = hsh(i, 1, w) % w, y = hsh(i, 2, h) % h; for (let q = 0; q < 8 + n * 5; q++) { R(c, x, y, 1, 1, '#07060f'); R(c, x + 1, y, 1, 1, 'rgba(255,255,255,.25)'); x += hsh(i, q, 3) % 3 - 1; y += hsh(i, q, 4) % 5 ? 1 : 0 } } if (n > 1) { c.globalCompositeOperation = 'destination-out'; for (let i = 0; i < 7; i++) { const x = i % 2 ? w - 1 : 0; disc(c, x, hsh(i, 5, w) % h, 2 + i % 2, '#000') } disc(c, w * .3, 0, 2, '#000'); disc(c, w * .75, 0, 3, '#000') } }));
  const q = { w, h, on, st, deep: {} }; PCACHE.set('thing' + k, q); return q })();
// the obstacle as a body: its top side reaches back t pixels. With an amber edge: whatever has it can be broken
const bodyOf = (a, t, n) => a.deep[t + '.' + n] ??= (() => {
  const one = canvas(a.w, a.h, c => { c.drawImage(a.st[n], 0, 0); c.globalCompositeOperation = 'source-atop'; c.globalAlpha = .3; R(c, 0, 0, a.w, a.h, '#0b0918') }), top = canvas(a.w, a.h, c => { c.drawImage(a.st[n], 0, 0); c.globalCompositeOperation = 'source-atop'; c.globalAlpha = .28; R(c, 0, 0, a.w, a.h, '#ffffff') });
  const pic = canvas(a.w, a.h + t, c => { for (let i = 0; i < t; i++) c.drawImage(i % 6 === 0 ? one : top, 0, 0, a.w, Math.min(a.h, 3 + t), 0, i, a.w, Math.min(a.h, 3 + t)); for (let i = 0; i < t; i += 1) c.drawImage(one, 0, 3, a.w, a.h - 3, 0, i + 3, a.w, a.h - 3); for (let i = 0; i < t; i++) c.drawImage(top, 0, 2, a.w, 1, 0, i + 1, a.w, 1); c.drawImage(a.st[n], 0, t) });
  return canvas(a.w + 2, a.h + t + 2, c => { for (const [x, y] of [[0, 1], [2, 1], [1, 0], [1, 2]]) c.drawImage(pic, x, y); c.globalCompositeOperation = 'source-in'; R(c, 0, 0, a.w + 2, a.h + t + 2, '#e0a040'); c.globalCompositeOperation = 'source-over'; c.drawImage(pic, 1, 1) });
})();

function mkThings(m) {
  THINGS.length = 0; binIt();
  for (const [k, x, y, lane] of m.things) for (const s of Math.abs(x - W / 2) < 14 ? [1] : [1, -1]) { const a = artOf(k), hp = KIND[k][0], X = Math.round((s > 0 ? x : W - x) - a.w / 2); THINGS.push({ k, a, x: X, y: y - a.h, vy: 0, hp, max: hp, i: THINGS.length + 1, hit: 0, z0: LANES[lane][0], z1: LANES[lane][1] }) }
  // from the lowest up: each sinks or rises until it stands on something
  for (const o of [...THINGS].sort((p, q) => q.y - p.y)) { let n = 0; while (blockedAt(o, o.y) && n++ < 90) o.y--; while (!standsAt(o) && n++ < 260) o.y++; o.y0 = o.y; binIt() } ZO = 0;
}
const footOf = o => { const L = []; for (let x = 2; x < o.a.w - 1; x += 3) L.push(o.x + x); return L };
const free = (o, x, y) => { ZO = (o.z0 + o.z1) / 2; return !matAt(x, y) && !objAt(x, y, o) };
const blockedAt = (o, y) => footOf(o).some(x => !free(o, x, y + o.a.h - 1));
const standsAt = o => { const y = o.y + o.a.h; return y >= H || footOf(o).some(x => !free(o, x, y) || pltAt(x, y)) };
function thingsTick(dt) {
  const again = mode().rebuild; // in the continuous game what was broken stands again after a while, once nobody is there
  for (const o of THINGS) { if (o.gone) { if (again && (o.away += dt) > again && !F.some(f => Math.abs(f.x - o.x - o.a.w / 2) < o.a.w / 2 + 14 && f.y > o.y0 - 6 && f.y - 40 < o.y0 + o.a.h)) { Object.assign(o, { gone: 0, hp: o.max, y: o.y0, vy: 0, hit: 0 }); binIt() } continue } o.hit = Math.max(0, o.hit - dt); if (standsAt(o)) { o.vy = 0; continue }
    o.vy = Math.min(420, o.vy + 640 * dt); let n = Math.max(1, Math.round(o.vy * dt)), v = o.vy; while (n-- > 0 && !standsAt(o)) o.y++; ZO = o.z1; if (standsAt(o) && v > 90) puff(o.x + o.a.w / 2, o.y + o.a.h, 6, '#8a86a8', 50) } ZO = 0;
}
function hurtThing(o, dmg, x, y) {
  if (o.gone) return; o.hp -= dmg; o.hit = .08; const C = KIND[o.k];
  for (let i = 0; i < 4; i++) P.push({ x, y, vx: rnd(-60, 60), vy: rnd(-90, 0), g: 380, l: .5, m: .5, s0: 2, s1: 1, c: C[1 + i % 2], a: 1 });
  if (o.hp > 0) return; o.gone = 1; o.away = 0; binIt();
  for (let i = 0; i < 26; i++) P.push({ x: o.x + Math.random() * o.a.w, y: o.y + Math.random() * o.a.h, vx: rnd(-130, 130), vy: rnd(-190, 20), g: 460, l: rnd(.5, 1.1), m: 1, s0: 3 + i % 3, s1: 2, c: C[1 + i % 2], a: 1 });
  puff(o.x + o.a.w / 2, o.y + o.a.h / 2, 9, '#a8a4c0', 70);
}
const thingEnts = () => THINGS.filter(o => !o.gone && o.x < camX + VWz && o.x + o.a.w > camX && o.y < camY + VHz).map(o => ({ y: o.y + o.a.h, z: o.z1, draw() {
  const u = o.hp / o.max, x = o.x - camX + (o.hit > 0 ? (t * 60 | 0) % 2 : 0) - 1, y = o.y - camY + o.z0 - 1, q = bodyOf(o.a, o.z1 - o.z0, u > .67 ? 0 : u > .34 ? 1 : 2); g.drawImage(q, x, y); if (o.hit > 0) { g.globalCompositeOperation = 'lighter'; g.globalAlpha = .35; g.drawImage(q, x, y); g.globalAlpha = 1; g.globalCompositeOperation = 'source-over' }
} }));
