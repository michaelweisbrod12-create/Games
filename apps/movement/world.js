// The test track of the Movement mini game: one small map per scenario, and stand-ins for what the code asks about.
// Only used here. Nothing in this file goes into the demo.
const MW = 260, MH = 56, SKYUP = 24 * T, SKYTOP = 12500, NX0 = 1e9, OW = 0, HWS2 = 22, FDZ = 44, REGEN = 0, PIT0 = 1e9, RD1 = 0, PW = 0, ALEN = 200, NKD = 42, MID = 130 * T, STW = 32, STX = .6, STD = 15, DZM = 18, RH = 44, MAXHP = 150, FUEL = 2.5, HB = [null], sel = 0;
x0m = MID;
const SET = { dev: false }, SEC = Array.from({ length: 25 }, () => ({ x0: 0, x1: MW, n: '' })), om = new Uint8Array(MW * MH), PLAT = [], STAIRS = [], ALE = [], QUAYS = [], B = [], COPS = [], CIV = [], CG = [], HUS = [], KEEP = [], NOOK = [], STN = [], SHL = [], RIB = [], BUL = [];
const CAR = { x: -1e9, ly: 0, gar: 1, cam: 0, vx: 0 }, plane = { x: -1e9, dead: 1 }, SC = { k: 0, on: false }, CIN = { k: 0, on: false }, none = () => {}, no = () => false;
let curSec = 3, inside = null, inPal = false, wanted = false, arrestW = false, chestOpen = false, shopOpen = null, aimMode = 'mouse', padAim = 0, prevJump = false, fade = 0, cd = 0, zoomBy = 1, hill = false;
// what the controller asks about: no menus, cars or jams here
const OSC = { on: 0 }, paused = false, aptUI = null, wsOpen = false, LOAD = null, AT = null, JAM = null, openMenu = () => { msg = 'The menu is in the User Interface app'; msgT = 2 }, dropHeld = none, scopeWheel = none; let menuPg = '';
const SM = () => hill && !inside, hillX = no, hasRoad = () => !!place.road, roadAt = x => !!place.road, roadBounds = none, nearEdge = () => 62, nearAlley = () => null, alSwitch = none, kerbBlock = no, airWalk = none, shipDeck = () => null, PT = () => ({ opt: {} }), waterAtX = () => null;
const onWalk = () => !inside && !pl.climb && !pl.swim && !!place.walk, onPave = () => onWalk() && Math.abs(pl.y - gAt(pl.x)) < 3, onRoad = () => onWalk() && !!place.road && pl.dz > 19, rdHere = () => !!place.road, dzOf = o => o.dz || 0, visDz = () => 0, onLines = no;
const xCam = none, alleyCam = none, garDoorTick = none, cinCam = none, scopeTick = none, cdsCam = () => 0, polView = no, xNear = no, palVis = () => true, canSee = no, bleed = none, dropDebris = none, crime = none, tAt = (x, y) => hill ? y >= gAt(x) ? 1 : 0 : tileAt(Math.floor(x / T), Math.floor(y / T)), O = (x, y) => y < 0 ? 0 : x < 0 || x >= MW || y >= MH ? 7 : om[y * MW + x];

// --- the scenarios. Add yours here. ---
// ground: hill(x) gives the height in pixels, x counted from the start. Or build() sets tiles: tile(x0, x1, y0, y1, kind), x from the
// start, y upwards from the street, a tile is 16 pixels, one storey is 5 tiles. walk = W and S step towards the wall and the road.
const GROUND = 1, WET = 3, RUNGS = 4, NONE = 0;
const tile = (x0, x1, y0, y1, kind = GROUND) => { for (let x = x0; x <= x1; x++) for (let y = y0; y <= y1; y++) om[(GY - 1 - y) * MW + 130 + x] = kind };
const box = (k, x, dz = 11) => { const [w, h, hp] = OK[k]; OBS.push({ k, x0: MID + x, x1: MID + x + w, h, hp, max: hp, dz, sd: OBS.length * 7 + 3 }) };
const plat = (x, w, y) => PLAT.push({ x0: MID + x * T, x1: MID + (x + w) * T, y: (GY - y) * T });
const SCENES = {
  'Flat ground': { walk: 1, road: 1, note: 'Walk, run, jump, slide' },
  'Hills': { walk: 1, hill: x => 45 - 45 * Math.cos(x / 170), note: 'Up and down slopes' },
  'Steep climb': { walk: 1, hill: x => Math.min(400, Math.max(0, x - 80) * .7), note: 'A long slope to the right' },
  'Rough ground': { walk: 1, hill: x => 14 + 9 * Math.sin(x / 41) + 5 * Math.sin(x / 17 + 1), note: 'Forest floor, small bumps' },
  'Steps': { note: 'One tile at a time, then two', build() { for (let i = 0; i < 6; i++) tile(6 + i, 11, i, i); for (let i = 0; i < 4; i++) tile(20 + i * 3, 32, i * 2, i * 2 + 1); tile(-16, -10, 0, 0) } },
  'Drops': { note: 'One to five storeys, ladders up', at: -7, build() { for (let i = 1; i <= 5; i++) { const x = -30 + i * 14; tile(x, x + 6, 0, i * 5 - 1); tile(x - 1, x - 1, 0, i * 5 - 1, RUNGS) } } },
  'Ladders and platforms': { note: 'W climbs, S drops through', build() { for (let i = 0; i < 4; i++) { plat(6 + i * 7, 6, 4 + i * 3); plat(8 + i * 7, 3, 9 + i * 3) } tile(-10, -10, 0, 9, RUNGS); tile(-18, -11, 9, 9); tile(-24, -24, 0, 17, RUNGS); tile(-23, -14, 17, 17) } },
  'Boxes to climb': { walk: 1, road: 1, note: 'Walk round, jump on, hide behind', build() { box('crate', 50); box('crates2', 100); box('barrels', 150); box('bench', 210); box('kiosk', 270); box('sandbag', -70); box('barricade', -130); box('stall', -220) } },
  'Swimming': { note: 'A deep pool', build() { tile(6, 40, -14, -1, WET); tile(18, 22, -8, -3); tile(41, 41, -6, -1, RUNGS) } },
  'Jetpack': { note: 'Space again in the air', build() { for (let i = 0; i < 6; i++) tile(8 + i * 9, 12 + i * 9, 0, 6 + i % 3 * 7) } },
  'Limping': { walk: 1, note: 'Hurt leg for as long as you like', each: () => { pl.limp = 5 } },
  'Indoors': { note: 'Two floors and a ladder', build() { const w = 24, h = 12, b = { x: 118, w, top: GY - h + 1, ih: h, inner: new Uint8Array(w * h) }, set = (x, y, k) => { b.inner[y * w + x] = k }; for (let x = 0; x < w; x++) { set(x, 0, 1); set(x, h - 1, 1); if (x > 2) set(x, 5, 1) } for (let y = 0; y < h; y++) { set(0, y, 1); set(w - 1, y, 1) } for (let y = 5; y < h - 1; y++) set(18, y, RUNGS); inside = b } },
};
let place = SCENES['Flat ground'], jump = null, lastJump = '';
function useScene(name, chained) {
  if (!chained) openingReset(); SHK = 0; Object.assign(SWAY, { on: 0, a: 0, v: 0, hv: 0, hw: 0, wind: 0 }); tieTo(null); PAN.L = PAN.now = null; pl.detained = pl.atk = null; pl.tug = pl.thud = pl.kit = 0;
  place = SCENES[name]; inside = null; om.fill(0); for (let x = 0; x < MW; x++) for (let y = GY; y < MH; y++) om[y * MW + x] = 1; for (const L of [PLAT, OBS, P, TX, BUBS, RIP]) L.length = 0;
  hill = !!place.hill; const h = place.hill; if (place.build) place.build(); const top = Array.from({ length: MW }, (_, x) => { let y = GY; while (y < MH && om[y * MW + x] !== 1) y++; return y });
  ground = h ? x => h(x - MID) : x => (GY - top[Math.max(0, Math.min(MW - 1, Math.floor(x / T)))]) * T; curSec = hill ? 23 : 3;
  const at = MID + (place.at || 0) * T; Object.assign(pl, { x: at, y: gAt(at), vx: 0, vy: 0, dz: place.walk ? 9 : 0, u: 0, ga: null, nk: null, aw: 0, dzA: null, px0: undefined, pd0: undefined, ground: true, climb: false, swim: 0, glide: false, jk: 0, fuel: FUEL, slide: 0, slideCd: 0, limp: 0, slow: 0, land: 0, ko: 0, dying: 0, hurt: 0, hp: MAXHP, fallY: null, hop: null, rp: null, ads: 0, cox: 0, coy: 0, face: 1, kick: 0, reloading: 0 });
  zoom = inside ? .5 : zoomBy; VWz = Math.ceil(VW * zoom); VHz = Math.ceil(VH * zoom); WCM = 0; CAR.cam = 0; jump = null; lastJump = ''; for (let i = 0; i < 90; i++) cameraStep(1 / 30); if (place.start) place.start();
}
let prevDn = false;
function tick(dt) {
  if (dt <= 0) return; const zt = inside ? .5 : zoomBy; zoom += (zt - zoom) * Math.min(1, dt * 4); if (Math.abs(zt - zoom) < .003) zoom = zt; VWz = Math.ceil(VW * zoom); VHz = Math.ceil(VH * zoom);
  if (pl.dying > 0) { pl.dying -= dt; if (pl.dying <= 0) useScene(Object.keys(SCENES).find(k => SCENES[k] === place)); }
  for (const k of ['land', 'slow', 'limp', 'hurt', 'ko']) pl[k] = Math.max(0, (pl[k] || 0) - dt); if (place.each) place.each(dt);
  padTick(dt); // a controller presses the same keys
  // the keys, as update reads them in the demo
  let ix = (K.KeyD || K.ArrowRight ? 1 : 0) - (K.KeyA || K.ArrowLeft ? 1 : 0), up = !!(K.KeyW || K.ArrowUp), down = !!(K.KeyS || K.ArrowDown), hop = !!K.Space, duck = !!(K.ControlLeft || K.ControlRight || K.KeyC); let run = !!(K.ShiftLeft || K.ShiftRight); if (PAD.ix) ix = PAD.ix;
  if (pl.climb) pl.jk = 0; else if (pl.glide) pl.jk = 1; else if (pl.jk) { if (!up && !down) pl.jk = 0; else if (pl.ground) up = down = false }
  if (pl.ko > 0 || pl.dying > 0) { ix = 0; hop = up = down = duck = false; pl.climb = false } if (TIED.k) ({ ix, up, down, hop, run, duck } = tieCtl(dt, { ix, up, down, hop, run, duck })); const dnP = down && !prevDn; prevDn = down; pl.near = pl.cover = null;
  const y0 = pl.y, g0 = pl.ground; footStep(dt, ix, up, down, hop, run, duck, dnP);
  if (g0 && !pl.ground && !pl.climb && !pl.swim) jump = { x: pl.x, y: y0, top: y0 }; if (jump) { jump.top = Math.min(jump.top, pl.y); if (pl.climb || pl.swim || pl.glide) jump = null; else if (pl.ground) { lastJump = `Last jump ${((jump.y - jump.top) / 8).toFixed(1)} m high, ${(Math.abs(pl.x - jump.x) / 8).toFixed(1)} m far`; jump = null } }
  if (inside) { pl.dz = 0; pl.u = 0 } updSwimFX(dt); cameraStep(dt);
  const G = gunAt(pl); pl.ang = aimMode === 'pad' ? padAim : Math.atan2(my * zoom + camY - (pl.y + G[1]) - dzOf(pl), mx * zoom + camX - (pl.x + pl.face * G[0])); pl.face = TIED.k && TIED.face || (Math.cos(pl.ang) >= 0 ? 1 : -1);
  if (pl.x < 40 || pl.x > MW * T - 40) useScene(Object.keys(SCENES).find(k => SCENES[k] === place));
}
function paintTiles() {
  const b = inside, X0 = b ? b.x : Math.floor(camX / T), X1 = b ? b.x + b.w - 1 : Math.floor((camX + VWz) / T), Y0 = b ? b.top : Math.max(0, Math.floor(camY / T)), Y1 = b ? b.top + b.ih - 1 : Math.min(MH - 1, Math.floor((camY + VHz) / T)); if (b) { R(g, 0, 0, VWz + 1, VHz + 1, '#0b0a18'); R(g, b.x * T - camX, b.top * T - camY, b.w * T, b.ih * T, '#2c2852') }
  for (let ty = Y0; ty <= Y1; ty++) for (let tx = X0; tx <= X1; tx++) { const k = tileAt(tx, ty), x = tx * T - camX, y = ty * T - camY; if (!b && ty >= GY && k === 1 && tileAt(tx, ty - 1) === 1) continue;
    if (k === 1 && (b || ty < GY)) { R(g, x, y, T, T, '#3a3478'); if (tileAt(tx, ty - 1) !== 1) R(g, x, y, T, 2, '#8045ff') } else if (k === 3) { if (tileAt(tx, ty - 1) !== 3) R(g, x, y, T, 1, '#9ad8f0') } else if (k === 4) { R(g, x + 2, y, 2, T, '#6a62d0'); R(g, x + 12, y, 2, T, '#6a62d0'); for (const q of [3, 11]) R(g, x + 2, y + q, 12, 2, '#a49cff') } }
}
const paintWater = () => { g.globalAlpha = .45; for (let ty = Math.max(0, Math.floor(camY / T)); ty * T < camY + VHz && ty < MH; ty++) for (let tx = Math.floor(camX / T); tx * T < camX + VWz; tx++) if (O(tx, ty) === 3) R(g, tx * T - camX, ty * T - camY, T, T, '#2a6ad0'); g.globalAlpha = 1; for (const q of BUBS) R(g, Math.round(q.x - camX), Math.round(q.y - camY), 1, 1, '#c8f0ff'); for (const q of RIP) { const w = (q.m - q.l) * 26 * q.s + 4; R(g, Math.round(q.x - camX - w), Math.round(q.y - camY), Math.round(w * 2), 1, '#c8f0ff') } };
function paintWorld() {
  if (place.paint) return place.paint();
  paintGround(!!place.road); if (!hill || inside) paintTiles(); for (const q of PLAT) R(g, q.x0 - camX, q.y - camY, q.x1 - q.x0, 3, '#38e8ff');
  const back = OBS.filter(o => o.dz <= pl.dz), front = OBS.filter(o => o.dz > pl.dz); for (const o of back) drawObsN(o);
  g.save(); g.translate(0, Math.round(pl.dz || 0)); drawPlayer(); g.restore(); for (const o of front) drawObsN(o); if (!hill && !inside) paintWater();
}
function paintHud(W, H) {
  if (place.hud) return place.hud(W, H);
  const state = pl.dying > 0 ? 'Fell too deep' : pl.climb ? 'Climbing' : pl.swim ? 'Swimming' : pl.glide ? 'Jetpack' : pl.slide > 0 ? 'Sliding' : !pl.ground ? 'In the air' : pl.duck ? 'Crouched' : pl.limp > 0 ? 'Limping' : Math.abs(pl.vx) > 95 ? 'Running' : Math.abs(pl.vx) > 8 ? 'Walking' : 'Standing';
  txt(state, 8, H - 35, '#8ff0ff'); txt(`${(Math.hypot(pl.vx, pl.vy) / 8).toFixed(1)} m/s   health ${Math.round(pl.hp)}${pl.glide || pl.fuel < FUEL ? '   fuel ' + Math.round(pl.fuel / FUEL * 100) : ''}`, 8, H - 24, '#ffffff'); if (lastJump) txt(lastJump, 8, H - 13, '#ffffff');
}
