// The stage of the Armor mini game: the player in one set of armor, in the game already or only in the gallery, and stand-ins for what the code asks about.
// Only used here. Nothing in this file goes into the demo.
const SET = { dev: true }, NX0 = 0, inPal = false, FUEL = 100, OW = 1e6, curSec = 0, inside = null, paused = false, MAXHP = 150, WTOP = 5;
const none = () => {}, no = () => false, GH = () => 0, CIV = [], KEEP = [], COPS = [], CG = [], OBS = [];
const START = 2000 * T; x0m = START;
const pl = { x: START, y: GY * T, vx: 0, vy: 0, dz: 0, hp: MAXHP, ground: true, face: 1, ang: .05, walk: 0, kick: 0, ads: 0, reloading: 0, hurt: 0, ko: 0, slide: 0, land: 0, limp: 0, dying: 0 };
let walking = false, facing = 1;

// the sets of the gallery are drawn with their own pictures, everything else as in the game
function useDesigns() {
  for (const k in DESIGNS) { const d = DESIGNS[k]; TIER[k] = d.pal; ARMCOL[k] = d.color; ARMN[k] = d.name }
  const head = headPart, torso = torsoPart, canvas = () => { const c = document.createElement('canvas'); c.width = 20; c.height = 14; return c };
  self.headPart = L => { const d = DESIGNS[L.arm.head]; return d ? memo('gh' + L.arm.head + [L.sk, L.eye || ''], () => { const c = canvas(), x = c.getContext('2d'), S = SKINC[L.sk]; x.drawImage(pxPart(FACEG, { s: S[0], i: S[1], j: S[2], p: S[3], n: S[4], w: '#e6ebd6', e: L.eye || '#24222e' }), 3, 3); x.drawImage(pxPart(d.head, d.pal), 3, 14 - d.head.length); return c }) : head(L) };
  self.torsoPart = L => { const d = DESIGNS[L.arm.chest]; return d ? memo('gt' + L.arm.chest + [L.top, L.tc, L.in, L.neon], () => { const c = canvas(), x = c.getContext('2d'); x.drawImage(torso({ ...L, arm: {} }), 0, 0); x.drawImage(pxPart(d.chest, d.pal), 2, 0); return c }) : torso(L) };
}
// a picture of one piece, with an edge in the color of the set
function pieceIcon(k, s) {
  const d = DESIGNS[k]; if (!d) return armIcon(k, s);
  return memo('gi' + k + s, () => { const src = pxPart(s === 'head' ? d.head : s === 'chest' ? d.chest : s === 'legs' ? LEGG : BOOTG, d.pal), c = document.createElement('canvas'), q = document.createElement('canvas'); c.width = src.width + 2; c.height = src.height + 2; q.width = src.width; q.height = src.height;
    const y = q.getContext('2d'), x = c.getContext('2d'); y.drawImage(src, 0, 0); y.globalCompositeOperation = 'source-in'; y.fillStyle = d.color; y.fillRect(0, 0, 99, 99); for (const [a, b] of [[0, 1], [2, 1], [1, 0], [1, 2]]) x.drawImage(q, a, b); x.drawImage(src, 1, 1); return c });
}
const points = k => DESIGNS[k] ? DESIGNS[k].points : Math.round(ARMD[k] * 100);
const wear = o => { for (const s of ARMS) GEAR[s] = typeof o === 'string' ? o : o[s] || null; buildLook(); pl.rp = null };

function tick(dt) {
  const v = walking ? 55 : 0; pl.face = facing; pl.ang = facing > 0 ? .35 : Math.PI - .35; pl.vx = v * facing; pl.walk += v * dt / 7.5;
  VWz = Math.ceil(VW * zoom); VHz = Math.ceil(VH * zoom); camX = Math.round(START - VWz / 2); camY = Math.round(GY * T - VHz * .8);
}
function paintWorld() { paintGround(false); drawPlayer() }
function paintHud() {}
// one picture of the player in a set, standing, as the list shows it
function portrait(k) {
  const c = document.createElement('canvas'), G0 = g, X0 = camX, Y0 = camY, on = { ...GEAR }, keep = { vx: pl.vx, face: pl.face, walk: pl.walk, ang: pl.ang }; c.width = 30; c.height = 42; g = c.getContext('2d'); g.imageSmoothingEnabled = false;
  camX = START - 16; camY = GY * T - 40; wear(k); Object.assign(pl, { vx: 0, face: 1, walk: 0, ang: .35 }); drawPlayer(); Object.assign(pl, keep); wear(on); g = G0; camX = X0; camY = Y0; return c.toDataURL();
}
