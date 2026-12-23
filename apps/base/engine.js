// The small game every mini app runs on: screen, controls, camera, test ground, clock, effects. See GUIDE.md.
// An app supplies: tick(dt), paintWorld(), paintHud(). Names match those of the full game, so code moves over unchanged.
const VW = 384, VH = 216, T = 16, GY = 30, SWK = 14;
const cv = document.getElementById('c'), HUDC = { width: 640, height: 360 }; // the HUD has its own, finer measure, as in the full game
let g = cv.getContext('2d'), WN = 1;
let t = 0, zoom = 1, zoomTo = 1, VWz = VW, VHz = VH, camX = 0, camY = 0, msg = '', msgT = 0;
const localStorage = { getItem: () => null, setItem() {}, removeItem() {} }; // a mini game never touches the saved game

// --- controls: K.KeyD and so on, mouse in screen pixels of the game (384 by 216) ---
const K = {}, tapped = {};
let mx = VW / 2, my = VH / 2, mdown = false, rdown = false;
const pressed = code => { const v = tapped[code]; tapped[code] = false; return !!v };
addEventListener('keydown', e => {
  if (e.target.closest('select,input,button') && e.target !== cv) return;
  if (/^(Key[WASDE]|Space|Arrow)/.test(e.code)) e.preventDefault();
  if (!e.repeat) tapped[e.code] = true;
  K[e.code] = 1;
});
addEventListener('keyup', e => { K[e.code] = 0 });
addEventListener('blur', () => { for (const k in K) K[k] = 0; mdown = rdown = false });
cv.addEventListener('mousemove', e => { const r = cv.getBoundingClientRect(); mx = (e.clientX - r.left) / r.width * VW; my = (e.clientY - r.top) / r.height * VH });
cv.addEventListener('mousedown', e => { if (e.button === 0) mdown = true; else if (e.button === 2) rdown = true });
addEventListener('mouseup', () => { mdown = rdown = false });
cv.addEventListener('contextmenu', e => e.preventDefault());

// --- test ground: ground(x) = height in pixels at x ---
let ground = () => 0, x0m = 0; // x0m = where the metre marks start
const roadLv = x => ground(x) / T, gAt = x => GY * T - ground(x), roadTop = x => (GY - roadLv(x)) * T + 4 + SWK, RT0 = GY * T + 4 + SWK;
function paintGround(road) {
  R(g, 0, 0, VWz + 1, VHz + 1, '#191640');
  for (let x = -((camX * .5 | 0) % 32) - 32; x < VWz; x += 32) R(g, x, 0, 1, VHz + 1, '#231f54');
  for (let y = -((camY * .5 | 0) % 32) - 32; y < VHz; y += 32) R(g, 0, y, VWz + 1, 1, '#231f54');
  const x0 = Math.floor(camX / 4) * 4, x1 = camX + VWz + 4;
  for (let x = x0; x < x1; x += 4) { const y = Math.round(gAt(x) - camY), X = x - camX; R(g, X, y, 4.5, VHz + 400, '#2b2760'); R(g, X, y, 4.5, 2, '#8045ff'); if (road) { const q = Math.round(roadTop(x) - camY); R(g, X, q, 4.5, 50, '#1a1838'); R(g, X, q, 4.5, 1, '#5a50b0'); R(g, X, q + 49, 4.5, 1, '#5a50b0'); R(g, X, q + 25, 4.5, 1, '#c89a3a'); if (((x % 40) + 40) % 40 < 20) for (const k of [15, 35]) R(g, X, q + k, 4.5, 1, '#6a62d0') } }
  for (let x = Math.floor(camX / 400) * 400; x < x1; x += 400) ptxt(g, (x - x0m) / 8 + ' M', x - camX, Math.round(gAt(x) - camY) + 5, '#8f86d8'); // 8 pixels = 1 metre
}

// --- sparks, smoke, flashes, numbers that float up ---
const P = [], FL = [], LGT = [], TX = [];
function fxTick(dt) {
  for (const p of P) { p.l -= dt; p.x += p.vx * dt; p.y += p.vy * dt; p.vy += (p.g || 0) * dt }
  for (const q of [...FL, ...LGT, ...TX]) q.l -= dt;
  for (const L of [P, FL, LGT, TX]) for (let i = L.length; i--;) if (L[i].l <= 0) L.splice(i, 1);
}
function fxPaint() {
  for (const p of P) { const k = p.l / p.m, s = p.s0 + (p.s1 - p.s0) * (1 - k); g.globalAlpha = Math.max(0, Math.min(1, p.a * k)); if (p.add) g.globalCompositeOperation = 'lighter'; R(g, Math.round(p.x - camX - s / 2), Math.round(p.y - camY - s / 2), Math.ceil(s), Math.ceil(s), p.c); g.globalCompositeOperation = 'source-over' }
  g.globalAlpha = 1;
  for (const q of LGT) glow(q.x - camX, q.y - camY, q.r, q.c, q.l / q.m);
  for (const q of TX) txt(q.s, Math.round(q.x - camX), Math.round(q.y - camY - (1 - q.l) * 14), q.c, 'center');
}

// --- camera: look(x, y, ahead) every step ---
let ahead = 0;
function look(x, y, dx, dt) {
  zoom += (zoomTo - zoom) * Math.min(1, dt * 1.6); VWz = Math.ceil(VW * zoom); VHz = Math.ceil(VH * zoom);
  ahead += (dx - ahead) * Math.min(1, dt * 3.5); camX = Math.round(x + ahead - VWz / 2);
  const to = y - VHz * .62; camY = Math.round(Math.abs(to - camY) > 400 ? to : camY + (to - camY) * Math.min(1, dt * 7));
}

let last = 0, speed = 1, frames = 0;
function fit() { const w = Math.min(1920, Math.round(cv.clientWidth * devicePixelRatio)) || VW; if (cv.width !== w) { cv.width = w; cv.height = Math.round(w * VH / VW) } WN = cv.width / VW }
function step(dt) { t += dt; msgT = Math.max(0, msgT - dt); tick(dt); fxTick(dt) }
function paint() {
  fit(); g.imageSmoothingEnabled = false; g.setTransform(WN / zoom, 0, 0, WN / zoom, 0, 0); paintWorld(); fxPaint();
  const k = cv.width / HUDC.width; g.setTransform(k, 0, 0, k, 0, 0); paintHud(HUDC.width, HUDC.height); if (msgT > 0) txt(msg, HUDC.width / 2, 40, '#8ff0ff', 'center');
}
function run() { requestAnimationFrame(function f(now) { const dt = Math.min(.05, (now - last) / 1000) * speed; last = now; step(dt); paint(); frames++; requestAnimationFrame(f) }) }
