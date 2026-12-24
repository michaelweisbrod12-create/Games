// The weapons: damage, rounds, speed, prices, attachments. Keep the "//@" lines as they are.
//@ ARM 1wg88tr
const ARM=["kkkkk.........","cccccsymmmmmmk","cccccskmmkkkkk","kkkkk.kmk.....","......kk......"];
//@ ACOL 1ugdebl
const ACOL={o:'#f0c040',b:'#5a3018',p:'#d8a860',u:'#ece4d4',n:'#6a4026',q:'#b87333',k:'#141014',c:'#8a5430',s:'#e8c49a',y:'#d8a84a',m:'#7a7a84',w:'#7a4a26',t:'#5ab0ff',e:'#e0f6ff',g:'#3ad070',d:'#3a3a42',r:'#c02a2a'};
//@ WEAP an12zq
const WEAP={pistol:{name:'Pulse Pistol',grid:ARM,muzzle:14,cd:.35,dmg:10,speed:620,life:.6,bloom:.055,maxB:.32,base:0,pellets:1,col:'#ffb040'},
revolver:{name:'Magnum Revolver',grid:["kkkkk.........","cccccsyymmmmmk","cccccskyykkkkk","kkkkk.kwk.....","......kk......"],muzzle:13,cd:.5,dmg:30,speed:780,life:.7,bloom:.14,maxB:.3,base:0,pellets:1,col:'#ffd070',flash:.09},
shotgun:{name:'Scattergun',grid:["kkkkk............","cccccsymmmmmmmmmk","cccccswwwkmmmmmmk","kkkkk.kwwwkkkkkkk","......kkkk......."],muzzle:16,cd:.85,dmg:10,speed:540,life:.3,bloom:.05,maxB:.15,base:.2,pellets:6,col:'#ff9a40',flash:.1},
tesla:{name:'Arc Rifle',grid:["kkkkk......ttt...","cccccsymtmtmtmmek","cccccskmmmmmmmmk.","kkkkk.kmk..ttt...","......kk........."],muzzle:16,cd:.07,dmg:10,speed:720,life:.5,bloom:.03,maxB:.26,base:0,pellets:1,col:'#5aa8ff'},
rifle:{name:'Cascade Rifle',grid:["kkkkk......kddddk..........","cccccskwwwwkmmmmmmmmmmmmmdd","cccccskwwwwwwwmmmmkmmmmmmk.","kkkkk.kwk...kykk...........","......kk..................."],muzzle:27,cd:1.8,dmg:55,speed:1150,life:.9,bloom:0,maxB:0,base:0,pellets:1,col:'#fff0b0',flash:.13},
a9:{name:'9mm Rounds',grid:["......m.m","......y.y","......y.y","......k.k"],isAmmo:1,stack:60},
a45:{name:'.45 Rounds',grid:["......mmm","......yyy","......yyy","......yyy","......kkk"],isAmmo:1,stack:36},
shell:{name:'12-Gauge Shells',grid:["......rr.rr","......rr.rr","......rr.rr","......yy.yy"],isAmmo:1,stack:24},
cell:{name:'Arc Cells',grid:["......kmmk","......kttk","......kttk","......kttk","......kkkk"],isAmmo:1,stack:120},
hunt:{name:'Hunting Rifle',grid:["kkkkk"],muzzle:30,cd:1.9,dmg:140,speed:2100,life:1.5,bloom:0,maxB:0,base:0,pellets:1,col:'#ffd8a0',flash:.16,scope:1},
a300:{name:'.300 Hunting Rounds',grid:["......m..m","......m..m","......y..y","......y..y","......y..y","......k..k"],isAmmo:1,stack:24},
a75:{name:'7.5mm Rifle Rounds',grid:["......m.m.m","......y.y.y","......y.y.y","......y.y.y","......k.k.k"],isAmmo:1,stack:30},
/*@ WEAP:food */
rod:{name:'Fishing Rod',grid:["kkkkk...........","cccccswwwmmmmmmm","cccccskyk.......","kkkkk..k........"],rod:1},
/*@ WEAP:kit */};
//@ WEAP+1 1bo9r5p
Object.assign(WEAP.pistol,{shell:1,acc:.1,kickI:.15});
//@ WEAP+2 1ajtusz
Object.assign(WEAP.revolver,{acc:.08,kickI:.4});
//@ WEAP+3 z1hyop
Object.assign(WEAP.shotgun,{shell:2,acc:.06,kickI:.5});
//@ WEAP+4 1xjk7zr
Object.assign(WEAP.tesla,{acc:.1,kickI:.05});
//@ WEAP+5 1gr2xl6
Object.assign(WEAP.rifle,{shell:3,acc:.16,minF:.03,kickI:.9});
//@ WEAP+6 6e5naf
Object.assign(WEAP.pistol,{ammo:'a9',mag:12,reload:1.2});
//@ WEAP+7 1dr1huz
Object.assign(WEAP.revolver,{ammo:'a45',mag:6,reload:2});
//@ WEAP+8 1fy7637
Object.assign(WEAP.shotgun,{ammo:'shell',mag:5,reload:2.4});
//@ WEAP+9 8ddovj
Object.assign(WEAP.tesla,{ammo:'cell',mag:40,reload:2.2});
//@ WEAP+10 9ux8q
Object.assign(WEAP.rifle,{ammo:'a75',mag:5,reload:2.8});
//@ WEAP+11 366ewh
Object.assign(WEAP.hunt,{shell:3,acc:.12,minF:.03,kickI:1,ammo:'a300',mag:3,reload:3.4});
//@ HAND 15ti8a6
const HAND=["kkkkk.kk","cccccsss","cccccsss","kkkkk.kk"],MAXS=id=>id==='tonic'||id==='apple'?9:WEAP[id].stack||1,magOf=it=>it.mag??WEAP[it.id].mag;
//@ HAND+1 9emar6
CIV.forEach(v=>v.grid=HAND);
//@ HAND+2 11uy3v9
KEEP.forEach(v=>v.grid=HAND);
//@ ATT wt3ifk
const ATT={scope:{slot:'optic',name:'Optic Scope',desc:'view x1.4',price:40,zoom:1.4},tele:{slot:'optic',name:'Telescopic Sight',desc:'view x1.8',price:90,zoom:1.8},
comp:{slot:'muzzle',name:'Compensator',desc:'-40% spread',price:45},sil:{slot:'muzzle',name:'Silencer',desc:'quiet shots',price:60},drum:{slot:'mag',name:'Drum Magazine',desc:'+50% rounds',price:50}};
//@ ATTO k5gkr4
const ATTO=['laser','scope','tele','comp','sil','drum'];
//@ ATTO+1 a7lmos
ATT.laser={slot:'laser',name:'Laser Sight',desc:'-25% spread',price:120};
//@ attOf wel5ti
function attOf(it){return it&&it.att||{}}
//@ attMods 1c7v9z7
function attMods(it){const a=attOf(it),k=GTR[tierOf(it)];return{dmg:k.dmg,rel:k.rel,spr:k.spr*(a.muzzle==='comp'?.6:1)*(laserOf(it)==='off'?1:.75),sil:a.muzzle==='sil',mz:a.muzzle==='sil'?4:a.muzzle==='comp'?2:0}}
//@ magCap zs2hfx
function magCap(it){const W=WEAP[it.id];return W.mag?Math.round(W.mag*(attOf(it).mag?1.5:1)):0}
//@ GFC 3gsmf9
const GFC=new Map();
//@ reserveOf 17key69
function reserveOf(type){if(SET.dev)return Infinity;let n=0;for(const q of HB)if(q&&q.id===type)n+=q.n;return n}
//@ gunSpec sapxv6
function gunSpec(rows){if(rows.spec)return rows.spec;const G=rows.gun||{gx:0,gy:1,m:[6,1]},c=gunCanvas(rows);return rows.spec={c,gx:G.gx,gy:G.gy,fx:G.f?G.f[0]:undefined,fy:G.f?G.f[1]:undefined,mx:G.m[0],my:G.m[1],lx:G.l?G.l[0]:undefined,ly:G.l?G.l[1]:undefined}}
//@ gunSpec+1 1qzw445
COPS.forEach(c=>{if(c.sn)c.grid=WEAP.rifle.grid});
//@ gunSpec+2 dbmxcu
CG.forEach(c=>{if(c.sn)c.grid=WEAP.rifle.grid});
