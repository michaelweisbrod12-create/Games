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
const CHOICES = () => [...MAPS.map(m => [m.name, m.note]), ['ALL THREE', 'A NEW MAP EVERY MATCH']];
function drawPick() {
  titleBar('CHOOSE THE MAP'); pane(24, 142, 432, 96, '#3a3568', .86); const C = CHOICES(), S = GAME.set;
  C.forEach(([n, note], i) => { const x = 12 + i * 116, y = 44, on = S.map === i, sel = GAME.row === 0; pane(x, y, 108, 92, on ? '#ffffff' : '#3a3568'); if (on && sel) { R(g, x - 2, y - 2, 112, 2, '#38e8ff'); R(g, x - 2, y + 92, 112, 2, '#38e8ff'); R(g, x - 2, y, 2, 92, '#38e8ff'); R(g, x + 108, y, 2, 92, '#38e8ff') }
    g.imageSmoothingEnabled = true; if (i < 3) g.drawImage(thumb(i), x + 2, y + 2, 104, 58.5); else for (let k = 0; k < 3; k++) g.drawImage(thumb(k), 85 + 60 * k, 0, 150, 270, x + 2 + k * 34.7, y + 2, 34.6, 58.5); g.imageSmoothingEnabled = false; if (!on) { g.globalAlpha = .45; R(g, x + 1, y + 1, 106, 60, '#0b0918'); g.globalAlpha = 1 } say(n, x + 54, y + 66, on ? '#ffffff' : '#9a95c8', 2, 1); note.split(', ').length; const w = pfw1(note); if (w <= 104) say(note, x + 54, y + 81, on ? '#8ff0ff' : '#7d78a8', 1, 1); else { const k = note.lastIndexOf(',') + 1; say(note.slice(0, k), x + 54, y + 78, on ? '#8ff0ff' : '#7d78a8', 1, 1); say(note.slice(k + 1), x + 54, y + 85, on ? '#8ff0ff' : '#7d78a8', 1, 1) } });
  const n = SLOT.filter(Boolean).length; [['BOTS', n === 4 ? 'NO ROOM' : S.bots], ['BOT SKILL', SKILL[S.skill].name]].forEach(([a, b], i) => { const y = 150 + i * 15, on = GAME.row === i + 1; if (on) R(g, 150, y - 4, 180, 13, '#2a2656'); say(a, 160, y, on ? '#ffffff' : '#9a95c8'); say(b, 306, y, on ? '#ffffff' : '#c8d0f8', 1, 2); if (on) { arrow(312, y - 1, 1, '#38e8ff'); arrow(302 - pfw1(String(b)) - 4, y - 1, -1, '#38e8ff') } });
  say('LAST ONE STANDING WINS THE MATCH AND GOES UP ONE GUN', UW / 2, 188, '#e6ecff', 1, 1); LADDER.forEach((q, i) => { const p = gunPic(i), x = 60 + i * 90; say(i + 1, x - 26, 206, '#ffc02e', 2); g.drawImage(p, x - (p.width >> 1), 211 - (p.height >> 1)); say(q.name, x, 224, '#9a95c8', 1, 1) });
  if (n < 4) say('MORE PLAYERS: PRESS ANY BUTTON ON THEIR CONTROLLER', UW / 2, 262, '#8ff0ff', 1, 1); keyRow([['A', 'START'], ['B', 'BACK']], 247);
}
const THUMB = []; function thumb(i) { if (THUMB[i]) return THUMB[i]; const m = MAP, q = [zoom, VWz, VHz, camX, camY, g]; loadMap(MAPS[i]); const c = canvas(480, 270); zoom = ZMAX; VWz = W; VHz = H; camX = camY = 0; const big = canvas(W, H); g = big.getContext('2d'); paintSky(W, H); paintPlace(W, H, thingEnts()); const x = c.getContext('2d'); x.imageSmoothingEnabled = true; x.imageSmoothingQuality = 'high'; x.drawImage(big, 0, 0, 480, 270); [zoom, VWz, VHz, camX, camY, g] = q; void m; return THUMB[i] = c }

// --- during a match ---
function drawTags() { // above everybody's head, always the same size however far the camera is away
  const k = UW / VWz; for (const f of F) { if (f.dead) continue; const x = (f.x - camX) * k, y = (f.y + f.dz - camY - (f.duck ? 30 : 41)) * k - 9, w = 18; R(g, x - w / 2 - 1, y + 5, w + 2, 4, '#07060f'); R(g, x - w / 2, y + 6, w * clamp(f.shown / RULE.hp, 0, 1), 2, '#ffffff'); R(g, x - w / 2, y + 6, w * clamp(f.hp / RULE.hp, 0, 1), 2, f.hp < RULE.hp * .3 ? '#ff4a5a' : f.col); say(f.p.name, x, y - 2, f.col, 1, 1);
    if (f.reloading > 0) { R(g, x - 7, y + 10, 14, 1, '#07060f'); R(g, x - 7, y + 10, 14 * (1 - f.reloading / GUN[f.lv].reload), 1, '#ffffff') } }
}
function ladderRow(p, x, y, gap, big) { for (let i = 0; i < 5; i++) { const on = i === p.level, done = i < p.level, q = gunPic(i), X = x + i * gap; R(g, X, y, gap - 2, big ? 15 : 2, on ? p.col : done ? shade(p.col, -110) : '#2d2856'); if (big) { g.globalAlpha = on ? 1 : done ? .5 : .35; g.drawImage(q, Math.round(X + (gap - 2 - q.width) / 2), Math.round(y + 7.5 - q.height / 2)); g.globalAlpha = 1 } } }
function drawHud() {
  const L = GAME.players, w = 106, x0 = UW / 2 - (L.length * (w + 6) - 6) / 2;
  L.forEach((p, i) => { const f = F.find(q => q.p === p), x = Math.round(x0 + i * (w + 6)), y = 4; if (!f) return; pane(x, y, w, 25, f.dead ? '#3a3568' : p.col, .78); if (f.dead) g.globalAlpha = .4; R(g, x + 1, y + 1, 17, 11, p.col); ptxt(g, p.name.replace('BOT ', 'B'), x + 6, y + 4, '#0b0918');
    R(g, x + 21, y + 4, w - 25, 5, '#231f4a'); R(g, x + 21, y + 4, (w - 25) * clamp(f.shown / RULE.hp, 0, 1), 5, '#ffffff'); R(g, x + 21, y + 4, (w - 25) * clamp(f.hp / RULE.hp, 0, 1), 5, f.hp < RULE.hp * .3 ? '#ff4a5a' : p.col);
    const q = gunPic(p.level); g.drawImage(q, x + 5, y + 17 - (q.height >> 1)); const W1 = GUN[p.level]; say(f.dead ? 'OUT' : W1.knife ? 'KNIFE' : f.reloading > 0 ? 'RELOADING' : `${f.mag}/${W1.mag}`, x + w - 5, y + 13, '#e6ecff', 1, 2); ladderRow(p, x + 36, y + 21, 13.4); g.globalAlpha = 1 });
  drawTags(); const s = GAME;
  if (s.paused) return; if (s.state === 'ready') { say('MATCH ' + s.match, UW / 2, 92, '#8ff0ff', 2, 1); if (s.match < 3) { say('STICK UP AND DOWN: STEP TO THE WALL OR THE CAMERA. A SHOT HITS ONLY ON YOUR OWN LINE', UW / 2, 236, '#ffffff', 1, 1); say('A JUMPS UP THROUGH A HATCH, B AND A TOGETHER DROP DOWN', UW / 2, 248, '#8ff0ff', 1, 1) } const n = Math.ceil(s.time / (RULE.countdown / 3)); say(n, UW / 2, 112, '#ffffff', 6, 1) } else if (s.state === 'fight' && s.clock < .8) say('FIGHT', UW / 2, 110, '#ffffff', 6, 1);
  if (s.late) say('NEW PLAYER COMES IN AFTER THIS MATCH', UW / 2, 252, (t * 3 | 0) % 2 ? '#8ff0ff' : '#ffffff', 1, 1);
  if (s.state === 'fight') { const left = Math.ceil(RULE.hurry - s.clock); if (left <= 0) say('SUDDEN DEATH: EVERYBODY LOSES HEALTH', UW / 2, 36, (t * 4 | 0) % 2 ? '#ff4a5a' : '#ffffff', 1, 1); else if (left <= 15) say(left, UW / 2, 34, '#ffc02e', 2, 1) }
}
function drawResult() {
  drawHud(); const p = GAME.winner, k = clamp((RULE.after - GAME.time) * 3 - 2.2, 0, 1); if (k <= 0) return; const L = GAME.players, h = 62 + L.length * 21, y = 134 - h / 2; g.globalAlpha = k; pane(80, y, 320, h, p ? p.col : '#4a4585', .92 * k); g.globalAlpha = 1;
  say(p ? p.name + ' WINS THE MATCH' : 'NOBODY IS LEFT', 240, y + 9, p ? p.col : '#ffffff', 3, 1); say(p ? 'UP TO ' + LADDER[p.level].name : 'NO ONE GOES UP', 240, y + 30, '#ffffff', 1, 1);
  L.forEach((q, i) => { const Y = y + 42 + i * 21; say(q.name, 92, Y + 5, q.col, 1); ladderRow(q, 124, Y, 53, 1); if (q === p && (t * 5 | 0) % 2) { R(g, 124 + q.level * 53, Y - 1, 51, 1, '#ffffff'); R(g, 124 + q.level * 53, Y + 15, 51, 1, '#ffffff') } });
}
function drawChamp() {
  g.globalAlpha = .72; R(g, 0, 0, UW, UH, '#0b0918'); g.globalAlpha = 1; const p = GAME.winner, L = [...GAME.players].sort((a, b) => (b === p) - (a === p) || b.level - a.level || b.kills - a.kills);
  for (let i = 0; i < 70; i++) { const x = (hsh(i, 1, 5) % 480 + Math.sin(t * 2 + i) * 6), y = (hsh(i, 2, 5) % 270 + t * (24 + i % 30)) % 270; R(g, x, y, 2, 3, PCOL[i % 4]) } g.globalAlpha = .6; g.drawImage(gspr(p.col), 120, 20, 240, 200); g.globalAlpha = 1;
  say(p.name + ' WINS THE GAME', 240, 18, p.col, 4, 1); say('ALL FIVE LEVELS, FINISHED WITH THE KNIFE', 240, 44, '#ffffff', 1, 1);
  const X = [240, 130, 350, 420], TOP = [176, 192, 200, 206]; L.forEach((q, i) => { const w = i ? 58 : 74, x = X[i], y = TOP[i]; R(g, x - w / 2, y, w, 232 - y, '#1c1838'); R(g, x - w / 2, y, w, 2, q.col); say(q.name, x, y + 7, q.col, i ? 1 : 2, 1); say(`${q.wins} WON`, x, y + (i ? 16 : 22), '#c8d0f8', 1, 1); say(`${q.kills} KNOCKED OUT`, x, y + (i ? 24 : 31), '#9a95c8', 1, 1); drawBody(q.L, x, y, i ? 1.6 : 3.2, i ? { face: 1 } : { knife: KNIFE(), ground: true }) });
  keyRow([['A', 'PLAY AGAIN'], ['B', 'CHANGE PLAYERS']], 252);
}
function drawPause() { g.globalAlpha = .8; R(g, 0, 0, UW, UH, '#0b0918'); g.globalAlpha = 1; say(GAME.lost ? 'CONTROLLER LOST' : 'PAUSED', 240, 70, '#ffffff', 4, 1); if (GAME.lost) say(`TURN ON THE CONTROLLER OF ${GAME.lost}`, 240, 98, '#ffc02e', 1, 1);
  const K = SLOT.some(p => p && p.dev.id === 'keys'), L = [['LEFT STICK', 'WALK, RUN, UP AND DOWN: TO THE WALL OR THE CAMERA'], ['RIGHT STICK', 'AIM'], ['RT', 'FIRE OR STAB'], ['LT', 'AIM CLOSELY'], ['A', 'JUMP'], ['B', 'DUCK, SLIDE WHILE RUNNING, WITH A: DROP DOWN'], ['X', 'RELOAD']]; L.forEach(([a, b], i) => key(a, b, 150, 116 + i * 14)); if (K) say('KEYBOARD: A D WALK, SPACE JUMP, C DUCK, R RELOAD, MOUSE AIM AND FIRE, RIGHT CLICK AIM CLOSELY', 240, 222, '#9a95c8', 1, 1); keyRow([['START', 'GO ON'], ['Y', 'END THE GAME']], 244) }
