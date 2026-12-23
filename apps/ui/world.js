// Sample contents for the menus, stand-ins for everything a menu would ask the game, and the list of menus on the page.
// Only used here. Nothing in this file goes into the demo.
const inside = null, inPal = false, fade = 0, toast = 0, aimMode = 'mouse', padAim = 0, prompt = '', curSec = 3, DAY = 1, DAYK = 0, MAXHP = 150, FUEL = 100, CREELMAX = 24;
let gold = 4200, realGold = 4200, TOD = 21.2, PH = 0, unseen = 0, LOAD = null, FS = null, MYL, shopOpen = null, aptUI = null, prevUse = false, prevJump = false;
const HX0 = 0, HX1 = 0, HEX = [], goreX = () => 0;
const pl = { x: 5000, y: 480, dz: 0, hp: 118, fuel: 100, hurt: 0, car: false, plane: false, ground: true, reloading: 0, face: 1, ang: 0 }, plane = {}, CAR = { x: 0, dir: 1, hp: 400, max: 400 };
const HWS2 = 22, HWS = null, STM = { k: 0 }, SC = { k: 0 }, HZ = {}, CATCH = [{ sp: 'perch', cm: 31, kg: .42 }, { sp: 'trout', cm: 48, kg: 1.3 }], CREEL = [...CATCH];
const SEC = { 3: { n: 'Les Pâquis', x0: 0 }, 4: { n: 'Rue de Berne', x0: 0 } }, SUBN = {}, secOf = () => 3, LK0 = 0, LK1 = 0, AESLOT = { moi: 0, hov: 0, hyd: 0, bou: 0, hir: 0, lib: 0, bat: 0 };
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
  'Food store': store('Necker Department Store', ['bakery', 'deli', 'sweets']),
  Gunsmith: store('Necker Department Store', ['guns', 'longg', 'ammo', 'atts']),
  'Armor store': store('Necker Department Store', ['light', 'medium', 'heavy']),
  'Fish market': store('Port Fish Market', ['fishsell', 'tackle']),
  'Hunting camp': store('Hunting camp', ['trap', 'tgrub']),
  'Car dealer': desk('deal'), Workshop: desk('tune'), 'Construction office': desk('build'), 'Gas station': desk('gas'), 'Body shop': desk('pro'), 'Towing company': desk('tow'),
  Hospital: desk('hosp'), Insurance: desk('ins'), 'Aero shop': desk('air'), 'Airport check-in': () => openDesk({}),
  'Fish on the line': () => { FS = { st: 'fight', f: CREEL[0], zp: 30, zh: 34, fp: 44, pr: .55, inZ: true } },
};
let current = 'HUD';
function show(name) {
  paused = chestOpen = wsOpen = false; shopOpen = aptUI = LOAD = FS = held = wsShop = null; PH = 0; pl.hp = 118; msgT = 0; CREEL.splice(0, CREEL.length, ...CATCH);
  current = name; MENUS[name]();
}
buildLook();

function tick() {
  HUDC.width = Math.round(VW * hudS); HUDC.height = Math.round(VH * hudS);
  // a menu that closes itself opens again
  if (current !== 'HUD' && !PH && !menuOn() && !LOAD && !FS) show(current);
}
function paintWorld() { R(g, 0, 0, VW + 1, VH + 1, '#191640') }
function paintHud(W, H) { if (LOAD) drawLoad(W, H); else drawHUD(W, H) }
cv.addEventListener('mousedown', e => {
  if (e.button) return;
  if (paused) menuClick(e); else if (aptUI) uiClick(mx, my); else if (wsOpen) wsClick(wsHit(mx, my)); else if (shopOpen) shopClick(shopHit(mx, my));
  else if (chestOpen) { const h = chestHit(mx, my); if (h === 'close') chestOpen = false; else if (h) clickSlot(h.A, h.i, e.shiftKey) }
});
addEventListener('keydown', e => { if (paused && e.target === cv) menuKey(e.code) });
