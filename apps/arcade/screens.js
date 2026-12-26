// Everything that is read, not played: joining, choosing how you look, the map, health and guns, who won.
// Measured in units of 480 by 270, whatever the size of the window.
const UW = 480, UH = 270;
const say = (s, x, y, col = '#ffffff', sc = 1, al = 0) => { s = String(s); const w = pfw1(s) * sc, X = x - (al === 1 ? w / 2 : al === 2 ? w : 0); ptxt(g, s, X + sc, y + sc, '#07060f', sc); ptxt(g, s, X, y, col, sc); return w };
const pfw1 = s => { let w = 0; for (const c of s.toUpperCase()) w += c === ' ' ? 3 : PFW[c] ? PFW[c][0].length + 1 : 4; return w - 1 };
const pane = (x, y, w, h, col = '#4a4585', a = .9) => { g.globalAlpha = a; R(g, x, y, w, h, '#0f0c22'); g.globalAlpha = 1; R(g, x, y, w, 1, col); R(g, x, y + h - 1, w, 1, col); R(g, x, y, 1, h, col); R(g, x + w - 1, y, 1, h, col) };
const PADC = { A: '#3ad070', B: '#ff4a5a', X: '#3f8cff', Y: '#ffc02e' };
// a button of the controller, then what it does
function key(b, s, x, y, col = '#e6ecff') { if (PADC[b]) { disc(g, x + 4, y + 2, 5, '#07060f'); disc(g, x + 4, y + 2, 4, PADC[b]); ptxt(g, b, x + 3, y, '#0b0918'); x += 12 } else { const w = pfw1(b) + 5; R(g, x, y - 3, w, 11, '#e6ecff'); ptxt(g, b, x + 3, y, '#0b0918'); x += w + 4 } say(s, x, y, col); return x + pfw1(s) + 12 }
const keysW = L => L.reduce((n, [b, s]) => n + (PADC[b] ? 12 : pfw1(b) + 9) + pfw1(s) + 12, -12);
const keyRow = (L, y) => { let x = UW / 2 - keysW(L) / 2; for (const [b, s] of L) x = key(b, s, x, y) };
const arrow = (x, y, d, col) => { for (let i = 0; i < 4; i++) R(g, x + (d > 0 ? i : 3 - i), y + i - 0, 1, 7 - i * 2, col) };

// --- choosing how you look: [name on the left, which setting, how many, what it is called] ---
const ROWS = [['SKIN', 'sk', 5, i => SKINN[i]], ['HAIR', 'hs', HAIRL.length, i => HAIRL[i]], ['HAIR COLOR', 'hc', HAIRCL.length, i => HAIRCL[i]], ['EYES', 'eye', EYEC.length, i => ['DARK', 'BLUE', 'GREEN', 'RED', 'CYBER'][i]], ['FACE', 'face', 3, i => FACEL[i]], ['HEAD', 'hat', HATL.length + 1, i => HATLN[i] || 'HELMET'], ['TOP', 'top', TOPS.length, i => TOPN[i]], ['TOP COLOR', 'tc', TOPC.length, i => COLN[i]], ['COAT', 'coat', 2, i => i ? 'LONG' : 'NONE'], ['TROUSERS', 'tr', TRSC.length, i => TRN[i]], ['SHOES', 'shoe', SHOEC.length, i => SHN[i]], ['LIGHTS', 'neon', NEONC.length, i => NEN[i]], ['ARMOR', 'arm', ARMS.length, i => ARMS[i] || 'NONE']];
const anyLook = () => Object.fromEntries(ROWS.map(([, k, n]) => [k, Math.random() * n | 0]));
const okLook = c => c && ROWS.every(([, k, n]) => Number.isInteger(c[k]) && c[k] >= 0 && c[k] < n);
function drawBody(L, x, y, sc, o = {}) { // a standing body at a place of the screen
  const b = Object.assign({ x: 0, y: 0, face: 1, ang: 0, ground: true, walk: 0, ox: x, rt: t - .2 }, o), G = g, X = camX, Y = camY; if (o.keep) Object.assign(b, o.keep); pl = b; g = BODY.getContext('2d'); camX = camY = 0; drawRig(b, L, { ...(o.gun ? { gun: o.gun } : {}), ...(o.knife ? { knife: o.knife } : {}), a: 0, noShadow: 1 }); g = G; camX = X; camY = Y;
  g.save(); g.translate(x, y); g.scale(sc, sc); g.drawImage(RB, -ROX, -ROY); g.restore();
}
const BODY = canvas(8, 8);

function titleBar(s, sub) { say(s, UW / 2, 10, '#ffffff', 3, 1); if (sub) say(sub, UW / 2, 30, '#8ff0ff', 1, 1) }
// every controller the browser reports, lit while one of its buttons is held: shows at once whether a missing one is seen at all
function padRow() {
  const L = [...DEV.values()].filter(d => d.id !== 'keys' && d.on); if (!L.length) return; const W1 = 74, x0 = UW / 2 - (L.length * W1 + 62) / 2; say(L.length + ' FOUND', x0 + 20, 30, '#8ff0ff');
  L.forEach((d, i) => { const s = SLOT.find(s => s && s.dev === d), x = x0 + 62 + i * W1, lit = d.now.any > 0; R(g, x, 28, W1 - 4, 10, lit ? '#ffffff' : s ? s.col : '#2d2856'); ptxt(g, s ? `PAD ${i + 1}: PLAYER ${s.slot + 1}` : `PAD ${i + 1}: PRESS A`, x + 4, 30, lit || s ? '#0b0918' : '#e6ecff') });
}
function drawJoin() {
  titleBar('SEATTLE ARCADE', lastPads ? '' : 'PRESS ANY BUTTON ON A CONTROLLER TO WAKE IT');
  for (let i = 0; i < 4; i++) { const p = SLOT[i], x = 8 + i * 117, y = 42, w = 113, h = 206, c = PCOL[i]; pane(x, y, w, h, p ? c : '#3a3568', p ? .9 : .7);
    if (!p) { say('PLAYER ' + (i + 1), x + w / 2, y + 8, '#7d78a8', 1, 1); const b = .6 + .4 * Math.sin(t * 4); g.globalAlpha = b; disc(g, x + w / 2, y + 92, 13, '#07060f'); disc(g, x + w / 2, y + 92, 11, PADC.A); ptxt(g, 'A', x + w / 2 - 3, y + 87, '#0b0918', 2); g.globalAlpha = 1; say('PRESS A TO JOIN', x + w / 2, y + 114, '#e6ecff', 1, 1); if (!SLOT.some(q => q && q.dev.id === 'keys') && i === SLOT.findIndex(q => !q)) say('KEYBOARD: ENTER', x + w / 2, y + 126, '#7d78a8', 1, 1); continue }
    R(g, x + 1, y + 1, w - 2, 12, c); ptxt(g, 'PLAYER ' + (i + 1), x + 5, y + 4, '#0b0918'); if (p.dev.id === 'keys') { ptxt(g, 'KEYBOARD', x + w - 36, y + 4, '#0b0918') }
    g.globalAlpha = .35; g.drawImage(gspr(c), x + 14, y + 12, 85, 60); g.globalAlpha = 1; R(g, x + 26, y + 71, 61, 1, c); drawBody(p.L, x + w / 2 - 4, y + 71, 1.6, { gun: gunSpec(gunGrid(0)) });
    ROWS.forEach(([n, k, , f], r) => { const Y = y + 77 + r * 9, on = !p.ready && p.row === r; if (on) R(g, x + 2, Y - 2, w - 4, 9, shade(c, -130)); say(n, x + 6, Y, on ? '#ffffff' : '#9a95c8'); const s = String(f(p.cfg[k])).toUpperCase(); say(s, x + w - 10, Y, on ? '#ffffff' : '#c8d0f8', 1, 2); if (on) { arrow(x + w - 7, Y - 1, 1, c); arrow(x + w - 17 - pfw1(s), Y - 1, -1, c) } });
    if (p.ready) { g.globalAlpha = .82; R(g, x + 2, y + 118, w - 4, 26, c); g.globalAlpha = 1; ptxt(g, 'READY', x + w / 2 - 19, y + 126, '#0b0918', 2) }
  }
  padRow(); const J = SLOT.filter(Boolean), all = J.length && J.every(p => p.ready); keyRow(all ? [['A', 'CHOOSE THE MAP'], ['B', 'CHANGE YOUR LOOK']] : [['A', 'READY'], ['Y', 'SURPRISE ME'], ['B', 'LEAVE']], 256);
}
const CHOICES = () => [...MAPS.map(m => [m.name, m.note]), ['ALL MAPS', mode().on ? 'NEW EVERY 3 MINUTES' : 'NEW EVERY MATCH']];
function drawPick() {
  titleBar('CHOOSE THE MAP'); const C = CHOICES(), S = GAME.set, w = 108, h = 66;
  C.forEach(([n, note], i) => { const up = i < 4, cnt = up ? 4 : C.length - 4, x = UW / 2 - (cnt * 116 - 8) / 2 + (up ? i : i - 4) * 116, y = up ? 33 : 104, on = S.map === i, sel = GAME.row === 0; pane(x, y, w, h, on ? '#ffffff' : '#3a3568'); if (on && sel) for (const [a, b, c, d] of [[-2, -2, w + 4, 2], [-2, h, w + 4, 2], [-2, 0, 2, h], [w, 0, 2, h]]) R(g, x + a, y + b, c, d, '#38e8ff');
    g.imageSmoothingEnabled = true; if (i < MAPS.length) g.drawImage(thumb(i), 40, 90, 400, 180, x + 2, y + 2, 104, 46.8); else { const k = MAPS.length, q = 104 / k; for (let j = 0; j < k; j++) g.drawImage(thumb(j), 200, 90, 180 * q / 46.8, 180, x + 2 + j * q, y + 2, q, 46.8) } g.imageSmoothingEnabled = false; if (!on) { g.globalAlpha = .4; R(g, x + 1, y + 1, 106, 48, '#0b0918'); g.globalAlpha = 1 }
    say(n, x + w / 2, y + 51, on ? '#ffffff' : '#c8d0f8', 1, 1); say(note, x + w / 2, y + 59, on ? '#8ff0ff' : '#7d78a8', 1, 1) });
  pane(24, 174, 432, 70, '#3a3568', .86); const n = SLOT.filter(Boolean).length; [['GAME', MODES[S.mode].name], ['BOTS', n === 4 ? 'NO ROOM' : S.bots], ['BOT SKILL', SKILL[S.skill].name]].forEach(([a, b], i) => { const x = [40, 190, 312][i], v = [76, 62, 82][i], y = 181, on = GAME.row === i + 1; if (on) { R(g, x - 6, y - 3, v + 48, 11, '#2a2656'); arrow(x + v - 36, y - 1, -1, '#38e8ff'); arrow(x + v + 34, y - 1, 1, '#38e8ff') } say(a, x, y, on ? '#ffffff' : '#9a95c8'); say(b, x + v + 1, y, on ? '#ffffff' : '#c8d0f8', 1, 1) });
  const M = mode(); say(M.rounds ? `LAST ONE STANDING GETS A POINT. ${M.points} POINTS WIN A ROUND, ${M.rounds} ROUNDS WIN THE GAME` : M.on ? `YOU KEEP COMING BACK. ${M.up} KILLS: NEXT GUN. ${M.down} DEATHS WITHOUT A KILL: ONE GUN BACK` : 'LAST ONE STANDING WINS THE MATCH AND GOES UP ONE GUN', UW / 2, 196, '#e6ecff', 1, 1); if (M.rounds) { const p = gunPic(0); g.drawImage(p, 0, 0, p.width, p.height, 62, 208, p.width * 2, p.height * 2); say(LADDER[0].name, 128, 209, '#ffc02e'); say('EVERYBODY STARTS WITH IT. IT IS NOT VERY ACCURATE', 128, 219, '#c8d0f8'); say(`WHO DOES NOT WIN THE ROUND CHOOSES 1 OF ${M.cards} UPGRADES. THERE ARE ${UPGRADES.length}`, 128, 229, '#8ff0ff') } else if (M.on) LADDER.forEach((q, i) => { const p = gunPic(i), x = 68 + i % 5 * 86, y = 215 + (i / 5 | 0) * 17; say(i + 1, x - 26, y - 2, '#ffc02e', 1, 1); g.drawImage(p, x - (p.width >> 1), y - (p.height >> 1)) }); else LADDER.forEach((q, i) => { const p = gunPic(i), x = 72 + i * 84; say(i + 1, x - 34, 210, '#ffc02e', 2); g.drawImage(p, x - (p.width >> 1) + 4, 216 - (p.height >> 1)); say(q.name, x, 231, '#c8d0f8', 1, 1) });
  keyRow(GAME.carry || M.rounds ? [['A', 'START'], ['B', 'BACK']] : [['A', 'START'], ['Y', 'OTHER GUNS'], ['B', 'BACK']], 251); if (n < 4) say('MORE PLAYERS: PRESS ANY BUTTON ON THEIR CONTROLLER', UW / 2, 263, '#8ff0ff', 1, 1);
}
// the small pictures of the maps. All are drawn while the game loads: drawing one builds its whole map, which would stop the menu and change the place behind it
const THUMB = [], thumbs = () => { const m = MAP; MAPS.forEach((q, i) => thumb(i)); loadMap(m) };
function thumb(i) { if (THUMB[i]) return THUMB[i]; const q = [zoom, VWz, VHz, camX, camY, g]; loadMap(MAPS[i]); const c = canvas(480, 270); zoom = ZMAX; VWz = W; VHz = H; camX = camY = 0; const big = canvas(W, H); g = big.getContext('2d'); paintSky(W, H); paintPlace(W, H, thingEnts()); const x = c.getContext('2d'); x.imageSmoothingEnabled = true; x.imageSmoothingQuality = 'high'; x.drawImage(big, 0, 0, 480, 270); [zoom, VWz, VHz, camX, camY, g] = q; return THUMB[i] = c }

// --- during a match ---
function drawTags() { // above everybody's head, always the same size however far the camera is away
  const k = UW / VWz; for (const f of F) { if (f.dead) continue; const x = (f.x - camX) * k, y = (f.y + f.dz - camY - (tall(f) + 10)) * k - 9, w = 18; R(g, x - w / 2 - 1, y + 5, w + 2, 4, '#07060f'); R(g, x - w / 2, y + 6, w * clamp(f.shown / f.max, 0, 1), 2, '#ffffff'); R(g, x - w / 2, y + 6, w * clamp(f.hp / f.max, 0, 1), 2, f.hp < f.max * .3 ? '#ff4a5a' : f.col); say(f.p.name, x, y - 2, f.col, 1, 1);
    if (f.reloading > 0) { R(g, x - 7, y + 10, 14, 1, '#07060f'); R(g, x - 7, y + 10, 14 * (1 - f.reloading / gunOf(f).reload), 1, '#ffffff') } }
}
function ladderRow(p, x, y, wide, big) {
  if (mode().rounds) { const n = mode().rounds, w = wide / n, h = big ? 15 : 3; for (let i = 0; i < n; i++) { const X = x + i * w, u = i < p.rounds ? 1 : i === p.rounds && !(GAME.took && GAME.state === 'won' && p === GAME.winner) ? p.points / mode().points : 0; R(g, X, y, w - 2, h, '#2d2856'); R(g, X, y, (w - 2) * u, h, u < 1 ? shade(p.col, -90) : p.col); if (big && u === 1) ptxt(g, String(i + 1), X + w / 2 - 3, y + 5, '#0b0918') } return }
  const n = LADDER.length, gap = wide / n; for (let i = 0; i < n; i++) { const on = i === p.level, done = i < p.level, q = gunPic(i), X = x + i * gap; R(g, X, y, gap - 2, big ? 15 : 2, on ? p.col : done ? shade(p.col, -110) : '#2d2856'); if (big) { g.globalAlpha = on ? 1 : done ? .5 : .35; g.drawImage(q, Math.round(X + (gap - 2 - q.width) / 2), Math.round(y + 7.5 - q.height / 2)); g.globalAlpha = 1 } } }
function drawHud() {
  const L = GAME.players, w = 106, x0 = UW / 2 - (L.length * (w + 6) - 6) / 2;
  L.forEach((p, i) => { const f = F.find(q => q.p === p), x = Math.round(x0 + i * (w + 6)), y = 4; if (!f) return; pane(x, y, w, 25, f.dead ? '#3a3568' : p.col, .78); if (f.dead) g.globalAlpha = .4; R(g, x + 1, y + 1, 17, 11, p.col); ptxt(g, p.name.replace('BOT ', 'B'), x + 6, y + 4, '#0b0918');
    R(g, x + 21, y + 4, w - 25, 5, '#231f4a'); R(g, x + 21, y + 4, (w - 25) * clamp(f.shown / f.max, 0, 1), 5, '#ffffff'); R(g, x + 21, y + 4, (w - 25) * clamp(f.hp / f.max, 0, 1), 5, f.hp < f.max * .3 ? '#ff4a5a' : p.col);
    const q = gunPic(p.level); g.drawImage(q, x + 5, y + 17 - (q.height >> 1)); const W1 = gunOfP(p); say(f.dead ? mode().on ? 'BACK IN ' + Math.max(1, Math.ceil(mode().respawn - f.dt)) : 'OUT' : W1.knife ? 'KNIFE' : f.reloading > 0 ? 'RELOADING' : `${f.mag}/${W1.mag}`, x + w - 5, y + 13, '#e6ecff', 1, 2); ladderRow(p, x + 36, y + 21 - (mode().rounds ? 1 : 0), 67); if (f.armor > 0) R(g, x + 21, y + 2, (w - 25) * Math.min(1, f.armor / 80), 2, '#8ad0ff'); if (mode().on) for (let k = 0; k < 3; k++) { R(g, x + 38 + k * 5, y + 13, 4, 4, k < p.got ? '#ffffff' : '#2d2856'); if (k < p.fallen) R(g, x + 38 + k * 5, y + 18, 4, 1, '#ff4a5a') } g.globalAlpha = 1 });
  drawTags(); const s = GAME;
  if (s.paused) return; if (s.state === 'ready') { say(mode().rounds ? 'ROUND ' + s.round : mode().on ? MAP.name : 'MATCH ' + s.match, UW / 2, 92, '#8ff0ff', 2, 1); if (mode().rounds) { say(`LAST ONE STANDING GETS A POINT. ${mode().points} POINTS WIN THE ROUND`, UW / 2, 236, '#ffffff', 1, 1); say('AIM CLOSELY AND STAND STILL TO HIT', UW / 2, 248, '#8ff0ff', 1, 1) } else if (mode().on) { say(`${mode().up} KILLS: NEXT GUN. ${mode().down} DEATHS WITHOUT A KILL: ONE GUN BACK. ${mode().up} KILLS WITH THE KNIFE WIN THE GAME`, UW / 2, 236, '#ffffff', 1, 1); say('A JUMPS UP THROUGH A HATCH, B AND A TOGETHER DROP DOWN', UW / 2, 248, '#8ff0ff', 1, 1) } else if (s.match < 3) { say('STICK UP AND DOWN: STEP TO THE WALL OR THE CAMERA TO DODGE A SHOT', UW / 2, 236, '#ffffff', 1, 1); say('A JUMPS UP THROUGH A HATCH, B AND A TOGETHER DROP DOWN', UW / 2, 248, '#8ff0ff', 1, 1) } const n = Math.ceil(s.time / (RULE.countdown / 3)); say(n, UW / 2, 112, '#ffffff', 6, 1) } else if (s.state === 'fight' && s.clock < .8) say('FIGHT', UW / 2, 110, '#ffffff', 6, 1);
  if (s.late) say('NEW PLAYER COMES IN AFTER THIS MATCH', UW / 2, 252, (t * 3 | 0) % 2 ? '#8ff0ff' : '#ffffff', 1, 1);
  if (s.state === 'fight' && mode().on) { const left = Math.ceil(mode().newMap - s.clock); if (s.set.map === MAPS.length && left <= 10) say('NEW MAP IN ' + left, UW / 2, 36, '#ffc02e', 1, 1) } else if (s.state === 'fight') { const left = Math.ceil(RULE.hurry - s.clock); if (left <= 0) say('SUDDEN DEATH: EVERYBODY LOSES HEALTH', UW / 2, 36, (t * 4 | 0) % 2 ? '#ff4a5a' : '#ffffff', 1, 1); else if (left <= 15) say(left, UW / 2, 34, '#ffc02e', 2, 1) }
}
function drawResult() {
  drawHud(); const p = GAME.winner, k = clamp((GAME.after - GAME.time) * 3 - 2.2, 0, 1); if (k <= 0) return; const L = GAME.players, h = 62 + L.length * 21, y = 134 - h / 2; g.globalAlpha = k; pane(80, y, 320, h, p ? p.col : '#4a4585', .92 * k); g.globalAlpha = 1;
  say(p ? p.name + (GAME.won ? ' WINS THE GAME' : mode().rounds ? GAME.took ? ' WINS THE ROUND' : ' GETS A POINT' : ' WINS THE MATCH') : 'NOBODY IS LEFT', 240, y + 9, p ? p.col : '#ffffff', 3, 1); say(mode().rounds ? GAME.won ? `FIRST TO ${mode().rounds} ROUNDS` : GAME.took ? 'EVERYBODY ELSE CHOOSES AN UPGRADE' : p ? `${mode().points} POINTS WIN THE ROUND` : 'NO POINT' : GAME.won ? 'FINISHED WITH THE KNIFE' : p ? 'UP TO ' + LADDER[p.level].name : 'NO ONE GOES UP', 240, y + 30, '#ffffff', 1, 1);
  L.forEach((q, i) => { const Y = y + 42 + i * 21; say(q.name, 92, Y + 5, q.col, 1); ladderRow(q, 124, Y, 265, 1); const e = 265 / LADDER.length; if (!mode().rounds && q === p && (t * 5 | 0) % 2) { R(g, 124 + q.level * e, Y - 1, e - 2, 1, '#ffffff'); R(g, 124 + q.level * e, Y + 15, e - 2, 1, '#ffffff') } });
}
// ROUNDS: everybody who did not win the round takes one of the cards
function drawUpgrades() {
  g.globalAlpha = .72; R(g, 0, 0, UW, UH, '#0b0918'); g.globalAlpha = 1; const L = GAME.pick, cw = 144, x0 = UW / 2 - (L.length * (cw + 8) - 8) / 2; titleBar('CHOOSE AN UPGRADE', `${GAME.winner.name} WON THE ROUND AND KEEPS WHAT THEY HAVE`);
  L.forEach((q, i) => { const x = x0 + i * (cw + 8), c = q.p.col; R(g, x, 42, cw, 12, c); ptxt(g, q.p.name, x + 5, 45, '#0b0918'); const r = q.p.rounds + (q.p.rounds === 1 ? ' ROUND' : ' ROUNDS'); ptxt(g, r, x + cw - pfw1(r) - 5, 45, '#0b0918');
    q.cards.forEach((k, j) => { const [n, good, bad] = UPGRADES[k], y = 58 + j * 44, on = q.at === j; if (q.done && !on) g.globalAlpha = .3; pane(x, y, cw, 40, on ? c : '#3a3568', .92 * g.globalAlpha); if (q.done && !on) g.globalAlpha = .3; if (on) R(g, x + 1, y + 1, 3, 38, c); if (on && q.done) { R(g, x + 1, y + 1, cw - 2, 11, c) } if (on && q.done) ptxt(g, n, x + 9, y + 4, '#0b0918'); else say(n, x + 9, y + 5, on ? '#ffffff' : '#c8d0f8'); say(good, x + 9, y + 17, '#5cf07a'); if (bad) say(bad, x + 9, y + 28, '#ff6a70'); g.globalAlpha = 1 });
    const had = q.p.ups.slice(0, q.done ? -1 : undefined).map(k => UPGRADES[k][0]); had.slice(-6).forEach((n, j) => say(n, x + 5, 194 + j * 8, '#7d78a8')) });
  const left = Math.ceil(GAME.time); keyRow([['A', 'TAKE IT']], 252); if (left <= 10) say(left, UW - 24, 250, '#ffc02e', 2);
}
function drawChamp() {
  g.globalAlpha = .72; R(g, 0, 0, UW, UH, '#0b0918'); g.globalAlpha = 1; const p = GAME.winner, L = [...GAME.players].sort((a, b) => (b === p) - (a === p) || b.level - a.level || b.rounds - a.rounds || b.kills - a.kills);
  for (let i = 0; i < 70; i++) { const x = (hsh(i, 1, 5) % 480 + Math.sin(t * 2 + i) * 6), y = (hsh(i, 2, 5) % 270 + t * (24 + i % 30)) % 270; R(g, x, y, 2, 3, PCOL[i % 4]) } g.globalAlpha = .6; g.drawImage(gspr(p.col), 120, 20, 240, 200); g.globalAlpha = 1;
  say(p.name + ' WINS THE GAME', 240, 18, p.col, 4, 1); say(mode().rounds ? `FIRST TO ${mode().rounds} ROUNDS` : `ALL ${LADDER.length} LEVELS, FINISHED WITH THE KNIFE`, 240, 44, '#ffffff', 1, 1);
  const X = [240, 130, 350, 420], TOP = [176, 192, 200, 206]; L.forEach((q, i) => { const w = i ? 58 : 74, x = X[i], y = TOP[i]; R(g, x - w / 2, y, w, 232 - y, '#1c1838'); R(g, x - w / 2, y, w, 2, q.col); say(q.name, x, y + 7, q.col, i ? 1 : 2, 1); say(mode().rounds ? q.rounds + ' ROUNDS' : mode().on ? 'LEVEL ' + (q.level + 1) : `${q.wins} WON`, x, y + (i ? 16 : 22), '#c8d0f8', 1, 1); say(`${q.kills} KNOCKED OUT`, x, y + (i ? 24 : 31), '#9a95c8', 1, 1); drawBody(q.L, x, y, i ? 1.6 : 3.2, i ? { face: 1 } : mode().rounds ? { gun: gunSpec(gunGrid(0)) } : { knife: KNIFE(), ground: true }) });
  keyRow([['A', 'PLAY AGAIN'], ['B', 'CHANGE PLAYERS']], 252);
}
function drawPause() { g.globalAlpha = .8; R(g, 0, 0, UW, UH, '#0b0918'); g.globalAlpha = 1; say(GAME.lost ? 'CONTROLLER LOST' : 'PAUSED', 240, 70, '#ffffff', 4, 1); if (GAME.lost) say(`TURN ON THE CONTROLLER OF ${GAME.lost}`, 240, 98, '#ffc02e', 1, 1);
  const K = SLOT.some(p => p && p.dev.id === 'keys'), L = [['LEFT STICK', 'WALK, RUN, UP AND DOWN: TO THE WALL OR THE CAMERA'], ['RIGHT STICK', 'AIM'], ['RT', 'FIRE OR STAB. A KNIFE BLOCKS AT THE HEIGHT YOU AIM AT'], ['LT', 'AIM CLOSELY'], ['A', 'JUMP'], ['B', 'DUCK, SLIDE WHILE RUNNING, WITH A: DROP DOWN'], ['X', 'RELOAD']]; L.forEach(([a, b], i) => key(a, b, 150, 116 + i * 14)); if (K) say('KEYBOARD: A D WALK, SPACE JUMP, C DUCK, R RELOAD, MOUSE AIM AND FIRE, RIGHT CLICK AIM CLOSELY', 240, 222, '#9a95c8', 1, 1); keyRow([['START', 'GO ON'], ['Y', 'END THE GAME']], 244) }
