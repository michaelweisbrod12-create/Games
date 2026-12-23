#!/usr/bin/env node
// Moves code between the master demo (geneva/index.html) and the apps. Usage, from the repository root:
//   node apps/sync.mjs status          what each app has changed, and what the master changed meanwhile
//   node apps/sync.mjs pull [app]      take the master's current code into the app's files (edited pieces are kept)
//   node apps/sync.mjs push <app>      put the app's edited pieces into the master demo. Only when Michael says so.
//   node apps/sync.mjs borrow <app> <piece...>   copy more code of other apps into the app's borrowed file
// Every app with an app.json is a small game of its own: its files say themselves which pieces of the demo they hold.
import fs from 'node:fs';
import { createRequire } from 'node:module';
const acorn = createRequire(import.meta.url)('./vendor/acorn.js');
const ROOT = new URL('../', import.meta.url), MASTER = new URL('geneva/index.html', ROOT);
const { hash, pieces, named } = await import('data:text/javascript,' + encodeURIComponent(fs.readFileSync(new URL('lib/pieces.js', import.meta.url), 'utf8')));

const read = () => { const html = fs.readFileSync(MASTER, 'utf8'), i = html.lastIndexOf('<script>') + 8, j = html.indexOf('</script>', i), js = html.slice(i, j);
  return { html, i, j, js, list: named(acorn.parse(js, { ecmaVersion: 'latest' }).body[0].body).map(([name, n]) => ({ name, start: n.start, end: n.end, text: js.slice(n.start, n.end) })) } };
// the files of a mini game that hold pieces of the demo. base/kit.js and the "borrowed" files hold copies of code owned elsewhere: pull refreshes them, push never takes them.
const KIT = new URL('apps/base/kit.js', ROOT), borrowed = app => (JSON.parse(fs.readFileSync(new URL(`apps/${app}/app.json`, ROOT), 'utf8')).borrowed || []).map(f => new URL(`apps/${app}/${f}`, ROOT));
const mini = app => { try { const a = JSON.parse(fs.readFileSync(new URL(`apps/${app}/app.json`, ROOT), 'utf8')); return [...a.files, ...(a.extra || [])].filter(f => !f.startsWith('../') && !(a.borrowed || []).includes(f)).map(f => new URL(`apps/${app}/${f}`, ROOT)) } catch (e) { if (e.code === 'ENOENT' || e.code === 'ENOTDIR') return null; throw e } };
const MINI = fs.readdirSync(new URL('apps/', ROOT)).filter(mini);
const stale = p => p.base !== 'new' && (!cur.has(p.name) || hash(cur.get(p.name).text) !== p.base);
// rewrites every piece of a file: f(piece) gives { base, text }
const rewrite = (url, f) => { const src = fs.readFileSync(url, 'utf8'), i = src.search(/^\/\/@ /m); if (i < 0) return; const out = src.slice(0, i) + pieces(src).map(p => { const q = f(p); return `//@ ${p.name} ${q.base}\n${q.text}\n${p.tail}` }).join(''); if (out !== src) fs.writeFileSync(url, out) };
const load = app => mini(app).flatMap(f => pieces(fs.readFileSync(f, 'utf8')));
const [cmd, only, ...more] = process.argv.slice(2), M = read(), cur = new Map(M.list.map(p => [p.name, p]));
// A long piece can be cut up. "parts" in an app.json names a stretch of it, "piece:part", by the text right before and right after it.
// <n> in that text stands for any number, so a changed number does not hide the place.
// The app holds that stretch in a file of its own, and the piece itself holds only a mark in its place.
const seek = (s, find, from) => { const re = new RegExp(find.split('<n>').map(q => q.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')).join('-?[\\d.]+'), 'g'); re.lastIndex = from; const m = re.exec(s); return m ? [m.index, m.index + m[0].length] : [-1, -1] };
for (const app of MINI) for (const [name, { after, before }] of Object.entries(JSON.parse(fs.readFileSync(new URL(`apps/${app}/app.json`, ROOT), 'utf8')).parts || {})) {
  const host = cur.get(name.split(':')[0]), raw = host.raw ??= host.text, [a, from] = seek(raw, after, 0), b = a < 0 ? -1 : seek(raw, before, from)[0];
  if (a < 0 || b < 0) { console.error(`${app}: cannot find where ${name} begins or ends in the demo, see "parts" in its app.json`); process.exit(1) }
  const text = raw.slice(from, b).trim(), start = raw.indexOf(text, from); (host.cuts ??= []).push({ name, start, end: start + text.length });
}
// a stretch can hold another one, of another app: then it too has a mark in its place
for (const host of [...cur.values()].filter(p => p.cuts)) {
  const L = host.cuts.sort((a, b) => a.start - b.start || b.end - a.end), cut = (from, to, inner) => { let out = '', i = from; for (const q of inner) if (q.start >= i) { out += host.raw.slice(i, q.start) + `/*@ ${q.name} */`; i = q.end } return out + host.raw.slice(i, to) };
  for (const [i, q] of L.entries()) if (L.slice(0, i).some(o => q.start < o.end && q.end > o.end)) { console.error(`${q.name} overlaps another stretch, see "parts" in the app.json files`); process.exit(1) }
  host.parts = L.map(q => q.name); host.text = cut(0, host.raw.length, L);
  for (const q of L) cur.set(q.name, { name: q.name, host, text: cut(q.start, q.end, L.filter(o => o !== q && o.start >= q.start && o.end <= q.end)) });
}
const whole = m => m.raw ?? m.text; // copies in a borrowed file have no marks
if (only && !MINI.includes(only)) { console.error('No app called ' + only); process.exit(1) }
if (cmd === 'pull') {
  for (const f of [KIT, ...MINI.filter(a => !only || a === only).flatMap(borrowed)]) rewrite(f, p => { const m = cur.get(p.name); if (!m) { console.warn(`${f.pathname.split('/apps/')[1]}: the game no longer has ${p.name}`); return p } return { base: hash(whole(m)), text: whole(m) } });
  for (const app of MINI) if (!only || app === only) { let n = 0; for (const f of mini(app)) rewrite(f, p => { if (p.changed) { if (stale(p)) console.warn(`${app}: ${p.name} is edited here and also changed in the demo, merge it by hand`); return p } if (!cur.has(p.name)) { console.warn(`${app}: the game no longer has ${p.name}`); return p } const text = cur.get(p.name).text; if (text !== p.text) n++; return { base: hash(text), text } }); console.log(`${app}: ${n} pieces refreshed`) }
}
else if (cmd === 'push' && only) {
  const all = load(only), ch = all.filter(p => p.changed), bad = ch.filter(stale);
  if (bad.length) { console.error('The master changed these pieces too, merge them by hand first: ' + bad.map(p => p.name).join(', ')); process.exit(1) }
  const clash = ch.filter(p => p.base === 'new' && cur.has(p.name)); if (clash.length) { console.error('The demo already has something called ' + clash.map(p => p.name).join(', ')); process.exit(1) }
  // a new piece goes in right behind the piece above it in the app's file
  const edits = [], after = new Map(), mine = new Map(ch.map(p => [p.name, p.text])), hosts = new Set(ch.map(p => cur.get(p.name)).map(n => n && (n.host || n.parts && n)).filter(Boolean));
  for (const h of hosts) edits.push({ start: h.start, end: h.end, text: h.parts.reduce((s, n) => s.replace(`/*@ ${n} */`, () => mine.get(n) ?? cur.get(n).text), mine.get(h.name) ?? h.text) });
  for (const [i, p] of all.entries()) { if (!p.changed) continue; if (p.base !== 'new') { const n = cur.get(p.name); if (n.host || n.parts) continue; edits.push({ start: n.start, end: n.end, text: p.text }); continue }
    let k = i - 1; while (k >= 0 && all[k].base === 'new') k--; let at = (all[k] || all.find(q => q.base !== 'new')).name.split('+')[0], n = cur.get(at); if (n.host) n = n.host; for (let j = 1; cur.has(`${at}+${j}`); j++) n = cur.get(`${at}+${j}`);
    after.set(n.end, (after.get(n.end) || '') + '\n' + p.text) }
  for (const [at, text] of after) { const e = edits.find(e => e.end === at); if (e) e.text += text; else edits.push({ start: at, end: at, text }) }
  let js = M.js; for (const e of edits.sort((a, b) => b.start - a.start)) js = js.slice(0, e.start) + e.text + js.slice(e.end);
  acorn.parse(js, { ecmaVersion: 'latest' }); fs.writeFileSync(MASTER, M.html.slice(0, M.i) + js + M.html.slice(M.j));
  for (const f of mini(only)) rewrite(f, p => ({ base: p.changed ? hash(p.text) : p.base, text: p.text }));
  console.log(ch.length ? `${only}: ${ch.length} pieces are now in the master demo: ${ch.map(p => p.name).join(', ')}` : `${only}: nothing changed`) }
else if (cmd === 'borrow' && only && more.length) {
  const [f] = borrowed(only); if (!f) { console.error(`${only} has no borrowed file in its app.json`); process.exit(1) }
  const src = fs.readFileSync(f, 'utf8'), have = new Set([...borrowed(only).flatMap(f => pieces(fs.readFileSync(f, 'utf8'))), ...load(only)].map(p => p.name)), order = M.list.map(p => p.name);
  for (const n of more) if (!cur.has(n)) { console.error('The game has no piece called ' + n); process.exit(1) }
  const all = [...pieces(src).map(p => p.name), ...more.filter(n => !have.has(n))].sort((a, b) => order.indexOf(a) - order.indexOf(b));
  fs.writeFileSync(f, src.slice(0, src.search(/^\/\/@ /m)) + all.map(n => `//@ ${n} ${hash(whole(cur.get(n)))}\n${whole(cur.get(n))}\n`).join('')); console.log(`${only}: borrowed ${more.filter(n => !have.has(n)).join(', ') || 'nothing new'}`) }
else if (cmd === 'status') for (const app of MINI) { const L = load(app), ch = L.filter(p => p.changed), old = L.filter(stale); console.log(`${app}: ${ch.length ? 'changed ' + ch.map(p => p.name).join(', ') : 'no changes'}${old.length ? ` | the master is newer in ${old.length} pieces, run pull` : ''}`) }
else console.log('node apps/sync.mjs status | pull [app] | push <app> | borrow <app> <piece...>');
