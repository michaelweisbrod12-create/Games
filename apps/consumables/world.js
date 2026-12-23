// The street of the Consumables mini game: the player with one thing in hand, a car and a plane to fill up or repair, a stove, and stand-ins for what the code asks about.
// Only used here. Nothing in this file goes into the demo.
const SET = { dev: false }, inside = null, inPal = false, WTOP = 5, GAME = null, OBS = [], CVR = [], CIV = [], WATERS = [], JAM = null;
const none = () => {}, no = () => false, holdsKnife = no, onWalk = no, ejPose = none, wrest = none;
const START = 2000 * T, APX = 2000 - 17.5, APFY = GY; x0m = START;

// --- what there is ---
const DRINKS = ['hotchoc', 'nrg', 'cafe'], MEDICINE = ['tonic', 'gtonic', 'bandage']; // everything else that heals is food
const kindOf = id => { const w = WEAP[id]; return w.isAmmo ? 'Ammo' : w.gcan || w.repair ? 'Fuel and repair' : DRINKS.includes(id) ? 'Drinks' : MEDICINE.includes(id) ? 'Medicine' : 'Food' };
const KINDS = ['Food', 'Drinks', 'Medicine', 'Fuel and repair', 'Ammo'], goods = () => Object.keys(WEAP).filter(id => WEAP[id].tonic || WEAP[id].isAmmo);
const gunFor = id => Object.keys(WEAP).find(k => WEAP[k].ammo === id);
// every shop that sells it: [shop, pieces, gold]
const shops = id => [...Object.values(DEPT).flatMap(d => (d.items || []).filter(q => q[0] === id).map(q => [d.n, q[1], q[2]])), ...SNACK.filter(q => q[0] === id).map(q => ['Gas station', q[1], q[2]])];
const best = id => shops(id).reduce((a, q) => !a || q[2] / q[1] < a[2] / a[1] ? q : a, null);
function icon(id) {
  const gr = WEAP[id].grid, c = document.createElement('canvas'), G0 = g; c.width = Math.max(...gr.map(r => r.length)) - 6; c.height = gr.length;
  g = c.getContext('2d'); drawIcon(id, 0, 0, 1); g = G0; return c.toDataURL();
}

// --- the car and the plane ---
const PW = 0, CAR = { x: START + 90, ly: 8, gar: 0, dead: 0, glass: 0 }, plane = { x: START - 110, y: GY * T, dead: 0, sink: 0 }, CARS = [1], PFU = {};
let PTYPE = 'moi', ride = { id: 'grillon', gas: 0 }, near = 'car', stove = 0, empty = 0, using = '', cd = 0;
const MYC = () => ride, tankOf = k => k === 'car' ? [ride.gas, CKG[ride.id][1]] : [PFU[PTYPE], PKG[PTYPE][1]];
const pic = (app, id) => { const q = POOL[app][app].find(o => o.id === id); if (!q.img) { q.img = new Image(); q.img.src = '../pool/' + q.picture } return q.img };
function setCar(id) { ride = { id, gas: 0 }; CAR.max = POOL.cars.cars.find(o => o.id === id).hp; CAR.hp = Math.round(CAR.max * .4) }
function setPlane(id) { PTYPE = id; PFU[id] = 0; plane.max = POOL.planes.planes.find(o => o.id === id).hp; plane.hp = Math.round(plane.max * .4) }
const standAt = k => { near = k; pl.x = (k === 'car' ? CAR : plane).x + (k === 'car' ? -28 : 30); pl.face = k === 'car' ? 1 : -1 };

// --- buttons of the page ---
const hurt = n => { pl.hp = Math.max(5, pl.hp - n); pl.hurt = .3; TX.push({ x: pl.x, y: pl.y - 44, s: '-' + n, l: .8, c: '#ff7060' }) };
const emptyOut = () => { setCar(ride.id); setPlane(PTYPE) };
function hold(id) {
  using = id; stove = 0; sel = 0; empty = 0; pl.reloading = 0; cd = 0; HB.fill(null); CS.fill(null); CREEL.length = 0; Object.assign(pl, { vx: 0, vy: 0, y: GY * T, ground: true, x: START, face: 1 });
  const w = WEAP[id];
  if (w.isAmmo) { const k = gunFor(id); HB[0] = { id: k, n: 1, mag: WEAP[k].mag }; HB[1] = { id, n: MAXS(id) } }
  else { HB[0] = { id, n: MAXS(id) }; if (w.gcan || w.repair) { emptyOut(); standAt(near) } else { pl.hp = 40; if (w.cure) pl.limp = 30 } }
}
// puts just enough into the chest, then cooks with the game's own code
function makeDish(r) {
  hold(r.o); HB.fill(null); for (const [id, n] of r.need) if (id === 'F') for (let i = 0; i < n; i++) CREEL.push({ kg: 1 + i }); else addTo(CS, { id, n });
  stove = 1; cook(r);
}

function useAmmo(dt, fire) {
  const cur = HB[0], W = WEAP[cur.id]; cd -= dt;
  if (pl.reloading > 0 && (pl.reloading -= dt) <= 0) { pl.reloading = 0; finishReload() }
  if (pressed('KeyR')) startReload();
  if (!fire || cd > 0 || pl.reloading > 0) return;
  if (magOf(cur) <= 0) { cd = .25; startReload(); return }
  cd = W.cd; cur.mag = magOf(cur) - 1; pl.kick = 1; const m = pl.mzp || { x: pl.x + pl.face * 18, y: pl.y - 20 }; LGT.push({ x: m.x, y: m.y, r: 18, c: W.col, l: .07, m: .07 }); puff(m.x, m.y, 2, '#c8c0b8', 20);
}
function tick(dt) {
  if (dt <= 0) return; walkTick(dt); pl.hurt = Math.max(0, pl.hurt - dt); pl.limp = Math.max(0, pl.limp - dt); pl.x = clamp(pl.x, START - 180, START + 200);
  look(pl.x, pl.y, pl.face * 10, dt); zoomTo = .62;
  pl.ang = Math.atan2(my * zoom + camY - (pl.y - 20), mx * zoom + camX - pl.x); pl.face = Math.cos(pl.ang) >= 0 ? 1 : -1;
  if (WEAP[using].isAmmo) useAmmo(dt, mdown); else useStep(mdown); prevFire = mdown;
  const out = WEAP[using].isAmmo ? !HB[1] && magOf(HB[0]) <= 0 : !HB[0]; // all gone: a full slot again after a moment
  if (out && (empty += dt) > 1.5) { empty = 0; if (WEAP[using].isAmmo) HB[1] = { id: using, n: MAXS(using) }; else HB[0] = { id: using, n: MAXS(using) } }
  const cur = HB[0]; pl.grid = cur ? WEAP[cur.id].grid : HAND;
}

function paintWorld() {
  paintGround(true); const at = (img, x, y) => { if (img.complete) g.drawImage(img, Math.round(x - camX - img.width / 2), Math.round(y - camY - img.height)) };
  if (stove) { const x = Math.round(START + 38 - camX), y = Math.round(GY * T - camY); R(g, x - 13, y - 20, 26, 20, '#3a3f66'); R(g, x - 13, y - 21, 26, 2, '#8d9ad8'); R(g, x - 9, y - 14, 18, 10, '#15122b'); R(g, x - 7, y - 8, 14, 3, '#ff9640'); R(g, x - 6, y - 26, 12, 5, '#c02a2a'); R(g, x - 8, y - 25, 16, 1, '#ece4d4') }
  at(pic('planes', PTYPE), plane.x, plane.y + 10);
  drawRig(pl, MYL, { gun: gunSpec(pl.grid) });
  at(pic('cars', ride.id), CAR.x, roadTop(CAR.x) + CAR.ly + 4);
}
function bar(x, y, w, k, colour) { R(g, x, y, w, 7, '#15122b'); R(g, x + 1, y + 1, (w - 2) * clamp(k, 0, 1), 5, colour) }
function paintHud(W, H) {
  const w = WEAP[using], a = HB[0]; txt('Health ' + Math.round(pl.hp) + '/' + MAXHP, 12, 12, '#ffffff'); bar(12, 25, 150, pl.hp / MAXHP, '#5ae080'); if (pl.limp > 0) txt('Limping', 172, 12, '#ff7060');
  if (w.gcan || w.repair) for (const [i, k] of ['car', 'air'].entries()) {
    const x = W - 172, y = 12 + i * 32, o = k === 'car' ? CAR : plane, [l, c] = tankOf(k), n = k === 'car' ? 'Car ' : 'Plane '; txt(w.gcan ? `${n}${Math.round(l)}/${c} L` : `${n}${o.hp}/${o.max}`, x, y, '#ffffff'); bar(x, y + 13, 160, w.gcan ? l / c : o.hp / o.max, w.gcan ? '#ffb03a' : '#38e8ff') }
  txt(w.name, 12, 42, '#8ff0ff'); txt(w.isAmmo ? pl.reloading > 0 ? 'Reloading' : `${magOf(a)} loaded, ${reserveOf(using)} in the bag` : a ? `${a.n} left` : 'All gone', 12, 56, '#ffffff');
}

// --- what Consumables shares with the other apps (apps/pool/consumables.json) ---
const SHARE = () => ({ items: goods().map(id => ({ id, name: WEAP[id].name, kind: kindOf(id), heals: WEAP[id].heal || 0, slot: MAXS(id), picture: icon(id) })) });
