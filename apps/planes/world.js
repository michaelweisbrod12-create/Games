// The test airfield of the Planes mini game, and simple stand-ins for the parts of the city that the plane code asks about.
// Only used here. Nothing in this file goes into the demo.
const SET = { dev: true }, OW = 0, SKYUP = 384, MH = 1e5, MAXHP = 150, FUEL = 100, HWS2 = 22, HX0 = 0, HX1 = 0, curSec = 1, paused = false, shopOpen = null, showMap = false, inside = null, PH = 0, WANTED = 0;
const STM = { k: 0 }, TOD = 12, DAYK = 1, DUSK = 0, WATER = 3, AIR = 0;
const none = () => {}, no = () => false, num = n => ('' + n).replace(/\B(?=(\d{3})+$)/g, "'");
const apPlane = none, aeRoof = () => 1e9, mtH = () => 0, mtCrash = none, planeHere = () => true, losBlocked = no, canSee = no, crime = none, hits = no, bleed = none, dropDebris = none, CARM = {}, UPG = {}, UPK = [], airWarn = none, hovLights = none, vis2 = () => true, castleW = 0, wanted = false, COPS = [], DZM = 18, dzOf = () => 0;
const SHL = [], BUL = [], DEB = [], BUBS = [], RIP = []; // cartridges, shots, wreckage, bubbles, ripples
let SHK = 0, heat = 0, FS = null;
const pl = { x: 0, y: 0, vx: 0, vy: 0, dz: 0, plane: false, ground: true, face: 1, hp: 150 };

// --- the ground: a runway, hills, or a lake with a shore ---
const START = 1024 * T, NEXT = 9000; x0m = START;
const far = x => ((x - START) % NEXT + NEXT) % NEXT;
const GROUNDS = {
  Runway: () => 0,
  Hills: x => { const d = far(x); return d < 4500 ? 0 : 130 - 130 * Math.cos((d - 4500) / 4500 * Math.PI * 6) },
  'Lake ahead': x => { const d = far(x); return d < 2600 ? 0 : -110 * clamp(Math.min(d - 2600, NEXT - d) / 160, 0, 1) },
};
let place = 'Runway';
const lake = x => place === 'Lake ahead' && far(x) >= 2606, pgAt = x => gAt(x), plX = () => [-1e7, 1e7];
const WLINE = GY * T + 4, WATERS = [], wvOff = x => 2 + Math.sin(x * .031 + t * .9) * .55, tAt = (x, y) => y >= gAt(x) ? 1 : lake(x) && y >= WLINE ? 3 : 0, O = (x, y) => tAt(x * T + 8, y * T + 8);
const findLake = () => { WATERS.length = 0; if (place === 'Lake ahead') for (const i of [-1, 0, 1]) { const k = plane.x - far(plane.x) + i * NEXT; WATERS.push({ x0: k + 2606, x1: k + NEXT, y0: WLINE, y1: 1e6 }) } };

function reset() {
  ground = GROUNDS[place]; for (const L of [SHL, BUL, DEB, BUBS, RIP, P, LGT, TX, CONT]) L.length = 0;
  resetPlane(); plane.x = START; plane.y = GY * T - PW; plane.gx = START + 10; pl.plane = false; pl.dying = 0; pl.hp = 150; boardPlane(); msgT = 0; zoom = zoomTo = 1; camX = START - VW / 2; camY = GY * T - 170; cox = coy = 0;
}
function usePlane(id, up = {}) { scene = null; PTYPE = id; OWNED.add(id); Object.assign(PUP[id], { t: 0, l: 0, g: 0, b: 0, w: 0, f: 0 }, up); PFU[id] = planeTank(id); reset() }

let cox = 0, coy = 0;
function tick(dt) {
  if (scene) return tickOpening(dt);
  if (dt <= 0) return;
  const D = K.KeyD || K.ArrowRight, A = K.KeyA || K.ArrowLeft, W = !!(K.KeyW || K.ArrowUp), S = !!(K.KeyS || K.ArrowDown), man = pl.plane, ix = (D ? 1 : 0) - (A ? 1 : 0);
  if (pressed('KeyE')) { if (man) { if (!plane.dead) exitPlane() } else if (!plane.dead && Math.abs(pl.x - plane.x) < 40 && Math.abs(pl.y - plane.y) < 60) boardPlane() }
  findLake(); updPlane(dt, man ? ix : 0, man && W, man && S, man && !!K.ShiftLeft, man && !!(mdown || K.Space), man && rdown);
  skyTrail(dt); heat = 0;
  if (!pl.plane && !(pl.dying > 0)) { // on foot, or falling
    pl.vx = ix * (K.ShiftLeft ? 120 : 62); if (ix) pl.face = ix; pl.x += pl.vx * dt; pl.vy = pl.ground ? 0 : Math.min(260, pl.vy + 330 * dt); pl.y += pl.vy * dt; const y = waterAtX(pl.x) ? GY * T + 14 : gAt(pl.x); if (pl.y >= y || pl.ground) { pl.y = y; pl.ground = true }
  }
  if (pl.dying > 0 && (pl.dying -= dt) <= 0 || plane.sink && plane.sink.t > 4) reset();
  for (const b of BUL) { b.x += b.vx * dt; b.y += b.vy * dt; b.l -= dt; if (b.y > gAt(b.x)) { sparks(b.x, gAt(b.x)); b.l = 0 } }
  for (const c of [...SHL, ...DEB]) { c.l -= dt; if (c.rest) continue; c.vy += 500 * dt; c.x += c.vx * dt; c.y += c.vy * dt; c.r += c.vr * dt; if (c.y > gAt(c.x)) { c.y = gAt(c.x); if (c.vy < 90) c.rest = 1; c.vy *= -.35; c.vx *= .6 } if (c.burn > 0) { c.burn -= dt; if (Math.random() < dt * 14) puff(c.x, c.y - 2, 1, '#3a3430', 14) } }
  for (const r of RIP) r.l -= dt; BUBS.length = 0;
  for (const L of [BUL, SHL, DEB, RIP]) for (let i = L.length; i--;) if (L[i].l <= 0) L.splice(i, 1);
  // the camera of the game, for planes
  const hov = PT().opt.hov, ox = pl.plane ? clamp(plane.dir * 18 + clamp(plane.vx * (hov ? .3 : .45), -150, 150), -112, 112) : 0, oy = pl.plane ? clamp(plane.vy * .3, -60, 60) : 0, k = Math.min(1, dt * 3.5);
  cox += (ox - cox) * k; coy += (oy - coy) * k; VWz = VW; VHz = VH; camX = Math.round(pl.x - VW / 2 + cox); camY = Math.round(Math.min(pl.y - 20 - VH * .55 + coy, GY * T - 130 + Math.max(0, pl.y - GY * T)));
  if (SHK > 0) { SHK -= dt; camX += Math.round((Math.random() - .5) * 14 * SHK); camY += Math.round((Math.random() - .5) * 14 * SHK) }
}
function paintWorld() {
  if (scene) return paintOpening();
  paintGround(false);
  for (let k = 1; k < 26; k++) { const y = Math.round(GY * T - k * 250 - camY); if (y > -10 && y < VH) { R(g, 0, y, VW + 1, 1, '#4a44a0'); ptxt(g, num(k * 500) + ' M', 6, y - 8, '#a49cff') } }
  skyClouds(false, VW, VH);
  if (place === 'Lake ahead') for (let x = Math.floor(camX / 4) * 4; x < camX + VW + 4; x += 4) if (lake(x)) { const y = Math.round(GY * T + 4 + wvOff(x) - camY), b = Math.round(gAt(x) - camY); if (b > y) { g.globalAlpha = .75; R(g, x - camX, y, 4.5, b - y, '#1d4a9a'); g.globalAlpha = 1; R(g, x - camX, y, 4.5, 1, '#9ad8f0') } }
  for (const r of RIP) { const w = 14 + (1 - r.l / r.m) * 60 * r.s; g.globalAlpha = r.l / r.m * .6; R(g, Math.round(r.x - camX - w / 2), Math.round(r.y - camY), Math.round(w), 1, '#e8f8ff'); g.globalAlpha = 1 }
  drawTrails(); if (!pl.plane && !(pl.dying > 0)) drawPl();
  const p = plane;
  if (!p.dead) {
    drawPlaneW(); p.jpw = (p.jpw || 0) + ((PT().opt.hov ? pl.plane && p.thx * p.dir > .1 ? p.boost ? 1 : .5 : 0 : p.boost ? 1 : pl.plane && !p.ground ? .42 : pl.plane ? .18 : 0) - (p.jpw || 0)) * .12;
    if (p.jpw > .03) { const q = loc(-38, 0); drawJet(q.x - camX, q.y - camY, (p.dir > 0 ? -p.pitch : Math.PI + p.pitch) + Math.PI, p.boost ? 54 : 30, p.boost ? 7 : 5, p.jpw) }
  }
  for (const c of DEB) { g.save(); g.globalAlpha = Math.min(1, c.l / 2); g.translate(Math.round(c.x - camX), Math.round(c.y - camY)); g.rotate(c.r); g.drawImage(c.img, -c.ox, -c.oy); g.restore() }
  for (const c of SHL) R(g, Math.round(c.x - camX), Math.round(c.y - camY), 2, 1, '#d8a040');
  for (const b of BUL) { const a = Math.atan2(b.vy, b.vx); for (let i = 0; i < 9; i++) R(g, Math.round(b.x - camX - Math.cos(a) * i), Math.round(b.y - camY - Math.sin(a) * i), 1, 1, i < 3 ? '#ffffff' : b.c) }
  skyClouds(true, VW, VH); g.globalAlpha = 1;
}
function paintHud(W, H) { if (scene) return hudOpening(W, H); drawAirHUD(W, H); if (!pl.plane && !plane.dead && Math.abs(pl.x - plane.x) < 40 && Math.abs(pl.y - plane.y) < 60) txt('E  climb in', W / 2, H - 30, '#ffffff', 'center') }

// --- what Planes shares with the other apps (apps/pool/planes.json), always the standard plane without extra parts ---
const pictureOf = id => { const c = document.createElement('canvas'), q = PTYPES[id]; c.width = 96; c.height = 56; paintPlane(c.getContext('2d'), q.pal === 'PLP' ? PLP : q.pal, { ...q.opt, prop: 0, pv: 0, flap: 0, pilot: null, hit: 0 }); return c.toDataURL() };
const STD = { t: 0, l: 0, g: 0, b: 0, w: 0, f: 0 };
// the opening scene, for Lighting, Guns and Landscape. Points are pixels on the picture, which faces right
const SHARE = () => ({ airship: { img: warPic().toDataURL(), w: WSP.w, h: WSP.h, deck: { x0: WSP.deck[0], x1: WSP.deck[1], y: WSP.deck[2] }, guns: WSP.guns.map(q => q.slice(0, 2)), lamps: WSP.lamps, jets: WSP.jets.map(q => q.slice(0, 2)), smoke: WSP.smoke, windows: [[520, 126, 656, 19], [630, 341, 326, 17]] },
  rebel: { img: rebPic(0, 0).toDataURL(), w: 96, h: 56, hp: REBT.hp, guns: REBT.guns.map(([x, y]) => [48 + x, 28 + y]), engine: [48 + REBT.engine[0], 28 + REBT.engine[1]] },
  gunship: { img: gunPic(0).toDataURL(), w: GNS.w, h: GNS.h, lamp: GNS.lamp, gun: GNS.gun, pods: GNS.pods, lights: GNS.lights, note: 'points from the middle' },
  planes: Object.keys(PTYPES).map(id => { const S = planeSim(id, STD), q = PTYPES[id]; return { id, name: q.n, price: q.price, hp: q.hp, kg: Math.round(S.kg), topKmh: Math.round(S.top), ceilingM: Math.round(S.ceil), runwayM: Math.round(S.run), tankL: S.tank, picture: pictureOf(id) } }) });

// one player only here: stand-ins for the two-player code of Movement (coop.js, coopdraw.js)
const CO = { on: 0 }, coHead = k => pl[k] ? MYL : null;
