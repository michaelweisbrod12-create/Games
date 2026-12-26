// Computer opponents. They get the same controls as a player: botThink returns what a controller would.
// The way through a map: every 16 pixels all places to stand, joined by walking, jumping and dropping.
let NAV = null; const NC = 16, SKILL = [{ name: 'EASY', err: .2, react: .75, turn: 5, rest: .5 }, { name: 'NORMAL', err: .1, react: .42, turn: 8, rest: .25 }, { name: 'HARD', err: .045, react: .2, turn: 13, rest: .08 }];
function mkNav() {
  const cols = [], all = [], clear = (x, y0, y1) => { for (let y = y0; y <= y1; y += 4) if (matAt(x - 5, y) || matAt(x + 5, y)) return false; return true };
  for (let c = 0; c < W / NC; c++) { const x = c * NC + 8, L = []; let up = matAt(x, 0) > 0; for (let y = 1; y < H; y++) { const s = matAt(x, y) > 0, p = pltAt(x, y); if ((s && !up || p) && clear(x, y - 32, y - 6)) { const n = { x, y, c, plt: p && !s, i: all.length, to: [] }; L.push(n); all.push(n) } up = s } cols.push(L) }
  const link = (a, b, k, cost) => a.to.push({ b, k, cost });
  for (const a of all) {
    for (const dc of [-1, 1]) for (const b of cols[a.c + dc] || []) if (Math.abs(b.y - a.y) < 26 && clear((a.x + b.x) / 2, Math.min(a.y, b.y) - 32, Math.min(a.y, b.y) - 12)) link(a, b, 'walk', 1);
    for (let dc = -8; dc <= 8; dc++) for (const b of cols[a.c + dc] || []) { const up = a.y - b.y, far = Math.abs(dc); if (up < (far > 2 ? -60 : 8) || up > 90 || far > (up > 40 ? 5 : 7) || far < 2 && up < 26) continue;
      const top = Math.min(a.y, b.y) - 40; if (!clear(a.x, top, a.y - 8) || !clear(b.x, top, b.y - 8)) continue; let ok = true; for (let i = 1; i < far; i++) if (!clear(a.x + Math.sign(dc) * i * NC, top, Math.min(a.y, b.y) - 8)) ok = false; if (ok) link(a, b, 'jump', 2.5 + far * .8) }
    for (const dc of [-1, 1]) { const L = cols[a.c + dc]; if (!L || L.some(b => Math.abs(b.y - a.y) < 26) || !clear(a.x + dc * NC, a.y - 30, a.y)) continue; const b = L.filter(b => b.y > a.y && clear(b.x, a.y, b.y - 8)).sort((p, q) => p.y - q.y)[0]; if (b) link(a, b, 'drop', 2 + (b.y - a.y) / 40) }
    if (a.plt) { const b = cols[a.c].filter(b => b.y > a.y + 20).sort((p, q) => p.y - q.y)[0]; if (b && clear(a.x, a.y + 2, b.y - 8)) link(a, b, 'fall', 2 + (b.y - a.y) / 40) }
  }
  for (const a of all) for (const e of a.to) (e.b.from ??= []).push({ a, e });
  return { cols, all };
}
const nodeAt = (x, y) => { let best = null, d = 1e9; const c = clamp(x / NC | 0, 0, NAV.cols.length - 1); for (let k = -2; k <= 2; k++) for (const n of NAV.cols[c + k] || []) { const q = Math.abs(n.x - x) + Math.abs(n.y - y) * (n.y < y - 8 ? 3 : 1); if (q < d) { d = q; best = n } } return best };
// from every place the next step towards the goal, cheapest way first
function wayTo(goal) { const D = new Float32Array(NAV.all.length).fill(1e9), next = new Array(NAV.all.length); D[goal.i] = 0; let open = [goal]; while (open.length) { const more = []; for (const b of open) for (const { a, e } of b.from || []) { const d = D[b.i] + e.cost; if (d < D[a.i] - .01) { D[a.i] = d; next[a.i] = e; more.push(a) } } open = more } return { D, next } }

const sees = (f, v) => { const x0 = f.x, y0 = f.y - (f.duck ? 14 : 25), x1 = v.x, y1 = v.y - (v.duck ? 10 : 20), n = Math.ceil(Math.hypot(x1 - x0, y1 - y0) / 6); let box = 0; for (let i = 1; i < n; i++) { const x = mix(x0, x1, i / n), y = mix(y0, y1, i / n); if (matAt(x, y) || stops(x, y) && !objAt(x, y)) return 0; if (objAt(x, y)) box = 1 } return box ? 2 : 1 }; // 2 = only something breakable in between
function botThink(f, dt) {
  const b = f.ai ??= { see: 0, next: 0, wob: rnd(0, 9), stuck: 0, lx: f.x, ly: f.y, side: 1, hop: 0, ang: f.ang }, S = SKILL[GAME.skill], w = gunOf(f), out = { mx: 0, mz: 0, ax: 0, ay: 0, ang: null, jump: false, fire: false, aim: false, duck: false, reload: false };
  b.next -= dt; b.hop -= dt; const foes = F.filter(v => v !== f && !v.dead); if (!foes.length) return out;
  if (b.next <= 0 || !b.foe || b.foe.dead) { b.next = rnd(.35, .6); b.foe = foes.map(v => [v, Math.hypot(v.x - f.x, (v.y - f.y) * 1.4) + (sees(f, v) === 1 ? 0 : 260)]).sort((p, q) => p[1] - q[1])[0][0]; const goal = nodeAt(b.foe.x, b.foe.y); if (goal) b.way = wayTo(goal); b.side = Math.random() < .5 ? -1 : 1 }
  const v = b.foe, duel = w.knife && gunOf(v).knife, dist = Math.hypot(v.x - f.x, v.y - f.y), eye = sees(f, v), reach = w.knife ? 34 : w.range * .85, near = dist < reach && (eye === 1 || eye === 2 && dist < 260); b.see = near ? b.see + dt : 0;
  if (near) { // aim a little ahead, with a hand that is never quite still
    b.wob += dt * 2.3; const lead = w.knife ? 0 : dist / (w.speed * BSP), ty = v.y - (v.duck ? 11 : 19) * v.sz, a = Math.atan2(ty - (f.y - (f.duck ? 14 : 24)), v.x + v.vx * lead * .7 - f.x) - (w.drop ? Math.sign(v.x - f.x) * dist * w.drop / 2 / w.speed ** 2 : 0) + Math.sin(b.wob) * S.err + Math.sin(b.wob * 2.7 + f.slot) * S.err * .5; b.ang += wrapA(a - b.ang) * Math.min(1, dt * S.turn); out.ang = b.ang; out.aim = !w.knife && dist > 130;
    out.fire = b.see > S.react && Math.abs(wrapA(a - f.ang)) < .22 && ((t * 1.3 + f.slot * .4) % 1 > S.rest);
  }
  if (duel && dist < 90) { // block where the other one stabs, stab where they do not block; how often that works depends on the skill
    b.look = (b.look ?? 0) - dt; if (b.look <= 0) { b.look = S.react * rnd(.5, 1); const seen = Math.random() > S.rest * 1.4, H = ['khi', 'kmid', 'klo'], his = heightOf(v); b.hand = v.atk && seen ? v.atk.k : seen ? H.filter(k => k !== his)[Math.random() * 2 | 0] : H[Math.random() * 3 | 0]; b.strike = !v.atk && Math.random() < .75 }
    const up = { khi: -.6, kmid: 0, klo: .6 }[b.hand]; out.ang = v.x >= f.x ? up : Math.PI - up; out.fire = near && b.strike && heightOf(f) === b.hand && !(f.open > 0) && (heightOf(v) !== b.hand || v.open > 0 || GAME.skill === 0); if (out.fire) b.strike = false; if (f.open > 0) b.away = .3
  }
  // into the lane of the other one to hit, now and then out of it again; around an obstacle whichever way is free
  b.dodge = (b.dodge ?? 0) - dt; if (b.dodge < -rnd(1, 4)) { b.dodge = rnd(.25, .6); b.dz = Math.random() * DM } const wish = dist < 420 && !(b.dodge > 0) ? v.dz : b.dz ?? DM / 2, off = wish - f.dz; if (Math.abs(off) > 3) out.mz = Math.sign(off) * (.5 + .25 * GAME.skill);
  if (b.round > 0) { b.round -= dt; out.mz = b.way2 }
  if (w.knife ? near : near && !(w.boom && dist < 70) && dist < Math.min(300, reach * .7) && Math.abs(v.y - f.y) < 90) { // close enough: keep moving, take cover while reloading
    out.mx = w.knife ? duel && f.open > 0 ? -Math.sign(v.x - f.x) : dist > 22 ? Math.sign(v.x - f.x) : 0 : b.side * (dist < 90 ? -Math.sign(v.x - f.x) * b.side : 1) * .8; if (f.reloading > 0 && !w.knife) { out.duck = objAt(f.x + 16, f.y - 8) > 0 || objAt(f.x - 16, f.y - 8) > 0; if (out.duck) out.mx = 0 } if (f.blocked) b.side *= -1; if (b.hop < -1.4 && Math.random() < dt * 1.2) b.hop = .3;
    const ex = f.x + Math.sign(out.mx) * 18; if (out.mx && f.ground && !floorNear(ex, f.y)) out.mx = 0;
  } else if (b.way) {
    const n = nodeAt(f.x, f.y), e = f.ground || !b.edge ? n && b.way.next[n.i] : b.edge; if (e) { b.edge = e; const to = e.b, dx = to.x - f.x; out.mx = Math.abs(dx) > 3 ? Math.sign(dx) : 0;
      if (e.k === 'jump' && f.ground && Math.abs(n.x - f.x) < 9 && b.hop < -.05) b.hop = .4; if (e.k === 'jump' && !f.ground && Math.abs(dx) < 10) out.mx = dx / 12; if (e.k === 'fall') { const on = f.ground && under(f, f.y); if (on === 1) { const o = objAt(f.x, f.y) || objAt(f.x - 4, f.y) || objAt(f.x + 4, f.y), q = o && THINGS[o - 1]; out.mx = q && f.x < q.x ? -1 : 1 } else { out.mx = 0; out.duck = true; if (on && b.hop < -.05) b.hop = .15 } } // first step off whatever stands on the floor
      if (b.last !== e) { b.last = e; b.on = 0 } else if ((b.on += dt) > 2.2) { b.on = 0; e.cost += 6; b.next = 0 } } // a way that does not work out gets expensive, for everybody
    // something breakable in the way: jump over it, or break it. A low ceiling: duck
    if (f.blocked) { const o = [6, 14, 24].map(h => objAt(f.x + f.blocked * 8, f.y - h)).find(Boolean), q = o && THINGS[o - 1]; if (q && (q.z0 > 3 || q.z1 < DM - 3) && b.stuck < 1.4) { b.round = .3; b.way2 = q.z0 > 3 ? -1 : 1 } else if (q && (q.a.h >= 40 || b.stuck >= .8)) b.dig = { q, s: f.blocked, l: 1.5 }; else if (q && f.ground && b.hop < -.05) b.hop = .4; if (!wallAt(f.x + f.blocked, f.y, 21)) b.low = .5 }
    if (b.low > 0) { b.low -= dt; out.duck = true }
    if (b.dig) { const { q, s } = b.dig; b.dig.l -= dt; out.ang = b.ang = Math.atan2(clamp(q.y + q.a.h / 2 - f.y + 20, -14, 14), s * 16); out.fire = true; out.mx = 0; if (b.dig.l <= 0 || q.hp <= 0) b.dig = null }
  }
  if (Math.hypot(f.x - b.lx, f.y - b.ly) > 14) { b.lx = f.x; b.ly = f.y; b.stuck = 0 } else b.stuck += dt; if (b.stuck > 1.7 && !near) { b.hop = .4; b.side *= -1; b.stuck = rnd(.3, .9); b.free = .5 } if (b.free > 0) { b.free -= dt; out.mx = b.side }
  if (b.hop > 0) out.jump = b.hop < .35 || !f.ground; if (!near && f.mag < w.mag * .4) out.reload = true; return out;
}
const floorNear = (x, y) => { for (let q = -8; q < 80; q += 4) if (floorAt(x, y + q)) return true; return false };
