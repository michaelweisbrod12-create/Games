// One camera for everybody: it zooms out until all living fighters are in the picture and closes in when they meet.
// And the aiming light: the paths a shot can take right now, wider while moving or firing. The rest of the picture is never darkened.
const CAM = { x: W / 2, y: 760, z: 5 }, ZMIN = 1.55, ZMAX = W / VW;
function cameraTick(dt, snap) {
  const L = F.filter(f => !f.dead || f.dt < .9); let x0 = 1e9, x1 = -1e9, y0 = 1e9, y1 = -1e9;
  for (const f of L) { const a = 60 * f.ads; x0 = Math.min(x0, f.x + Math.min(0, Math.cos(f.ang)) * a); x1 = Math.max(x1, f.x + Math.max(0, Math.cos(f.ang)) * a); y0 = Math.min(y0, f.y - 34); y1 = Math.max(y1, f.y + DM) }
  if (!L.length) return; const z = clamp(Math.max((x1 - x0 + 230) / VW, (y1 - y0 + 170) / VH), ZMIN, ZMAX), k = snap ? 1 : 1 - Math.exp(-dt * (z > CAM.z ? 4.5 : 1.7)), q = snap ? 1 : 1 - Math.exp(-dt * 4);
  CAM.z += (z - CAM.z) * k; CAM.x += ((x0 + x1) / 2 - CAM.x) * q; CAM.y += ((y0 + y1) / 2 - 12 - CAM.y) * q; placeCamera();
}
function placeCamera() { zoom = CAM.z; VWz = Math.min(W, VW * zoom); VHz = Math.min(H, VH * zoom); camX = clamp(CAM.x - VWz / 2, 0, W - VWz); camY = clamp(CAM.y - VHz / 2, 0, H - VHz) }

// follows one path from the muzzle until something stops it
function castAim(f, x, y, a, far) { const c = Math.cos(a), s = Math.sin(a); for (let d = 0; d < far; d += 2) { const X = x + c * d, Y = y + s * d; if (stops(X, Y)) return { a, d, hit: 1 }; for (const v of F) if (v !== f && !v.dead && inBody(v, X, Y)) return { a, d, hit: 2 } } return { a, d: far, hit: 0 } }
function drawAim(f) {
  ZO = f.dz; const w = GUN[f.lv]; if (f.dead || w.knife || f.ads < .02) return; const m = f.mzp || muzzle(f), k = f.ads * f.ads * (3 - 2 * f.ads), e = Math.max(.005, errOf(f)), far = Math.min(w.range, 1500), n = e > .08 ? 34 : 14, L = [];
  if (stops(m.x, m.y)) return; for (let i = 0; i <= n; i++) L.push(castAim(f, m.x, m.y, f.ang - e + 2 * e * i / n, far));
  const X = m.x - camX, Y = m.y + f.dz - camY, at = (r, q = 1) => [X + Math.cos(r.a) * r.d * q, Y + Math.sin(r.a) * r.d * q]; g.save(); g.globalCompositeOperation = 'lighter';
  for (const q of [.55, .8, 1]) { g.beginPath(); g.moveTo(X, Y); for (const r of L) g.lineTo(...at(r, r.hit ? 1 : q)); g.closePath(); g.fillStyle = f.col; g.globalAlpha = .1 * k; g.fill() }
  const lw = Math.max(1, zoom * .42); for (const r of [L[0], L[n]]) { const [x, y] = at(r), gr = g.createLinearGradient(X, Y, x, y); gr.addColorStop(0, f.col); gr.addColorStop(1, r.hit ? f.col + '88' : f.col + '00'); g.strokeStyle = gr; g.lineWidth = lw * .7; g.globalAlpha = .6 * k; g.beginPath(); g.moveTo(X, Y); g.lineTo(x, y); g.stroke() }
  // a bright edge on whatever the shots would hit: white on a person
  g.lineCap = 'round'; for (const [b, o] of [[3.2, .3], [1.2, .95]]) { g.lineWidth = lw * b; let last = null; for (const r of L) { if (!r.hit) { last = null; continue } const p = at(r); g.globalAlpha = o * k; g.strokeStyle = r.hit === 2 ? '#ffffff' : f.col; g.beginPath(); if (last && Math.hypot(p[0] - last[0], p[1] - last[1]) < 14) g.moveTo(...last); else g.moveTo(p[0] - .01, p[1]); g.lineTo(...p); g.stroke(); last = p } } g.restore();
}
