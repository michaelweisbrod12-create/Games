// The stage of the Animation mini game: one move, played over and over, and stand-ins for what the code asks about.
// Only used here. Nothing in this file goes into the demo.
const SET = { dev: true }, FUEL = 100, OW = 1e6, HX0 = 0, HX1 = 0, NX0 = 0, HWS2 = 22, DZM = 18, RDM = 56, HLD = -1e9, WTOP = 5, BSP = 1.7, curSec = 0, inside = null, inPal = false, paused = false, shopOpen = null, castleW = 0, wanted = false, DAYK = 1;
const COPS = [], CG = [], HUS = [], CIV = [], KEEP = [], OBS = [], STN = [], SHL = [], BUL = [], CAR = { x: -1e6, ly: 20, dir: 1, dead: 1, hp: 0 }, plane = { dead: 1 };
const none = () => {}, no = () => false, onWalk = no, onLines = no, dzOf = () => 0, visDz = () => 0, palVis = () => true, canSee = no, witness = no, crime = none, huAnger = none, scare = none, scareNear = none, dropDebris = none, dropGold = none, bleed = none, hurtPlayer = none, armorDef = () => 0, hitObs = none, obsAt = none, carAt = none, atDz = (o, f) => f();
const ejKmh = () => 90, MYC = () => null, allCars = () => [], roadSec = () => 0, RDS = [{ x0: 0, x1: 1e6 }], rdOf = () => RDS[0], hillX = no, kerbBlock = no, solidPl = none, carHL = () => 0, carHW = () => 0, wreckCar = none, moveX = d => { pl.x += d }, standOn = x => { pl.dz = 0; pl.y = gAt(x); pl.ground = true };
const tAt = (x, y) => y >= gAt(x) ? 1 : 0;
let cd = 0, move = 'Stand', partner = true, wait = 0, now = 0, tilt = 0;

const START = 2000 * T; x0m = START;
const dummy = { civ: 1, x: START, ox: START, y: GY * T, oy: GY * T, face: -1, walk: 0, ang: 0, kick: 0, ground: true, vx: 0, vy: 0, dz: 0, hp: 30, vendor: 1 }; CIV.push(dummy);
const near = () => { dummy.x = dummy.ox = pl.x + pl.face * 17 };

// --- the moves. every = seconds between two starts, start() begins one, hold = keys held down, each(dt) runs every step ---
const hit = k => ({ every: 1.1, partner: 1, start: () => startAtk(pl, k) }), stabs = k => ({ ...hit(k), every: 1.2, gun: 'knife' });
// shot down: h = height of the hit above the feet, the tracer shows where the shot comes from
const SHOTS = {}, AREA = { head: ['head', 28], chest: ['chest', 20], belly: ['stomach', 15], legs: ['leg', 7] }, FROM = { F: ['front', -1, 0], B: ['behind', 1, 0], U: ['above', -.35, 1] };
for (const a in AREA) for (const d in FROM) SHOTS[`Shot: ${AREA[a][0]}, from ${d === 'F' ? 'the ' : ''}${FROM[d][0]}`] = {
  every: 3.4, start: () => { const [, vx, vy] = FROM[d], h = AREA[a][1], y = pl.y - h, n = Math.hypot(vx, vy); pl.dying = 2.2; pl.thud = 0; pl.sf = null; pl.hb = { h, vx: vx * 900, vy: vy * 900, t };
    for (let i = 0; i < 26; i++) P.push({ x: pl.x - vx / n * (6 + i * 3), y: y - vy / n * (6 + i * 3), vx: 0, vy: 0, g: 0, l: .16, m: .16, s0: 1, s1: 1, c: '#ffe0a0', a: 1 - i / 28, add: 1 });
    for (let i = 0; i < 8; i++) P.push({ x: pl.x, y, vx: vx * 50 + (Math.random() - .5) * 50, vy: -20 - Math.random() * 50, g: 320, l: .5, m: .5, s0: 2, s1: 2, c: '#a01818', a: 1 }) },
  each: dt => { if (pl.dying > 0) pl.dying = Math.max(.02, pl.dying - dt); if (now - wait0 > 2.9) pl.dying = 0 } };
// the opening scene on the airship. The looks are stand-ins, the real ones belong to Characters
const extra = () => ({ x: START, y: GY * T, face: 1, walk: 0, ang: 0, kick: 0, ground: true, vx: 0, vy: 0, dz: 0, hp: 30, rest: 1, noArm: 1 });
const EMP = { top: 'suit', tc: '#23232f', in: '#9a62ff', neon: '#9a62ff', tr: '#171724', ol: '#05050c', shoe: '#343549' }, CAST = { guard: { ...EMP, hat: 'full', hatc: '#262737', vis: '#9a62ff', glove: '#4a4b63' }, captain: { ...EMP, tc: '#2c2838', coat: 1, hs: 'buzz', hc: 'silver' }, friend: { tc: '#4a4a52', hat: 'hood', hatc: '#3a3a44' } };
let scene = null, dark = 0, fal = null; const cast = {};
const act = name => ({ get every() { return ACTS[name].len + .6 }, act: 1, edge: name === 'kick' ? 26 : 0, start: () => {
  const b = { you: pl }; for (const k in ACTS[name].who) if (k !== 'you') { const o = b[k] = cast[k] ||= extra(); o.L = lk(CAST[k.replace(/\d/, '')]) } if (scene) actEnd(scene); scene = actGo(name, b, START); dark = 0 },
  each: dt => { if (!scene) return; if (dark) dark = Math.min(1, dark + dt * 1.1); actTick(scene, dt, e => { if (e === 'dark') dark = .01; if (e === 'thud') puff(pl.x + 6, pl.y - 2, 8, '#8a88a0', 45); if (e === 'hit') { star(pl.x - (name === 'kick' ? 5 : 4), pl.y - (name === 'kick' ? 19 : name === 'friend' ? 20 : 27), name === 'kick' ? 1 : 1); SHK = .15 } if (e === 'det' || e === 'pack') for (let i = 0; i < 4; i++) P.push({ x: pl.x - 7, y: pl.y - (e === 'det' ? 5 : 11), vx: -20 - Math.random() * 40, vy: -30 * Math.random(), g: 200, l: .25, m: .25, s0: 1, s1: 1, c: '#ffe0a0', a: 1, add: 1 }) }) } });
// the falcon: at(s) gives its wings at second s, a stray bullet comes in at second "hit"
const falcon = (len, at, hit) => ({ every: len, sky: 1, start: () => { fal = { s: 0, at, hit, x: 0, y: 0, vy: 0 } }, each: dt => { const f = fal; if (!f) return; f.s += dt; f.q = f.at(f.s);
  if (hit && f.s < hit) { const d = (hit - f.s) * 1500; if (d < 400) P.push({ x: START + d * .95, y: GY * T - 60 - d * .32, vx: 0, vy: 0, g: 0, l: .08, m: .08, s0: 2, s1: 1, c: '#ffe0a0', a: 1, add: 1 }) }
  if (hit && f.s >= hit) { if (!f.done) { f.done = 1; f.vx = -14; falFeathers(START, GY * T - 60, 26); falBlood(START, GY * T - 60); star(START + 6, GY * T - 62, -1); } if (Math.random() < dt * 9) falFeathers(START + f.x, GY * T - 60 + f.y, 1); falDrip(dt, START + f.x, GY * T - 60 + f.y, -14, f.vy, f.s - hit); f.x -= 14 * dt; f.vy += 60 * dt; f.y += f.vy * dt } } });
// the rebel who falls out of his plane; the player stands to the right as his target
const thrown = { every: 9, act: 1, far: .62, start: () => { if (scene) actEnd(scene); const o = cast.rebel = extra(); o.noArm = 0; o.rest = 0; o.L = rebelLook(1 + (thrown.n = (thrown.n || 0) + 1) % 5); scene = { bodies: { rebel: o } }; rebThrow(o, START - 70, GY * T - 78, START - 5, GY * T, 1.1) },
  each: dt => { if (scene) rebTick(scene.bodies.rebel, dt, START + 110, GY * T - 20, e => { if (e === 'thud') SHK = .3 }) } };
const OPENING = { 'Opening: rebel smashes onto the deck': thrown, 'Opening: guard grabs you': act('grab'), 'Opening: friend fits the glider': act('friend'), 'Opening: captain kicks you off': act('kick'), 'Guard at attention': { act: 1, begin: () => { const o = cast.guard1 ||= extra(); o.L = lk(CAST.guard); if (scene) actEnd(scene); scene = actGo('kick', { guard1: o }, START + 44) } },
  'Falcon: glide': falcon(6, s => falGlide(s)), 'Falcon: flap': falcon(6, s => falFlap(s)), 'Falcon: dive': falcon(2.6, s => falDive(s, clamp((s - .5) / .5, 0, 1))), 'Falcon: hit by a bullet': falcon(3.4, s => { const q = falDive(Math.min(s, .9), .35); return s < .9 ? q : falHit(s - .9, q) }, .9) };
const MOVES = {
  Stand: {}, Walk: { hold: ['KeyD'] }, Run: { hold: ['KeyD', 'ShiftLeft'] }, 'Run with a gun': { hold: ['KeyD', 'ShiftLeft'], gun: 'pistol' }, Limp: { hold: ['KeyD'], each: () => { pl.limp = 5 } }, 'Limp with a gun': { hold: ['KeyD'], gun: 'pistol', each: () => { pl.limp = 5 } },
  Jump: { every: 1.4, start: () => { tapped.Space = true } }, Crouch: { hold: ['KeyC'] }, 'Crouch walk': { hold: ['KeyC', 'KeyD'] },
  Slide: { hold: ['KeyD', 'ShiftLeft'], each: () => { K.ControlLeft = now % 2.2 > 1.4 && now % 2.2 < 1.9 ? 1 : 0 } },
  Jab: hit('jab'), Cross: hit('cross'), 'Body hit': hit('body'), Uppercut: hit('upper'), Kick: hit('kick'), Stomp: hit('stomp'),
  'Knife, high': stabs('khi'), 'Knife, middle': stabs('kmid'), 'Knife, low': stabs('klo'),
  Wrestle: { partner: 1, begin: () => { pl.detained = dummy; dummy.ground = true }, each: dt => { wrestTick(dt); if (now % 1.6 < dt) pl.tug = -1; dummy.x = pl.x + 13 } },
  Shoot: { every: 1, gun: 'pistol', start: () => { pl.kick = 1; if (pl.mzp) FL.push({ x: pl.mzp.x, y: pl.mzp.y, a: pl.ang, sp: 620, pw: 1, l: .07 }) } },
  Reload: { every: 2.4, gun: 'rifle', start: () => { HB[0].mag = 0; startReload() } },
  'Knocked out': { every: 3.4, start: () => { pl.ko = 2; pl.thud = 0 } },
  ...SHOTS,
  'Thrown out of the car': { every: 8.5, road: 1, start: () => { pl.x = START; pl.ej = { ph: 'fly', t: 0, ly: 20, z: 15, vz: 165, vx: 170, rot: 0, cy: 0, hit: 200, f: 1, lim: .1 }; pl.hp = MAXHP }, each: dt => { if (pl.ej) ejTick(dt, 1, 0) } },
  ...OPENING,
  Jetpack: { each: () => { pl.glide = true; pl.fuel = FUEL; pl.ground = false; pl.vx = pl.vy = 0; pl.y = gAt(pl.x) - 40 + Math.sin(t * 2) * 6; jetSparks(pl.x - pl.face * 8, pl.y - 11, Math.PI / 2, 0, 0, Math.random() < .6 ? 1 : 0) } },
  Swim: { water: 1, each: dt => { pl.swim = 1; pl.ground = false; pl.sph = Math.min(1.5, (pl.sph ?? 1) + dt / .62); if (now % .62 < dt) pl.sph = 0; pl.sa = 0; pl.sface = 1; pl.sidle = false; pl.vy = 0; pl.x += 90 * dt } },
};
let wait0 = 0;
function useMove(name) {
  if (scene) actEnd(scene); scene = fal = null; dark = 0; Object.assign(pl, { bound: 0, pack: 0, det: 0 });
  move = name; const m = MOVES[name]; ground = m.edge ? x => x > START + m.edge ? -4000 : 0 : () => 0; for (const k in K) K[k] = 0; for (const L of [FL, LGT, TX, P]) L.length = 0;
  Object.assign(pl, { x: START, y: gAt(START), vx: 0, vy: 0, dz: 0, ground: true, face: 1, ang: .05, ads: 0, reloading: 0, kick: 0, ko: 0, dying: 0, limp: 0, slide: 0, slideCd: 0, land: 0, atk: null, detained: null, ej: null, glide: false, swim: 0, duck: false, hp: MAXHP, rp: null, thud: 0, hurt: 0 });
  HB[0] = m.gun ? { id: m.gun, n: 1, mag: WEAP[m.gun].mag } : null; sel = 0; resetCiv(dummy); dummy.L = dummy.L || mkLook(7); dummy.rp = null; dummy.vendor = 1; near(); if (m.begin) m.begin();
  wait = .3; now = 0; zoom = Math.max(zoomTo, m.far || 0); follow(1);
}
const follow = k => { VWz = Math.ceil(VW * zoom); VHz = Math.ceil(VH * zoom); const m = MOVES[move]; if (m.sky || m.act) { camX = Math.round(START + (m.edge ? 10 : 0) - VWz / 2); camY = Math.round(GY * T - (m.sky ? 60 : 0) - VHz * (m.sky ? .5 : .72)); return } const y = (pl.ej ? roadTop(pl.x) + 20 : Math.min(gAt(pl.x), pl.y + VHz * .1)) - VHz * .72; camX = Math.round(pl.x - VWz / 2); camY = Math.round(k === 1 ? y : camY + (y - camY) * k) };
function tick(dt) {
  if (dt <= 0) return; const m = MOVES[move]; now += dt; zoom += (Math.max(zoomTo, m.far || 0) - zoom) * Math.min(1, dt * 6);
  if (m.hold) for (const k of m.hold) K[k] = 1;
  if (m.every && (wait -= dt) <= 0) { wait = m.every; wait0 = now; m.start() }
  const cur = HB[sel]; pl.grid = gridFor(cur); if (pl.reloading > 0 && (pl.reloading -= dt) <= 0) { pl.reloading = 0; finishReload() }
  if (!m.act && !m.sky && !pl.ej && !pl.swim && !(pl.dying > 0) && !pl.glide) walkTick(dt); if (m.each) m.each(dt);
  atkTick(pl, dt); for (const f of FL) if (!f.hit && !f.m) flashInit(f);
  const v = dummy; v.hurt = Math.max(0, v.hurt - dt); if (v.ko > 0) v.ko -= dt; if (v.dead) { v.dt += dt; if (v.dt > 1.8) { resetCiv(v); near() } }
  if (v.kb) { v.x += v.kb * dt; v.kb *= Math.exp(-7 * dt) } if (m.partner && !m.begin && wait < .25 && !v.dead && !(v.ko > 0)) { v.x += (pl.x + 17 - v.x) * Math.min(1, dt * 12); v.hp = Math.max(v.hp, 25) }
  pl.hurt = Math.max(0, pl.hurt - dt); if (SHK > 0) SHK -= dt; follow(Math.min(1, dt * 8));
}
function paintWorld() {
  const m = MOVES[move]; if (m.sky) { R(g, 0, 0, VWz + 1, VHz + 1, '#2a3a6a'); if (fal && fal.q) drawFalcon(START + fal.x - camX, GY * T - 60 + fal.y - camY, fal.q); return }
  paintGround(!!m.road);
  if (m.act) { if (!scene) return; const S = scene.bodies, one = o => o.fly && !o.act ? drawRig(o, o.L, { gun: gunSpec(WEAP.pistol.grid) }) : drawRig(o, o === pl ? MYL : o.L, { noArm: 1, rot: o.rotA, noShadow: !o.ground }); for (const k in S) if (k !== 'you') one(S[k]); if (S.you) one(pl); for (const k in S) if (k !== 'you' && S[k].hk && S[k].hk.F) drawRig(S[k], S[k].L, { noArm: 1, noShadow: 1, armOnly: 1 });
    if (dark) { g.globalAlpha = dark * .85; R(g, 0, 0, VWz + 1, VHz + 1, '#000'); g.globalAlpha = 1 } return }
  if (m.water) { const y = Math.round(gAt(pl.x) - 60 - camY); g.globalAlpha = .45; R(g, 0, y, VWz + 1, VHz, '#1d4a9a'); g.globalAlpha = 1; R(g, 0, y, VWz + 1, 1, '#9ad8f0') }
  if (m.partner && partner) drawCiv(dummy);
  if (pl.ej) { DRW = 1; drawEj(); DRW = 0 } else if (m.water) { const y = pl.y; pl.y -= 20; drawPlayer(); pl.y = y } else drawPlayer();
  slashLights(); for (const f of FL) if (!f.hit && f.m) drawFlash(f, f.x - camX, f.y - camY);
}
function paintHud() {}
