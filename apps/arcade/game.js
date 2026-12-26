// The course of the game: join and choose a look, choose the map, matches until somebody wins one with the knife. And the main loop.
const SLOT = [null, null, null, null]; // who plays: { slot, dev, cfg, L, row, ready }
const GAME = { screen: 'join', state: '', row: 0, set: { map: 0, mode: 0, sneak: 0, bots: 3, skill: 1 }, skill: 1, after: RULE.after, round: 1, players: [], match: 0, time: 0, clock: 0, winner: null, paused: false, lost: '' };

const mode = () => MODES[GAME.set.mode];
function join(dev) {
  const i = SLOT.findIndex(s => !s); if (i < 0) return; if (dev.pad && dev.pad.mapping !== 'standard') dev.first = dev.tap - 1; const kept = store.get('look' + i), cfg = okLook(kept) ? kept : anyLook();
  SLOT[i] = { slot: i, dev, cfg, L: lookOf(cfg), row: 0, ready: false, name: 'P' + (i + 1), col: PCOL[i] }; dev.shake(.4, 90);
}
// A controller that is not in the game yet can come in at any time: at once from the menus, after the match while one is running
const spare = d => !SLOT.some(s => s && s.dev === d), room = () => SLOT.some(s => !s);
function comeIn(d) { join(d); GAME.screen = 'join'; GAME.late = null }
function lateTick() {
  if (GAME.late && !GAME.late.on) GAME.late = null; const s = GAME.screen; if (s === 'join' || !room()) return false;
  for (const d of DEV.values()) if (spare(d) && d.id !== 'keys' && d.knock()) { if (s === 'play' && mode().on) { if (!GAME.paused && GAME.state === 'fight') dropIn(d) } else if (s === 'play') { GAME.late ??= d; d.shake(.4, 90) } else { comeIn(d); return true } } return false;
}
// into the running continuous game at once, instead of a computer opponent if there is one, on the level of whoever is last
function dropIn(d) {
  join(d); const s = SLOT.find(s => s && s.dev === d), level = Math.min(...GAME.players.map(p => p.level)); s.ready = true; GAME.players = GAME.players.filter(p => p.slot !== s.slot); for (let i = F.length; i--;) if (F[i].slot === s.slot) F.splice(i, 1);
  const p = { ...fresh(s), dev: d, level }; GAME.players.push(p); GAME.players.sort((a, b) => a.slot - b.slot); comeBack(p);
}
const fresh = s => ({ slot: s.slot, name: s.name, col: s.col, L: s.L, level: 0, kills: 0, wins: 0, got: 0, fallen: 0, points: 0, rounds: 0, ups: [] }); // got: kills on this level, fallen: deaths in a row without a kill
function joinTick() {
  for (const d of DEV.values()) {
    const p = SLOT.find(s => s && s.dev === d); if (!p) { if (d.knock()) join(d); continue }
    if (p.ready) { if (d.hit('b')) p.ready = false; else if ((d.hit('a') || d.hit('start')) && SLOT.every(s => !s || s.ready)) { GAME.screen = 'map'; GAME.row = 0; const n = SLOT.filter(Boolean).length; GAME.set.bots = GAME.carry ? Math.min(GAME.set.bots, 4 - n) : n === 1 ? 3 : 0; if (!GAME.carry) rollPath(); return } continue }
    if (d.nudge('up')) p.row = (p.row + ROWS.length - 1) % ROWS.length; if (d.nudge('down')) p.row = (p.row + 1) % ROWS.length; const [, k, n] = ROWS[p.row], v = d.nudge('right') ? 1 : d.nudge('left') ? -1 : 0;
    if (v) p.cfg[k] = (p.cfg[k] + v + n) % n; if (d.hit('y')) p.cfg = anyLook(); if (v || d.hit('y')) { p.L = lookOf(p.cfg); store.set('look' + p.slot, p.cfg) }
    if (d.hit('a') || d.hit('start')) { p.ready = true; store.set('look' + p.slot, p.cfg); d.shake(.3, 70) } else if (d.hit('b')) SLOT[p.slot] = null;
  }
}
function mapTick() {
  if (mode().sneak && SLOT.some(p => p && p.dev.hit('y'))) { GAME.screen = 'tune'; GAME.line = 0; return }
  const S = GAME.set, n = SLOT.filter(Boolean).length, lo = n === 1 ? 1 : 0, hi = 4 - n;
  for (const p of SLOT) { if (!p) continue; const d = p.dev; if (d.nudge('up')) { if (GAME.row) GAME.row--; else if (!mode().sneak && S.map > 3) S.map -= 4 } if (d.nudge('down')) { if (!GAME.row && !mode().sneak && S.map < 4) S.map = Math.min(MAPS.length, S.map + 4); else GAME.row = Math.min(3, GAME.row + 1) } if (d.hit('y') && !GAME.carry && !mode().rounds && !mode().sneak) rollPath(); const v = d.nudge('right') ? 1 : d.nudge('left') ? -1 : 0;
    if (v) { if (GAME.row === 0 && mode().sneak) S.sneak = (S.sneak + v + SNEAKS.length + 1) % (SNEAKS.length + 1); else if (GAME.row === 0) S.map = (S.map + v + MAPS.length + 1) % (MAPS.length + 1); else if (GAME.row === 1) { if (!GAME.carry) { S.mode = (S.mode + v + MODES.length) % MODES.length; rollPath() } } else if (GAME.row === 2) S.bots = clamp(S.bots + v, lo, hi); else S.skill = (S.skill + v + 3) % 3 }
    if (d.hit('b')) { GAME.screen = 'join'; for (const q of SLOT) if (q) q.ready = false; return } if (d.hit('a') || d.hit('start')) return newGame() }
  S.bots = clamp(S.bots, lo, hi);
}
function newGame() {
  GAME.skill = GAME.set.skill; const L = SLOT.filter(Boolean).map(s => ({ ...fresh(s), dev: s.dev }));
  const free = [0, 1, 2, 3].filter(i => !SLOT[i]); for (let i = 0; i < GAME.set.bots && free.length; i++) { const s = free.shift(); L.push({ ...fresh({ slot: s, name: 'BOT ' + (i + 1), col: PCOL[s], L: lookOf(anyLook()) }), bot: 1 }) }
  GAME.players = L.sort((a, b) => a.slot - b.slot); for (const p of L) { const q = GAME.carry?.find(q => q.slot === p.slot && !q.bot === !p.bot); if (q) Object.assign(p, { level: q.level, kills: q.kills, wins: q.wins, points: q.points, rounds: q.rounds, ups: q.ups }); if (mode().rounds) fit(p) } GAME.carry = null; GAME.late = null; GAME.match = 0; GAME.round = 1 + L.reduce((n, p) => n + p.rounds, 0); GAME.after = RULE.after; GAME.screen = 'play'; GAME.order = MAPS.map((q, i) => i).sort(() => Math.random() - .5); nextMatch();
}
function nextMatch() {
  if (GAME.late) { GAME.carry = GAME.players; return comeIn(GAME.late) } // the others keep their guns
  const s = GAME.set.map; GAME.match++; if (mode().sneak) return startSneak(); loadMap(MAPS[s < MAPS.length ? s : GAME.order[(GAME.match - 1) % MAPS.length]]); for (const L of [P, BUL, FL, LGT, TX, SHL, DEB, RIB, F]) L.length = 0;
  // two start far apart; the places are dealt out anew every match
  const at = MAP.spawn.slice(0, Math.max(2, GAME.players.length)).sort(() => Math.random() - .5); GAME.players.forEach((p, i) => F.push(newFighter(p, at[i]))); Object.assign(GAME, { state: 'ready', time: RULE.countdown, clock: 0, winner: null }); cameraTick(0, true);
}
// --- ROUNDS: points, rounds, and the choice of an upgrade for all who did not win the round ---
function point(p) {
  const M = mode(), S = GAME; S.took = false; S.after = 2.8; if (p && ++p.points >= M.points) { p.rounds++; S.took = true; S.after = 3.6; S.won = p.rounds >= M.rounds } S.time = S.after;
}
function offer() { // some upgrades by lot for everybody who chooses
  const w = GAME.winner; GAME.round++; for (const p of GAME.players) p.points = 0; GAME.state = 'pick'; GAME.time = mode().think;
  GAME.pick = GAME.players.filter(p => p !== w).map(p => ({ p, at: 0, done: false, wait: p.bot ? rnd(.8, 2) : .5, cards: UPGRADES.map((q, i) => i).filter(i => !UPGRADES[i][4] || !p.ups.includes(i)).sort(() => Math.random() - .5).slice(0, mode().cards) }));
}
function pickTick(dt) {
  GAME.time -= dt; for (const q of GAME.pick) { if (q.done) continue; q.wait -= dt; const d = q.p.dev, n = q.cards.length; if (d) { if (d.nudge('up')) q.at = (q.at + n - 1) % n; if (d.nudge('down')) q.at = (q.at + 1) % n } else if (q.wait <= 0) q.at = Math.random() * n | 0;
    if (q.wait <= 0 && (d ? d.hit('a') : true) || GAME.time <= 0) { q.done = true; q.p.ups = [...q.p.ups, q.cards[q.at]]; fit(q.p); d?.shake(.4, 90); GAME.end = 1.1 } }
  if (GAME.pick.every(q => q.done) && (GAME.end -= dt) <= 0) nextMatch();
}
function contTick() { // everybody who was knocked out comes back; with ALL MAPS the place changes now and then, guns and levels stay
  const M = mode(); if (GAME.set.map === MAPS.length && GAME.clock > M.newMap) return nextMatch(); for (const f of [...F]) if (f.dead && f.dt > M.respawn) comeBack(f.p);
}
function playTick(dt) {
  const S = GAME;
  for (const p of S.players) if (p.dev) { if (!p.dev.on && !S.paused) { S.paused = true; S.lost = p.name } if (p.dev.hit('start') && p.dev.id !== 'keys' || p.dev.hit('esc')) { S.paused = !S.paused; S.lost = ''; return } if (S.paused && p.dev.hit('y')) { S.paused = false; S.lost = ''; S.carry = null; S.screen = 'map'; return } } if (S.paused) return; if (mode().sneak) return sneakTick(dt);
  if (S.state === 'ready') { S.time -= dt; if (S.time <= 0) S.state = 'fight' }
  else if (S.state === 'fight') { S.clock += dt; if (mode().on) contTick(); else { if (S.clock > RULE.hurry) for (const f of F) if (!f.dead) { f.hp -= RULE.hurryLoss * dt; if (f.hp <= 0) { f.hb = null; die(f, null) } }
    const L = F.filter(f => !f.dead); if (L.length < 2) { S.state = 'won'; S.time = RULE.after; S.winner = L[0]?.p || null; S.won = false; if (S.winner) S.winner.wins++; if (mode().rounds) point(S.winner); else if (S.winner) { if (S.winner.level === LADDER.length - 1) S.won = true; else S.winner.level++ } } } }
  else if (S.state === 'won') { S.time -= dt; const skip = S.time < S.after - 1.6 && S.players.some(p => p.dev && p.dev.hit('a')); if (S.time <= 0 || skip) { if (S.won) { S.screen = 'champ'; S.time = 1; return } if (mode().rounds && S.took) return offer(); return nextMatch() } }
  else if (S.state === 'pick') return pickTick(dt);
  fightersTick(dt); bulletsTick(dt); if (mode().rounds && S.state === 'fight') perkTick(dt); ribStep(dt); thingsTick(dt); housesTick(dt); fxTick(dt); cameraTick(dt);
}
function champTick(dt) { GAME.time -= dt; GAME.carry = null; if (GAME.time > 0) return; for (const p of GAME.players) if (p.dev) { if (p.dev.hit('a') || p.dev.hit('start')) { rollPath(); return newGame() } if (p.dev.hit('b')) { GAME.screen = 'join'; for (const q of SLOT) if (q) q.ready = false; return } } }
function step(dt) { if (!GAME.paused) t += dt; if (lateTick()) return; const s = GAME.screen; if (s === 'join') joinTick(); else if (s === 'map') mapTick(); else if (s === 'tune') tuneTick(); else if (s === 'play') playTick(dt); else champTick(dt); if (GAME.screen === 'join' || GAME.screen === 'map' || GAME.screen === 'tune') { if (MAP.flat) loadMap(MAPS[0]); CAM.x = W / 2 + Math.sin(t * .1) * 500; CAM.y = 760; CAM.z = 2.4; placeCamera() } }

// --- picture: the world into its own canvas in whole pixels, then fitted to the window ---
const BUF = canvas(16, 16), bg = BUF.getContext('2d'); let slow = 0, fine = 2;
function paintWorld(w, h) { const live = GAME.screen === 'play' || GAME.screen === 'champ'; if (MAP.flat) paintStreet(w, h, live); else paintSky(w, h); if (!MAP.flat) paintPlace(w, h, live ? [...thingEnts(), ...fighterEnts()] : thingEnts(), live && (() => { if (GAME.state === 'fight') for (const f of F) drawAim(f); ZO = 0; fxPaint() })); if (!live) return; const k = zoom * .8; for (const q of TX) if (q.head) headText(q, q.x - camX, q.y + q.dz - camY - 13 * k - (1 - q.l / 1.15) * 14, k); else say(q.s, q.x - camX, q.y + q.dz - camY - (1 - q.l / .8) * 14, q.c, Math.max(1, Math.round(k)), 1) }
function paint() {
  const box = cv.getBoundingClientRect(), w = clamp(Math.round(box.width * devicePixelRatio), 480, 1920), h = Math.round(w * 9 / 16); if (cv.width !== w) { cv.width = w; cv.height = h } camX = Math.round(camX); camY = Math.round(camY);
  const bw = Math.min(MAP.flat ? 1e9 : W - camX, Math.ceil(VWz)), bh = Math.min(H - camY, Math.ceil(VHz)), k = Math.min(fine, Math.max(1, Math.ceil(w / bw))); if (BUF.width < bw * k || BUF.height < bh * k || BUF.width > bw * k * 2.2) { BUF.width = Math.ceil(bw * k * 1.15); BUF.height = Math.ceil(bh * k * 1.15) }
  const G = cv.getContext('2d'); g = bg; g.setTransform(k, 0, 0, k, 0, 0); g.globalAlpha = 1; g.globalCompositeOperation = 'source-over'; g.imageSmoothingEnabled = false; paintWorld(bw, bh);
  g = G; g.setTransform(1, 0, 0, 1, 0, 0); g.imageSmoothingEnabled = w / (bw * k) < 2.5; g.drawImage(BUF, 0, 0, bw * k, bh * k, 0, 0, w, h); g.setTransform(w / UW, 0, 0, w / UW, 0, 0); g.imageSmoothingEnabled = false;
  const s = GAME.screen; if (s === 'join' || s === 'map' || s === 'tune') { g.globalAlpha = .55; R(g, 0, 0, UW, UH, '#0b0918'); g.globalAlpha = 1 } if (s === 'join') drawJoin(); else if (s === 'map') drawPick(); else if (s === 'tune') drawTune(); else if (s === 'champ') drawChamp(); else { mode().sneak ? GAME.state === 'won' ? drawSneakResult() : drawSneakHud() : GAME.state === 'pick' ? drawUpgrades() : GAME.state === 'won' ? drawResult() : drawHud(); if (GAME.paused) drawPause() }
}
let frames = 0, last = 0;
function run() { rollPath(); loadMap(MAPS[0]); thumbs(); streetThumb(); last = performance.now(); requestAnimationFrame(function f(now) { const ms = now - last, dt = Math.min(.034, ms / 1000); last = now; slow = mix(slow, Math.min(ms, 60), .03); if (slow > 26 && fine > 1) { fine = 1; slow = 16 } readDevices(dt); step(dt); paint(); frames++; requestAnimationFrame(f) }) }
