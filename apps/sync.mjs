#!/usr/bin/env node
// Moves code between the master demo (geneva/index.html) and the apps. Usage, from the repository root:
//   node apps/sync.mjs status          what each app has changed, and what the master changed meanwhile
//   node apps/sync.mjs pull [app]      take the master's current code into apps/<app>/game.js (edited pieces are kept)
//   node apps/sync.mjs push <app>      put the app's edited pieces into the master demo. Only when Michael says so.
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
  cars: ['CARM..CSP', 'mkCar', 'CAR', 'CSTY', 'nearCar..drawCarHUD', 'DRY', 'simCar', 'applyCar', 'saveCars', 'carStats', 'carRange', 'tankDown', 'bigCar', 'outCar..fixPrice', 'wrC..carHurt', 'C3..drawCar3', 'swingCar', 'unswing', 'playerCrash', 'carHL', 'WHLk', 'CSET', 'slotX..parkCar', 'FILL..pumpPrompt', 'TOWS..drawTow'],
  movement: ['update', 'moveX..onPlatform', 'fallLand', 'hurtPlayer', 'crouchTick', 'myCover..coverList', 'crouchBlock', 'swimStep', 'depthTick', 'dzMax', 'hrGnd..kerbHop', 'solidPl', 'boxUnder', 'onBox', 'drawJetpack..jetDir', 'gspr', 'GC', 'pl', 'MAXHP', 'stairY'],
  continuity: ['SEC', 'XC', 'CDS', 'HEX', 'ALE', 'nearAlley', 'alSwitch..alleyUse', 'useDoor', 'palGo', 'doorGo', 'linkTick', 'dnStart..sideLink', 'hwEnter..hwRampMe', 'DVL', 'dvGo', 'STAIRS', 'START', 'AT', 'atTick', 'lpEnter', 'BUSX'],
  ui: ['paused..drawPause', 'drawMenus', 'txt', 'panel', 'heart', 'drawLoad', 'drawHUD', 'placeName', 'MINI', 'drawClock', 'chestHit', 'itemDraw', 'slotDraw', 'CSX', 'clickSlot', 'drawIcon', 'PNTR..drawPointer', 'UIB..drawAptUI', 'dial..dialsAt', 'SHP', 'shopHit', 'shopClick', 'drawShop', 'DKR..deskPad', 'openDesk', 'deskPick', 'openGP', 'gpBtn', 'gpRows..statBar', 'gpDraw..gpPad', 'drawHospShop', 'drawInsShop', 'drawGasShop', 'drawProShop', 'drawTowShop', 'armCard..drawArmWard', 'drawFill', 'drawHeatHUD', 'hwHud', 'drawFight', 'pfw', 'ptxt', 'PF', 'DEPT', 'DESC'],
  landscape: ['HILL', 'brick..ugBg', 'tileArt..tree', 'WLC..facade', 'airFront..airWorld', 'ICONS..villa', 'chalet..fountain', 'buildStreets..alley', 'LAKEW..BGO', 'layer..pine', 'FOR1..haze', 'horizonWater', 'mkCaustic..drawWaterFX', 'shipArt..drawShips', 'CLOUDS', 'skyDark..seaVeil', 'drawWorld', 'drawStairs', 'drawRoad', 'WKC..drawWalk', 'cdsArt..drawIsl', 'lotArt', 'drawLot', 'lotStreet', 'ALP..alps', 'rockTile..drawMts', 'hwGround..hwFront', 'GHT..crkAt', 'FALLS..wildM', 'wChunk', 'LFP..mkCamp', 'wildGround..wildFront', 'drawCrossRoad', 'KTALL..drawObsD', 'drawObs', 'drawDnAlleys', 'drawDnFX', 'ORDER'],
};
const read = () => { const html = fs.readFileSync(MASTER, 'utf8'), i = html.lastIndexOf('<script>') + 8, j = html.indexOf('</script>', i), js = html.slice(i, j);
  return { html, i, j, js, list: named(acorn.parse(js, { ecmaVersion: 'latest' }).body[0].body).map(([name, n]) => ({ name, start: n.start, end: n.end, text: js.slice(n.start, n.end) })) } };
function assign(list) { const owner = new Map(), names = list.map(p => p.name), at = (n, app) => { const i = names.indexOf(n); if (i < 0) console.warn(`${app}: the game has no piece called ${n}`); return i };
  for (const app in DOMAINS) for (const q of DOMAINS[app]) { const [a, b = a] = q.split('..'), i = at(a, app), j = at(b, app); if (i < 0 || j < i) { if (i >= 0) console.warn(`${app}: ${q} runs backwards`); continue } for (let k = i; k <= j; k++) if (names[k] && !owner.has(names[k])) owner.set(names[k], app) }
  return owner }
const file = app => new URL(`apps/${app}/game.js`, ROOT), load = app => { try { return pieces(fs.readFileSync(file(app), 'utf8')) } catch (e) { return [] } };
const [cmd, only] = process.argv.slice(2), M = read(), cur = new Map(M.list.map(p => [p.name, p]));
if (only && !DOMAINS[only]) { console.error('No app called ' + only); process.exit(1) }
if (cmd === 'pull') { const owner = assign(M.list);
  for (const app in DOMAINS) { if (only && app !== only) continue; const edited = new Map(load(app).filter(p => p.changed).map(p => [p.name, p])); let out = '', n = 0;
    for (const p of M.list) if (owner.get(p.name) === app) { const e = edited.get(p.name); out += `//@ ${p.name} ${e ? e.base : hash(p.text)}\n${e ? e.text : p.text}\n`; edited.delete(p.name); n++ }
    for (const e of edited.values()) { out += `//@ ${e.name} ${e.base}\n${e.text}\n`; console.warn(`${app}: ${e.name} is edited here but no longer in the game`) }
    fs.mkdirSync(new URL(`apps/${app}/`, ROOT), { recursive: true });
    fs.writeFileSync(file(app), `// The ${app} code of the game, taken out of geneva/index.html by apps/sync.mjs. Edit the pieces here; keep the "//@" lines as they are.\n` + out); console.log(`${app}: ${n} pieces, ${Math.round(out.length / 1024)} KB`) } }
else if (cmd === 'push' && only) { const ch = load(only).filter(p => p.changed), bad = ch.filter(p => !cur.has(p.name) || hash(cur.get(p.name).text) !== p.base);
  if (bad.length) { console.error('The master changed these pieces too, merge them by hand first: ' + bad.map(p => p.name).join(', ')); process.exit(1) }
  let js = M.js; for (const p of ch.map(p => ({ ...p, n: cur.get(p.name) })).sort((a, b) => b.n.start - a.n.start)) js = js.slice(0, p.n.start) + p.text + js.slice(p.n.end);
  acorn.parse(js, { ecmaVersion: 'latest' }); fs.writeFileSync(MASTER, M.html.slice(0, M.i) + js + M.html.slice(M.j));
  const names = new Set(ch.map(p => p.name)); fs.writeFileSync(file(only), fs.readFileSync(file(only), 'utf8').replace(/^\/\/@ (\S+) (\S+)$/gm, (l, n) => names.has(n) ? `//@ ${n} ${hash(ch.find(p => p.name === n).text)}` : l));
  console.log(ch.length ? `${only}: ${ch.length} pieces are now in the master demo: ${[...names].join(', ')}` : `${only}: nothing changed`) }
else if (cmd === 'status') for (const app in DOMAINS) { const L = load(app), ch = L.filter(p => p.changed), old = L.filter(p => !cur.has(p.name) || hash(cur.get(p.name).text) !== p.base); console.log(`${app}: ${ch.length ? 'changed ' + ch.map(p => p.name).join(', ') : 'no changes'}${old.length ? ` | the master is newer in ${old.length} pieces, run pull` : ''}`) }
else console.log('node apps/sync.mjs status | pull [app] | push <app>');
