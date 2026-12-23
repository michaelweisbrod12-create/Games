#!/usr/bin/env node
// Puts numbers from the Balance app into the files of the apps they belong to. Usage, from the repository root:
//   node apps/balance/send.mjs                        checks that every number of the list is found, in the apps and in the demo
//   node apps/balance/send.mjs '{"WEAP.pistol.dmg":12}'   writes the numbers, as copied from the Balance app
// It never touches the demo. It says which apps to push: node apps/sync.mjs push <app>, only when Michael says so.
import fs from 'node:fs'; import { createRequire } from 'node:module';
const ROOT = new URL('../../', import.meta.url), acorn = createRequire(import.meta.url)('../vendor/acorn.js'), file = f => fs.readFileSync(new URL(f, ROOT), 'utf8'), mod = f => import('data:text/javascript,' + encodeURIComponent(file(f)));
const { pieces, named } = await mod('apps/lib/pieces.js'), { read, write, valueOf, numbers } = await mod('apps/lib/numbers.js'), { catalog, FILES } = await mod('apps/balance/catalog.js');
const from = new Map(), list = FILES.flatMap(f => pieces(file('apps/' + f)).map(p => { from.set(p.name, f); return p })), code = read(list, acorn), all = numbers(catalog(code.tree));

if (!process.argv[2]) {
  const html = file('geneva/index.html'), i = html.lastIndexOf('<script>') + 8, js = html.slice(i, html.indexOf('</script>', i));
  const demo = read(named(acorn.parse(js, { ecmaVersion: 'latest' }).body[0].body).map(([name, n]) => ({ name, text: js.slice(n.start, n.end) })), acorn); let bad = 0, wait = 0;
  for (const [i, n] of all.entries()) { let a; if (all.findIndex(q => q.id === n.id) !== i) { bad++; console.log('Listed twice: ' + n.id) } try { a = valueOf(code, n.spots) } catch (e) { bad++; console.log('In the apps: ' + e.message); continue } try { if (valueOf(demo, n.spots) !== a) wait++ } catch (e) { bad++; console.log('In the demo: ' + e.message) } }
  console.log(`${all.length} numbers, ${bad} problems, ${wait} not in the demo yet`); process.exit(bad ? 1 : 0);
}
const want = JSON.parse(process.argv[2]), changes = [], wrong = [];
for (const [id, value] of Object.entries(want)) { const n = all.find(q => q.id === id); if (!n) wrong.push('Not in the list: ' + id); else if (typeof value !== 'number' || !(value >= n.min) || value > (n.max ?? Infinity) / n.scale) wrong.push(`Not possible: ${id} = ${value}`); else if (valueOf(code, n.spots) !== value) { console.log(`${id}: ${valueOf(code, n.spots)} -> ${value}`); changes.push({ spots: n.spots, value }) } }
if (wrong.length) { console.error(wrong.join('\n') + '\nNothing was written.'); process.exit(1) }
const { text } = write(code, changes), apps = new Set();
for (const [name, s] of text) { const f = new URL('apps/' + from.get(name), ROOT), src = fs.readFileSync(f, 'utf8'), old = code.text.get(name); if (src.split(old).length !== 2) throw new Error('Cannot place ' + name); fs.writeFileSync(f, src.replace(old, () => s)); apps.add(from.get(name).split('/')[0]) }
console.log(changes.length ? `${changes.length} numbers written. Apps to push when Michael says so: ${[...apps].join(', ')}` : 'All of these are in the apps already.');
