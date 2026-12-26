// Which sound a file belongs to, by its name: "Jump.mp3" and "jump-2.wav" both belong to the sound "jump".
// A number at the end makes it one more version of the same sound. Upper case, spaces and _ do not matter.
const ALL = SOUNDS.flatMap(a => a.list.map(([id, name, when, where, type, need]) => ({ id, name, when, where, type, need, area: a.area }))), BYID = new Map(ALL.map(s => [s.id, s]));
const AUDIO = /\.(mp3|wav|ogg|m4a|webm|flac)$/i, slug = s => s.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');
const BYNAME = new Map(ALL.map(s => [slug(s.name), s]));
function matchFile(file) {
  if (!AUDIO.test(file)) return null;
  const n = slug(file.replace(AUDIO, '')), short = n.replace(/-?\d+$/, '');
  for (const k of [n, short]) { const s = BYID.get(k) || (ALL.filter(q => slug(q.name) === k).length === 1 ? BYNAME.get(k) : null); if (s) return s }
  return null;
}
