// The test fight: guards that come in and shoot, the player with all upgrades taken. Only used here. Nothing in this file goes into the demo.
// "hook" marks what the demo needs in code of other apps, see GUIDE.md.
const START = 2000 * T; x0m = START;
const FOE = { count: 3, hp: 50, dmg: 10, reach: 190, every: 1.3, spread: .07 }; // the city police of the demo has 50 health and 10 damage too
const LOOKS = [3, 11, 19, 27, 42, 58];
let gun = 'pistol', shooting = true, beaten = 0, wait = 0, cox = 0, seed = 0;

// --- hooks ---
const fire0 = fireStep; self.fireStep = (dt, fire, hx, hy) => { const n = BUL.length; fire0(dt, upFire(fire), hx, hy); upShots(n) }; // hook: Guns, fire.js
const cop0 = hitCop; self.hitCop = (c, b, crr) => { const h = c.hp, was = c.dead; cop0(c, b, crr); upHit(c, b, h - c.hp); if (c.dead && !was) upKill(c) }; // hook: Guns, hits.js
const hurtNow = hurtPlayer; self.hurtPlayer = (z, base) => upHurt(z, base); // hook: Movement, player.js
let drawing = false; // hook: Animation, the player drawn bigger or smaller
const gun0 = gunAt; self.gunAt = o => { const q = gun0(o); return o === pl && !drawing ? [q[0] * UPS.size, q[1] * UPS.size] : q };
function drawMe() {
  const s = UPS.size, x = Math.round(pl.x - camX), y = Math.round(pl.y - camY); g.save(); g.translate(x, y); g.scale(s, s); g.translate(-x, -y); drawing = true; drawRig(pl, MYL, { gun: gunSpec(pl.grid) }); drawing = false; g.restore();
  if (pl.mzp && s !== 1) pl.mzp = { x: pl.x + (pl.mzp.x - pl.x) * s, y: pl.y + (pl.mzp.y - pl.y) * s };
}

function useGun(id) { gun = id; HB[0] = { id, n: 1, mag: WEAP[id].mag, att: {} }; HB.fill(null, 1); HB[1] = { id: WEAP[id].ammo, n: 999 }; sel = 0; pl.reloading = 0; pl.upB = 0; cd = 0; pl.spread = 0 }
function refit() { upFit(); pl.hp = upMax(); useGun(gun) } // after a change on the page
function fresh() { for (const L of [BUL, EB, UPB, SHL, RIB, DEB, FL, LGT, TX, P, GND, COPS]) L.length = 0; Object.assign(pl, { x: START, y: gAt(START), vx: 0, vy: 0, ko: 0, dying: 0, slow: 0, hurt: 0, slide: 0, ads: 0, upLate: 0, upHot: 0, upLife: 0 }); refit() }
function foe() {
  const side = Math.random() < .7 ? 1 : -1, x = pl.x + side * (230 + Math.random() * 60);
  COPS.push({ x, y: gAt(x), L: mkLook(LOOKS[seed++ % LOOKS.length]), face: -side, side, walk: 0, ang: 0, kick: 0, ground: true, vx: 0, vy: 0, dz: 0, hp: FOE.hp, hostile: true, cd: 1 + Math.random(), hurt: 0, ko: 0, stop: FOE.reach * (.55 + Math.random() * .45) });
}
function foesTick(dt) {
  wait -= dt; if (COPS.filter(c => !c.dead).length < FOE.count && wait <= 0) { foe(); wait = 1.1 }
  for (const c of COPS) {
    c.hurt = Math.max(0, c.hurt - dt); c.ko = Math.max(0, (c.ko || 0) - dt); c.kick = Math.max(0, c.kick - dt * 8); if (c.dead) { c.dt += dt; continue } if (c.ko > 0) { c.vx = 0; continue }
    const dx = pl.x - c.x, far = Math.abs(dx) - c.stop, go = far > 8 ? 1 : far < -60 ? -.6 : 0; c.face = Math.sign(dx) || 1; c.slow = Math.max(0, (c.slow || 0) - dt); c.vx += (go * c.face * 62 * (c.slow > 0 ? .4 : 1) - c.vx) * Math.min(1, dt * 8); c.x += c.vx * dt; if (Math.abs(c.vx) > 6) c.walk += dt * 11 * Math.sign(c.vx) * c.face;
    const y0 = c.y - 21; c.ang = Math.atan2(pl.y - 18 * UPS.size - y0, pl.x - c.x); c.cd -= dt;
    if (shooting && c.cd <= 0 && Math.abs(dx) < 260 && !(pl.dying > 0)) { c.cd = FOE.every * (.7 + Math.random() * .7); c.kick = 1; const a = c.ang + (Math.random() * 2 - 1) * FOE.spread, x = c.mzp ? c.mzp.x : c.x + c.face * 14, y = c.mzp ? c.mzp.y : y0; EB.push({ x, y, vx: Math.cos(a) * 420, vy: Math.sin(a) * 420, l: 1, dmg: FOE.dmg }); const f = { x, y, a, l: .07, sp: 420, pw: 1 }; flashInit(f); FL.push(f) }
  }
  for (let i = COPS.length; i--;) if (COPS[i].dead && COPS[i].dt > 5) COPS.splice(i, 1);
}
const inBody = (c, b, s = 1, h = 33) => { const y = (b.y - c.y) / s; return Math.abs(b.x - c.x) < (c.ko > 0 ? 16 : y < -24 ? 5 : 6.5) * s && y > (c.ko > 0 ? -14 : -h) && y < 0 };
function shotsTick(dt) { // a short copy of Movement's update.js
  for (const f of FL) if (!f.hit && !f.m) flashInit(f);
  const n = BUL.some(b => b.hv) ? 10 : 4;
  for (let s = 0; s < n; s++) { const d = dt / n;
    for (let i = BUL.length; i--;) { const b = BUL[i]; b.x += b.vx * d * BSP; b.y += b.vy * d * BSP; b.l -= d * BSP; const c = COPS.find(c => !c.dead && inBody(c, b)); if (c) { hitCop(c, b); sparks(b.x, b.y, b); BUL.splice(i, 1) } else if (b.l <= 0 || tAt(b.x, b.y) === 1) { if (b.l > 0) ricochet(b); BUL.splice(i, 1) } }
    // hook: Balance, police.js: the player is as easy to hit as they look
    for (let i = EB.length; i--;) { const b = EB[i]; b.x += b.vx * d * BSP; b.y += b.vy * d * BSP; b.l -= d * BSP; if (!(pl.dying > 0) && inBody(pl, b, UPS.size, pl.slide > 0 ? 16 : pl.duck ? 22 : 33)) { pl.hb = { h: pl.y - b.y, vx: b.vx, vy: b.vy, t }; hurtPlayer(zoneOf(pl, b.x, pl.y + (b.y - pl.y) / UPS.size), b.dmg); sparks(b.x, b.y, b); EB.splice(i, 1) } else if (b.l <= 0 || tAt(b.x, b.y) === 1) { if (b.l > 0) ricochet(b); EB.splice(i, 1) } } }
  upTick(dt); ribStep(dt);
  for (const c of [...SHL, ...DEB]) { c.l -= dt; if (c.rest) continue; c.vy += 520 * dt; c.x += c.vx * dt; c.y += c.vy * dt; c.r += c.vr * dt; if (c.y > gAt(c.x) - 1) { c.y = gAt(c.x) - 1; c.vy *= -.38; c.vx *= .55; c.vr *= .5; if (Math.abs(c.vy) < 25) { c.rest = 1; c.r = Math.round(c.r / (Math.PI / 2)) * Math.PI / 2 } } }
  for (const L of [SHL, DEB]) for (let i = L.length; i--;) if (L[i].l <= 0) L.splice(i, 1);
}

function tick(dt) {
  if (dt <= 0) return; if (UPC) { for (const L of [P, FL, LGT, TX]) for (const q of L) q.l += dt; for (const p of P) { p.x -= p.vx * dt; p.y -= p.vy * dt; p.vy -= (p.g || 0) * dt } return } // the game stands still
  const cur = HB[sel], W = WEAP[cur.id]; if (pressed('KeyR')) wantReload = true; pressed('KeyU');
  if (pl.dying > 0) { pl.dying -= dt; pl.ko = .2; still = true; if (pl.dying <= 0) { still = false; fresh(); return } }
  pl.hurt = Math.max(0, pl.hurt - dt); pl.slow = Math.max(0, (pl.slow || 0) - dt); if (pl.hp > 0 && !(pl.dying > 0) && !(pl.upLate > 0)) pl.hp = Math.min(upMax(), pl.hp + 2.5 * dt);
  pl.adsOn = rdown && !(pl.reloading > 0) && !(pl.dying > 0); pl.ads = clamp(pl.ads + (pl.adsOn ? dt : -dt) * 6, 0, 1);
  const x0 = pl.x; walkTick(dt); if (!(pl.slide > 0)) { pl.x += (pl.x - x0) * (upRun() - 1); if (pl.ground) pl.y = gAt(pl.x) } // hook: Movement, foot.js
  const G = gunAt(pl), hx = pl.x + pl.face * G[0], hy = pl.y + G[1]; pl.ang = Math.atan2(my * zoom + camY - hy, mx * zoom + camX - hx); pl.face = Math.cos(pl.ang) >= 0 ? 1 : -1;
  pl.inst = clamp(pl.inst + (Math.abs(pl.vx) > 10 || !pl.ground ? dt * 3 : 0) - dt * .85, 0, 1); pl.sinceShot = (pl.sinceShot || 0) + dt; if (pl.sinceShot > .18) pl.spread = Math.max(0, pl.spread - dt * .9);
  JMO = 0; HB[1].n = 999; cd -= dt; fireStep(dt, mdown && !(pl.dying > 0) && !(pl.ko > 0), hx, hy); prevFire = mdown; const d0 = COPS.filter(c => c.dead).length; shotsTick(dt); beaten += Math.max(0, COPS.filter(c => c.dead).length - d0); foesTick(dt); GND.length = 0;
  if (Math.abs(1 - zoom) > .001) zoom = 1; VWz = VW; VHz = VH; const ox = clamp((mx - VW / 2) * .5, -120, 120), k = Math.min(1, dt * 3.5); cox += (ox - cox) * k; camX = Math.round(pl.x - VWz / 2 + cox); camY = Math.round(pl.y - 20 - VHz * .6);
  if (SHK > 0) { SHK -= dt; camX += Math.round((Math.random() - .5) * 14 * SHK); camY += Math.round((Math.random() - .5) * 14 * SHK) }
}
addEventListener('keydown', e => { if (e.repeat || e.target.closest('select,input,button') && e.target !== cv) return; if (UPC) upKey(e.code); else if (e.code === 'KeyU') upOpen() });
cv.addEventListener('mousedown', e => { if (!UPC || e.button) return; mdown = false; upClick(mx / VW * HUDC.width, my / VH * HUDC.height, HUDC.width, HUDC.height); mdown = false });

function paintWorld() {
  paintGround(false); for (const c of COPS) if (c.dead) drawCiv(c); for (const c of COPS) if (!c.dead) { if (c.hurt > 0 && (t * 24 | 0) % 2) { easePose(c); continue } drawRig(c, c.L, { gun: gunSpec(WEAP.pistol.grid) }); if (c.ko > 0) stars(c); else { const x = Math.round(c.x - camX), y = Math.round(c.y - camY) - 42; R(g, x - 8, y, 16, 2, '#16222e'); R(g, x - 8, y, Math.round(16 * Math.max(0, c.hp) / FOE.hp), 2, '#ff5a6a') } }
  drawMe();
  for (const c of DEB) { g.save(); g.globalAlpha = Math.min(1, c.l / 2); g.translate(Math.round(c.x - camX), Math.round(c.y - camY)); g.rotate(c.r); g.drawImage(c.img, -c.ox, -c.oy); g.restore() }
  for (const c of SHL) { g.globalAlpha = Math.min(1, c.l); R(g, Math.round(c.x - camX), Math.round(c.y - camY), 2, 1, '#d8a84a'); g.globalAlpha = 1 }
  laserLights(); for (const b of RIB) drawRib(b); for (const b of [...BUL, ...EB]) drawTracer(b); for (const f of FL) if (!f.hit && f.m) drawFlash(f, f.x - camX, f.y - camY);
}
function paintHud(W, H) {
  const cur = HB[sel], w = WEAP[cur.id], m = upMax(), bw = 120; if (!UPC) drawSights(W, H);
  R(g, 8, 8, bw, 8, '#16222e'); R(g, 8, 8, Math.round(bw * pl.hp / m), 8, '#f53a9e'); txt(Math.ceil(pl.hp) + '/' + m, bw + 14, 8); upBar(8, 19, bw);
  txt(w.name, 8, H - 24, '#8ff0ff'); txt(pl.reloading > 0 ? 'Reloading' : magOf(cur) + '/' + magCap(cur), 8, H - 13, '#ffffff'); if (pl.dying > 0) txt('BEATEN', W / 2, 60, '#ff5a6a', 'center');
  const x = mx / VW * W, y = my / VH * H; if (UPC) { upDraw(W, H, x, y); for (let i = 0; i < 8; i++) R(g, x | 0, (y | 0) + i, Math.max(1, Math.ceil(i * .6)), 1, '#ffffff'); return }
  const r = 3 + aimErr(w) * 60; for (const [a, b] of [[1, 0], [-1, 0], [0, 1], [0, -1]]) R(g, x + a * r - (b ? .5 : a < 0 ? 4 : 0), y + b * r - (a ? .5 : b < 0 ? 4 : 0), a ? 4 : 1, b ? 4 : 1, '#8ff0ff');
}
// what Upgrades shares with the other apps (apps/pool/upgrades.json)
const SHARE = () => ({ upgrades: UPG.map(u => ({ id: u.id, name: u.n, good: u.good, bad: u.bad, max: u.max || 3 })), earning: UPR });
