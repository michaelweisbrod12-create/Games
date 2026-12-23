// The opening scene places of the Lighting mini game. Sky, rooms and decks are the real ones (../landscape/opening.js), the airship and rebels are the
// pictures Planes shares, the people those of Characters. Only used here. Nothing in this file goes into the demo.
// The demo sets its lights in osRoom, osSky and osPlace (../movement/joined.js). The numbers here are the same: change both.
const PIC = {}, PANO = mkCv(8, 8), LAND = id => OPN.find(o => o.id === id); // PANO: the Alps are not in the mini game
const setHour2 = h => { hour = h; if (self.showHour) showHour(h) };
let camTo = { x: 0, y: 0 };
const camSnap = () => { VWz = Math.ceil(VW * zoom); VHz = Math.ceil(VH * zoom); const o = place.op.land; camX = Math.round(clamp(camTo.x - VWz / 2, 0, Math.max(0, o.w - VWz))); camY = Math.round(clamp(camTo.y - VHz * .73, 0, Math.max(0, OPH - VHz))) };
const layers = (a, b, W, H) => { opLayers(place.op.land).slice(a, b).forEach(l => l[1](W, H)); g.globalAlpha = 1 };
function falcon(x, y, a) { // a stand-in, the real one belongs to Animation
  g.save(); g.translate(Math.round(x), Math.round(y)); g.rotate(a); const f = Math.sin(t * 1.1) > .55 ? Math.round(Math.sin(t * 14) * 4) : 0;
  R(g, -14, -1, 6, 2, '#5a4a48'); R(g, -9, -2, 17, 4, '#7a6458'); R(g, -4, 1, 10, 2, '#d8c4a8'); R(g, 7, -3, 5, 4, '#4a3c40'); R(g, 11, -1, 3, 1, '#e8b040'); R(g, 9, -2, 1, 1, '#fff');
  for (let i = 0; i < 16; i++) { const l = 6 - (i / 4 | 0); R(g, -3 - i * .7, -2 - i + f * i / 14, l, 1, i > 11 ? '#3a3036' : '#66544e'); if (i < 11) R(g, 3 - i * .5, 1 + i * .5 + f * i / 14, 4, 1, '#574642') } g.restore();
}

// --- the airship and the fighters around it. SHS = how large the ship is drawn ---
const SHS = .5, WARP = { x: 0, y: 0, F: [], cd: 0, fl: 0 }, shipPt = ([u, v]) => ({ x: camX + WARP.x + (u - 800) * SHS, y: camY + WARP.y + (v - 235) * SHS });
function warTick(dt, W, H, ship = 1) {
  if (!WARP.F.length) for (let i = 0; i < 6; i++) WARP.F.push({ p: i * 1.05, v: .55 + i % 3 * .12, r: .8 + i % 3 * .18, cd: i * .2 });
  for (const f of WARP.F) { f.p += f.v * dt; const x = W * .5 + Math.cos(f.p) * W * .55 * f.r, y = H * .44 + Math.sin(f.p * 2 + f.v * 9) * H * .34, dx = x - (f.x ?? x), dy = y - (f.y ?? y); if (dt > 0 && dx) f.a = Math.atan2(dy, dx); f.x = x; f.y = y; f.cd -= dt;
    if (f.cd < 0 && f.a !== undefined && x > -10 && x < W + 10) { f.n = (f.n || 0) + 1; f.cd = f.n % 5 ? .11 : 1.3 + f.p % 1; opShot(camX + x + Math.cos(f.a) * 14, camY + y + Math.sin(f.a) * 14, f.a + (Math.random() - .5) * .05, 'reb') } }
  if (ship && (WARP.cd -= dt) < 0) { WARP.n = (WARP.n || 0) + 1; WARP.cd = WARP.n % 4 ? .13 : .5; const G = POOL.planes.airship.guns, q = shipPt(G[(WARP.n / 4 | 0) % G.length]), up = WARP.F.filter(f => (camY + f.y < q.y) === (q.y < camY + WARP.y)), f = up[(WARP.n / 4 | 0) % (up.length || 1)]; if (f) opShot(q.x, q.y, Math.atan2(camY + f.y - q.y, camX + f.x - q.x), 'emp', WARP.n % 8 < 4) }
  if ((WARP.fl -= dt) < 0) { WARP.fl = .35 + Math.random() * .8; opFlak(camX + Math.random() * W, camY + Math.random() * H * .85, 30 + Math.random() * 30, Math.random() < .6 ? 'emp' : 'reb') }
}
const shipSky = (W, H, off = 0) => { WARP.x = Math.round(W * .52 + Math.sin(t * .23) * 6 - off); WARP.y = Math.round(H * .43 + Math.sin(t * .5) * 3) };
function shipThings() { const a = POOL.planes.airship, r = POOL.planes.rebel, s = .55; g.imageSmoothingEnabled = true; g.drawImage(a.image, WARP.x - 800 * SHS, WARP.y - 235 * SHS, a.w * SHS, a.h * SHS); g.imageSmoothingEnabled = false;
  for (const f of WARP.F) if (f.a !== undefined) { g.save(); g.translate(Math.round(f.x), Math.round(f.y)); g.rotate(f.a); if (Math.cos(f.a) < 0) g.scale(1, -1); g.drawImage(r.image, 0, 0, r.w, r.h, -r.w * s / 2, -r.h * s / 2, r.w * s, r.h * s); g.restore() } }
function shipLight(W, H) {
  const a = POOL.planes.airship; opRim(.6, -.7, '#ffb070', .5, W, H); opLamps(a.lamps.map(q => ({ k: 'blink', ...shipPt(q), r: 13 })));
  for (const [x, y, w, h] of a.windows) { const p = shipPt([x + w / 2, y + h / 2]); glowE(p.x - camX, p.y - camY, w * SHS * .58, h * SHS + 9, OPC.emp[0], .4) }
  for (const q of a.jets) { const p = shipPt(q); for (let i = 0; i < 6; i++) glow(p.x - camX - 3 - i * 5, p.y - camY, 13 - i, i < 2 ? OPC.emp[1] : OPC.emp[0], .4 * (1 - i / 7)) }
}

// --- people ---
const man = (pic, x, face = 1) => CIV.push({ pic, x, y: OPF, dz: 0, vx: 0, face, a: x, b: x });
const folk = () => { for (const o of [...CIV, pl]) if (!o.pic) person(o); else { g.save(); g.translate(Math.round(o.x - camX), Math.round(o.y - camY)); g.scale(o.face, 1); g.drawImage(PIC[o.pic], -20, -40); g.restore() } };

// --- lamps of a room, as Landscape lists them: the middle of each lamp. opLamps wants the corner, except for a lamp ---
const fixOf = o => o.X.fix.map(f => { const c = { ...f, x: f.x - f.w / 2, y: f.y - f.h / 2 }; if (f.k === 'door') return { ...c, d: -1, b: 74, r: 330, c: '#c9a8ff', a: 1.1 }; if (f.k === 'bars') return { ...c, n: 4, sx: -34, sy: 48, r: 230, c: '#a98cff', a: 1.2 }; if (f.k === 'lamp') return { ...f, r: clamp(Math.max(f.w, f.h) * 1.7, 22, 70), a: f.h > 40 ? .45 : .6 }; return Math.min(f.w, f.h) > 2 ? { ...f, k: 'soft' } : { ...c, a: .6 } });
const shipRoom = (id, o) => ({ hour: 19, z: .9, land: LAND(id), room: 1, amb: 'gun', open: 0, ...o });

const OPS = {
  above: { hour: 17.5, z: .78, land: LAND('calm'), at: [230, 270], draw(W, H) { layers(0, 4, W, H); streetLayer(W, H, () => falcon(W * .42 + Math.sin(t * .5) * 14, H * .42 + Math.sin(t * .9) * 7, Math.sin(t * .9 + 1.4) * .12)); layers(5, 6, W, H) },
    light(W, H) { opSun(W * .72 - camX * .02, 176 - camY, .45, W); cutOut(OLS, 0, 0, W, H, .8); opRim(.7, -.7, '#ffe0a8', .7, W, H) } },
  war: { hour: 19, z: 1, land: LAND('battle'), at: [640, 260], start() { WARP.F.length = 0 }, tick(dt) { shipSky(VWz, VHz); warTick(dt, VWz, VHz) }, draw(W, H) { layers(0, 3, W, H); streetLayer(W, H, shipThings); layers(4, 5, W, H) }, light(W, H) { shipLight(W, H); opFire() } },
  dive: { hour: 17.5, z: .85, land: LAND('calm'), at: [1040, 300], start() { this.T = 0; this.land = LAND('calm'); WARP.F.length = 0 },
    tick(dt) { const u = this.T += dt; if (u > 16) return setOp('dive'); if (u > 4.2 && this.land.id === 'calm') { this.land = LAND('battle'); setHour2(19); camTo = { x: 640, y: 260 } }
      this.in = 1 - (1 - clamp((u - 6.2) / 3.4, 0, 1)) ** 3; shipSky(VWz, VHz, (1 - this.in) * VWz * 1.7); if (u > 6.4) warTick(dt, VWz, VHz, u > 8);
      const at = s => u >= s && u - dt < s; if (at(5.5)) opShot(camX + VWz * .98, camY + VHz * .1, Math.atan2(VHz * .32, -VWz * .5), 'reb', 0, 560); if (at(5.86)) opFlak(camX + VWz * .48, camY + VHz * .42, 30) },
    draw(W, H) { const u = this.T, d = Math.max(0, u - 5.86), calm = this.land.id === 'calm'; layers(0, calm ? 4 : 3, W, H);
      streetLayer(W, H, () => { if (u > 6.2) shipThings(); falcon(W * (.3 + Math.min(u, 6) * .03) - d * 20, H * .4 + Math.max(0, u - 2) * (u < 4 ? 4 : 2) + d * d * 90, u < 5.86 ? clamp((u - 1.5) * .25, 0, .35) : d * 6) });
      if (calm) { const x = camX; camX += Math.round(Math.max(0, u - .8) ** 2 * 26); layers(4, 5, W, H); camX = x; layers(5, 6, W, H) } else { this.cloud(W, H); layers(4, 5, W, H) } },
    cloud(W, H) { const x = camX; camX += Math.round(320 + Math.max(0, this.T - 8) ** 2 * 30); layers(3, 4, W, H); camX = x }, // the ship comes out from behind it
    light(W, H) { const u = this.T; if (this.land.id === 'calm') OPS.above.light(W, H); else { if (u > 6.2) shipLight(W, H); else opRim(.6, -.7, '#ffb070', .6, W, H); g.globalCompositeOperation = 'destination-out'; g.imageSmoothingEnabled = false; this.cloud(W, H); g.globalCompositeOperation = 'lighter'; g.imageSmoothingEnabled = true; opFire() }
      opWhite(u < 2.6 ? 0 : u < 4 ? (u - 2.6) / 1.4 : u < 4.6 ? 1 : Math.max(0, 1 - (u - 4.6) / .7), W, H) } },
  gun: shipRoom('guns', { x: 480, a: 170, b: 1000, amb: 'gun', open: 1, start() { man('crew', 420); man('crew', 640, -1) }, tick(dt) {
      if (Math.random() < dt * 2.4) { const L = Math.random() < .5; opShot(camX + (L ? -10 : VWz + 10), 150 + Math.random() * 90, L ? .15 : Math.PI - .15, 'reb') } if (Math.random() < dt * 1.3) opFlak(camX + Math.random() * VWz, 150 + Math.random() * 90, 24 + Math.random() * 22, Math.random() < .5 ? 'emp' : 'reb');
      this.cd = (this.cd ?? 1) - dt; if (this.cd < 0 || pressed('Fire')) { this.n = (this.n || 0) + 1; this.cd = this.n % 4 ? .14 : 1.5; opShot(pl.x + pl.face * 17, pl.y - 21, pl.face > 0 ? -.35 : Math.PI + .35, 'emp', 0, 500) } } }),
  cabin: shipRoom('cabin', { x: 470, cam: 590, a: 34, b: 484, amb: 'hall', start() { man('captain', 742, -1); man('high', 694) } }),
  cell: shipRoom('hold', { x: 840, a: 780, b: 900, amb: 'cell', start() { man('friend', 818) } }),
  deck: shipRoom('top', { x: 1150, cam: 1040, a: 340, b: 1176, amb: 'deck', open: 1, start() { for (const x of [1022, 1044, 1066, 1100]) man('high', x); man('captain', 1126) } }),
};
// The same order as in the demo's osRoom
const roomDraw = (W, H) => { layers(0, 9, W, H); streetLayer(W, H, folk); g.globalCompositeOperation = 'multiply'; R(g, 0, 0, W, H, lerpC(OPC.amb[place.op.amb], '#ffffff', place.op.open ? .55 : .3)); g.globalCompositeOperation = 'source-over' };
function roomLight(W, H) {
  const o = place.op; opLamps(o.fix.filter(f => f.k !== 'soft'), .8); for (const f of o.fix) if (f.k === 'soft' && vis2(f.x, f.y, 60)) glowE(f.x - camX, f.y - camY, f.w / 2 + 10, f.h / 2 + 9, OPC.emp[0], .32);
  if (o === OPS.deck) opLamps([{ k: 'spot', x: 962, y: OPF - 72, to: { x: Math.min(pl.x, 1176), y: OPF - 8 }, o: .12, r: 300, a: .7, c: '#b48cff' }]); if (o.open) opRim(.8, -.5, '#ffb888', .5, W, H); opFire();
}
function setOp(id) {
  const o = place.op = OPS[id]; CIV.length = OBS.length = OPSH.length = 0; if (o.room) { opPlace(o.land); o.fix = fixOf(o.land); Object.assign(pl, { x: o.x, y: OPF, vx: 0, face: 1, dz: 0 }); place.x0 = o.a; place.x1 = o.b } else pl.x = -1e6;
  if (o.start) o.start(); setHour2(o.hour); zoom = zoomTo = o.z; camTo = o.room ? { x: o.cam ?? o.x, y: OPF } : { x: o.at[0], y: o.at[1] }; camSnap();
}
function openCam(dt) { const o = place.op; pl.dz = 0; if (o.room) { if (Math.abs(pl.vx) > 5) o.moved = 1; if (o.moved) camTo.x += (pl.x + pl.face * 18 - camTo.x) * Math.min(1, dt * 3) } zoom += (zoomTo - zoom) * Math.min(1, dt * 1.6); camSnap() }
// The whole way from the captain's door to the deck, with both blackouts. The place changes while it is black.
const SEQ = { list: [['cabin', 3.4], ['cell', 4.2], ['deck', 5]], i: 0, T: 0, go(i) { this.i = i; this.T = 0; setOp(this.list[i][0]) }, tick(dt) { cutTick(dt); if (!CUT && (this.T += dt) > this.list[this.i][1]) { if (this.i < 2) cutTo(() => this.go(this.i + 1), { hit: true }); else this.go(0) } } };
const lightPlace = (note, id, o = {}) => ({ note, sec: 3, hour: OPS[id].hour, wall: 'open', build() { setOp(id) }, each(dt) { opTick(dt); if (place.op.tick) place.op.tick(dt); cutTick(dt) }, ...o });
Object.assign(PLACES, {
  'Opening 1: above the clouds': lightPlace('Warm sun, calm', 'above'),
  'Opening 2: through the cloud': lightPlace('White-out, then the battle', 'dive'),
  'Opening 3: airship under attack': lightPlace('Purple fire against orange fire', 'war'),
  'Opening 4: gun deck': lightPlace('Flashes from the battle. Click to fire', 'gun'),
  'Opening 5: the captain’s door': lightPlace('A strip of light in a dark hall', 'cabin'),
  'Opening 6: the cell': lightPlace('Barred light, one lamp', 'cell'),
  'Opening 7: top deck': lightPlace('A searchlight on you and the guards', 'deck'),
  'Opening 8: knocked out twice': lightPlace('Door, cell and deck with both blackouts', 'cabin', { build() { SEQ.go(0) }, each(dt) { opTick(dt); SEQ.tick(dt); if (place.op.tick) place.op.tick(dt) } }),
});
function openScene(W, H) {
  const q = place.op; RDI.length = 0; rdN = rdW = 0; (q.draw ? q.draw(W, H) : roomDraw(W, H)); g.globalAlpha = 1;
  const G = g; g = litOpen(litg, W, H); lightScene(); GRC.length = 0; (q.light ? q.light(W, H) : roomLight(W, H)); flashLights(); g.globalAlpha = 1; g = G;
}
