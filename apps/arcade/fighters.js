// The people who fight, players and bots alike: moving, aiming, shooting, stabbing, being hit, and how they are drawn.
const F = []; // everybody in this match
// every spark, shot and shell remembers the lane it was made in: ZO is the lane of whoever acts right now
for (const L of [P, FL, LGT, TX, SHL, DEB, RIB, BUL]) L.push = (...q) => { for (const o of q) { o.dz ??= ZO; Array.prototype.push.call(L, o) } return L.length };
// the guns of the ladder: looks and handling from the Guns app, the numbers of rules.js on top
const KNIFE = () => GUN.knifeSpec ??= gunSpec(gridOf('knife')), gridOf = id => { const G = GUNART[id], r = G.g.map(s => '......' + s); r.gun = G; return r };
const gunPic = l => { const id = LADDER[l].id; return id === 'knife' ? KNIFE().c : gunCanvas(gunGrid(l)) };

function lookOf(c) { // what a player has chosen, as the Characters app wants it
  const col = NEONC[c.neon], a = ARMS[c.arm], set = a ? { chest: a, legs: a, boots: a } : {}, helm = c.hat >= HATL.length; if (helm) set.head = a || 'carbon';
  return lk({ top: TOPS[c.top], tc: TOPC[c.tc], coat: c.coat, tr: TRSC[c.tr], ol: '#0c0a1c', shoe: SHOEC[c.shoe], hat: helm ? null : HATL[c.hat], hatc: shade(TOPC[c.tc], c.tc === 8 ? -90 : 10), vis: col, neon: col, sk: c.sk, hs: HAIRL[c.hs], hc: HAIRCL[c.hc], eye: EYEC[c.eye], face: [null, 'stache', 'beard'][c.face], arm: set });
}
const newFighter = (p, at) => ({ p, slot: p.slot, col: PCOL[p.slot], L: p.L, lv: p.level, x: at[0], y: dropTo(at[0], at[1] - 30), vx: 0, vy: 0, dz: at[2] ?? DM / 2, dv: 0, hp: p.body?.hp ?? RULE.hp, max: p.body?.hp ?? RULE.hp, armor: p.body?.armor ?? 0, armorMax: p.body?.armor ?? 0, sz: p.body?.size ?? 1, ground: true, face: at[0] < W / 2 ? 1 : -1, ang: at[0] < W / 2 ? 0 : Math.PI, walk: 0, ox: p.slot * 9, kick: 0, inst: 0, spread: 0, ads: 0, reloading: 0, hurt: 0, slide: 0, slideCd: 0, land: 0, limp: 0, dying: 0, cd: 0, mag: gunOfP(p).mag, coyote: 0, drop: 0, sinceShot: 9, was: {}, shown: p.body?.hp ?? RULE.hp });

const tall = f => Math.round((f.slide > 0 ? 16 : f.duck ? 21 : 31) * f.sz);
// is a body of this height in something solid? The sides count from knee height, so that slopes do not stop anybody
const wallAt = (x, y, h) => { for (let q = 1; q <= h; q += 5) if (solid(x, y - q)) return true; for (let q = 10; q < h; q += 4) if (solid(x - 5, y - q) || solid(x + 5, y - q)) return true; return solid(x - 5, y - h) || solid(x, y - h) || solid(x + 5, y - h) };
// what is right below the feet: 1 solid, 2 a floor to drop through. Toes on an edge hold too, but not on a slope
const under = (f, y) => { const at = d => solid(f.x + d, y) ? 1 : !(f.drop > 0) && pltAt(f.x + d, y) ? 2 : 0, m = at(0); if (m) return m; const s = at(-4) || at(4); if (s) for (let q = 1; q < 10; q++) if (floorAt(f.x, y + q)) return 0; return s };

const freeUp = f => { for (let d = 1; d < 40; d++) for (const [x, y] of [[d, 0], [-d, 0], [0, -d], [0, d]]) if (!wallAt(f.x + x, f.y + y, 31)) { f.x += x; f.y += y; f.ground = false; return } };

// up and down on the stick: towards the wall or towards the camera, around whatever stands in the way
function depth(f, c, dt) {
  const z0 = f.dz, v = (f.duck ? 26 : Math.hypot(c.mx, c.mz || 0) > .75 ? 58 : 40) * (1 - .45 * f.ads); let z = clamp(z0 + (Math.abs(c.mz || 0) > .25 ? c.mz : 0) * v * dt, 0, DM);
  if (f.slip) { z = clamp(z0 + f.slip * 50 * dt, 0, DM); f.slip = 0 } // along the edge of an obstacle that is only just in the way
  if (z !== z0) { const h = tall(f), was = wallAt(f.x, f.y, h); ZO = z; if (!was && wallAt(f.x, f.y, h)) z = z0; ZO = f.dz = z } f.dv = Math.abs(f.dz - z0) / dt; if (f.dv > 8 && Math.abs(f.vx) < 8) f.walk += dt * clamp(f.dv * .24, 6, 17);
}
function slipBy(f, s, h) { for (const q of [8, 16, 24]) { const i = objAt(f.x + s * 6, f.y - q); if (!i) continue; const o = THINGS[i - 1], a = f.dz - (o.z0 - 1), b = o.z1 + 1 - f.dz; if (a < 3 && o.z0 > 3) f.slip = -1; else if (b < 3 && o.z1 < DM - 3) f.slip = 1; return } }

function move(f, c, dt) {
  const w = gunOf(f), ix = Math.abs(c.mx) > .1 ? c.mx : 0, hit = k => c[k] && !f.was[k];
  for (const k of ['slideCd', 'slide', 'land', 'drop', 'hurt']) f[k] = Math.max(0, f[k] - dt); f.kick = Math.max(0, f.kick - dt * 8); f.coyote = f.ground ? .09 : Math.max(0, f.coyote - dt);
  if (c.duck && hit('duck') && f.ground && !f.slideCd && Math.abs(f.vx) > 100) { f.slide = .62; f.slideCd = .9; f.sdir = Math.sign(f.vx); puff(f.x, f.y - 2, 6, '#8a86a8', 40) }
  f.duck = (c.duck || f.slide > 0) && f.ground; if (wallAt(f.x, f.y, tall(f))) { if (!f.duck && !wallAt(f.x, f.y, 21)) f.duck = true; else freeUp(f) } // no room to stand up, or something fell on them
  const top = f.duck ? RULE.duck : mix(w.knife ? RULE.knifeRun : Math.abs(ix) > .75 ? RULE.run : RULE.walk, RULE.aimWalk, f.ads) * (w.slow || 1) * (f.p.body?.run ?? 1) * runNow(f);
  if (f.slide > 0) f.vx = f.sdir * (70 + 190 * Math.pow(clamp(f.slide / .62, 0, 1), 1.3)); else f.vx += (Math.sign(ix) * Math.max(.45, Math.abs(ix)) * top * (ix ? 1 : 0) - f.vx) * Math.min(1, dt * (f.ground ? 14 : 7));
  if (hit('jump')) f.want = .12; f.want = Math.max(0, (f.want || 0) - dt);
  if (f.want > 0 && f.coyote > 0) { f.want = 0; f.coyote = 0; if (c.duck && under(f, f.y) === 2) { f.drop = .2; f.ground = false; f.vy = 40 } else if (!wallAt(f.x, f.y - 6, 27)) { f.vy = -RULE.jump; f.ground = false; f.slide = 0; f.duck = false } }
  if (f.vy < -120 && !c.jump && !f.ground) f.vy += 900 * dt; // a short press is a short jump
  // sideways, one pixel at a time: small steps and slopes are walked up
  f.mx = (f.mx || 0) + f.vx * dt; let n = Math.trunc(f.mx); f.mx -= n; const s = Math.sign(n), h = tall(f);
  for (; n; n -= s) { let up = 0; while (up <= 5 && wallAt(f.x + s, f.y - up, h)) up++; if (up > 5) { f.vx = 0; f.blocked = s; slipBy(f, s, h); break } f.x += s; f.y -= up; if (f.ground && !up) { let q = 0; while (q < 6 && !under(f, f.y + q)) q++; if (q < 6) f.y += q } f.blocked = 0 }
  f.x = clamp(f.x, 8, W - 8);
  if (f.ground) { if (!under(f, f.y)) f.ground = false } else {
    f.vy = Math.min(460, f.vy + RULE.gravity * dt); f.my = (f.my || 0) + f.vy * dt; let m = Math.trunc(f.my); f.my -= m;
    for (; m < 0; m++) { if (wallAt(f.x, f.y - 1, h)) { f.vy = 0; break } f.y-- }
    for (; m > 0; m--) { const u = under(f, f.y); if (u) { f.land = f.vy > 190 ? .12 : 0; f.vy = 0; f.my = 0; f.ground = true; break } f.y++ }
  }
  if (Math.abs(f.vx) > 8) f.walk += dt * clamp(Math.abs(f.vx) * .17, 5, 23) * (Math.sign(f.vx) * f.face || 1);
}

const muzzle = f => { const G = gunAt(f), w = gunOf(f), hx = f.x + f.face * G[0] * f.sz, hy = f.y + G[1] * f.sz; return { hx, hy, x: hx + Math.cos(f.ang) * (w.muzzle || 8), y: hy + Math.sin(f.ang) * (w.muzzle || 8) } };
const errOf = f => { const o = pl; pl = f; const w = gunOf(f), e = aimErr(w) * w.spr; pl = o; return e + (w.base || 0) * (1 - .35 * f.ads) }; // how far a shot can miss right now, in radians
function aimAt(f, c, dt) {
  let to = null; const m = muzzle(f);
  if (c.mouse) to = Math.atan2(camY + MS.y * VHz - m.hy - f.dz, camX + MS.x * VWz - m.hx); else if (c.ang != null) to = c.ang; else if (Math.hypot(c.ax, c.ay) > .12) to = Math.atan2(c.ay, c.ax); else if (Math.abs(c.mx) > .3 && !c.aim) to = c.mx > 0 ? 0 : Math.PI;
  if (to != null) f.ang += wrapA(to - f.ang) * Math.min(1, dt * (c.mouse ? 40 : f.ads > .5 ? 9 : 22)); f.ang = wrapA(f.ang); f.face = Math.cos(f.ang) >= 0 ? 1 : -1; // slower while aiming, to aim finely
}
function shoot(f, c, dt) {
  const w = gunOf(f); f.cd -= dt; f.sinceShot += dt; f.inst = clamp(f.inst + (Math.abs(f.vx) > 10 || !f.ground ? dt * 3 : 0) - dt * .85, 0, 1); if (f.sinceShot > .18) f.spread = Math.max(0, f.spread - dt * .9);
  f.ads = clamp(f.ads + (c.aim && !w.knife && !(f.reloading > 0) ? dt : -dt) * 6, 0, 1);
  if (w.knife) { if (c.fire && f.cd <= 0 && !f.atk && !(f.open > 0)) { f.cd = RULE.knifeCd; f.safe = 0; startAtk1(f, heightOf(f)); f.vx += f.face * 90 } return }
  if (f.reloading > 0) { f.reloading -= dt; if (f.reloading <= 0) { f.reloading = 0; f.mag = w.mag; puff(f.x + f.face * 6, f.y - 12, 3, '#c8c0b8', 20) } return }
  if (c.reload && f.mag < w.mag || f.mag <= 0) { f.reloading = w.reload; return }
  if (f.burst > 0 && f.cd > 0) return; if (!(c.fire || f.burst > 0) || f.cd > 0 || w.pellets === 6 && f.was.fire && f.cd > -.05) return;
  if (w.burst) { f.burst = f.burst > 0 ? f.burst - 1 : w.burst - 1; if (f.mag <= 1) f.burst = 0 } f.cd = f.burst > 0 ? .06 : w.cd; f.mag--; f.safe = 0; f.kick = 1; f.sinceShot = 0; const e = errOf(f), m = muzzle(f), all = []; f.inst = Math.min(1, f.inst + (w.kickI || 0)); f.spread = Math.min(w.maxB, f.spread + w.bloom);
  // from the shoulder to the muzzle first: a barrel pushed into a wall hits the wall
  let ox = m.x, oy = m.y; for (let i = 0; i <= 12; i++) { const x = mix(f.x, m.x, i / 12), y = mix(m.hy, m.y, i / 12); if (stops(x, y)) { ox = x; oy = y; break } }
  for (let i = 0; i < w.pellets; i++) { const a = f.ang + (Math.random() * 2 - 1) * e * (w.pellets > 1 ? 1 : Math.sqrt(Math.random())); all.push(a); BUL.push({ by: f, x: ox, y: oy, vx: Math.cos(a) * w.speed, vy: Math.sin(a) * w.speed, l: w.life * (w.pellets > 1 ? rnd(.85, 1.1) : 1), dmg: w.dmg, big: w.dmg > 40, trc: w.trc, boom: w.boom, drop: w.drop, trail: w.trail, ...shotPerks(w) }) }
  FL.push({ x: ox, y: oy, a: w.pellets > 1 ? f.ang : all[0], as: all, sp: w.speed, pw: clamp(Math.sqrt(w.dmg * w.pellets / 10) * w.speed / 700, .6, 2.4), l: w.flash || .07 });
  SHL.push({ x: m.hx + Math.cos(f.ang) * 7, y: m.hy + Math.sin(f.ang) * 7 - 1, vx: -f.face * rnd(45, 90) + f.vx * .5, vy: -rnd(90, 150), r: 0, vr: rnd(-20, 20), t: w.shell || 1, l: 4 }); f.p.dev?.shake(w.dmg * w.pellets > 40 ? .5 : .15, 60);
}
// --- the knife duel: the blade is held high, in the middle or low, wherever you aim. It stops every stab that comes at that height
const heightOf = f => f.duck ? 'klo' : Math.sin(f.ang) < -.35 ? 'khi' : Math.sin(f.ang) > .4 ? 'klo' : 'kmid', HIGH = { khi: 27, kmid: 19, klo: 10 };
// only towards the attacker, and not while stabbing (two stabs at one height meet) or just after being blocked
const blocks = (v, f, k) => gunOf(v).knife && !(v.open > 0) && v.face === Math.sign(f.x - v.x || 1) && (v.atk ? v.atk.k === k && !v.atk.done : heightOf(v) === k);
function parry(v, f, y) { // the attacker is thrown back and open for a moment, the other one can strike at once
  const both = !!v.atk, x = (v.x + f.x) / 2, s = Math.sign(f.x - v.x || 1); f.atk = null; f.open = .42; f.cd = .42; f.vx = s * 210; v.vx = -s * (both ? 210 : 50); if (both) { v.atk = null; v.open = .25; v.cd = .25 } else v.cd = 0;
  sparks(x, y, { vx: -s * 200, vy: 60 }); sparks(x, y); LGT.push({ x, y, r: 34, c: '#bcd8ff', l: .14, m: .14 }); TX.push({ x, y: v.y - 40, s: both ? 'CLASH' : 'BLOCK', l: .8, c: '#bcd8ff' }); f.p.dev?.shake(.6, 110); v.p.dev?.shake(.4, 80);
}
const startAtk1 = (f, k) => { f.atk = { k, t: 0, w: .03, d: ATK[k].d, done: 0 } };
function stab(f, k) { // the moment the knife lands
  const y0 = f.y - HIGH[k], reach = RULE.knife && BLADE.range;
  for (let d = 4; d <= reach; d += 2) { const x = f.x + f.face * d; if (matAt(x, y0) || stops(x, y0) && !objAt(x, y0)) { sparks(x, y0); return } const o = objAt(x, y0); if (o) { hurtThing(THINGS[o - 1], 55, x, y0); return }
    for (const v of F) if (v !== f && !v.dead && Math.abs(v.dz - f.dz) < RULE.lineKnife && Math.abs(v.x - x) < 6 && v.y > y0 - 12 && v.y - tall(v) < y0 + 14) { if (blocks(v, f, k)) return parry(v, f, y0); hurt(v, f, RULE.knife, { x, y: y0, vx: f.face * 300, vy: 0 }); return } }
}
function hurt(v, by, dmg, b, zone = 'body') {
  if (v.dead || v.safe > 0 || GAME.state !== 'fight') return; const head = zone === 'head', d = Math.max(1, Math.round(dmg * RULE.zones[zone] * softer(v))), a = Math.min(v.armor, d); v.armor -= a; const late = perk(v).late; if (late) { v.late = (v.late || 0) + d - a; v.lateRate = v.late / late; v.lateBy = by } else v.hp -= d - a; if (by && by.p !== v.p) struck(by, v, d); v.hurt = .15; v.last = by; v.hb = { h: v.y - b.y, vx: b.vx, vy: b.vy, t };
  if (head) headshot(v, d, b); else TX.push({ x: v.x + rnd(-4, 10), y: v.y - 40, s: '-' + d, l: .8, c: a === d ? '#8ad0ff' : '#ffe0a0' }); for (let k = 0; k < 6; k++) P.push({ x: b.x, y: b.y, vx: rnd(-40, 40) + Math.sign(b.vx) * 20, vy: rnd(-80, -20), g: 320, l: .5, m: .5, s0: 2, s1: 2, c: '#a01818', a: 1 }); v.p.dev?.shake(.8, 120);
  if (v.hp <= 0) die(v, by);
}
// a hit in the head: one big number that bursts open; pellets that land together count as one
function headshot(v, d, b) {
  const q = TX.find(q => q.head === v && q.l > .95); if (q) { q.d += d; q.s = '-' + q.d; return } TX.push({ x: v.x, y: v.y - 46 * v.sz, s: '-' + d, d, head: v, l: 1.15, c: '#ffd23e' }); LGT.push({ x: b.x, y: b.y, r: 46, c: '#ffd23e', l: .16, m: .16 });
  for (let i = 0; i < 16; i++) { const a = i / 16 * 6.28, s = 90 + i % 3 * 45; P.push({ x: b.x, y: b.y, vx: Math.cos(a) * s, vy: Math.sin(a) * s, g: 60, l: .34, m: .34, s0: 3, s1: 1, c: i % 2 ? '#ffd23e' : '#ff4a3a', a: 1 }) }
}
function headText(q, x, y, k) { // k = how large text is at this zoom
  const age = 1.15 - q.l, pop = age < .1 ? 1 + (1 - age / .1) * 1.2 : 1, S = Math.max(2, Math.round(k * 2 * pop)), r = (9 + 16 * Math.min(1, age / .16)) * k, fade = clamp(q.l / .3, 0, 1); g.save(); g.globalAlpha = fade * (age < .4 ? .95 : .55); g.translate(x, y + 2 * S);
  for (let i = 0; i < 12; i++) { g.rotate(Math.PI / 6); g.fillStyle = i % 2 ? '#ff4a3a' : '#ffd23e'; g.fillRect(r * .75, -k * .7, r * (i % 2 ? .5 : .85) * (1 - Math.min(.8, age)), Math.max(1, k * 1.4)) } g.restore(); g.globalAlpha = fade; say(q.s, x, y - S, (age * 14 | 0) % 2 && age < .5 ? '#ffffff' : q.c, S, 1); say('HEADSHOT', x, y - S - 7 * Math.max(1, Math.round(k)), '#ff5a48', Math.max(1, Math.round(k)), 1); g.globalAlpha = 1;
}
function die(v, by) {
  if (rise(v)) return;
  v.hp = 0; v.dead = true; v.dt = 0; v.thud = 0; v.atk = null; v.ads = 0; const k = by && by.p !== v.p ? by.p : null; if (k) k.kills++; if (mode().on) score(v.p, k); const p = gunPic(v.lv);
  DEB.push({ x: v.x + v.face * 8, y: v.y - 21, vx: v.face * rnd(40, 80), vy: -rnd(80, 120), r: v.ang, vr: v.face * rnd(8, 14), img: p, ox: p.width >> 1, oy: p.height >> 1, l: 20 });
}
const inBody = (v, x, y) => { if (Math.abs(v.dz - ZO) > RULE.line) return false; const h = v.y - y, T1 = tall(v) + RULE.tallHit; return Math.abs(x - v.x) < (h > T1 - 9 * v.sz ? 5.5 : 6.5) * v.sz && h > 0 && h < T1 };
function bulletsTick(dt) {
  for (let i = BUL.length; i--;) { const b = BUL[i]; ZO = b.dz; if (b.home) steer(b, dt); const sp = Math.hypot(b.vx, b.vy), n = Math.max(1, Math.ceil(sp * BSP * dt / 2)), d = dt / n; let gone = false;
    for (let s = 0; s < n && !gone; s++) { if (b.drop) b.vy += b.drop * d * BSP; b.x += b.vx * d * BSP; b.y += b.vy * d * BSP; b.l -= d * BSP; if (b.grow) { b.way += sp * d * BSP; b.dmg = b.d1 * (1 + b.grow * Math.min(1, b.way / 320)) } if (b.trail && Math.random() < .3) P.push({ x: b.x, y: b.y, vx: rnd(-8, 8), vy: rnd(-14, 2), g: 0, l: rnd(.3, .7), m: .7, s0: 2, s1: 4, c: Math.random() < .3 ? '#ffb040' : '#8a86a0', a: .8 }); if (b.l <= 0 || b.y < -200) { gone = true; break }
      if (b.boom) { const o = stops(b.x, b.y) || F.some(v => v !== b.by && !v.dead && inBody(v, b.x, b.y)); if (o) { if (b.bn > 0 && stops(b.x, b.y)) { boom(b); ZO = b.dz; if (bounceOff(b)) break } gone = true } continue }
      const o = objAt(b.x, b.y); if (o) { ricochet(b); hurtThing(THINGS[o - 1], b.dmg, b.x, b.y); if (b.bn > 0 && bounceOff(b)) break; gone = true } else if (stops(b.x, b.y)) { ricochet(b); if (b.bn > 0 && bounceOff(b)) break; gone = true } else for (const v of F) if (v !== b.by && !v.dead && inBody(v, b.x, b.y)) { const o = behind(v, b.x, b.y, Math.sign(b.vx)); if (o) { ricochet(b); hurtThing(THINGS[o - 1], b.dmg, b.x, b.y) } else hurt(v, b.by, b.dmg, b, zoneOf(v, b.x, v.y - (v.y - b.y) / v.sz)); gone = true; break } }
    if (gone) { BUL.splice(i, 1); if (b.boom) boom(b) } } ZO = 0;
}
// a grenade: hurts everybody near it, whatever the lane, the shooter half as much. A floor or wall in between protects
function boom(b) {
  const x = b.x - Math.sign(b.vx) * 3, y = b.y - Math.sign(b.vy) * 3; for (let i = 0; i < 34; i++) { const a = Math.random() * 6.3, v = rnd(30, 210); P.push({ x, y, vx: Math.cos(a) * v, vy: Math.sin(a) * v - 40, g: 160, l: rnd(.25, .7), m: .7, s0: 4 + i % 3, s1: 1, c: ['#fff0b0', '#ffb040', '#ff6a18', '#5a5468'][i % 4], a: 1 }) }
  puff(x, y, 14, '#6a6478', 90); LGT.push({ x, y, r: b.boom * 1.7, c: '#ff8a30', l: .22, m: .22 });
  for (const o of THINGS) if (!o.gone) { const d = Math.hypot(o.x + o.a.w / 2 - x, o.y + o.a.h / 2 - y); if (d < b.boom + 14) hurtThing(o, b.dmg * 1.4, x, y) }
  for (const v of F) { if (v.dead) continue; const Y = v.y - tall(v) / 2, d = Math.hypot(v.x - x, Y - y); if (d > b.boom + 8) continue; let wall = false; for (let i = 1; i < 6; i++) { const X = mix(x, v.x, i / 6), q = mix(y, Y, i / 6); if (stops(X, q) && !objAt(X, q)) wall = true } if (wall) continue; hurt(v, b.by, b.dmg * (1 - .6 * d / (b.boom + 8)) * (v.p === b.by.p ? .5 : 1), { x: v.x, y: Y, vx: Math.sign(v.x - x) * 300, vy: -60 }); v.vx += Math.sign(v.x - x || 1) * 90 }
}
// cover: whoever stands close behind an obstacle in the own lane is behind it for every shot, also for one from the next lane
const behind = (v, x, y, s) => { const Z = ZO; ZO = v.dz; let o = 0; for (let d = 6; d < 20 && !o; d += 3) o = objAt(v.x - s * d, y); ZO = Z; return o };
// --- the continuous game: coming back, going up and down ---
const floatText = (f, s, c) => TX.push({ x: f.x, y: f.y - 48, s, l: 1.7, c, dz: f.dz });
function arm(f) { Object.assign(f, { lv: f.p.level, mag: GUN[f.p.level].mag, reloading: 0, burst: 0, cd: .3, atk: null, ads: 0, spread: 0 }) }
function score(v, k) { // v was knocked out, by k or by themselves
  const M = mode(); if (++v.fallen >= M.down) { v.fallen = v.got = 0; if (v.level > 0) { v.level--; const f = F.find(f => f.p === v); if (f) floatText(f, 'ONE GUN BACK', '#ff6a70') } }
  if (!k) return; k.fallen = 0; if (++k.got < M.up) return; k.got = 0; if (k.level === LADDER.length - 1) { Object.assign(GAME, { state: 'won', time: RULE.after, winner: k, won: true }); k.got = M.up; return }
  k.level++; const f = F.find(f => f.p === k && !f.dead); if (f) { arm(f); floatText(f, LADDER[k.level].name, '#ffffff'); k.dev?.shake(.5, 160) }
}
// where to come back: far from the others and out of their sight
function placeFor(p) {
  const foes = F.filter(f => f.p !== p && !f.dead), L = [...MAP.spawn]; for (let i = 0; i < 24; i++) { const n = NAV.all[Math.random() * NAV.all.length | 0]; if (n.x > 40 && n.x < W - 40) L.push([n.x, n.y]) } let best = L[0], most = -1e9; ZO = DM / 2;
  for (const [x, y0] of L) { const y = dropTo(x, y0 - 30); if (wallAt(x, y, 31)) continue; let q = Math.random() * 120; const me = { x, y }; let d = 1e9; for (const f of foes) { d = Math.min(d, Math.hypot(f.x - x, f.y - y)); if (Math.hypot(f.x - x, f.y - y) < 900 && sees(f, me)) q -= 250 } q += Math.min(d, 620); if (q > most) { most = q; best = [x, y0] } } ZO = 0; return best;
}
function comeBack(p) { const f = newFighter(p, placeFor(p)), i = F.findIndex(q => q.p === p); f.safe = mode().safe; if (i < 0) F.push(f); else F[i] = f; for (let k = 0; k < 14; k++) P.push({ x: f.x + rnd(-8, 8), y: f.y - rnd(0, 32), vx: 0, vy: -rnd(20, 70), g: 0, l: .6, m: .6, s0: 2, s1: 1, c: f.col, a: 1, dz: f.dz }) }
function fightersTick(dt) {
  for (const f of F) { pl = f; ZO = f.dz;
    if (f.dead) { f.dt += dt; f.vx *= 1 - Math.min(1, dt * 5); f.drop = 0; if (!under(f, f.y)) { f.vy = Math.min(460, f.vy + RULE.gravity * dt); for (let n = Math.round(f.vy * dt); n > 0 && !under(f, f.y); n--) f.y++; f.ground = false } else { f.vy = 0; f.ground = true } continue }
    let c = GAME.state === 'fight' || GAME.state === 'won' ? f.p.bot ? botThink(f, dt) : f.p.dev.now : { mx: 0, ax: 0, ay: 0, ...(f.p.dev?.now.mouse ? { mouse: 1 } : {}) }; if (f.stun > 0) c = { mx: 0, ax: 0, ay: 0 };
    f.safe = Math.max(0, (f.safe || 0) - dt); f.open = Math.max(0, (f.open || 0) - dt); f.blocked = 0; depth(f, c, dt); move(f, c, dt); aimAt(f, c, dt); if (GAME.state === 'fight') shoot(f, c, dt); atkTick(f, dt); f.was = { ...c }; f.shown += (f.hp - f.shown) * Math.min(1, dt * 6);
  } ZO = 0;
}

// --- drawing: the body from the game, with a thin edge in the color of the player so that everybody stays easy to find ---
const TINT = canvas(RW, RH2), tg = TINT.getContext('2d');
function drawFighter(f) {
  pl = f; ZO = f.dz; if (!f.dead) { let y = f.y; while (y < f.y + 130 && !floorAt(f.x, y)) y++; const q = clamp(1 - (y - f.y) / 130, .2, 1), w = Math.round(9 * q); g.globalAlpha = .5 * q; for (const [d, k] of [[-1, .7], [0, 1], [1, .7]]) R(g, Math.round(f.x - camX - w * k), Math.round(y + f.dz - camY) + d, Math.round(w * 2 * k), 1, d ? '#07060f' : f.col); g.globalAlpha = 1 } // a shadow in the player's color shows the lane
  const knife = gunOf(f).knife, opt = f.dead ? { noArm: 1 } : { gun: knife ? null : gunSpec(gunGrid(f.lv)), knife: knife ? KNIFE() : null };
  if (f.dead) { g.save(); g.translate(0, Math.round(f.dz)); bloodPool(f, f.dt, 1); g.restore(); thudCheck(f, f.dt, .4) }
  const on = f.atk; if (knife && !f.dead && !on) { const k = heightOf(f), w = .03; f.atk = { k, w, t: w * { khi: .3, kmid: .02, klo: .12 }[k] } } // the guard: held at the height of the aim, lowered while open
  if (f.open > 0 && !on) f.atk = null; drawRig(f, f.L, { ...opt, a: 0, noShadow: 1 }); f.atk = on; // only into the small canvas RB
  if (f.sz !== 1 && f.mzp) f.mzp = { x: f.x + (f.mzp.x - f.x) * f.sz, y: f.y + (f.mzp.y - f.y) * f.sz };
  tg.globalCompositeOperation = 'source-over'; tg.clearRect(0, 0, RW, RH2); tg.drawImage(RB, 0, 0); tg.globalCompositeOperation = 'source-in'; tg.fillStyle = f.safe > 0 && (t * 10 | 0) % 2 ? '#ffffff' : f.col; tg.fillRect(0, 0, RW, RH2);
  const sx = Math.round(f.x + (f.dead ? shotX(f) : 0) - camX), sy = Math.round(f.y + f.dz - camY), e = Math.max(1, Math.round(zoom / 2.4)); g.save(); g.translate(sx, sy); g.scale(f.face < 0 ? -f.sz : f.sz, f.sz); g.globalAlpha = f.dead ? .35 : .9;
  if (knife && !f.dead && !on && !(f.open > 0)) { const y = -HIGH[heightOf(f)]; g.globalAlpha = .75; R(g, 17, y - 5, e, 9, f.col); g.globalAlpha = f.dead ? .35 : .9 } // where the blade blocks
  for (const [x, y] of [[e, 0], [-e, 0], [0, -e], [0, e]]) g.drawImage(TINT, x - ROX, y - ROY); g.globalAlpha = 1; g.drawImage(RB, -ROX, -ROY);
  if (f.hurt > 0) { g.globalAlpha = .5; tg.fillStyle = '#ffffff'; tg.fillRect(0, 0, RW, RH2); g.drawImage(TINT, -ROX, -ROY); g.globalAlpha = 1 } g.restore(); if (knife) slashLights(); ZO = 0;
}
const gunGrid = l => { const id = LADDER[l].id; return GFC.get(id) || (GFC.set(id, gridFor({ id, att: {} })), GFC.get(id)) };
const fighterEnts = () => F.map(f => ({ y: f.y, z: f.dead ? f.dz - .5 : f.dz, draw: () => drawFighter(f) }));
