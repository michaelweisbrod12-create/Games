// The player on foot, for apps that draw the real body (drawRig): walk, run, jump, crouch, aim. A short version of the demo's own
// movement, which belongs to the Movement app. Speeds are the same as there. Call walkTick(dt) every step.
const MAXHP = 150;
const pl = { x: 0, y: GY * T, vx: 0, vy: 0, dz: 0, hp: MAXHP, ground: true, face: 1, ang: 0, walk: 0, kick: 0, inst: 0, spread: 0, ads: 0, reloading: 0, hurt: 0, ko: 0, slide: 0, slideCd: 0, land: 0, limp: 0, dying: 0 };
let still = false; // true = keys do not move the player
function walkTick(dt) {
  const D = !still && (K.KeyD || K.ArrowRight), A = !still && (K.KeyA || K.ArrowLeft), ix = pl.ko > 0 ? 0 : (D ? 1 : 0) - (A ? 1 : 0), run = !!K.ShiftLeft, duck = !still && !!(K.KeyC || K.ControlLeft), lp = pl.limp > 0;
  pl.slideCd = Math.max(0, pl.slideCd - dt); pl.slide = Math.max(0, pl.slide - dt); pl.land = Math.max(0, pl.land - dt); pl.kick = Math.max(0, pl.kick - dt * 8); pl.ko = Math.max(0, pl.ko - dt);
  if (duck && run && pl.ground && !(pl.slideCd > 0) && Math.abs(pl.vx) > 95 && !lp) { pl.slide = .62; pl.slideCd = .9; pl.sdir = Math.sign(pl.vx); puff(pl.x, pl.y - 2, 6, '#8a86a8', 40) }
  pl.duck = (duck || pl.slide > 0) && pl.ground;
  const sp = (pl.duck ? 34 : run && !lp ? 128 : 78) * (1 - .45 * pl.ads) * (lp ? Math.sin(pl.walk) > 0 ? .62 : .22 : 1);
  if (pl.slide > 0) pl.vx = pl.sdir * (70 + 190 * Math.pow(clamp(pl.slide / .62, 0, 1), 1.3)); else pl.vx += (ix * sp - pl.vx) * Math.min(1, dt * 14);
  if (!still && pressed('Space') && pl.ground && !(pl.ko > 0)) { pl.vy = lp ? -160 : -238; pl.ground = false; pl.slide = 0 }
  if (!pl.ground) { pl.vy = Math.min(420, pl.vy + 640 * dt); pl.y += pl.vy * dt; const y = gAt(pl.x); if (pl.vy > 0 && pl.y >= y) { pl.y = y; pl.land = pl.vy > 180 ? .12 : 0; pl.vy = 0; pl.ground = true } }
  pl.x += pl.vx * dt; if (pl.ground) pl.y = gAt(pl.x);
  if (Math.abs(pl.vx) > 8) pl.walk += dt * clamp(Math.abs(pl.vx) * .17, 5, 21) * (Math.sign(pl.vx) * pl.face || 1);
}
