#!/usr/bin/env node
// Takes the pictures the arcade maps are made of from the Landscape app: background layers, house fronts, trees, crates.
//   node apps/arcade/bake.mjs      from the repository root. Only needed again when Landscape has changed its look.
//   node apps/arcade/bake.mjs cars     only the parked cars, from what the Cars app shares (apps/pool/cars)
// Writes img/<sheet>.png and img/sheets.json, which says where on the sheet each picture is: [x, y, width, height].
import fs from 'node:fs'; import http from 'node:http'; import path from 'node:path'; import { createRequire } from 'node:module'; import { execSync } from 'node:child_process';
const HERE = import.meta.dirname, ROOT = path.resolve(HERE, '../..'), { chromium } = createRequire(import.meta.url)(execSync('npm root -g').toString().trim() + '/playwright');
const TYPE = { '.html': 'text/html', '.js': 'text/javascript', '.css': 'text/css', '.json': 'application/json', '.png': 'image/png', '.jpg': 'image/jpeg' };
const server = http.createServer((q, r) => { let f = path.join(ROOT, decodeURIComponent(q.url.split('?')[0])); if (f.endsWith('/')) f += 'index.html'; if (!f.startsWith(ROOT) || !fs.existsSync(f)) { r.writeHead(404); return r.end() } r.writeHead(200, { 'content-type': TYPE[path.extname(f)] || 'text/plain' }); fs.createReadStream(f).pipe(r) });
await new Promise(ok => server.listen(0, '127.0.0.1', ok));
const browser = await chromium.launch(), page = await browser.newPage({ viewport: { width: 1100, height: 900 } });
const join = async () => { // all cars side by side on one sheet
  const dir = path.join(ROOT, 'apps/pool/cars'), L = fs.readdirSync(dir).filter(f => f.endsWith('.png')).sort().map(f => [f.slice(0, -4), 'data:image/png;base64,' + fs.readFileSync(path.join(dir, f), 'base64')]);
  return page.evaluate(async L => { const at = {}, C = document.createElement('canvas'), I = []; let x = 0, h = 0; for (const [k, src] of L) { const i = new Image(); i.src = src; await i.decode(); at[k] = [x, 0, i.width, i.height]; x += i.width + 1; h = Math.max(h, i.height); I.push([i, at[k][0]]) } C.width = x; C.height = h; for (const [i, X] of I) C.getContext('2d').drawImage(i, X, 0); return { at, png: C.toDataURL() } }, L);
};
const save = (s, q, at) => { at[s] = q.at; fs.writeFileSync(path.join(HERE, 'img', s + '.png'), Buffer.from(q.png.split(',')[1], 'base64')) }, cars = await join();
if (process.argv[2] === 'cars') { const f = path.join(HERE, 'img/sheets.json'), at = JSON.parse(fs.readFileSync(f)); save('cars', cars, at); fs.writeFileSync(f, JSON.stringify(at)); console.log('cars: ' + Object.keys(cars.at).length + ' pictures'); await browser.close(); server.close(); process.exit() }
await page.goto(`http://127.0.0.1:${server.address().port}/apps/landscape/`);
await page.waitForFunction(() => document.querySelector('.load').hidden, null, { timeout: 60000 }); await page.waitForTimeout(3000);
const out = await page.evaluate(() => {
  mkWild(); mkAlps(); mkGreen(); const cut = (c, x, y, w, h) => { const q = document.createElement('canvas'); q.width = w; q.height = h; q.getContext('2d').drawImage(c, x, y, w, h, 0, 0, w, h); return q };
  const strip = (c, x = 0, w = 2200) => cut(c, x, 0, Math.min(w, c.width - x), c.height);
  // the front of a house, from its roof with what stands on it down to the pavement
  const front = name => { const b = B.find(b => b.n === name || b.sg === name), X = b.x, k = X >= OX5 ? [wc5, OX5] : X >= OX4 ? [wc4, OX4] : X >= OX3 ? [wc3, OX3] : X >= OW ? [wc2, OW] : [wc, 0], y = Math.max(0, b.top * T - 30); return cut(k[0], (X - k[1]) * T, y, b.w * T, GY * T - y) };
  const thing = k => { const [w, h, hp] = OK[k], W = w + 16, c = document.createElement('canvas'); c.width = W; c.height = 60; const G = g, x = camX, y = camY; g = c.getContext('2d'); camX = 100 - 8; camY = GY * T - 58; drawObsN({ k, x0: 100, x1: 100 + w, h, hp, max: hp, dz: 0, sd: 3 }); g = G; camX = x; camY = y;
    const D = c.getContext('2d').getImageData(0, 0, W, 60).data; let x0 = W, x1 = 0, y0 = 60, y1 = 0; for (let j = 0; j < 60; j++) for (let i = 0; i < W; i++) if (D[(j * W + i) * 4 + 3] > 40) { x0 = Math.min(x0, i); x1 = Math.max(x1, i); y0 = Math.min(y0, j); y1 = Math.max(y1, j) } return cut(c, x0, y0, x1 - x0 + 1, y1 - y0 + 1) };
  const scenery = (id, w, h) => { const c = document.createElement('canvas'), G = g, x = camX, y = camY; c.width = w; c.height = h; g = c.getContext('2d'); camX = camY = 0; opDraw(OPN.find(o => o.id === id), w, h); g = G; camX = x; camY = y; return c };
  const SHEETS = {
    city: { pano: PANO, c2: strip(CITY2, 200), c1: strip(CITY, 200), c3: strip(CITY3, 200), c4: strip(CITY4, 300), ...Object.fromEntries(['MOLOCH', 'VOLT', 'KARAOKE', 'Seattle City Hospital', 'King Street Station', 'Rainier Hotel', 'Sushi Zero', 'Yesler Gunsmith', 'The Hole'].map((n, i) => ['h' + i, front(n)])) },
    forest: { l1: WLA.L1, l2: WLA.L2, l3: WLA.L3, t0: WLA.T[0], t1: WLA.T[1], t3: WLA.T[3], t4: WLA.T[4], ...Object.fromEntries(GSP.b.map((c, i) => ['b' + i, c])), ...Object.fromEntries(GSP.s.map((c, i) => ['s' + i, c])) },
    mountain: { a: ALP.A, b: ALP.B, c: ALP.C, d: ALP.D },
    // places of the opening scene: rooms aboard the Empire airship and the sky around it; the opaque edges are cut away
    air: { sky: scenery('battle', 1400, 432), ...Object.fromEntries(['hold', 'cabin', 'top'].map(id => [id, opPlace(OPN.find(o => o.id === id)).c])) },
    harbor: { huts: cut(wc, 960 * T, GY * T - 210, 42 * T, 210), ship: Object.values(SHIPS[0].a).find(v => v.getContext) },
    casino: { casino: front('Emerald Bay Casino'), hotel: front('Grand Royal Hotel'), inn: front('Cascade Hotel'), food: front('Truffle & Gold') },
    things: Object.fromEntries(['crate', 'barrels', 'crates2', 'sandbag', 'kiosk', 'column', 'boiler', 'pipes', 'mailbox', 'trunks', 'barricade', 'booth', 'coalcart', 'planter', 'hay', 'gears'].map(k => [k, thing(k)])),
  };
  const res = {}; for (const s in SHEETS) { let x = 0, y = 0, row = 0, W = 0; const at = {}, W0 = s === 'things' ? 256 : 2200; for (const [k, c] of Object.entries(SHEETS[s]).sort((a, b) => b[1].height - a[1].height)) { if (x + c.width > W0) { x = 0; y += row + 1; row = 0 } at[k] = [x, y, c.width, c.height]; x += c.width + 1; W = Math.max(W, x); row = Math.max(row, c.height) }
    const C = document.createElement('canvas'); C.width = W; C.height = y + row; const q = C.getContext('2d'); for (const k in at) q.drawImage(SHEETS[s][k], at[k][0], at[k][1]); res[s] = { at, png: C.toDataURL() } }
  return res;
});
fs.mkdirSync(path.join(HERE, 'img'), { recursive: true }); const at = {};
out.cars = cars; for (const s in out) save(s, out[s], at);
fs.writeFileSync(path.join(HERE, 'img/sheets.json'), JSON.stringify(at)); console.log(Object.keys(at).map(s => `${s}: ${Object.keys(at[s]).length} pictures`).join(', '));
await browser.close(); server.close();
