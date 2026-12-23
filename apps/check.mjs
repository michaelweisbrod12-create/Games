#!/usr/bin/env node
// Tests the mini games and refreshes the data they share. Usage, from the repository root:
//   node apps/check.mjs          every app that has an app.json
//   node apps/check.mjs cars     one app
// It opens the app in a browser without a window, picks every item in the list, watches for errors, writes what the app shares to
// apps/pool/<app>.json, and then checks that everything the apps use from each other is still there.
import fs from 'node:fs'; import http from 'node:http'; import path from 'node:path'; import { createRequire } from 'node:module'; import { execSync } from 'node:child_process';
const ROOT = path.resolve(import.meta.dirname, '..'), A = path.join(ROOT, 'apps'), read = f => JSON.parse(fs.readFileSync(f, 'utf8'));
const apps = fs.readdirSync(A).filter(d => fs.existsSync(path.join(A, d, 'app.json'))), only = process.argv[2], bad = [];
if (only && !apps.includes(only)) { console.error('No mini game called ' + only); process.exit(1) }
let chromium; try { ({ chromium } = createRequire(import.meta.url)('playwright')) } catch { ({ chromium } = createRequire(import.meta.url)(execSync('npm root -g').toString().trim() + '/playwright')) }
const TYPE = { '.html': 'text/html', '.js': 'text/javascript', '.css': 'text/css', '.json': 'application/json', '.png': 'image/png', '.jpg': 'image/jpeg' };
const server = http.createServer((q, r) => { let f = path.join(ROOT, decodeURIComponent(q.url.split('?')[0])); if (f.endsWith('/')) f += 'index.html'; if (!f.startsWith(ROOT) || !fs.existsSync(f)) { r.writeHead(404); return r.end() } r.writeHead(200, { 'content-type': TYPE[path.extname(f)] || 'text/plain' }); fs.createReadStream(f).pipe(r) });
await new Promise(ok => server.listen(0, '127.0.0.1', ok));
const browser = await chromium.launch();
for (const id of apps.filter(a => !only || a === only)) {
  const page = await browser.newPage({ viewport: { width: 1100, height: 900 } }), fail = m => bad.push(`${id}: ${m}`);
  page.on('pageerror', e => fail(e.message));
  await page.goto(`http://127.0.0.1:${server.address().port}/apps/${id}/`);
  try {
    await page.waitForFunction(() => { const l = document.querySelector('.load'); return l.hidden || l.textContent.includes('could not start') }, null, { timeout: 15000 });
    const said = await page.locator('.load').textContent(); if (said.includes('could not start')) throw new Error(said);
    const items = page.locator('.wrap > .list button, .cast button, .map button'), n = await items.count();
    for (let i = 0; i < n; i++) { await items.nth(i).click(); await page.keyboard.down('d'); await page.waitForTimeout(n > 40 ? 250 : 700); await page.keyboard.up('d') }
    const share = await page.evaluate(() => typeof SHARE === 'function' ? SHARE() : null);
    if (share && !bad.length) {
      // pictures go into files of their own, so the data stays short to read
      const dir = path.join(A, 'pool', id); for (const k in share) if (Array.isArray(share[k])) for (const o of share[k]) { const type = /^data:image\/(png|jpeg)/.exec(o.picture)?.[1].replace('jpeg', 'jpg'); if (!type) continue; fs.mkdirSync(dir, { recursive: true }); fs.writeFileSync(path.join(dir, `${o.id}.${type}`), Buffer.from(o.picture.split(',')[1], 'base64')); o.picture = `${id}/${o.id}.${type}` }
      for (const k in share) if (/^data:image\/png/.test(share[k].img)) { fs.mkdirSync(dir, { recursive: true }); fs.writeFileSync(path.join(dir, k + '-strip.png'), Buffer.from(share[k].img.split(',')[1], 'base64')); share[k].img = `${id}/${k}-strip.png` }
      const body = Object.entries(share).map(([k, v]) => `  ${JSON.stringify(k)}: ` + (Array.isArray(v) ? `[\n${v.map(o => '    ' + JSON.stringify(o)).join(',\n')}\n  ]` : JSON.stringify(v))).join(',\n');
      fs.writeFileSync(path.join(A, 'pool', id + '.json'), `{\n${body}\n}\n`);
    }
    console.log(`${id}: ${n} items tried${share ? ', shared data written' : ''}`);
  } catch (e) { fail(e.message.split('\n')[0]) }
  await page.close();
}
await browser.close(); server.close();
// what each app uses must exist, down to the fields it names: "cars" or "cars.kg"
for (const id of apps) { const uses = read(path.join(A, id, 'app.json')).uses || {};
  for (const from in uses) { const f = path.join(A, 'pool', from + '.json'); if (!fs.existsSync(f)) { bad.push(`${id} uses ${from}, but apps/pool/${from}.json does not exist`); continue }
    const d = read(f); for (const u of uses[from]) { const [k, field] = u.split('.'), v = d[k], rows = Array.isArray(v) ? v : [v]; if (v === undefined || field && rows.some(o => o[field] === undefined)) bad.push(`${id} uses "${u}" from ${from}, but ${from} no longer shares it`) } } }
for (const f of fs.readdirSync(path.join(A, 'pool'))) if (f.endsWith('.json') && fs.statSync(path.join(A, 'pool', f)).size > 6000) bad.push(`apps/pool/${f} is larger than 6 KB: share less, or put pictures in files`);
console.log(bad.length ? 'PROBLEMS\n' + bad.join('\n') : 'All good'); process.exit(bad.length ? 1 : 0);
