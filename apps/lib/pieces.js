// How the pieces of game code in the files of an app are read. Used by the dashboard and by apps/sync.mjs.
export const hash = s => { let h = 5381; for (let i = 0; i < s.length; i++) h = (h * 33 ^ s.charCodeAt(i)) >>> 0; return h.toString(36) };

// A file holds pieces of the game, each under a line "//@ name hash". The hash is that of the piece in the master demo when it was
// taken out, so a piece whose text no longer fits its hash has been changed. A line "//@/" ends a piece early: what follows it, up to
// the next piece, belongs only to the app.
export function pieces(src) {
  const out = [];
  for (const part of src.split(/^\/\/@ /m).slice(1)) {
    const nl = part.indexOf('\n'), [name, base] = part.slice(0, nl).trim().split(' '), end = part.search(/^\/\/@\/$/m), text = part.slice(nl + 1, end < 0 ? undefined : end).replace(/\s+$/, '');
    out.push({ name, base, text, tail: end < 0 ? '' : part.slice(end), changed: hash(text) !== base });
  }
  return out;
}
const nameOf = n => n.id ? n.id.name : n.declarations && n.declarations[0].id.type === 'Identifier' ? n.declarations[0].id.name : null;
// [name, node] for every statement of the game. A name used twice gets "#2" the second time. A statement without a name is called
// after the last one that has one: "CARC+1" is the first statement after CARC.
export function named(body) {
  const seen = {}; let last = '', k = 0;
  return body.map(n => {
    let name = nameOf(n);
    if (!name) return [`${last}+${++k}`, n];
    if ((seen[name] = (seen[name] || 0) + 1) > 1) name += '#' + seen[name];
    last = name; k = 0; return [name, n];
  });
}
