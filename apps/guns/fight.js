// The gun fight of the opening scene, only to test the guns of the airship and the stray shot. Nothing in this file goes into the demo.
// The rebels here fly a simple path of their own: the real fighters and their attack runs belong to Planes, the real sky to Landscape. The airship is the real one.
const WAVES = [3, 4, 6, 7], SKYW = 768, REB = [], EBL = [];
let mode = '', FT = null, ship = null, crew = null, manLook = null, eKey = false, rebPic = null;
const FALC = { x: START, y: GY * T - 120 };
const rebelInfo = () => POOL.planes.rebel || POOL.planes.planes.find(p => p.id === 'moi');
{ const i = new Image(); i.onload = () => { rebPic = document.createElement('canvas'); rebPic.width = i.width; rebPic.height = i.height; rebPic.getContext('2d').drawImage(i, 0, 0) }; i.src = '../pool/' + (rebelInfo().img || rebelInfo().picture) }

function setMode(m) {
  mode = m; for (const L of [REB, EBL, BUL, SHL, RIB, DEB, FL, LGT, TX, P]) L.length = 0; SHK = 0; STRAY.on = STRAY.hit = 0; prevFire = true; msgT = 0;
  if (m === 'fight') { ship = newWarship(START, GY * T - WSP.deck[2] + WSP.cy); crew = cgMake(ship) }
  ground = m === 'fight' ? x => { const y = cgFloor(ship, x); return y === null ? -4000 : GY * T - y } : m ? () => -4000 : () => 0;
  if (m === 'fight') { manLook = manLook || { ...LKCREW, hat: null, hatc: '#3a3f52' }; FT = { wave: 0, hull: 100, state: 'ready', t: 1.2, down: 0, hit: 0 }; still = true; Object.assign(pl, { x: START + 535, face: 1, ko: 0, y: cgFloor(ship, START + 535), vx: 0, vy: 0, ground: true, duck: false, slide: 0, ads: 0, adsOn: 0, reloading: 0, atk: null }) }
  if (m === 'stray') FT = { t: 1.1 };
  if (m) { cox = coy = 0; zoom = 1; view(1) }
}
// the camera on a gun: at least 3/4 of the ship is in the picture. In the demo this belongs to Movement (joined.js)
function shipView(ox, oy) { const w = 620, m = crew.man >= 0 ? crew.G[crew.man].q.x : pl.x; return { z: 1240 / VW, x: clamp(m + ox * 70, ship.x - 800 + w - 20, ship.x + 800 - w + 20), y: ship.y - 118 + oy * 34 } }
function view(now) {
  const V = mode === 'fight' ? shipView(mx / VW * 2 - 1, my / VH * 2 - 1) : { z: 1, x: FALC.x, y: FALC.y }, k = now ? 1 : .06; if (now) { zoom = V.z; cox = V.x; coy = V.y } zoom += (V.z - zoom) * k; cox += (V.x - cox) * k; coy += (V.y - coy) * k;
  VWz = Math.ceil(VW * zoom); VHz = Math.ceil(VH * zoom); camX = Math.round(cox - VWz / 2); camY = Math.round(coy - VHz / 2); if (SHK > 0) { camX += Math.round((Math.random() - .5) * 14 * SHK * zoom); camY += Math.round((Math.random() - .5) * 14 * SHK * zoom) }
}

function newRebel(i) { const s = (i + FT.wave) % 2 ? 1 : -1, hp = POOL.planes.rebel?.hp || 70; return { tx: hsh(i, FT.wave, 7) % 900 - 420, x: START + s * (760 + i * 90), y: GY * T - 130 - hsh(i, FT.wave) % 90, a: s > 0 ? Math.PI : 0, v: 150, hp, max: hp, cd: 1, hit: 0, out: 0, run: hsh(FT.wave, i, 5) % 100 / 100, vx: 0, vy: 0 } }
const turnTo = (a, b, m) => a + clamp(Math.atan2(Math.sin(b - a), Math.cos(b - a)), -m, m);
function rebelStep(r, dt) {
  r.hit = Math.max(0, r.hit - dt); r.cd -= dt; const X = START + (r.tx || 0), Y = cgFloor(ship, X);
  if (r.dead) { r.vy += 170 * dt; r.x += r.vx * dt; r.y += r.vy * dt; r.a = turnTo(r.a, Math.atan2(r.vy, r.vx), 1.4 * dt); if (Math.random() < dt * 40) P.push({ x: r.x, y: r.y, vx: (Math.random() - .5) * 14, vy: -12, g: 0, l: 1.3, m: 1.3, s0: 2, s1: 8, c: '#2a2630', a: .6 }); if (Math.random() < dt * 40) spark(r.x, r.y, -r.vx * .3 + (Math.random() - .5) * 60, -40 * Math.random(), .3); if (r.y > Y + 520 || inWarship(ship, r.x, r.y)) { if (inWarship(ship, r.x, r.y)) blast(r.x, r.y, 1); r.gone = 1 } return }
  let to; const aimY = Y - 22 - r.run * 14, dx = X + (r.run - .5) * 120 - r.x, dy = aimY - r.y, d = Math.hypot(dx, dy);
  if (r.out > 0) { r.out -= dt; to = Math.cos(r.a) >= 0 ? -.38 - r.run * .25 : Math.PI + .38 + r.run * .25; if (r.y < Y - 215) to = Math.cos(r.a) >= 0 ? .05 : Math.PI - .05 }
  else { to = Math.atan2(dy, dx); if (d < 150) { r.out = 2.1 + r.run * .9 } }
  if (r.y > Y - 70) to = Math.cos(r.a) >= 0 ? -.6 : Math.PI + .6;
  r.a = turnTo(r.a, to, (r.out > 0 ? 1.9 : 2.3) * dt); r.v += ((r.out > 0 ? 215 : 165) - r.v) * Math.min(1, dt * 1.5); r.vx = Math.cos(r.a) * r.v; r.vy = Math.sin(r.a) * r.v; r.x += r.vx * dt; r.y += r.vy * dt;
  if (r.hp < r.max * .5 && Math.random() < dt * 14) P.push({ x: r.x, y: r.y, vx: 0, vy: -10, g: 0, l: 1, m: 1, s0: 1, s1: 6, c: '#4a4452', a: .5 });
  if (!(r.out > 0) && r.cd <= 0 && d < 380 && d > 150 && Math.abs(Math.atan2(Math.sin(Math.atan2(dy, dx) - r.a), Math.cos(Math.atan2(dy, dx) - r.a))) < .25) { r.cd = r.n = r.n > 4 ? 0 : (r.n || 0) + 1, r.cd = r.n > 4 ? .8 : .11; const a = Math.atan2(dy, dx) + (Math.random() - .5) * .14, x = r.x + Math.cos(r.a) * 30, y = r.y + Math.sin(r.a) * 30; EBL.push({ x, y, vx: Math.cos(a) * 380, vy: Math.sin(a) * 380, l: 1.4 }); FL.push({ x, y, a, l: .06, pw: .9, sp: 420 }) }
}
function blast(x, y, k) {
  LGT.push({ x, y, r: 66 * k, c: '#ff9a40', l: .3, m: .3 }); SHK = Math.max(SHK, .22 * k);
  for (let i = 0; i < 26 * k; i++) { const a = Math.random() * 6.283, v = 60 + Math.random() * 260; spark(x, y, Math.cos(a) * v, Math.sin(a) * v, .2 + Math.random() * .5) }
  for (let i = 0; i < 22 * k; i++) { const a = Math.random() * 6.283, v = 10 + Math.random() * 60, h = i % 3; P.push({ x: x + Math.cos(a) * 6, y: y + Math.sin(a) * 6, vx: Math.cos(a) * v, vy: Math.sin(a) * v - 10, g: -8, l: (h ? 1.1 : .35) + Math.random() * .5, m: h ? 1.6 : .8, s0: 4, s1: h ? 13 : 9, c: h ? ['#2a2630', '#3c3644'][h - 1] : '#ffb050', a: h ? .7 : 1, add: h ? 0 : 1 }) }
}
// shells of the deck gun; the demo has its own hitAir, for its own planes
function hitAir(b) {
  for (const r of REB) if (!r.dead && Math.hypot((b.x - r.x) * .62, b.y - r.y) < 13) {
    r.hp -= b.dmg; r.hit = .08; sparks(b.x, b.y, b); if (!b.ai) TX.push({ x: b.x, y: b.y - 8, s: '-' + b.dmg, l: .5, c: '#d9c4ff' });
    if (r.hp <= 0) { r.dead = 1; r.vy = -20; FT.down++; blast(r.x, r.y, 1); for (let i = 0; i < 7; i++) DEB.push({ x: r.x, y: r.y, vx: r.vx * .5 + (Math.random() - .5) * 220, vy: -60 - Math.random() * 120, r: 0, vr: (Math.random() - .5) * 24, img: scrap(i), ox: 4, oy: 2, l: 4, rest: 0 }) }
    return true;
  }
  return false;
}
const SCR = [], scrap = i => SCR[i] ||= (() => { const c = document.createElement('canvas'), w = 4 + i % 4 * 2; c.width = w; c.height = 3 + i % 2; const q = c.getContext('2d'); R(q, 0, 0, w, 5, '#2d2a38'); R(q, 0, 0, w, 1, i % 3 ? '#5a566c' : '#ff7a30'); return c })();

function fightTick(dt) {
  SHK = Math.max(0, SHK - dt); pl.kick = Math.max(0, pl.kick - dt * 8);
  if (mode === 'stray') { FT.t -= dt; if (FT.t <= 0 && !STRAY.on && !STRAY.hit) strayShot(FALC.x, FALC.y); if (strayStep(dt)) { FT.t = 2.6; STRAY.hit = 1 } else if (STRAY.hit && FT.t <= 0) STRAY.hit = 0, FT.t = .5; shotsTick(dt); view(); return }
  const f = FT, live = REB.filter(r => !r.dead); f.hit = Math.max(0, f.hit - dt); ship.t += dt;
  const near = cgNear(crew), e = !!K.KeyE; if (e && !eKey) { if (crew.man >= 0) cgLeave(crew); else if (near >= 0) cgTake(crew, near) } eKey = e;
  prompt = near >= 0 ? 'E  Take the gun' : ''; if (!cgBusy(crew)) { const ix = (K.KeyD || K.ArrowRight ? 1 : 0) - (K.KeyA || K.ArrowLeft ? 1 : 0); pl.vx = ix * (K.ShiftLeft ? 128 : 78); const y = cgFloor(ship, pl.x + pl.vx * dt); if (y !== null && Math.abs(y - pl.y) < 12) { pl.x += pl.vx * dt; pl.y = y } if (ix) { pl.face = ix; pl.walk += dt * 13 } pl.ang = pl.face > 0 ? .5 : Math.PI - .5 }
  cgStep(crew, dt, REB, mdown && f.state !== 'lost', mx * zoom + camX, my * zoom + camY); shotsTick(dt);
  for (const r of REB) rebelStep(r, dt); for (let i = REB.length; i--;) if (REB[i].gone) REB.splice(i, 1);
  for (let i = EBL.length; i--;) { const b = EBL[i]; b.x += b.vx * dt; b.y += b.vy * dt; b.l -= dt; const deck = b.y >= gAt(b.x) - 1, man = Math.abs(b.x - pl.x) < 15 && b.y > pl.y - 34 && b.y < pl.y && !deck; if (deck || man) { if (f.state === 'on') { f.hull = Math.max(0, f.hull - (man ? .8 : .35)); f.hit = .15 } b.dmg = 10; ricochet(b, 0, man ? [-Math.sign(b.vx) || 1, 0] : [0, -1]); if (man) SHK = Math.max(SHK, .12) } if (deck || man || b.l <= 0) EBL.splice(i, 1) }
  if (f.state === 'ready' && (f.t -= dt) <= 0) { f.state = 'on'; for (let i = 0; i < WAVES[f.wave]; i++) REB.push(newRebel(i)) }
  else if (f.state === 'on') { if (f.hull <= 0) { f.state = 'lost'; f.t = 1; blast(START - 90, GY * T, 1.4); blast(START + 120, GY * T, 1.4) } else if (!live.length) { if (++f.wave < WAVES.length) { f.state = 'ready'; f.t = 1.8 } else { f.state = 'won'; f.t = 1.5 } } }
  else if (f.state === 'won' || f.state === 'lost') { f.t -= dt; if (f.t <= 0 && mdown && !prevFire) { setMode('fight'); return } }
  prevFire = mdown;
  view();
}

// --- a plain sky ---
const SKYC = document.createElement('canvas'); SKYC.width = SKYW; SKYC.height = 300;
{ const c = SKYC.getContext('2d'), L = ['#0e0b20', '#131029', '#1a1535', '#231b43', '#2e2250', '#3b2a5c', '#4a3266']; for (let y = 0; y < 300; y++) for (let k = Math.min(6, y / 43 | 0), x = 0; x < SKYW; x += 2) R(c, x, y, 2, 1, L[Math.min(6, k + (y % 43 > 34 && (x / 2 + y) % 2 ? 1 : 0))]) }
const cloudRow = (n, seed, cols) => { const c = document.createElement('canvas'); c.width = SKYW; c.height = 90; const q = c.getContext('2d'); for (let pass = 0; pass < 3; pass++) for (let i = 0; i < n; i++) { const x = hsh(i, seed) % SKYW, w = 60 + hsh(i, seed, 2) % 90; for (let j = 0; j < 7; j++) { const u = j / 6 * 2 - 1, r = Math.round((1 - u * u * .5) * (15 + hsh(i, j, seed) % 10)), cx = x + u * w / 2, cy = 62 + hsh(j, i, seed) % 6 + pass * 5; for (let yy = -r; yy <= Math.min(r, 88 - cy); yy++) { const h = Math.round(Math.sqrt(r * r - yy * yy)); for (const o of [-SKYW, 0, SKYW]) R(q, Math.round(cx - h + o), cy + yy, h * 2, 1, cols[pass]) } } } return c };
const CL1 = cloudRow(20, 3, ['#463561', '#3d2e57', '#33274b']), CL2 = cloudRow(17, 8, ['#5c4676', '#4b3966', '#3a2c54']);
function rep(c, x, y) { for (let X = -(((x % SKYW) + SKYW) % SKYW); X < VWz; X += SKYW) g.drawImage(c, Math.round(X), Math.round(y)) }
function paintSky() { for (let x = 0; x < VWz; x += SKYW) g.drawImage(SKYC, 0, 0, SKYW, 300, x, 0, SKYW, Math.max(300, VHz + 2)); rep(CL1, camX * .2 + t * 14, VHz * .42 - camY * .1 + GY * T * .06); rep(CL2, camX * .4 + t * 34, VHz * .62 - camY * .2 + GY * T * .12) }
const RBC = document.createElement('canvas'); RBC.width = RBC.height = 128;
function paintRebel(r) {
  if (!rebPic) return; const c = RBC.getContext('2d'), up = Math.cos(r.a) >= 0, a = up ? r.a : Math.PI - r.a; c.clearRect(0, 0, 128, 128); blitRot(c, rebPic, 48, 30, 64, 64, Math.atan2(Math.sin(a), Math.cos(a)));
  if (r.hit > 0) { c.globalCompositeOperation = 'source-atop'; R(c, 0, 0, 128, 128, 'rgba(255,240,255,.6)'); c.globalCompositeOperation = 'source-over' }
  const x = Math.round(r.x - camX), y = Math.round(r.y - camY); g.save(); g.translate(x, y); if (!up) g.scale(-1, 1); g.drawImage(RBC, -64, -64); g.restore(); if (!r.dead) glow(x - Math.cos(r.a) * 34, y - Math.sin(r.a) * 34, 9, '#ff8a30', .7);
  if (!r.dead && r.hp < r.max) { R(g, x - 13, y - 24, 26, 3, '#0c0c14'); R(g, x - 12, y - 23, Math.round(24 * r.hp / r.max), 1, '#ff8a30') }
}
function paintFight() {
  paintSky(); if (mode === 'stray') { const x = FALC.x - camX, y = FALC.y - camY; if (!STRAY.hit) { for (const [a, b] of [[1, 0], [-1, 0], [0, 1], [0, -1]]) R(g, Math.round(x + a * 9 - (a ? 2 : 0)), Math.round(y + b * 9 - (b ? 2 : 0)), a ? 5 : 1, b ? 5 : 1, '#d9c4ff') } strayDraw(); return }
  for (const r of REB) paintRebel(r); drawWarship(ship); cgDraw(crew, manLook); if (!cgBusy(crew)) drawRig(pl, manLook, {}); paintShots();
  for (const b of EBL) drawTracer(b);
}
function fightHud(W, H) {
  if (mode === 'stray') return; const f = FT, gun = crew.G[crew.man]?.q, live = REB.filter(r => !r.dead);
  // where to shoot so that the shell and the nearest plane meet
  const near = gun && live.filter(r => Math.abs(r.x - camX - VWz / 2) < VWz / 2).sort((a, b) => Math.hypot(a.x - gun.x, a.y - gun.y) - Math.hypot(b.x - gun.x, b.y - gun.y))[0], k = W / VWz;
  if (near) { const p = dgPivot(gun), s = Math.max(0, Math.hypot(near.x - p.x, near.y - p.y) - 43) / (DGS.speed * BSP), x = Math.round((near.x + near.vx * s - camX) * k), y = Math.round((near.y + near.vy * s - camY) * k); for (const [a, b] of [[0, -5], [5, 0], [0, 5], [-5, 0]]) R(g, x + a - 1, y + b - 1, 2, 2, '#ffb040') }
  for (const r of live) { const x = (r.x - camX) * k, y = (r.y - camY) * k; if (x < -10 || x > W + 10 || y < -10) { const X = clamp(x, 10, W - 14), Y = clamp(y, 30, H - 60), s = x < 0 ? -1 : x > W ? 1 : 0; for (let i = 0; i < 5; i++) if (s) R(g, X + (s > 0 ? i : 4 - i), Y - 4 + i, 1, 9 - i * 2, '#ff8a30'); else R(g, X - i, Y + i, 1 + i * 2, 1, '#ff8a30') } }
  if (gun) dgHud(gun, 14, H - 20); if (gun || prompt) txt(gun ? 'E  Leave the gun' : prompt, W / 2, H - 22, '#d9c4ff', 'center'); const w = 160, x = (W - w) / 2; R(g, x - 1, 13, w + 2, 7, '#05050c'); R(g, x, 14, w, 5, '#1c1e34'); R(g, x, 14, Math.round(w * f.hull / 100), 5, f.hit > 0 ? '#ffffff' : f.hull < 30 ? '#ff5040' : '#9a62ff'); ptxt(g, 'AIRSHIP', x, 6, '#d9c4ff');
  { const s = 'WAVE ' + Math.min(f.wave + 1, WAVES.length) + '/' + WAVES.length; ptxt(g, s, x + w - pfw(s), 6, '#d9c4ff') }
  const big = f.state === 'won' ? ['The sky is clear', 'Click to fight again'] : f.state === 'lost' ? ['The airship is hit too hard', 'Click to try again'] : f.state === 'ready' && f.wave === 0 ? ['Rebel planes coming in'] : null; if (big) big.forEach((s, i) => txt(s, W / 2, 90 + i * 16, i ? '#ffffff' : '#d9c4ff', 'center'));
  const cx = mx / VW * W, cy = my / VH * H; for (const [a, b] of [[1, 0], [-1, 0], [0, 1], [0, -1]]) R(g, Math.round(cx + a * 6 - (a < 0 ? 4 : 0)), Math.round(cy + b * 6 - (b < 0 ? 4 : 0)), a ? 5 : 1, b ? 5 : 1, gun?.hot ? '#ff5040' : '#d9c4ff');
}
