// What the borrowed code of the game expects to find, the pictures, and small helpers. Loaded first.
const cv = document.getElementById('c'), VW = 384, VH = 216, T = 16;
let g = cv.getContext('2d'), t = 0, zoom = 1, VWz = VW, VHz = VH, camX = 0, camY = 0; // zoom = how many times wider than 384 pixels the view is
let pl = {}; // the fighter whose turn it is: the game's code always speaks of one player, here it is each of them in turn
const TX = [], GEAR = {}, inside = null, wanted = false;
const none = () => {}, no = () => false, nil = () => null;
const dzOf = o => o.dz || 0, onWalk = () => true, wrest = nil, wrestPose = nil, ejPose = nil, actPose = nil, handAt = nil, drawPack = none, drawBonds = none, laserOf = () => 'off';
// the solid world, see maps.js and things.js
const tAt = (x, y) => solid(x, y) ? 1 : 0, O = no, solidT = v => !!v;
const landPl = k => stab(pl, k), landNpc = (o, k) => stab(o, k);

const canvas = (w, h, f) => { const c = document.createElement('canvas'); c.width = w; c.height = h; const x = c.getContext('2d'); x.imageSmoothingEnabled = false; if (f) f(x, c); return c };
const mix = (a, b, k) => a + (b - a) * k, wrapA = a => Math.atan2(Math.sin(a), Math.cos(a)), rnd = (a, b) => a + Math.random() * (b - a);
const store = { get(k) { try { return JSON.parse(localStorage.getItem('arcade_' + k)) } catch { return null } }, set(k, v) { try { localStorage.setItem('arcade_' + k, JSON.stringify(v)) } catch { /* no storage: the looks are simply not kept */ } } };

// --- pictures, taken from the Landscape app by bake.mjs: IMG.city.h0 and so on ---
const IMG = {};
// always asks the server whether a file is still the newest: browsers keep files for ten minutes, and old pictures do not fit new maps
const newest = async f => { const r = await fetch(f, { cache: 'no-cache' }); if (!r.ok) throw new Error('No file ' + f); return r };
async function loadPictures() {
  const file = f => self.ARCADE_FILES?.[f] || 'img/' + f, at = self.ARCADE_SHEETS || await (await newest(file('sheets.json'))).json();
  await Promise.all(Object.keys(at).map(async s => { const src = self.ARCADE_FILES ? file(s + '.png') : URL.createObjectURL(await (await newest(file(s + '.png'))).blob()); await new Promise((ok, bad) => { const i = new Image(); i.onload = () => { IMG[s] = {}; for (const k in at[s]) { const [x, y, w, h] = at[s][k]; IMG[s][k] = canvas(w, h, c => c.drawImage(i, x, y, w, h, 0, 0, w, h)) } if (src.startsWith('blob:')) URL.revokeObjectURL(src); ok() }; i.onerror = () => bad(new Error('No picture ' + s)); i.src = src }) }));
}

// --- sparks, smoke, flashes, numbers, empty shells ---
const SHL = [];
function fxTick(dt) {
  for (const f of FL) if (!f.hit && !f.m) flashInit(f);
  for (const p of P) { p.l -= dt; p.x += p.vx * dt; p.y += p.vy * dt; p.vy += (p.g || 0) * dt }
  for (const q of [...FL, ...LGT, ...TX]) q.l -= dt;
  for (const c of [...SHL, ...DEB]) { c.l -= dt; if (c.rest) continue; ZO = c.dz; c.vy += 520 * dt; const y = c.y + c.vy * dt; c.x += c.vx * dt; c.r += c.vr * dt; if (c.vy > 0 && floorAt(c.x, y)) { c.vy *= -.35; c.vx *= .55; c.vr *= .5; if (Math.abs(c.vy) < 30) { c.rest = 1; c.r = Math.round(c.r / (Math.PI / 2)) * Math.PI / 2 } } else c.y = y }
  ZO = 0; for (const L of [P, FL, LGT, TX, SHL, DEB]) for (let i = L.length; i--;) if (L[i].l <= 0) L.splice(i, 1);
  if (P.length > 700) P.splice(0, P.length - 700);
}
function fxPaint() {
  for (const c of DEB) { g.save(); g.globalAlpha = Math.min(1, c.l / 2); g.translate(Math.round(c.x - camX), Math.round(c.y + c.dz - camY)); g.rotate(c.r); g.drawImage(c.img, -c.ox, -c.oy); g.restore() }
  for (const c of SHL) { g.globalAlpha = Math.min(1, c.l); const x = Math.round(c.x - camX), y = Math.round(c.y + c.dz - camY), dx = Math.round(Math.cos(c.r)), dy = Math.round(Math.sin(c.r)); for (let k = 0; k < 3; k++) R(g, x + dx * k, y + dy * k, 1, 1, k > 1 ? '#ffe08a' : c.t === 2 ? '#c02a2a' : '#d8a84a') }
  g.globalAlpha = 1;
  for (const p of P) { const k = p.l / p.m, s = p.s0 + (p.s1 - p.s0) * (1 - k); g.globalAlpha = clamp(p.a * k * 1.4, 0, 1); R(g, Math.round(p.x - camX - s / 2), Math.round(p.y + p.dz - camY - s / 2), Math.max(1, Math.round(s)), Math.max(1, Math.round(s)), p.sk ? k > .6 ? '#ffe2c0' : k > .3 ? '#ff9640' : '#d04c10' : p.c) }
  g.globalAlpha = 1; g.globalCompositeOperation = 'lighter';
  for (const q of LGT) glow(q.x - camX, q.y + q.dz - camY, q.r, q.c, q.l / q.m);
  for (const b of RIB) drawRib(b); for (const b of BUL) drawTracer(b);
  for (const f of FL) if (f.hit) { glow(f.x - camX, f.y + f.dz - camY, 11, '#ff6a18', .55 * f.l / .05) } else if (f.m) drawFlash(f, f.x - camX, f.y + f.dz - camY);
  g.globalAlpha = 1; g.globalCompositeOperation = 'source-over';
}
