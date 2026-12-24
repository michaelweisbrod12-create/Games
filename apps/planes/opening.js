// The test scenes for the opening: the airship bursts out of a cloud, and defending it from the deck. Only used here, like world.js.
// The sky, the light and the deck gun of the real scene come from the Landscape, Lighting and Guns apps.
const OPEN = { 'Ship bursts from the cloud': 'burst', 'Defend the ship': 'defend', 'Transport drops boarders': 'board' }, EB = [], SKYY = GY * T - 2500;
let scene = null, ship = null, wave = 0, waveT = 0, downed = 0, gunT = 0, sceneT = 0, wall = [], trans = null, men = [];
// a rebel as a picture, a stand-in for the real people of the Characters and Animation apps. r = turned by, from the feet
const rebMan = new Image(); rebMan.src = '../pool/' + POOL.characters.cast.find(q => q.id === 'rebel').picture;
const manPic = (x, y, i, f = 1, r = 0) => { g.save(); g.translate(Math.round(x - camX), Math.round(y - camY) - 14); g.rotate(r); g.scale(f, 1); g.drawImage(rebMan, -20, 14 - 40); g.restore() };
const dropMan = (x, y, i, f) => men.push({ x: x - ship.x, y, to: x - ship.x + f * (34 + (i >> 1) * 26) * (i % 2 ? -1 : 1), f: i % 2 ? -f : f, r: 0 });
const manAt = () => ({ x: pl.x, y: pl.y - 16 }), shoot = b => EB.push(b);
const hullSpot = () => { const x = 330 + Math.random() * 1100; return [x, itp(WST, x) + Math.random() * (itp(WSB, x) - itp(WST, x))] };
function foe(z, onShip, far) {
  const s = Math.random() < .5 ? -1 : 1, x = ship.x + s * (onShip ? far : 0) + (onShip ? 0 : pl.x - ship.x + s * (far + Math.random() * 160)), y = onShip ? ship.y - 260 + Math.random() * 520 : pl.y - 40 - Math.random() * 190, r = spawnRebel(x, y, s > 0 ? Math.PI : 0, z, onShip ? hullSpot() : null);
  if (onShip) r.pick = hullSpot; return r;
}
function startScene(id) {
  scene = id; for (const L of [EB, REB, SHL, BUL, DEB, BUBS, RIP, P, LGT, TX, FL, CONT]) L.length = 0;
  wave = downed = gunT = sceneT = 0; waveT = 2; msgT = 0; cox = coy = 0; plane.dead = 0; pl.plane = false; pl.dying = 0; pl.hp = MAXHP; ship = newWarship(START, SKYY); ship.vx = 45; trans = null; men = [];
  if (id === 'burst') {
    ship.x -= 1250; ship.vx = 560; wall = [];
    for (let i = 0; i < 130; i++) { const u = Math.random() * 2 - 1, v = Math.random() * 2 - 1; wall.push({ i: i % 5, x: START - 1000 + u * 900, y: SKYY - 30 + v * 330 * Math.sqrt(1 - u * u * .8), f: i % 3 > 0, s: 1 + Math.random() * 1.1 }) }
    for (let i = 0; i < 9; i++) foe(i % 3 ? 1 : -1, true, 700 + i * 60);
  } else if (id === 'board') { wall = []; ship.vx = 0; pl.x = ship.x - 160; pl.y = warDeck(ship, pl.x); pl.face = 1; const y = pl.y; trans = newTransport(ship.x + 1150, y - 330, { to: [ship.x + 20, y - 112], f: -1, n: 6, stay: 6 }); foe(-1, true, 700); foe(-1, true, 900)
  } else { wall = []; pl.x = ship.x; pl.y = warDeck(ship, ship.x); pl.ground = true; for (let i = 0; i < 4; i++) foe(-1, true, 700 + i * 90) }
}
function tickOpening(dt) {
  if (dt <= 0) return; sceneT += dt; ship.vy = Math.sin(sceneT * .7) * 3;
  if (scene === 'burst') { ship.vx += (45 - ship.vx) * Math.min(1, dt * .32); ship.pw = clamp(ship.vx / 500 + .45, .5, 1) }
  updWarship(ship, dt, scene === 'burst' ? REB : REB.filter(r => r.z < 0), shoot);
  if (scene === 'defend') {
    const ix = (K.KeyD || K.ArrowRight ? 1 : 0) - (K.KeyA || K.ArrowLeft ? 1 : 0), [a, b] = WSP.deck, wx = camX + mx * zoom, wy = camY + my * zoom;
    pl.vx = ix * (K.ShiftLeft ? 120 : 62); pl.x = clamp(pl.x + (pl.vx + ship.vx) * dt, ship.x + a + 6 - WSP.cx, ship.x + b - 6 - WSP.cx); pl.y = warDeck(ship, pl.x); pl.face = wx < pl.x ? -1 : 1;
    gunT -= dt; const gun = POOL.guns.guns.find(q => q.id === 'tesla');
    if ((mdown || K.Space) && gunT <= 0 && !(pl.dying > 0)) { gunT = gun.secondsPerShot; const o = manAt(), q = Math.atan2(wy - o.y, wx - o.x) + (Math.random() - .5) * .04; shoot({ x: o.x + Math.cos(q) * 14, y: o.y + Math.sin(q) * 14, vx: Math.cos(q) * 900 + ship.vx, vy: Math.sin(q) * 900, l: .9, dmg: gun.damage, c: '#9a62ff', c2: '#d9c4ff', z: 1, me: 1 }) }
    if (!REB.some(r => r.z > 0)) { waveT -= dt; if (waveT <= 0) { waveT = 3; wave++; for (let i = 0; i < Math.min(6, 1 + wave); i++) foe(1, false, 480 + i * 70) } }
    if (pl.dying > 0 && (pl.dying -= dt) <= 0) startScene('defend');
  }
  if (trans) { const y = pl.y = warDeck(ship, pl.x); updTransport(trans, dt, y, dropMan) }
  for (const m of men) { if (m.vy !== undefined) { m.vy += 420 * dt; m.x += (m.vx - ship.vx) * dt; m.y += m.vy * dt; m.r += m.vr * dt; const y = warDeck(ship, ship.x + m.x); if (y !== null && m.y >= y) { m.vy = undefined; m.y = y - 5; m.r = Math.PI / 2 * m.f; m.to = m.x + m.vx * .1; m.lie = 2.5; puff(ship.x + m.x, y, 8, '#8a86a8', 60); SHK = .3 } } else { if (Math.abs(m.to - m.x) > 1) m.x += Math.sign(m.to - m.x) * 46 * dt; if (m.lie > 0) m.lie -= dt; else { m.r *= Math.exp(-6 * dt); m.y = warDeck(ship, ship.x + m.x) ?? m.y } } }
  const live = z => REB.filter(r => r.z === z && !r.dead).length;
  if (scene === 'burst') { if (live(1) < 6) foe(1, true, 1150) } if (live(-1) < (scene === 'board' ? 2 : 4)) foe(-1, true, 1150);
  updRebels(dt, ship, manAt(), shoot);
  for (let i = EB.length; i--;) {
    const b = EB[i]; b.x += b.vx * dt; b.y += b.vy * dt; b.l -= dt; let gone = b.l <= 0;
    if (!gone && !b.reb) { const r = hitRebel(b); if (r) { gone = true; if (r.dead && b.me && downed++ % 3 === 0 && men.length < 6) { const d = r.x < pl.x ? -1 : 1, o = throwPilot(r, [clamp(pl.x + d * 70, ship.x - 160, ship.x + 160) + ship.vx * 1.1, pl.y]); men.push({ ...o, x: o.x - ship.x, vr: 11 * d, r: 0, f: -d }) } } }
    if (!gone && b.reb) {
      if (scene === 'defend' && b.z > 0 && Math.abs(b.x - pl.x) < 6 && b.y > pl.y - 28 && b.y < pl.y) { gone = true; sparks(b.x, b.y, b); if (!(pl.dying > 0)) { pl.hp -= b.dmg; if (pl.hp <= 0) { pl.dying = 2; msg = 'You are down. Again from the start'; msgT = 2 } } }
      else if (inWarship(ship, b.x, b.y) && Math.random() < dt * 14) { gone = true; sparks(b.x, b.y, b); hitWarship(ship, b.x, b.y, b.dmg) }
    }
    if (gone) EB.splice(i, 1);
  }
  for (const c of DEB) { c.l -= dt; c.vy += 500 * dt; c.x += c.vx * dt; c.y += c.vy * dt; c.r += c.vr * dt; if (c.burn > 0) { c.burn -= dt; if (Math.random() < dt * 14) puff(c.x, c.y, 1, '#3a3430', 14) } }
  for (let i = DEB.length; i--;) if (DEB[i].l <= 0 || DEB[i].y > SKYY + 1500) DEB.splice(i, 1);
  // a close view on the deck, a wide one of the whole ship when it bursts out
  const Z = scene === 'burst' ? 2.6 + 2 * clamp(sceneT / 5, 0, 1) ** .7 : scene === 'board' ? 1.45 : 2; zoom = zoomTo = Z; VWz = Math.ceil(VW * Z); VHz = Math.ceil(VH * Z);
  const tx = scene === 'burst' ? START + 40 + (ship.x - START - 40) * clamp((sceneT - 1.2) / 4, 0, 1) : scene === 'board' ? ship.x : pl.x + (mx - VW / 2) * .5, ty = scene === 'burst' ? SKYY : scene === 'board' ? pl.y - 92 : pl.y - 62 + (my - VH / 2) * .4;
  camX = Math.round(tx - VWz / 2); camY = Math.round(ty - VHz / 2);
}
const puffs = front => { for (const c of wall) if (c.f === front) { const q = cloudImg(c.i), w = q.S.w * c.s, h = q.S.h * c.s, x = c.x - w / 2 - camX, y = c.y - h / 2 - camY; if (x < VWz && y < VHz && x + w > 0 && y + h > 0) g.drawImage(q.c, Math.round(x), Math.round(y), Math.round(w), Math.round(h)) } };
function shots(z) { for (const b of EB) if (b.z === z) { const v = Math.hypot(b.vx, b.vy), c = b.vx / v, s = b.vy / v, n = zoom > 2.2 ? 2 : 1; for (let i = 0; i < 13; i += n) R(g, Math.round(b.x - camX - c * i), Math.round(b.y - camY - s * i), n, n, i < 4 ? '#ffffff' : i < 8 ? b.c2 : b.c) } }
function paintOpening() {
  const G = g.createLinearGradient(0, 0, 0, VHz); G.addColorStop(0, '#3a3a86'); G.addColorStop(.6, '#7a6cc0'); G.addColorStop(1, '#d49ac0'); g.fillStyle = G; g.fillRect(0, 0, VWz + 1, VHz + 1);
  skyClouds(false, VWz, VHz); puffs(false); drawRebels(-1); shots(-1);
  drawWarship(ship); if (scene !== 'burst') drawPl(); if (trans) drawTransport(trans, warDeck(ship, ship.x), manPic); for (const m of men) manPic(ship.x + m.x, m.y, 0, m.f, m.r);
  drawRebels(1); for (const c of DEB) { g.save(); g.globalAlpha = Math.min(1, c.l / 2); g.translate(Math.round(c.x - camX), Math.round(c.y - camY)); g.rotate(c.r); g.drawImage(c.img, -c.ox, -c.oy); g.restore() }
  shots(1); puffs(true); g.globalAlpha = 1;
}
function hudOpening(W, H) {
  if (scene !== 'defend') return; txt('Wave ' + wave, 10, 10, '#ffffff'); txt('Shot down ' + downed, 10, 24, '#ffd98a'); txt('Health', W - 10, 10, '#ffffff', 'right'); R(g, W - 90, 24, 80, 5, '#2a0a1e'); R(g, W - 90, 24, Math.round(80 * clamp(pl.hp / MAXHP, 0, 1)), 5, '#ff3f8a');
  const x = mx / VW * W, y = my / VH * H; for (const [a, b, w, h] of [[-7, 0, 4, 1], [4, 0, 4, 1], [0, -7, 1, 4], [0, 4, 1, 4]]) R(g, Math.round(x + a), Math.round(y + b), w, h, '#ffffff');
}
