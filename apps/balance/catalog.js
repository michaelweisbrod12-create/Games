// The list of all numbers the Balance app shows, in subsections. This is the file to edit for a new number.
//
// How to write where a number is (a "spot"): see apps/lib/numbers.js. A number that stands in several places gets a list of spots.
// Tables are built from the code itself, so a new gun, car, plane or shop item appears by itself.

// the files the numbers are in
export const FILES = [
  'guns/weapons.js', 'guns/hits.js', 'guns/shoot.js', 'guns/jam.js', 'animation/hits.js', 'animation/melee.js', 'armor/armor.js',
  'movement/places.js', 'movement/player.js', 'movement/foot.js', 'movement/swim.js', 'movement/solid.js', 'characters/places.js',
  'cars/settings.js', 'planes/settings.js', 'planes/enemies.js', 'ui/store.js', 'landscape/shops.js', 'landscape/airport.js', 'lighting/sky.js',
  'balance/police.js', 'balance/guards.js', 'balance/hunting.js', 'balance/life.js', 'balance/money.js',
  'consumables/items.js', 'consumables/use.js', 'consumables/cook.js', 'ui/gas.js',
];

// v(spots, options): scale = the box shows the number times this (100 for percent), unit = behind the box, min = the smallest allowed
const v = (spots, o = {}) => { spots = [].concat(spots); return { id: spots[0], spots, scale: 1, min: 0, ...o } };
const PC = { scale: 100, unit: '%' }, S = { unit: 's', min: .01 };
const one = (name, spots, o) => ({ name, cells: [v(spots, o)] });
const list = (name, note, ...rows) => ({ name, note, cols: [''], rows });
const table = (name, note, cols, rows) => ({ name, note, cols, rows: rows.map(([n, ...cells]) => ({ name: n, cells })) });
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
        one('Castle guard', ['castleW+1: vy:0,hp:§,', 'resetCG: c.mh||§,'], { min: 1 }), one('Hunter', 'HUS+1: mh:§,hp:210,'.replace('210', '#'), { min: 1 }), one('Passer-by', ['resetCiv: ,hp:§,', 'mkCiv: vy:0,hp:§,', 'mkCiv+2: ang:0,kick:0,ground:true,' + cop, 'KEEP+1: vy:0,hp:§,', 'AECL: vy:0,hp:§,'], { min: 1 })),
      list('Damage of their bullets', 'Before armor and the damage multipliers.', one('Police officer', ['updCops: zoneOf(pl,b.x,b.y),b.dmg||§)', 'updCops: hurtPlane(b.dmg||§)']), one('Palace sniper', 'snUpdate: ,dmg:§,'), one('Castle guard', "updCastle: ,dmg:c.sn?#:§}"), one('Castle sniper', "updCastle: ,dmg:c.sn?§:"), one('Hunter', 'updHunters: ,dmg:§,')),
      list('Seconds between their shots', '', one('Police officer', 'updCops: c.cd=c.sw?#:§;', S), one('Police, special unit', 'updCops: c.cd=c.sw?§:', S), one('Palace sniper', ['snUpdate: c.cd=§;c.aim', 'snUpdate: c.cd=§}}else'], S), one('Castle guard, at least', 'updCastle: c.cd=c.sn?#+Math.random()*#:§+', S), one('Hunter, at least', 'updHunters: c.cd=§+Math', S)),
      table('How many police come', 'By heat.', ['Heat 1', 'Heat 2', 'Heat 3', 'Heat 4', 'Heat 5'], [['Officers', ...L5.map(i => v(`NEED.${i}`, { whole: 1 }))], ['Police cars', ...L5.map(i => v(`CARMAX.${i}`, { whole: 1 }))]]),
      list('Getting away', '', one('Out of sight until the heat drops', 'noCops: heatHold=()=>§+', { unit: 's' }), one('Extra for each heat level', 'noCops: heatHold=()=>#+§*', { unit: 's' }), one('When arrested, your gold is divided by', 'arrested: gold/§)', { min: 1 })),
    ] },
    { id: 'air', name: 'Air defense', groups: [
      list('Health', '', one('Police plane', ['spawnAir: Math.PI:0,hp:§,', "spawnAir: Math.PI:0,hp:#,max:§,"], { min: 1 }), one('Police airship', ['spawnAir: f:-s,hp:§,', 'spawnAir: f:-s,hp:#,max:§,'], { min: 1 })),
      list('Damage to your plane', '', one('Police plane, each bullet', 'updPolPlane: ,dmg:§,'), one('Airship, each bullet', 'updZep: ,dmg:§,'), one('Flak, right beside you', 'flakBurst: hurtPlane(Math.round(§*k))'), one('Missile over the city', 'cityAir: hurtPlane(§)'), one('Crash with a police plane', ['updPolPlane: hurtPlane(§)', 'updPolPlane: a.hp-=§;sparks'])),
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
      list('Start', '', one('Gold in a new game', 'gold: GOLD0??§,', { unit: 'gold' })),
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
