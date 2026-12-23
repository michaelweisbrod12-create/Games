// The opening scene, up to the fall: when things happen, who stands where, what the camera does. Only used here, nothing in this file goes
// into the demo. The people, the airship, the sky and the letters are simple stand-ins until Characters, Landscape and User Interface have theirs.
// What the demo will need is in scripted.js: the swaying deck, the camera shots and taking the controls away.
const X = x => MID + x, FLOOR = GY * T, EMP = { dark: '#0b0a14', hull: '#191626', plate: '#242036', edge: '#3a3452', light: '#a044ff', hot: '#e0b0ff' };
let script = null, wait = 0, chained = false, lid = 1, mood = 1, veil = 0, skyX = 0, title = null, F = null, S = null, hatch = 0, actors = [], rebels = [], shots = [], hint = '', ended = false;
function openingReset() { chained = false; script = null; actors = []; rebels = []; shots = []; fade = 0; lid = 1; hint = ''; ended = false; title = F = S = null; msgT = 0 }
// a scene is a list of steps: "yield 2" waits 2 seconds, "yield () => ..." waits until it is true
const until = (d, f) => { const t0 = t; return () => { const k = Math.min(1, (t - t0) / d); f(k); return k >= 1 } };
const fadeTo = (to, d) => { const from = fade; return until(d, k => { fade = from + (to - from) * k }) }, lidTo = (to, d) => { const from = lid; return until(d, k => { lid = from + (to - from) * k }) };
function begin(gen) { openingKeep(); script = gen(); wait = 0 }
function openingKeep() { actors = []; rebels = []; shots = []; hint = ''; title = F = S = null; mood = 1; veil = 0; lid = 1; hatch = 0; ended = false; for (const k in tapped) tapped[k] = false }
function next(name) { if (chained) useScene(name, true); else ended = true }

// --- pictures, drawn once ---
const bake = (w, h, f) => { const c = document.createElement('canvas'); c.width = w; c.height = h; f(c.getContext('2d'), w, h); return c };
const poly = (c, pts, col) => { const ys = pts.map(p => p[1]); for (let y = Math.floor(Math.min(...ys)); y <= Math.max(...ys); y++) { const xs = []; pts.forEach(([ax, ay], i) => { const [bx, by] = pts[(i + 1) % pts.length]; if ((ay <= y + .5) !== (by <= y + .5)) xs.push(ax + (bx - ax) * (y + .5 - ay) / (by - ay)) }); xs.sort((a, b) => a - b); for (let i = 0; i + 1 < xs.length; i += 2) R(c, Math.round(xs[i]), y, Math.round(xs[i + 1]) - Math.round(xs[i]), 1, col) } };
const cloud = (seed, w, h, cols) => bake(w, h, c => cols.forEach((col, j) => { for (let i = 0; i < w / 9; i++) { const r = 7 + hsh(seed, i, 3) % 13, x = 24 + hsh(seed, i, 5) % (w - 48), m = 1 - Math.abs(x / w - .5) * 1.5, y = h - 6 - r * .5 - (hsh(seed, i, 7) % 100) / 100 * (h - 40) * m + j * 5; for (let q = -r; q <= r; q++) { const k = Math.round(Math.sqrt(r * r - q * q) * 1.5), Y = Math.round(y + q); if (Y < h - 2) R(c, Math.round(x - k + j * 2), Y, k * 2 - j * 4, 1, col) } } }));
const CALM = [0, 1, 2].map(i => cloud(i + 11, 170 + i * 50, 60 + i * 10, ['#8f7cc4', '#c9a4d8', '#ffd9d2'])), STORM = [0, 1, 2].map(i => cloud(i + 11, 170 + i * 50, 60 + i * 10, ['#17122a', '#241a3c', '#38264e'])), BANK = cloud(5, 420, 230, ['#1b1530', '#2a1f44', '#43305c']);
const PORT = [262, 86]; // the open hangar in the side of the ship, where the camera flies in
const SHIP = bake(480, 170, c => {
  poly(c, [[6, 40], [40, 20], [62, 60], [30, 66]], EMP.dark); poly(c, [[10, 40], [38, 24], [56, 58], [30, 62]], EMP.plate);
  poly(c, [[120, 62], [136, 26], [214, 18], [232, 34], [300, 38], [330, 62]], EMP.dark); poly(c, [[126, 62], [140, 30], [212, 22], [228, 38], [298, 42], [322, 62]], EMP.plate); poly(c, [[168, 22], [178, 2], [186, 2], [190, 20]], EMP.plate);
  poly(c, [[0, 74], [44, 56], [340, 54], [478, 92], [350, 126], [90, 130], [20, 112]], EMP.dark); poly(c, [[6, 75], [46, 59], [338, 57], [466, 91], [340, 92], [60, 92]], EMP.edge); poly(c, [[6, 78], [46, 63], [338, 61], [462, 92], [348, 122], [92, 126], [24, 109]], EMP.hull);
  poly(c, [[60, 98], [440, 98], [348, 122], [92, 126]], EMP.dark); for (const x of [100, 150, 200, 330, 380]) seg(c, x, 62, x - 14, 122, 1, EMP.dark);
  poly(c, [[130, 126], [250, 125], [226, 150], [150, 152]], EMP.dark); poly(c, [[136, 126], [244, 126], [222, 146], [154, 148]], EMP.plate); R(c, 160, 138, 56, 2, EMP.light);
  R(c, 62, 95, 380, 1, EMP.light); for (let i = 0; i < 9; i++) R(c, 146 + i * 9, 34, 5, 2, i % 4 ? EMP.light : EMP.hot); for (let i = 0; i < 7; i++) R(c, 238 + i * 9, 48, 4, 2, EMP.light); for (let i = 0; i < 24; i++) if (i < 14 || i > 17) R(c, 70 + i * 13, 74 + (i % 3 === 0), 4, 2, hsh(i, 2, 8) % 3 ? '#5a2a90' : EMP.hot);
  poly(c, [[PORT[0] - 26, PORT[1] - 9], [PORT[0] - 16, PORT[1] - 16], [PORT[0] + 26, PORT[1] - 16], [PORT[0] + 26, PORT[1] + 8], [PORT[0] - 26, PORT[1] + 8]], EMP.light); poly(c, [[PORT[0] - 24, PORT[1] - 8], [PORT[0] - 15, PORT[1] - 14], [PORT[0] + 24, PORT[1] - 14], [PORT[0] + 24, PORT[1] + 7], [PORT[0] - 24, PORT[1] + 7]], '#07060c');
  for (const x of [96, 306, 356]) { poly(c, [[x, 60], [x + 4, 52], [x + 14, 52], [x + 18, 60]], EMP.edge); seg(c, x + 10, 53, x + 24, 46, 2, EMP.edge) }
});
const HATCH = [0, 1].map(open => bake(92, 61, c => { poly(c, [[0, 60], [6, 14], [54, 0], [90, 0], [90, 60]], EMP.edge); poly(c, [[2, 60], [8, 16], [54, 2], [89, 2], [89, 60]], EMP.hull); poly(c, [[10, 60], [15, 20], [40, 20], [40, 60]], EMP.dark); poly(c, [[12, 60], [17, 22], [38, 22], [38, 60]], open ? '#4a1f80' : EMP.plate); R(c, 48, 14, 34, 2, EMP.light); if (!open) R(c, 27, 22, 1, 38, EMP.dark) }));
const REBEL = bake(26, 14, c => { poly(c, [[2, 5], [8, 4], [24, 7], [8, 10], [3, 9]], '#8a5a34'); poly(c, [[9, 6], [15, 0], [18, 0], [16, 6]], '#c08a4a'); poly(c, [[8, 8], [12, 13], [16, 13], [15, 8]], '#6a4428'); R(c, 15, 5, 4, 2, '#8fe0ff'); R(c, 0, 6, 3, 2, '#ffb050') });
// letters in a box 78 wide and 110 high. HOLE is the opening in the A, the camera flies to SLOT
const LET = { S: [[12, 0], [78, 0], [70, 20], [28, 20], [20, 28], [20, 38], [26, 45], [66, 45], [78, 57], [78, 94], [62, 110], [0, 110], [8, 90], [50, 90], [58, 82], [58, 72], [52, 65], [12, 65], [0, 53], [0, 12]], E: [[0, 0], [78, 0], [70, 20], [20, 20], [20, 45], [62, 45], [54, 64], [20, 64], [20, 90], [78, 90], [70, 110], [0, 110]], A: [[26, 0], [52, 0], [78, 110], [58, 110], [53, 88], [25, 88], [20, 110], [0, 110]], T: [[0, 0], [78, 0], [70, 20], [49, 20], [49, 110], [29, 110], [29, 20], [8, 20]], L: [[0, 0], [20, 0], [20, 90], [78, 90], [70, 110], [0, 110]] }, HOLE = [[34, 22], [44, 22], [51, 70], [27, 70]], SLOT = [39, 48];
const LOOKS = { guard: { top: 'suit', tc: '#1c1a2a', tr: '#14131e', shoe: '#0c0b14', hat: 'helm', hatc: '#242036', vis: '#a044ff', neon: '#a044ff' }, high: { top: 'suit', tc: '#2a2440', tr: '#1a1728', shoe: '#0c0b14', hat: 'full', hatc: '#2e2846', vis: '#e0b0ff', neon: '#a044ff', coat: 1 }, captain: { top: 'suit', tc: '#120f1e', tr: '#120f1e', shoe: '#050409', hat: 'cap', hatc: '#1a1628', vis: '#a044ff', neon: '#a044ff', coat: 1, hs: 'messy', hc: 'black' }, friend: { top: 'jacket', tc: '#242036', tr: '#1a1728', shoe: '#0c0b14', hat: 'hood', hatc: '#2a263a', neon: '#a044ff' } };

// --- people ---
const actor = (kind, x, face, o = {}) => { const a = { L: lk(LOOKS[kind]), x: X(x), y: FLOOR, face, vx: 0, vy: 0, walk: 0, ang: 0, ox: x, ground: true, rest: 1, ...o }; actors.push(a); return a };
const go = (a, x, v = 46) => { a.to = X(x); a.v = v; return () => a.to == null };
const strike = (a, k, w = .28) => { a.atk = { k, t: 0, w, d: ATK[k].d }; return () => !a.atk || a.atk.t >= a.atk.w + ATK[k].h * a.atk.d };
function actorTick(a, dt) {
  if (a.to != null) { const d = a.to - a.x; a.vx = Math.sign(d) * a.v; if (Math.abs(d) <= a.v * dt) { a.x = a.to; a.to = null; a.vx = 0 } else { a.x += a.vx * dt; a.face = Math.sign(d); a.walk += dt * clamp(a.v * .17, 5, 21) } }
  if (a.atk) { a.atk.t += dt; if (a.atk.t > a.atk.w + a.atk.d) a.atk = null }
}
const knocked = () => { SHK = .3; pl.detained = null; tieTo('lock'); pl.vx = 0; pl.ko = 2; pl.thud = 0; TX.length = 0 };

// --- the scenes ---
function* titleScene() {
  mood = 0; fade = 1; tieTo('lock'); F = { x: X(-700), y: 250, vx: 62, vy: 0, a: 0, hit: 0 }; hatch = 0;
  const bank = X(-700) + 62 * 7.2; S = { x: bank + 40, y: 150, on: 0, bank };
  panTo([{ x: () => F.x + 26, y: () => F.y - 4, z: .42, d: 0, hold: 3 }, { x: () => F.x + 34, y: () => F.y + 2, z: .62, d: 4, hold: 99, line: 1 }]);
  yield fadeTo(0, 1.6); yield 3.6; F.vy = 9;
  yield until(1.1, k => { veil = k * k; F.a = .25 * k }); mood = 1; F.vy = -4; yield .7; SHK = .25;
  yield until(.3, k => { veil = 1 - k; F.a = -.1 });
  for (let i = 0; i < 9; i++) { shots.push({ x: F.x + 230, y: F.y - 70 + i * 13, vx: -620, vy: 90 + i * 8, l: .7, c: '#ffb050' }); yield .09 }
  shots.push({ x: F.x + 155, y: F.y - 33, vx: -620, vy: 132, l: .25, c: '#fff0c0' }); yield .25;
  F.hit = 1; F.vx = 14; F.vy = -46; SHK = .45; LGT.push({ x: F.x, y: F.y, r: 26, c: '#ffd070', l: .2, m: .2 });
  for (let i = 0; i < 16; i++) P.push({ x: F.x, y: F.y, vx: (Math.random() - .5) * 70, vy: -30 + (Math.random() - .5) * 60, g: 26, l: 1 + Math.random() * 1.4, m: 2.4, s0: 1.4, s1: 1, c: i % 3 ? '#d8b894' : '#7a5a44', a: 1 });
  yield .55; const ship = S; ship.x = F.x - 250; ship.bank = F.x - 40; ship.y = F.y - 105;
  panTo([{ x: F.x + 10, y: F.y - 24, z: 1.55, d: 1.7, hold: .3 }, { x: () => ship.x + 250, y: () => ship.y + 86, z: .92, d: 8.5, line: 1, hold: 99 }]);
  yield .5; ship.on = 1; SHK = .9; for (let i = 0; i < 70; i++) P.push({ x: ship.x + 60 + Math.random() * 400, y: ship.y + 30 + Math.random() * 110, vx: 30 + Math.random() * 120, vy: (Math.random() - .5) * 80, g: 0, l: 1 + Math.random(), m: 2, s0: 4, s1: 13, c: Math.random() < .5 ? '#43305c' : '#2a1f44', a: .7 });
  for (let i = 0; i < 11; i++) rebels.push({ r: 130 + hsh(i, 1, 2) % 110, h: 40 + hsh(i, 3, 2) % 45, p: i * .57, v: .55 + (hsh(i, 5, 2) % 40) / 90, i });
  yield 3; title = { n: 0, k: 0, s: 1 }; for (let i = 1; i <= 7; i++) { title.n = i; title.pop = t; SHK = .16; yield .21 }
  yield 2.6;
  panTo([{ x: () => ship.x + PORT[0], y: () => ship.y + PORT[1], z: .08, d: 2.5, hold: 9 }]);
  yield until(2.5, k => { title.k = k; if (k > .3) P.length = 0 }); fade = 1; panTo([{ x: 0, y: 0, z: 1 }]); yield .5; next('Opening 2: airship deck');
}
function* deckScene() {
  for (let i = 0; i < 7; i++) rebels.push({ bg: 1, p: i * 1.7, v: .35 + i % 3 * .12, i });
  SWAY.on = 1; SWAY.wind = 22; fade = 1; hint = 'Crouch (C) when a hit comes, or it lifts you off your feet'; yield fadeTo(0, .8); yield 2;
  for (const [side, f] of [[1, .5], [-1, .8], [1, .7], [1, 1], [-1, .9], [1, 1]]) {
    const r = { fly: 1, x: camX - side * 40 + (side < 0 ? VWz : 0), y: FLOOR - 120, vx: side * 250, vy: 24, side }; rebels.push(r); const at = pl.x + side * (70 + Math.random() * 50); let k = 0;
    yield () => side * (r.x - at) > 0 || (k += 1) > 400; for (let i = 0; i < 4; i++) shots.push({ x: r.x, y: r.y, vx: side * 150, vy: 330, l: .3 + i * .02, c: '#ffb050' }); r.vy = -70; yield .3;
    const bx = clamp(r.x, X(-250), X(400)); swayHit(side, f); LGT.push({ x: bx, y: FLOOR - 8, r: 80, c: '#ff9040', l: .35, m: .35 }); puff(bx, FLOOR - 8, 16, '#5a4a6a', 90); for (let i = 0; i < 18; i++) P.push({ x: bx, y: FLOOR - 4, vx: (Math.random() - .5) * 260, vy: -60 - Math.random() * 190, g: 420, l: .5 + Math.random() * .5, m: 1, s0: 2, s1: 1, c: i % 2 ? '#ffd070' : '#ff7040', a: 1, add: 1 });
    yield 2.1;
  }
  SWAY.on = .4; hatch = 1; hint = 'The hatch on the right is open'; yield () => pl.x > X(23 * T); tieTo('lock', { face: 1 }); yield fadeTo(1, .6); yield .4; next('Opening 3: overheard and grabbed');
}
function* grabScene() {
  SWAY.on = .3; fade = 1; const cap = actor('captain', 330, -1), man = actor('guard', 296, 1), post = actor('guard', 392, -1); hint = 'Walk on to the light in the wall'; yield fadeTo(0, .8);
  yield () => pl.x > X(12 * T); hint = ''; tieTo('lock', { duck: 1, face: 1 });
  panTo([{ x: X(318), y: FLOOR - 34, z: .52, d: 1.7, hold: 99 }]); yield 2.3; cap.face = 1; yield go(cap, 352, 26); yield 1.1; cap.face = -1; yield go(cap, 330, 26); yield 1.2;
  const g1 = actor('guard', pl.x - MID - 74, 1); go(g1, pl.x - MID - 12, 40); panTo([{ x: () => pl.x, y: () => pl.y - 22, z: .42, d: 1.25, hold: 99 }]); yield 1.6;
  g1.to = null; g1.vx = 0; SHK = .15; pl.detained = g1; tieTo('grab', { by: g1, dir: -1, pull: 30, face: 1 }); hint = 'A and D to struggle'; yield 3.4;
  hint = ''; tieTo('lock', { face: 1 }); pl.detained = null; yield strike(g1, 'cross', .22); knocked(); yield .5; yield lidTo(0, .5); fade = 1; yield 3; next('Opening 4: a friend');
}
function* friendScene() {
  SWAY.on = .3; tieTo('lock', { face: 1 }); fade = 0; lid = 0; pl.ko = 1.6; pl.thud = 1; const f = actor('friend', 24, -1, { duck: 1 });
  panTo([{ x: X(4), y: FLOOR - 20, z: .36, d: 0 }, { x: X(6), y: FLOOR - 24, z: .44, d: 6, hold: 99 }]);
  yield lidTo(.35, .7); yield lidTo(.08, .4); yield lidTo(.8, .9);
  yield strike(f, 'body', .5); pl.kit = 1; yield 1; f.atk = null; yield go(f, 13, 20); yield strike(f, 'body', .5); pl.kit = 2; yield 1.4;
  f.duck = 0; yield .5; f.face = -1; yield strike(f, 'stomp', .3); SHK = .3; yield .1; lid = 0; fade = 1; yield 3; next('Opening 5: off the deck');
}
function* kickScene() {
  SWAY.on = .45; SWAY.wind = 22; pl.kit = 2; tieTo('lock', { face: -1 }); lid = 0; fade = 0; for (const x of [-96, -58, -20, 18]) actor('high', x, 1); const cap = actor('captain', 78, 1);
  panTo([{ x: X(200), y: FLOOR - 26, z: .4, d: 0, hold: .9 }, { x: X(110), y: FLOOR - 42, z: .92, d: 3, hold: 99 }]);
  yield lidTo(.4, .6); yield lidTo(.1, .3); yield lidTo(1, .7); tieTo('bound', { face: -1 }); hint = 'Your arms are tied. A and D shuffle'; yield 5;
  hint = ''; tieTo('lock', { face: -1 }); yield go(cap, 140, 30); yield 2.2; yield go(cap, pl.x - MID - 21, 34); cap.face = 1; panTo([{ x: () => pl.x - 14, y: FLOOR - 28, z: .5, d: 1.1, hold: 99 }]); yield 1.5;
  yield strike(cap, 'kick', .4); SHK = .35; puff(pl.x, pl.y - 14, 5, '#8a7aa8', 50); tieTo('kick', { dir: 1, face: -1 });
  yield .45; panTo([{ x: () => pl.x + 6, y: () => pl.y - 10, z: .62, d: .35, hold: 99 }]); yield .55; yield fadeTo(1, .5); tieTo('lock'); ended = true;
}
const ship = (from, to) => { for (let x = -130; x < 130; x++) if (x < from || x > to) tile(x, x, -26, -1, NONE); else tile(x, x, -26, -4, NONE) };
const each = dt => {
  skyX += dt * 95 * (.4 + mood * .6); for (const a of actors) actorTick(a, dt); if (TIED.k === 'bound') pl.x = Math.max(pl.x, X(165)); if (TIED.k && pl.ko > 0) pl.ko = Math.max(pl.ko, 1.2);
  if (pl.kit === 2 && pl.rp) { const air = !pl.ground && !(pl.ko > 0); pl.rp[7] = air ? -1.3 : -.75; pl.rp[9] = air ? -.4 : -.75; pl.rp[8] = pl.rp[10] = .55 } // hands behind the back, until Animation has a pose for it
  if (F) { F.x += F.vx * dt; F.y += F.vy * dt; if (F.hit) { F.vy += 95 * dt; F.a += 7 * dt } }
  if (S && S.on) { S.on = Math.min(9, S.on + dt); S.x += 13 * dt; if (Math.random() < dt * 5) { const x = S.x + 40 + Math.random() * 400, y = S.y - 10 + Math.random() * 160; puff(x, y, 5, '#4a3a5a', 30); LGT.push({ x, y, r: 16 + Math.random() * 20, c: '#ff9040', l: .2, m: .2 }) } }
  for (const r of rebels) { if (r.bg) { const q = r.p + t * r.v, x = camX + VWz / 2 + Math.sin(q) * 260; r.vx = Math.cos(q); r.x = x; r.y = camY + 34 + r.i * 11 + Math.sin(q * 2.3) * 14; if (Math.random() < dt * 1.5) shots.push({ x, y: r.y, vx: Math.sign(r.vx) * 380, vy: 60, l: .3, c: '#ffb050' }) } else if (r.fly) { r.x += r.vx * dt; r.y += r.vy * dt } else if (S) { const q = r.p + t * r.v, ox = r.x; r.x = S.x + 235 + Math.cos(q) * r.r * 1.6; r.y = S.y + 74 + Math.sin(q * 1.3) * r.h * 1.5; r.vx = r.x - (ox ?? r.x); if (Math.random() < dt * 2.2) shots.push({ x: r.x, y: r.y, vx: Math.sign(r.vx || 1) * 420, vy: (S.y + 80 - r.y) * 3, l: .28, c: '#ffb050' }); if (Math.random() < dt * 1.6) shots.push({ x: S.x + 100 + Math.random() * 250, y: S.y + 60, vx: (Math.random() - .5) * 500, vy: -330, l: .4, c: '#c070ff' }) } }
  rebels = rebels.filter(r => !r.fly || Math.abs(r.x - pl.x) < 700); for (const q of shots) { q.x += q.vx * dt; q.y += q.vy * dt; q.l -= dt } shots = shots.filter(q => q.l > 0);
  if (!TIED.k && pl.y > FLOOR + 90) { pl.x = X(0); pl.y = FLOOR - 30; pl.vx = pl.vy = 0; pl.glide = false; pl.fallY = null; msg = 'You fell off. Back on deck'; msgT = 2 }
  if (pressed('Enter') && script && chained) { const n = { 1: '2: airship deck', 2: '3: overheard and grabbed', 3: '4: a friend', 4: '5: off the deck' }[place.nr]; if (n) { fade = 1; script = null; useScene('Opening ' + n, true); return } }
  for (let i = 0; i < 9 && script; i++) { if (typeof wait === 'function' ? !wait() : (wait -= dt) > 0) break; const now = script, q = now.next(); if (script !== now) break; if (q.done) { script = null; break } wait = q.value ?? 0 }
};

// --- drawing ---
function paintSky() {
  const bands = mood ? ['#0d0b1c', '#121026', '#191430', '#22193c', '#2e1f49', '#3d2653', '#50305c', '#6b3d62', '#8a4c62', '#a65e60'] : ['#2b3070', '#363a80', '#4a4590', '#5f529c', '#7560a8', '#8d6eb0', '#a57cb8', '#be8cb8', '#d79cb8', '#f0b8b0'], h = VHz / 10; bands.forEach((c, i) => R(g, 0, Math.floor(i * h), VWz + 1, Math.ceil(h) + 1, c));
  if (!mood) { glow(VWz * .74, VHz * .66, 60 * zoom, '#fff0d0', .8); glow(VWz * .74, VHz * .66, 16 * zoom, '#ffffff', 1) }
  const set = mood ? STORM : CALM; // the horizon tips against the deck, so you see the ship lean
  for (const [p, y0, n, s] of [[.12, .5, 5, .7], [.3, .68, 5, 1], [.6, .9, 4, 1.4]]) for (let i = 0; i < n; i++) { const c = set[(i + n) % 3], span = 620, x = ((i * span / n - (camX - MID) * p * .35 - skyX * p) % span + span) % span - 130, w = c.width * s, y = VHz * y0 - SWAY.hv * p * 2 - (x + w / 2 - VWz / 2) * Math.tan(SWAY.a) * .9 - c.height * s * .5 + (i % 2) * 14; g.drawImage(c, Math.round(x), Math.round(y), Math.round(w), Math.round(c.height * s)) }
}
function paintShots() { for (const q of shots) { const n = Math.hypot(q.vx, q.vy); ln(q.x - camX, q.y - camY, q.x - camX - q.vx / n * 11, q.y - camY - q.vy / n * 11, q.c) } }
function paintRebel(r) { g.save(); g.translate(Math.round(r.x - camX), Math.round(r.y - camY)); if (r.vx < 0) g.scale(-1, 1); g.drawImage(REBEL, -13, -7); g.restore() }
function paintFalcon() {
  const f = F, x = f.x - camX, y = f.y - camY; g.save(); g.translate(x, y); g.rotate(f.a); const w = f.hit ? Math.sin(t * 19) * 5 : Math.sin(t * 1.4) > .72 ? Math.sin(t * 15) * 5 : -1.5 + Math.sin(t * 2) * .8, q = (pts, c) => { g.fillStyle = c; g.beginPath(); pts.forEach((p, i) => g[i ? 'lineTo' : 'moveTo'](...p)); g.fill() };
  q([[1, 0], [-4, w * .9 - 1], [-13, w * 1.5], [-6, 1]], '#4a382e'); q([[-6, 0], [-13, -1.4], [-13, 1.8]], '#6a5040'); q([[-7, 0], [-2, -1.8], [5, -1.6], [7.5, 0], [4, 1.6], [-3, 1.6]], '#8a6a50'); q([[-3, 1.4], [4, 1.5], [6, .4], [-2, .4]], '#ead8c0'); q([[4, -1.7], [7, -.8], [9, .7], [6, .6]], '#33261f'); q([[7.2, -.4], [9, .7], [7.2, .6]], '#ffc040');
  q([[3, -.6], [-1, w - 1.5], [-11, w * 2.1], [-6, w * .8 + .8], [-3, .6]], '#6e5240'); q([[-1, w - 1.5], [-11, w * 2.1], [-6, w * 1.4]], '#a88468'); g.restore();
}
function paintTitle() {
  if (S) { for (const r of rebels) if (r.i % 2) paintRebel(r); if (S.on) { const k = Math.min(1, S.on - 1); g.globalAlpha = Math.min(1, k * 5); for (const [x, y] of [[4, 78], [22, 44], [30, 104]]) glow(S.x + x - 8 - camX, S.y + y - camY, 26 + Math.sin(t * 30 + x) * 3, '#a044ff', .9); g.globalAlpha = Math.min(1, k * 5); g.drawImage(SHIP, Math.round(S.x - (1 - k) * (1 - k) * 150 - camX), Math.round(S.y - camY)); g.globalAlpha = 1 } if (mood) { const k = clamp((S.on - 1) / 9, 0, 1); g.globalAlpha = 1 - k * .8; g.drawImage(BANK, Math.round(S.bank - 330 - k * 260 - camX), Math.round(S.y - 60 - camY)); g.globalAlpha = 1 } for (const r of rebels) if (!(r.i % 2)) paintRebel(r) }
  paintShots(); if (F) paintFalcon(); if (veil > 0) { g.globalAlpha = veil; R(g, 0, 0, VWz + 1, VHz + 1, '#e4d4ea'); g.globalAlpha = 1 }
}
function paintHull(indoor) { // plates and tiles in the dark, angular look of the Empire
  for (let ty = Math.max(0, Math.floor(camY / T)); ty * T < camY + VHz && ty < MH; ty++) for (let tx = Math.floor(camX / T); tx * T < camX + VWz; tx++) { const k = O(tx, ty), x = tx * T - camX, y = ty * T - camY; if (k === 1) { const top = O(tx, ty - 1) !== 1; R(g, x, y, T, T, (tx + ty) % 2 ? EMP.hull : '#1c192b'); R(g, x + 15, y, 1, T, EMP.dark); R(g, x, y + 15, T, 1, EMP.dark); if (top) { R(g, x, y, T, 1, EMP.edge); R(g, x, y + 3, T, 1, EMP.light) } if (O(tx, ty + 1) !== 1 && !indoor) for (let i = 0; i < 4; i++) R(g, x + i * 4, y + T, 4, 3 + ((tx * 4 + i) % 5), EMP.dark) } else if (k === 4) { R(g, x + 2, y, 2, T, EMP.edge); R(g, x + 12, y, 2, T, EMP.edge); for (const q of [3, 11]) R(g, x + 2, y + q, 12, 2, '#6a5a98') } }
}
function paintRoom(x0, x1, dim) { // a wall behind the people, with slanted ribs and light strips
  const y0 = FLOOR - 6 * T - camY; R(g, X(x0) - camX, y0, x1 - x0, 6 * T, dim ? '#0c0a14' : '#12101c'); for (let x = x0; x < x1; x += 48) { const X0 = X(x) - camX; for (let i = 0; i < 96; i += 2) R(g, X0 + 10 + Math.abs(48 - i) * .3, y0 + i, 4, 2, dim ? '#15121f' : '#1e1a2c'); R(g, X0 + 30, y0 + 14, 14, 2, dim ? '#4a2078' : EMP.light); if (!dim) glow(X0 + 37, y0 + 15, 34, '#a044ff', .35) }
}
function paintPeople() { const behind = actors.filter(a => a !== TIED.by), h = pl.kit; for (const a of behind) drawRig(a, a.L, {}); drawPlayer(); if (TIED.k === 'grab' && TIED.by) { const a = TIED.by; drawRig(a, a.L, {}); const x = pl.x - camX, y = pl.y - camY; seg(g, x - 9, y - 21, x + 2, y - 23, 3, '#1c1a2a'); R(g, Math.round(x + 1), Math.round(y - 25), 5, 3, '#2c2840') }
  if (h && !(pl.dying > 0)) { const x = Math.round(pl.x - camX), y = Math.round(pl.y - camY), lie = pl.ko > 0, f = pl.face; if (lie) { R(g, x - 5, y - 8, 9, 3, '#4a4460'); R(g, x - 4, y - 8, 7, 1, EMP.hot); if (h > 1) R(g, x + 5, y - 5, 2, 2, t % .6 < .3 ? '#ff4060' : '#6a1a30') } else { R(g, x - f * 6 - 2, y - 24, 4, 9, '#4a4460'); R(g, x - f * 6 - 2, y - 24, 4, 1, EMP.hot); R(g, x - f * 7 - 1, y - 14, 3, 3, EMP.light); R(g, x - f * 7, y - 13, 1, 1, t % .6 < .3 ? '#ff4060' : '#6a1a30') } } }
function paintDeck() { paintSky(); for (const r of rebels) paintRebel(r); const x = X(23 * T) - camX, y = FLOOR - camY; if (place.nr === 2) { g.drawImage(HATCH[hatch], x - 10, y - 60); if (hatch) glow(x + 16, y - 20, 46, '#a044ff', .8) } paintHull(); paintPeople(); paintShots() }
function paintInside() { R(g, 0, 0, VWz + 1, VHz + 1, '#050409'); if (place.nr === 3) { paintRoom(-320, 224); paintRoom(240, 480); const x = X(366) - camX, y = FLOOR - camY; R(g, x, y - 20, 24, 20, EMP.plate); R(g, x, y - 20, 24, 2, EMP.edge); R(g, x + 9, y - 15, 6, 11, EMP.light); glow(x + 12, y - 10, 26, '#a044ff', .7) } else paintRoom(-160, 160, 1); paintHull(1); if (place.nr === 3) { const x = X(14 * T) - camX, y = FLOOR - camY; R(g, x, y - 34, T, 12, '#2a1846'); for (let i = 0; i < 4; i++) R(g, x, y - 33 + i * 3, T, 1, EMP.hot); glow(x + 4, y - 28, 22, '#a044ff', .8) } paintPeople() }
function hudOpening(W, H) {
  if (title) { const e = title.k, s = Math.pow(46, e * e * (3 - 2 * e)), lw = 78, gap = 8, X0 = (W - 7 * lw - 6 * gap) / 2, Y0 = 118, nx = X0 + 2 * (lw + gap) + SLOT[0], ny = Y0 + SLOT[1], m = Math.min(1, e * 1.9), k = m * m * (3 - 2 * m), px = nx + (W / 2 - nx) * k, py = ny + (H / 2 - ny) * k;
    g.save(); g.translate(px, py); g.scale(s, s); g.translate(-nx, -ny); [...'SEATTLE'].forEach((ch, i) => { if (i >= title.n) return; const p = i === title.n - 1 ? 1 + .35 * Math.max(0, 1 - (t - title.pop) * 6) : 1; g.save(); g.translate(X0 + i * (lw + gap) + lw / 2, Y0 + 55); g.scale(p, p); g.translate(-lw / 2, -55); const path = new Path2D(); const add = pts => { pts.forEach((q, j) => path[j ? 'lineTo' : 'moveTo'](...q)); path.closePath() }; add(LET[ch]); if (ch === 'A') add(HOLE); g.translate(4, 5); g.fillStyle = '#1a0a30'; g.fill(path, 'evenodd'); g.translate(-4, -5); g.fillStyle = '#f4ecff'; g.fill(path, 'evenodd'); g.lineWidth = 2.5; g.strokeStyle = EMP.light; g.stroke(path); g.restore() }); g.restore() }
  if (lid < 1) { const h = (1 - lid) * H / 2; for (let x = 0; x < W; x += 8) { const c = Math.pow((x + 4 - W / 2) / (W / 2), 2) * 70 * Math.min(1, lid * 3) * (1 - lid), k = Math.min(H / 2, h + c); R(g, x, 0, 8, Math.ceil(k), '#000'); R(g, x, H - Math.ceil(k), 8, Math.ceil(k), '#000') } }
  if (fade > 0) { g.globalAlpha = Math.min(1, fade); R(g, 0, 0, W, H, '#000'); g.globalAlpha = 1 }
  if (hint && fade < .5) txt(hint, W / 2, H - 24, '#ffffff', 'center'); if (chained && place.nr < 5 && fade < .5 && !hint) txt('Enter skips', W - 8, H - 16, '#8f86d8', 'right'); if (ended) txt(place.nr === 5 ? 'The fall comes next. Not built yet' : 'End of this part', W / 2, H / 2 - 4, '#ffffff', 'center');
}
const opening = (nr, note, script, o) => ({ nr, note, each, hud: hudOpening, start: () => begin(script), ...o });
Object.assign(SCENES, {
  'Opening: all of it': { nr: 0, note: 'The five parts in a row, Enter skips', start() { chained = true; useScene('Opening 1: title', true) } },
  'Opening 1: title': opening(1, 'Falcon, airship, through the A', titleScene, { paint() { paintSky(); paintTitle() } }),
  'Opening 2: airship deck': opening(2, 'Sway, hits, falling over', deckScene, { paint: paintDeck, build() { ship(-17, 27); tile(8, 13, 3, 3); tile(7, 7, 0, 3, RUNGS); tile(-12, -10, 0, 0); tile(-17, -17, 0, 0); tile(18, 18, 0, 0) } }),
  'Opening 3: overheard and grabbed': opening(3, 'Camera to the captain and back', grabScene, { at: -7, paint: paintInside, build() { ship(-20, 30); tile(-20, 30, 6, 9); tile(-20, -20, 0, 6); tile(14, 14, 0, 6); tile(30, 30, 0, 6) } }),
  'Opening 4: a friend': opening(4, 'Waking up, glider, out again', friendScene, { paint: paintInside, build() { ship(-10, 10); tile(-10, 10, 6, 9); tile(-10, -10, 0, 6); tile(10, 10, 0, 6) } }),
  'Opening 5: off the deck': opening(5, 'Tied up, then the kick', kickScene, { at: 12.8, paint: paintDeck, build() { ship(-22, 13) } }),
});
