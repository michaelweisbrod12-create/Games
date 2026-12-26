// Sample contents for the menus, stand-ins for everything a menu would ask the game, and the list of menus on the page.
// Only used here. Nothing in this file goes into the demo.
const inside = null, inPal = false, fade = 0, toast = 0, prompt = '', curSec = 3, DAY = 1, DAYK = 0, MAXHP = 150, FUEL = 100, CREELMAX = 24;
let aimMode = 'mouse', padAim = 0;
let gold = 4200, realGold = 4200, TOD = 21.2, PH = 0, unseen = 0, LOAD = null, FS = null, MYL, shopOpen = null, aptUI = null, prevUse = false, prevJump = false;
const HX0 = 0, HX1 = 0, HEX = [], goreX = () => 0;
const pl = { x: 5000, y: 480, dz: 0, hp: 118, fuel: 100, hurt: 0, car: false, plane: false, ground: true, reloading: 0, face: 1, ang: 0 }, plane = {}, CAR = { x: 0, dir: 1, hp: 400, max: 400 };
const HWS2 = 22, HWS = null, STM = { k: 0 }, SC = { k: 0 }, HZ = {}, CATCH = [{ sp: 'perch', cm: 31, kg: .42 }, { sp: 'trout', cm: 48, kg: 1.3 }], CREEL = [...CATCH];
const SEC = { 3: { n: 'Georgetown', x0: 200 }, 4: { n: 'Airport Way', x0: 0 } }, secOf = () => 3, LK0 = 0, LK1 = 0, AESLOT = { moi: 0, hov: 0, hyd: 0, bou: 0, hir: 0, lib: 0, bat: 0 };
const none = () => {}, no = () => false, demoOnly = () => { if (shopOpen && 'say' in shopOpen) shopOpen.say = 'This button works in the demo.'; else { msg = 'This button works in the demo'; msgT = 1.6 } };
const scopeHud = no, drawSights = none, drawBlood = none, cinHud = none, jamHud = none, huTalk = none, drawHid = none, drawDev = none, drawAirHUD = none, drawCarHUD = none, drawTow = none, dzOf = () => 0;
const sellCar = demoOnly, buyCar = demoOnly, gasBuy = demoOnly, gasPay = demoOnly, proFix = demoOnly, towPay = demoOnly, hospPay = demoOnly, insGo = demoOnly, fitPart = demoOnly, buildSpot = demoOnly, tankDown = demoOnly, airGo = demoOnly, fitPlane = demoOnly, buyPlane = demoOnly, cook = demoOnly, wearArm = demoOnly, gainArm = demoOnly;
const resetPlane = none, savePlanes = none, crime = none, alertPolice = none, puff = none, airOut = no, inBay = no, bayNo = () => 1, aeBay = none, pumpHere = none, exLane = none;
const heatLv = () => PH <= 0 ? 0 : Math.min(5, 1 + Math.floor(PH / 20)), heatHold = () => 7 + 4 * heatLv(), inZone = no, onWalk = no;
const saveLook = () => { buildLook() };

// --- the menus on the page. A new menu: add a line here, with what it needs to open. ---
const store = (n, tabs) => () => { shopOpen = { n, b: null, tabs, tab: 0, kp: null, f: null } }, desk = k => () => { openGP(k) };
const MENUS = {
  HUD: none,
  'HUD, chased by the police': () => { PH = 65; pl.hp = 42 },
  'Pause menu': () => openMenu(),
  Settings: () => { openMenu(); menuPg = 'settings' },
  Controls: () => { openMenu(); menuPg = 'controls' },
  'Loading screen': () => { LOAD = { t: .8, to: 3, from: 4 } },
  Chest: () => { chestOpen = true },
  Workbench: () => openWS(),
  Wardrobe: () => { aptUI = 'ward' },
  'Armor wardrobe': () => { aptUI = 'armor' },
  Mirror: () => { aptUI = 'mirror' },
  Kitchen: () => { aptUI = 'cook' },
  'Food store': store('Cascade Department Store', ['bakery', 'deli', 'sweets']),
  Gunsmith: store('Cascade Department Store', ['guns', 'longg', 'ammo', 'atts']),
  'Armor store': store('Cascade Department Store', ['light', 'medium', 'heavy']),
  'Fish market': store('Port Fish Market', ['fishsell', 'tackle']),
  'Hunting camp': store('Hunting camp', ['trap', 'tgrub']),
  'Car dealer': desk('deal'), Workshop: desk('tune'), 'Construction office': desk('build'), 'Gas station': desk('gas'), 'Body shop': desk('pro'), 'Towing company': desk('tow'),
  Hospital: desk('hosp'), Insurance: desk('ins'), 'Aero shop': desk('air'), 'Airport check-in': () => openDesk({}),
  'Fish on the line': () => { FS = { st: 'fight', f: CREEL[0], zp: 30, zh: 34, fp: 44, pr: .55, inZ: true } },
  'Opening: SEATTLE title': () => { cine = 'title'; cineT = 0 },
  'Opening: knocked out': () => { cine = 'cut'; cineT = 0; CUT = null },
};
// The fight behind the title is only a stand-in made of the airship and planes of the demo. The real one belongs to Landscape, Planes and Characters.
let cine = null, cineT = 0;
const cinePlane = (() => { const c = document.createElement('canvas'), q = PTYPES.bou; c.width = 96; c.height = 56; paintPlane(c.getContext('2d'), q.pal === 'PLP' ? PLP : q.pal, { ...q.opt, prop: 0, pv: 0, flap: 0, pilot: null, hit: 0 }); return c })();
function paintFight(W, H) {
  const C = titleCam(cine === 'title' ? cineT : 2, W, H), z = C.z, X = x => C.x + (x - 250) * z, Y = y => C.y + (y - 100) * z;
  for (let i = 0; i < 18; i++) R(g, 0, i * 12, W, 13, rgbS(24 + i * 5, 18 + i * 3, 58 + i * 4));
  const cloud = (x, y, s, c) => { for (let i = 0; i < 7; i++) { const w = (30 + hsh(i, s) % 40) * z, h = (6 + hsh(i, s, 2) % 9) * z; R(g, Math.round(X(x + i * 18 - 60) - w / 2), Math.round(Y(y - hsh(i, s, 3) % 8) - h / 2), Math.round(w), Math.round(h), c) } };
  for (let i = 0; i < 7; i++) cloud(i * 110 - 90 + cineT * 3, 20 + hsh(i, 4) % 190, i, '#4a3a78');
  g.save(); g.translate(C.x, C.y); g.scale(z * .8, z * .8); drawAirship('big', 0, -26, -1, 0); g.restore();
  for (let i = 0; i < 6; i++) { const s = i % 2 ? 1 : -1, u = (cineT * (.09 + i * .012) + i / 6) % 1, x = 250 + s * (u * 620 - 310), y = 40 + i * 24 + Math.sin(u * 9 + i) * 12; g.save(); g.translate(X(x), Y(y)); g.scale(s * z * .45, z * .45); g.drawImage(cinePlane, -48, -28); g.restore(); if ((cineT * 9 + i | 0) % 4 < 2) R(g, Math.round(X(x + s * (26 + cineT * 300 % 90))), Math.round(Y(y)), Math.ceil(9 * z), Math.ceil(z), '#ffd890') }
  for (let i = 0; i < 4; i++) cloud(i * 170 - 60 - cineT * 6, 165 + i % 2 * 26, i + 20, '#6a5698');
}
let current = 'HUD';
function show(name) {
  paused = chestOpen = wsOpen = false; shopOpen = aptUI = LOAD = FS = cine = CUT = held = wsShop = null; PH = 0; pl.hp = 118; msgT = 0; CREEL.splice(0, CREEL.length, ...CATCH);
  current = name; MENUS[name]();
}
buildLook();

const AT = null, JAM = null; let SHK = 0; // a controller works in every menu here
function tick(dt) {
  if (dt) padTick(dt);
  if (cine) {
    if (dt === undefined) { cineT = 4; if (cine === 'cut') { cutTo(null, { hit: true }); CUT.t = .33 } } // for the picture in the list
    else if (cine === 'title') cineT = cineT + dt > TIT.end + .6 ? 0 : cineT + dt;
    else { cineT += dt; if (!cutTick(dt) && cineT > 1) { cineT = 0; cutTo(null, { hit: true }) } }
  }
  HUDC.width = Math.round(VW * hudS); HUDC.height = Math.round(VH * hudS);
  // a menu that closes itself opens again
  if (current !== 'HUD' && !PH && !menuOn() && !LOAD && !FS && !cine) show(current);
}
// the opening scene of the demo, which the pause menu can skip; never on here
const OSC = { on: 0 };
function paintWorld() { if (cine) return paintFight(VW, VH); R(g, 0, 0, VW + 1, VH + 1, '#191640') }
function paintHud(W, H) { if (cine) { if (cine === 'title') drawTitle(W, H, cineT); drawCut(W, H) } else if (LOAD) drawLoad(W, H); else drawHUD(W, H) }
cv.addEventListener('mousedown', e => {
  if (e.button) return;
  if (paused) menuClick(e); else if (aptUI) uiClick(mx, my); else if (wsOpen) wsClick(wsHit(mx, my)); else if (shopOpen) shopClick(shopHit(mx, my));
  else if (chestOpen) { const h = chestHit(mx, my); if (h === 'close') chestOpen = false; else if (h) clickSlot(h.A, h.i, e.shiftKey) }
});
addEventListener('keydown', e => { if (paused && e.target === cv) menuKey(e.code) });

// one player only here: stand-ins for the two-player code of Movement (coop.js, coopdraw.js)
const CO = { on: 0 }, coPads = L => L, coPanel = () => {}, coHalf = () => true, coFit = () => false, coWait = () => {}, coLeave = () => {};
