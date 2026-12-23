// ---------- test tools, added to the game's own code by apps/lib/engine.js ----------
const lab = (() => {
  const S0 = SEC[23].x0 * T, MID = S0 + 700 * T, hills = Float32Array.from(GHT);
  let on = false, speed = 1, tick = null, boxes = false, solo = null, clock = null, dummy = null, over = null, zoomTo = 0, free = null;
  // --- the empty test area: the mountain road section, flat and without its scenery ---
  const back = (W, H) => { const y0 = Math.round(GY * T - camY); R(g, 0, 0, W, H, '#191640');
    for (let x = -((camX * .5 | 0) % 32); x < W; x += 32) R(g, x, 0, 1, H, '#231f54');
    for (let y = ((-camY * .5 | 0) % 32) - 32; y < H; y += 32) R(g, 0, y, W, 1, '#231f54');
    if (pl.plane) for (let k = 1; k < 12; k++) { const y = y0 - k * 250; if (y > -10 && y < H) { R(g, 0, y, W, 1, '#4a44a0'); txt(k * 500 + ' m', 6, y - 10, '#a49cff') } } };
  const floor = () => { const X0 = Math.floor(camX / 8) * 8; for (let x = X0; x < camX + VWz + 8; x += 8) { const y = Math.round(GY * T - GH(x) - camY); R(g, x - camX, y, 8, VHz, '#2b2760'); R(g, x - camX, y, 8, 2, '#8045ff'); if (x % 160 === 0) R(g, x - camX, y + 2, 2, 60, '#4a44a0') }
    if (pl.car || !CAR.gar) for (let x = Math.floor(camX / 40) * 40; x < camX + VWz + 40; x += 40) for (const k of [0, 1, 2]) R(g, x - camX, Math.round(roadTop(x) + laneY(k) + 5 - camY), 18, 1, '#6a62d0') };
  const swap = { wildM: [wildM, back], wildGround: [wildGround, floor], wildLights: [wildLights, () => {}], updHunters: [updHunters, () => {}], updGame: [updGame, () => {}], forAmb: [forAmb, a => a] };
  wildM = (...a) => swap.wildM[+on](...a); wildGround = (...a) => swap.wildGround[+on](...a); wildLights = (...a) => swap.wildLights[+on](...a);
  updHunters = (...a) => swap.updHunters[+on](...a); updGame = (...a) => swap.updGame[+on](...a); { const f = forAmb; forAmb = a => on ? '#ffffff' : f(a) }
  { const f = plX, n = placeName; try { plX = () => on ? [S0 + 40, S0 + 1400 * T] : f() } catch (e) {} placeName = () => on ? 'Test area' : n(); drawDev = () => { DVB.length = 0 } }
  const camp = HUS.map(c => c.x), hide = () => HUS.forEach((c, i) => { c.x = on ? S0 + 30 : camp[i]; c.gone = on }, road.forEach(([L, all]) => { L.length = 0; if (!on) L.push(...all) }));
  // the test area keeps the other cars of that road out
  const road = RTR.filter(L => L.length && L.every(c => c.x > SEC[23].x0 * T && c.x < SEC[23].x1 * T)).map(L => [L, [...L]]);
  const shape = f => { for (let i = 0; i < GHT.length; i++) GHT[i] = on ? Math.max(0, f(NX0 + i * 2 - MID)) : hills[i] };
  const quiet = () => { wanted = false; heat = 0; PH = 0; STM.on = 0; toast = 0 };
  function clean() { free = null; tick = null; over = null; zoomTo = 0; if (dummy) { CIV.splice(CIV.indexOf(dummy), 1); dummy = null } for (const k in K) K[k] = 0; mdown = rdown = false; paused = false;
    if (pl.plane) { pl.plane = false; resetPlane() } if (pl.car) pl.car = false; pl.trn = null; pl.wk = null; parkCar(); dvClear(); inside = null; for (const k of ['atk', 'reloading', 'slide', 'ads', 'land']) pl[k] = 0; pl.cover = null; pl.rp = null; pl.pose = null; GND.length = 0; JMO = 0 }
  const settle = () => { zoom = 1; VWz = VW; VHz = VH; fade = 0; toast = 0; msg = ''; msgT = 0; LOAD = null; SET.dev = true };
  const api = {
    // f(x) = height of the ground in pixels, x counted from the middle
    stage(f = () => 0) { clean(); on = true; hide(); shape(f); curSec = 23; placeIn(MID, gAt(MID)); pl.dz = 9; camX = Math.round(MID - VW / 2); clock = 12; settle() },
    scene(s, tile, h = 21) { clean(); on = false; hide(); shape(); curSec = s; const X = (SEC[s].x0 + tile) * T + 8; placeIn(X, gAt(X)); pl.dz = 9; camX = Math.round(clamp(X - VW / 2, SEC[s].x0 * T, SEC[s].x1 * T - VW)); clock = h; settle() },
    spot(name, h = 21) { const q = DVL().find(q => q[0] === name); if (!q) throw new Error('No place called ' + name); clean(); on = false; hide(); shape(); dvGo(q); clock = h; settle(); if (inside) { zoom = .5; VWz = VW / 2; VHz = VH / 2 } },
    spots: () => DVL().map(q => q[0]),
    time(h) { clock = h }, speed(k) { speed = k }, boxes(v) { boxes = v }, zoom(k) { zoomTo = k },
    keys(o) { for (const k in K) K[k] = 0; for (const k of o) K[k] = 1 }, mouse(d, r = false) { mdown = d; rdown = r }, aim(x, y) { mx = x * VW; my = y * VH; aimMode = 'mouse' },
    each(f) { tick = f }, state: () => ({ x: pl.x - MID, y: pl.y, vx: pl.vx, ground: pl.ground, hp: pl.hp, plane: pl.plane, car: pl.car, kmh: Math.round(Math.abs(CAR.vx) * KPH), sec: curSec, inside: inside ? inside.n || true : null, gun: HB[sel] && HB[sel].id, dummy: dummy && dummy.hp, hits: api.hits }),
    hits: 0, set(o) { Object.assign(pl, o) },
    // --- cars and planes ---
    cars: () => CARL0.map(id => ({ id, name: CARM[id].n, note: CARM[id].d, top: CARM[id].top })),
    car(id) { api.stage(); CARS = [newCar(id)]; CUR = 0; applyCar(true); Object.assign(CAR, { gar: 0, x: MID, ly: laneY(2), lane: 2, dir: 1, turn: 1, vx: 0, vl: 0, w: null, yw: null, perp: 0, ut: null }); CSET = setTop(); pl.car = true; pl.x = MID; tick = () => { MYC().gas = CARM[id].tank; if (pl.x > S0 + 1380 * T || pl.x < S0 + 40 * T) { CAR.x = MID; pl.x = MID } } },
    planes: () => Object.keys(PTYPES).map(id => ({ id, name: PTYPES[id].n, note: PTYPES[id].d })),
    plane(id) { api.stage(); PTYPE = id; OWNED.add(id); resetPlane(); plane.x = MID; plane.y = GY * T - PW; plane.gx = MID + 10; boardPlane(); tick = () => { PFU[id] = PTYPES[id].tank; if (plane.x > S0 + 1340 * T || plane.x < S0 + 80 * T) { const d = MID - plane.x; plane.x += d; pl.x += d } } },
    // --- guns ---
    guns: () => Object.keys(GUNART).filter(id => WEAP[id].mag || WEAP[id].knife).map(id => ({ id, name: WEAP[id].name, dmg: WEAP[id].dmg, mag: WEAP[id].mag || null, wait: WEAP[id].cd })),
    range(id) { api.stage(); api.gun(id); const x = MID + 125; dummy = mkCiv(x, 0); Object.assign(dummy, { sec: 23, minX: x, maxX: x, spd: 0, pause: 1e9, face: -1, dz: 9, dzT: 9, y: gAt(x), oy: gAt(x), test: 1 }); dummy.L = mkLook(7); api.hits = 0; let hp = 30, down = 0;
      tick = dt => { const v = dummy; if (v.hp < hp && v.hp > -1e3) api.hits += hp - v.hp; if (v.dead) { down += dt; if (down > 1.6) { resetCiv(v); down = 0 } } hp = v.hp; Object.assign(v, { x, minX: x, maxX: x, dz: 9, dzT: 9, face: -1, vx: 0, walk: 0, kb: 0, fgt: 0, panic: 0, flee: 0, sc: null, cow: 0, angry: 0, gone: 0, pause: 1e9 }) } },
    gun(id) { HB[0] = { id, n: 1, mag: WEAP[id].mag }; sel = 0; pl.reloading = 0 },
    // --- pictures ---
    pic(kind, id) { const c = document.createElement('canvas'), G0 = g, k = c.getContext('2d'), size = (w, h) => { c.width = w; c.height = h; k.imageSmoothingEnabled = false };
      if (kind === 'plane') { size(96, 56); const q = PTYPES[id]; paintPlane(k, q.pal === 'PLP' ? PLP : q.pal, { ...q.opt, prop: 0, pv: 0, flap: 0, pilot: null, hit: 0 }) }
      else if (kind === 'gun') { const q = gunCanvas(WEAP[id].grid); size(q.width, q.height); k.drawImage(q, 0, 0) }
      else if (kind === 'car') { size(110, 56); g = k; try { drawCar3({ st: CARM[id].st, brk: 0 }, 0, 55, 46) } finally { g = G0 } }
      return c.toDataURL() },
    cast: () => cast().map(({ o, ...q }) => q),
    portrait(id) { const q = cast().find(q => q.id === id), c = document.createElement('canvas'), k = c.getContext('2d'), G0 = g, X0 = camX, Y0 = camY; c.width = 56; c.height = 56; k.imageSmoothingEnabled = false; const o = q.o;
      const keep = { ...o }; g = k; camX = Math.round(o.x) - 26; camY = Math.round(o.y) - 52; try { Object.assign(o, { hurt: 0, atk: null, vx: 0, dv: 0, dead: false, ko: 0, rp: null, ang: o === pl ? .1 : keep.ang, face: 1 }); if (o !== pl) o.ang = .35; (o === pl ? drawPlayer : o.civ ? drawCiv : drawCop)(o) } finally { Object.assign(o, keep); g = G0; camX = X0; camY = Y0 } const f = document.createElement('canvas'); f.width = 40; f.height = 44; f.getContext('2d').drawImage(c, -14, -11); return f.toDataURL() },
    // --- scenes ---
    scenes: () => SEC.map((s, i) => ({ i, name: s.n, tiles: s.x1 - s.x0 })),
    // free camera at a share u of the scene; layer = null for everything
    look(s, u = .5, h = 21) { if (free && free.s === s && !over) { free.u = u; clock = h; return } api.scene(s, 20, h); pl.x = -1e4; free = { s, u }; aimCam() },
    layers(s) { return layersOf(s).map(l => l[0]) },
    layer(s, name) { const q = name && layersOf(s).find(l => l[0] === name); solo = q ? q[1]() : null },
    snap(w = 384, h = 216) { draw(); draw(); const c = document.createElement('canvas'); c.width = w; c.height = h; const k = c.getContext('2d'); k.drawImage(cv, 0, 0, w, h); return c.toDataURL('image/jpeg', .85) },
    links: () => links(),
    // --- menus ---
    menu(name) { menus[name]() }, menus: () => Object.keys(menus),
    storm(v) { STM.on = v ? 60 : 0; STM.k = v ? 1 : 0; stormy = v }, frames: () => frames, error: () => bad,
    act(name) { acts[name]() }, acts: () => Object.keys(acts),
  };
  let stormy = false, frames = 0, bad = null;
  const aimCam = () => { const S = SEC[free.s]; camX = Math.round(S.x0 * T + free.u * ((S.x1 - S.x0) * T - VWz)); const x = camX + VWz / 2; camY = Math.round(clamp(gAt(x) - 20 - VHz * .55 + (free.s === 1 ? -20 : 16), -SKYUP, MH * T - VHz)); if (free.s > 21 || hasRoad(free.s)) camY = Math.round(roadTop(x) + RH + 30 - VHz) };
  const layersOf = s => { if (s === 24) mkWild(); else if (s > 16) mkAlps(); const L = [['Sky', () => 'sky']], add = (n, f) => L.push([n, f]);
    if (s === 24) for (const [k, n] of [['L1', 'Far trees'], ['L2', 'Middle trees'], ['L3', 'Near trees']]) add(n, () => [WLA[k]]);
    else if (s > 16) { add('Far Alps', () => [ALP.A]); add('Near Alps', () => [ALP.B]); if (s < 23) add('Foothills', () => [ALP.C]); if (s === 20 || s === 21) add('Castle hills', () => [ALP.S]); if (s === 22) add('Rock wall', () => [ALP.D]) }
    else { add('Alps skyline', () => [PANO]); add('Far shore', () => [SHORE[s > 2 ? 0 : s]]); if (s === 1) add('Lake waves', () => [LAKEW]); else if (s === 2) { add('Far forest', () => [FOR1]); add('Near forest', () => [FOR2]) }
      else { add('Far city', () => [CITY2]); add('Middle city', () => [CITY]); if (s !== 13) { add('Near city', () => [CITY3]); add('Nearest city', () => [CITY4]) } } }
    if (s < 22) add('Buildings and street', () => [s > 16 ? wc5 : s > 13 ? wc4 : s > 9 ? wc3 : s > 2 ? wc2 : wc]); return L };
  // --- who is in the game, taken from its own lists ---
  function cast() { const L = [], add = (id, name, role, o, secs) => o && L.push({ id, name, role, secs: [...new Set(secs)], o }), sx = o => secOf(o.x);
    add('player', 'The player', 'You', pl, SEC.map((_, i) => i));
    const cop = COPS.filter(c => !c.bandit && !c.sn); add('police', 'Police officer', 'Walks the wealthy streets', cop.find(c => c.sec) || cop[0], cop.map(sx)); const sn = COPS.filter(c => c.sn); add('sniper', 'Palace sniper', 'On the towers in the old town', sn[0], sn.map(sx));
    const cg = CG.filter(c => c.cg && !c.hu); add('castle', 'Castle guard', 'Guards Chillon', cg.find(c => !c.sn), cg.map(sx));
    add('trader', 'Camp trader', 'Sells the Hunting Rifle', HUS.find(c => c.role === 'trade'), [23]); add('buyer', 'Game buyer', 'Buys what you hunt', HUS.find(c => c.role === 'game'), [23]); add('hunter', 'Hunter', 'Lives at the camp', HUS.find(c => !c.role), [23]);
    const seen = new Set(); for (const k of KEEP) { const n = k.b.n; if (seen.has(n)) continue; seen.add(n); add('keep-' + n, n, 'Shopkeeper', k, [secOf(k.b.x * T + 8)]) }
    const by = {}; for (const v of CIV) if (!v.vendor && !v.test) { const s = v.sec || secOf(v.x); (by[s] ||= []).push(v) } for (const s in by) add('folk-' + s, 'People of ' + SEC[s].n, by[s].length + ' passers-by', by[s][0], [+s]); return L }
  // --- how the scenes hang together, read from the game's own doors, alleys, crossings and exits ---
  function links() { const L = [], add = (a, b, how) => { if (a === b || b == null) return; const k = [a, b].sort((x, y) => x - y).join('-') + how; if (!L.some(q => q.k === k)) L.push({ k, a, b, how }) };
    add(0, 1, 'Walk or fly on'); add(1, 2, 'Walk or fly on'); for (const e of ALE) if (e.to && !e.closed) add(e.s, e.to.s, e.xc ? 'Crossing' : e.to.d === 'lr' ? 'Road' : 'Alley'); for (const q of XC) add(q.s, q.to, 'Crossing'); for (const e of HEX) add(22, e.s, 'Highway'); add(0, 3, 'Bridge'); add(3, 22, 'Highway');
    for (const k in ENDS) { const e = ENDS[k], a = parseInt(k); if (Array.isArray(e)) add(a, e[0], 'Road'); else if (e.hw === -1) add(a, 22, 'Highway') }
    const best = {}; for (const q of L) best[[q.a, q.b].sort((x, y) => x - y).join('-')] ||= q; return Object.values(best) }
  const shop = (k, s, t) => () => { api.scene(s, t); openGP(k) };
  const menus = {
    'HUD': () => api.scene(3, 60), 'Pause menu': () => { api.scene(3, 60); openMenu() }, 'Controls': () => { api.scene(3, 60); openMenu(); menuPg = 'controls' }, 'Settings': () => { api.scene(3, 60); openMenu(); menuPg = 'settings' },
    'Loading screen': () => { api.scene(3, 60); tick = () => { LOAD = { t: .8, to: 3, from: 3, sw: 1 } } },
    'Chest': () => { api.spot('Your flat'); chestOpen = true }, 'Workbench': () => { api.spot('Your flat'); openWS() }, 'Wardrobe': () => { api.spot('Your flat'); aptUI = 'ward' }, 'Mirror': () => { api.spot('Your flat'); aptUI = 'mirror' }, 'Kitchen': () => { api.spot('Your flat'); aptUI = 'cook' },
    'Car dealer': shop('deal', 10, 100), 'Workshop': shop('tune', 11, 60), 'Construction office': shop('build', 10, 100), 'Gas station': shop('gas', 11, 60), 'Body shop': shop('pro', 11, 60), 'Hospital': shop('hosp', 10, 42), 'Insurance': shop('ins', 10, 42), 'Aero shop': shop('air', 13, 40), 'Airport desk': () => { api.scene(13, 40); openDesk(AECL[0]) },
  };
  // --- single moves, played over and over ---
  const loop = (every, f, o = {}) => { api.stage(); if (o.gun) api.gun(o.gun); else { HB[0] = null; sel = 0 } let w = .2; const x0 = pl.x; tick = dt => { if (o.hold) for (const k of o.hold) K[k] = 1; if (o.stay && Math.abs(pl.x - x0) > 500) { camX -= pl.x - x0; pl.x = x0 } if (o.each) o.each(dt); w -= dt; if (w <= 0) { w = every; f && f() } }; api.aim(.8, .55); zoomTo = .5 };
  const hit = k => () => startAtk(pl, k);
  const acts = {
    'Stand': () => loop(9, null), 'Walk': () => loop(9, null, { hold: ['KeyD'], stay: 1 }), 'Run': () => loop(9, null, { hold: ['KeyD', 'ShiftLeft'], stay: 1 }), 'Run with a gun': () => loop(9, null, { hold: ['KeyD', 'ShiftLeft'], stay: 1, gun: 'pistol' }), 'Limp': () => loop(9, null, { hold: ['KeyD'], stay: 1, each: () => { pl.limp = 5 } }),
    'Jump': () => loop(1.4, () => { K.Space = 1; setTimeout(() => { K.Space = 0 }, 80) }), 'Crouch': () => loop(9, null, { hold: ['KeyC'] }), 'Crouch walk': () => loop(9, null, { hold: ['KeyC', 'KeyD'], stay: 1 }), 'Slide': () => { let c = 0; loop(9, null, { hold: ['KeyD', 'ShiftLeft'], stay: 1, each: dt => { c += dt; K.ControlLeft = c % 2.2 > 1.4 && c % 2.2 < 1.9 ? 1 : 0 } }) },
    'Jab': () => loop(.9, hit('jab')), 'Cross': () => loop(.9, hit('cross')), 'Body hit': () => loop(.9, hit('body')), 'Uppercut': () => loop(1.1, hit('upper')), 'Kick': () => loop(1.1, hit('kick')), 'Stomp': () => loop(1.1, hit('stomp')),
    'Knife, high': () => loop(1, hit('khi'), { gun: 'knife' }), 'Knife, middle': () => loop(1, hit('kmid'), { gun: 'knife' }), 'Knife, low': () => loop(1, hit('klo'), { gun: 'knife' }),
    'Reload': () => loop(2.4, () => { HB[0].mag = 0; startReload() }, { gun: 'rifle' }), 'Shoot': () => loop(1, () => { mdown = true; setTimeout(() => { mdown = false }, 60) }, { gun: 'pistol' }), 'Knocked out': () => loop(3.4, () => { pl.ko = 2; pl.thud = 0 }),
  };
  // --- hook into the game loop ---
  const update0 = update, draw0 = draw;
  update = dt => { if (clock !== null) TOD = clock; if (stormy) { STM.on = 60; STM.k = 1 } else if (on || clock !== null) { STM.on = 0; STM.k = 0; STM.cd = 200 } if (on || clock !== null) quiet(); if (stormy) { STM.on = 60; STM.k = 1 }
    if (on) { pl.hp = MAXHP; HUW = 0 } dt *= speed; if (tick && !paused) tick(dt); if (free) { t += dt; tickSky(dt); carsTick(dt); updCiv(dt); LOAD = null; aimCam(); return }
    update0(dt); if (zoomTo && !pl.car && !pl.plane) { zoom = zoomTo; VWz = Math.ceil(VW * zoom); VHz = Math.ceil(VH * zoom); camX = Math.round(pl.x - VWz / 2); camY = Math.round(pl.y - VHz * .72 + (pl.dz || 0)) } };
  const frameBoxes = () => { const o = dummy; if (!o || o.dead) return; const k = cv.width / VWz, y = o.y + (o.dz || 0) - camY, x = o.x - camX, c = g; c.save(); c.lineWidth = Math.max(1, k * .5); c.font = Math.round(6 * k) + 'px "Press Start 2P", monospace'; c.textAlign = 'left';
    for (const [z, a, b, col] of [['head', -33, -23, '#ff5a6a'], ['body', -23, -13, '#ffd040'], ['legs', -13, 0, '#38e8ff']]) { c.strokeStyle = col; c.strokeRect((x - 6) * k, (y + a) * k, 12 * k, (b - a) * k); c.fillStyle = col; c.fillText(z + ' x' + ZM[z], (x + 12) * k, (y + b - 2) * k) } c.restore() };
  const soloDraw = () => { const c = wbx, D = c.drawImage, F = c.fillRect, L = solo; let drawn = false; const G0 = g; WN = 1; WB = bufCv(WBB, VWz, VHz); wbx = WB.k; g = wbx; g.setTransform(1, 0, 0, 1, 0, 0); g.globalAlpha = 1; g.globalCompositeOperation = 'source-over'; g.fillStyle = '#0b0918'; g.fillRect(0, 0, VWz, VHz);
    const k = wbx; k.drawImage = function (im, ...a) { if (L === 'sky') { drawn = true; return } if (L.includes(im)) D.call(this, im, ...a) }; k.fillRect = function (...a) { if (L === 'sky' && !drawn && this.globalCompositeOperation === 'source-over') F.apply(this, a) };
    try { drawWorld(VWz, VHz) } finally { delete k.drawImage; delete k.fillRect; g = G0 } g.setTransform(1, 0, 0, 1, 0, 0); g.globalAlpha = 1; g.globalCompositeOperation = 'source-over'; g.imageSmoothingEnabled = false; g.drawImage(WB, 0, 0, VWz, VHz, 0, 0, cv.width, cv.height); hudg.clearRect(0, 0, HUDC.width, HUDC.height) };
  draw = () => { try { if (solo && free) { soloDraw(); wq.clearRect(0, 0, WFX.width, WFX.height) } else { draw0(); if (free) hudg.clearRect(0, 0, HUDC.width, HUDC.height); if (boxes) frameBoxes() } frames++ } catch (e) { bad = String(e.stack || e); throw e } };
  addEventListener('error', e => { bad ||= e.message });
  return api;
})();
