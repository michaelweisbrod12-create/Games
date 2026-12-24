// The stage of the Characters mini game: one person, animal or crowd at a time, and stand-ins for what the code asks about.
// Only used here. Nothing in this file goes into the demo.
const SET = { dev: true }, NX0 = 0, inPal = false, FUEL = 100, OW = 1e6, curSec = 0, inside = null, paused = false, MAXHP = 150, WTOP = 5;
const none = () => {}, no = () => false, GH = () => 0;
const pl = { x: 0, y: GY * T, vx: 0, vy: 0, dz: 0, hp: MAXHP, ground: true, face: 1, ang: .05, walk: 0, kick: 0, ads: 0, reloading: 0, hurt: 0, ko: 0, slide: 0, land: 0, limp: 0, dying: 0 };
const START = 2000 * T; x0m = START;

// --- who is in the game. Scenes are numbers in the list that Continuity shares. A passer-by is a number: his look is mkLook(number). ---
const SCENE = POOL.continuity.scenes.map(s => s.name), inScenes = L => L.length === SCENE.length ? 'In every scene' : L.map(i => SCENE[i]).join(', ');
const body = (L, o) => ({ x: START, y: GY * T, vx: 0, vy: 0, dz: 0, hp: 50, mh: 50, face: 1, ang: .35, walk: 0, kick: 0, ground: true, hurt: 0, ko: 0, L, ...o });
const MAIN = [
  ['player', 'The player', 'You', SCENE.map((_, i) => i), () => pl],
  ['police', 'Police officer', 'Walks the wealthy streets', [0, 6, 7, 8, 9, 10, 14, 15, 16], () => body(LKCOP)],
  ['swat', 'Police, special unit', 'Comes when you are badly wanted', [], () => body(LKSW, { sw: 1 })],
  ['sniper', 'Police sniper', 'On the towers downtown', [0], () => body(LKSN, { sn: 1 })],
  ['needle', 'Needle security', 'Guards the Space Needle', [0], () => body(LKPG, { pg: 1 })],
  ['lookout', 'Needle lookout', 'Watches from the Space Needle with a rifle', [0], () => body(LKPN, { pg: 1, sn: 1 })],
  ['watch', 'Village watch', 'Protects the fishing village', [2], () => [0, 1, 2, 3].map(i => body(watchLook(i), { cg: 1 }))],
  ['fisher', 'Fishers', 'Live in the fishing village', [2], () => [0, 1, 2, 3, 4, 5, 6, 7].map(i => body(fisherLook(i), { civ: 1 }))],
  ['trader', 'Camp trader', 'Sells the Hunting Rifle', [23], () => body(hunterLook(0))],
  ['buyer', 'Game buyer', 'Buys what you hunt', [23], () => body(hunterLook(1))],
  ['hunter', 'Hunters', 'Live at the camp', [23], () => [2, 3, 4, 5, 6, 7, 8].map(i => body(hunterLook(i)))],
];
// the opening scene, from the Story chat. It has no place in the game yet, so no scene number
const OPENING = [
  ['uniform', 'You, in uniform', 'On the airship', () => body(uniformLook(), { civ: 1 })],
  ['torn', 'You, after the fall', 'The same uniform, tattered', () => body(uniformLook(1), { civ: 1 })],
  ['captain', 'The captain', 'Commands the airship', () => body(LKCAPT)],
  ['high', 'High-level guards', 'Stand at attention around the captain', () => [0, 1].map(() => body(LKHIGH))],
  ['crew', 'Airship soldiers', 'The ordinary guards on board', () => [0, 1].map(() => body(LKCREW))],
  ['deck', 'Deckhand', 'Works on the airship', () => body(LKDECK, { civ: 1 })],
  ['gundeck', 'Gun deck crew', 'Gunner, loader, mechanic, medic, deckhand', () => [0, 1, 2, 3, 4, 5, 6, 7, 8, 9].map(i => body(deckLook(i), { civ: 1 }))],
  ['boarder', 'Rebel boarders', 'Come off the transport and storm the deck', () => [0, 1, 2, 3, 4, 5].map(i => body(boardLook(i)))],
  ['rebel', 'Rebel pilots', 'Attack the airship', () => [0, 1, 2, 3, 4, 5].map(i => body(rebelLook(i), { civ: 1 }))],
  ['friend', 'The friend', 'Who it is is not decided yet', () => body(LKFRND, { civ: 1 })],
];
const BEASTS = [['hare', 'Hare'], ['fox', 'Fox'], ['wolf', 'Wolf'], ['bear', 'Bear'], ['hollow', 'The Hollow']];
// shopkeepers in the order of the demo: scene, then the shops. The look follows from the place in this list (see LKCOP+2 in places.js).
const SHOPS = [[0, 'Necker Department Store*4|Bonnet Pharmacy|Rochat Chocolates|Leman Fuel|Bonnet Tobacco & Data|Favre Engineering|Mercier Gunsmith|Lake Tavern|Port Fish Market'], [2, 'Castle Workshop'], [3, 'The Rat Bar|The Last Glass|Zinc 404|Leman Fuel|Pawn Shop|Bridge Bar'], [4, "The Hole|Big Louie's|The Drunkard|Last Chance|Dockside Bar"], [5, 'The Cellar|No Way Out'], [10, 'Geneva City Hospital|Second Life Insurance|Leman Pro Body Shop|Leman Motors|Rochat Construction'], [11, 'Dead Neon|Volta Tuning|Leman Fuel|The Rusty Nail|Ghost Towing'], [12, 'Leman Fuel'], [14, 'Rhone Fashion House|Rhone Pharmacy|Sweet Alps|Rhone Bakery'], [15, 'Carouge Food Hall|The Old Tram|Carouge Gunsmith|Corner Kiosk|Toolbox Engineering'], [16, 'Night Shift|Second Hand Depot|Leman Fuel|Dock Pharmacy|The Turbine'], [17, 'Aigle Wine Cellar|Leman Fuel|The Vineyard Inn'], [18, 'The Pilgrim|Leman Fuel|Abbey Pharmacy'], [19, 'Saillon Outdoor|Leman Fuel|The Hot Spring'], [20, 'Sion Food Market|Valais Pharmacy|Leman Fuel|Alpine Gunsmith|The Marmot|Matter Chocolate|Summit Armor'], [21, 'The Old Press|Old Town Toolshop']];
const keeperLook = i => Object.assign(mkLook(i + 200), { coat: 0, top: ['vest', 'suit', 'neon'][i % 3] });
// passers-by: scene, how many, and how they dress. punk, rich and calm are copies: the real ones are in places.js (mkCiv+2), change both.
const PAQ = ['#ff2f8a', '#c03aff', '#ff4a3a', '#2affc0', '#ffa83a', '#38e8ff'];
const punk = i => ({ coat: i % 3 === 0 ? 1 : 0, top: ['neon', 'vest', 'shirt'][i % 3], tc: ['#1c1c26', '#3a1c2c', '#26203a', '#2c2c2c'][i % 4], neon: PAQ[i % 6], vis: PAQ[(i + 2) % 6] });
const rich = i => ({ coat: 1, top: 'suit', tc: ['#1a1c2c', '#4a1a34', '#20304a', '#e8e4f0'][i % 4], in: '#ffffff', neon: '#ffcf5a', hat: null });
const calm = i => ({ coat: 0, top: 'shirt', tc: ['#e8e4f4', '#c8d8f0', '#f0d8e0'][i % 3], tr: ['#5a5f80', '#d8d4e4'][i % 2], neon: '#ffffff', hat: null });
const only = (n, f, rest = () => null) => i => i % n ? f(i) : rest(i);
const CROWD = [[0, 34, () => null], [3, 16, punk], [4, 12, punk], [5, 7, punk], [6, 13, rich], [7, 13, only(2, rich)], [8, 12, i => i % 3 ? null : rich(i)], [9, 7, calm], [10, 10, only(2, rich)], [11, 11, punk], [14, 12, only(3, rich)], [15, 11, i => i % 3 ? null : punk(i)], [16, 8, only(2, punk)], [17, 6, only(2, calm)], [18, 6, i => i % 2 ? null : calm(i)], [19, 5, only(2, calm)], [20, 14, only(3, calm, rich)], [21, 7, only(2, calm)], [12, 7, calm], [13, 11, only(3, calm, rich)]];

function castList() {
  buildLook();
  const L = MAIN.map(([id, name, role, scenes, make]) => ({ group: 'Main cast', id, name, role, scenes, make })); let i = 0;
  for (const [id, name, role, make] of OPENING) L.push({ group: 'Opening scene', id, name, role, scenes: [], make });
  for (const [id, name] of BEASTS) L.push({ group: 'Animals', id, name, role: 'Lives in the forest', scenes: [24], beast: 1, make: () => body(null, { k: id, st: 'idle' }) });
  const by = new Map(); for (const [s, names] of SHOPS) for (const q of names.split('|')) { const [n, k = 1] = q.split('*'); for (let j = 0; j < +k; j++) { const v = by.get(n) || { group: 'Shopkeepers', id: 'keep-' + by.size, name: n, role: 'Shopkeeper', scenes: [], look: [] }; by.set(n, v); if (!v.scenes.includes(s)) v.scenes.push(s); v.look.push(i++) } }
  for (const v of by.values()) L.push({ ...v, make: () => v.look.map(i => body(keeperLook(i), { civ: 1 })) });
  let n = 0; for (const [s, k, dress] of CROWD) { const n0 = n; n += k; L.push({ group: 'People on the street', id: 'folk-' + s, name: 'People of ' + SCENE[s], role: k + ' passers-by', scenes: [s], make: () => Array.from({ length: k }, (_, i) => body(Object.assign(mkLook(n0 + i + 3), dress(i) || {}), { civ: 1 })) }) }
  return L;
}

// --- the stage ---
let shown = [], cur = null, walking = false, armor = '', facing = 1;
const wear = L => L && (armor ? { ...L, arm: { head: armor, chest: armor, legs: armor, boots: armor } } : L);
function show(q) {
  cur = q; shown = [].concat(q.make()); const n = shown.length, gap = q.beast ? 60 : n > 1 ? 24 : 0; for (const k in GEAR) GEAR[k] = armor || null; buildLook();
  shown.forEach((o, i) => { o.x = START + (i - (n - 1) / 2) * gap; o.look = o.L; o.rp = null; if (!q.beast) o.L = o.lk = wear(o.look); if (!q.beast && !o.civ) o.hu = 1 }); zoom = zoomTo = Math.min(1.4, Math.max(q.id === 'hollow' ? .4 : .28, n * gap / VW + (n > 1 ? .1 : 0)));
}
const drawOne = o => cur.beast ? drawBeast(o) : o === pl ? drawPlayer() : (o.civ ? drawCiv : drawCop)(o);
function tick(dt) {
  const v = walking ? cur.beast ? 60 : 55 : 0; for (const o of shown) { o.face = facing; o.ang = facing > 0 ? .35 : Math.PI - .35; o.vx = v * facing; o.walk += v * dt / (cur.beast ? 1 : 7.5) * (cur.beast ? .1 : 1) }
  VWz = Math.ceil(VW * zoom); VHz = Math.ceil(VH * zoom); camX = Math.round(START - VWz / 2); camY = Math.round(GY * T - VHz * .8);
}
function paintWorld() { paintGround(false); for (const o of shown) drawOne(o) }
function paintHud() {}

// one picture of the first of them, standing, as the list shows it
function portrait(q, w = 40, h = 44, fy = 41) {
  const o = [].concat(q.make())[0], c = document.createElement('canvas'), G0 = g, X0 = camX, Y0 = camY; if (q.id === 'hollow') { w = 56; h = 62; fy = 58 } else if (q.beast) { w = 58; h = 40; fy = 36 } c.width = w; c.height = h; g = c.getContext('2d'); g.imageSmoothingEnabled = false;
  const was = cur; cur = q; camX = Math.round(o.x) - (w >> 1); camY = Math.round(o.y) - fy; const keep = { vx: o.vx, face: o.face, walk: o.walk }; if (!o.civ && o.L) { o.hu = 1; o.lk = o.L } Object.assign(o, { vx: 0, face: 1, rp: null }); drawOne(o); Object.assign(o, keep, { rp: null }); g = G0; camX = X0; camY = Y0; cur = was; return c.toDataURL();
}
// --- what Characters shares with the other apps (apps/pool/characters.json): the player in his standard clothes, heads, and the main cast ---
function SHARE() {
  const keep = armor; armor = ''; show(CASTL[0]); const W = 40, sheet = document.createElement('canvas'), G0 = g; sheet.width = W * 9; sheet.height = W; const k = sheet.getContext('2d'); let id = 0;
  for (let i = 0; i < 9; i++) { const c = document.createElement('canvas'); c.width = c.height = W; g = c.getContext('2d'); const X0 = camX, Y0 = camY; camX = START - 20; camY = GY * T - 36; Object.assign(pl, { x: START, face: 1, ang: .05, vx: i ? 78 : 0, walk: i ? (i - 1) / 8 * Math.PI * 2 : 0, rp: null }); drawPlayer(); k.drawImage(c, i * W, 0); g = G0; camX = X0; camY = Y0 }
  pl.vx = pl.walk = 0; pl.rp = null; const heads = document.createElement('canvas'), L = [MYL, ...Array.from({ length: 8 }, (_, i) => mkLook(i)), LKCOP, LKCREW, rebelLook(0), rebelLook(1), rebelLook(2)]; heads.width = 20 * L.length; heads.height = 14; L.forEach((l, i) => heads.getContext('2d').drawImage(headPart(l), i * 20, 0));
  const cast = CASTL.filter(q => q.group === 'Main cast' || q.group === 'Opening scene' || q.beast).map(q => ({ id: q.id, name: q.name, role: q.role, scenes: q.scenes.length === SCENE.length ? 'all' : q.scenes, picture: portrait(q) })); armor = keep; show(CASTL[0]);
  return { player: { img: sheet.toDataURL(), w: W, h: W, footX: 20, footY: 36, stand: 0, walk: [1, 2, 3, 4, 5, 6, 7, 8] }, heads: { img: heads.toDataURL(), w: 20, h: 14, list: ['player', ...Array.from({ length: 8 }, (_, i) => 'passer-by ' + (i + 1)), 'police officer', 'airship soldier', 'rebel pilot 1', 'rebel pilot 2', 'rebel pilot 3'] }, cast };
}
