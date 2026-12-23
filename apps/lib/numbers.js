// Finds single numbers in the code of the game, reads them and writes new ones. Used by the Balance app, by apps/balance/send.mjs and,
// for the numbers sent from the Balance app, by the game window.
//
// Where a number is (a "spot") is written in one of two ways:
//   WEAP.pistol.dmg        a number in an object or a list of the game, or a constant such as MAXHP
//   hitCop: (cr?§:1)       a place in a piece of code. § is the number, # is any other number that may change too
export const KEY = 'geneva_balance';
// the numbers sent from the Balance app, as { spot: value }
export const sent = () => { try { return JSON.parse(localStorage.getItem(KEY)) || {} } catch { return {} } };

const NUM = '-?(?:\\d+\\.?\\d*|\\.\\d+)', esc = s => s.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
const pathOf = n => n.type === 'Identifier' ? n.name : n.type === 'MemberExpression' && !n.computed ? pathOf(n.object) + '.' + n.property.name : '?';

// pieces: [{ name, text }]. Gives { tree, at, text }: the values as plain objects, where each number is, and the code of each piece.
export function read(list, acorn) {
  const tree = {}, at = new Map(), text = new Map(list.map(p => [p.name, p.text]));
  const put = (path, v) => { const k = path.split('.'), last = k.pop(); let o = tree; for (const q of k) { if (typeof o[q] !== 'object') o[q] = {}; o = o[q] } if (typeof v === 'object' ? typeof o[last] !== 'object' : true) o[last] = v };
  let off = 0; // how far the code of a piece was moved to read it
  const walk = (n, path, piece) => {
    if (!n) return;
    const minus = n.type === 'UnaryExpression' && n.operator === '-', v = minus ? n.argument : n;
    if (v.type === 'Literal' && typeof v.value === 'number') { at.set(path, { piece, start: n.start - off, end: n.end - off, value: minus ? -v.value : v.value }); put(path, minus ? -v.value : v.value) }
    else if (n.type === 'Literal') put(path, n.value);
    else if (n.type === 'ObjectExpression') { put(path, {}); for (const p of n.properties) if (p.type === 'Property' && !p.computed) walk(p.value, path + '.' + (p.key.name ?? p.key.value), piece) }
    else if (n.type === 'ArrayExpression') { put(path, {}); n.elements.forEach((e, i) => walk(e, path + '.' + i, piece)) }
  };
  for (const { name, text: s } of list) {
    const js = s => { try { return acorn.parse(s, { ecmaVersion: 'latest' }).body } catch {} };
    // a stretch of a table, such as "WEAP:food", is read as part of that table. A stretch of a function is not code by itself.
    const head = name.includes(':') ? `Object.assign(${name.split(':')[0]},{` : '', part = head && js(head + s + '})'), body = part || js(s); if (!body) continue; off = part ? head.length : 0;
    for (const n of body) {
      if (n.type === 'VariableDeclaration') for (const d of n.declarations) { if (d.id.type === 'Identifier') walk(d.init, d.id.name, name) }
      else if (n.type === 'ExpressionStatement') {
        const e = n.expression;
        if (e.type === 'CallExpression' && pathOf(e.callee) === 'Object.assign' && e.arguments[1]?.type === 'ObjectExpression') { const to = pathOf(e.arguments[0]); for (const p of e.arguments[1].properties) if (p.type === 'Property' && !p.computed) walk(p.value, to + '.' + (p.key.name ?? p.key.value), name) }
        else if (e.type === 'AssignmentExpression' && e.operator === '=') walk(e.right, pathOf(e.left), name);
      }
    }
  }
  return { tree, at, text };
}

// every place a spot stands for. "update:fire" is a stretch of the demo's `update`, so there it is looked up in the whole function.
export function find(code, spot) {
  if (!spot.includes('§')) { const q = code.at.get(spot); return q ? [q] : [] }
  const i = spot.indexOf(': '), name = spot.slice(0, i), piece = code.text.has(name) ? name : name.split(':')[0], s = code.text.get(piece); if (s === undefined) return [];
  const re = new RegExp(spot.slice(i + 2).split(/([§#])/).map(q => q === '§' ? `(${NUM})` : q === '#' ? NUM : esc(q)).join(''), 'dg');
  return [...s.matchAll(re)].map(m => ({ piece, start: m.indices[1][0], end: m.indices[1][1], value: +m[1] }));
}

// the value a number has now. All its spots must be there and agree.
export function valueOf(code, spots) {
  const all = spots.map(s => find(code, s)), lost = spots.filter((_, i) => !all[i].length); if (lost.length) throw new Error('Not found in the code: ' + lost.join(' | '));
  const v = all.flat().map(q => q.value); if (v.some(q => q !== v[0])) throw new Error(`Different values (${v.join(', ')}) for ${spots.join(' | ')}`);
  return v[0];
}

const show = v => String(+(+v).toPrecision(12)).replace(/^(-?)0\./, '$1.');
// puts new values into the pieces. changes: [{ spots, value }]. Gives { text: Map of piece name to new code, lost: spots that are not there }.
export function write(code, changes) {
  const edits = new Map(), lost = [];
  for (const { spots, value } of changes) for (const s of spots) { const L = find(code, s); if (!L.length) lost.push(s); for (const q of L) { if (!edits.has(q.piece)) edits.set(q.piece, new Map()); edits.get(q.piece).set(q.start, { ...q, value }) } }
  const text = new Map();
  for (const [piece, L] of edits) { let s = code.text.get(piece); for (const q of [...L.values()].sort((a, b) => b.start - a.start)) s = s.slice(0, q.start) + show(q.value) + s.slice(q.end); if (s !== code.text.get(piece)) text.set(piece, s) }
  return { text, lost };
}

// the whole demo page with the sent numbers in it
export async function withNumbers(html, values) {
  await import('../vendor/acorn.js'); const { named } = await import('./pieces.js'), { catalog } = await import('../balance/catalog.js'), acorn = globalThis.acorn;
  const i = html.lastIndexOf('<script>') + 8, j = html.indexOf('</script>', i), js = html.slice(i, j);
  const list = named(acorn.parse(js, { ecmaVersion: 'latest' }).body[0].body).map(([name, n]) => ({ name, start: n.start, end: n.end, text: js.slice(n.start, n.end) })), code = read(list, acorn);
  const changes = numbers(catalog(code.tree)).filter(n => n.id in values).map(n => ({ spots: n.spots, value: values[n.id] })), { text } = write(code, changes);
  let out = js; for (const p of [...list].reverse()) if (text.has(p.name)) out = out.slice(0, p.start) + text.get(p.name) + out.slice(p.end);
  return html.slice(0, i) + out + html.slice(j);
}

// all numbers of the catalog in one list
export const numbers = cat => cat.flatMap(s => s.groups.flatMap(q => q.rows.flatMap(r => r.cells.filter(Boolean))));
