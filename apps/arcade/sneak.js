// SNEAK: a street that never stops moving to the right, a crowd, and the players somewhere in it, each with a random look like everybody else.
// It has its own small world: x runs along the street without end, dz is how far from the wall somebody stands (0 at the wall, SD at the camera).
// People and players walk by the same rules (walkOn), so that nobody can be told apart by how they move. All numbers are in rules.js (SNEAK).
const WY = 122, SD = 202, KERB = 58; // where the ground meets the wall, how deep the street is, where the pavement ends
const STREET = { id: 'street', name: 'THE STREET', flat: WY }; // flat: matAt and the others in maps.js then know only this one ground
const CROWD = [], STUFF = []; // everybody on the street, players too. Obstacles: { x0, x1, z0, z1, pic, k }
const STR = { made: 0, feed: [], walls: new Map(), end: 0 };
const viewW = () => VW * SNEAK.zoom, pickOf = L => L[Math.random() * L.length | 0];

// --- what stands around: pictures drawn here, taken from the other maps, and the cars of the Cars app ---
const AWN = [['#c8325a', '#f0d8e0'], ['#2a8f9c', '#d8f0f0'], ['#d08a2a', '#f8ecd0'], ['#6a4ac0', '#e0d8f8']];
const stallArt = (n, word) => () => canvas(52, 46, c => {
  const [a, b] = AWN[n]; for (const x of [2, 48]) { R(c, x, 12, 2, 34, '#0f0d20'); R(c, x, 12, 1, 34, '#5a5880') } R(c, 3, 12, 46, 17, 'rgba(10,8,26,.72)'); R(c, 6, 14, 40, 1, '#ffd890');
  R(c, 1, 28, 50, 18, '#0f0d20'); R(c, 2, 29, 48, 2, '#a07858'); R(c, 2, 31, 48, 14, '#5c3d3c'); for (let x = 8; x < 50; x += 8) R(c, x, 31, 1, 14, '#432a30'); ptxt(c, word, 26 - pfw1(word) / 2, 36, '#ffd890');
  for (let i = 0; i < 9; i++) { const q = [['#ff6a4a', '#ffb03a', '#7ad05a'], ['#8ad0ff', '#c8e8ff', '#5a9ad0'], ['#ffd23e', '#ff8a3a', '#fff0c0'], ['#38e8ff', '#ff4fa8', '#b8a0ff']][n]; R(c, 5 + i * 5, 24, 4, 5, '#0f0d20'); R(c, 6 + i * 5, 25 + i % 2, 3, 3, q[i % 3]) }
  for (let i = 0; i < 10; i++) { const col = i % 2 ? a : b; R(c, 1 + i * 5, 3, 5, 9, shade(col, -30)); R(c, 1 + i * 5, 1, 5, 6, col); R(c, 2 + i * 5, 12, 3, 2, shade(col, -30)) } R(c, 0, 0, 52, 1, '#0f0d20');
});
const OWN = {
  stall0: stallArt(0, 'FRUIT'), stall1: stallArt(1, 'FISH'), stall2: stallArt(2, 'NOODLES'), stall3: stallArt(3, 'PHONES'),
  dumpster: () => canvas(44, 28, c => { R(c, 0, 3, 44, 22, '#0c0a18'); R(c, 1, 8, 42, 16, '#2c5a4c'); for (let x = 5; x < 42; x += 8) { R(c, x, 9, 2, 14, '#1e4238'); R(c, x + 2, 9, 1, 14, '#46806a') } R(c, 0, 3, 44, 5, '#0c0a18'); R(c, 1, 4, 20, 3, '#4a8a74'); R(c, 23, 2, 20, 3, '#3c7462'); R(c, 6, 0, 9, 4, '#1a1830'); R(c, 28, 14, 10, 6, '#8a4a30'); for (const x of [4, 36]) R(c, x, 25, 4, 3, '#0c0a18') }),
  tires: () => canvas(18, 20, c => { for (let i = 0; i < 4; i++) { const y = 15 - i * 5, x = i % 2; R(c, x, y, 17, 5, '#07060f'); R(c, x + 1, y + 1, 15, 3, '#26243a'); for (let k = 2; k < 15; k += 3) R(c, x + k, y + 1, 1, 3, '#3c3a56') } }),
  fire: () => canvas(16, 22, c => { R(c, 0, 2, 16, 20, '#0c0a18'); R(c, 1, 3, 14, 18, '#5a3428'); for (const y of [8, 14]) R(c, 1, y, 14, 1, '#8a5438'); R(c, 1, 3, 3, 18, '#74452f'); R(c, 1, 2, 14, 2, '#ffb040'); for (const x of [6, 10]) R(c, x, 17, 2, 2, '#ff8a30') }),
  cones: () => canvas(34, 14, c => { for (const x of [0, 12, 24]) { R(c, x, 12, 10, 2, '#0c0a18'); for (let y = 0; y < 12; y++) { const w = 2 + (y >> 1); R(c, x + 5 - (w >> 1), y, w, 1, y > 4 && y < 8 ? '#f0ece0' : '#ff7a2a') } } }),
  bags: () => canvas(30, 15, c => { for (const [x, y, r] of [[7, 8, 6], [22, 8, 6], [15, 7, 7]]) { disc(c, x, y, r, '#07060f'); disc(c, x, y, r - 1, '#24223a'); R(c, x - 3, y - 3, 2, 3, '#4a4870'); R(c, x - 1, y - r - 1, 3, 2, '#7a5cff') } }),
};
const stuffArt = k => k.startsWith('car:') ? IMG.cars[k.slice(4)] : OWN[k] ? memo('own' + k, OWN[k]) : artOf(k).st[0];
function put(k, x, z1, deep) { const pic = stuffArt(k), car = k.startsWith('car:'), pad = car ? 3 : 1; STUFF.push({ k, pic, x: Math.round(x - pic.width / 2), x0: x - pic.width / 2 + pad, x1: x + pic.width / 2 - pad, z0: z1 - deep, z1, foot: car ? 48 - carFoot(pic) : 0, sd: Math.random() * 9 }) }
// the pictures of the cars have some empty rows below the wheels
const carFoot = pic => pic.foot ??= (() => { const D = pic.getContext('2d').getImageData(0, 0, pic.width, pic.height).data; for (let y = pic.height; y--;) for (let x = 0; x < pic.width; x++) if (D[(y * pic.width + x) * 4 + 3] > 90) return y + 1; return pic.height })();
// Three rows of things: along the wall, parked at the kerb, parked on the far side. Between them there is always a way through.
function furnish(x0, x1) {
  const cars = Object.keys(IMG.cars), clear = (x, z0, z1) => !STUFF.some(o => Math.abs((o.x0 + o.x1) / 2 - x) < 62 && o.z0 < z1 + 12 && o.z1 > z0 - 12); if (!STUFF.length) STR.next = [40, 70, 90, 140, 100].map(q => x0 + rnd(0, q));
  // each row remembers where its next thing goes, so that nothing overlaps from one stretch of the street to the next
  const row = (i, a, b, f) => { for (; STR.next[i] < x1; STR.next[i] += rnd(a, b)) f(STR.next[i]) };
  row(0, 95, 170, x => put(kind().stalls ? 'stall' + (STR.stall = (STR.stall + 1 || 0) % 4) : pickOf(['stall0', 'stall1', 'stall2', 'stall3', 'stall0', 'stall2', 'dumpster', 'kiosk', 'booth', 'crates2', 'bags', 'barrels']), x, 16, 14));
  row(1, 84, 190, x => put('car:' + pickOf(cars), x, 92, 17)); row(2, 100, 230, x => put('car:' + pickOf(cars), x, 194, 17));
  row(3, 130, 280, x => { const z = rnd(130, 146); if (clear(x, z - 14, z)) put(pickOf(['barricade', 'cones', 'tires', 'crate', 'fire', 'trunks', 'coalcart', 'cones', 'dumpster']), x, z, 12) });
  row(4, 120, 220, x => { if (clear(x, 40, 50)) put(pickOf(['mailbox', 'planter', 'fire', 'bags', 'column']), x, 50, 8) }); STR.made = x1; kind().built?.(x0, x1);
}
const stuffAt = (x, z, m = 0) => STUFF.find(o => x > o.x0 - m && x < o.x1 + m && z > o.z0 - m && z < o.z1 + m);

// --- the people ---
const nextFace = () => lookOf(anyLook()); // players and strangers alike: a new random look for everybody, every round
function person(L, x, z, p) { const s = Math.random() < .5 ? 1 : -1; return { L, p, x, y: WY, dz: z, vx: 0, vz: 0, dv: 0, face: s, ang: s > 0 ? 0 : Math.PI, ground: true, walk: rnd(0, 9), ox: rnd(0, 9), rt: t, ads: 0, kick: 0, spread: 0, inst: 0, col: p?.col, plan: null, left: 0, fear: 0, wait: 0, odd: 0, seen: 0, draw: 0, out: 0, cd: 0, mag: maxMag(), more: 0, was: {} } }
const freeSpot = (x0, x1) => { for (let i = 0; i < 60; i++) { const x = rnd(x0, x1), z = rnd(10, SD - 8); if (!stuffAt(x, z, 7)) return [x, z] } return [x0, 112] };
const walkers = () => CROWD.filter(m => !m.p && !m.dead);

// Everybody walks like this. ix iz = where to, run and duck as for the players
function walkOn(m, ix, iz, run, duck, dt) {
  const l = Math.hypot(ix, iz), v = l < .3 ? 0 : duck ? SNEAK.duck : run ? SNEAK.run : SNEAK.walk, k = Math.min(1, dt * 11), tx = v ? ix / l * v : 0, tz = v ? iz / l * v * .8 : 0; now = Math.hypot(m.vx, m.vz); m.slideCd = Math.max(0, (m.slideCd || 0) - dt); m.slide = Math.max(0, (m.slide || 0) - dt);
  if (duck && !m.wasDuck && !m.slideCd && now > SNEAK.run * .65) { m.slide = SNEAK.slide; m.slideCd = SNEAK.slideCd; m.sdir = [m.vx / now, m.vz / now]; ZO = m.dz; puff(m.x, WY - 2, 6, '#8a86a8', 40); ZO = 0 } m.wasDuck = duck;
  if (m.slide > 0) { const v = SNEAK.run * (.45 + 1.3 * Math.pow(m.slide / SNEAK.slide, 1.3)); m.vx = m.sdir[0] * v; m.vz = m.sdir[1] * v } else { m.vx += (tx - m.vx) * k; m.vz += (tz - m.vz) * k } m.duck = duck || m.slide > 0; m.block = false;
  let x = m.x + m.vx * dt; if (stuffAt(x, m.dz, 4) && !stuffAt(m.x, m.dz, 4)) { x = m.x; m.vx = m.slide = 0; if (Math.abs(ix) > .3) m.block = true } m.x = x;
  let z = clamp(m.dz + m.vz * dt, 7, SD - 5); if (stuffAt(m.x, z, 4) && !stuffAt(m.x, m.dz, 4)) { z = m.dz; m.vz = m.slide = 0; if (Math.abs(iz) > .3) m.block = true } m.dz = z; m.dv = Math.abs(m.vz);
  const s = Math.hypot(m.vx, m.vz); if (s > 6) m.walk += dt * clamp(s * .17, 5, 23) * (Math.abs(m.vx) > 4 ? Math.sign(m.vx) * m.face || 1 : 1); if (!m.out && Math.abs(tx) > 4 && !(m.slide > 0)) m.face = Math.sign(tx);
}
// What a stranger does next: mostly to the right, but also a stop, a few steps back, across the street, or a look at a stand
function nextPlan(m) {
  const w = viewW(), x = m.x - camX, r = Math.random(), go = (a, s, run) => { m.plan = { ix: Math.cos(a), iz: Math.sin(a), run }; m.left = s }, stay = s => { m.plan = { ix: 0, iz: 0 }; m.left = s };
  if (m.block) return go(pickOf([-1, 1]) * Math.PI / 2 + rnd(-.3, .1), rnd(.4, .9)); if (x > w + 6 && !m.p) return r < .35 ? stay(rnd(.5, 2)) : go(Math.PI + rnd(-.5, .5), rnd(.8, 2));
  if (m.home) return r < .5 ? stay(rnd(1, 3)) : go(Math.PI + rnd(-.4, .4), rnd(1, 3)); if (x < 70 && r < .75) return go(rnd(-.4, .4), rnd(1.5, 3.5));
  const o = r > (kind().stalls ? .68 : .93) && STUFF.find(o => o.k.startsWith('stall') && o.x0 > m.x - 40 && o.x1 < m.x + 90); if (o) { m.plan = { to: [rnd(o.x0 + 6, o.x1 - 6), o.z1 + rnd(7, 12)] }; m.left = 5; return }
  if (r < .5) go(Math.random() < .5 ? pickOf([0, 0, 0, Math.PI / 4, -Math.PI / 4]) : rnd(-.7, .7), rnd(.8, 3.4)); else if (r < .53) go(rnd(-.4, .4), rnd(.6, 1.5), true); else if (r < .62) go(Math.PI + rnd(-.8, .8), rnd(.4, 1.8)); else if (r < .72) go(pickOf([-1, 1]) * Math.PI / 2 + rnd(-.3, .3), rnd(.4, 1.5)); else stay(rnd(.4, 3.2));
}
function stroll(m, dt) { // returns where to, for strangers and for calm bots
  if (m.wait > 0 && (m.wait -= dt) <= 0) { const r = Math.random(), a = Math.atan2((m.dz - m.from[1]) * .7, m.x - m.from[0]) + rnd(-.6, .6); m.fear = m.left = rnd(1.2, 3); m.plan = r < .7 ? { ix: Math.cos(a), iz: Math.sin(a), run: true } : r < .88 ? { ix: 0, iz: 0, duck: true } : { ix: 0, iz: 0 } }
  m.fear = Math.max(0, m.fear - dt); if ((m.left -= dt) <= 0 || !m.plan) nextPlan(m); else if (m.block && !m.plan.duck) { m.stuck = (m.stuck || 0) + dt; if (m.stuck > .22) { m.stuck = 0; nextPlan(m) } } const q = m.plan;
  if (q.to) { const dx = q.to[0] - m.x, dz = q.to[1] - m.dz; if (Math.hypot(dx, dz) < 4) { m.plan = { ix: 0, iz: 0 }; m.left = rnd(1.5, 4); return m.plan } return { ix: dx, iz: dz } } return q;
}
// where somebody of the crowd goes: their own plan, changed by the kind of game
const wish = (m, dt) => { const s = stroll(m, dt), k = kind(), q = k.mind ? k.mind(m, s, dt) : s; if (!q.run) { m.dive = null; return q } m.dive ??= Math.random() < SNEAK.slideHit ? rnd(.4, 2) : 99; if ((m.dive -= dt) > 0) return q; m.dive = null; return { ...q, duck: true } }; // some of those who run slide, so that a slide is no proof
function scare(x, z, far = 1) { for (const m of CROWD) if (!m.dead && Math.hypot(m.x - x, m.dz - z) < SNEAK.fear * far && Math.random() < (kind().calm ?? .85) * SNEAK.react) { m.wait = rnd(.08, .6) / SNEAK.react; m.from = [x, z] } }

// --- the guns: hidden until somebody aims or fires ---
// everybody has the hidden pistol, unless the guns have to be found first (sneakmodes.js, FINDERS KEEPERS): then what was picked up, or nothing
const PLAIN = {}, gunNow = m => kind().guns ? m.gun : Object.assign(PLAIN, GUN[0], { cd: SNEAK.cd, err: SNEAK.err, draw: SNEAK.draw, range: Infinity }), fists = m => !!kind().guns && m.mag < 1, reach = m => fists(m) ? SKIND.finders.hunt : Math.min(SNEAK.range, gunNow(m)?.range ?? 0), gridNow = m => m.gun ? gridOfGun(m.gun.id) : gunGrid(0);
const chest = m => (m.duck ? 11 : 20);
function gunTick(m, c, dt) {
  const w = gunNow(m), can = GAME.state === 'fight' && !!w && !fists(m); if (kind().guns) punchTick(m, c, dt); m.cd -= dt; m.kick = Math.max(0, m.kick - dt * 8); m.seen = Math.max(0, m.seen - dt); if (!kind().once && m.mag < maxMag() && (m.more += dt) > SNEAK.refill) { m.more = 0; m.mag++ }
  if (can && c.fire && !m.was.fire) m.want = .3 + w.draw; m.want = Math.max(0, (m.want || 0) - dt); const up = can && (c.aim || m.want > 0 || m.burst > 0); m.out = up ? SNEAK.hide : Math.max(0, m.out - dt); m.draw = m.out > 0 ? Math.min(1, m.draw + dt / (w?.draw || SNEAK.draw)) : 0; m.ads = clamp(m.ads + (c.aim && m.out ? dt : -dt) * 6, 0, 1);
  if (m.out > 0) { m.seen = 1; let to = null; if (c.mouse) to = Math.atan2(camY + MS.y * VHz - (WY + m.dz - chest(m)), camX + MS.x * VWz - m.x); else if (c.ang != null) to = c.ang; else if (Math.hypot(c.ax, c.ay) > .12) to = Math.atan2(c.ay, c.ax); else if (!c.aim && Math.hypot(c.mx, c.mz) > .3) to = Math.atan2(c.mz, c.mx); if (to != null) m.ang += wrapA(to - m.ang) * Math.min(1, dt * (c.mouse ? 40 : m.ads > .5 ? 11 : 26)); m.ang = wrapA(m.ang); m.face = Math.cos(m.ang) >= 0 ? 1 : -1 } else m.ang = m.face > 0 ? 0 : Math.PI;
  if (!can) { m.burst = 0; return } if (m.burst > 0 && m.cd <= 0) { m.burst = m.mag > 0 ? m.burst - 1 : 0; if (m.mag > 0) fireAt(m, w, true); m.cd = m.burst > 0 ? .07 : w.cd; return }
  if (m.want > 0 && m.draw >= 1 && m.cd <= 0) { m.want = 0; if (m.mag < 1) { m.cd = .3; ZO = m.dz; TX.push({ x: m.x, y: WY - 42, s: 'EMPTY', l: .8, c: '#c8d0f8' }); return } fireAt(m, w); if (w.burst) { m.burst = w.burst - 1; m.cd = .07 } }
}
// no gun, or an empty one: the same button is a punch at whoever stands in front. One is enough, as with a bullet
function punchTick(m, c, dt) {
  const a = m.atk, K = SKIND.finders; if (a) { a.t += dt; if (!a.done && a.t >= a.w + a.d * ATK[a.k].h) { a.done = 1; land(m) } if (a.t >= a.w + a.d) m.atk = null; return }
  if (GAME.state !== 'fight' || !fists(m) || !c.fire || m.was.fire || m.cd > 0) return; const s = c.mouse ? camX + MS.x * VWz - m.x : c.ang != null ? Math.cos(c.ang) : Math.abs(c.ax) > .3 ? c.ax : 0; if (s) m.face = Math.sign(s); m.cd = K.rest; m.out = m.want = 0; m.seen = 1.5; m.right = !m.right; const k = m.right ? 'cross' : 'jab'; m.atk = { k, t: 0, w: .05, d: ATK[k].d, done: 0 };
}
function land(m) {
  const r = SKIND.finders.punch, [v] = near(m, r, v => (v.x - m.x) * m.face > -3 && Math.abs(v.dz - m.dz) < 14); if (!v) return; const x = v.x - m.face * 3; ZO = v.dz; for (let i = 0; i < 9; i++) { const a = i * .7; P.push({ x, y: WY - 24, vx: Math.cos(a) * 80, vy: Math.sin(a) * 80, g: 0, l: .18, m: .18, s0: 2, s1: 1, c: i % 2 ? '#ffffff' : '#ffd23e', a: 1 }) } ZO = 0;
  fall(v, m, { x, y: WY + v.dz - 24, vx: m.face * 170, vy: -20, fist: 1 }); scare(m.x, m.dz, .3);
}
function fireAt(m, w, more) {
  const e = w.err * (1 - .75 * m.ads) + (Math.hypot(m.vx, m.vz) > 10 ? .03 : 0), a = m.ang + rnd(-e, e), G = gunAt(m), x = m.x + m.face * G[0] + Math.cos(m.ang) * (w.muzzle || 8), y = WY + G[1] + Math.sin(m.ang) * (w.muzzle || 8); m.mag--; m.cd = w.cd; m.kick = 1; m.seen = 4;
  const n = w.pellets || 1, v = w.speed * SNEAK.shot; for (let i = 0; i < n; i++) { const q = n > 1 ? a + (i / (n - 1) - .5) * 2 * w.fan : a, c = Math.cos(q), s = Math.sin(q); BUL.push({ by: m, x: m.x + c * 8, y: WY + m.dz - chest(m) + s * 8, vx: c * v, vy: s * v, l: Math.min(SNEAK.range, w.range) / v, through: w.through || 0, jump: w.jump, boom: w.boom, h: chest(m), dz: 0, trc: w.trc }) } ZO = m.dz;
  FL.push({ x, y, a, as: [a], sp: w.speed, pw: 1, l: .07 }); LGT.push({ x, y, r: 40, c: '#ffb050', l: .1, m: .1 }); SHL.push({ x: m.x, y: WY - 21, vx: -m.face * rnd(40, 80), vy: -rnd(90, 140), r: 0, vr: rnd(-20, 20), t: 1, l: 4 }); m.p?.dev?.shake(.4, 80); if (!more) scare(m.x, m.dz, w.loud); ZO = 0;
}
const bodyHit = (m, x, z) => Math.abs(m.x - x) < 7 && Math.abs(m.dz - z) < (m.slide > 0 ? 4 : m.duck ? 6 : 9); // z = the lane under the shot
function flyShots(dt) {
  for (let i = BUL.length; i--;) { const b = BUL[i], n = 8, d = dt / n * BSP; let gone = false; ZO = 0;
    for (let s = 0; s < n && !gone; s++) { b.x += b.vx * d; b.y += b.vy * d; b.l -= d; const z = b.y + b.h - WY, o = stuffAt(b.x, z); if (b.l <= 0 || b.x < camX - 40 || b.x > camX + viewW() + 40 || z > SD + 20) gone = true; else if (z < -2 || o) { sparks(b.x, b.y, b); gone = true } else { const v = CROWD.find(m => m !== b.by && !m.dead && bodyHit(m, b.x, z)); if (v && b.boom) gone = true; else if (v) { fall(v, b.by, b); if (b.jump) leap(v, b); if (b.through-- <= 0) gone = true } } if (b.boom && !gone && s % 4 === 0) P.push({ x: b.x, y: b.y, vx: rnd(-8, 8), vy: rnd(-14, 2), g: 0, l: rnd(.3, .6), m: .6, s0: 2, s1: 4, c: Math.random() < .3 ? '#ffb040' : '#8a86a0', a: .8 }) }
    if (gone) { BUL.splice(i, 1); if (b.boom) blast({ x: b.x, z: clamp(b.y + b.h - WY, 4, SD) }, { wide: b.boom[0], deep: b.boom[1] }, b.by) } }
}
function leap(v, b) { // the ARC RIFLE: from whoever was hit to one more person close by
  const [q] = near(v, b.jump, q => q !== b.by); if (!q) return; fall(q, b.by, { ...b, vx: Math.sign(q.x - v.x || 1) * 200, vy: 0 }); for (let i = 0; i < 16; i++) { const k = i / 15; P.push({ x: mix(v.x, q.x, k) + rnd(-2, 2), y: WY - 20 + mix(v.dz, q.dz, k) + rnd(-3, 3), vx: 0, vy: 0, g: 0, l: .25, m: .25, s0: 3, s1: 1, c: i % 2 ? '#ffffff' : '#8ad0ff', a: 1 }) }
}
function fall(v, by, b) {
  dropGun(v); Object.assign(v, { dead: true, dt: 0, thud: 0, hb: { h: clamp(WY + v.dz - b.y, 6, 28), vx: b.vx, vy: b.vy, t }, ads: 0, out: 0, duck: false, slide: 0, atk: null, ko1: b.fist }); ZO = v.dz; if (!b.fist) for (let k = 0; k < 9; k++) P.push({ x: v.x, y: WY - 20, vx: rnd(-40, 40) + Math.sign(b.vx) * 24, vy: rnd(-80, -20), g: 320, l: .5, m: .5, s0: 2, s1: 2, c: '#a01818', a: 1 }); ZO = 0;
  if (!v.p) { if (by?.p && !kind().white) { ZO = v.dz; TX.push({ x: v.x, y: WY - 44, s: 'WRONG ONE', l: 1.1, c: '#c8d0f8' }); ZO = 0 } return } v.p.dev?.shake(1, 260); if (!by?.p || by === v) return news(`${v.p.name} ${by === v ? 'WAS TOO CLOSE TO THE EXPLOSION' : b.why || 'WAS SHOT BY A STRANGER'}`, v.p.col); by.p.kills++; if (!kind().once) by.mag = maxMag(); by.p.dev?.shake(.6, 160); news(`${by.p.name} ${b.fist ? 'KNOCKED OUT' : 'FOUND'} ${v.p.name}`, by.p.col); LGT.push({ x: v.x, y: WY + v.dz - 20, r: 60, c: v.p.col, l: .4, m: .4 });
}
const news = (s, c) => STR.feed.push({ s, c, l: 4 });

// --- computer opponents: they watch the crowd as a person would and know nothing more. Whoever turns often, runs without reason or shows a gun is suspicious ---
function watch(m, dt) { // the same for everybody, stranger or player
  const a = Math.atan2(m.vz, m.vx), mv = Math.hypot(m.vx, m.vz) > 12; m.odd = GAME.state === 'fight' ? clamp(m.odd - dt * .3, 0, 7) : 0; if (mv && m.lastA != null && Math.abs(wrapA(a - m.lastA)) > .7) { m.odd += .4; m.lastA = a } else if (mv) m.lastA ??= a; if (Math.hypot(m.vx, m.vz) > SNEAK.walk * 1.3 && !(STR.panic > 0)) m.odd += dt * .7; if (m.block) m.odd += dt * .5; kind().odd?.(m, dt);
}
function botWalk(m, dt) {
  const S = SKILL[GAME.skill], b = m.ai ??= { calm: rnd(10, 22), look: rnd(5, 13), foe: null, t: 0 }, out = { mx: 0, mz: 0, ax: 0, ay: 0, ang: null, fire: false, aim: false, jump: false, duck: false };
  if (GAME.state === 'fight') { b.calm -= dt; b.look -= dt; if (!b.foe && b.look <= 0 && (m.mag > 0 || fists(m))) { b.look = rnd(.3, .7); let best = null, most = 0; for (const v of CROWD) { if (v === m || v.dead || v.x < camX || v.x > camX + viewW() || Math.hypot(v.x - m.x, v.dz - m.dz) > reach(m)) continue; const q = v.odd + (v.seen > 0 ? 5 : 0) + rnd(0, .5) - Math.hypot(v.x - m.x, v.dz - m.dz) / 500; if (q > most) { most = q; best = v } } if (best && (most > 3 + S.err * 6 || b.calm < 0)) { b.foe = best; b.t = -S.react - rnd(0, .4); b.calm = rnd(11, 24); b.err = rnd(-1, 1) * S.err } }
    if (b.foe) { const v = b.foe, a = Math.atan2(v.dz - m.dz, v.x - m.x) + b.err * .7; b.t += dt; const hit = fists(m), d = Math.hypot(v.x - m.x, v.dz - m.dz); if (v.dead || b.t > (hit ? 3.5 : 1.4) || v.x < camX) { b.foe = null; b.look = 1.2; m.wait = .01; m.from = [m.x - 20, m.dz + rnd(-20, 20)] } else if (hit && b.t > 0) { const near = d < SKIND.finders.punch - 4 && Math.abs(v.dz - m.dz) < 10; if (near) { out.ang = a; out.fire = !m.was.fire } else { out.mx = (v.x - m.x) / d; out.mz = (v.dz - m.dz) / d; out.jump = GAME.skill > 0 && d > 40 } return out } else if (b.t > 0) { out.ang = a; out.aim = true; if (b.t > .55 && !b.shot) { out.fire = true; b.shot = true } return out } else b.shot = false } }
  const q = wish(m, dt); out.mx = q.ix; out.mz = q.iz; out.jump = !!q.run; out.duck = !!q.duck; if (m.x < camX + 50) { b.round = (b.round || 0) - dt; if (m.block && b.round <= 0) { b.round = .7; const o = stuffAt(m.x + 8, m.dz, 6); b.side = o && (o.z0 < 12 || o.z1 < SD - 12 && m.dz > (o.z0 + o.z1) / 2) ? 1 : -1 } out.mx = b.round > 0 ? .3 : 1; out.mz = b.round > 0 ? b.side : 0; out.jump = m.x < camX + 24; out.duck = false } else if (m.x > camX + viewW() - 40 && out.mx > 0) out.mx = -.5; if (STR.gates) out.mz = throughGate(m, { ix: out.mx, iz: out.mz }).iz, out.mx = throughGate(m, { ix: out.mx, iz: 0 }).ix; return out;
}

// --- a round ---
function startSneak() {
  MAP = STREET; THINGS.length = 0; binIt(); for (const L of [P, BUL, FL, LGT, TX, SHL, DEB, RIB, F, CROWD, STUFF]) L.length = 0; HOUSES = []; streetView(rnd(0, 4000) | 0); Object.assign(STR, { gates: null, first: null, how: '', age: rnd(0, 50) }); rollKind(); kind().start?.(); STR.feed = []; STR.crowd = SNEAK.people + GAME.players.length; STR.panic = 0; STR.made = camX; furnish(camX, camX + viewW() + 300); for (const k of [...PCACHE.keys()]) if (!/^(thing|own)/.test(k)) PCACHE.delete(k); RCACHE.clear(); // the bodies of the last round, or they would pile up
  const spots = []; for (const p of GAME.players) { let s; for (let i = 0; i < 40; i++) { s = kind().from ? freeSpot(camX + 70, camX + kind().from) : freeSpot(camX + 90, camX + viewW() - 90); if (spots.every(q => Math.hypot(q[0] - s[0], q[1] - s[1]) > (kind().from ? 34 : 90))) break } spots.push(s); CROWD.push(person(nextFace(), s[0], s[1], p)) }
  while (CROWD.length < STR.crowd) CROWD.push(person(nextFace(), ...freeSpot(camX + (kind().from ? 24 : 10), camX + (kind().from || viewW() + 20)))); for (const m of CROWD) if (!m.p || m.p.bot) nextPlan(m);
  Object.assign(GAME, { state: 'ready', time: SNEAK.find, clock: 0, winner: null, won: false, took: false }); GAME.round = GAME.match;
}
function streetView(x) { camX = x; camY = 0; zoom = SNEAK.zoom; VWz = viewW(); VHz = VH * SNEAK.zoom; STR.x = x }
// nobody gets over the start line of a race before it begins
const holdStart = m => { const x = camX + kind().from + 10; if (kind().from && GAME.state === 'ready' && m.x > x) { m.x = x; m.vx = m.slide = 0; m.block = true } };
function sneakTick(dt) {
  const S = GAME, w = viewW(); if (S.state === 'ready' && (S.time -= dt) <= 0) S.state = 'fight'; if (S.state === 'fight') S.clock += dt;
  if (S.state !== 'ready') STR.x += SNEAK.scroll * dt; streetView(STR.x); STR.panic = CROWD.some(m => m.fear > 0) ? 1 : Math.max(0, STR.panic - dt);
  if (STR.made < camX + w + 200) furnish(STR.made, STR.made + 400); for (let i = STUFF.length; i--;) if (STUFF[i].x1 < camX - 60) STUFF.splice(i, 1);
  // the crowd: whoever drops out on the left or lies on the ground is replaced from the right. Late in a round it thins out
  const all = SNEAK.people + S.players.length, few = Math.min(SNEAK.few, all); STR.crowd = mix(all, few, clamp((S.clock - SNEAK.late) / 40, 0, 1)); if (S.clock > SNEAK.late * 2) STR.crowd = mix(few, 5, clamp((S.clock - SNEAK.late * 2) / 30, 0, 1)); for (let i = CROWD.length; i--;) { const m = CROWD[i]; if (!m.p && (m.x < camX - 24 || m.x > camX + w + 140) || m.dead && m.x < camX - 40) CROWD.splice(i, 1) }
  const L = walkers(), n = CROWD.filter(m => !m.dead).length; if (n < STR.crowd) { const [x, z] = freeSpot(camX + w + 14, camX + w + 60), m = person(nextFace(), x, z); nextPlan(m); CROWD.push(m) } else if (n > STR.crowd + 2 && L.filter(m => m.home).length < 4) pickOf(L).home = 1;
  STR.age += dt; kind().tick?.(dt); for (const m of CROWD) { pl = m; ZO = m.dz; if (m.dead) { m.dt += dt; continue } watch(m, dt);
    if (!m.p) { ZO = 0; const busy = m.armed && gunman(m, dt), q = busy ? HALT : wish(m, dt); walkOn(m, q.ix, q.iz, q.run, !!q.duck, dt); holdStart(m); if (!m.out) m.ang = m.face > 0 ? 0 : Math.PI; continue }
    const c = m.p.bot ? botWalk(m, dt) : m.p.dev.now, slow = m.out > 0 && c.aim || !!m.atk; ZO = 0; if (c.reload && !m.was.reload && kind().guns) swapGun(m); gunTick(m, c, dt); walkOn(m, slow ? 0 : c.mx || 0, slow ? 0 : c.mz || 0, c.jump, !!c.duck, dt); holdStart(m); m.was = { ...c };
    m.x = Math.min(m.x, camX + w - 9);
    if (m.x < camX - 6 && S.state === 'fight') { m.dead = true; m.lost = true; m.dt = 0; m.p.dev?.shake(1, 260); news(`${m.p.name} WAS LEFT BEHIND`, m.p.col) } }
  ZO = 0; flyShots(dt); fxTick(dt); for (const q of STR.feed) q.l -= dt; STR.feed = STR.feed.filter(q => q.l > 0);
  if (S.state === 'fight') { const A = CROWD.filter(m => m.p && !m.dead); // nobody left with a bullet: one for each, as soon as the last shot has landed
    if (A.length > 1 && A.every(m => m.mag < 1 && gunNow(m)) && !BUL.length) { for (const m of A) { m.mag = 1; m.more = 0 } news('ALL EMPTY: ONE BULLET EACH', '#ffc02e') }
    if (A.length < 2 || STR.first) { S.state = 'won'; S.after = S.time = SNEAK.after; S.winner = STR.first || A[0]?.p || null; if (S.winner) S.won = ++S.winner.points >= mode().goal } }
  else if (S.state === 'won') { S.time -= dt; const skip = S.time < S.after - 1.6 && S.players.some(p => p.dev && p.dev.hit('a')); if (S.time <= 0 || skip) { if (S.won) { S.screen = 'champ'; S.time = 1 } else nextMatch() } }
}

// --- the picture of the street. The wall and the ground are painted in pieces of 256 pixels, each a little different ---
const TAGS = ['NO KINGS', 'EMPIRE OUT', 'NEON IS DEAD', 'WAKE UP', 'RATS', 'ZERO', 'RUN', 'THEY SEE YOU', 'MOLOCH', '206', 'NOWHERE'];
function streetPiece(n) {
  const h = (a, b = 0) => hsh(n * 7 + a, b, 61); return canvas(256, WY + SD, c => {
    // bricks, darker towards the ground, some missing, rust running down
    const B = ['#3d262e', '#432a31', '#38222a', '#4a2f34']; R(c, 0, 0, 256, WY, '#24161d'); for (let r = 0; r * 5 < WY; r++) for (let i = -1; i < 26; i++) { const q = hsh(n * 26 + i, r, 3); R(c, i * 10 + (r % 2) * 5, r * 5, 9, 4, q % 37 === 0 ? '#5a3a3c' : B[q % 4]); if (q % 53 === 0) R(c, i * 10 + (r % 2) * 5, r * 5, 9, 4, '#1c1118') }
    for (let i = 0; i < 26; i++) { const x = h(i, 1) % 256, y = h(i, 2) % 60, l = 14 + h(i, 3) % 46; for (let k = 0; k < l; k += 2) { c.globalAlpha = .34 * (1 - k / l); R(c, x + (k >> 4) % 2, y + k, 1 + i % 2, 2, i % 3 ? '#8a4a2a' : '#0c0810') } } c.globalAlpha = 1;
    // what hangs on it: a place every 64 pixels
    for (let k = 0; k < 4; k++) { const x = 8 + k * 64 + h(k, 9) % 8, q = h(k, 4) % 8;
      if (q < 2) { R(c, x + 6, 44, 34, 42, '#120a12'); if (q) { R(c, x + 8, 46, 30, 38, '#c88a48'); R(c, x + 8, 46, 30, 12, '#e0a860'); for (let i = 0; i < 6; i++) R(c, x + 9 + i * 6, 46, 2, 38, '#1c121c'); R(c, x + 8, 64, 30, 2, '#1c121c') } else { R(c, x + 8, 46, 30, 38, '#141226'); for (const y of [50, 60, 72]) { R(c, x + 3, y, 40, 6, '#1a1014'); R(c, x + 4, y + 1, 38, 4, '#7a5238'); R(c, x + 4, y + 1, 38, 1, '#a07050') } } R(c, x + 3, 86, 40, 3, '#5a4a52') }
      else if (q < 4) { const w = 44; R(c, x, 52, w, WY - 52, '#120a12'); for (let y = 56; y < WY; y += 4) { R(c, x + 2, y, w - 4, 3, q === 2 ? '#3a4058' : '#4a3a40'); R(c, x + 2, y, w - 4, 1, q === 2 ? '#525a78' : '#665056') } const s = pickOf2(TAGS.filter(s => s.length < 5), h(k, 6)), col = ['#ff4fa8', '#38e8ff', '#5cf07a'][h(k, 7) % 3]; ptxt(c, s, x + w / 2 - pfw1(s), 82, col, 2) }
      else if (q < 6) { const s = pickOf2(TAGS, h(k, 5)), sc = pfw1(s) * 2 < 58 ? 2 : 1, col = ['#ff5a48', '#38e8ff', '#ffb02e', '#a070ff'][h(k, 8) % 4]; c.globalAlpha = .8; ptxt(c, s, x, 70, col, sc); for (let i = 0; i < 4; i++) R(c, x + 2 + h(i, k + 20) % 40, 70 + 5 * sc, 1, 4 + h(i, k + 30) % 12, col); c.globalAlpha = 1 }
      else if (q === 6) for (let i = 0; i < 4; i++) { const X = x + i % 2 * 17, Y = 66 + (i >> 1) * 22, col = ['#c8b8a0', '#38a8b8', '#b83a68', '#c89a3a'][h(i, k + 40) % 4]; R(c, X, Y, 15, 20, shade(col, -60)); R(c, X + 1, Y + 1, 13, 18, col); R(c, X + 3, Y + 4, 9, 7, '#1c1424'); R(c, X + 3, Y + 13, 9, 1, '#1c1424'); R(c, X + 3, Y + 15, 6, 1, '#1c1424'); if (i % 3 === 0) R(c, X + 9, Y, 6, 5, '#3d262e') }
      else { R(c, x + 4, 50, 34, 20, '#0f0d1c'); R(c, x + 5, 51, 32, 18, '#5a5c74'); R(c, x + 8, 54, 16, 12, '#23243a'); for (let i = 0; i < 5; i++) R(c, x + 9, 55 + i * 2, 14, 1, '#8486a0'); R(c, x + 28, 55, 5, 2, '#5cf07a'); R(c, x + 12, 70, 2, 26, '#0f0d1c') } }
    const X = 60 + h(1, 77) % 130; R(c, X, 0, 6, WY, '#120a12'); R(c, X + 1, 0, 4, WY, '#5a4048'); R(c, X + 1, 0, 1, WY, '#8a6060'); for (let y = 14; y < WY; y += 34) R(c, X - 1, y, 8, 4, '#2c1c24');
    for (let k = 0; k < 2; k++) for (let x = 0; x < 256; x++) R(c, x, 36 + k * 7 + Math.round(Math.sin(x / 256 * Math.PI) * (9 + k * 4)), 1, 1, '#0c0810'); // cables, joining from piece to piece
    let gr = c.createLinearGradient(0, 0, 0, WY); gr.addColorStop(0, 'rgba(10,7,22,.6)'); gr.addColorStop(.45, 'rgba(10,7,22,.06)'); gr.addColorStop(1, 'rgba(10,7,22,.42)'); c.fillStyle = gr; c.fillRect(0, 0, 256, WY); R(c, 0, WY - 7, 256, 7, '#2a2438'); R(c, 0, WY - 7, 256, 1, '#4a4260');
    // the pavement
    R(c, 0, WY, 256, KERB, '#474464'); for (let r = 0, y = 0; y < KERB; r++) { const H1 = 9 + r * 2; for (let i = -1; i < 9; i++) { const x = i * 32 + (r % 2) * 16, q = hsh(n * 8 + i, r, 8); R(c, x, WY + y, 31, H1 - 1, ['#4a4768', '#454262', '#504c70', '#434060'][q % 4]); R(c, x, WY + y, 31, 1, '#5a5680'); if (q % 7 === 0) for (let k = 0; k < 8; k++) R(c, x + 6 + k * 2, WY + y + 2 + hsh(k, q) % 5, 2, 1, '#2f2c48') } y += H1 } R(c, 0, WY, 256, 5, 'rgba(8,6,20,.45)');
    R(c, 0, WY + KERB - 2, 256, 3, '#8a86a8'); R(c, 0, WY + KERB + 1, 256, 5, '#38354f'); R(c, 0, WY + KERB + 6, 256, 2, '#14121f');
    // the road
    R(c, 0, WY + KERB + 8, 256, SD - KERB - 8, '#282638'); for (let i = 0; i < 520; i++) { const x = h(i, 31) % 256, y = KERB + 9 + h(i, 32) % (SD - KERB - 10); R(c, x, WY + y, 1 + i % 3, 1, i % 2 ? '#302e42' : '#211f30') }
    for (let i = 0; i < 4; i++) { let x = h(i, 33) % 256, y = KERB + 14 + h(i, 34) % 110; for (let k = 0; k < 34; k++) { R(c, x, WY + y, 2, 1, '#171522'); x += h(k, i + 50) % 3; y += h(k, i + 60) % 3 - 1 } }
    for (let x = 6; x < 256; x += 64) { R(c, x, WY + 114, 30, 2, '#8a8468'); R(c, x + 2, WY + 114, 9, 1, '#b8b088') } for (let x = 0; x < 256; x += 64) { R(c, x + 20, WY + 172, 1, 26, '#5c5a70') } // middle line, parking spaces
    const px = 40 + h(2, 90) % 140, pz = KERB + 34 + h(3, 90) % 70, pc = ['#3a4a80', '#5a3478', '#2c5a70'][h(4, 90) % 3]; for (let y = -6; y <= 6; y++) { const hw = Math.round(26 * Math.sqrt(1 - y * y / 40)); R(c, px - hw, WY + pz + y, hw * 2, 1, y < -3 ? '#1b1a2c' : pc); if (y % 3 === 0) R(c, px - hw + 8, WY + pz + y, hw, 1, shade(pc, 40)) }
    if (h(5, 90) % 2) { const x = 20 + h(6, 90) % 200; for (let y = -4; y <= 4; y++) { const hw = Math.round(11 * Math.sqrt(1 - y * y / 18)); R(c, x - hw, WY + 128 + y, hw * 2, 1, y % 2 ? '#3a384c' : '#1a1826') } }
    for (let i = 0; i < 7; i++) R(c, h(i, 95) % 250, WY + 4 + h(i, 96) % (SD - 10), 3 + i % 3, 2, ['#8a86a0', '#a07858', '#5a7a90'][i % 3]); // litter
  });
}
const pickOf2 = (L, i) => L[i % L.length];
const LAMPS = 220; // a street lamp every so many pixels
function drawStuff(o) {
  const x = Math.round(o.x - camX), y = Math.round(WY + o.z1 - o.pic.height + o.foot); g.globalAlpha = .4; R(g, Math.round(o.x0 - camX) - 1, WY + o.z1 - 7, Math.round(o.x1 - o.x0) + 4, 8, '#07060f'); g.globalAlpha = 1; g.drawImage(o.pic, x, y);
  if (o.k === 'fire') for (let i = 0; i < 9; i++) { const q = (t * 1.7 + i * .37 + o.sd) % 1, X = x + 8 + Math.sin(i * 2.1 + t * 3) * 5 * (1 - q); R(g, Math.round(X), Math.round(y + 2 - q * 15), q < .5 ? 3 : 2, 3, q < .3 ? '#fff0b0' : q < .65 ? '#ffa030' : '#d04c10') }
}
function drawPerson(m) { // no edge, no name: a player looks exactly like the others
  if (m.lost) return; pl = m; ZO = m.dz; const gun = m.out > 0 && !m.dead, sx = Math.round(m.x + (m.dead ? shotX(m) : 0) - camX), sy = Math.round(WY + m.dz - camY); if (m.dead) { g.save(); g.translate(0, Math.round(m.dz)); if (!m.ko1) bloodPool(m, m.dt, 1); g.restore(); thudCheck(m, m.dt, .4) } else { g.globalAlpha = .42; for (const [d, k] of [[-1, 6], [0, 9], [1, 6]]) R(g, sx - k, sy + d, k * 2, 1, '#07060f'); g.globalAlpha = 1 }
  drawRig(m, m.L, { ...(gun ? { gun: gunSpec(gridNow(m)) } : m.dead ? { noArm: 1 } : {}), a: 0, noShadow: 1 }); g.save(); g.translate(sx, sy); g.scale(m.face, 1); g.drawImage(RB, -ROX, -ROY); g.restore(); ZO = 0;
}
function drawSight(m) { // the aiming line of whoever aims closely, in the color of the player: it gives them away anyway
  if (m.dead || m.ads < .05 || !gunNow(m)) return; const col = kind().white ? '#e8ecff' : m.col, w = gunNow(m), e = (w?.err || 0) * (1 - .75 * m.ads) + (w?.fan || 0), y0 = WY + m.dz - chest(m), k = m.ads, far = Math.min(600, reach(m) + 8), cast = a => { const c = Math.cos(a), s = Math.sin(a); for (let d = 12; d < far; d += 3) { const x = m.x + c * d, z = m.dz + s * d; if (z < 0 || z > SD || stuffAt(x, z)) return [d, 1]; if (CROWD.some(v => v !== m && !v.dead && bodyHit(v, x, z))) return [d, 2] } return [far, 0] };
  g.save(); g.globalCompositeOperation = 'lighter'; g.lineWidth = 1; const at = (a, d) => [m.x + Math.cos(a) * d - camX, y0 + Math.sin(a) * d - camY]; g.fillStyle = col; g.globalAlpha = .16 * k; g.beginPath(); g.moveTo(...at(m.ang, 14)); for (let i = 0; i <= 6; i++) { const a = m.ang - e + e * i / 3; g.lineTo(...at(a, cast(a)[0])) } g.closePath(); g.fill();
  const [d, hit] = cast(m.ang), [x, y] = at(m.ang, d); g.strokeStyle = col; g.globalAlpha = .75 * k; g.beginPath(); g.moveTo(...at(m.ang, 14)); g.lineTo(x, y); g.stroke(); if (hit) { g.globalAlpha = k; R(g, Math.round(x) - 1, Math.round(y) - 1, 3, 3, hit > 1 ? '#ffffff' : col) } g.restore();
}
function paintStreet(w, h, live) {
  for (let n = Math.floor(camX / 256); n * 256 < camX + w; n++) { let q = STR.walls.get(n); if (!q) { if (STR.walls.size > 7) STR.walls.delete(STR.walls.keys().next().value); STR.walls.set(n, q = streetPiece(n)) } g.drawImage(q, n * 256 - camX, -camY) }
  const lamp = (f) => { for (let n = Math.floor(camX / LAMPS) - 1; n * LAMPS < camX + w + 160; n++) f(n * LAMPS + 60 - camX, n) }, dim = n => n % 5 === 3 ? hsh(t * 9 | 0, n) % 4 ? .9 : .25 : 1; g.globalCompositeOperation = 'lighter'; lamp((x, n) => { g.globalAlpha = .34 * dim(n); g.drawImage(gspr('#ffc880'), x - 105, WY - 14, 210, 116); g.globalAlpha = .2 * dim(n); g.drawImage(gspr(n % 2 ? '#ff4fa8' : '#38a8ff'), x - 10, WY + 60, 240, 130) }); for (const o of STUFF) if (o.k === 'fire') glow((o.x0 + o.x1) / 2 - camX, WY + o.z1 - 10, 46 + Math.sin(t * 9 + o.sd) * 4, '#ff8a30', .5); g.globalAlpha = 1; g.globalCompositeOperation = 'source-over';
  if (live) kind().under?.(); const E = STUFF.filter(o => o.x < camX + w && o.x + o.pic.width > camX).map(o => ({ z: o.z1, draw: () => drawStuff(o) })); if (live) for (const m of CROWD) if (m.x > camX - 30 && m.x < camX + w + 30) E.push({ z: m.dead ? m.dz - 1 : m.dz, draw: () => drawPerson(m) });
  lamp((x, n) => E.push({ z: 54, draw() { x = Math.round(x); R(g, x - 2, WY - 40, 4, 94, '#0c0a18'); R(g, x - 1, WY - 40, 2, 94, '#5c5a80'); R(g, x - 9, WY - 43, 18, 4, '#0c0a18'); R(g, x - 7, WY - 40, 14, 2, dim(n) > .5 ? '#ffe8b8' : '#7a6a58'); R(g, x - 4, WY + 50, 8, 4, '#0c0a18') } }));
  E.sort((a, b) => a.z - b.z); for (const e of E) e.draw(); g.globalCompositeOperation = 'lighter'; lamp((x, n) => glow(x, WY - 38, 34, '#ffd090', .5 * dim(n))); g.globalCompositeOperation = 'source-over'; if (!live) return;
  if (GAME.state === 'fight') for (const m of CROWD) if (m.p || m.armed) drawSight(m); fxPaint(); kind().over?.();
}

// --- what is written on the screen ---
function drawSneakHud() {
  const S = GAME, L = S.players, w = 84, x0 = UW / 2 - (L.length * (w + 6) - 6) / 2, k = UW / VWz, M = mode();
  L.forEach((p, i) => { const m = CROWD.find(m => m.p === p), out = !m || m.dead, x = Math.round(x0 + i * (w + 6)), y = 4; pane(x, y, w, 27, out ? '#3a3568' : p.col, .82); if (out) g.globalAlpha = .4; R(g, x + 1, y + 1, 17, 9, p.col); ptxt(g, p.name.replace('BOT ', 'B'), x + 5, y + 3, '#0b0918');
    if (kind().guns && !out) { const q = m.shown; if (q) { const c = gunCanvas(gridOfGun(q.id)); g.drawImage(c, x + 20, y + 8 - (c.height >> 1)); if (q === m.gun) say(m.mag, x + w - 4, y + 5, m.mag ? '#ffe08a' : '#ff6a70', 1, 2) } else say('FISTS', x + 24, y + 5, '#9a95c8') }
    const gap = Math.min(6, (kind().stalls ? 36 : 56) / maxMag() | 0), bw = Math.min(3, gap - 1); for (let j = 0; j < maxMag(); j++) { const on = m && !m.dead && j < m.mag; R(g, x + 24 + j * gap, y + 5, bw, 6, on ? '#ffe08a' : '#2d2856'); if (on) R(g, x + 24 + j * gap, y + 5, bw, 2, '#ff9640') } if (kind().stalls && m && !out) listOf(m).forEach((q, j) => { const on = q.told > SKIND.errands.told; R(g, x + 61 + j * 6, y + 4, 4, 8, on ? ['#ff6a4a', '#8ad0ff', '#ffd23e', '#ff4fa8'][j] : '#2d2856') }); if (out) say(m?.lost ? 'LEFT BEHIND' : 'OUT', x + w - 4, y + 5, '#ffffff', 1, 2);
    for (let j = 0; j < M.goal; j++) { R(g, x + 24 + j * 11, y + 17, 9, 5, j < p.points ? p.col : '#2d2856') } g.globalAlpha = 1 });
  for (const m of CROWD) if (m.p && !m.lost && (m.dead || S.state === 'won')) { const x = (m.x - camX) * k, y = (WY + m.dz) * k - (m.dead ? 18 : 40); if (x < 4 || x > UW - 4) continue; say(m.p.name, x, y, m.p.col, 1, 1); for (let i = 0; i < 3; i++) R(g, x - 2 + i, y + 7 + i, 5 - i * 2, 1, m.p.col) }
  STR.feed.forEach((q, i) => say(q.s, UW / 2, 38 + i * 13, q.c, 2, 1)); if (S.paused) return;
  if (S.state === 'ready') { pane(76, 35, 328, 60, '#4a4585', .84); say(`ROUND ${S.match}: ${kind().name}`, UW / 2, 40, '#8ff0ff', 2, 1); kind().text.forEach((s, i) => say(s, UW / 2, 55 + i * 9, '#ffffff', 1, 1)); say('WALK A LITTLE AND FIND YOURSELF', UW / 2 - 14, 78, '#ffc02e', 2, 1); say(Math.ceil(S.time), 386, 76, '#ffc02e', 3, 1); if (S.match < 4) { g.globalAlpha = .8; R(g, 60, 236, 360, 25, '#0b0918'); g.globalAlpha = 1; say('LOOK LIKE ONE OF THE CROWD. SHOOT THE OTHER PLAYERS. STAY IN THE PICTURE', UW / 2, 240, '#ffffff', 1, 1); say(`${kind().guns ? 'X: SWAP GUNS   ' : ''}${kind().guns ? 'RT: FIRE OR PUNCH' : 'RT: DRAW AND FIRE'}   LT: AIM   RIGHT STICK: WHERE TO   A: RUN   LB: DUCK, SLIDE`, UW / 2, 251, '#8ff0ff', 1, 1) } } else if (S.state === 'fight' && S.clock < 1) say(kind().go || 'FIND THEM', UW / 2, 52, '#ffffff', 4, 1);
  if (STR.order && S.state === 'fight') { say(STR.order.k, UW / 2, 58, '#ffc02e', 4, 1); say('LOUDSPEAKER', UW / 2, 49, '#ffffff', 1, 1) }
  if (S.state === 'fight' && S.clock > SNEAK.late && S.clock < SNEAK.late + 5) say('THE CROWD IS GOING HOME', UW / 2, 66, '#ffc02e', 1, 1); if (S.late) say('NEW PLAYER COMES IN AFTER THIS ROUND', UW / 2, 262, (t * 3 | 0) % 2 ? '#8ff0ff' : '#ffffff', 1, 1);
}
function drawSneakResult() {
  drawSneakHud(); const S = GAME, p = S.winner; if (S.after - S.time < .7) return; pane(90, 52, 300, 34, p ? p.col : '#4a4585', .92); say(p ? p.name + (S.won ? ' WINS THE GAME' : ' WINS THE ROUND') : 'NOBODY IS LEFT', UW / 2, 59, p ? p.col : '#ffffff', 2, 1); say(p ? S.won ? `FIRST TO ${mode().goal} ROUNDS` : `${STR.first ? STR.how : 'NOT FOUND'}. ${p.points} OF ${mode().goal} ROUNDS` : 'NO POINT THIS ROUND', UW / 2, 74, '#ffffff', 1, 1);
}
// --- the settings of SNEAK: one slider for each line of TUNE in rules.js, kept in the browser ---
const TKEYS = Object.keys(TUNE), TSET = {}, tuneChanged = () => TKEYS.some(k => TSET[k] !== TUNE[k][5]);
function setTune(q) { for (const k of TKEYS) { const [, , lo, hi, st, start, , f] = TUNE[k], v = q?.[k]; TSET[k] = Number.isFinite(v) && v >= lo && v <= hi && (v - lo) % st === 0 ? v : start; f(TSET[k]) } }
setTune(store.get('sneak'));
function tuneTick() {
  for (const p of SLOT) { if (!p) continue; const d = p.dev, n = TKEYS.length, k = TKEYS[GAME.line], [, , lo, hi, st] = TUNE[k]; if (d.nudge('up')) GAME.line = (GAME.line + n - 1) % n; else if (d.nudge('down')) GAME.line = (GAME.line + 1) % n;
    else { const v = d.nudge('right') ? st : d.nudge('left') ? -st : 0; if (v) setTune({ ...TSET, [k]: clamp(TSET[k] + v, lo, hi) }) } if (d.hit('x')) setTune(); if (d.hit('a') || d.hit('b') || d.hit('start')) { store.set('sneak', TSET); GAME.screen = 'map'; return } }
}
function drawTune() {
  titleBar('SNEAK SETTINGS', 'FOR EVERY KIND OF SNEAK AND FOR ALL PLAYERS'); pane(50, 42, 380, 178, '#3a3568', .9);
  TKEYS.forEach((k, i) => { const [name, , lo, hi, , start, f] = TUNE[k], y = 50 + i * 16, on = GAME.line === i, x = 176, w = 170, at = v => Math.round(x + (v - lo) / (hi - lo) * w), v = TSET[k], c = on ? '#38e8ff' : '#7d78a8'; if (on) R(g, 53, y - 5, 374, 15, '#2a2656');
    say(name, 62, y, on ? '#ffffff' : '#9a95c8'); R(g, x, y + 1, w, 3, '#07060f'); R(g, x, y + 1, at(v) - x, 3, c); R(g, at(start), y - 3, 1, 11, '#9a95c8'); R(g, at(v) - 3, y - 3, 6, 11, '#07060f'); R(g, at(v) - 2, y - 2, 4, 9, on ? '#ffffff' : '#c8d0f8'); if (on) { arrow(x - 10, y - 1, -1, c); arrow(x + w + 7, y - 1, 1, c) } say(f(v), 416, y, v === start ? '#c8d0f8' : '#ffc02e', 1, 2) });
  say(TUNE[TKEYS[GAME.line]][1], UW / 2, 227, '#ffffff', 1, 1); say('THE THIN LINE IS THE NORMAL VALUE', UW / 2, 238, '#7d78a8', 1, 1); keyRow([['A', 'DONE'], ['X', 'ALL BACK TO NORMAL']], 254);
}
// the card on the screen where the map is chosen: this game has one place of its own
let STREETPIC = null;
function streetThumb() { if (STREETPIC) return STREETPIC; const q = [zoom, VWz, VHz, camX, camY, g, t]; STUFF.length = 0; streetView(3000); furnish(3000, 3700); STREETPIC = canvas(VWz, VHz); g = STREETPIC.getContext('2d'); paintStreet(VWz, VHz); const keep = CROWD.length; for (let i = 0; i < 34; i++) { const m = person(lookOf(anyLook()), ...freeSpot(3010, 3570)); m.vx = i % 3 ? SNEAK.walk * m.face : 0; m.rt = t - 1; CROWD.push(m) } paintStreet(VWz, VHz, true); CROWD.length = keep; STUFF.length = 0;[zoom, VWz, VHz, camX, camY, g, t] = q; return STREETPIC }
