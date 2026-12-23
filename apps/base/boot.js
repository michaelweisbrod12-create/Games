// Starts a mini game: loads the shared data it uses, then its files, in the order given in its app.json.
export const $ = s => document.querySelector(s);
export const el = (tag, o = {}, ...kids) => { const n = Object.assign(document.createElement(tag), o); n.append(...kids); return n };
const json = async u => { const r = await fetch(u, { cache: 'no-cache' }); if (!r.ok) throw new Error(`${u}: ${r.status}`); return r.json() };
const image = u => new Promise((ok, no) => { const i = new Image(); i.onload = () => ok(i); i.onerror = () => no(new Error('No picture ' + u)); i.src = u });

export async function boot() {
  const app = await json('app.json'), now = Date.now(); self.POOL = {}; // now: never an old copy of a file
  for (const id in app.uses) {
    const d = POOL[id] = await json(`../pool/${id}.json`);
    for (const k of new Set(app.uses[id].map(u => u.split('.')[0]))) { if (!(k in d)) throw new Error(`${id} does not share "${k}"`); if (d[k].img) d[k].image = await image('../pool/' + d[k].img) }
  }
  for (const f of app.files) await new Promise((ok, no) => { const s = el('script', { src: f + '?' + now, onload: ok, onerror: () => no(new Error('No file ' + f)) }); document.head.append(s) });
  return app;
}
// a list to pick from, under the game
export function list(box, items, pick, first = 0) {
  items.forEach((q, i) => {
    const b = el('button', { type: 'button' }); if (q.pic) b.append(el('img', { src: q.pic, alt: '' }));
    b.append(q.name); if (q.note) b.append(el('small', { textContent: q.note })); b.setAttribute('aria-pressed', i === first);
    b.onclick = () => { for (const o of box.children) o.setAttribute('aria-pressed', o === b); pick(q); $('#c').focus({ preventScroll: true }) };
    box.append(b);
  });
  pick(items[first]);
}
