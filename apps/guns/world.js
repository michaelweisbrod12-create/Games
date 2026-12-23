// The shooting range of the Guns mini game, and simple stand-ins for the parts of the game that the gun code asks about.
// Only used here. Nothing in this file goes into the demo.
const SET = { dev: true }, OW = 1e6, SKYUP = 384, MH = 1e5, RD0 = 0, RD1 = 0, HX0 = 0, HX1 = 0, HWS2 = 22, NX0 = 0, FDZ = 44, DZM = 18, RH = 56, LAKEX = 0;
const SEC = [{ n: 'Range', x0: 0, x1: 4000 }], curSec = 0, inside = null, inPal = false, paused = false, shopOpen = null, wsOpen = false, aptUI = null, LOAD = null, AT = null, WTOP = 5, HLD = -1e9, STN = [], TOD = 12, DAYK = 1;
const CAR = { x: 0, dir: 1, gar: 1 }, plane = { dead: 1 }, WATERS = [], AIRC = [], COPS = [], CG = [], HUS = [], OBS = [], CIV = [], KEEP = [], SHL = [], BUL = [], CVR = [], HWS = null, VANR = null, RACK = [], LK = null, CIN = { k: 0, on: 0, hit: 0 };
const none = () => {}, no = () => false, SM = no, aimMode = 'mouse', padAim = 0, wanted = false, castleW = 0;
const roadAt = no, hillX = no, hrGnd = gAt, onRoad = no, onWalk = no, onLines = no, dzOf = () => 0, visDz = () => 0, palVis = () => true, canSee = no, witness = no, crime = none, syncHeat = none, huAnger = none, dropGold = none, gameAt = none, carAt = none, carHt = none, boxSeg = none, boxAt = none, coverList = () => [], crouchBlock = none, drawObsN = none, obsArt = none, drawAirc = none, drawCop = none, outLim = () => 1e9, waterTop = () => 1e9, nearBench = no, ejPose = none, losT = no, shotCars = () => [], carBlocks = no, boxBlocks = no, hasRoad = no, hurtPlayer = none, hitObs = no, obsAt = none, atDz = (o, f) => f(), scare = none, scareNear = none, GEAR = {}, civStruck = none, wrest = none, holdsKnife = () => !!(HB[sel] && WEAP[HB[sel].id].knife);
const tAt = (x, y) => y >= gAt(x) ? 1 : 0, solidT = v => v === 1, O = (x, y) => tAt(x * T + 8, y * T + 8);
let SHK = 0, cd = 0;

// --- the range: the player on the left, the dummy at the chosen distance ---
const START = 2000 * T; x0m = START;
let away = 125, boxes = true, done = 0, down = 0, jams = false;
const dummy = { civ: 1, x: START + 125, ox: START + 125, y: GY * T, oy: GY * T, face: -1, walk: 0, ang: 0, kick: 0, ground: true, vx: 0, vy: 0, dz: 0, hp: 30 };
CIV.push(dummy);
function reset() {
  Object.assign(pl, { x: START, y: gAt(START), vx: 0, vy: 0, ground: true, ads: 0, adsOn: 0, spread: 0, inst: 0, reloading: 0, kick: 0, slide: 0, atk: null }); still = false;
  for (const L of [BUL, SHL, RIB, DEB, FL, LGT, TX, P]) L.length = 0;
  resetCiv(dummy); dummy.L = dummy.L || mkLook(7); dummy.x = dummy.ox = START + away; done = 0; cd = 0; JMO = jams ? 1 : 0; SC.k = 0; SC.last = -99; cox = coy = 0; zoom = 1; camX = START - VW / 2; camY = GY * T - 160;
}
function useGun(id, att = {}) { HB[0] = { id, n: 1, mag: WEAP[id].mag, att: { ...att } }; if (HB[0].mag) HB[0].mag = magCap(HB[0]); sel = 0; reset() }

// one shot, the same steps as in the demo (there it is part of `update`, which belongs to the Movement app)
function trigger(fire, dt) {
  const cur = HB[sel], Wp = WEAP[cur.id], am = attMods(cur); cd -= dt; pl.grid = gridFor(cur);
  if (pl.reloading > 0 && (pl.reloading -= dt) <= 0) { pl.reloading = 0; finishReload(); cur.mag = magCap(cur) }
  if (wantReload) { wantReload = false; startReload() }
  if (Wp.knife) { if (fire && cd <= 0) { cd = Wp.cd || .4; stabTick() } return }
  if (pl.reloading > 0 || cur.jam) return;
  if (fire && cd <= 0 && magOf(cur) <= 0) { cd = .25; startReload(); return }
  if (!fire || cd > 0) return;
  cd = Wp.cd; cur.mag = magOf(cur) - 1; if (magOf(cur) > 0 && Math.random() < jamOdds(Wp) * JMO) jamSet(cur);
  pl.kick = 1; pl.sinceShot = 0; const spr = aimErr(Wp) * am.spr; pl.inst = Math.min(1, pl.inst + (Wp.kickI || 0)); pl.spread = Math.min(Wp.maxB, pl.spread + Wp.bloom * am.spr);
  const G = gunAt(pl), hx = pl.x + pl.face * G[0], hy = pl.y + G[1], m = pl.mzp || { x: hx + Math.cos(pl.ang) * (Wp.muzzle + am.mz), y: hy + Math.sin(pl.ang) * (Wp.muzzle + am.mz) }, FA = [];
  for (let n = 0; n < Wp.pellets; n++) {
    const a = SC.on && Wp.scope ? scAng(m.x, m.y) : pl.ang + (Math.random() * 2 - 1) * (spr + Wp.base * (1 - .35 * pl.ads)) * (Wp.pellets > 1 ? 1 : Math.sqrt(Math.random()));
    FA.push(a); BUL.push({ x: m.x, y: m.y, vx: Math.cos(a) * Wp.speed, vy: Math.sin(a) * Wp.speed, l: Wp.life * (Wp.pellets > 1 ? .8 + Math.random() * .4 : 1), dmg: Wp.dmg, c: Wp.col, hv: Wp.scope });
  }
  FL.push({ x: m.x, y: m.y, a: FA.length > 1 ? pl.ang : FA[0], as: FA, sp: Wp.speed, pw: clamp(Math.sqrt(Wp.dmg * Wp.pellets / 10) * (Wp.speed / 700), .6, 2.4) * (am.sil ? .3 : 1), l: Wp.flash || .07 });
  if (Wp.scope) { SC.rk = 26 * zoom; SHK = Math.max(SHK, SC.on ? 0 : .12) }
  if (Wp.shell) SHL.push({ x: hx + Math.cos(pl.ang) * 7, y: hy + Math.sin(pl.ang) * 7 - 1, vx: -pl.face * (45 + Math.random() * 45) + pl.vx * .5, vy: -(90 + Math.random() * 60), r: Math.random() * 6, vr: (Math.random() < .5 ? -1 : 1) * (14 + Math.random() * 10), t: Wp.shell, l: 5 });
  puff(m.x, m.y, 2, '#c8c0b8', 20);
}
function stabTick() { startAtk(pl, pl.ang < -.25 && pl.ang > -2.9 ? 'khi' : Math.sin(pl.ang) > .3 ? 'klo' : 'kmid') }
const hitBox = (c, b) => { const y = b.y - c.y; return !c.dead && Math.abs(b.x - c.x) < (c.ko > 0 ? 16 : y < -24 ? 5 : 6.5) && y > (c.ko > 0 ? -14 : -33) && y < 0 };
function shotsTick(dt) {
  for (const f of FL) if (!f.hit && !f.m) flashInit(f);
  const n = BUL.some(b => b.hv) ? 10 : 4;
  for (let s = 0; s < n; s++) for (let i = BUL.length; i--;) { const b = BUL[i], d = dt / n; b.x += b.vx * d * BSP; b.y += b.vy * d * BSP; b.l -= d * BSP; if (hitBox(dummy, b)) { hitCop(dummy, b); sparks(b.x, b.y, b); BUL.splice(i, 1) } else if (b.l <= 0 || tAt(b.x, b.y) === 1) { if (b.l > 0) ricochet(b); BUL.splice(i, 1) } }
  ribStep(dt);
  for (const c of [...SHL, ...DEB]) { c.l -= dt; if (c.rest) continue; c.vy += 520 * dt; c.x += c.vx * dt; c.y += c.vy * dt; c.r += c.vr * dt; if (c.y > gAt(c.x) - 1) { c.y = gAt(c.x) - 1; c.vy *= -.38; c.vx *= .55; c.vr *= .5; if (Math.abs(c.vy) < 25) { c.rest = 1; c.r = Math.round(c.r / (Math.PI / 2)) * Math.PI / 2 } } }
  for (const L of [SHL, DEB]) for (let i = L.length; i--;) if (L[i].l <= 0) L.splice(i, 1);
}

let cox = 0, coy = 0;
function tick(dt) {
  if (dt <= 0) return; const cur = HB[sel], W = WEAP[cur.id], hp = dummy.hp;
  if (pressed('KeyR')) wantReload = true;
  pl.adsOn = rdown && !!W.mag && !(pl.reloading > 0); pl.ads = clamp(pl.ads + (pl.adsOn ? dt : -dt) * 6, 0, 1);
  walkTick(dt);
  const G = gunAt(pl), hx = pl.x + pl.face * G[0], hy = pl.y + G[1]; pl.ang = SC.on ? scAng(hx, hy) : Math.atan2(my * zoom + camY - hy, mx * zoom + camX - hx); pl.face = Math.cos(pl.ang) >= 0 ? 1 : -1;
  pl.inst = clamp(pl.inst + (Math.abs(pl.vx) > 10 || !pl.ground ? dt * 3 : 0) - dt * .85, 0, 1); pl.sinceShot = (pl.sinceShot || 0) + dt; if (pl.sinceShot > .18) pl.spread = Math.max(0, pl.spread - dt * .9);
  trigger(mdown, dt); atkTick(pl, dt); shotsTick(dt); jamTick(dt);
  const v = dummy; v.hurt = Math.max(0, v.hurt - dt); v.ko = Math.max(0, v.ko - dt); if (v.hp < hp && hp > 0) done += hp - v.hp;
  if (v.dead) { v.dt += dt; if ((down += dt) > 1.6) { resetCiv(v); down = 0 } }
  // the camera of the game, on foot
  const a = attOf(cur), zt = W.scope && SC.k > 0 ? scZoom() : pl.adsOn && a.optic ? ATT[a.optic].zoom : 1; zoom += (zt - zoom) * Math.min(1, dt * (SC.k > 0 ? 9 : 4)); if (Math.abs(zt - zoom) < .003) zoom = zt; VWz = Math.ceil(VW * zoom); VHz = Math.ceil(VH * zoom);
  let ox = clamp((mx - VW / 2) * .5, -120, 120), oy = clamp((my - VH / 2) * .45, -70, 70); if (pl.ads > 0 && !(SC.k > 0)) { ox = clamp(ox + Math.cos(pl.ang) * 125 * pl.ads, -162, 162); oy = clamp(oy + Math.sin(pl.ang) * 85 * pl.ads, -74, 72) }
  const k = Math.min(1, dt * (pl.ads > 0 ? 6.5 : 3.5)); cox += (ox - cox) * k; coy += (oy - coy) * k; camX = Math.round(pl.x - VWz / 2 + cox * zoom); camY = Math.round(pl.y - 20 - VHz * .55 + coy * zoom);
  scopeTick(dt); if (SHK > 0) { SHK -= dt; camX += Math.round((Math.random() - .5) * 14 * SHK); camY += Math.round((Math.random() - .5) * 14 * SHK) }
}
addEventListener('keydown', e => { if (JAM && !e.repeat && JKS.includes(e.code)) jamKey(e.code) });
cv.addEventListener('wheel', e => { if (SC.on) { e.preventDefault(); scopeWheel(e.deltaY) } }, { passive: false });

function paintWorld() {
  paintGround(false); drawCiv(dummy); const kn = holdsKnife(); drawRig(pl, MYL, { gun: kn ? null : gunSpec(pl.grid), knife: kn ? gunSpec(pl.grid) : null });
  for (const c of DEB) { g.save(); g.globalAlpha = Math.min(1, c.l / 2); g.translate(Math.round(c.x - camX), Math.round(c.y - camY)); g.rotate(c.r); g.drawImage(c.img, -c.ox, -c.oy); g.restore() }
  for (const c of SHL) { g.globalAlpha = Math.min(1, c.l); const x = Math.round(c.x - camX), y = Math.round(c.y - camY), dx = Math.round(Math.cos(c.r)), dy = Math.round(Math.sin(c.r)), n = c.t === 3 ? 3 : 2; for (let k = 0; k <= n; k++) R(g, x + dx * k, y + dy * k, 1, 1, k === n ? c.t === 2 ? '#e0b050' : '#ffe08a' : c.t === 2 ? '#c02a2a' : '#d8a84a'); g.globalAlpha = 1 }
  slashLights(); laserLights(); for (const b of RIB) drawRib(b); for (const b of BUL) drawTracer(b);
  for (const f of FL) if (!f.hit && f.m) drawFlash(f, f.x - camX, f.y - camY);
  if (boxes && !dummy.dead && !(dummy.ko > 0) && SC.k < .5) for (const [z, a, b, c] of [['head', -33, -23, '#ff5a6a'], ['body', -23, -13, '#ffd040'], ['legs', -13, 0, '#38e8ff']]) { const x = Math.round(dummy.x - camX), y = Math.round(dummy.y - camY); g.strokeStyle = c; g.lineWidth = .5; g.strokeRect(x - 6, y + a + .5, 12, b - a - 1); ptxt(g, z.toUpperCase() + ' X' + ZM[z], x + 11, y + b - 7, c) }
}
function paintHud(W, H) {
  if (!scopeHud(W, H)) drawSights(W, H); jamHud(W, H);
  const cur = HB[sel], w = WEAP[cur.id]; txt(w.name, 8, H - 24, '#8ff0ff'); if (w.mag) txt(pl.reloading > 0 ? 'Reloading' : `${magOf(cur)}/${magCap(cur)}`, 8, H - 13, '#ffffff');
  if (!(SC.k > .02)) { const x = mx / VW * W, y = my / VH * H, r = w.mag ? 3 + aimErr(w) * 60 : 2; for (const [a, b] of [[1, 0], [-1, 0], [0, 1], [0, -1]]) R(g, x + a * r - (b ? .5 : a < 0 ? 4 : 0), y + b * r - (a ? .5 : b < 0 ? 4 : 0), a ? 4 : 1, b ? 4 : 1, '#8ff0ff') }
}

// --- what Guns shares with the other apps (apps/pool/guns.json) ---
const gunPicture = id => gunCanvas(WEAP[id].grid).toDataURL();
const SHARE = () => ({ guns: Object.keys(GUNART).filter(id => WEAP[id].mag || WEAP[id].knife).map(id => { const w = WEAP[id]; return { id, name: w.name, damage: w.dmg, pellets: w.pellets || 1, rounds: w.mag || 0, secondsPerShot: w.cd, reload: w.reload || 0, picture: gunPicture(id) } }), zones: ZM });
