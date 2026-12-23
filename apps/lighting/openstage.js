// The opening scene places of the Lighting mini game. Simple stand-ins: the real rooms belong to Landscape, the airship and fighters to Planes, the people to Characters.
// Only used here. Nothing in this file goes into the demo.
const HULL = ['#171724', '#262737', '#343549', '#535472', '#757698'], ROOMX = START - 176, ROOMW = 352, FLY = GY * T, PLPIC = {}, GUARD = {};
const mixc = (a, b, k) => lerpC(a, b, k), CALM = ['#3a5cae', '#5478c0', '#7c98d0', '#a8b4dc', '#d4c6dc', '#f4d2c8', '#ffdcb4'], WAR = ['#1d1838', '#2c2248', '#42305c', '#5e3e6c', '#85506e', '#b0685e', '#cc8450'];
const setHour2 = h => { hour = h; if (self.showHour) showHour(h) };

// --- the sky: k = 0 calm, 1 battle ---
function skyBack(W, H, k, y1 = H) {
  for (let y = 0; y < y1; y += 2) { const u = y / Math.max(H * .8, 1) * 6, i = Math.min(5, u | 0), f = Math.min(1, u - i), q = Math.floor(f * 4 + ((y >> 1) & 1) * .5) / 4; R(g, 0, y, W, 2, mixc(mixc(CALM[i], CALM[i + 1], q), mixc(WAR[i], WAR[i + 1], q), k)) }
  cloudRow(W, H * .56, .35, 90, 4, .75, 1); cloudRow(W, H * .66, .6, 130, 9, .9, 2); if (y1 === H) cloudRow(W, H * .8, .85, 120, 16, 1, 4);
}
function cloudRow(W, y, s, gap, v, a, seed) { const n = Math.ceil(W / gap) + 4, span = n * gap; g.globalAlpha = a; for (let i = 0; i < n; i++) { const q = cloudImg((i * 3 + seed) % 5), x = ((i * gap + hsh(i, seed, 5) % 40 - t * v) % span + span) % span - gap * 2; g.drawImage(q.c, Math.round(x), Math.round(y + hsh(i, seed, 6) % 24 - q.S.h * s * .5), Math.round(q.S.w * s), Math.round(q.S.h * s)) } g.globalAlpha = 1 }
const sunAt = (W, H) => [W * .76, H * .26];
function falcon(x, y, a) { // seen from the side, gliding
  g.save(); g.translate(Math.round(x), Math.round(y)); g.rotate(a); const f = Math.sin(t * 1.1) > .55 ? Math.round(Math.sin(t * 14) * 4) : 0;
  R(g, -14, -1, 6, 2, '#5a4a48'); R(g, -9, -2, 17, 4, '#7a6458'); R(g, -4, 1, 10, 2, '#d8c4a8'); R(g, 7, -3, 5, 4, '#4a3c40'); R(g, 11, -1, 3, 1, '#e8b040'); R(g, 9, -2, 1, 1, '#fff');
  for (let i = 0; i < 16; i++) { const l = 6 - (i / 4 | 0); R(g, -3 - i * .7, -2 - i + f * i / 14, l, 1, i > 11 ? '#3a3036' : '#66544e'); if (i < 11) R(g, 3 - i * .5, 1 + i * .5 + f * i / 14, 4, 1, '#574642') } g.restore();
}

// --- the battle around the airship ---
const WARP = { sx: 0, sy: 0, F: [], cd: 0, fl: 0 }, shipPt = (u, v) => ({ x: camX + WARP.sx + 250 - u, y: camY + WARP.sy + v - 74 });
const GUNS = [[150, 24], [236, 14], [330, 24], [180, 108], [300, 110]];
const shipLamps = () => [...ASH.big.N.map(([u, v]) => ({ k: 'blink', ...shipPt(u, v), r: 16 })), ...[0, 1, 2, 3, 4, 5].map(i => ({ k: 'strip', x: shipPt(134 + i * 40, 0).x - 10, y: shipPt(0, 54).y, w: 20, h: 1.2, a: .75 })), ...[0, 1, 2, 3].map(i => ({ k: 'lamp', ...shipPt(205 + i * 32, 108), r: 22, a: .7 })), { k: 'spot', ...shipPt(40, 90), to: { x: shipPt(40, 0).x + 130, y: shipPt(0, 90).y + 90 + Math.sin(t * .6) * 40 }, o: .07, r: 220, a: .5 }];
function warTick(dt, W, H, ship = 1, far = 0) {
  if (!WARP.F.length) for (let i = 0; i < 6; i++) WARP.F.push({ p: i * 1.05, v: .55 + i % 3 * .12, r: .8 + i % 3 * .18, cd: i * .2, id: ['lib', 'moi', 'hir'][i % 3] });
  for (const f of WARP.F) { f.p += f.v * dt; const x = W * .5 + Math.cos(f.p) * W * .55 * f.r, y = H * (far ? .3 : .44) + Math.sin(f.p * 2 + f.v * 9) * H * (far ? .14 : .32), dx = x - (f.x ?? x), dy = y - (f.y ?? y); if (dt > 0 && dx) f.a = Math.atan2(dy, dx); f.x = x; f.y = y; f.cd -= dt;
    if (f.cd < 0 && f.a !== undefined && x > -10 && x < W + 10) { f.n = (f.n || 0) + 1; f.cd = f.n % 5 ? .11 : 1.3 + f.p % 1; const c = Math.cos(f.a), s = Math.sin(f.a), u = far ? .4 : 1; opShot(camX + x + c * 22 * u, camY + y + s * 22 * u, f.a + (Math.random() - .5) * .05, 'reb') } }
  if (ship && (WARP.cd -= dt) < 0) { WARP.n = (WARP.n || 0) + 1; WARP.cd = WARP.n % 4 ? .13 : .5; const q = shipPt(...GUNS[(WARP.n / 4 | 0) % GUNS.length]), up = WARP.F.filter(f => (camY + f.y < q.y) === (q.y < camY + WARP.sy)), f = up[(WARP.n / 4 | 0) % (up.length || 1)]; if (f) opShot(q.x, q.y, Math.atan2(camY + f.y - q.y, camX + f.x - q.x), 'emp', WARP.n % 8 < 4) }
  if ((WARP.fl -= dt) < 0) { WARP.fl = .35 + Math.random() * .8; opFlak(camX + Math.random() * W, camY + Math.random() * H * (far ? .5 : .85), far ? 26 : 34 + Math.random() * 34, Math.random() < .6 ? 'emp' : 'reb') }
}
function fighters(s) { for (const f of WARP.F) { const p = PLPIC[f.id]; if (!p || f.a === undefined) continue; g.save(); g.translate(Math.round(f.x), Math.round(f.y)); g.rotate(f.a); if (Math.cos(f.a) < 0) g.scale(1, -1); g.drawImage(p, -48 * s, -28 * s, 96 * s, 56 * s); g.restore() } }
function shipSky(W, H) { WARP.sx = Math.round(W * .52 + Math.sin(t * .23) * 6); WARP.sy = Math.round(H * .45 + Math.sin(t * .5) * 3) }
const warThings = (W, H) => { fighters(.42); drawAirship('big', WARP.sx, WARP.sy, 1, 0) };
const warLight = (W, H) => { const [x, y] = sunAt(W, H); opSun(x, y, .35, W); cutOut(OLS, 0, 0, W, H, 1); opRim(.6, -.7, '#ffb070', .55, W, H); opRim(-.5, .8, OPC.emp[0], .4, W, H); opLamps(shipLamps()); for (const [u, v, w] of ASH.big.E) { const q = shipPt(u, v); for (let i = 0; i < 6; i++) glow(q.x - camX - i * 5, q.y - camY, w * 1.5 - i, i < 2 ? OPC.emp[1] : OPC.emp[0], .4 * (1 - i / 7)) } opFire() };
const warFront = (W, H) => { cloudRow(W, H * .98, 1.25, 170, 34, 1, 3) };

// --- rooms aboard ---
const guard = (x, face = 1, dz = 6) => CIV.push({ civ: 1, pic: 1, x: START + x, y: FLY, dz, vx: 0, face, a: 0, b: 0 }), still = (x, face = 1, dz = 8) => CIV.push({ civ: 1, x: START + x, y: FLY, dz, vx: 0, face, a: 0, b: 0 });
function hull(W, H, holes = []) {
  const X = Math.round(ROOMX - camX), y0 = FLY - camY, top = y0 - 112; g.save(); g.beginPath(); g.rect(0, 0, W, H); for (const q of holes) { const x = q.x - camX, y = q.y - camY, c = 6; g.moveTo(x + c, y); g.lineTo(x, y + c); g.lineTo(x, y + q.h - c); g.lineTo(x + c, y + q.h); g.lineTo(x + q.w - c, y + q.h); g.lineTo(x + q.w, y + q.h - c); g.lineTo(x + q.w, y + c); g.lineTo(x + q.w - c, y); g.closePath() } g.clip('evenodd');
  R(g, 0, 0, W, H, '#0c0c14'); R(g, X, top, ROOMW, 112, HULL[2]); for (let i = 0; i < 9; i++) { const x = X + i * 40 + 8; R(g, x, top, 32, 112, i % 2 ? '#2f3044' : '#343549'); R(g, x, top + 66, 32, 1, HULL[1]); R(g, x + 2, top + 68, 28, 40, '#2c2d40'); R(g, x + 3, top + 10, 1, 1, HULL[4]); R(g, x + 28, top + 10, 1, 1, HULL[4]) }
  for (let i = 0; i < 10; i++) { const x = X + i * 40 - 4; R(g, x, top, 8, 112, HULL[1]); R(g, x, top, 1, 112, HULL[3]); for (let k = 0; k < 10; k++) R(g, x - 10 + k, top, 28 - k * 2, k + 1 > 9 ? 1 : 1, HULL[1]) } R(g, X, top, ROOMW, 5, HULL[1]); R(g, X, top + 5, ROOMW, 1, HULL[3]); g.restore();
  for (const q of holes) { const x = q.x - camX, y = q.y - camY; g.strokeStyle = HULL[4]; g.lineWidth = 1; g.strokeRect(x - 1.5, y - 1.5, q.w + 3, q.h + 3) }
  R(g, X, y0, ROOMW, 24, '#3d3e55'); R(g, X, y0, ROOMW, 1, HULL[4]); for (let i = 0; i < 22; i++) R(g, X + i * 16, y0 + 2, 1, 21, '#33344a'); R(g, X, y0 + 24, ROOMW, 2, HULL[3]); R(g, X, y0 + 26, ROOMW, H, '#0c0c14');
}
const folk = () => { for (const o of OBS) drawObsN(o); for (const o of [...CIV, ...(place.op.nopl ? [] : [pl])].sort((a, b) => a.dz - b.dz)) o.pic && GUARD.c ? (g.save(), g.translate(Math.round(o.x - camX), Math.round(o.y + o.dz - camY)), g.scale(o.face, 1), g.drawImage(GUARD.c, -20, -40), g.restore()) : person(o) };
const PORTS = [-118, -30, 58].map(x => ({ x: START + x, y: FLY - 74, w: 60, h: 40 })), ROOM = { x: ROOMX, y: FLY - 112, w: ROOMW, h: 136 }, DOOR = { x: START + 96, y: FLY - 52, w: 5, h: 52 }, WIN = { x: START - 34, y: FLY - 98, w: 52, h: 20 };
const deckY = H => FLY - camY;

const OPS = {
  above: { hour: 17.5, back: (W, H) => { skyBack(W, H, 0) }, things: (W, H) => falcon(W * .4 + Math.sin(t * .5) * 14, H * .4 + Math.sin(t * .9) * 7, Math.sin(t * .9 + 1.4) * .12), over: (W, H) => cloudRow(W, H * .95, 1.2, 150, 26, 1, 3), amb: () => OPC.amb.calm, light: (W, H) => { const [x, y] = sunAt(W, H); opSun(x, y, 1, W); cutOut(OLS, 0, 0, W, H, 1); opRim(.7, -.7, '#ffe0a8', .9, W, H) } },
  war: { hour: 19, start: () => { WARP.F.length = 0 }, tick: dt => { shipSky(VWz, VHz); warTick(dt, VWz, VHz) }, back: (W, H) => skyBack(W, H, 1), things: warThings, over: warFront, amb: () => OPC.amb.battle, light: warLight },
  dive: { hour: 17.5, start: () => { place.op.T = 0; WARP.F.length = 0 }, tick(dt) {
      const u = this.T += dt, W = VWz, H = VHz; if (u > 16) { this.T = 0; OPSH.length = 0; setHour2(17.5); return } if (u > 4.4 && hour < 19) setHour2(19);
      shipSky(W, H); this.in = clamp((u - 6.2) / 3.4, 0, 1); this.in = 1 - (1 - this.in) ** 3; WARP.sx = Math.round(WARP.sx - (1 - this.in) * W * 1.15); if (u > 6.4) warTick(dt, W, H, u > 8.2);
      if (u >= 5.5 && u - dt < 5.5) opShot(camX + W * .98, camY + H * .1, Math.atan2(H * .32, -W * .5), 'reb', 0, 560); if (u >= 5.86 && u - dt < 5.86) opFlak(camX + W * .48, camY + H * .42, 30) },
    white() { const u = this.T; return u < 2.6 ? 0 : u < 4 ? (u - 2.6) / 1.4 : u < 4.6 ? 1 : Math.max(0, 1 - (u - 4.6) / .7) },
    back(W, H) { skyBack(W, H, this.T > 4.4 ? 1 : 0) },
    things(W, H) { const u = this.T; if (u > 6.2) { warThings(W, H) } const d = Math.max(0, u - 5.86); falcon(W * (.3 + Math.min(u, 6) * .03) - d * 20, H * .4 + Math.max(0, u - 2) * (u < 4 ? 4 : 2) + d * d * 90, u < 5.86 ? Math.min(.35, Math.max(0, u - 1.5) * .25) : d * 6) },
    over(W, H) { const u = this.T; if (u < 4.4) { cloudRow(W, H * .95, 1.2, 150, 26, 1, 3); const q = cloudImg(1), s = 2.6, x = W * 1.05 - Math.max(0, u - 1) * W * .42; g.drawImage(q.c, Math.round(x), Math.round(H * .5 - q.S.h * s * .5), q.S.w * s, q.S.h * s) } else { this.veil(W, H); warFront(W, H) } },
    veil(W, H) { const q = cloudImg(2), s = 2.3 * W / 384, w = q.S.w * s, h = q.S.h * s; g.drawImage(q.c, Math.round(W * .46 - w - Math.max(0, this.T - 7.2) ** 2 * W * .06), Math.round(H * .46 - h * .5), Math.round(w), Math.round(h)) }, // the cloud the ship comes out of
    amb() { return this.T > 4.4 ? OPC.amb.battle : OPC.amb.calm }, light(W, H) { const u = this.T; if (u < 4.4) OPS.above.light(W, H); else if (u > 6.2) { warLight(W, H); g.imageSmoothingEnabled = false; g.globalCompositeOperation = 'destination-out'; g.globalAlpha = .88; this.veil(W, H); g.globalAlpha = 1; g.globalCompositeOperation = 'lighter'; g.imageSmoothingEnabled = true } else { const [x, y] = sunAt(W, H); opSun(x, y, .3, W); opRim(.6, -.7, '#ffb070', .6, W, H); opFire() } opWhite(this.white(), W, H) } },
  gun: { hour: 19, lim: 160, start: () => { WARP.F.length = 0; crate('crate', -84); crate('crates2', 128); guard(-140, 1); guard(34, 1, 4) }, tick(dt) {
      const n = OPSH.length; warTick(dt, VWz, VHz, 0, 1); for (const q of OPSH.slice(n)) q.out = 1; this.cd = (this.cd ?? 1) - dt; if (this.cd < 0 || pressed('Fire')) { this.n = (this.n || 0) + 1; this.cd = this.n % 4 ? .14 : 1.5; opShot(pl.x + pl.face * 17, pl.y + pl.dz - 21, pl.face > 0 ? -.35 : Math.PI + .35, 'emp', 0, 500) } },
    back(W, H) { skyBack(W, H, 1); fighters(.24); }, mid: (W, H) => hull(W, H, PORTS), things: folk, amb: () => OPC.amb.gun,
    light(W, H) { for (const q of PORTS) { glowE(q.x + q.w / 2 - camX, q.y + q.h / 2 - camY, 44, 30, '#ffb482', .22) } opLamps(PORTS.map(q => ({ k: 'bars', ...q, n: 1, sx: -26, sy: 46, r: 215, c: '#ffb482', a: .75 })), 1, ROOM); opLamps([...[-136, -48, 40, 128].map(x => ({ k: 'strip', x: START + x - 14, y: FLY - 104, w: 28, h: 1.5, a: .85 })), { k: 'strip', x: ROOMX, y: FLY + 24, w: ROOMW, h: 1, a: .5 }]);
      for (const q of OPSH) if (q.k === 'flak' && q.x > ROOMX) { const p = PORTS.reduce((a, b) => Math.abs(a.x + 30 - q.x) < Math.abs(b.x + 30 - q.x) ? a : b); rayGlow(p.x + p.w / 2, p.y + p.h / 2, 120, q.c[0], .5 * (q.l / q.m) ** 2) } opFire(OPSH.filter(q => !q.out)) } },
  hall: { hour: 19, lim: 150, at: 40, start() { crate('crate', -10) }, mid: (W, H) => { hull(W, H); const x = DOOR.x - camX, y = DOOR.y - camY; R(g, x - 4, y - 5, 46, 57, HULL[0]); R(g, x - 4, y - 5, 46, 1, HULL[4]); R(g, x, y, 5, 52, '#e8dcff'); R(g, x + 5, y, 34, 52, HULL[2]); R(g, x + 9, y + 6, 26, 1, HULL[3]); R(g, x + 9, y + 26, 26, 1, HULL[3]); R(g, x + 9, y + 28, 2, 6, HULL[4]) }, back: none, amb: () => OPC.amb.hall, things: folk,
    light(W, H) { const s = Math.sin(t * .8), sh = 1 - .55 * Math.max(0, 1 - Math.abs(s) * 4); opLamps([{ k: 'door', ...DOOR, d: -1, b: 74, r: 330, c: '#c9a8ff', a: sh * 1.2 }], 1, ROOM); glowE(DOOR.x - 50 - camX, FLY + 6 - camY, 80, 10, '#c9a8ff', .5 * sh); opLamps([{ k: 'lamp', x: START - 120, y: FLY - 92, r: 60, a: .35, fl: 1 }, { k: 'strip', x: ROOMX, y: FLY + 24, w: ROOMW, h: 1, a: .35 }]) } },
  cell: { hour: 19, lim: 60, at: 6, start() { still(-22, 1, 8) }, back: none, amb: () => OPC.amb.cell, things: folk, mid: (W, H) => { hull(W, H); const x = WIN.x - camX, y = WIN.y - camY; R(g, x - 3, y - 3, WIN.w + 6, WIN.h + 6, HULL[0]); R(g, x, y, WIN.w, WIN.h, '#b9a2e8'); for (let i = 1; i < 4; i++) R(g, x + i * 13 - 1, y, 3, WIN.h, HULL[0]); for (let i = 0; i < 12; i++) { const X = START + 76 + i * 7 - camX; R(g, X, FLY - camY - 106, 2, 108, HULL[4]); R(g, X + 2, FLY - camY - 106, 1, 108, HULL[0]) } },
    light(W, H) { opLamps([{ k: 'bars', ...WIN, n: 4, sx: -34, sy: 48, r: 230, c: '#a98cff', a: 1.3 }], 1, ROOM); opLamps([{ k: 'lamp', x: START + 140, y: FLY - 84, r: 58, a: .6, fl: 1 }, ...(place.op.friend ? [{ k: 'blink', x: pl.x - 6, y: pl.y + pl.dz - 16, r: 8, c: '#ff3a4a', e: '#ffd0d0', v: 1.6 }] : [])]) } },
  deck: { hour: 19.2, lim: 128, at: 104, start() { WARP.F.length = 0; for (const x of [-150, -124, -98, -72, -46]) guard(x, 1, 3); guard(62, 1, 8) }, back: (W, H) => { skyBack(W, H, .8); cloudRow(W, H * .92, 1, 150, 30, 1, 3) },
    floor: (W, H) => { const y = FLY - camY, X = START - 260 - camX, w = 400; R(g, X, y, w, 24, '#3d3e55'); R(g, X, y, w, 1, HULL[4]); R(g, X, y + 24, w, 2, HULL[3]); for (let i = 0; i < 25; i++) R(g, X + i * 16, y + 2, 1, 21, '#33344a'); for (let i = 0; i < 40; i++) R(g, X, y + 26 + i * 2, w - 10 - i * 5, 2, i % 9 ? HULL[1] : HULL[0]); for (const x of [-176, 0]) { const m = START + x - camX; R(g, m, y - 96, 4, 98, HULL[1]); R(g, m, y - 96, 1, 98, HULL[3]); R(g, m - 5, y - 100, 14, 5, HULL[0]) } for (let i = 0; i < 9; i++) { R(g, X + 60 + i * 26, y - 12, 1, 12, HULL[3]) } R(g, X + 60, y - 13, 209, 1, HULL[4]) },
    things: (W, H) => { OPS.deck.floor(W, H); folk() }, amb: () => OPC.amb.deck, light(W, H) { const [x, y] = sunAt(W, H); opSun(x, y - 14, .5, W); cutOut(OLS, 0, 0, W, H, 1); opRim(.8, -.5, '#ffb888', .75, W, H); opLamps([{ k: 'spot', x: START + 2, y: FLY - 96, to: { x: pl.x, y: FLY + 9 }, fy: FLY + 9, o: .17, r: 230, a: .95, c: '#b48cff' }, { k: 'spot', x: START - 174, y: FLY - 96, to: { x: START - 98, y: FLY + 6 }, fy: FLY + 6, o: .3, r: 190, a: .6 }, { k: 'strip', x: START - 260, y: FLY + 24, w: 400, h: 1.2, a: .9 }, ...[0, 1, 2, 3, 4].map(i => ({ k: 'blink', x: START + 134 - i * 60, y: FLY + 1, r: 13 }))]) } },
};
// The whole way from the captain's door to the deck, with both blackouts. The place changes while it is black.
const SEQ = { list: [['hall', 3.4], ['cell', 4.2], ['deck', 5]], i: 0, T: 0, go(i) { this.i = i; this.T = 0; this.now = 1; setOp(this.list[i][0]) }, tick(dt) { const was = KO.on && KO.t < 1.3 + KO.black - .2, ph = koTick(dt); if (KO.on && was && KO.t >= 1.3 + KO.black - .2) this.go((this.i + 1) % 3); if (!ph) { this.T += dt; if (this.T > this.list[this.i][1]) this.i < 2 ? koHit(3) : this.go(0) } } };
function setOp(id) { const o = place.op = OPS[id]; CIV.length = OBS.length = OPSH.length = 0; Object.assign(pl, { x: START + (o.at ?? -20), vx: 0, face: 1, dz: 9 }); place.lim = o.lim; if (id === 'hall') pl.dz = 7; if (o.start) o.start(); setHour2(o.hour); deckCam() }
const deckCam = () => { ahead = 0; look(START, pl.y - 4, 0, 1); look(START, pl.y - 4, 0, 1) };
const lightPlace = (note, id, o = {}) => ({ note, sec: 3, hour: OPS[id].hour, wall: 'open', build() { setOp(id) }, each(dt) { opTick(dt); if (place.op.tick) place.op.tick(dt); if (!place.seq) koTick(dt) }, ...o });
Object.assign(PLACES, {
  'Opening 1: above the clouds': lightPlace('Warm sun, calm', 'above'),
  'Opening 2: through the cloud': lightPlace('White-out, then the battle', 'dive'),
  'Opening 3: airship under attack': lightPlace('Purple fire against orange fire', 'war'),
  'Opening 4: gun deck': lightPlace('Flashes through the gun ports. Click to fire', 'gun'),
  'Opening 5: the captain’s door': lightPlace('A strip of light in a dark hall', 'hall'),
  'Opening 6: the cell': lightPlace('Barred light, weak lamp', 'cell'),
  'Opening 7: top deck': lightPlace('Searchlights on you and the guards', 'deck'),
  'Opening 8: knocked out twice': lightPlace('Door, cell and deck with both blackouts', 'hall', { seq: 1, build() { SEQ.go(0) }, each(dt) { opTick(dt); SEQ.tick(dt); if (place.op.tick) place.op.tick(dt) } }),
});
function openScene(W, H) {
  const q = place.op; RDI.length = 0; rdN = rdW = 0; q.back(W, H); let G = g;
  if (q === OPS.gun) { g = litOpen(litg, W, H); opFire(OPSH.filter(q => q.out)); g = G; g.globalCompositeOperation = 'lighter'; g.imageSmoothingEnabled = true; g.drawImage(LIT, 0, 0, W, H); g.imageSmoothingEnabled = false; g.globalCompositeOperation = 'source-over' } // the battle outside is seen only through the ports
  if (q.mid) q.mid(W, H); streetLayer(W, H, () => q.things(W, H)); if (q.over) q.over(W, H);
  g.globalCompositeOperation = 'multiply'; R(g, 0, 0, W, H, q.amb()); g.globalCompositeOperation = 'source-over';
  G = g; g = litOpen(litg, W, H); lightScene(); groundScene(); q.light(W, H); flashLights(); g.globalAlpha = 1; g = G;
}
