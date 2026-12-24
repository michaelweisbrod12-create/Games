// The list of all numbers the Balance app shows, in subsections. This is the file to edit for a new number.
//
// How to write where a number is (a "spot"): see apps/lib/numbers.js. A number that stands in several places gets a list of spots.
// Tables are built from the code itself, so a new gun, car, plane or shop item appears by itself.

// the files the numbers are in
export const FILES = [
  'guns/weapons.js', 'guns/hits.js', 'guns/shoot.js', 'guns/jam.js', 'animation/hits.js', 'animation/melee.js', 'armor/armor.js',
  'movement/places.js', 'movement/player.js', 'movement/foot.js', 'movement/swim.js', 'movement/solid.js', 'characters/places.js',
  'cars/settings.js', 'planes/settings.js', 'planes/enemies.js', 'planes/gunship.js', 'ui/store.js', 'landscape/shops.js', 'landscape/airport.js', 'lighting/sky.js',
  'balance/police.js', 'balance/guards.js', 'balance/hunting.js', 'balance/life.js', 'balance/money.js', 'balance/spawns.js',
  'consumables/items.js', 'consumables/use.js', 'consumables/cook.js', 'ui/gas.js',
];

// v(spots, options): scale = the box shows the number times this (100 for percent), unit = behind the box, min = the smallest allowed
const v = (spots, o = {}) => { spots = [].concat(spots); return { id: spots[0], spots, scale: 1, min: 0, ...o } };
// key: the name the pictures in pictures.js use for a number
const key = (key, o) => ({ ...o, key });
const PC = { scale: 100, unit: '%' }, S = { unit: 's', min: .01 }, S1 = { unit: 's', min: 1 }, M = { unit: 'm', scale: 2 }, PC100 = { scale: 100, max: 100 }; // M: the game counts in tiles of 2 metres
const one = (name, spots, o) => ({ name, cells: [v(spots, o)] });
const list = (name, note, ...rows) => ({ name, note, cols: [''], rows });
const table = (name, note, cols, rows) => ({ name, note, cols, rows: rows.map(([n, ...cells]) => ({ name: n, cells })) });
// a time that is partly random: the least, and up to how much more
const span = (name, key, least, more, o = {}) => [name, v(least, { unit: 's', min: .1, ...o, key }), v(more, { unit: 's', ...o, key: key + 'More' })];
const up = s => s[0].toUpperCase() + s.slice(1);

export function catalog(tree) {
  const W = tree.WEAP, D = tree.DEPT, keys = Object.keys, has = (k, ...p) => { let o = tree[k]; for (const q of p) o = o?.[q]; return typeof o === 'number' };
  const guns = keys(W).filter(k => W[k].mag), food = keys(W).filter(k => W[k].heal > 0), P = tree.PTYPES, C = tree.CARM;
  // what the shop says about an item names some numbers too: they change along
  const said = (id, find) => { const s = tree.DESC?.[id], m = typeof s === 'string' && s.match(find); if (!m) return []; const at = ['apple', 'tonic', 'bread', 'gruyere', 'choc', 'hotchoc', 'fondue', 'bandage', 'sand', 'chips', 'nrg', 'cafe', 'pistol', 'rifle'].includes(id) ? 'DESC' : 'aptLights+2'; return [`${at}: ${s.slice(0, m.index + m[1].length)}§${s.slice(m.index + m[0].length)}`] };
  const slot = k => k === 'apple' || k === 'tonic' ? null : v(`WEAP.${k}.stack`, { min: 1, whole: 1 });
  const item = q => typeof q[0] !== 'string' ? '' : q[0].startsWith('P:') ? P[q[0].slice(2)]?.n : W[q[0]]?.name || q[0];
  const aero = k => keys(D.aero.items).filter(i => D.aero.items[i][0] === 'P:' + k).map(i => `DEPT.aero.items.${i}.2`);
  const cop = 'climb:false,vx:0,vy:0,hp:§,', L5 = [1, 2, 3, 4, 5];
  const upg = (T, name, note) => table(name, note, ['Level 1', 'Level 2', 'Level 3', 'Price 1', 'Price 2', 'Price 3'], keys(tree[T]).map(k => [tree[T][k].n, ...[1, 2, 3].map(i => v(`${T}.${k}.m.${i}`)), ...[0, 1, 2].map(i => v(`${T}.${k}.pr.${i}`, { unit: 'gold' }))]));

  return [
    { id: 'guns', name: 'Guns', groups: [
      table('Gun damage', 'Damage of one bullet or pellet, before the damage multipliers.', ['Damage', 'Pellets', 'Rounds', 'Seconds per shot', 'Reload'],
        guns.map(k => [W[k].name, v(`WEAP.${k}.dmg`), v(`WEAP.${k}.pellets`, { min: 1, whole: 1 }), v([`WEAP.${k}.mag`, ...said(k, /(Reliable |Long gun, )\d+/)], { min: 1, whole: 1 }), v(`WEAP.${k}.cd`, S), v(`WEAP.${k}.reload`, S)])),
      table('Gun aim', 'Errors are in radians: 0.1 is about 6 degrees. Lower is more exact.', ['Always', 'While moving', 'Added per shot', 'Most it adds up to', 'Recoil', 'Bullet speed', 'Bullet flies for'],
        guns.map(k => [W[k].name, v(`WEAP.${k}.base`), v(`WEAP.${k}.acc`), v(`WEAP.${k}.bloom`), v(`WEAP.${k}.maxB`), v(`WEAP.${k}.kickI`), v(`WEAP.${k}.speed`, { min: 50 }), v(`WEAP.${k}.life`, S)])),
      list('Attachments and stance', 'Error multipliers: 1 changes nothing, 0.6 makes the error 40% smaller.',
        one('Error with a compensator', "attMods: 'comp'?§:1"), one('Error with a laser', "attMods: ==='off'?1:§"), one('Rounds with a drum magazine', 'magCap: .mag?§:1', { unit: 'x', min: .1 }),
        one('Error while crouching', 'aimErr: pl.duck?§:1'), one('Smaller error when aiming with right click', 'aimErr: (1-§*(pl.ads', PC),
        one('View with the Optic Scope', ['ATT.scope.zoom', 'ATT: view x§\',price:#,zoom:#},tele'], { unit: 'x', min: 1 }), one('View with the Telescopic Sight', ['ATT.tele.zoom', "ATT: Sight',desc:'view x§"], { unit: 'x', min: 1 }), one('Speed of all bullets', 'BSP', { unit: 'x', min: .1 })),
      list('Gun jams', 'Chance of a jam with every shot.', one('Rifle with a scope', 'jamOdds: (CIN.on?#:§)', PC), one('Rifle with a scope while an animal charges', 'jamOdds: (CIN.on?§:', PC), one('Guns that throw out shells', 'jamOdds: W.shell?§:', PC), one('Other guns', 'jamOdds: W.shell?#:§;', PC), one('Time to press each key', ['jamTick: ,l:§,', 'jamTick: ,m:§,'], S)),
    ] },
    { id: 'multipliers', name: 'Damage multipliers', groups: [
      list('Where a bullet hits', 'The same for people you shoot and for you.', one('Head', 'ZM.head', { unit: 'x' }), one('Body', 'ZM.body', { unit: 'x' }), one('Legs', 'ZM.legs', { unit: 'x' })),
      list('Critical hits', 'A critical hit also knocks the person down.', one('Chance when you shoot', 'hitCop: crr=§)', PC), one('Damage when you shoot', 'hitCop: (cr?§:1)', { unit: 'x' }), one('Chance when you are hit', 'hurtPlayer: Math.random()<§,pd', PC), one('Damage when you are hit', 'hurtPlayer: (cr?§:1)', { unit: 'x' })),
      list('Animals', 'When you shoot an animal.', one('Head', 'hitGame: head?ch?#:§:ch', { unit: 'x' }), one('Head while it charges at you', 'hitGame: head?ch?§:#:ch', { unit: 'x' }), one('Body while it charges at you', 'hitGame: :ch?§:1))', { unit: 'x' }), one('Worth after a kill with one shot', 'hitGame: a.hits===1?§:1;', { unit: 'x' })),
      list('Cars', '', one('Damage of a bullet to a car', 'shootCar: ||10)*§;', { unit: 'x' })),
      list('Knife', 'By where you strike.', one('High', "stab: *(k==='khi'?§:", { unit: 'x' }), one('Low', "stab: *(k==='khi'?#:k==='klo'?§:", { unit: 'x' }), one('Stab at someone on the ground', "stab: *(k==='khi'?#:k==='klo'?#:k==='kst'?§:", { unit: 'x' })),
    ] },
    { id: 'melee', name: 'Fists and knife', groups: [
      table('Your punches and kicks', '', ['Damage', 'Knocks down', 'Push'], [
        ['Jab or cross to the head', v('landPl: :hd?[§+'), v('landPl: :hd?[#+(pl.cmb>1?1:0),§+', PC), v('landPl: :0),§]:')], ['Punch to the body', v('landPl: :0),#]:[§,'), v('landPl: :0),#]:[#,§,', PC), v('landPl: :0),#]:[#,#,§]')],
        ['Uppercut', v("landPl: 'upper'?[§,"), v("landPl: 'upper'?[#,§+", PC), v("landPl: 'upper'?[#,#+ct,§]")], ['Kick', v("landPl: 'kick'?[§,"), v("landPl: 'kick'?[#,§+", PC), v("landPl: 'kick'?[#,#+ct*#,§]")], ['Stomp', v("landPl: 'stomp'?[§,"), v("landPl: 'stomp'?[#,§,", PC), v("landPl: 'stomp'?[#,#,§]")]]),
      table('Speed and reach', 'For you and everyone else.', ['Seconds', 'Reach'], keys(tree.ATK).map(k => [{ jab: 'Jab', cross: 'Cross', body: 'Punch to the body', upper: 'Uppercut', kick: 'Kick', stomp: 'Stomp', khi: 'Knife, high', kmid: 'Knife, middle', klo: 'Knife, low', kst: 'Knife, someone on the ground' }[k] || k, v(`ATK.${k}.d`, S), v(`ATK.${k}.r`)])),
      list('Knife', '', one('Least damage', 'stab: Math.round((§+'), one('Up to this much more, at random', 'stab: Math.random()*§)*(k'), one('Seconds between strikes', 'WEAP.knife.cd', S)),
      list('When others hit you', '', one('Punch of a police officer', "landNpc: 'body',c.civ?#:§)"), one('Punch of a passer-by', "landNpc: 'body',c.civ?§:")),
    ] },
    { id: 'armor', name: 'Armor', groups: [
      list('Armor points of each set', 'How much of the damage a full set takes away.', ...keys(tree.ARMD).map(k => one(tree.ARMN[k], `ARMD.${k}`, { ...PC, max: 95 }))),
      list('Share of each piece', 'The four together should make 100%.', ...keys(tree.ARMW).map(k => one(tree.ARMP[k], `ARMW.${k}`, PC))),
      list('Extras', '', one('Bonus for a full matching set', 'armorDef: )d+=§;', PC), one('Good boots make a fall softer by up to', 'fallLand: (1-§*(ARMD', PC)),
      list('Prices of sets', 'The price of a chestplate is this times 1.6, and so on.', ...keys(tree.ARMG).map(k => one(tree.ARMN[k], `ARMG.${k}`, { unit: 'gold' }))),
      list('Price of each piece', '', ...keys(tree.ARMF).map(k => one(tree.ARMP[k], `ARMF.${k}`, { unit: 'x' }))),
    ] },
    { id: 'you', name: 'You', groups: [
      list('Health', '', one('Full health', ['MAXHP', 'pl.hp'], { min: 1 }), one('Comes back each second', 'REGEN')),
      list('On foot', '8 is one metre, so 80 is 10 metres a second.', one('Walking speed', 'update:foot: run&&!lp?#:§)'), one('Running speed', 'update:foot: run&&!lp?§:'), one('Crouching speed', 'update:foot: (pl.duck?§:'), one('Jump', 'update:foot: -160:-§;'), one('Swimming speed', 'swimStep: ,V=§,')),
      list('Jetpack', '', one('Fuel', 'FUEL', S), one('Fuel that comes back each second', 'update:foot: ??FUEL)+dt*§)', { unit: 's' }), one('Top speed', ['update:foot: if(spd>§)', 'update:foot: *=§/spd'], { min: 1 })),
      list('Falls and injuries', '', one('Fall that kills', 'fallLand: if(st>=§)', { unit: 'stories', min: 1.1 }), one('Limping after a fall', 'fallLand: pl.limp=§;', { unit: 's' }), one('Slowed by a hit in the leg', 'hurtPlayer: pl.slow=§*', { unit: 's' }), one('Knocked down by a critical hit', 'hurtPlayer: pl.ko=§;pl.thud', { unit: 's' })),
      list('Hit by a car', '', one('Least damage', 'hitPed: *#),§,#),lim'), one('Most damage', 'hitPed: *#),#,§),lim')),
    ] },
    { id: 'people', name: 'Police and people', groups: [
      list('Health', '', one('Police officer', ['resetCop: c.sn?#:§,', 'COPS: ang:.35,kick:0,ground:true,' + cop, 'COPS+1: ang:.35,kick:0,ground:true,' + cop, 'mkCiv+2: ang:.35,kick:0,ground:true,' + cop, 'addOfficer: ,hp:sw?#:§,', 'addOfficer: mh:sw?#:§,', 'footCop: ,hp:sw?#:§,', 'footCop: mh:sw?#:§,'], { min: 1 }),
        one('Police, special unit', ['addOfficer: ,hp:sw?§:', 'addOfficer: mh:sw?§:', 'footCop: ,hp:sw?§:', 'footCop: mh:sw?§:'], { min: 1 }), one('Palace sniper', ['resetCop: c.sn?§:', 'COPS: ang:0,kick:0,ground:true,' + cop, 'COPS+1: Math.PI,kick:0,ground:true,' + cop], { min: 1 }),
        one('Village watch', ['castleW+1: vy:0,hp:§,', 'resetCG: c.mh||§,'], { min: 1 }), one('Hunter', 'HUS+1: mh:§,hp:210,'.replace('210', '#'), { min: 1 }), one('Passer-by', ['resetCiv: ,hp:§,', 'mkCiv: vy:0,hp:§,', 'mkCiv+2: ang:0,kick:0,ground:true,' + cop, 'KEEP+1: vy:0,hp:§,', 'AECL: vy:0,hp:§,'], { min: 1 })),
      list('Damage of their bullets', 'Before armor and the damage multipliers.', one('Police officer', ['updCops: zoneOf(pl,b.x,b.y),b.dmg||§)', 'updCops: hurtPlane(b.dmg||§)']), one('Palace sniper', 'snUpdate: ,dmg:§,'), one('Village watch', "updCastle: ,dmg:c.sn?#:§}"), one('Village watch with a rifle', "updCastle: ,dmg:c.sn?§:"), one('Hunter', 'updHunters: ,dmg:§,')),
      list('Seconds between their shots', '', one('Police officer', 'updCops: c.cd=c.sw?#:§;', S), one('Police, special unit', 'updCops: c.cd=c.sw?§:', S), one('Palace sniper', ['snUpdate: c.cd=§;c.aim', 'snUpdate: c.cd=§}}else'], S), one('Village watch, at least', 'updCastle: c.cd=c.sn?#+Math.random()*#:§+', S), one('Hunter, at least', 'updHunters: c.cd=§+Math', S)),
      list('Getting away', '', one('Out of sight until the heat drops', 'noCops: heatHold=()=>§+', { unit: 's' }), one('Extra for each heat level', 'noCops: heatHold=()=>#+§*', { unit: 's' }), one('When arrested, your gold is divided by', 'arrested: gold/§)', { min: 1 })),
    ] },
    // the groups with "pic" have a picture above their boxes, drawn by pictures.js
    { id: 'spawns', name: 'Spawns and waves', groups: [
      { ...table('Police waves', 'The clock starts with your crime. It stands still while you are in a plane or in a place without police.', ['At least', 'Plus up to'], [
        span('First wave after the crime', 'first', 'crime: DSP=§+', 'crime: DSP=#+Math.random()*§;', { min: 1 }), span('From one wave to the next', 'gap', 'polTick: DSP=§+', 'polTick: DSP=#+Math.random()*§-', { min: 1 })]), pic: 'police' },
      table('Police wanted at each heat', 'A wave only fills up to this many.', ['Heat 1', 'Heat 2', 'Heat 3', 'Heat 4', 'Heat 5'], [['Officers', ...L5.map(i => v(`NEED.${i}`, { whole: 1 }))], ['Police cars', ...L5.map(i => v(`CARMAX.${i}`, { whole: 1 }))]]),
      list('Size of a wave', '', one('Each heat level makes the wait shorter by', 'polTick: -heatLv()*§}', key('sooner', { unit: 's' })), one('Officers in one police car', ['newPol: ,crew:§,', 'sendWave: Math.ceil(miss/§)'], key('crew', { min: 1, whole: 1 })), one('Police cars in one wave, one more at heat 5', 'sendWave: §+(l>4)', key('cars', { whole: 1 })), one('Officers on foot in one wave, one more from heat 4', 'sendWave: §+(l>3)', key('foot', { whole: 1 })),
        one('Most officers at once', 'sendWave: need=Math.min(§,', key('most', { whole: 1 })), one('Wanted again within', 'crime: t-HCLR<§?', { unit: 's' }), one('Each time brings one more officer, up to', 'crime: Math.min(§,HREP+1)', { whole: 1 })),
      list('Heat', 'Each level is 20 points.', one('Points each second while they see you, from heat 2', 'heatSeen: PH+dt*§)', key('rise')), one('Points lost each second far from the search zone', 'heatSeen: inZone()?#:§)'), one('Points lost each second in the search zone', 'heatSeen: inZone()?§:#)'), one('Points lost each second inside a building', 'heatSeen: (inside?§:')),
      list('Roadblocks and followers', '', one('First roadblock after driving fast for', 'blockTick: Math.max(RBT,§)', key('block', { unit: 's' })), one('Next roadblock after', 'blockTick: RBT=§;msg', key('blockGap', { unit: 's', min: 1 })), one('Roadblocks from heat', 'blockTick: heatLv()<§', key('blockHeat', { min: 1, max: 5, whole: 1 })), one('Officers in each roadblock car', 'blockTick: ,crew:§,', { whole: 1 }), one('Police follow you through an alley after', 'polTick: {t:§,x', { unit: 's' }), one('Most officers who follow', 'polTick: n:Math.min(§,heatLv())', { whole: 1 })),
      { ...list('Flying too low over the city', 'Below the clouds you get a warning, then everything comes at once.', one('Warning lasts', ['updAir: CAW>§,wantP', 'cityAir: if(CAW>§)', 'airWarn: Math.ceil(§-CAW)'], key('warn', { unit: 's', min: 1.4 })), one('From one police plane to the next', 'updAir: airCD=swm?§:#;if', key('swarm', { unit: 's' })), one('More planes than the air heat asks for', 'updAir: (swm?§:0)', key('extra', { whole: 1 })), one('From the airship to the next aircraft', 'updAir: airCD=swm?§:#;msg', { unit: 's' }), one('From one missile to the next, at least', 'cityAir: MSLC=§+', key('missile', { unit: 's', min: .1 })), one('Plus up to', 'cityAir: MSLC=#+Math.random()*§;', key('missileMore', { unit: 's' })), one('Most missiles in the air', 'cityAir: MSL.length<§)', { whole: 1 })), pic: 'low' },
      { ...list('Police in the air', 'Air heat goes from 0 to 100. It rises while police aircraft are near your plane, and when you hit them.', one('First police plane from air heat', 'updAir: wantP=(heat>=§)', key('air1', { max: 100 })), one('Second police plane from', 'updAir: (heat>=#)+(heat>=§)+(heat>=#)', key('air2', { max: 100 })), one('Third police plane from', 'updAir: (heat>=#)+(heat>=#)+(heat>=§)', key('air3', { max: 100 })), one('Airship from', 'updAir: heat>=§?1:0', key('zep', { max: 100 })), one('From one police plane to the next', 'updAir: airCD=swm?#:§;if', key('airGap', { unit: 's' })), one('From the airship to the next aircraft', 'updAir: airCD=swm?#:§;msg', { unit: 's' }), one('All leave below', 'updAir: if(heat<§)', key('airLeave', { max: 100 })), one('Air heat each second in a fight', 'updAir: heat+dt*(§+contact'), one('Plus for each aircraft near you', 'updAir: +contact*§)'), one('Air heat lost each second', 'updAir: LAKEX?#:§)')), pic: 'air' },
      { ...table('Animals in the forest', 'How long until the next one hides near you while you stand still. Seconds are for the average, one can come 40% sooner or later.', [''], [['At the edge of the forest', v(['updGame: dt*(1/§+(1/#-1/#)', 'updGame: dt*(1/#+(1/#-1/§)'], key('edge', S1))], ['Deep in the forest', v('updGame: dt*(1/#+(1/§-1/#)', key('deep', S1))], ['Deep means from', v(['updGame: clamp(u/§,0,1))*(WL', 'spawnGame: clamp(u/§,0,1)'], key('deepAt', M))]]), pic: 'forest' },
      list('What you do changes how often animals come', '2 means twice as often.', one('Standing or sneaking for a while', 'updGame: (WL.q>#?§:WL.q', key('still', { unit: 'x', min: .01 })), one('A while means', 'updGame: (WL.q>§?#:WL.q', { unit: 's' }), one('Standing or sneaking for a short time', 'updGame: :WL.q>#?§:WL', key('calm', { unit: 'x', min: .01 })), one('A short time means', 'updGame: :WL.q>§?#:WL', { unit: 's' }), one('Walking', 'updGame: WL.n>.16?§:1', key('walk', { unit: 'x', min: .01 })), one('Running', 'updGame: WL.n>.5?§:', key('run', { unit: 'x', min: .01 })), one('After a shot', 'updGame: (GNT<#?§:1)', key('shot', { unit: 'x', min: .01 })), one('A shot scares them for', 'updGame: (GNT<§?#:1)', { unit: 's' })),
      list('Most animals at a time', '', one('At the edge', 'updGame: cap=§+(u', key('cap', { whole: 1 })), one('One more from', 'updGame: +(u>§)+(u>#)', key('cap2', M)), one('Another one from', 'updGame: +(u>#)+(u>§)', key('cap3', M))),
      table('Which animal comes', 'The game rolls a die from 0 to 100. The first animal in this order whose number is higher comes, and above the deer number it is a stag.', ['Rolls below', 'Lower deep in the forest by'], [['Hare', v("spawnGame: r<§-#*d?'hare'", key('hare', PC100)), v("spawnGame: r<#-§*d?'hare'", key('hareDeep', PC100))], ['Fox', v("spawnGame: r<§-#*d?'fox'", key('fox', PC100)), v("spawnGame: r<#-§*d?'fox'", key('foxDeep', PC100))], ['Deer', v("spawnGame: r<§-#*d?'deer'", key('deer', PC100)), v("spawnGame: r<#-§*d?'deer'", key('deerDeep', PC100))]]),
      list('Dangerous animals', 'One at a time. The wait is for the edge of the forest and gets shorter the deeper you go.', one('First one', 'WL.evT', key('evFirst', S1)), one('Next one, at least', 'evEnd: t0=§)', key('ev', S1)), one('Plus up to', 'evEnd: t0+Math.random()*§}', key('evMore', { unit: 's' })), one('Next one after you killed one, at least', 'hitGame: a.ev=0;evEnd(§)', { unit: 's' }), one('None closer to the edge than', 'evTick: u>§&&pl', key('evFrom', M)), one('Speed of the wait at the edge', 'evTick: dt*(§+u/', key('evBase', { unit: 'x', min: .01 })), one('Speed grows by 1 every', 'evTick: dt*(#+u/§)', key('evPer', { ...M, min: 1 }))),
      table('Which dangerous animal comes', 'Again a die from 0 to 100: the first animal whose number is higher comes, otherwise the last one.', ['Until', 'Boar below', 'Wolf below', 'Bear below'], [
        ['Only boars', v("evKind: u<§?'boar':u", key('ev1', M)), null, null, null], ['Boars and wolves', v('evKind: :u<§?(r<#?\'boar\':\'wolf\')', key('ev2', M)), v("evKind: (r<§?'boar':'wolf')", key('ev2boar', PC100)), null, null], ['Boars, wolves and bears', v("evKind: 'wolf'):u<§?", key('ev3', M)), v("evKind: (r<§?'boar':r<", key('ev3boar', PC100)), v("evKind: (r<#?'boar':r<§?'wolf'", key('ev3wolf', PC100)), null], ['Wolves, bears and The Hollow', null, null, v("evKind: 'bear'):r<§?'wolf'", key('ev4wolf', PC100)), v("evKind: ?'wolf':r<§?'bear':'hollow'", key('ev4bear', PC100))]]),
      { ...table('Streets and weather', '', ['At least', 'Plus up to'], [span('Police car drives past', 'patrol', 'polTick: PTR=§+', 'polTick: PTR=#+Math.random()*§;', { min: 1 }), span('Car from each side at a crossing', 'cross', 'xTick: q.next[i]=§+', 'xTick: q.next[i]=#+Math.random()*§}'), span('A storm lasts', 'storm', 'tickSky: STM.dur=§+', 'tickSky: STM.dur=#+Math.random()*§;', { min: 1 }), span('From one storm to the next', 'dry', 'tickSky: STM.cd=§+', 'tickSky: STM.cd=#+Math.random()*§;', { min: 1 }), span('A fish comes to the hook', 'fish', 'fishTick: wait:§+', 'fishTick: wait:#+Math.random()*§}'), span('Then it bites', 'bite', 'fishTick: S.nib=§+', 'fishTick: S.nib=#+Math.random()*§}')]), pic: 'streets' },
      list('More', '', one('First storm in a new game', 'STM.cd', key('storm1', { unit: 's' })), one('First police car that drives past', 'PTR', key('patrol1', { unit: 's' })), one('Most cars from each side at a crossing', 'xTick: own.length<§', { whole: 1 }), one('Cars around you on the highway', 'hwFill: HWT.length<§)', { whole: 1, max: 40 })),
      { ...list('Back after they were killed', 'People who always stand in the same place. Hunters come back only when you are far away.', one('Police officers', 'updCops: c.dt>§)resetCop', key('backCop', S1)), one('Passers-by', 'updCiv: v.dt>§)resetCiv', key('backCiv', S1)), one('Village watch', 'updCastle: c.dt>§)resetCG', key('backGuard', S1)), one('Hunters', 'updHunters: if(c.dt>§&&(c.sec', key('backHunter', S1))), pic: 'back' },
    ] },
    { id: 'air', name: 'Air defense', groups: [
      list('Health', '', one('Police plane', ['spawnAir: Math.PI:0,hp:§,', "spawnAir: Math.PI:0,hp:#,max:§,"], { min: 1 }), one('Police airship', ['spawnAir: f:-s,hp:§,', 'spawnAir: f:-s,hp:#,max:§,'], { min: 1 })),
      list('Damage to your plane', '', one('Police plane, each bullet', 'updPolPlane: ,dmg:§,'), one('Police gunship, each bullet', 'updGunship: ,dmg:§,'), one('Flak, right beside you', 'flakBurst: hurtPlane(Math.round(§*k))'), one('Missile over the city', 'cityAir: hurtPlane(§)'), one('Crash with a police plane', ['updPolPlane: hurtPlane(§)', 'updPolPlane: a.hp-=§;sparks'])),
      list('Seconds between shots', '', one('Police plane', 'updPolPlane: a.cd=a.fast?#:§;', S), one('Police plane high above the clouds', 'updPolPlane: a.cd=a.fast?§:', S), one('Flak gun', 'updAA: q.cd=§;q.kick', S)),
    ] },
    { id: 'animals', name: 'Animals and fish', groups: [
      table('Animals', 'Worth is what the camp pays.', ['Health', 'Damage', 'Speed', 'Worth'], keys(tree.GMK).map(k => [tree.GMK[k].n.toLowerCase().replace(/\b[a-z]/g, up), v(`GMK.${k}.hp`, { min: 1 }), has('GMK', k, 'dmg') ? v(`GMK.${k}.dmg`) : null, v(`GMK.${k}.run`), v(`GMK.${k}.v`, { unit: 'gold' })])),
      table('Fish', 'Sizes in centimetres.', ['Smallest', 'Largest', 'Gold per kilo'], keys(tree.FSP).map(k => [tree.FSP[k].n, v(`FSP.${k}.lo`, { min: 1 }), v(`FSP.${k}.hi`, { min: 1 }), v(`FSP.${k}.ppk`)])),
    ] },
    { id: 'consumables', name: 'Consumables', groups: [
      table('Food, drinks and medicine', 'Their prices are under Shop prices.', ['Health you get back', 'Most in one slot'], food.map(k => [W[k].name, v([`WEAP.${k}.heal`, ...said(k, /(\+)\d+(?= HP)/)]), slot(k)])),
      table('Fuel and repair', 'Tank sizes and fuel use are under Cars and Planes.', ['Fuel in it', 'Most in one slot'], [[W.gcan.name, v(['update:use: Math.min(c,a+§)', "update:use: msg='§ L poured", "drawGasShop: w.gcan?'§ L FOR"], { unit: 'L', min: 1 }), slot('gcan')], [W.kit.name, null, slot('kit')]]),
      table('Ammo', 'Damage and rounds in a gun are under Guns.', ['Most in one slot'], keys(W).filter(k => W[k].isAmmo).map(k => [W[k].name, slot(k)])),
      list('Slots shared by two', 'The game has one number for these.', one('Most Apples or Healing Tonics in one slot', "HAND: ||id==='apple'?§:", { min: 1, whole: 1 })),
      list('Cooking', 'What one dish takes at the kitchen stove.', ...keys(tree.RCP).flatMap(i => keys(tree.RCP[i].need).map(j => one(`${W[tree.RCP[i].o].name}: ${tree.RCP[i].need[j][0] === 'F' ? 'Fish' : W[tree.RCP[i].need[j][0]].name}`, `RCP.${i}.need.${j}.1`, { min: 1, whole: 1 })))),
    ] },
    { id: 'shops', name: 'Shop prices', groups: [
      ...keys(D).filter(k => k !== 'aero' && keys(D[k].items || {}).length).map(k => table(D[k].n, '', ['Pieces', 'Price'], keys(D[k].items).map(i => [item(D[k].items[i]), v(`DEPT.${k}.items.${i}.1`, { min: 1, whole: 1 }), v(`DEPT.${k}.items.${i}.2`, { unit: 'gold' })]))),
      list('Gun attachments', '', ...keys(tree.ATT).map(k => one(tree.ATT[k].name, `ATT.${k}.price`, { unit: 'gold' }))),
      table('Gas stations', '', ['Pieces', 'Price'], keys(tree.SNACK).map(i => [item(tree.SNACK[i]), v(`SNACK.${i}.1`, { min: 1, whole: 1 }), v(`SNACK.${i}.2`, { unit: 'gold' })])),
    ] },
    { id: 'money', name: 'Money', groups: [
      list('Start', '', one('Gold in a new game', ['gold: GOLD0??§,', 'gold: realGold=§,', 'dvReset: realGold=§;'], { unit: 'gold' })),
      table('Gold that people drop', 'The least, and up to how much more at random.', ['Least', 'More'], [['Passer-by', v('dropGold: o.civ?§+'), v('dropGold: o.civ?#+(Math.random()*§|0)')], ['Police and guards', v('dropGold: o.civ?#+(Math.random()*#|0):§+'), v('dropGold: o.civ?#+(Math.random()*#|0):#+(Math.random()*§|0)')], ['Snipers', v('dropGold: o.sn?§+'), v('dropGold: o.sn?#+(Math.random()*§|0)')], ['Hunters', v('dropGold: o.hu?§+'), v('dropGold: o.hu?#+(Math.random()*§|0)')], ['Street vendors', v('dropGold: o.vendor?§:'), null], ['The king', v('dropGold: o.king?§:'), null]]),
      list('Hospital and insurance', '', one('Hospital fee', 'hospFee: ((§+', { unit: 'gold' }), one('Plus this share of your gold', 'hospFee: :gold)*§)', PC), one('Hospital fee at most', 'hospFee: Math.min(§,', { unit: 'gold' }), one('Insurance each day', 'INSP', { unit: 'gold' })),
      list('Rides', '', one('Night bus', "useHelp: k==='sos'?#:§;", { unit: 'gold' }), one('Tow truck home from the highway', "useHelp: k==='sos'?§:", { unit: 'gold' })),
      table('Garage', 'What the construction office asks.', ['Price'], keys(tree.SPOTC).slice(1).map(i => [`${tree.SPOTC[i][0]} cars`, v(`SPOTC.${i}.1`, { unit: 'gold' })])),
      list('Time', '', one('One hour in the game lasts', 'tickSky: TOD+=dt/§;', S)),
    ] },
    { id: 'cars', name: 'Cars', groups: [
      table('Cars', '', ['Price', 'Health', 'Top speed', 'Acceleration', 'Brakes', 'Grip'], keys(C).map(k => [C[k].n, ...['price', 'hp', 'top', 'acc', 'br', 'ga'].map(q => v(`CARM.${k}.${q}`, q === 'price' ? { unit: 'gold' } : { min: 1 }))])),
      table('Weight and fuel', '', ['Weight', 'Tank', 'Fuel use'], keys(C).map(k => [C[k].n, v(`CKG.${k}.0`, { unit: 'kg', min: 50 }), v(`CKG.${k}.1`, { unit: 'L', min: 1 }), v(`CKG.${k}.2`)])),
      upg('UPG', 'Car parts', 'Levels multiply what the car can do. For Body and Seatbelt they are km/h.'),
      list('More', '', one('You fly out of the car from', 'ejKmh: =>§+', { unit: 'km/h' }), one('Fuel', 'GASP', { unit: 'gold per L' }), one('Health of cars in traffic', ['TRAF: ,hp:§,', 'TRAF: ,max:§,', 'TRAFW: ,hp:§,', 'TRAFW: ,max:§,', 'sideCars: ,hp:§,', 'sideCars: ,max:§,', 'TRAF10: ,hp:§,', 'TRAF10: ,max:§,', 'newCross: ,hp:§,', 'newCross: ,max:§,'], { min: 1 }), one('Health of police cars', ['newPol: ,hp:§,', 'newPol: ,max:§,', 'blockTick: ,hp:§,', 'blockTick: ,max:§,'], { min: 1 })),
    ] },
    { id: 'planes', name: 'Planes', groups: [
      table('Planes', '', ['Price', 'Health', 'Damage per bullet', 'Guns', 'Top speed', 'Thrust', 'Turning', 'Stalls below'], keys(P).map(k => [P[k].n, v([`PTYPES.${k}.price`, ...aero(k)], { unit: 'gold' }), v(`PTYPES.${k}.hp`, { min: 1 }), v(`PTYPES.${k}.dmg`), v(`PTYPES.${k}.guns`, { min: 1, whole: 1 }), v(`PTYPES.${k}.max`, { min: 50 }), v(`PTYPES.${k}.${P[k].thr ? 'thr' : 'T0'}`, { min: 1 }), v(`PTYPES.${k}.turn`), P[k].vs ? v(`PTYPES.${k}.vs`, { min: 1 }) : null])),
      table('Weight and fuel', '', ['Weight', 'Tank', 'Fuel use'], keys(tree.PKG).map(k => [P[k].n, v(`PKG.${k}.0`, { unit: 'kg', min: 50 }), v(`PKG.${k}.1`, { unit: 'L', min: 1 }), v(`PKG.${k}.2`)])),
      upg('UPA', 'Plane parts', 'Levels multiply what the plane can do.'),
    ] },
  ];
}
