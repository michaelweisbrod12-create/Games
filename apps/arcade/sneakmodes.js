// The kinds of SNEAK. Each changes one thing on the same street; walking, guns and the picture stay in sneak.js, the numbers are SKIND in rules.js.
// What a kind can have: name, text (two lines), start() at the start of a round, built(x0, x1) after a stretch of street was furnished, tick(dt),
// mind(m, q, dt) changes where somebody of the crowd (or a bot) wants to go, odd(m, dt) what bots find suspicious, under() painted on the ground, over() painted on top.
// SOURCES.md says which game each idea comes from.
const near = (m, r, f) => { let d = r, best = null; for (const v of CROWD) if (v !== m && !v.dead && f(v)) { const q = Math.hypot(v.x - m.x, v.dz - m.dz); if (q < d) { d = q; best = v } } return [best, d] };
const spin = (a, run) => ({ ix: Math.cos(a), iz: Math.sin(a), run }), HALT = { ix: 0, iz: 0 };
const oval = (x, z, rx, rz, col) => { for (let y = -rz; y <= rz; y++) { const hw = Math.round(rx * Math.sqrt(1 - y * y / rz / rz)); R(g, Math.round(x - camX) - hw, Math.round(WY + z + y), hw * 2, 1, col) } };

// ROADBLOCKS: a barrier across the whole street with three narrow gaps
const blockPic = d => memo('ownblock' + d, () => canvas(12, 20 + d, c => { R(c, 0, 0, 12, 20 + d, '#0c0a18'); R(c, 1, 1, 10, d, '#8a88a8'); R(c, 1, 1, 2, d, '#b0aed0'); R(c, 1, d + 1, 10, 18, '#5a5878'); for (let i = 0; i < 18; i++) R(c, 1 + (i + 2) % 10, d + 1 + i, 3 - Math.max(0, (i + 2) % 10 - 7), 1, '#e0a030') }));
function roadblock(x) {
  const K = SKIND.roadblocks, gaps = [rnd(26, 46), rnd(98, 122), rnd(156, 178)], h = K.gap / 2; for (let i = STUFF.length; i--;) if (STUFF[i].x1 > x - 36 && STUFF[i].x0 < x + 36) STUFF.splice(i, 1);
  let z = 0; for (const e of [...gaps, SD + h]) { const to = Math.min(SD, e - h); while (z < to - 1) { const d = Math.min(16, Math.ceil(to - z)); STUFF.push({ k: 'block', pic: blockPic(d), x: Math.round(x - 6), x0: x - 5, x1: x + 5, z0: z, z1: z + d, foot: 0, sd: 0 }); z += d } z = e + h } STR.gates.push({ x, gaps });
}
function throughGate(m, q) { // the crowd lines up for the nearest gap, some for another one
  const s = Math.sign(q.ix); if (Math.abs(q.ix) < .2) return q; const f = STR.gates.find(f => (f.x - m.x) * s > -9 && (f.x - m.x) * s < 30); if (!f) return q; if (m.gate?.f !== f) m.gate = { f, z: Math.random() < .75 ? [...f.gaps].sort((a, b) => Math.abs(a - m.dz) - Math.abs(b - m.dz))[0] : pickOf(f.gaps) };
  const dz = m.gate.z - m.dz, far = Math.abs(f.x - m.x); if (Math.abs(dz) < 5 || far < 9) return { ...q, to: null, ix: s, iz: dz * .06 }; return { ...q, to: null, ix: far > 18 ? s * .6 : far < 12 ? -s * .4 : 0, iz: Math.sign(dz) };
}

// ERRANDS: stand for a moment at each of the four stands
const GOODS = ['FRUIT', 'FISH', 'NOODLES', 'PHONES'], stallOf = m => STUFF.find(o => o.k.startsWith('stall') && m.x > o.x0 - 3 && m.x < o.x1 + 3 && m.dz > o.z1 && m.dz < o.z1 + 18);
const listOf = m => m.list ??= GOODS.map(() => ({ t: 0, told: 0 }));

// LOUDSPEAKER
const ORDERS = { 'STAND STILL': () => HALT, 'GET DOWN': () => ({ ix: 0, iz: 0, duck: true }), 'RUN': () => ({ ix: 1, iz: 0, run: true }), 'TURN BACK': () => ({ ix: -1, iz: 0 }), 'TO THE WALL': m => m.dz > 34 ? { ix: 0, iz: -1 } : HALT, 'TO THE FAR SIDE': m => m.dz < SD - 40 ? { ix: 0, iz: 1 } : HALT };
const beamAt = i => [camX + viewW() * (.5 + .46 * Math.sin(STR.age * .47 + i * 2.6)), SD * (.5 + .4 * Math.sin(STR.age * .81 + i * 1.9))];
const lit = m => [0, 1].some(i => { const [x, z] = beamAt(i), K = SKIND.searchlight; return ((m.x - x) / K.wide) ** 2 + ((m.dz - z) / K.deep) ** 2 < 1 });

const SNEAKS = [
  { name: 'HUNT', text: ['THE PLAIN GAME: ONLY THE CROWD AND YOU', 'WATCH HOW PEOPLE WALK, AND SHOOT WHOEVER IS NOT ONE OF THEM'] },
  { name: 'ROADBLOCKS', text: ['BARRIERS CLOSE THE STREET. EVERYBODY HAS TO SQUEEZE THROUGH THE GAPS', 'WHO PUSHES IN, WAITS TOO LONG OR MISSES THE GAP STANDS OUT'],
    start() { STR.gates = []; STR.nextGate = camX + viewW() * .72 }, built(x0, x1) { for (; STR.nextGate < x1 - 50; STR.nextGate += rnd(...SKIND.roadblocks.every)) roadblock(STR.nextGate) }, tick() { STR.gates = STR.gates.filter(f => f.x > camX - 60) }, mind: throughGate },
  { name: 'ERRANDS', text: ['STOP AT ALL FOUR STANDS: FRUIT, FISH, NOODLES AND PHONES', 'THE FIRST ONE TO FINISH WINS THE ROUND. YOUR LIST IS SHOWN A LITTLE LATE'], stalls: 1,
    tick(dt) { for (const m of CROWD) { if (!m.p || m.dead) continue; const L = listOf(m), o = stallOf(m), K = SKIND.errands; for (const q of L) if (q.t >= K.stay) q.told += dt; if (!o || Math.hypot(m.vx, m.vz) > 8) continue; const q = L[+o.k[5]]; if (q.t < K.stay) { q.t += dt; if (L.every(q => q.t >= K.stay)) finish(m, 'FINISHED ALL ERRANDS') } } },
    mind(m, q, dt) { if (!m.p || m.fear > 0 || q.to || STR.off) return q; m.go = (m.go || rnd(1, 4)) - dt; if (m.go > 0) return q; m.go = rnd(2, 6); const L = listOf(m), o = STUFF.find(o => o.k.startsWith('stall') && L[+o.k[5]].t < SKIND.errands.stay && o.x0 > camX + 70 && o.x0 < m.x + 260 && o.x1 < camX + viewW() - 10); if (o) { m.plan = { to: [rnd(o.x0 + 6, o.x1 - 6), o.z1 + 9] }; m.left = 9 } return q } },
  { name: 'COLD SHOULDER', text: ['THE CROWD FEELS WHO DOES NOT BELONG, AND QUIETLY KEEPS AWAY FROM PLAYERS', 'LOOK FOR A LITTLE EMPTY SPACE AROUND SOMEBODY'],
    mind(m, q, dt) { if (m.p || m.fear > 0) return q; const K = SKIND.cold, [v, d] = near(m, K.reach, v => v.p); if (!v) { m.uneasy = 0; return q } m.shy ??= Math.random() < K.blind ? 0 : rnd(.5, 1); if (!m.shy) return q; const a = Math.atan2(m.dz - v.dz, m.x - v.x), k = m.shy * (1 - d / K.reach) * K.push * SNEAK.react;
      if (q.ix || q.iz) { if (q.to) return q; const l = Math.hypot(q.ix, q.iz); return { ...q, ix: q.ix / l + Math.cos(a) * k, iz: q.iz / l + Math.sin(a) * k } } m.patience ??= rnd(.5, 1.8); if ((m.uneasy = (m.uneasy || 0) + dt) > m.patience) { m.uneasy = 0; m.patience = null; m.plan = spin(a + rnd(-.5, .5)); m.left = rnd(.6, 1.4) } return q },
    odd(m, dt) { if (near(m, 34, () => true)[0] === null) m.odd += dt * .5 } },
  { name: 'SEARCHLIGHT', text: ['TWO SEARCHLIGHTS SWEEP THE STREET. THE CROWD FREEZES IN THE LIGHT', 'WHO KEEPS WALKING IN IT IS A PLAYER. STAND STILL TOO, OR STAY IN THE DARK'],
    tick(dt) { for (const m of CROWD) m.lit = lit(m) ? (m.lit || 0) + dt : 0 }, mind(m, q) { m.slow ??= rnd(.04, .3) / SNEAK.react; return m.lit > m.slow && !(m.fear > 0) ? HALT : q }, odd(m, dt) { if (m.lit > .45 && !(m.fear > 0) && Math.hypot(m.vx, m.vz) > 14) m.odd += dt * 4 },
    under() { for (const i of [0, 1]) { const [x, z] = beamAt(i), K = SKIND.searchlight; g.globalAlpha = .16; oval(x, z, K.wide, K.deep, '#d8f0ff'); oval(x, z, K.wide - 5, K.deep - 4, '#d8f0ff'); g.globalAlpha = 1 } },
    over() { g.globalCompositeOperation = 'lighter'; for (const i of [0, 1]) { const [x, z] = beamAt(i), X = x - camX, K = SKIND.searchlight, q = g.createLinearGradient(0, 0, 0, WY + z); q.addColorStop(0, 'rgba(170,215,255,.26)'); q.addColorStop(1, 'rgba(170,215,255,.05)'); g.fillStyle = q; g.beginPath(); g.moveTo(viewW() * (.3 + .4 * i) - 3, -6); g.lineTo(viewW() * (.3 + .4 * i) + 3, -6); g.lineTo(X + K.wide, WY + z); g.lineTo(X - K.wide, WY + z); g.fill() } g.globalCompositeOperation = 'source-over' } },
  { name: 'LOUDSPEAKER', text: ['A LOUDSPEAKER GIVES ORDERS AND THE CROWD OBEYS', 'DO WHAT IT SAYS, NOT TOO FAST AND NOT TOO SLOW'],
    start() { STR.order = null; STR.nextOrder = 3; STR.lastOrder = '' }, tick(dt) { const K = SKIND.speaker; if (GAME.state !== 'fight') return; if (STR.order) { if ((STR.order.t += dt) > STR.order.len) { STR.order = null; STR.nextOrder = rnd(...K.pause) } } else if ((STR.nextOrder -= dt) <= 0) { const k = pickOf(Object.keys(ORDERS).filter(k => k !== STR.lastOrder)); STR.order = { k, t: 0, len: k === 'TURN BACK' ? 1.7 : rnd(...K.hold) }; STR.lastOrder = k; for (const m of CROWD) { m.lag = rnd(...K.lag) / SNEAK.react; m.deaf = Math.random() < K.deaf } } },
    mind(m, q, dt) { const o = STR.order; if (!o || m.deaf || !(o.t > m.lag) || m.fear > 0) return q; if (m.block) m.aside = .5; if ((m.aside = (m.aside || 0) - dt) > 0 && (o.k.startsWith('TO') || o.k === 'RUN')) return o.k === 'RUN' ? { ix: .3, iz: m.dz > SD / 2 ? -1 : 1, run: true } : { ix: 1, iz: 0 }; return ORDERS[o.k](m) },
    odd(m, dt) { const o = STR.order, mv = Math.hypot(m.vx, m.vz); if (o && o.t > .95 && !(m.fear > 0) && (o.k === 'STAND STILL' && mv > 14 || o.k === 'GET DOWN' && !m.duck || o.k === 'RUN' && mv < 50 && !m.block || o.k === 'TURN BACK' && m.vx > 10)) m.odd += dt * 2.4 } },
  { name: 'TRIGGER HAPPY', text: ['SOME OF THE CROWD CARRY GUNS TOO AND SHOOT AT ANYBODY', 'A GUN DOES NOT MEAN IT IS A PLAYER. ALL AIMING LINES ARE WHITE'], calm: .3, white: 1,
    tick() { const L = walkers(); if (L.filter(m => m.armed).length < SKIND.trigger.guns) { const m = pickOf(L); if (m) { m.armed = true; m.itch = rnd(...SKIND.trigger.pause); m.mag = 9 } } } },
  { name: 'GLITCH', text: ['SOMETHING IS WRONG WITH THE CROWD: IT TWITCHES, TURNS IN CIRCLES AND RUNS INTO WALLS', 'THE ONE WHO WALKS SENSIBLY MAY BE THE PLAYER'],
    mind(m, q, dt) { if (m.fear > 0) return q; if ((m.bug = (m.bug || 0) - dt) <= 0) { m.bug = rnd(.5, 2.4); m.fault = Math.random() < SKIND.glitch ? 1 + Math.random() * 5 | 0 : 0; m.turn = rnd(0, 6.3); m.way = pickOf([-1, 1]) } const a = m.turn, u = m.bug; if (m.fault === 1) return spin(a + u * 5 * m.way); if (m.fault === 2) return spin((u * 9 | 0) % 2 ? a : a + Math.PI); if (m.fault === 3) return { ix: 0, iz: 0, duck: (u * 5 | 0) % 2 > 0 }; if (m.fault === 4) return spin(Math.cos(a) > 0 ? .1 : -1.5, true); if (m.fault === 5) return (u * 4 | 0) % 2 ? HALT : spin(pickOf([0, 0, Math.PI])); return q } },
  { name: 'AIR RAID', text: ['BOMBS FALL ON THE STREET. A RED RING SHOWS WHERE', 'RUN WITH THE OTHERS, BUT NOT BEFORE THEM'],
    start() { STR.bombs = []; STR.nextBomb = 2 }, tick(dt) { const K = SKIND.raid; if (GAME.state === 'fight' && (STR.nextBomb -= dt) <= 0) { STR.nextBomb = mix(K.pause, K.fast, clamp(GAME.clock / 60, 0, 1)) * rnd(.7, 1.3); const m = Math.random() < .65 && pickOf(CROWD.filter(m => !m.dead && m.x > camX + 20 && m.x < camX + viewW())); STR.bombs.push({ x: m ? m.x + rnd(-24, 40) : camX + rnd(50, viewW() - 20), z: clamp(m ? m.dz + rnd(-16, 16) : rnd(10, SD), 14, SD - 14), t: 0 }) }
      for (const b of STR.bombs) if ((b.t += dt) > K.fall && !b.off) { b.off = true; blast(b, K) } STR.bombs = STR.bombs.filter(b => !b.off) },
    mind(m, q, dt) { const K = SKIND.raid, b = STR.bombs.find(b => Math.hypot((m.x - b.x) / K.wide, (m.dz - b.z) / K.deep) < 1.35); if (!b) { m.alarm = 0; return q } m.nerve ??= rnd(.2, .95) / SNEAK.react; m.dull ??= Math.random() < .1; if ((m.alarm = (m.alarm || 0) + dt) < m.nerve || m.dull) return q; return { ...spin(Math.atan2((m.dz - b.z) * 1.5, m.x - b.x) + (m.block ? 1.3 : 0), true) } },
    under() { for (const b of STR.bombs) { const K = SKIND.raid, u = b.t / K.fall; g.globalAlpha = .2 + .2 * u; oval(b.x, b.z, K.wide, K.deep, '#ff3a3a'); g.globalAlpha = .55; oval(b.x, b.z, Math.round(K.wide * u) + 1, Math.round(K.deep * u) + 1, '#ff5a48'); g.globalAlpha = 1 } },
    over() { for (const b of STR.bombs) { const u = b.t / SKIND.raid.fall, x = Math.round(b.x - camX), y = Math.round(mix(-40, WY + b.z - 8, u * u)); R(g, x - 4, y - 14, 8, 14, '#0c0a18'); R(g, x - 3, y - 13, 6, 11, '#6a6888'); R(g, x - 3, y - 13, 2, 11, '#9a98b8'); R(g, x - 3, y - 4, 6, 2, '#ff4a3a'); R(g, x - 6, y - 18, 3, 6, '#3a3858'); R(g, x + 3, y - 18, 3, 6, '#3a3858') } } },
  { name: 'RACE', get text() { return ['BE THE FIRST OF THE PLAYERS TO CROSS THE FINISH LINE', `EVERYBODY STARTS ON THE LEFT WITH ${SKIND.race.bullets} BULLET${SKIND.race.bullets > 1 ? 'S' : ''}. RUNNING IS RISKY`] }, get bullets() { return SKIND.race.bullets }, once: 1, go: 'GO', from: SKIND.race.start,
    start() { STR.line = camX + SKIND.race.far; STR.startLine = camX + SKIND.race.start + 14 }, tick() { if (GAME.state !== 'fight') return; let best = null; for (const m of CROWD) if (m.p && !m.dead && m.x > STR.line && (!best || m.x > best.x)) best = m; if (best) finish(best, 'CROSSED THE LINE FIRST') },
    mind(m, q, dt) { if (!(m.fear > 0) && !(q.ix > .3)) m.left -= dt * (m.p ? 1.6 : 1); return q }, under() { const s = Math.round(STR.startLine - camX); g.globalAlpha = .7; R(g, s, WY, 3, SD, '#e8ecff'); g.globalAlpha = 1; const x = Math.round(STR.line - camX); if (x < -20 || x > viewW()) return; for (let i = 0; i < 3; i++) for (let z = 0; z < SD; z += 6) R(g, x + i * 6, WY + z, 6, 6, (i + z / 6) % 2 ? '#0f0d20' : '#e8ecff'); R(g, x + 7, WY - 70, 3, 70, '#c8ccec'); for (let i = 0; i < 20; i++) R(g, x + 10 + i % 5 * 5, WY - 70 + (i / 5 | 0) * 5, 5, 5, (i + (i / 5 | 0)) % 2 ? '#0f0d20' : '#e8ecff') } },
  { name: 'FINDERS KEEPERS', text: ['NOBODY HAS A GUN. THEY APPEAR ON THE STREET, AND EACH ONE IS DIFFERENT', 'WALK OVER ONE TO TAKE IT. THE CROWD PICKS THEM UP TOO, BUT NEVER FIRES'], guns: 1, once: 1, bullets: 0, go: 'FIND A GUN',
    start() { STR.guns = []; STR.nextGun = 1; STR.bag = [] },
    tick(dt) { const K = SKIND.finders; STR.guns = STR.guns.filter(o => o.x > camX - 20); for (const o of STR.guns) o.age += dt; if (GAME.state === 'fight' && (STR.nextGun -= dt) <= 0) { STR.nextGun = rnd(...K.every) / SNEAK.guns; if (STR.guns.length < K.most * Math.max(1, SNEAK.guns)) layGun() }
      for (const m of CROWD) { if (m.dead) continue; if (m.mag < 1) takeGun(m); if (m.gun !== m.shown && (m.out > 0 || (m.late = (m.late || 0) + dt) > K.told)) { m.shown = m.gun; m.late = 0 } } }, // whoever walks over a gun takes it, stranger or player, unless they have one with bullets
    mind(m, q, dt) { // strangers do not care about guns, bots go and get one
      if (!m.p || m.mag > 0 || m.fear > 0 || GAME.state !== 'fight') return q; if (m.eye && STR.guns.includes(m.eye) && (m.eyeT -= dt) > 0) return q.to ? q : { ix: m.eye.x - m.x, iz: m.eye.z - m.dz }; m.eye = null; if ((m.peek = (m.peek ?? rnd(.5, 3)) - dt) > 0) return q; m.peek = rnd(1, 3);
      const far = o => Math.hypot(o.x - m.x, o.z - m.dz), L = STR.guns.filter(o => o.x > camX + 60 && o.x < camX + viewW() - 14 && far(o) < 300).sort((a, b) => far(a) - far(b)); if (L[0]) { m.eye = L[0]; m.eyeT = 8; m.plan = { to: [L[0].x, L[0].z] }; m.left = 8 } return q },
    under() { for (const o of STR.guns) { const c = gunCanvas(gridOfGun(o.id)), x = Math.round(o.x - camX), y = WY + Math.round(o.z), k = Math.min(1, o.age / SKIND.finders.grow); const w = (c.width >> 1) + 6; g.globalCompositeOperation = 'lighter'; g.globalAlpha = k * (.75 + .25 * Math.sin(t * 3 + o.x)); g.drawImage(gspr('#ffb040'), x - w * 1.6, y - 20, w * 3.2, 40); g.globalCompositeOperation = 'source-over'; g.globalAlpha = k * .8; oval(o.x, o.z, w, 7, '#ffd070'); oval(o.x, o.z, w - 1, 6, '#3a3148'); g.globalAlpha = k; g.drawImage(c, x - (c.width >> 1), y - (c.height >> 1)) } g.globalAlpha = 1 },
    over() { for (const o of STR.guns) if (CROWD.some(m => !m.dead && Math.hypot(m.x - o.x, m.dz - o.z) < 26)) say(o.name, o.x - camX, WY + o.z + (o.z > SD - 18 ? -16 : 9), '#ffd070', 1, 1) } },
];
// --- FINDERS KEEPERS: guns on the ground. { id, name, x, z, mag, and its numbers from SGUNS } ---
const gridOfGun = id => GFC.get(id) || (GFC.set(id, gridFor({ id, att: {} })), GFC.get(id));
function layGun() { // each gun comes once before one comes again. It appears a little away from everybody, and never where a car or a stand hides it
  for (let i = 0; i < 60; i++) { const [x, z] = freeSpot(camX + 120, camX + viewW() - 30); if (STUFF.some(o => x > o.x0 - 14 && x < o.x1 + 14 && z > o.z1 - o.pic.height + o.foot - 8 && z < o.z1 + 6) || CROWD.some(m => !m.dead && Math.hypot(m.x - x, m.dz - z) < 22) || STR.guns.some(o => Math.hypot(o.x - x, o.z - z) < 60)) continue;
    if (!STR.bag.length) STR.bag = [...SGUNS].sort(() => Math.random() - .5); const q = STR.bag.pop(); return STR.guns.push({ ...WEAP[q.id], ...q, name: ARSENAL.find(a => a.id === q.id).name, mag: Math.max(1, Math.round(q.mag * SNEAK.bullets / SNEAK0.bullets)), x, z, age: 0 }) }
}
const gunBy = m => STR.guns.find(o => o.age > SKIND.finders.grow && Math.hypot(o.x - m.x, o.z - m.dz) < SKIND.finders.reach);
function takeGun(m) { const o = gunBy(m); if (!o) return; dropGun(m); STR.guns.splice(STR.guns.indexOf(o), 1); m.gun = o; m.mag = o.mag; m.draw = m.burst = m.out = m.want = 0 }
const swapGun = m => { if (GAME.state === 'fight') takeGun(m) };
function dropGun(m) { if (m.gun && m.mag > 0) STR.guns.push({ ...m.gun, mag: m.mag, x: m.x, z: m.dz, age: 0 }); m.gun = null; m.mag = kind().guns ? 0 : m.mag }
const kind = () => SNEAKS[STR.kind] || SNEAKS[0], maxMag = () => kind().bullets ?? SNEAK.bullets, chosen = () => SNEAKS[GAME.set.sneak] || { name: 'MIXED', text: ['ANOTHER KIND OF GAME EVERY ROUND', 'ITS RULES ARE SHOWN WHILE YOU FIND YOURSELF'] };
function rollKind() { // MIXED deals all kinds out before one comes again
  if (GAME.set.sneak < SNEAKS.length) return STR.kind = GAME.set.sneak; if (!STR.deck?.length) STR.deck = SNEAKS.map((q, i) => i).sort(() => Math.random() - .5); STR.kind = STR.deck.pop();
}
// somebody reached the goal of this kind: the round is over
function finish(m, how) { if (GAME.state !== 'fight' || STR.first) return; STR.first = m.p; STR.how = how }
function blast(b, K, by = null) {
  const x = b.x, y = WY; ZO = b.z; for (let i = 0; i < 40; i++) { const a = Math.random() * 6.3, v = rnd(30, 190); P.push({ x, y: y - 4, vx: Math.cos(a) * v, vy: Math.sin(a) * v * .6 - 60, g: 170, l: rnd(.25, .8), m: .8, s0: 4 + i % 3, s1: 1, c: ['#fff0b0', '#ffb040', '#ff6a18', '#5a5468'][i % 4], a: 1 }) } puff(x, y - 6, 12, '#6a6478', 80); LGT.push({ x, y: y - 8, r: 90, c: '#ff8a30', l: .25, m: .25 }); ZO = 0;
  for (const v of CROWD) if (!v.dead && ((v.x - x) / K.wide) ** 2 + ((v.dz - b.z) / K.deep) ** 2 < 1) fall(v, by, { x: v.x, y: WY + v.dz - 14, vx: Math.sign(v.x - x || 1) * 300, vy: -60, why: 'WAS HIT BY A BOMB' });
}
// a stranger with a gun: now and then picks anybody at all, holds the gun on them for a moment and fires
function gunman(m, dt) {
  const idle = { mx: 0, mz: 0, ax: 0, ay: 0 }; if (GAME.state !== 'fight' || m.fear > 0) m.mark = null; else if (!m.mark && (m.itch -= dt) <= 0) { m.itch = rnd(...SKIND.trigger.pause); m.mark = pickOf(CROWD.filter(v => v !== m && !v.dead && v.x > camX && v.x < camX + viewW() && Math.hypot(v.x - m.x, v.dz - m.dz) < Math.min(260, SNEAK.range))); m.aimT = 0; m.miss = rnd(-1, 1) * SKIND.trigger.err }
  if (!m.mark) { gunTick(m, idle, dt); m.was = idle; return false } m.aimT += dt; const v = m.mark, c = { ...idle, ang: Math.atan2(v.dz - m.dz, v.x - m.x) + m.miss, aim: true, fire: m.aimT > SKIND.trigger.wait }; gunTick(m, c, dt); m.was = c; if (m.aimT > SKIND.trigger.wait + .35) m.mark = null; return true;
}
