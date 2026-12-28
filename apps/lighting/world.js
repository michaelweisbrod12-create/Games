// The stage of the Lighting mini game: small places built only to show one kind of light, and stand-ins for what the code asks about.
// Only used here. Nothing in this file goes into the demo.
const DZM = 18, HWS2 = 22, FDZ = 44, XIN = .27, XSL = 60, SKYUP = 1e6, NX0 = 0, OW = 0, NEAR = 0, WQ = 2, LF0 = 0, MAXHP = 150;
let curSec = 3, inside = null, covA = 1, inPal = false, chestOpen = false, EVT = null, deep = 0;
const none = () => {}, no = () => false, GH = () => 0, hasRoad = () => !!place.road, palVis = () => true, dzOf = o => o.dz || 0, dly = c => c.ly, MYST = () => ({ nc: '#8045ff' }), carDry = no, carSeen = c => c.x - camX > -60 && c.x - camX < VWz + 60, siren = c => !!c.pol && !c.dead;
const drawDnAlleys = none, drawAirFront = none, drawTruck = none, drawYard = none, drawRail = none, lotCars = () => [], cdsLights = none, lotLights = none, hwSigns = () => [], FDL = () => deep, headOf = none;
const TRK = null, TWST = { nc: '#ffb03a' }, CDS = { cx: -1e9, y: 0 }, CAR = { x: -1e9, ly: 0, gar: 1 }, plane = { dead: 1 }, WFX = { style: {} };
const LAMPS = [], NL = [], SGN = [], BLK = [], HOLO = [], WINL = [], BULB = [], BEAM = [], FIREB = [], CIV = [], COPS = [], CG = [], HUS = [], TRAF = [], MUSH = [], WSH = [], CMPL = [], HEX = [], WCH = new Map(), ALP = null;
const START = 2000 * T, HX1 = START + 1600, HWL = 0, HWZ = [[0, 3200, 'tunnel']], CMX = START - 700, CMW = 1400, CHX = START + 60, CHY = GY * T, AX = 0, APX = START / T - 4, APTOP = GY - 8;
x0m = START;
const allCars = () => TRAF, PAQC = ['#ff2f8a', '#c03aff', '#ff4a3a', '#2affc0', '#ffa83a', '#38e8ff'];
// the crossing of the Traffic lights place: p runs from 0 to 22 seconds, the times of each color are XT
const XT = [9, 11, 12, 19, 21, 22], xMain = q => q.p < XT[0] ? 'g' : q.p < XT[1] ? 'y' : 'r', xSide = q => q.p < XT[2] || q.p >= XT[4] ? 'r' : q.p < XT[3] ? 'g' : 'y', XCOL = { g: '#2aff7a', y: '#ffb020', r: '#ff2a30' }, XDIM = { g: '#0d3a22', y: '#3e2c0c', r: '#3e1016' };
const cross = { s: 3, cx: START, p: 0, cars: [] }, xHere = () => place.cross ? cross : null;
// light shafts of the forest: color and strength by time of day, as in the demo
const shCol = () => DAYK < .35 ? 2 : DUSK > .35 ? 1 : 0, shA = () => (.24 + .76 * Math.min(1, DAYK * 1.25)) * (1 - STM.k * .6) * (1 - .9 * deep);
const WLA = { S: ['255,226,160', '255,170,130', '150,180,255'].map(c => { const q = document.createElement('canvas'), k = q.getContext('2d'); q.width = 40; q.height = 200; for (let x = 0; x < 40; x++) { const G = k.createLinearGradient(0, 0, 0, 200), a = Math.sin(x / 39 * Math.PI); G.addColorStop(0, `rgba(${c},${.9 * a})`); G.addColorStop(1, `rgba(${c},0)`); k.fillStyle = G; k.fillRect(x, 0, 1, 200) } return q }) };

// the police gunship of its place: picture and points from Planes, flown here by a simple swing
let SHIP = null, GNS = null;
const gunPic = () => GNS.image;
function drawShip() { g.save(); g.translate(Math.round(SHIP.x - camX), Math.round(SHIP.y - camY)); g.rotate(clamp(SHIP.vx * .0022, -.14, .14)); g.scale(SHIP.f, 1); g.drawImage(GNS.image, 0, 0, GNS.w, GNS.h, -GNS.w / 2, -GNS.h / 2, GNS.w, GNS.h); g.restore() }

// --- the places. sec = number of the scene, road = cars can drive here, wall = what stands behind ---
const pl = { x: START, y: GY * T, vx: 0, vy: 0, dz: 9, face: 1, ground: true, me: 1 };
const lamp = (x, c) => LAMPS.push({ x: START + x, y: GY * T - 62, ...(c ? { c } : {}) });
const sign = (s, x, y, c, fl) => { const w = s.length * 8, X = START + x, Y = GY * T - y; SGN.push({ s, x: X, y: Y, w, h: 8, c, sc: 1, sx: X, fl }); neonL(X + w / 2, Y + 4, w * .75, 18, c, .7, fl, { rf: 1 }) };
const crate = (k, x) => { const [w, h, hp] = OK[k]; OBS.push({ k, x0: START + x, x1: START + x + w, h, hp, max: hp, dz: 11, sd: OBS.length * 7 + 3 }) };
const walker = (x, to, v = 24) => CIV.push({ civ: 1, x: START + x, y: GY * T, dz: 6 + CIV.length % 3 * 4, vx: v, face: 1, a: START + x, b: START + to });
const CARP = {}, car = (id, x, ly, dir, o = {}) => TRAF.push({ id, x: START + x, ly, dir, turn: dir, vx: 0, v: 70, brk: 0, stop: 0, sy: 0, perp: 0, st: { nc: PAQC[TRAF.length % 6] }, ...o });
const room = (o = {}) => ({ x: START / T - 14, top: GY - 9, w: 28, sr: [9, -1], fl: [0], fx: [], ...o });
const PLACES = {
  'Neon street': { road: 1, note: 'Signs, hologram, wet reflections', build() { sign('HOTEL', -130, 96, '#ff3fb4'); sign('BAR', -20, 80, '#38e8ff', 1); sign('24H', 60, 110, '#2affc0'); sign('CLUB', 130, 84, '#8f5cff'); HOLO.push({ x: START + 40, y: GY * T - 60, k: 'cup', c: '#ffa83a' }); crate('kiosk', -70); crate('mailbox', 95); walker(-120, 60); walker(140, 0) } },
  'Street lamps': { road: 1, note: 'People and crates throw shadows', build() { for (const x of [-190, -70, 50, 170]) lamp(x); crate('crate', -40); crate('bench', 80); crate('barrels', -130); walker(-160, 150); walker(120, -100, 30) } },
  'Fire barrels': { sec: 4, road: 1, note: 'Flickering light with shadows', build() { for (const x of [-90, 70]) FIREB.push({ x: START + x, y: GY * T - 18 }); crate('crates2', -50); crate('sandbag', 20); walker(-120, -40, 14); walker(40, 120, 16) } },
  'Casino front': { sec: 6, road: 1, note: 'Bulbs and searchlights', build() { for (let i = 0; i < 26; i++) BULB.push({ x: START - 104 + i * 8, y: GY * T - 90, p: i, c: '#ffe080', g: 6 }); for (const x of [-80, 80]) BEAM.push({ x: START + x, y: GY * T - 94, p: x }); sign('CASINO', -24, 78, '#ffcf5a'); lamp(-130); lamp(130); walker(-100, 100) } },
  'Traffic at night': { road: 1, note: 'Headlights, brakes, warning lights', build() { car('saleve', -260, 12, -1); car('comete', 60, 20, -1, { v: 95 }); car('mulet', -60, 33, 1); car('grillon', -330, 43, 1, { v: 80 }); car('taureau', 130, 43, 1, { v: 0, dead: 0, stop: 1e9 }); lamp(-180); lamp(180); walker(-60, 100) } },
  'Police car': { road: 1, note: 'Red and blue, thrown by the siren', build() { car('saleve', -60, 33, 1, { v: 0, pol: 1, nc: '#5080ff' }); car('grillon', 40, 33, 1, { v: 0, brk: 1 }); crate('barricade', -100); walker(-20, 60, 12); lamp(150) } },
  'Police gunship': { road: 1, note: 'Searchlight that people and crates stop', build() { GNS = POOL.planes.gunship; SHIP = { x: START + 40, y: GY * T - 112, vx: 0, f: -1, la: 2, dead: 0 }; crate('crate', -40); crate('kiosk', 70); walker(-150, 130); lamp(-190); lamp(190); this.each = dt => { SHIP.vx = Math.cos(t * .4) * 40; SHIP.x += SHIP.vx * dt; SHIP.y += Math.sin(t * 1.7) * 5 * dt; if (Math.abs(SHIP.vx) > 4) SHIP.f = Math.sign(SHIP.vx); const v = CIV[0], l = GNS.lamp; SHIP.la += (Math.atan2(v.y - 16 - SHIP.y - l[1], v.x - SHIP.x - l[0] * SHIP.f) - SHIP.la) * Math.min(1, dt * 1.5) } } },
  'Traffic lights': { road: 1, cross: 1, note: 'Cars stop at red', build() { cross.p = 0; car('mistral', -300, 33, 1); car('saleve', -420, 43, 1); car('zero', 320, 20, -1); lamp(-150); lamp(150); walker(-140, -70) } },
  'Highway tunnel': { sec: HWS2, road: 1, wall: 'tunnel', note: 'Lamps in the ceiling', build() { car('colosse', -200, 43, 1, { v: 60 }); car('comete', 200, 12, -1, { v: 130 }); car('mistral', -100, 33, 1, { v: 110 }) } },
  'Muzzle flash': { note: 'Click to fire', build() { crate('crate', 60); crate('column', -70); walker(90, 130, 10); this.each = dt => { flashT -= dt; if (flashT < 0 || pressed('Fire')) { flashT = 1.1; LGT.push({ x: pl.x + pl.face * 18, y: pl.y - 18, dz: pl.dz, r: 90, c: '#ff9a40', l: .16, m: .16 }) } } } },
  'Indoor lamps': { wall: 'room', note: 'Your flat', build() { inside = APT; APT.fx = [-60, 70].map(x => ({ t: 'lamp', x: START + x, y: GY * T - 70 })); walker(-90, 90, 20) } },
  'Fireplace': { wall: 'room', note: 'Fire in a room', build() { inside = room({ fx: [{ t: 'fire', x: START, y: GY * T }] }); walker(-90, 90, 20) } },
  'Club': { wall: 'room', note: 'Moving spots and strobe', build() { inside = room({ party: 1, folk: [] }); for (let i = 0; i < 6; i++) walker(-100 + i * 36, -90 + i * 36, 8) } },
  'Hunting camp': { sec: 23, wall: 'trees', note: 'Camp fire and lanterns', build() { CMPL.push({ x: 700, y: -8, r: 60, c: '#ff8a30', a: .7, p: 1 }, { x: 560, y: -44, r: 34, c: '#ffc060', a: .6 }, { x: 850, y: -44, r: 34, c: '#ffc060', a: .6 }, { x: 700, y: 0, r: 80, c: '#ff8030', a: .4, e: 1 }); walker(-60, 70, 14) } },
  'Light through the trees': { sec: 24, wall: 'trees', hour: 14, deep: .1, note: 'Shafts by day, fireflies at night', build() { for (let i = 0; i < 7; i++) WSH.push({ x: START - 300 + i * 100, w: 36 + i % 3 * 14, a: .7 + i % 2 * .3, p: i }); walker(-150, 150) } },
  'Glowing mushrooms': { sec: 24, wall: 'trees', deep: .9, note: 'The dark part of the forest', build() { for (let i = 0; i < 14; i++) MUSH.push({ x: START - 330 + i * 50 + i % 3 * 9, dz: i % 4 * 9, n: 2 + i % 4, i, c: ['#58f0ff', '#8f7bff', '#6affb0'][i % 3] }); walker(-150, 150) } },
};
const APT = room();
let place = PLACES['Street lamps'], hour = 21, storm = false, flashT = .5, held = [];
function usePlace(name) {
  place = PLACES[name]; curSec = place.sec || 3; inside = null; deep = place.deep || 0; for (const L of [LAMPS, NL, SGN, BLK, HOLO, WINL, BULB, BEAM, FIREB, OBS, CIV, TRAF, MUSH, WSH, CMPL, P, LGT, held]) L.length = 0; LSP.clear(); lspN = -1;
  Object.assign(pl, { x: START - 20, y: GY * T, vx: 0, face: 1, dz: 9 }); if (zoom !== 1) zoom = zoomTo = 1; if (!place.wall) for (let i = 0; i < 18; i++) for (let k = 0; k < 2; k++) if ((i * 7 + k * 5) % 3) WINL.push({ x: START - 408 + i * 48 + 9, y: GY * T - 66 - k * 44, c: i % 4 ? '' : '#38e8ff' });
  CUT = SHIP = null; OPSH.length = 0; place.build(); ahead = 0; if (!place.op) look(pl.x, pl.y, 0, 1);
}
cv.addEventListener('mousedown', () => { tapped.Fire = true });

function carTick(c, dt) {
  const front = Math.min(...TRAF.filter(o => o !== c && o.ly === c.ly && (o.x - c.x) * c.dir > 0).map(o => (o.x - c.x) * c.dir - 62), 1e9), toLine = place.cross && xMain(cross) !== 'g' ? (START - c.x) * c.dir - 74 : 1e9;
  const every = !place.cross && c.v > 0 && (t + c.ly) % 9 > 7, gap = Math.min(front, toLine > -10 ? toLine : 1e9), want = c.v === 0 || every ? 0 : Math.max(0, Math.min(c.v, gap * 1.6)), v = Math.abs(c.vx);
  if (c.v) c.brk = want < v - 4 || want < 3 ? Math.min(1, c.brk + dt * 6) : Math.max(0, c.brk - dt * 5); c.vx = c.dir * (v + Math.max(-150 * dt, Math.min(60 * dt, want - v))); c.x += c.vx * dt;
  if ((c.x - START) * c.dir > 460) c.x = START - 460 * c.dir;
}
function tick(dt) {
  LGT.push(...held.splice(0)); const ix = (K.KeyD || K.ArrowRight ? 1 : 0) - (K.KeyA || K.ArrowLeft ? 1 : 0), iz = (K.KeyS || K.ArrowDown ? 1 : 0) - (K.KeyW || K.ArrowUp ? 1 : 0); pl.vx = ix * (K.ShiftLeft ? 128 : 78); if (ix) pl.face = ix;
  pl.x = Math.max(place.x0 ?? START - 330, Math.min(place.x1 ?? START + 330, pl.x + pl.vx * dt)); pl.dz = Math.max(0, Math.min(18, pl.dz + iz * 24 * dt));
  for (const v of CIV) { if (!v.vx) continue; v.x += v.vx * dt; if (v.x > Math.max(v.a, v.b)) v.vx = -Math.abs(v.vx); if (v.x < Math.min(v.a, v.b)) v.vx = Math.abs(v.vx); v.face = Math.sign(v.vx) || v.face }
  for (const c of TRAF) carTick(c, dt); if (place.cross) cross.p = (cross.p + dt * 1.6) % 22; if (place.each) place.each(dt);
  STM.on = storm ? 1 : 0; STM.dur = STM.cd = 1e9; tickSky(dt); TOD = hour; place.op ? openCam(dt) : look(pl.x, pl.y - 4, pl.face * 20, dt);
}

// --- drawing. The order is that of drawWorld and draw in the demo (Landscape owns them) ---
const SKY = ['#231f58', '#33286c', '#48307e', '#64388c', '#884494', '#b05292', '#d6688a', '#f08a80', '#ffb07e'], SKYH = ['#0a0820', '#0e0b2a', '#130f34', '#181340', '#1c174a', '#201b52', '#231f58'];
function person(o) { const s = POOL.characters.player, i = Math.abs(o.vx) > 5 ? s.walk[Math.floor(t * Math.abs(o.vx) / 9 + (o.a || 0)) % 8] : s.stand; g.save(); g.translate(Math.round(o.x - camX), Math.round(o.y + o.dz - camY)); g.scale(o.face, 1); g.drawImage(s.image, i * s.w, 0, s.w, s.h, -s.footX, -s.footY, s.w, s.h); g.restore() }
function drawCar(c) { const p = CARP[c.id]; g.save(); g.translate(Math.round(c.x - camX), Math.round(roadTop(c.x) + c.ly - camY)); g.scale(c.dir, 1); g.drawImage(p, -(p.width >> 1), -p.height + 10); if (c.pol) { R(g, -7, -31, 7, 3, '#ff5060'); R(g, 0, -31, 7, 3, '#5080ff') } g.restore() }
function backdrop(W, H) {
  const y0 = GY * T - camY, X = x => Math.round(START + x - camX), C = skyCols(SKY, SKYH); for (let y = 0; y < H; y += 4) { const u = (y + camY) / (GY * T); R(g, 0, y, W, 4, u < 0 ? C.h[Math.max(0, Math.floor((u + .8) / .8 * 7))] || C.h[0] : C.s[Math.min(8, u * 9 | 0)]) }
  drawCelestial(W, H, y0);
  if (place.wall === 'trees') { for (const [d, w, c] of [[.4, 14, '#3c4a5a'], [.7, 22, '#4a3f4c']]) for (let i = -9; i < 10; i++) R(g, Math.round(START + i * 70 / d * .6 - camX * d - START * (1 - d) + (i * 37 % 20)), 0, w, y0, c); R(g, 0, y0, W, H, '#3f5a48'); R(g, 0, y0, W, 2, '#5f8f60') }
  else if (place.wall === 'room') { R(g, 0, 0, W, H, '#0b0a18'); const b = inside; R(g, b.x * T - camX, b.top * T - camY, b.w * T, -b.top * T + GY * T, '#5a5488'); for (let i = 0; i < b.w; i += 2) R(g, (b.x + i) * T - camX, b.top * T - camY, 1, 9 * T, '#4c4678'); R(g, b.x * T - camX, y0, b.w * T, 22, '#6e5a6e'); R(g, b.x * T - camX, y0, b.w * T, 1, '#9a86a0') }
  else {
    const tun = place.wall === 'tunnel', top = tun ? 104 : 168, h = tun ? '#6a6878' : '#4a4670'; if (tun) R(g, 0, 0, W, y0, '#1c1a26'); R(g, X(-420), y0 - top, 840, top, h); for (let y = 8; y < top; y += 8) R(g, X(-420), y0 - y, 840, 1, tun ? '#605e6e' : '#423e66');
    for (const w of WINL) { const x = Math.round(w.x - camX), y = Math.round(w.y - camY); R(g, x - 8, y - 10, 16, 20, '#2a2648'); R(g, x - 6, y - 8, 12, 16, w.c ? '#5ac8e8' : '#e8a860'); R(g, x, y - 8, 1, 16, '#2a2648') }
    R(g, 0, y0, W, 40, '#5c5a78'); R(g, 0, y0, W, 1, '#8a88a8'); for (let x = -((camX % 24) + 24) % 24; x < W; x += 24) R(g, x, y0 + 1, 1, 17, '#504e6a');
    if (!place.road) R(g, 0, y0 + 40, W, H, '#2c2a40'); if (place.road) { const r = roadTop(START) - camY; R(g, 0, r, W, 52, '#3a3a4c'); R(g, 0, r, W, 1, '#8a88a8'); R(g, 0, r + 26, W, 1, '#c89a3a'); for (let x = -((camX % 40) + 40) % 40; x < W; x += 40) for (const k of [15, 38]) R(g, x, r + k, 18, 1, '#a8a8b8'); R(g, 0, r + 52, W, H, '#2c2a40') } }
  for (const l of LAMPS) { const x = Math.round(l.x - camX), y = Math.round(l.y - camY); R(g, x - 1, y, 2, 80, '#23233a'); R(g, x - 4, y - 3, 8, 3, '#23233a'); R(g, x - 2, y, 4, 2, '#fff8e0') }
  for (const q of MUSH) { const x = Math.round(q.x - camX), y = y0 + q.dz; for (let i = 0; i < q.n; i++) { R(g, x + i * 5 - 6, y - 4 - i % 2 * 2, 1, 5, '#a8a0b0'); R(g, x + i * 5 - 8, y - 6 - i % 2 * 2, 5, 2, q.c) } }
}
function scene(W, H) {
  if (place.op) return openScene(W, H); // openstage.js
  RDI.length = 0; rdN = rdW = 0; backdrop(W, H); if (!inside) { drawHolos(); drawSignals() }
  if (inside) for (const f of inside.fx) { const x = f.x - camX, y = f.y - camY; if (f.t === 'fire') for (let i = 0; i < 6; i++) { const h = 3 + Math.random() * 9 | 0; R(g, x - 6 + (Math.random() * 11 | 0), y - h, 2, h, ['#f8a030', '#f8d060', '#e05020'][i % 3]) } else R(g, x - 3, y - 4, 6, 4, '#f4f0ff') }
  streetLayer(W, H, () => { for (const o of OBS) drawObsN(o); for (const q of FIREB) { R(g, q.x - camX - 6, q.y - camY, 12, 18, '#3a3444'); R(g, q.x - camX - 5, q.y - camY - 4, 10, 4, '#ff9a30') } for (const o of [...CIV, pl].sort((a, b) => a.dz - b.dz)) person(o) });
  for (const c of [...TRAF].sort((a, b) => a.ly - b.ly)) rdItem(c, () => drawCar(c));
  if (SHIP) drawShip();
  if (!inside && STM.k > .05 && place.wall !== 'tunnel') drawRain(W, H);
  g.globalCompositeOperation = 'multiply'; R(g, 0, 0, W, H, inside ? '#c4c0dc' : forAmb(ambNow())); g.globalCompositeOperation = 'source-over';
  const G = g; g = litOpen(litg, W, H); lightScene(); groundScene();
  if (!inside) {
    if (place.wall !== 'tunnel') skyLights(W, H); if (onRd()) { signalHeads(); polWash() } for (const w of WINL) glow(w.x - camX, w.y - camY, 18, w.c || '#ff9a3a', .42 * LF);
    neonLights(); districtLights(); cutOut(OLS, 0, 0, W, H, .62); lampLights(); fireLights(); hwLights(); wildLights(); if (onRd()) roadCut(); roadLight(W, H); frontCut(); if (SHIP) gunLights(SHIP);
  } else {
    const b = inside; if (b === APT) aptLights(); if (b.party) partyLights(b); for (let k = 0; k < b.fl.length; k++) { const y = (b.top + b.sr[k + 1] + 1) * T - camY, x = b.x * T + b.w * T / 2 - camX; glow(x, y + 10, b.w * T * .45, '#9a8cff', .34 * Math.min(1, 14 / b.w)); glowE(x, y, b.w * T * .5, 12, '#38e8ff', .5); R(g, x - 8, y, 16, 2, '#e8faff') }
    cutOut(OLS, 0, 0, W, H, .4); for (const f of b.fx) if (f.t === 'lamp') { rayGlow(f.x, f.y, 52, '#a48cff', .62); glow(f.x - camX, f.y - camY, 6, '#f0f4ff', .9) } else { rayGlow(f.x, f.y - 8, 60, '#ff8030', .62 + .1 * Math.sin(t * 9)); glow(f.x - camX, f.y - camY - 6, 12, '#ffe0a0', .7) }
  }
  flashLights(); g.globalAlpha = 1; g = G;
}
// for the light traced on the graphics card (trace.js): what the walls are, how high the ground is, where the sun stands
const lxKind = () => { if (place.op) return place.op.room ? (LX.amb = '#b8b0d0', 'os') : null; LX.amb = inside ? '#c4c0dc' : forAmb(ambNow()); return inside ? 'room' : 'street' };
const lxSun = () => null, lxSide = () => -1e6;
const lxGround = x => LX.kind !== 'street' ? camY + 4000 : GY * T - roadLv(x) * T;
function lxWall(k, W, H) { k.fillStyle = 'rgb(0,255,0)'; if (LX.kind !== 'street') { k.fillRect(0, 0, W, H); if (LX.kind === 'os') { k.fillStyle = 'rgb(1,40,255)'; k.fillRect(0, OPF + 18 - camY, W, 200) } } else if (place.wall !== 'none') k.fillRect(0, 0, W, GY * T - camY) }
const OSC = { get on() { return place.op && place.op.land ? 1 : 0 }, get o() { return place.op.land } };
const lxFog = () => LX.kind !== 'street' ? .7 : .95 * (1 - DAYK * .55) + STM.k * .8;
const buf = document.createElement('canvas'), bufg = buf.getContext('2d'), WB = buf; WB.k = bufg;
function paintWorld() {
  const G = g, W = VWz, H = VHz, w0 = WN, lw = Math.min(1152, cv.width); if (LIT.width !== lw) { LIT.width = lw; LIT.height = Math.round(lw * VH / VW) }
  WN = 2; if (buf.width !== W * 2 || buf.height !== H * 2) { buf.width = W * 2; buf.height = H * 2 } g = bufg; g.setTransform(2, 0, 0, 2, 0, 0); g.globalAlpha = 1; g.globalCompositeOperation = 'source-over'; g.imageSmoothingEnabled = false; scene(W, H); g = G; WN = w0;
  g.save(); g.setTransform(1, 0, 0, 1, 0, 0); g.imageSmoothingEnabled = cv.width / (W * 2) < 1.7; g.drawImage(buf, 0, 0, cv.width, cv.height); if (!noLight) { g.imageSmoothingEnabled = true; g.globalCompositeOperation = 'lighter'; g.drawImage(LIT, 0, 0, cv.width, cv.height) } g.restore();
  held.push(...LGT.splice(0)); // the flashes are part of the light canvas, the base must not draw them again
}
let noLight = false;
function paintHud() { const G = g; g = cv.getContext('2d'); g.save(); g.setTransform(1, 0, 0, 1, 0, 0); drawCut(cv.width, cv.height); g.restore(); g = G } // the blackout of User Interface lies over everything

// one player only here: stand-ins for the two-player code of Movement (coop.js, coopdraw.js)
const CO = { on: 0, w: 384 };
