#!/usr/bin/env node
// Moves code between the master demo (geneva/index.html) and the apps. Usage, from the repository root:
//   node apps/sync.mjs status          what each app has changed, and what the master changed meanwhile
//   node apps/sync.mjs pull [app]      take the master's current code into apps/<app>/game.js (edited pieces are kept)
//   node apps/sync.mjs push <app>      put the app's edited pieces into the master demo. Only when Michael says so.
//   node apps/sync.mjs borrow <app> <piece...>   copy more code of other apps into the app's borrowed file
// An app with an app.json is a mini game of its own: its files say themselves which pieces they hold. The other apps still have one
// game.js, filled by the list below.
import fs from 'node:fs';
import { createRequire } from 'node:module';
const acorn = createRequire(import.meta.url)('./vendor/acorn.js');
const ROOT = new URL('../', import.meta.url), MASTER = new URL('geneva/index.html', ROOT);
const { hash, pieces, named } = await import('data:text/javascript,' + encodeURIComponent(fs.readFileSync(new URL('lib/pieces.js', import.meta.url), 'utf8')));

// Which piece of the game belongs to which app. 'a..b' = everything from piece a to piece b in the game file. The first app that claims a piece gets it.
const DOMAINS = {
  characters: ['VNAME', 'SUR', 'CIV', 'mkCiv', 'KEEP', 'resetCiv', 'COPS', 'resetCop', 'CG', 'resetCG', 'HUS', 'drawCop', 'drawCiv', 'FACEG..torsoPart', 'TOPS..LOOK', 'buildLook', 'mkLook', 'LKCOP..copLook', 'BEAST', 'drawBeast', 'drawFolk', 'addOfficer', 'ARMT..armorDef', 'LEGG..armIcon'],
  animation: ['ATK..slashLights', 'POSE..drawRig', 'pxPart', 'rotPart', 'blitRot', 'seg', 'DRA..drawDoorShut', 'EJV..drawEj', 'mkWalk..drawWalker', 'bloodPool..drawSwimmer', 'headOf', 'driveArm'],
  guns: ['ZM', 'zoneOf', 'hitCop', 'npcDmg', 'RIB..sparks', 'bulWater..drawTracer', 'ARM..WEAP', 'HAND', 'attOf..drawWS', 'ATT', 'ATTO', 'reserveOf..finishReload', 'DEB', 'gunCanvas', 'dropDebris', 'aimErr', 'RAYF..drawSights', 'JKS..jamHud', 'SC..scopeHud', 'GUNART..laserLights', 'coverHit', 'losBlocked'],
  lighting: ['glow', 'glowE', 'bgNeon', 'LIT..frontCut', 'TOD..skyLights', 'districtLights', 'fireLights', 'partyLights', 'neonLights', 'neonL', 'NEON', 'aptLights', 'airLights', 'hovLights', 'airshipLights', 'carLights', 'vanLights', 'garLights', 'alleyLights', 'cdsLights', 'lotLights', 'polLights', 'zoneLights', 'crossLights', 'xCarGlow', 'hwLights', 'wildLights', 'jetpackLights', 'pickLights', 'forAmb', 'drawHolos'],
  planes: ['PLP0..exitPlane', 'LAKEX', 'planeDebris..hovStep', 'hurtPlane', 'paintHover', 'HRAMP..drawAirc', 'planeHUD', 'drawAirHUD', 'planeStats', 'PLL..drawAirShop', 'CAW..airWarn', 'CONT..drawTrails', 'AESLOT', 'parkSpots', 'apPlane..airWalk'],
  movement: ['update', 'moveX..onPlatform', 'fallLand', 'hurtPlayer', 'crouchTick', 'myCover..coverList', 'crouchBlock', 'swimStep', 'depthTick', 'dzMax', 'hrGnd..kerbHop', 'solidPl', 'boxUnder', 'onBox', 'drawJetpack..jetDir', 'gspr', 'GC', 'pl', 'MAXHP', 'stairY'],
  continuity: ['SEC', 'XC', 'CDS', 'HEX', 'ALE', 'nearAlley', 'alSwitch..alleyUse', 'useDoor', 'palGo', 'doorGo', 'linkTick', 'dnStart..sideLink', 'hwEnter..hwRampMe', 'DVL', 'dvGo', 'STAIRS', 'START', 'AT', 'atTick', 'lpEnter', 'BUSX'],
  landscape: ['HILL', 'brick..ugBg', 'tileArt..tree', 'WLC..facade', 'airFront..airWorld', 'ICONS..villa', 'chalet..fountain', 'buildStreets..alley', 'LAKEW..BGO', 'layer..pine', 'FOR1..haze', 'horizonWater', 'mkCaustic..drawWaterFX', 'shipArt..drawShips', 'CLOUDS', 'skyDark..seaVeil', 'drawWorld', 'drawStairs', 'drawRoad', 'WKC..drawWalk', 'cdsArt..drawIsl', 'lotArt', 'drawLot', 'lotStreet', 'ALP..alps', 'rockTile..drawMts', 'hwGround..hwFront', 'GHT..crkAt', 'FALLS..wildM', 'wChunk', 'LFP..mkCamp', 'wildGround..wildFront', 'drawCrossRoad', 'KTALL..drawObsD', 'drawObs', 'drawDnAlleys', 'drawDnFX', 'ORDER'],
};
const read = () => { const html = fs.readFileSync(MASTER, 'utf8'), i = html.lastIndexOf('<script>') + 8, j = html.indexOf('</script>', i), js = html.slice(i, j);
  return { html, i, j, js, list: named(acorn.parse(js, { ecmaVersion: 'latest' }).body[0].body).map(([name, n]) => ({ name, start: n.start, end: n.end, text: js.slice(n.start, n.end) })) } };
function assign(list) { const owner = new Map(), names = list.map(p => p.name), at = (n, app) => { const i = names.indexOf(n); if (i < 0) console.warn(`${app}: the game has no piece called ${n}`); return i };
  for (const app in DOMAINS) for (const q of DOMAINS[app]) { const [a, b = a] = q.split('..'), i = at(a, app), j = at(b, app); if (i < 0 || j < i) { if (i >= 0) console.warn(`${app}: ${q} runs backwards`); continue } for (let k = i; k <= j; k++) if (names[k] && !names[k].includes('+') && !TAKEN.has(names[k]) && !owner.has(names[k])) owner.set(names[k], app) }
  return owner }
// the files of a mini game that hold pieces of the demo. base/kit.js and the "borrowed" files hold copies of code owned elsewhere: pull refreshes them, push never takes them.
const KIT = new URL('apps/base/kit.js', ROOT), borrowed = app => (JSON.parse(fs.readFileSync(new URL(`apps/${app}/app.json`, ROOT), 'utf8')).borrowed || []).map(f => new URL(`apps/${app}/${f}`, ROOT));
const mini = app => { try { const a = JSON.parse(fs.readFileSync(new URL(`apps/${app}/app.json`, ROOT), 'utf8')); return [...a.files, ...(a.extra || [])].filter(f => !f.startsWith('../') && !(a.borrowed || []).includes(f)).map(f => new URL(`apps/${app}/${f}`, ROOT)) } catch (e) { if (e.code === 'ENOENT' || e.code === 'ENOTDIR') return null; throw e } };
const MINI = fs.readdirSync(new URL('apps/', ROOT)).filter(mini), TAKEN = new Set(MINI.flatMap(a => mini(a).flatMap(f => pieces(fs.readFileSync(f, 'utf8')).map(p => p.name))));
const stale = p => p.base !== 'new' && (!cur.has(p.name) || hash(cur.get(p.name).text) !== p.base);
// rewrites every piece of a file: f(piece) gives { base, text }
const rewrite = (url, f) => { const src = fs.readFileSync(url, 'utf8'), i = src.search(/^\/\/@ /m); if (i < 0) return; const out = src.slice(0, i) + pieces(src).map(p => { const q = f(p); return `//@ ${p.name} ${q.base}\n${q.text}\n` }).join(''); if (out !== src) fs.writeFileSync(url, out) };
const file = app => new URL(`apps/${app}/game.js`, ROOT), load = app => { const m = mini(app); if (m) return m.flatMap(f => pieces(fs.readFileSync(f, 'utf8'))); try { return pieces(fs.readFileSync(file(app), 'utf8')) } catch (e) { return [] } };
const [cmd, only, ...more] = process.argv.slice(2), M = read(), cur = new Map(M.list.map(p => [p.name, p]));
if (only && !DOMAINS[only] && !MINI.includes(only)) { console.error('No app called ' + only); process.exit(1) }
if (cmd === 'pull') {
  for (const f of [KIT, ...MINI.filter(a => !only || a === only).flatMap(borrowed)]) rewrite(f, p => { const m = cur.get(p.name); if (!m) { console.warn(`${f.pathname.split('/apps/')[1]}: the game no longer has ${p.name}`); return p } return { base: hash(m.text), text: m.text } });
  for (const app of MINI) if (!only || app === only) { let n = 0; for (const f of mini(app)) rewrite(f, p => { if (p.changed) { if (stale(p)) console.warn(`${app}: ${p.name} is edited here and also changed in the demo, merge it by hand`); return p } if (!cur.has(p.name)) { console.warn(`${app}: the game no longer has ${p.name}`); return p } const text = cur.get(p.name).text; if (text !== p.text) n++; return { base: hash(text), text } }); console.log(`${app}: ${n} pieces refreshed`) }
  if (MINI.includes(only)) process.exit(0);
  const owner = assign(M.list);
  for (const app in DOMAINS) { if (only && app !== only) continue; const edited = new Map(load(app).filter(p => p.changed).map(p => [p.name, p])); let out = '', n = 0;
    for (const p of M.list) if (owner.get(p.name) === app) { const e = edited.get(p.name); out += `//@ ${p.name} ${e ? e.base : hash(p.text)}\n${e ? e.text : p.text}\n`; edited.delete(p.name); n++ }
    for (const e of edited.values()) { out += `//@ ${e.name} ${e.base}\n${e.text}\n`; console.warn(`${app}: ${e.name} is edited here but no longer in the game`) }
    fs.mkdirSync(new URL(`apps/${app}/`, ROOT), { recursive: true });
    fs.writeFileSync(file(app), `// The ${app} code of the game, taken out of geneva/index.html by apps/sync.mjs. Edit the pieces here; keep the "//@" lines as they are.\n` + out); console.log(`${app}: ${n} pieces, ${Math.round(out.length / 1024)} KB`) } }
else if (cmd === 'push' && only) {
  const all = load(only), ch = all.filter(p => p.changed), bad = ch.filter(stale);
  if (bad.length) { console.error('The master changed these pieces too, merge them by hand first: ' + bad.map(p => p.name).join(', ')); process.exit(1) }
  const clash = ch.filter(p => p.base === 'new' && cur.has(p.name)); if (clash.length) { console.error('The demo already has something called ' + clash.map(p => p.name).join(', ')); process.exit(1) }
  // a new piece goes in right behind the piece above it in the app's file
  const edits = [], after = new Map();
  for (const [i, p] of all.entries()) { if (!p.changed) continue; if (p.base !== 'new') { const n = cur.get(p.name); edits.push({ start: n.start, end: n.end, text: p.text }); continue }
    let k = i - 1; while (k >= 0 && all[k].base === 'new') k--; let at = (all[k] || all.find(q => q.base !== 'new')).name.split('+')[0], n = cur.get(at); for (let j = 1; cur.has(`${at}+${j}`); j++) n = cur.get(`${at}+${j}`);
    after.set(n.end, (after.get(n.end) || '') + '\n' + p.text) }
  for (const [at, text] of after) { const e = edits.find(e => e.end === at); if (e) e.text += text; else edits.push({ start: at, end: at, text }) }
  let js = M.js; for (const e of edits.sort((a, b) => b.start - a.start)) js = js.slice(0, e.start) + e.text + js.slice(e.end);
  acorn.parse(js, { ecmaVersion: 'latest' }); fs.writeFileSync(MASTER, M.html.slice(0, M.i) + js + M.html.slice(M.j));
  for (const f of mini(only) || [file(only)]) rewrite(f, p => ({ base: p.changed ? hash(p.text) : p.base, text: p.text }));
  console.log(ch.length ? `${only}: ${ch.length} pieces are now in the master demo: ${ch.map(p => p.name).join(', ')}` : `${only}: nothing changed`) }
else if (cmd === 'borrow' && MINI.includes(only) && more.length) {
  const [f] = borrowed(only); if (!f) { console.error(`${only} has no borrowed file in its app.json`); process.exit(1) }
  const src = fs.readFileSync(f, 'utf8'), have = new Set([...pieces(src), ...load(only)].map(p => p.name)), order = M.list.map(p => p.name);
  for (const n of more) if (!cur.has(n)) { console.error('The game has no piece called ' + n); process.exit(1) }
  const all = [...pieces(src).map(p => p.name), ...more.filter(n => !have.has(n))].sort((a, b) => order.indexOf(a) - order.indexOf(b));
  fs.writeFileSync(f, src.slice(0, src.search(/^\/\/@ /m)) + all.map(n => `//@ ${n} ${hash(cur.get(n).text)}\n${cur.get(n).text}\n`).join('')); console.log(`${only}: borrowed ${more.filter(n => !have.has(n)).join(', ') || 'nothing new'}`) }
else if (cmd === 'status') for (const app of [...MINI, ...Object.keys(DOMAINS)]) { const L = load(app), ch = L.filter(p => p.changed), old = L.filter(stale); console.log(`${app}: ${ch.length ? 'changed ' + ch.map(p => p.name).join(', ') : 'no changes'}${old.length ? ` | the master is newer in ${old.length} pieces, run pull` : ''}`) }
else console.log('node apps/sync.mjs status | pull [app] | push <app> | borrow <app> <piece...>');
