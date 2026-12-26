// The shooting range of the Guns mini game, and simple stand-ins for the parts of the game that the gun code asks about.
// Only used here. Nothing in this file goes into the demo.
const SET = { dev: false }, OW = 1e6, SKYUP = 384, MH = 1e5, RD0 = 0, RD1 = 0, HX0 = 0, HX1 = 0, HWS2 = 22, NX0 = 0, FDZ = 44, DZM = 18, RH = 56, LAKEX = 0;
const SEC = [{ n: 'Range', x0: 0, x1: 4000 }], curSec = 0, inside = null, inPal = false, paused = false, shopOpen = null, wsOpen = false, aptUI = null, LOAD = null, AT = null, WTOP = 5, HLD = -1e9, STN = [], TOD = 12, DAYK = 1;
const CAR = { x: 0, dir: 1, gar: 1 }, plane = { dead: 1 }, WATERS = [], AIRC = [], COPS = [], CG = [], HUS = [], OBS = [], CIV = [], KEEP = [], SHL = [], BUL = [], CVR = [], HWS = null, VANR = null, RACK = [], LK = null, CIN = { k: 0, on: 0, hit: 0 };
const none = () => {}, no = () => false, SM = no, aimMode = 'mouse', padAim = 0, wanted = false, castleW = 0;
const roadAt = no, hillX = no, hrGnd = gAt, onRoad = no, onWalk = no, onLines = no, dzOf = () => 0, visDz = () => 0, palVis = () => true, canSee = no, witness = no, crime = none, syncHeat = none, huAnger = none, dropGold = none, gameAt = none, carAt = none, carHt = none, boxSeg = none, boxAt = none, coverList = () => [], crouchBlock = none, drawObsN = none, obsArt = none, drawAirc = none, drawCop = none, outLim = () => 1e9, waterTop = () => 1e9, nearBench = no, ejPose = none, losT = no, shotCars = () => [], carBlocks = no, boxBlocks = no, hasRoad = no, hurtPlayer = none, hitObs = no, obsAt = none, atDz = (o, f) => f(), scare = none, scareNear = none, GEAR = {}, civStruck = none, wrest = none, holdsKnife = () => !!(HB[sel] && WEAP[HB[sel].id].knife);
const tAt = (x, y) => y >= gAt(x) ? 1 : 0, solidT = v => v === 1, O = (x, y) => tAt(x * T + 8, y * T + 8);
const nearEdge = () => 60, nearPlane = no, OWNED = { size: 0 }, HANG = 0; let prompt = '', tier = 0;
let SHK = 0, cd = 0, FS = null, GUNT = 0, GUNX = 0, GNT = 0, GNX = 0;
const heatShot = none, fishTick = none, meleeStart = () => { cd = .4; stabTick() }, tankOf = () => [0, 0], MYC = () => ({}), PTYPE = '', PFU = {}, CARS = [], PW = 0;

// --- the range: the player on the left, the dummy at the chosen distance ---
const START = 2000 * T; x0m = START;
let away = 125, boxes = true, done = 0, down = 0, jams = false;
const dummy = { civ: 1, x: START + 125, ox: START + 125, y: GY * T, oy: GY * T, face: -1, walk: 0, ang: 0, kick: 0, ground: true, vx: 0, vy: 0, dz: 0, hp: 30 };
CIV.push(dummy);
function reset() {
  Object.assign(pl, { x: START, y: gAt(START), vx: 0, vy: 0, ground: true, ads: 0, adsOn: 0, spread: 0, inst: 0, reloading: 0, kick: 0, slide: 0, atk: null }); still = false;
  for (const L of [BUL, SHL, RIB, DEB, FL, LGT, TX, P, GND]) L.length = 0;
  resetCiv(dummy); dummy.L = dummy.L || mkLook(7); dummy.x = dummy.ox = START + away; done = 0; cd = 0; JMO = jams ? 1 : 0; SC.k = 0; SC.last = -99; cox = coy = 0; zoom = 1; camX = START - VW / 2; camY = GY * T - 160;
}
function useGun(id, att = {}) { HB[0] = { id, n: 1, mag: WEAP[id].mag, att: { ...att } }; HB.fill(null, 1); if (isGun(HB[0])) HB[0].tier = tier; if (HB[0].mag) HB[0].mag = magCap(HB[0]); sel = 0; reset() }

// the knife goes where the mouse points
function stabTick() { startAtk(pl, pl.ang < -.25 && pl.ang > -2.9 ? 'khi' : Math.sin(pl.ang) > .3 ? 'klo' : 'kmid') }
const LOOT = ['pistol', 'revolver', 'shotgun', 'tesla', 'rifle', 'erifle', 'epistol']; // what the dummy lets fall
// the gun in your hands in all five tiers, side by side
function layTiers() { const id = isGun(HB[0]) ? HB[0].id : 'pistol'; GND.length = 0; GTR.forEach((_, k) => GND.push({ id, n: 1, tier: k, mag: WEAP[id].mag, x: pl.x + (k - 2) * 52, y: gAt(pl.x) - 30 - k * 6, vx: 0, vy: 0, dz: 0, in: 0, rest: 0, gy: gAt(pl.x), bin: 0 })) }
const hitBox = (c, b) => { const y = b.y - c.y; return !c.dead && Math.abs(b.x - c.x) < (c.ko > 0 ? 16 : y < -24 ? 5 : 6.5) && y > (c.ko > 0 ? -14 : -33) && y < 0 };
function shotsTick(dt) {
  for (const f of FL) if (!f.hit && !f.m) flashInit(f);
  const n = BUL.some(b => b.hv) ? 10 : 4;
  for (let s = 0; s < n; s++) for (let i = BUL.length; i--;) { const b = BUL[i], d = dt / n; b.x += b.vx * d * BSP; b.y += b.vy * d * BSP; b.l -= d * BSP; if (!mode && hitBox(dummy, b)) { hitCop(dummy, b); sparks(b.x, b.y, b); BUL.splice(i, 1) } else if (mode && hitAir(b)) BUL.splice(i, 1); else if (b.l <= 0 || tAt(b.x, b.y) === 1) { if (b.l > 0) ricochet(b); BUL.splice(i, 1) } }
  ribStep(dt);
  for (const c of [...SHL, ...DEB]) { c.l -= dt; if (c.rest) continue; c.vy += 520 * dt; c.x += c.vx * dt; c.y += c.vy * dt; c.r += c.vr * dt; if (c.y > gAt(c.x) - 1) { c.y = gAt(c.x) - 1; c.vy *= -.38; c.vx *= .55; c.vr *= .5; if (Math.abs(c.vy) < 25) { c.rest = 1; c.r = Math.round(c.r / (Math.PI / 2)) * Math.PI / 2 } } }
  for (const L of [SHL, DEB]) for (let i = L.length; i--;) if (L[i].l <= 0) L.splice(i, 1);
}

let cox = 0, coy = 0;
function tick(dt) {
  if (dt <= 0) return; if (mode) return fightTick(dt); const cur = HB[sel], W = cur ? WEAP[cur.id] : {}, hp = dummy.hp;
  if (pressed('KeyR')) wantReload = true;
  // E swaps the gun in your hands for the one on the ground, Q (ground.js) only puts it down
  gndTick(dt); if (pressed('KeyE') && !JAM) { const q = gndNear(); if (q) { if (HB[0]) dropHeld(); HB[0] = null; takeGnd(q); pl.reloading = 0 } } prompt = ''; gndPrompt();
  pl.adsOn = rdown && !!W.mag && !(pl.reloading > 0); pl.ads = clamp(pl.ads + (pl.adsOn ? dt : -dt) * 6, 0, 1);
  walkTick(dt);
  const G = gunAt(pl), hx = pl.x + pl.face * G[0], hy = pl.y + G[1]; pl.ang = SC.on ? scAng(hx, hy) : Math.atan2(my * zoom + camY - hy, mx * zoom + camX - hx); pl.face = Math.cos(pl.ang) >= 0 ? 1 : -1;
  pl.inst = clamp(pl.inst + (Math.abs(pl.vx) > 10 || !pl.ground ? dt * 3 : 0) - dt * .85, 0, 1); pl.sinceShot = (pl.sinceShot || 0) + dt; if (pl.sinceShot > .18) pl.spread = Math.max(0, pl.spread - dt * .9);
  HB[1] = W.ammo ? { id: W.ammo, n: 999 } : { id: 'a9', n: 60 }; cd -= dt; fireStep(dt, mdown, hx, hy); prevFire = mdown; atkTick(pl, dt); shotsTick(dt); jamTick(dt);
  const v = dummy; v.hurt = Math.max(0, v.hurt - dt); v.ko = Math.max(0, v.ko - dt); if (v.hp < hp && hp > 0) done += hp - v.hp;
  if (v.dead) { if (!v.dt) dropDebris(v, null, WEAP[LOOT[Math.random() * LOOT.length | 0]].grid, 29); v.dt += dt; if ((down += dt) > 1.6) { resetCiv(v); down = 0 } }
  // the camera of the game, on foot
  const a = cur ? attOf(cur) : {}, zt = W.scope && SC.k > 0 ? scZoom() : pl.adsOn && a.optic ? ATT[a.optic].zoom : 1; zoom += (zt - zoom) * Math.min(1, dt * (SC.k > 0 ? 9 : 4)); if (Math.abs(zt - zoom) < .003) zoom = zt; VWz = Math.ceil(VW * zoom); VHz = Math.ceil(VH * zoom);
  let ox = clamp((mx - VW / 2) * .5, -120, 120), oy = clamp((my - VH / 2) * .45, -70, 70); if (pl.ads > 0 && !(SC.k > 0)) { ox = clamp(ox + Math.cos(pl.ang) * 125 * pl.ads, -162, 162); oy = clamp(oy + Math.sin(pl.ang) * 85 * pl.ads, -74, 72) }
  const k = Math.min(1, dt * (pl.ads > 0 ? 6.5 : 3.5)); cox += (ox - cox) * k; coy += (oy - coy) * k; camX = Math.round(pl.x - VWz / 2 + cox * zoom); camY = Math.round(pl.y - 20 - VHz * .55 + coy * zoom);
  scopeTick(dt); if (SHK > 0) { SHK -= dt; camX += Math.round((Math.random() - .5) * 14 * SHK); camY += Math.round((Math.random() - .5) * 14 * SHK) }
}
addEventListener('keydown', e => { if (JAM && !e.repeat && JKS.includes(e.code)) jamKey(e.code) });
cv.addEventListener('wheel', e => { if (SC.on) { e.preventDefault(); scopeWheel(e.deltaY) } }, { passive: false });

function paintWorld() {
  if (mode) return paintFight(); paintGround(false); drawGnd(); drawCiv(dummy); const kn = holdsKnife(); drawRig(pl, MYL, { gun: kn ? null : gunSpec(pl.grid), knife: kn ? gunSpec(pl.grid) : null }); paintShots();
  if (boxes && !dummy.dead && !(dummy.ko > 0) && SC.k < .5) for (const [z, a, b, c] of [['head', -33, -23, '#ff5a6a'], ['body', -23, -13, '#ffd040'], ['legs', -13, 0, '#38e8ff']]) { const x = Math.round(dummy.x - camX), y = Math.round(dummy.y - camY); g.strokeStyle = c; g.lineWidth = .5; g.strokeRect(x - 6, y + a + .5, 12, b - a - 1); ptxt(g, z.toUpperCase() + ' X' + ZM[z], x + 11, y + b - 7, c) }
}
// pieces, empty shells, tracers and muzzle flashes
function paintShots() {
  for (const c of DEB) { g.save(); g.globalAlpha = Math.min(1, c.l / 2); g.translate(Math.round(c.x - camX), Math.round(c.y - camY)); g.rotate(c.r); g.drawImage(c.img, -c.ox, -c.oy); g.restore() }
  for (const c of SHL) { g.globalAlpha = Math.min(1, c.l); const x = Math.round(c.x - camX), y = Math.round(c.y - camY), dx = Math.round(Math.cos(c.r)), dy = Math.round(Math.sin(c.r)), n = c.t === 3 ? 3 : 2; for (let k = 0; k <= n; k++) R(g, x + dx * k, y + dy * k, 1, 1, k === n ? c.t === 2 ? '#e0b050' : '#ffe08a' : c.t === 2 ? '#c02a2a' : '#d8a84a'); g.globalAlpha = 1 }
  if (!mode) { slashLights(); laserLights() } for (const b of RIB) drawRib(b); for (const b of BUL) drawTracer(b);
  for (const f of FL) if (!f.hit && f.m) drawFlash(f, f.x - camX, f.y - camY);
}
function paintHud(W, H) {
  if (mode) return fightHud(W, H);
  if (!scopeHud(W, H)) drawSights(W, H); jamHud(W, H);
  const cur = HB[sel], w = cur ? WEAP[cur.id] : { name: 'Nothing in your hands' }; txt(cur ? itN(cur) : w.name, 8, H - 24, isGun(cur) ? GTR[tierOf(cur)].col : '#8ff0ff'); if (prompt) txt(prompt, W / 2, H - 50, '#ffffff', 'center'); if (w.mag) txt(pl.reloading > 0 ? 'Reloading' : `${magOf(cur)}/${magCap(cur)}`, 8, H - 13, '#ffffff');
  if (!(SC.k > .02)) { const x = mx / VW * W, y = my / VH * H, r = w.mag ? 3 + aimErr(w) * 60 : 2; for (const [a, b] of [[1, 0], [-1, 0], [0, 1], [0, -1]]) R(g, x + a * r - (b ? .5 : a < 0 ? 4 : 0), y + b * r - (a ? .5 : b < 0 ? 4 : 0), a ? 4 : 1, b ? 4 : 1, '#8ff0ff') }
}

// --- what Guns shares with the other apps (apps/pool/guns.json) ---
const gunPicture = id => gunCanvas(WEAP[id].grid).toDataURL();
const SHARE = () => ({ guns: Object.keys(GUNART).filter(id => WEAP[id].mag || WEAP[id].knife).map(id => { const w = WEAP[id]; return { id, name: w.name, damage: w.dmg, pellets: w.pellets || 1, rounds: w.mag || 0, secondsPerShot: w.cd, reload: w.reload || 0, picture: gunPicture(id) } }), zones: ZM, tiers: GTR.map(q => ({ name: q.name, color: q.col, damage: q.dmg, aimError: q.spr, reload: q.rel, per100: q.odds })) });

// one player only here: stand-ins for the two-player code of Movement (coop.js, coopdraw.js)
const CO = { on: 0 }, coW = () => VW;
