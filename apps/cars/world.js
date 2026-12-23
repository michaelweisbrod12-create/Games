// The test road of the Cars mini game, and simple stand-ins for the parts of the town that the car code asks about.
// Only used here. Nothing in this file goes into the demo.
const SET = { dev: true }, XC = [], RSC = [], RDS = [{ x0: 0, x1: 6000, sec: 1 }], RTR = [[]], CDS = {}, HX0 = 0, HX1 = 0, HWS2 = 22, OW = 0, DZM = 18, RDM = 56;
const XIN = .27, SIMC = {}, num = n => ('' + n).replace(/\B(?=(\d{3})+$)/g, "'");
const inside = null, inPal = false, curSec = 1, covA = 1, PH = 0, MAXHP = 150, MYL = 0, LKCOP = 9;
let DRW = 0;
const rdI = () => 0, rdOf = () => RDS[0], roadSec = () => 0, hasRoad = () => true, allCars = () => [CAR, ...RTR[0].filter(c => !c.away)];
const none = () => {}, no = () => false, sideRoom = no;
const xHere = none, xPlan = () => ({ gap: 1e9, v: 1e9 }), redAhead = () => 1e9, lpBusy = no, lpGate = no, lpEnter = no, bayTick = no, xTurn = no, garIn = no, trnHit = none, hwKeep = none, pedTick = none, cdsWall = no, drawXAhead = none;
const seesPed = no, folkAhead = () => 1e9, plRoad = () => !pl.car, siren = no, WALKERS = () => [], RDFOLK = () => [], rdItem = (c, f) => f(), driveArm = none, vanDoorsAt = none, parkCar = none, exLane = none, stAt = none;
const hillX = () => true, hrGnd = gAt, yawPerp = y => Math.abs(Math.sin(y * Math.PI / 180)), boxHit = (ax, ay, ap, bx, by, bp, m = 0) => Math.abs(ax - bx) < 54 - 15 * (ap + bp) + m && Math.abs(ay - by) < 6.4 + 4.2 * (ap + bp) + m * .3;
const setTop = () => Math.ceil(CSP.top / 5) * 5, ejV = () => ejKmh(MYC()) / KPH, startExit = () => exitCar();
const npcTick = (c, dt) => { if (c.ut) utTick(c, dt); else { driveNpc(c, dt); moveCar(c, dt) } };
function ejectPl(v) { CAR.vx *= .35; CAR.glass = 1; msg = `Thrown out at ${Math.round(Math.abs(v) * KPH)} km/h`; msgT = 3 }

// people come from the shared data: the player on foot and the heads behind the windows
const pl = { x: 0, y: 0, vx: 0, vy: 0, dz: DZM, car: true, ground: true, face: 1 };
const mkLook = i => 1 + (i || 0) % 8, HEAD = {};
const headPart = i => HEAD[i] ||= (() => { const s = POOL.characters.heads, c = document.createElement('canvas'); c.width = s.w; c.height = s.h; c.getContext('2d').drawImage(s.image, -i * s.w, 0); return c })();
function drawPl() {
  const s = POOL.characters.player, i = Math.abs(pl.vx) > 5 ? s.walk[Math.floor(t * 10) % s.walk.length] : s.stand;
  g.save(); g.translate(Math.round(pl.x - camX), Math.round(pl.y + pl.dz - camY)); g.scale(pl.face, 1); g.drawImage(s.image, i * s.w, 0, s.w, s.h, -s.footX, -s.footY, s.w, s.h); g.restore();
}

// --- what the page can set up ---
const START = 3000 * T; x0m = START;
const ROADS = { Flat: () => 0, Hills: x => 45 - 45 * Math.cos((x - START) / 260), 'Long climb': x => Math.min(900, Math.max(0, x - START - 200) * .22), 'Jump ramp': x => { const d = ((x - START) % 1600 + 1600) % 1600; return d > 700 && d < 900 ? (d - 700) * .3 : 0 } };
const npc = (i, o) => mkCar({ sd: i, st: CSTY[i % CSTY.length], cruise: 95 + i * 9 % 50, stop: 0, ...o });
const TRAFFIC = {
  'Empty road': () => [],
  Traffic: () => [0, 1, 2, 3, 4, 5, 6, 7].map(i => { const k = i % 4, d = laneDir(k); return npc(i, { lane: k, ly: laneY(k), dir: d, turn: d, x: START + (i - 3.5) * 260 + 90, vx: d * 90 }) }),
  'Parked car ahead': () => [npc(3, { lane: 2, ly: laneY(2), x: START + 1600, pk: 1, px: START + 1600 })],
};
let road = 'Flat', traffic = 'Empty road';
function reset() {
  ground = ROADS[road]; RTR[0] = TRAFFIC[traffic](); SKD.length = P.length = 0; applyCar(true);
  Object.assign(CAR, { x: START, ly: laneY(2), dir: 1, turn: 1, vx: 0, vl: 0, ut: null, yw: null, perp: 0, brn: 0, lk: 0, rv: 0, spin: 0, w: null, exq: 0, stop: 0, slow: 0 });
  CAR.hp = CAR.max; pl.car = true; msgT = 0; zoom = zoomTo = 1; seatDriver(); camY = 1e9; look(CAR.x, roadTop(CAR.x), 0, 0);
}
function useCar(id, up = {}) { CARS = [newCar(id)]; Object.assign(CARS[0].up, up); CARS[0].hp = carHpMax(CARS[0]); CARS[0].gas = tankL(CARS[0]); CUR = 0; CSET = 999; reset(); CSET = setTop() }
cv.addEventListener('wheel', e => { if (!pl.car) return; e.preventDefault(); setCarSpeed(CSET + (e.deltaY > 0 ? -5 : 5)) }, { passive: false });

function tick(dt) {
  if (dt <= 0) return;
  const D = K.KeyD || K.ArrowRight, A = K.KeyA || K.ArrowLeft, W = K.KeyW || K.ArrowUp, S = K.KeyS || K.ArrowDown, E = pressed('KeyE'), ix = (D ? 1 : 0) - (A ? 1 : 0);
  if (pl.car) driveCar(dt, ix, E, W, S, K.Space);
  else if (E && nearCar()) enterCar();
  else { pl.vx = ix * (K.ShiftLeft ? 120 : 62); if (ix) pl.face = ix; pl.x += pl.vx * dt; pl.dz = clamp(pl.dz + ((S ? 1 : 0) - (W ? 1 : 0)) * 40 * dt, 2, DZM + 44); pl.y = gAt(pl.x) }
  carsTick(dt);
  // cars that fall far behind come back at the other end
  for (const c of RTR[0]) if (!c.pk && !c.dead && Math.abs(c.x - CAR.x) > 1500) { const x = CAR.x + Math.sign(CAR.x - c.x) * 1400; if (!allCars().some(o => o !== c && Math.abs(o.x - x) < 90)) { c.x = x; c.w = null; c.vx = c.dir * c.cruise } }
  zoomTo = pl.car ? 1 + .42 * clamp((carV() * KPH - 85) / 150, 0, 1) : 1;
  const x = pl.car ? CAR.x : pl.x; look(x, roadTop(x), pl.car ? clamp(CAR.vx * .34, -150, 150) : 0, dt);
}
function paintWorld() { paintGround(true); drawCars() }
function paintHud(W, H) { drawCarHUD(W, H); if (!pl.car && nearCar()) txt('E  get in', W / 2, H - 30, '#ffffff', 'center') }

// --- what Cars shares with the other apps (apps/pool/cars.json), always from the standard car without extra parts ---
const picture = st => { const c = document.createElement('canvas'), k = c.getContext('2d'); c.width = 60; c.height = 48; k.drawImage(car3d(st, 0, false, 0), -(C3X - 30), -(C3Y - 40)); return c.toDataURL() };
const SHARE = () => ({ cars: CARL0.map(id => { const c = newCar(id), S = simCar(c); return { id, name: CARM[id].n, price: CARM[id].price, kg: S.kg, topKmh: Math.round(S.top), to80: +S.t80.toFixed(1), hp: carHpMax(c), thrownOutKmh: ejKmh(c), length: CARL * 2, picture: picture(CARM[id].st) } }) });
