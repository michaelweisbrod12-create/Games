// ROUNDS: what the special upgrades do in a fight. The simple ones are only numbers (fit in arsenal.js); these change shots, hits and health.
// The gun of a player (p.gun) carries them: poison, cold, stun, refill, grow, home, bounce, trick, bank, again, late, nerve, rush, clean, leech.
const perk = f => f.p.gun || {};
// what a shot takes along
const shotPerks = w => ({ d1: w.dmg, way: 0, bn: w.bounce || 0, trick: w.trick, bank: w.bank, grow: w.grow, home: w.home });
// the nearest enemy a shot can turn to, at most `turn` radians off its way and with nothing in between, as an angle
function aimFrom(b, a, turn, far) {
  let best = null, m = far; for (const v of F) { if (v.p === b.by.p || v.dead) continue; const X = v.x - b.x, Y = v.y - tall(v) * .6 - b.y, d = Math.hypot(X, Y), q = Math.atan2(Y, X); if (d >= m || Math.abs(wrapA(q - a)) > turn) continue; let wall = false; for (let i = 1; i < d / 5 && !wall; i++) wall = !!stops(b.x + X * i * 5 / d, b.y + Y * i * 5 / d); if (!wall) { m = d; best = { a: q, v } } } return best;
}
function steer(b, dt) { // SMART ROUNDS: also a little towards the lane of the enemy
  const a = Math.atan2(b.vy, b.vx), v = Math.hypot(b.vx, b.vy), q = aimFrom(b, a, 1, 420); if (!q) return; const k = a + clamp(wrapA(q.a - a), -11 * dt, 11 * dt); b.vx = Math.cos(k) * v; b.vy = Math.sin(k) * v; b.dz += clamp(q.v.dz - b.dz, -50 * dt, 50 * dt);
}
function bounceOff(b) { // back out of the wall, then off it. Says whether that worked
  const v = Math.hypot(b.vx, b.vy) || 1, ux = b.vx / v, uy = b.vy / v; let x = b.x, y = b.y, n = 0; while (n++ < 14 && stops(x, y)) { x -= ux; y -= uy } if (n > 14) return false;
  const sx = stops(x + ux * 2, y), sy = stops(x, y + uy * 2); if (sx || !sy) b.vx = -b.vx; if (sy || !sx) b.vy = -b.vy; b.x = x; b.y = y; b.bn--; b.own = true; b.d1 *= 1 + (b.trick || 0); b.dmg = b.d1; b.l = Math.max(b.l, .3);
  if (b.bank) { const q = aimFrom(b, 0, 3.2, 420); if (q) { b.vx = Math.cos(q.a) * v; b.vy = Math.sin(q.a) * v } } return true;
}
// who a shot can hit: everybody else, and after a bounce also whoever fired it (Michael's wish)
const canHit = (b, v) => !v.dead && (v !== b.by || b.own);
// the share of the damage that gets through to somebody right now
const softer = v => { const w = perk(v); return (w.nerve && v.hot > 0 ? 1 - w.nerve : 1) * (w.clean && v.hp > v.max * .5 ? w.clean : 1) };
const runNow = f => (f.cold > 0 ? .4 : 1) * (f.hot > 0 ? 1 + (perk(f).rush || 0) : 1);
function struck(f, v, d) { // f has hit v for d
  const w = perk(f); if (f.dead) return; f.hot = 3; if (w.heal) f.hp = Math.min(f.max, f.hp + d * w.heal); if (w.refill && !(f.reloading > 0)) f.mag = Math.min(w.mag, f.mag + w.refill);
  if (w.poison) { v.venom = (v.venom || 0) + d * w.poison; v.venomRate = v.venom / 3; v.venomBy = f } if (w.cold) v.cold = w.cold; if (w.stun && !(v.steady > 0) && Math.random() < w.stun) { v.stun = .7; v.steady = 2; // not again right away, or nobody could ever get up
    floatText(v, 'STUNNED', '#ffe070') }
}
// damage without a shot: poison, late damage, leech. Armor counts first
function wear(v, by, d) { if (v.dead || v.safe > 0) return; const a = Math.min(v.armor, d); v.armor -= a; v.hp -= d - a; if (v.hp <= 0) die(v, by) }
function rise(v) { // SECOND LIFE, once in a match
  if (!perk(v).again || v.risen) return false; v.risen = true; v.hp = v.max; v.venom = v.late = 0; v.safe = .8; floatText(v, 'SECOND LIFE', '#ffd040'); puff(v.x, v.y - 16, 14, '#ffd040', 90); LGT.push({ x: v.x, y: v.y - 16, r: 70, c: '#ffb040', l: .4, m: .4 }); return true;
}
const fleck = (f, c) => P.push({ x: f.x + rnd(-6, 6), y: f.y - rnd(6, 30) * f.sz, vx: 0, vy: -14, g: 0, l: .5, m: .5, s0: 1, s1: 2, c, a: .9, dz: f.dz });
function perkTick(dt) {
  for (const f of [...F]) { if (f.dead) continue; for (const k of ['hot', 'cold', 'stun', 'steady']) f[k] = Math.max(0, (f[k] || 0) - dt); const w = perk(f);
    if (f.cold > 0 && Math.random() < dt * 9) fleck(f, '#8ad8ff'); if (f.stun > 0 && Math.random() < dt * 16) fleck(f, '#ffe070');
    if (f.venom > 0) { const d = Math.min(f.venom, f.venomRate * dt); f.venom -= d; if (Math.random() < dt * 9) fleck(f, '#5cf07a'); wear(f, f.venomBy, d) } if (f.dead) continue;
    if (f.late > 0) { const d = Math.min(f.late, f.lateRate * dt); f.late -= d; wear(f, f.lateBy, d) } if (f.dead) continue;
    if (w.leech) for (const v of F) if (v !== f && !v.dead && Math.hypot(v.x - f.x, v.y - f.y) < 96 && sees(f, v)) { wear(v, f, w.leech * dt); f.hp = Math.min(f.max, f.hp + w.leech * dt); if (Math.random() < dt * 10) fleck(v, '#ff4a6a') } }
}
