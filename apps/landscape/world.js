// The camera of the Landscape mini game, the layer picker, the loop, and empty stand-ins for people, cars, planes and fights.
// Only used here. Nothing in this file goes into the demo.
const cv = document.getElementById('c'), WFX = document.getElementById('wfx'), wq = WFX.getContext('2d');
let g = cv.getContext('2d'), WN = 1, zoom = 1, VWz = 384, VHz = 216, camX = 0, camY = 0, t = 0, curSec = 0, inside = null, inPal = false, LOAD = null, onlyLayer = null, frames = 0;
const localStorage = { getItem: () => null, setItem() {} }, none = () => {}, no = () => false, nil = () => null;
// everything that lives or drives is left out: the scenes stand empty
const pl = { x: -1e4, y: 480, vx: 0, vy: 0, dz: 9, face: 1, ground: true }, plane = { dead: 1 }, CAR = { x: -1e9, ly: 0, gar: 1 }, APT = {}, TRK = null, EVT = null, DEB = [], P = [], SHL = [], STN = [], COIN = [], CIV = [], COPS = [], CG = [], AIRC = [], BUL = [], FB = [], EB = [], RIB = [], FL = [], HUS = [], GAME = [], GMK = {}, TRAF = [], OWNED = {}, ship = { x: -1e6, y: 0 };
const drawPl = none, plFront = no, drawCop = none, drawCiv = none, drawCars = none, drawTraffic = none, drawAirship = none, airshipLights = none, drawPlaneW = none, drawParked = none, planeHere = nil, drawTrails = none, drawAA = none, drawAirc = none, airLights = none, drawSwans = none, drawLakeLife = none, drawJellies = none, wildFolk = none;
const drawPick = none, pickLights = none, jetpackLights = none, slashLights = none, laserLights = none, flashLights = none, drawRib = none, drawTracer = none, drawFlash = none, drawSpark = none, drawGnd = none, drawFishLine = none, drawUpHints = none, drawZone = none, zoneLights = none, drawRain = none;
const drawShowCars = none, drawVanDyn = none, vanLights = none, drawFolk = none, partyLights = none, ctrArt = none, drawAptDyn = none, aptLights = none, drawAptDoor = none, drawXBack = none, polWash = none, roadLight = none, roadCut = none, lightScene = none, allCars = () => [], roadSec = () => RSC[curSec], siren = no, headOf = nil, mkLook = () => ({}), mkCiv = () => ({}), dzOf = o => o.dz || 0;
// number of the road of a scene, 0 = none; the demo keeps this list together with its traffic
const RSC = new Proxy({}, { get: (_, s) => Math.max(0, RDS.findIndex(q => q.sec === +s)) });
// the street layer: here only what stands on the pavement (short copy of the demo's drawStreet)
function drawStreet() {
  const L = []; for (const o of OBS) if (o.x1 > camX - 60 && o.x0 < camX + VWz + 60) L.push([o.dz, () => { g.globalAlpha = .36; R(g, Math.round(o.x0 - camX) - 1, GY * T + o.dz - camY - 4, o.x1 - o.x0 + 4, 5, '#000'); g.globalAlpha = 1; drawObsD(o) }]);
  if (curSec === 0) for (const q of STAIRS) if (stSeen(q)) L.push([STD - .5, () => stRail(q, STD - 1)]);
  L.sort((a, b) => a[0] - b[0]); for (const q of L) q[1]();
}

// --- the camera: scene s, share u of its length, height v (0 = usual, 1 = up to the sky, -1 = down) ---
// the Seattle names of the scenes, until those of the Continuity app are in the full game and come back in borrowed.js
function seattleNames() { ['Seattle · Downtown', 'Elliott Bay', 'Alki · Fishing village', 'Georgetown', 'Airport Way', 'Corson Alley', 'Casino Square', 'Jackson Street', 'King Street Station', 'Queen Anne Villas', 'Fifth Avenue', 'Rainier Avenue', 'Waterfront Parking', 'Sea-Tac Airport', 'Pike Street', 'Yesler Way', 'Alaskan Way', 'Shelton', 'Hoodsport', 'Sequim', 'Port Angeles', 'Port Angeles · Old town', 'Highway 101', 'Hurricane Ridge Road', 'Redwood forest', 'Mount Olympus · Lab'].forEach((n, i) => { if (SEC[i]) SEC[i].n = n }) }
let hour = 18.5, share = .5, rise = 0, wide = 1, murk = 1;
// the places of the opening scene (opening.js) are no scenes of the map: here = the one that is shown
let here = null;
function aim() {
  if (here) { zoom = wide; VWz = Math.ceil(VW * zoom); VHz = Math.ceil(VH * zoom); camX = Math.round(share * (here.w - VWz)); camY = Math.round(here.paint ? clamp(OPF + 46 - VHz - rise * 130, 0, Math.max(0, OPH - VHz)) : clamp(300 - VHz * .82 - rise * 110, -110, 170)); return }
  const S = SEC[curSec]; zoom = wide; VWz = Math.ceil(VW * zoom); VHz = Math.ceil(VH * zoom);
  camX = Math.round(S.x0 * T + share * ((S.x1 - S.x0) * T - VWz)); const x = camX + VWz / 2;
  camY = curSec > 21 || hasRoad(curSec) ? Math.round(roadTop(x) + RH + 30 - VHz) : Math.round(clamp(gAt(x) - 20 - VHz * .55 + (curSec === 1 ? -20 : 16), -SKYUP, MH * T - VHz));
  camY = Math.round(clamp(camY - rise * (curSec === LABS ? 560 : 420), curSec === LABS ? -960 : -SKYUP, MH * T - VHz));
}
function setHour(h) { hour = TOD = h; DAYK = dayKOf(TOD); DUSK = duskOf(TOD); LF = 1 - DAYK * .5; const A = parseInt(ambNow().slice(1), 16), l = (.3 * (A >> 16) + .59 * (A >> 8 & 255) + .11 * (A & 255)) / 255; murk = clamp((l - .2) / .5, .3, 1); WFX.style.filter = `brightness(${murk})`; WFX.style.opacity = .55 + .45 * murk }
function useOpening(o) { here = opPlace(o); share = o.at; rise = 0; onlyLayer = null; aim() }
function useScene(i) { here = null; curSec = i; share = .5; rise = 0; onlyLayer = null; covA = 1; aim() }

// --- the layers of the background, back to front. Each gives the pictures it is made of ---
function layersOf(s) {
  if (s === LABS) mkLab(); if (s === 24) mkWild(); else if (s > 16) mkAlps(); const L = [['Sky', 'sky']], add = (n, ...pics) => L.push([n, pics]);
  if (s === 24) { add('Far trees', WLA.L1); add('Middle trees', WLA.L2); add('Near trees', WLA.L3) }
  else if (s === LABS) { add('Far mountains', ALP.A); add('Near mountains', ALP.B); add('Tree tops', ALP.D); add('The lab', LABA) }
  else if (s > 16) { add('Far mountains', ALP.A); add('Near mountains', ALP.B); if (s < 23) add('Foothills', ALP.C); if (s === 20 || s === 21) add('Harbor hills', ALP.S); if (s === 22) add('Rock wall', ALP.D) }
  else {
    add('Mountain skyline', PANO); add('Far shore', SHORE[s > 2 ? 0 : s]);
    if (s === 1) add('Houses and trees at both ends', LAKEW); else if (s === 2) { add('Far forest', FOR1); add('Near forest', FOR2) }
    else { add('Far city', CITY2); add('Middle city', CITY); if (s !== 13) { add('Near city', CITY3); add('Nearest city', CITY4) } }
  }
  if (s < 22) add('Buildings and street', wc, wc2, wc3, wc4, wc5);
  return L;
}
// one layer alone: draws the whole scene, but lets only that layer's pictures through
function alone(pics, draw) {
  const D = g.drawImage, F = g.fillRect, sky = pics === 'sky', stop = {}; let sofar = true;
  g.drawImage = function (im, ...a) { if (sky ? [PANO, ALP && ALP.A, WLA && WLA.L1].includes(im) : false) throw stop; if (sky || pics.includes(im)) D.call(this, im, ...a) };
  if (!sky) g.fillRect = none;
  try { draw() } catch (e) { if (e !== stop) throw e } finally { delete g.drawImage; delete g.fillRect }
}

const buf = document.createElement('canvas'), bufg = buf.getContext('2d');
function paint() {
  const w = Math.min(1920, Math.round(cv.clientWidth * devicePixelRatio)) || VW; if (cv.width !== w) { cv.width = w; cv.height = Math.round(w * VH / VW) }
  const lw = Math.min(1152, cv.width); if (LIT.width !== lw) { LIT.width = lw; LIT.height = Math.round(lw * VH / VW) }
  const G = g; WN = zoom > 1.01 ? 2 : 1; if (buf.width !== VWz * WN || buf.height !== VHz * WN) { buf.width = VWz * WN; buf.height = VHz * WN }
  g = bufg; g.setTransform(WN, 0, 0, WN, 0, 0); g.globalAlpha = 1; g.globalCompositeOperation = 'source-over'; g.imageSmoothingEnabled = false; R(g, 0, 0, VWz, VHz, '#0b0918');
  try { here ? opDraw(here, VWz, VHz, onlyLayer ?? -1) : onlyLayer ? alone(onlyLayer, () => drawWorld(VWz, VHz)) : drawWorld(VWz, VHz) } finally { g = G }
  g.setTransform(1, 0, 0, 1, 0, 0); g.imageSmoothingEnabled = cv.width / buf.width < 1.7; g.drawImage(buf, 0, 0, cv.width, cv.height);
  if (onlyLayer === null) { g.imageSmoothingEnabled = true; g.globalCompositeOperation = 'lighter'; g.drawImage(LIT, 0, 0, cv.width, cv.height); g.globalCompositeOperation = 'source-over' }
  onlyLayer !== null || here ? wq.clearRect(0, 0, WFX.width, WFX.height) : drawWaterFX();
}
function run() { let last = 0; requestAnimationFrame(function f(now) { t += Math.min(.05, (now - last) / 1000); last = now; aim(); paint(); frames++; requestAnimationFrame(f) }) }
// a small picture of a scene, for the list and for the other apps
function snap(i, w, h, u = .5) {
  const keep = [curSec, share, rise, wide, onlyLayer, here]; if (typeof i === 'number') { here = null; curSec = i } else here = opPlace(i); share = u; rise = 0; wide = 1; onlyLayer = null; aim(); paint(); const c = document.createElement('canvas'); c.width = w; c.height = h; const k = c.getContext('2d'); k.drawImage(cv, 0, 0, w, h); if (!here) { k.filter = WFX.style.filter; k.globalAlpha = +WFX.style.opacity; k.drawImage(WFX, 0, 0, w, h) }
  [curSec, share, rise, wide, onlyLayer, here] = keep; aim(); return c.toDataURL('image/jpeg', .85);
}
// what the other apps may use: a picture of every scene and where its named houses stand (tiles from the start of the scene)
function SHARE() {
  const h = hour, t0 = t, dice = Math.random; t = 0; setHour(20); Math.random = () => .5; // always the same picture
  const scenes = SEC.map((q, i) => ({ id: 'scene-' + i, houses: B.filter(b => b.n && b.k !== 'house' && secOf(b.x * T + 8) === i).map(b => b.x - q.x0 + ' ' + b.n).join('|'), picture: snap(i, 384, 216, i === 2 ? .12 : .5) }));
  // the places of the opening scene: width, height of the floor, and what stands where (gun = foot of the mounted gun, cell, edge)
  const opening = OPN.map(o => { const p = snap(o, 384, 216, o.at), { gun, cell, edge, map } = o.X || {}; return { id: 'opening-' + o.id, name: o.n.slice(10), w: o.w, floor: o.paint ? OPF : 0, gun, cell, edge, map, doors: o.X && o.X.doors.map(d => d[0]), picture: p } });
  t = t0; setHour(h); Math.random = dice; return { scenes, opening };
}

// one player only here: stand-ins for the two-player code of Movement (coop.js, coopdraw.js)
const CO = { on: 0, x: 0, w: 384 }, coBoth = f => f(), coWith = () => false, coAs = () => {}, myLaser = () => {};
// the light traced on the graphics card (Lighting, trace.js) stays off here, this page shows the older light
const LX = { on: 0 }, lxOpen = () => {}, lxAdd = () => {};
