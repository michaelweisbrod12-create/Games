// People as pictures, from the shared data of the Characters app: the player on foot, and heads for windows and cockpits.
// An app that loads this lists "characters": ["player", "heads"] under "uses", and has a player `pl` with x, y, vx, dz, face.
const MYL = 0, LKCOP = 9, HEAD = {};
const mkLook = i => 1 + (i || 0) % 8;
const headPart = i => HEAD[i] ||= (() => { const s = POOL.characters.heads, c = document.createElement('canvas'); c.width = s.w; c.height = s.h; c.getContext('2d').drawImage(s.image, -i * s.w, 0); return c })();
function drawPl() {
  const s = POOL.characters.player, i = Math.abs(pl.vx) > 5 ? s.walk[Math.floor(t * 10) % s.walk.length] : s.stand;
  g.save(); g.translate(Math.round(pl.x - camX), Math.round(pl.y + pl.dz - camY)); g.scale(pl.face, 1); g.drawImage(s.image, i * s.w, 0, s.w, s.h, -s.footX, -s.footY, s.w, s.h); g.restore();
}
