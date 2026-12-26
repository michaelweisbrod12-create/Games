// Controllers, and the keyboard with the mouse as one more. Every device becomes the same small set of controls:
// mx mz = left stick (mz: to the wall or to the camera), ax ay = right stick, and jump fire aim duck reload start back x y up down left right, each true while held.
const DEV = new Map(), KB = {}, MS = { x: 0, y: 0, l: false, r: false }; let lastPads = 0;
addEventListener('keydown', e => { if (/^(Space|Arrow|Tab|Escape)/.test(e.code) || document.fullscreenElement && e.code === 'KeyF') e.preventDefault(); if (e.code === 'KeyF' && !e.repeat) fullScreen(); KB[e.code] = 1 });
addEventListener('keyup', e => { KB[e.code] = 0 });
addEventListener('blur', () => { for (const k in KB) KB[k] = 0; MS.l = MS.r = false });
cv.addEventListener('mousemove', e => { const r = cv.getBoundingClientRect(); MS.x = (e.clientX - r.left) / r.width; MS.y = (e.clientY - r.top) / r.height });
cv.addEventListener('mousedown', e => { if (e.button === 0) MS.l = true; if (e.button === 2) MS.r = true });
addEventListener('mouseup', e => { if (e.button === 0) MS.l = false; if (e.button === 2) MS.r = false });
cv.addEventListener('contextmenu', e => e.preventDefault());
const fullScreen = () => { const b = document.querySelector('.stage'); document.fullscreenElement ? document.exitFullscreen() : b.requestFullscreen?.().catch(none) };

const dead = (x, y, d = .2) => { const l = Math.hypot(x, y); if (l < d) return [0, 0]; const k = Math.min(1, (l - d) / (.95 - d)) / l; return [x * k, y * k] };
// a controller whose layout the browser does not know: the button it joined with counts as A
function readPad(p, first) {
  const b = i => { if (first > 0) i = i === 0 ? first : i === first ? 0 : i; return down(i) }, down = i => { const q = p.buttons[i]; return !!q && (q.pressed || q.value > .4) }, [mx, my] = dead(p.axes[0] || 0, p.axes[1] || 0), [ax, ay] = dead(p.axes[2] || 0, p.axes[3] || 0, .3);
  return { mx: b(14) ? -1 : b(15) ? 1 : mx, mz: b(12) ? -1 : b(13) ? 1 : my, ax, ay, jump: b(0), duck: b(4) || b(1), reload: b(2) || b(3), fire: b(7) || b(5), aim: b(6), a: b(0), b: b(1), x: b(2), y: b(3), start: b(9), back: b(8), up: b(12) || my < -.6, down: b(13) || my > .6, left: b(14) || mx < -.6, right: b(15) || mx > .6, any: p.buttons.findIndex((q, i) => i !== 16 && down(i)) + 1 };
}
function readKeys() {
  const k = c => !!KB[c], mx = (k('KeyD') || k('ArrowRight') ? 1 : 0) - (k('KeyA') || k('ArrowLeft') ? 1 : 0);
  return { mx: mx * (k('ShiftLeft') ? .5 : 1), mz: (k('KeyS') || k('ArrowDown') ? 1 : 0) - (k('KeyW') || k('ArrowUp') ? 1 : 0), ax: 0, ay: 0, mouse: 1, jump: k('Space'), duck: k('KeyC') || k('ControlLeft'), reload: k('KeyR'), fire: MS.l, aim: MS.r, a: k('Enter') || k('Space'), b: k('Backspace') || k('Escape'), x: k('KeyX'), y: k('KeyY'), start: k('Enter'), back: false, up: k('KeyW') || k('ArrowUp'), down: k('KeyS') || k('ArrowDown'), left: k('KeyA') || k('ArrowLeft'), right: k('KeyD') || k('ArrowRight'), esc: k('Escape') };
}
// hit(name) = pressed just now. Held directions repeat, for the menus
class Device {
  constructor(id) { this.id = id; this.now = {}; this.was = {}; this.rep = {}; this.on = true }
  set(s, dt) { this.was = this.now; this.now = s; for (const k of ['up', 'down', 'left', 'right']) { this.rep[k] = s[k] ? (this.rep[k] ?? 0) + dt : undefined } }
  // any button at all, for a controller that is not in the game yet
  knock() { return this.id === 'keys' ? this.hit('start') || this.hit('a') : this.on && this.hit('any') && (this.tap = this.now.any, true) }
  hit(k) { return !!this.now[k] && !this.was[k] }
  nudge(k) { const r = this.rep[k]; if (this.hit(k)) return true; if (r > .4) { this.rep[k] = .29; return true } return false }
  shake(a, ms) { const v = this.pad?.vibrationActuator; if (v?.playEffect) v.playEffect('dual-rumble', { duration: ms, strongMagnitude: a, weakMagnitude: a * .7 }).catch(none) }
}
function readDevices(dt) {
  const get = id => { if (!DEV.has(id)) DEV.set(id, new Device(id)); return DEV.get(id) }, seen = new Set(['keys']); get('keys').set(readKeys(), dt);
  let pads = []; try { pads = navigator.getGamepads ? [...navigator.getGamepads()].filter(p => p && p.connected) : [] } catch { /* not allowed on this page */ }
  for (const p of pads) { const id = 'pad' + p.index, d = get(id); d.pad = p; d.on = true; d.set(readPad(p, d.first), dt); seen.add(id) } lastPads = pads.length;
  for (const d of DEV.values()) if (!seen.has(d.id)) { d.on = false; d.set({}, dt) }
}
