// Copies of code that other apps own. Do not read or edit: `node apps/sync.mjs pull` renews them.
//@ hsh 14vzugp
function hsh(x,y,i=0){let h=(Math.imul(x|0,374761393)+Math.imul(y|0,668265263)+Math.imul(i+1,1442695041))>>>0;h=Math.imul(h^(h>>>13),1274126177);return (h^(h>>>16))>>>0}
//@ R 1ql21ib
const R=(c,x,y,w,h,col)=>{c.fillStyle=col;c.fillRect(x,y,w,h)};
//@ shade 1f5hpn7
function shade(hex,a){const n=parseInt(hex.slice(1),16),cl=v=>Math.max(0,Math.min(255,v));return '#'+((1<<24)|(cl((n>>16)+a)<<16)|(cl(((n>>8)&255)+a)<<8)|cl((n&255)+a)).toString(16).slice(1)}
//@ disc aurls9
function disc(c,cx,cy,r,col){c.fillStyle=col;cx|=0;cy|=0;for(let dy=-r;dy<=r;dy++){const hw=Math.floor(Math.sqrt(r*r-dy*dy)+.5);c.fillRect(cx-hw,cy+dy,hw*2+1,1)}}
//@ clamp 7g6vva
const clamp=(v,a,b)=>v<a?a:v>b?b:v;
//@ CARM 12mof4b
const CARM={
grillon:{n:'Grillon 4',d:'SMALL, SLOW, YOURS',price:900,top:95,acc:124,dr:.5,gr:[.29,.53,.77,1],br:240,ga:134,gb:268,sh:.42,red:5600,idle:800,pk:.55,hp:400,st:{bd:'#22243c',hi:'#5a6090',nc:'#8f5cff',shape:0,me:1}},
saleve:{n:'Salève Berline',d:'QUIET FAMILY SALOON',price:3500,top:125,acc:140,dr:.45,gr:[.25,.44,.64,.83,1],br:300,ga:152,gb:335,sh:.34,red:6200,idle:750,pk:.52,hp:460,st:{bd:'#1d3b46',hi:'#6fb6c4',nc:'#38e8ff',shape:4}},
mulet:{n:'Mulet Cargo',d:'GUN RACK, CHEST, WORKBENCH',price:7500,top:112,acc:120,dr:.48,gr:[.26,.47,.7,.86,1],br:255,ga:140,gb:285,sh:.4,red:4800,idle:750,pk:.45,hp:640,cargo:1,st:{bd:'#3d4668',hi:'#8d9ad8',nc:'#ffb03a',shape:9}},
taureau:{n:'Taureau V8',d:'LONG HOOD, BIG ENGINE',price:9000,top:158,acc:172,dr:.42,gr:[.3,.52,.76,1],br:335,ga:178,gb:372,sh:.32,red:5800,idle:850,pk:.42,hp:520,st:{bd:'#5a1420',hi:'#d8485a',nc:'#ff5a2a',shape:5,strp:'#f0e6d8'}},
colosse:{n:'Colosse 6x4',d:'SEMI TRUCK, HEAVY AND THIRSTY',price:14000,top:92,acc:150,dr:.6,gr:[.13,.22,.33,.45,.58,.72,.86,1],br:190,ga:190,gb:225,sh:.3,red:2400,idle:600,pk:.4,hp:1100,mass:1,st:{bd:'#7a1f2c',hi:'#e8606a',nc:'#38e8ff',shape:10}},
mistral:{n:'Mistral S',d:'LIGHT SPORTS COUPE',price:21000,top:185,acc:208,dr:.4,gr:[.22,.38,.55,.72,.87,1],br:420,ga:222,gb:462,sh:.22,red:8200,idle:950,pk:.68,hp:420,st:{bd:'#c8a01c',hi:'#ffe86a',nc:'#2affc0',shape:6,lip:1}},
comete:{n:'Comète GT',d:'TWELVE CYLINDERS, ALL NIGHT',price:48000,top:212,acc:250,dr:.36,gr:[.21,.36,.52,.68,.84,1],br:505,ga:270,gb:548,sh:.17,red:7800,idle:850,pk:.6,hp:480,st:{bd:'#1a3f8a',hi:'#7ab0ff',nc:'#ff3fb4',shape:7,lip:1,lb:1}},
zero:{n:'Zéro Absolu',d:'HYPERCAR. ONE OF THREE',price:120000,top:235,acc:330,dr:.3,gr:[.21,.35,.5,.65,.8,.91,1],br:640,ga:352,gb:690,sh:.1,red:9200,idle:1100,pk:.66,hp:520,st:{bd:'#f2f4ff',b2:'#4a2ad0',hi:'#ffffff',nc:'#19f0ff',shape:8,wing:1,lb:1}}};
//@ CKG zs3pj5
const CKG={grillon:[780,35,.15],saleve:[1250,50,.17],taureau:[1650,60,.3],mistral:[1100,45,.26],comete:[1480,65,.36],zero:[1390,60,.45],mulet:[2100,60,.258],colosse:[7400,160,.704]};
//@ CKG+1 357y7u
for(const k in CKG)[CARM[k].kg,CARM[k].tank,CARM[k].use]=CKG[k];
//@ TKM gnxcrk
const TKM=[1,1.5,2.1,3],carUse=c=>CARM[c.id].use*Math.pow((carKg(c)+cargoKg(c))/CARM[c.id].kg,.8),cargoKg=c=>c.guns||c.box?(c.guns||[]).filter(q=>q).length*4+(c.box||[]).filter(q=>q).length*3:0;
//@ CARL0 ud3syx
const CARL0=Object.keys(CARM);
//@ UPG fh07xx
const UPG={t:{n:'Turbo',tn:['none','Basic turbo','Big turbo','Twin turbo'],m:[1,1.1,1.265,1.518],pc:['+10%','+15%','+20%'],kg:[0,24,52,95],pr:[700,1900,4800],d:'ACCELERATION'},
b:{n:'Brakes',tn:['standard','Vented discs','Racing calipers','Carbon ceramic'],m:[1,1.1,1.265,1.518],pc:['+10%','+15%','+20%'],kg:[0,8,18,6],pr:[500,1400,3600],d:'BRAKING'},
g:{n:'Gearbox',tn:['standard','Long gears','Sport gearbox','Race gearbox'],m:[1,1.05,1.1235,1.2359],pc:['+5%','+7%','+10%'],kg:[0,12,26,48],pr:[800,2200,5600],d:'TOP SPEED'},
w:{n:'Tires',tn:['cheap','Street tires','Sport tires','Racing slicks'],m:[1,1.18,1.38,1.64],pc:['+18%','+17%','+19%'],kg:[0,5,11,16],pr:[400,1200,3200],d:'GRIP'},
f:{n:'Fuel tank',tn:['standard','Large tank','Touring tank','Endurance tank'],m:[1,1.5,2.1,3],pc:['+50%','+40%','+43%'],pr:[300,900,2400],d:'FUEL, BUT HEAVIER'}};
//@ UPG+1 5k4icz
Object.assign(UPG,{a:{n:'Body',tn:['standard','Steel braces','Roll cage','Carbon safety cell'],m:[0,15,35,60],pc:['+15','+20','+25'],kg:[0,45,95,60],pr:[900,2400,6000],d:'KM/H, LESS DAMAGE'},
s:{n:'Seatbelt',tn:['lap belt','3-point belt','Sport harness','6-point harness'],m:[0,15,35,60],pc:['+15','+20','+25'],kg:[0,1,3,5],pr:[300,1000,2800],d:'KM/H BEFORE YOU FLY OUT'}});
//@ ejKmh 1xl28dq
const ejKmh=c=>90+UPG.a.m[c.up.a||0]+UPG.s.m[c.up.s||0];
//@ carHpMax bqp8om
const carHpMax=c=>Math.round(CARM[c.id].hp*(1-.6*(c.wr||0)));
//@ carCond zkd7et
function carCond(c){const d=clamp(1-(c.hp??1e9)/carHpMax(c),0,1),w=c.wr||0;return{d,w,acc:1-.24*d-.45*w,top:1-.12*d-.24*w,brk:1-.2*d-.4*w,grip:1-.12*d-.25*w}}
//@ UPK wwt8p6
const UPK=['t','g','b','w','f','a','s'],SPOTC=[[1,0],[2,6000],[3,14000],[4,30000],[6,75000]];
//@ newCar m42nve
const newCar=id=>({id,up:{t:0,b:0,g:0,w:0,f:0,a:0,s:0},fo:0,wr:0,gas:CARM[id].tank,hp:CARM[id].hp,...(CARM[id].cargo?{guns:[],box:[]}:{})});
//@ tankL 4mm4ir
function tankL(c){return Math.round(CARM[c.id].tank*TKM[c.up.f||0])}
//@ carKg 1thvowq
function carKg(c){const M=CARM[c.id];let w=M.kg+(tankL(c)-M.tank)*2;for(const k of UPK)w+=(UPG[k].kg||[0,0,0,0])[c.up[k]||0];return w}
//@ WLV 1mjauci
let WLV=1;
//@ crzUse 15qq1tb
const crzUse=k=>.03*k/50+.17*(k/100)**2;
//@ CARS 15o94nz
let CARS=[newCar('grillon')],CUR=0,SPOTS=1,GOLD0=null;
//@ NOCAR v5ooiu
const NOCAR=newCar('grillon'),MYC=()=>CARS[CUR]||NOCAR,MYM=()=>CARM[MYC().id],MYST=()=>MYM().st;
//@ upPrice mqzfkr
const upPrice=(c,k)=>{const n=c.up[k];return n>2||k==='f'&&n<c.fo?0:Math.round(UPG[k].pr[n]*(.8+CARM[c.id].price/15000)/50)*50};
//@ carWorth 1qwwmra
const carWorth=c=>{let v=CARM[c.id].price;for(const k of UPK)for(let i=0;i<c.up[k];i++)v+=Math.round(UPG[k].pr[i]*(.8+CARM[c.id].price/15000)/50)*50;return Math.round(v*.6/10)*10};
//@ carSpec yko8yn
function carSpec(c){const M=CARM[c.id],u=c.up,kg=carKg(c),w=kg/M.kg,q=carCond(c),wt=w**-.32*q.top,T3=UPG.g.m[u.g],n=M.gr.length,top=M.top*T3*wt,W=UPG.w.m[u.w],V=M.gr.map((q,i)=>q*M.top*wt*(1+(T3-1)*i/(n-1))/.45);
return{M,top,kg,w,f0:M.gr[0]*M.top/.45,vt:top/.45,V,n,A:M.acc/w*q.acc,f1:M.gr[0]*M.top/.45,tb:UPG.t.m[u.t],tk:u.t,br:M.br*UPG.b.m[u.b]/Math.sqrt(w)*q.brk,ga:M.ga*W*q.grip,gb:M.gb*W*q.grip,sh:M.sh*(1-.1*u.g),kd:M.acc/w*q.acc*M.gr[0]*M.top/top*M.dr}}
//@ CSP mjs9q4
let CSP=carSpec(MYC());
//@ GST c7lt3c
const GST=[],PUMPS=[],GASP=2,AVP=8,AVP2=8;
//@ GPRE 6otog0
const GPRE={};
//@ PFW a6q92h
const PFW={M:['10001','11011','10101','10001','10001'],N:['1001','1101','1011','1001','1001'],W:['10001','10001','10101','11011','10001']};
//@ PACC 26rvex
const PACC={'É':['E',2],'È':['E',0],'Ê':['E',1],'À':['A',0],'Â':['A',1],'Ô':['O',1],'Ç':['C',-1],'Ü':['U',1]};
//@ rgbS 11p0vwb
const rgbS=(r,g2,b)=>'#'+((1<<24)|(clamp(r|0,0,255)<<16)|(clamp(g2|0,0,255)<<8)|clamp(b|0,0,255)).toString(16).slice(1),hexA=h=>{const n=parseInt(h.slice(1),16);return[n>>16,(n>>8)&255,n&255]};
//@ foot 15tabnf
const foot=(c,x,bw,h,d)=>{if(d<.55)c.clearRect(x,h-1,bw,1)};
//@ b2n 5iyza9
const b2n=S=>S.b&&S.b.store&&S.b.store.filter(Boolean).length>1;
//@ canAdd enuq54
function canAdd(it){const tmp=HB.map(q=>q&&{...q});return addTo(tmp,{...it})}
//@ PIC zf5iqi
const PIC={};
//@ drawPlaneIcon 1itzgk0
function drawPlaneIcon(pk,cx,cy){let c=PIC[pk];if(!c){c=document.createElement('canvas');c.width=96;c.height=56;const q=PTYPES[pk];paintPlane(c.getContext('2d'),q.pal==='PLP'?PLP:q.pal,{...q.opt,prop:0,pv:0,flap:0,pilot:null,hit:0});PIC[pk]=c}const sm=g.imageSmoothingEnabled;g.imageSmoothingEnabled=true;g.drawImage(c,8,8,80,40,cx-17,cy-8,34,17);g.imageSmoothingEnabled=sm}
//@ GC iom9dw
const GC={};
//@ gspr 1idjy8x
function gspr(col){if(GC[col])return GC[col];const c=document.createElement('canvas');c.width=c.height=64;const x=c.getContext('2d'),gr=x.createRadialGradient(32,32,0,32,32,32);gr.addColorStop(0,col);gr.addColorStop(.3,col+'99');gr.addColorStop(.65,col+'2a');gr.addColorStop(1,col+'00');x.fillStyle=gr;x.fillRect(0,0,64,64);return GC[col]=c}
//@ glowE 2r9nqy
function glowE(x,y,rx,ry,col,a){g.globalAlpha=Math.min(1,a);g.drawImage(gspr(col),x-rx,y-ry,rx*2,ry*2);g.globalAlpha=1}
//@ ARM 1wg88tr
const ARM=["kkkkk.........","cccccsymmmmmmk","cccccskmmkkkkk","kkkkk.kmk.....","......kk......"];
//@ ACOL 1ugdebl
const ACOL={o:'#f0c040',b:'#5a3018',p:'#d8a860',u:'#ece4d4',n:'#6a4026',q:'#b87333',k:'#141014',c:'#8a5430',s:'#e8c49a',y:'#d8a84a',m:'#7a7a84',w:'#7a4a26',t:'#5ab0ff',e:'#e0f6ff',g:'#3ad070',d:'#3a3a42',r:'#c02a2a'};
//@ WEAP 1p8jo09
const WEAP={pistol:{name:'Pulse Pistol',grid:ARM,muzzle:14,cd:.35,dmg:10,speed:620,life:.6,bloom:.055,maxB:.32,base:0,pellets:1,col:'#ffb040'},
revolver:{name:'Magnum Revolver',grid:["kkkkk.........","cccccsyymmmmmk","cccccskyykkkkk","kkkkk.kwk.....","......kk......"],muzzle:13,cd:.5,dmg:30,speed:780,life:.7,bloom:.14,maxB:.3,base:0,pellets:1,col:'#ffd070',flash:.09},
shotgun:{name:'Scattergun',grid:["kkkkk............","cccccsymmmmmmmmmk","cccccswwwkmmmmmmk","kkkkk.kwwwkkkkkkk","......kkkk......."],muzzle:16,cd:.85,dmg:10,speed:540,life:.3,bloom:.05,maxB:.15,base:.2,pellets:6,col:'#ff9a40',flash:.1},
tesla:{name:'Arc Rifle',grid:["kkkkk......ttt...","cccccsymtmtmtmmek","cccccskmmmmmmmmk.","kkkkk.kmk..ttt...","......kk........."],muzzle:16,cd:.07,dmg:10,speed:720,life:.5,bloom:.03,maxB:.26,base:0,pellets:1,col:'#5aa8ff'},
rifle:{name:'Léman Rifle',grid:["kkkkk......kddddk..........","cccccskwwwwkmmmmmmmmmmmmmdd","cccccskwwwwwwwmmmmkmmmmmmk.","kkkkk.kwk...kykk...........","......kk..................."],muzzle:27,cd:1.8,dmg:55,speed:1150,life:.9,bloom:0,maxB:0,base:0,pellets:1,col:'#fff0b0',flash:.13},
a9:{name:'9mm Rounds',grid:["......m.m","......y.y","......y.y","......k.k"],isAmmo:1,stack:60},
a45:{name:'.45 Rounds',grid:["......mmm","......yyy","......yyy","......yyy","......kkk"],isAmmo:1,stack:36},
shell:{name:'12-Gauge Shells',grid:["......rr.rr","......rr.rr","......rr.rr","......yy.yy"],isAmmo:1,stack:24},
cell:{name:'Arc Cells',grid:["......kmmk","......kttk","......kttk","......kttk","......kkkk"],isAmmo:1,stack:120},
hunt:{name:'Hunting Rifle',grid:["kkkkk"],muzzle:30,cd:1.9,dmg:140,speed:2100,life:1.5,bloom:0,maxB:0,base:0,pellets:1,col:'#ffd8a0',flash:.16,scope:1},
a300:{name:'.300 Hunting Rounds',grid:["......m..m","......m..m","......y..y","......y..y","......y..y","......k..k"],isAmmo:1,stack:24},
a75:{name:'7.5mm Swiss Rifle Rounds',grid:["......m.m.m","......y.y.y","......y.y.y","......y.y.y","......k.k.k"],isAmmo:1,stack:30},
apple:{name:'Apple',grid:["......kgk","......rrr","......rrr","......krk"],tonic:1,heal:20,stack:9},
tonic:{name:'Healing Tonic',heal:50,grid:["kkkkk..kk.","cccccskggk","cccccskggk","kkkkk..kk."],tonic:1},
bread:{name:'Baguette',grid:["......kppppppk.","......kpypypypk",".......kppppppk"],tonic:1,heal:25,stack:9},
gruyere:{name:'Gruyère',grid:["......oo....","......oooo..","......o.oooo","......oooo.o","......kkkkkk"],tonic:1,heal:35,stack:9},
choc:{name:'Swiss Chocolate',grid:["......rrbbbb","......rrbkbk","......rrbbbb","......rrbkbk"],tonic:1,heal:15,stack:12},
hotchoc:{name:'Hot Chocolate',grid:["......u.u...","......kbbbk.","......kuuukk","......kuuuk.",".......kkk.."],tonic:1,heal:30,stack:6},
fondue:{name:'Fondue Pot',grid:["........m....","......koooook","......kqqqqqk","......kqqqqqk",".......kqqqk."],tonic:1,heal:90,stack:3},
bandage:{name:'Bandage Roll',grid:["......uuuuu","......uuruu","......urrru","......uuruu","......uuuuu"],tonic:1,heal:30,cure:1,stack:6},
gtonic:{name:'Grand Tonic',grid:["........kk..",".......kyyk.","......kggggk","......kgeggk","......kggggk","......kkkkkk"],tonic:1,heal:999,stack:3},
rod:{name:'Fishing Rod',grid:["kkkkk...........","cccccswwwmmmmmmm","cccccskyk.......","kkkkk..k........"],rod:1},
kit:{name:'Plane Repair Kit',grid:["........mm..",".......m..m.","......rrrrrr","......ryrryr","......rrrrrr"],tonic:1,repair:1,stack:3}};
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
//@ HB 154agxl
let HB=[{id:'pistol',n:1},{id:'a9',n:36},{id:'rod',n:1},null,null,null,null,null,null],CS=[{id:'revolver',n:1},{id:'shotgun',n:1},{id:'tesla',n:1},{id:'rifle',n:1},{id:'pistol',n:1},{id:'a45',n:36},{id:'shell',n:24},{id:'cell',n:120},{id:'a75',n:20},{id:'a9',n:60},{id:'tonic',n:9},null,null,null,null],wantReload=false,held=null,sel=0,chestOpen=false,prevFire=false,prevLB=false,prevRB=false,prevPA=false,prevPB=false;
//@ HB+1 1atzu3f
Object.assign(WEAP,{sand:{name:'Sandwich',grid:[".......ppppp.","......ppppppp","......ggrggrg","......yyyyyyy","......ppppppp"],tonic:1,heal:40,stack:6},chips:{name:'Paprika Chips',grid:["......rrrrr","......ryyyr","......rrrrr","......ryryr","......rrrrr"],tonic:1,heal:15,stack:9},nrg:{name:'Volt Drink',grid:[".......mmm","......ttttt","......tyytt","......ttyyt","......ttttt",".......mmm"],tonic:1,heal:30,stack:6},cafe:{name:'Coffee',grid:["......uuuuu.","......uuuuuu","......ubbu.u","......uuuuu.",".......uuu.."],tonic:1,heal:15,stack:6},gcan:{name:'Gas Can',grid:[".......kkk..",".......k.kyy","......rrrrry","......rrkrr.","......rkrkr.","......rrkrr.","......rrrrr."],tonic:1,gcan:1,heal:0,stack:3}});
//@ HAND 15ti8a6
const HAND=["kkkkk.kk","cccccsss","cccccsss","kkkkk.kk"],MAXS=id=>id==='tonic'||id==='apple'?9:WEAP[id].stack||1,magOf=it=>it.mag??WEAP[it.id].mag;
//@ wsOpen w5ho3i
let wsOpen=false,wsSel=0,prevE=false,wsShop=null;
//@ wsClose cu5sum
function wsClose(){wsOpen=false;if(wsShop){wsShop.tab=0;shopOpen=wsShop;wsShop=null}}
//@ ATT wt3ifk
const ATT={scope:{slot:'optic',name:'Optic Scope',desc:'view x1.4',price:40,zoom:1.4},tele:{slot:'optic',name:'Telescopic Sight',desc:'view x1.8',price:90,zoom:1.8},
comp:{slot:'muzzle',name:'Compensator',desc:'-40% spread',price:45},sil:{slot:'muzzle',name:'Silencer',desc:'quiet shots',price:60},drum:{slot:'mag',name:'Drum Magazine',desc:'+50% rounds',price:50}};
//@ ATTO k5gkr4
const ATTO=['laser','scope','tele','comp','sil','drum'];
//@ ATTO+1 a7lmos
ATT.laser={slot:'laser',name:'Laser Sight',desc:'-25% spread',price:120};
//@ attOf wel5ti
function attOf(it){return it&&it.att||{}}
//@ magCap zs2hfx
function magCap(it){const W=WEAP[it.id];return W.mag?Math.round(W.mag*(attOf(it).mag?1.5:1)):0}
//@ GFC 3gsmf9
const GFC=new Map();
//@ drawGrid 12hgl8y
function drawGrid(gr,x,y,s){for(let gy=0;gy<gr.length;gy++)for(let gx=6;gx<gr[gy].length;gx++){const ch=gr[gy][gx];if(ch!=='.')R(g,x+(gx-6)*s,y+gy*s,s,s,ACOL[ch])}}
//@ LAKEX pmj43n
const LAKEX=480*T,HANG=1024*T,PW=13;
//@ PLP0 1zne1o
const PLP0={};
//@ PTYPES cdrnoi
const PTYPES={
moi:{n:'Moineau Trainer',d:'Slow, patient, forgiving',hp:300,T0:42,max:340,vs:160,H0:1600,sp:2.2,turn:1.8,dmg:14,guns:1,price:12000,pal:PLP0,opt:{trn:1}},
bat:{n:'Chauve-Souris',d:'Stealth fighter, twin rockets',hp:400,T0:235,max:620,vs:168,H0:4800,sp:.7,turn:2.6,dmg:20,guns:1,price:480000,pal:'PLP',opt:{bat:1,rockets:1}},
lib:{n:'Libellule Racer',d:'Needle racer. Fast, fragile',hp:260,T0:185,max:680,vs:192,H0:3500,sp:.9,turn:2.7,dmg:15,guns:1,price:270000,pal:PLP0,opt:{mono:1,stripe:'#f0e6d0'}},
hir:{n:'Hirondelle Triplane',d:'Three blades. Turns tightest',hp:420,T0:118,max:430,vs:118,H0:3000,sp:1,turn:3.3,dmg:20,guns:1,price:160000,pal:PLP0,opt:{tri:1}},
hyd:{n:'Héron Flying Boat',d:'Lands and floats on water',hp:520,T0:60,max:370,vs:148,H0:2150,sp:1.6,turn:2,dmg:20,guns:1,price:65000,pal:PLP0,opt:{boat:1,stripe:'#2a5a8a'}},
bou:{n:'Bourdon Heavy Bomber',d:'Armoured, two guns',hp:800,T0:84,max:390,vs:172,H0:2500,sp:1.8,turn:1.7,dmg:25,guns:2,price:105000,pal:PLP0,opt:{bi:1,steam:1,twin:1}},
hov:{n:'Frelon Hoverjet',d:'Skims ground and water',hp:480,thr:250,max:430,turn:2.2,cd:.1,dmg:20,guns:1,price:45000,pal:PLP0,opt:{hov:1}}};
//@ PMET xjvyi7
const PMET=2,AHS=8500/PMET,SKYTOP=12500,PGE=80,altOf=y=>GY*T-PW-y,airD=h=>Math.exp(-Math.max(0,h)/AHS);
//@ UPA 15pcnf7
const UPA={t:{n:'Turbo',tn:['none','Basic turbo','Big turbo','Twin turbo'],m:[1,1.1,1.265,1.518],pc:['+10%','+15%','+20%'],kg:[0,.03,.06,.1],pr:[3000,8000,20000],u:'ACCELERATION',sc:[1,.95,.9,.82]},
l:{n:'Wings',tn:['standard','Long wings','Slotted wings','Glass fibre wings'],m:[1,.95,.874,.778],pc:['BETTER','BETTER','BEST'],kg:[0,.012,.022,.01],pr:[4000,10000,26000],u:'ALTITUDE, SHORTER TAKEOFF'},
g:{n:'Jet nozzle',tn:['standard','Slim nozzle','Race nozzle','Shock nozzle'],m:[1,1.05,1.1235,1.2359],pc:['+5%','+7%','+10%'],kg:[0,.01,.02,.035],pr:[3500,9000,23000],u:'TOP SPEED'},
b:{n:'Brakes',tn:['standard','Disc brakes','Double discs','Carbon brakes'],m:[1,1.1,1.265,1.518],pc:['+10%','+15%','+20%'],kg:[0,.008,.015,.005],pr:[2000,5000,13000],u:'BRAKING'},
w:{n:'Tires',tn:['cheap','Runway tires','Soft tires','Jet tires'],m:[1,1.18,1.38,1.64],pc:['+18%','+17%','+19%'],kg:[0,.004,.008,.012],pr:[1500,4000,11000],u:'GRIP, SAFER LANDINGS'},
f:{n:'Fuel tank',tn:['standard','Large tank','Long range tank','Ocean tank'],m:[1,1.5,2.1,3],pc:['+50%','+40%','+43%'],pr:[1500,4000,10000],u:'FUEL, BUT HEAVIER'}},UPAK=['t','l','g','b','w','f'];
//@ PKG 76o7fc
const PKG={moi:[640,60,.24],hov:[900,70,.36],hyd:[1900,140,.52],bou:[3800,220,.85],hir:[1300,110,.5],lib:[1100,120,.7],bat:[4200,260,1.25]};
//@ PKG+1 iv6cws
for(const k in PKG)[PTYPES[k].kg,PTYPES[k].tank,PTYPES[k].use]=PKG[k];
//@ planeTank u7z99s
function planeTank(k,f){return Math.round(PTYPES[k].tank*TKM[f??PUP[k].f])}
//@ planeKg 1m0bo0g
function planeKg(k,u,q=10){const P=PTYPES[k],cap=planeTank(k,u.f);let w=P.kg+(cap-P.tank)*.8;for(const i of UPAK)w+=P.kg*((UPA[i].kg||[0,0,0,0])[u[i]]);return w-.8*cap*(1-q/10)}
//@ PUP mqewlx
const PUP={};
//@ PUP+1 hmec2d
for(const k in PTYPES)PUP[k]={t:0,l:0,g:0,b:0,w:0,f:0};
//@ PFO 1nyx9rh
const PFO={},PFU={};
//@ PFO+1 12cwsnm
for(const k in PTYPES){PFO[k]=0;PFU[k]=PTYPES[k].tank}
//@ PTYPE 83dsrh
let PTYPE='moi';
//@ OWNED 11pvt26
const OWNED=new Set(['moi','hov']);
//@ PSC im9irk
const PSC={};
//@ pspec 1tco099
function pspec(k,up,fq=10){const q=PTYPES[k]||PTYPES.moi,u=up||PUP[k]||PUP.moi,key=k+UPAK.map(i=>u[i]).join('')+'.'+fq;if(PSC[key])return PSC[key];const kg=planeKg(PTYPES[k]?k:'moi',u,fq),w=kg/q.kg,wt=w**-.3;
if(q.opt.hov)return PSC[key]={...q,kg,thr:q.thr*UPA.t.m[u.t]/w,max:q.max*UPA.g.m[u.g]*wt,br:0};
const wf=UPA.l.m[u.l]*Math.sqrt(w),max=q.max*UPA.g.m[u.g]*wt,T0=q.T0/w,r=Math.min(.98,Math.exp(-.9*q.H0/AHS)*wf*wf),x=(1-Math.sqrt(1-r*r))/r,vmd=max*Math.sqrt(x),cd=T0/(max*max*(1+x*x));
return PSC[key]={...q,kg,max,vs:q.vs*wf,T0:T0*UPA.t.m[u.t],sc:UPA.t.sc[u.t],tk:u.t,cd,ci:cd*vmd**4,mb:vmd/(q.vs*wf),br:95*UPA.b.m[u.b]/Math.sqrt(w),gb:104*UPA.w.m[u.w],hard:150*(1+(UPA.w.m[u.w]-1)*.7)}}
//@ thrAt bq5zv3
const thrAt=(S,rho)=>S.T0*Math.min(1,rho/S.sc)**.9,dragAt=(S,rho,s)=>S.cd*rho*s*s+S.ci/(rho*s*s);
//@ PSM 1ggbbf3
const PSM={},CLMIN=5;
//@ planeSim 97ldj2
function planeSim(k,up){const S=pspec(k,up),key=k+UPAK.map(i=>(up||PUP[k])[i]).join('');if(PSM[key])return PSM[key];if(S.opt.hov)return PSM[key]={hov:1,top:S.max,to:0,run:0,sec:0,ceil:0,t100:100/(S.thr-40),kg:S.kg,tank:planeTank(k,(up||PUP[k]).f)};
let v=0,x=0,s=0,th=0;while(v<S.vs*TKO&&s<90){th=Math.min(1,th+1/60/S.sp);v+=(S.T0*th-S.cd*v*v-6)/60;x+=v/60;s+=1/60}
let h=0;for(;h<SKYTOP;h+=10){const rho=airD(h),v=S.vs/Math.sqrt(rho)*Math.max(1.17,S.mb*.86+.05);if(v*(thrAt(S,rho)*(1+GUP)-S.cd/(1+GUP)*rho*v*v-S.ci/(rho*v*v))/PGE<CLMIN)break}
let t1=0,v1=0,q1=0;while(v1<100&&t1<60){q1=Math.min(1,q1+1/60/S.sp);v1+=(S.T0*q1-S.cd*v1*v1-6)/60;t1+=1/60}
return PSM[key]={top:S.max*(1+GUP),to:S.vs*TKO,run:x*PMET,sec:s,ceil:h*PMET,t100:t1,brk:S.vs*S.vs/2/(Math.min(S.br,S.gb)+6)*PMET,kg:S.kg,tank:planeTank(k,(up||PUP[k]).f)}}
//@ FSP bmuepu
const FSP={perch:{n:'Perche',lo:15,hi:38,k:1.25,ppk:6,c:['#6a7a3a','#d8b850','#d05020'],w:{h:30,l:22,r:4},pow:.9,jit:.5},
roach:{n:'Gardon',lo:14,hi:32,k:1.1,ppk:3,c:['#7a8a90','#d0d8d8','#c03020'],w:{h:24,l:10,r:6},pow:.6,jit:.35},
bream:{n:'Brème',lo:28,hi:62,k:1.6,ppk:2,c:['#7a6a3a','#c8b080','#5a4a28'],w:{h:14,l:6},pow:.8,jit:.3},
tench:{n:'Tanche',lo:24,hi:52,k:1.5,ppk:4,c:['#3a5a2a','#9aa848','#c06020'],w:{h:10,l:3},pow:.9,jit:.3},
carp:{n:'Carpe',lo:40,hi:92,k:1.7,ppk:3,c:['#8a6a2a','#e0b858','#6a4018'],w:{h:9,l:4},pow:1.4,jit:.35},
fera:{n:'Féra',lo:30,hi:56,k:1.0,ppk:9,c:['#8a9aa8','#e8eef4','#5a6a78'],w:{l:20,d:16},pow:1,jit:.55},
trout:{n:'Truite lacustre',lo:35,hi:85,k:1.15,ppk:10,c:['#6a6a5a','#e0d0a8','#a02a20'],w:{l:8,d:12,r:20},pow:1.5,jit:.75},
char:{n:'Omble chevalier',lo:30,hi:62,k:1.1,ppk:14,c:['#4a5a6a','#e87a44','#f0e0c0'],w:{d:12},pow:1.3,jit:.7},
pike:{n:'Brochet',lo:50,hi:125,k:.75,ppk:5,c:['#4a6a3a','#d0d888','#2a3a20'],w:{h:5,l:8,d:4},pow:1.7,jit:.85},
burbot:{n:'Lotte',lo:30,hi:72,k:.9,ppk:8,c:['#5a4a2a','#b0985e','#3a2a18'],w:{d:9},pow:1.1,jit:.4},
eel:{n:'Anguille',lo:50,hi:105,k:.25,ppk:12,c:['#3a3a2a','#9a9a62','#22221a'],w:{h:3,r:12},pow:1.2,jit:.95,eel:1},
grayling:{n:'Ombre',lo:28,hi:50,k:1.0,ppk:11,c:['#6a7088','#c8d0e0','#8a3a6a'],w:{r:12},pow:1,jit:.6},
silure:{n:'Silure',lo:90,hi:220,k:.9,ppk:4,c:['#3a3a34','#8a8a78','#1e1e1a'],w:{d:2,h:1},pow:2.3,jit:.5},
gold:{n:'Perche dorée',lo:20,hi:40,k:1.25,ppk:60,c:['#e8b020','#fff080','#c03020'],w:{l:1,h:.5},pow:1.3,jit:1},
boot:{n:'Vieille botte',lo:28,hi:30,k:.4,ppk:1,c:['#3a2a1e','#5a4030','#2a1e14'],w:{h:2,l:1,r:1},pow:.3,jit:.05,junk:1}};
//@ fishPrice 1ecwjf6
const fishPrice=f=>Math.max(1,Math.round(f.kg*FSP[f.sp].ppk));
//@ drawFishIcon 1ou5t5g
function drawFishIcon(c,sp,cx,cy,len){const q=FSP[sp],L=Math.round(len),x0=Math.round(cx-L/2),y0=Math.round(cy);
if(sp==='boot'){R(c,x0+2,y0-6,5,8,q.c[0]);R(c,x0+2,y0+1,L-3,4,q.c[0]);R(c,x0+2,y0+4,L-3,1,q.c[2]);R(c,x0+3,y0-6,1,7,q.c[1]);return}
const hf=q.eel?.09:sp==='pike'?.15:sp==='bream'||sp==='carp'?.27:.21;
for(let i=0;i<L;i++){const u=i/L,h=Math.max(1,Math.round(Math.pow(Math.sin(Math.PI*Math.min(1,u*1.15)),.75)*L*hf));R(c,x0+i,y0-h,1,h*2+1,'#141014');if(h>1){R(c,x0+i,y0-h+1,1,h,q.c[0]);R(c,x0+i,y0+1,1,h-1,q.c[1])}else R(c,x0+i,y0,1,1,q.c[0])}
const th=Math.max(2,Math.round(L*.16));for(let j=0;j<=th;j++){R(c,x0-j-1,y0-j,1,j*2+1,'#141014');if(j<th)R(c,x0-j-1,y0-j+1,1,Math.max(1,j*2-1),q.c[2])}
R(c,x0+L-Math.max(3,L*.18|0),y0-1,1,1,'#ffffff');if(L>12)R(c,x0+(L*.35|0),y0-Math.round(L*hf)-1,Math.max(2,L*.25|0),1,q.c[2])}
//@ TKO 1unnxkq
const TKO=1.07*1.5,GUP=.15,HGV=50;
//@ paintHover 8fmq8p
function paintHover(c,P,o,k){const {Q,L,hull,blade,noz,cockpit,can}=k,rp=P.ramp,OL='#07070f',on=o.pv>1;
blade([[-20,-5],[-29,-16],[-36,-17],[-33,-3]],2,P.nc,1,2);blade([[-14,-5],[-21,-12],[-26,-12],[-23,-4]],3,P.nc2,1,2);
hull([[-34,-4],[-22,-6],[-4,-7],[12,-6],[22,-2],[28,1]],[[-34,3],[-24,5],[0,6],[18,6],[28,3]],8);can(-5,20,-5,10);
for(let x=-30;x<25;x++)Q(x,2,1,1,P.nc);for(let i=0;i<4;i++){L(-26+i*5,-3,-29+i*5,1,i%2?OL:P.nc);L(-25+i*5,-3,-28+i*5,1,i%2?OL:P.nc)}Q(19,-1,6,1,'#ffffff');Q(20,0,6,1,P.nc2);
for(const px of [-21,11]){Q(px-8,3,17,7,OL);Q(px-7,4,15,5,rp[2]);Q(px-7,4,15,1,rp[0]);Q(px-7,8,15,1,rp[4]);Q(px-5,6,11,1,rp[4]);for(let i=0;i<3;i++)Q(px-4+i*4,6,2,1,P.nc2);Q(px-6,10,13,2,OL);Q(px-5,10,11,1,on?'#e0fbff':rp[3]);Q(px-4,11,9,1,on?P.nc2:'#24304a')}
Q(-9,5,8,3,OL);Q(-8,5,6,2,rp[3]);noz(-34,0,3);if(!on){Q(-26,12,10,1,OL);Q(6,12,10,1,OL)}
if(o.hit>0){c.globalCompositeOperation='source-atop';c.globalAlpha=.6;c.fillStyle='#ffffff';c.fillRect(0,0,96,56);c.globalAlpha=1;c.globalCompositeOperation='source-over'}}
//@ HRAMP le0tm1
const HRAMP=['#9293b4','#74759a','#5a5b7e','#42435f','#2d2e42','#1d1e2c'],tintR=(k,rgb)=>HRAMP.map(h=>{const n=parseInt(h.slice(1),16);return '#'+((1<<24)|(Math.min(255,(n>>16)*(1-k)+rgb[0]*k*((n>>16)/120))<<16)|(Math.min(255,((n>>8)&255)*(1-k)+rgb[1]*k*(((n>>8)&255)/120))<<8)|Math.min(255,(n&255)*(1-k)+rgb[2]*k*((n&255)/140))).toString(16).slice(1)});
//@ PLP 1b45wjo
const PLP={nc:'#8f5cff',nc2:'#38e8ff',ramp:HRAMP},POLP={nc:'#3a8cff',nc2:'#ff3050',ramp:tintR(.45,[60,80,150])};
//@ palFill xyy1qg
const palFill=P=>Object.assign(P,{body:P.ramp[2],hi:P.ramp[0],lo:P.ramp[5],wing:P.ramp[1],wlo:P.ramp[3],acc:P.nc,str:P.nc2});
//@ palFill+1 1rb716p
palFill(PLP);
//@ palFill+2 tdns32
palFill(POLP);
//@ palFill+3 ui9b5q
for(const [k,nc,nc2,tk,rgb] of [['moi','#ff7a4a','#ffd98a',.4,[128,96,84]],['lib','#ff3fb4','#ffffff',.3,[120,40,90]],['hir','#38e8ff','#8f5cff',.3,[40,100,120]],['hyd','#2affc0','#38e8ff',.35,[90,110,120]],['bou','#ffa83a','#ff3f5a',.35,[90,84,70]],['hov','#ffe14a','#38e8ff',.3,[92,86,80]]])PTYPES[k].pal=palFill({nc,nc2,ramp:tintR(tk,rgb)});
//@ itp o9d171
const itp=(pts,x)=>{for(let i=0;i+1<pts.length;i++)if(x<=pts[i+1][0]){const [a,ya]=pts[i],[b,yb]=pts[i+1];return ya+(yb-ya)*(x-a)/((b-a)||1)}return pts[pts.length-1][1]};
//@ paintPlane 1tzy70y
function paintPlane(c,P,o){c.clearRect(0,0,96,56);const cx=48,cy=28,rp=P.ramp,OL='#07070f',Q=(x,y,w,h,col)=>R(c,cx+x,cy+y,w,h,col),L=(x0,y0,x1,y1,col)=>{const n=Math.max(Math.abs(x1-x0),Math.abs(y1-y0))|0||1;for(let i=0;i<=n;i++)Q(Math.round(x0+(x1-x0)*i/n),Math.round(y0+(y1-y0)*i/n),1,1,col)};
// shaded hull between a top and a bottom outline
const hull=(top,bot,pn=9)=>{const a=top[0][0],b=top[top.length-1][0];for(let x=a;x<=b;x++){const y0=Math.round(itp(top,x)),y1=Math.round(itp(bot,x));Q(x,y0-1,1,y1-y0+3,OL)}Q(a-1,Math.round(top[0][1]),1,Math.round(bot[0][1]-top[0][1])+1,OL);
for(let x=a;x<=b;x++){const y0=Math.round(itp(top,x)),y1=Math.round(itp(bot,x)),H=Math.max(1,y1-y0);for(let y=y0;y<=y1;y++){let v=Math.floor((y-y0)/H*4.4+.6+((x+y)&1?.16:-.16));if(y===y0)v=0;let col=rp[clamp(v,0,5)];if((x+(y>>1)+90)%pn===0&&y>y0)col=rp[clamp(v+1,0,5)];Q(x,y,1,1,col)}}};
// flat blade (wing, fin): filled polygon with a lit upper edge and a neon trailing edge
const blade=(pts,v,nc,e0,e1)=>{const ys=pts.map(p=>p[1]),y0=Math.floor(Math.min(...ys)),y1=Math.ceil(Math.max(...ys));for(let y=y0;y<=y1;y++){const xs=[];for(let i=0;i<pts.length;i++){const [ax,ay]=pts[i],[bx,by]=pts[(i+1)%pts.length];if((ay<=y&&by>y)||(by<=y&&ay>y))xs.push(ax+(bx-ax)*(y-ay)/(by-ay))}xs.sort((a,b)=>a-b);for(let i=0;i+1<xs.length;i+=2){const xa=Math.round(xs[i]),xb=Math.round(xs[i+1]);Q(xa-1,y,xb-xa+2,1,OL);if(xb>xa)Q(xa,y,xb-xa,1,rp[clamp(v+((y-y0)>(y1-y0)*.5?1:0),0,5)]);if((xb-xa)>8)Q(xa+((xb-xa)>>1),y,1,1,rp[clamp(v+2,0,5)])}}L(...pts[e0],...pts[e1],nc);const p0=pts[e0],pz=pts[(e0+pts.length-1)%pts.length];if(Math.abs(p0[1]-pz[1])>3)L(...pz,...p0,rp[0])};
const noz=(x,y,h)=>{Q(x-3,y-h-1,5,h*2+3,OL);Q(x-2,y-h,3,h*2+1,rp[4]);Q(x-2,y-h,1,h*2+1,rp[2]);Q(x-3,y-h+1,1,h*2-1,o.pv>0?'#e0f8ff':P.nc)};
const cockpit=(x,y,w,h)=>{const up=i=>Math.round(y-h*Math.pow(Math.sin(Math.PI*Math.min(1,.12+.88*Math.pow((i+.5)/w,.82))),.55));for(let i=0;i<w;i++){const t2=up(i);if(t2>=y)continue;Q(x+i,t2-1,1,y-t2+2,OL);Q(x+i,t2,1,y-t2+1,'#142a44');if(o.pilot){const hx=i-1,hy=t2-(y-10);if(hx>=0&&hx<14){const sy=Math.max(0,hy);if(sy<11)c.drawImage(o.pilot,4+hx,3+sy,1,11-sy,cx+x+i,cy+y-10+sy,1,11-sy)}}c.globalAlpha=.2;Q(x+i,t2,1,y-t2+1,'#4ac0f0');c.globalAlpha=1;Q(x+i,t2,1,1,'#a8ecff');Q(x+i,y+1,1,1,P.nc)}for(let i=0;i<4;i++)Q(x+w-5+i,y-h+5+i,1,2,'#d8f8ff')};
// ----- jets: far wing and fin first, then the hull, glass, intakes, the near wing, and the wheels under the middle of the weight and the nose
const gdn=o.gr==null?(o.fly?0:1):o.gr;
const gear=(nx,mx,ny,my)=>{for(const [x,y,big] of [[nx,ny,0],[mx,my,1]]){const k=clamp(gdn,0,1);if(k<.04){Q(x-5,y,9,1,OL);continue}const a=(1-k)*1.5,l=10-y,ex=Math.round(x-Math.sin(a)*l),ey=Math.round(y+Math.cos(a)*l);L(x,y,ex,ey,rp[1]);L(x+1,y,ex+1,ey,rp[3]);if(k>.6)Q(x-4,y,3,3,rp[3]);for(const w of big?[-2,3]:[0]){Q(ex+w-2,ey-1,5,3,OL);Q(ex+w-1,ey-2,3,5,OL);Q(ex+w-1,ey-1,3,3,'#2a2c3e');Q(ex+w,ey,1,1,P.nc)}}};
// low glass with a pilot in a helmet who looks where the plane flies
const can=(x0,x1,y,h,hx)=>{const pr=[[0,.2],[.3,.92],[.48,1],[.62,.9],[1,0]],w=x1-x0,top=i=>Math.round(y-h*itp(pr,(i+.5)/w));for(let i=0;i<w;i++){const a=top(i);Q(x0+i,a-1,1,y-a+2,OL)}for(let i=0;i<w;i++){const a=top(i);if(a>y)continue;for(let q=a;q<=y;q++)Q(x0+i,q,1,1,q-a<2?'#1d4a68':'#10273f')}
if(o.pilot){const X=hx??x0+Math.round(w*.42),Y=y-4;Q(X-3,Y+2,8,3,'#1a1c2c');Q(X-3,Y-2,7,5,OL);Q(X-2,Y-3,5,1,OL);Q(X-2,Y-2,5,4,'#4a4e70');Q(X-2,Y-2,4,1,'#9aa0c8');Q(X,Y-1,4,2,P.nc2);Q(X+2,Y-1,2,1,'#ffffff')}
for(let i=0;i<w;i++){const a=top(i);if(a>y)continue;Q(x0+i,a,1,1,i>w*.55?'#c8f6ff':'#5ab4d8')}Q(x0+Math.round(w*.3),top(Math.round(w*.3)),1,y-top(Math.round(w*.3)),rp[3]);for(let i=0;i<3;i++)Q(x0+Math.round(w*.62)+i,top(Math.round(w*.62)+i)+1,1,2,'#8fe0f8');Q(x0,y+1,w,1,P.nc)};
// air intake: a box on the side of the hull with a dark mouth and a lit lip
const intake=(x,y,l,h)=>{Q(x-l,y-1,l+2,h+2,OL);for(let i=0;i<l;i++){const c=Math.round((1-i/l)*h*.35*(i<l*.4?1:0));for(let q=c;q<h;q++)Q(x-l+i,y+q,1,1,rp[q===c?1:q<h*.5?2:3])}Q(x-3,y,3,h,'#05050b');Q(x,y-1,1,h+2,P.nc);Q(x-5,y,1,h,rp[4])};
// nozzle: ring, petals and the glow inside
const jnoz=(x,y,h)=>{Q(x-5,y-h-1,8,h*2+3,OL);for(let q=-h;q<=h;q++){Q(x-1,y+q,3,1,rp[q<0?2:4]);Q(x-4,y+q,3,1,(q+h)%3===0?OL:rp[q<0?3:5])}Q(x+1,y-h,1,h*2+1,rp[1]);Q(x-5,y-h+1,1,h*2-1,o.pv>0?'#e0f8ff':P.nc);if(h>1)Q(x-4,y-h+2,1,h*2-3,o.pv>0?'#8fd8ff':shade(P.nc,-60))};
const slits=(x,y,n)=>{for(let i=0;i<n;i++){Q(x+i*3,y,2,3,OL);Q(x+i*3,y+1,1,1,P.nc2)}},eye=(x,y)=>{Q(x-1,y-1,5,3,OL);Q(x,y,3,1,P.nc2);Q(x+2,y,1,1,'#ffffff')},edge=(pts,c)=>{for(let i=0;i+1<pts.length;i++)L(...pts[i],...pts[i+1],c)};
const chev=(x,y,n)=>{for(let i=0;i<n;i++)for(let q=0;q<4;q++)Q(x+i*4+(q<2?q:3-q),y+q,2,1,i%2?OL:P.nc2)};
if(o.hov)return paintHover(c,P,o,{Q,L,hull,blade,noz,cockpit,can,jnoz});
if(o.reb)return paintRebel(c,P,o,{Q,L,hull,blade,can,intake,jnoz,eye});
const f=o.flap||0;
if(o.bat){// stealth fighter: a flat arrowhead, two canted fins, rockets in the belly
blade([[4,-2],[-16,-11],[-26,-12],[-20,-7],[-24,-2]],4,P.nc,1,2);blade([[-18,-4],[-27,-14],[-32,-14],[-31,-3]],4,P.nc,1,2);gear(15,-11,4,5);
hull([[-33,-2],[-22,-5],[-6,-6],[8,-5],[20,-2],[34,1]],[[-33,3],[-20,5],[0,6],[14,4],[24,3],[34,2]],12);can(-2,20,-5,8);blade([[-14,-4],[-25,-17],[-32,-17],[-33,-2]],2,P.nc,1,2);
intake(5,-2,20,4);{const w=[[9,2],[-13,11+f],[-20,11+f],[-23,7+f*.6],[-28,11+f],[-35,11+f],[-30,3]];blade(w,2,P.nc,1,2);edge(w.slice(1,6),P.nc);L(4,3,-14,9,rp[0])}
Q(-12,6,16,3,OL);Q(-11,6,13,1,rp[3]);Q(2,6,3,2,'#ff3f5a');Q(5,6,1,1,'#ffb0b8');jnoz(-34,0,2);for(let x=12;x<32;x++)if(x%5)Q(x,1,1,1,P.nc2);eye(26,0)}
else if(o.trn){// trainer: short, honest jet with a cropped delta
blade([[2,-3],[-12,-11],[-20,-11],[-16,-3]],4,P.nc,1,2);blade([[-20,-4],[-28,-13],[-33,-13],[-31,-3]],4,P.nc,1,2);gear(16,-9,5,6);
hull([[-32,-3],[-24,-5],[-12,-7],[2,-6],[14,-5],[23,-2],[31,1]],[[-32,3],[-22,5],[-8,6],[8,6],[18,5],[26,3],[31,2]],10);can(-5,19,-5,9);blade([[-15,-4],[-26,-18],[-33,-18],[-32,-2]],2,P.nc,1,2);L(-17,-5,-27,-17,rp[0]);
intake(6,-2,18,6);{const w=[[1,4],[-16,11+f*.5],[-25,11+f*.5],[-22,4]];blade(w,2,P.nc,1,2);L(-3,5,-18,10,rp[0]);edge(w.slice(2),P.nc2)}
slits(-28,-2,4);chev(9,0,2);jnoz(-33,0,3);for(let x=18;x<29;x++)Q(x,2,1,1,P.nc);eye(23,0);Q(31,1,5,1,rp[1]);Q(-13,-9,1,3,OL);Q(-13,-10,1,1,'#ff3050')}
else if(o.mono){// racer: a needle with the wing far back, small canards and one big engine
blade([[-8,-2],[-22,-9],[-29,-9],[-26,-2]],4,P.nc,1,2);gear(17,-12,3,4);
hull([[-34,-3],[-24,-5],[-10,-5],[4,-4],[16,-2],[30,0],[38,1]],[[-34,3],[-22,4],[-4,4],[14,4],[28,2],[38,2]],13);can(-6,16,-4,7);blade([[-18,-4],[-29,-16],[-35,-16],[-34,-3]],1,P.nc,1,2);L(-20,-5,-30,-15,'#ffffff');
intake(-2,-1,14,5);{const w=[[-4,2],[-23,10+f],[-32,10+f],[-28,2]];blade(w,2,P.nc,1,2);edge(w.slice(2),'#ffffff');L(-8,4,-24,9,rp[0])}{const w=[[20,1],[12,6],[7,6],[12,1]];blade(w,2,P.nc,1,2)}
for(let x=1;x<34;x++)Q(x,0,1,1,x%6?P.nc:'#ffffff');jnoz(-35,0,3);slits(-30,-1,3)}
else if(o.tri){// three pairs of wings one behind the other: canards, forward-swept main wing, tail
blade([[-12,-3],[-2,-11],[-8,-12],[-22,-3]],4,P.nc,1,2);blade([[-22,-3],[-31,-10],[-36,-10],[-32,-3]],4,P.nc,1,2);gear(16,-9,4,5);
hull([[-33,-3],[-22,-5],[-8,-6],[4,-6],[16,-4],[25,-1],[31,1]],[[-33,3],[-20,5],[0,6],[14,5],[24,3],[31,2]],9);can(-3,18,-5,9);blade([[-17,-4],[-27,-18],[-34,-18],[-33,-2]],2,P.nc,1,2);edge([[-20,-8],[-33,-8]],P.nc2);
intake(3,-2,13,5);{const w=[[-9,3],[2,11+f],[-5,12+f],[-20,3]];blade(w,2,P.nc,1,2);L(-9,4,1,10,rp[0]);edge(w.slice(2),P.nc2)}{const w=[[21,1],[12,6-f*.5],[7,6-f*.5],[12,1]];blade(w,1,P.nc,1,2)}{const w=[[-23,1],[-33,7+f],[-38,7+f],[-32,1]];blade(w,2,P.nc,1,2)}
jnoz(-33,-1,2);for(let x=4;x<28;x++)if(x%4)Q(x,-1,1,1,P.nc);eye(24,0)}
else if(o.boat){// flying boat: stepped hull that floats, engine high above the spray, floats under the wing tips
blade([[2,-6],[-12,-14],[-20,-14],[-14,-6]],4,P.nc,1,2);gear(15,-13,6,7);
hull([[-35,-5],[-22,-6],[-6,-7],[8,-6],[18,-3],[29,1]],[[-35,-1],[-24,4],[-15,9],[-2,10],[12,9],[22,6],[29,2]],10);can(1,21,-5,9);blade([[-18,-5],[-29,-18],[-36,-18],[-35,-3]],2,P.nc,1,2);blade([[-28,-14],[-36,-11],[-42,-11],[-36,-15]],2,P.nc2,1,2);
Q(-11,-12,4,6,OL);Q(-10,-12,2,6,rp[2]);Q(-22,-18,20,8,OL);for(let q=0;q<6;q++)Q(-21,-17+q,18,1,rp[[0,1,2,3,4,5][q]]);Q(-4,-17,2,6,'#05050b');Q(-2,-18,1,8,P.nc);Q(-23,-16,1,4,o.pv>0?'#e0f8ff':P.nc);Q(-18,-15,10,1,P.nc2);
for(let x=-26;x<24;x++)Q(x,2,1,1,P.nc);for(let x=-14;x<=10;x++)Q(x,8,1,1,x%4?P.nc2:'#ffffff');{const w=[[2,-4],[-14,3+f],[-23,3+f],[-16,-4]];blade(w,2,P.nc,1,2);L(-2,-3,-15,2,rp[0]);Q(-19,4,1,2,rp[1]);Q(-25,6,13,3,OL);Q(-24,6,11,1,rp[1]);Q(-24,7,11,1,P.nc)}
for(const px of [-31,-28]){Q(px,-3,2,2,'#ffe2a8')}eye(23,0)}
else{// heavy bomber and police gunship: deep hull, engines under the wings, guns in the chin
blade([[4,-4],[-12,-13],[-22,-13],[-16,-4]],4,P.nc,1,2);gear(17,-6,6,7);
hull([[-35,-5],[-22,-7],[-4,-8],[10,-7],[20,-3],[28,1]],[[-35,1],[-24,5],[-8,8],[8,8],[20,6],[28,3]],8);can(3,21,-6,8);blade([[-18,-6],[-29,-19],[-36,-19],[-35,-3]],2,P.nc,1,2);blade([[-24,-3],[-34,2+f],[-40,2+f],[-34,-3]],1,P.nc,1,2);
for(let x=-22;x<22;x++)Q(x,4,1,1,P.nc);{const w=[[6,-1],[-14,6+f*.5],[-25,6+f*.5],[-15,-1]];blade(w,2,P.nc2,1,2);L(2,0,-14,5,rp[0])}
Q(-24,5,23,7,OL);for(let q=0;q<5;q++)Q(-23,6+q,21,1,rp[q+1>5?5:q+(q>0?1:0)]);Q(-3,6,2,5,'#05050b');Q(-1,5,1,7,P.nc);Q(-25,7,1,3,o.pv>0?'#e0f8ff':P.nc);Q(-19,8,12,1,P.nc);jnoz(-35,-2,2);
Q(14,6,13,3,OL);Q(15,7,11,1,rp[1]);if(o.twin){Q(12,9,12,2,OL);Q(13,9,10,1,rp[2]);Q(-13,-12,8,4,OL);Q(-12,-11,6,3,rp[2]);Q(-12,-11,6,1,rp[0]);Q(-6,-11,9,1,rp[1]);chev(-32,-3,2)}eye(22,0);
if(o.police){Q(-9,-10,8,3,OL);Q(-8,-10,3,2,(t*4|0)%2?'#ff3050':'#401020');Q(-4,-10,3,2,(t*4|0)%2?'#102040':'#4a9aff');Q(-20,-1,16,2,'#e8ecff')}}
if(o.hit>0){c.globalCompositeOperation='source-atop';c.globalAlpha=.6;c.fillStyle='#ffffff';c.fillRect(0,0,96,56);c.globalAlpha=1;c.globalCompositeOperation='source-over'}}
//@ ASH 12ia2uu
const ASH={"big":{"w":501,"h":133,"pad":16,"sc":1,"E":[[174,100,9],[366,98,9],[496,76,8]],"N":[[264,2],[302,12],[490,46],[490,106]],"src":"data:image/png;base64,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","top":[112,29,29,28,28,28,28,28,28,28,28,28,28,28,28,28,27,27,27,27,27,27,27,27,27,27,27,27,26,26,26,26,26,26,26,26,26,26,26,26,25,25,25,25,25,25,25,25,25,25,25,25,24,24,24,24,24,24,24,24,24,24,24,24,23,23,23,23,23,23,23,23,23,23,23,23,22,22,22,22,22,22,22,22,22,22,22,21,21,21,21,21,21,21,21,21,21,21,21,20,20,20,20,20,20,20,20,20,20,20,20,19,19,19,19,19,19,19,19,19,19,19,19,18,18,18,18,18,18,18,18,18,18,18,18,17,17,17,17,17,17,17,17,17,17,17,17,16,16,16,16,16,16,16,16,16,16,17,17,17,17,17,17,17,17,18,18,18,18,18,18,18,18,19,19,19,19,19,19,19,19,20,20,20,20,20,20,20,20,20,20,20,21,21,21,21,21,22,22,22,22,22,22,22,22,23,23,23,23,23,23,23,23,24,24,24,24,24,24,24,24,25,25,25,25,25,25,24,24,24,24,23,23,23,22,22,22,22,21]},"mid":{"w":225,"h":70,"pad":16,"sc":0.44,"E":[[78,53,4],[162,52,4],[220,42,4]],"N":[[117,9],[134,12],[217,29],[217,56]],"src":"data:image/png;base64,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"}};
//@ ASH+1 cnuncf
for(const k in ASH){const A=ASH[k],im=new Image();A.c=document.createElement('canvas');A.c.width=A.w;A.c.height=A.h;im.onload=()=>A.c.getContext('2d').drawImage(im,0,0);im.src=A.src}
//@ ASD 1qu0os6
const ASD={big:[250,74],mid:[112,42]};
//@ drawAirship 2kwyfv
function drawAirship(k,x,y,f,hit){const A=ASH[k],[ox,oy]=ASD[k];if(f>0){g.save();g.translate(Math.round(x),0);g.scale(-1,1);g.drawImage(A.c,-ox,Math.round(y)-oy);g.restore()}else g.drawImage(A.c,Math.round(x)-ox,Math.round(y)-oy);
if(hit>0){g.globalAlpha=.4;g.globalCompositeOperation='lighter';drawAirship(k,x,y,f,0);g.globalCompositeOperation='source-over';g.globalAlpha=1}}
//@ paintRebel 1cam3hs
function paintRebel(c,P,o,k){const {Q,L,hull,blade,can,intake,jnoz,eye}=k,rp=P.ramp,OL='#07070f',v=o.reb-1,st='#c8402c',m=['#7c8494','#5a6072','#40465a'];
// a stubby home-built jet: forward-swept wing, big open engine, plates that do not match
blade([[-2,-3],[8,-11],[0,-12],[-16,-4]],4,P.nc,1,2);blade([[-20,-4],[-28,-12],[-33,-12],[-31,-3]],4,P.nc,1,2);
hull([[-32,-4],[-22,-6],[-6,-7],[8,-6],[18,-4],[25,-2],[28,0]],[[-32,4],[-20,6],[-4,7],[12,6],[22,5],[28,3]],8);can(-2,17,-6,8);
blade([[-15,-5],[-24,-19],[-32,-19],[-32,-3]],2,P.nc,1,2);for(let i=0;i<4;i++)L(-21-i,-14+i-1,-31,-14+i-1,st);
const plate=(x,y,w,h,q)=>{Q(x,y,w,h,m[q]);Q(x,y,w,1,m[Math.max(0,q-1)]);Q(x,y+h,w,1,OL);Q(x+w,y,1,h+1,OL);Q(x,y,1,1,'#c8ccd8');Q(x+w-1,y+h-1,1,1,OL)};plate(...[[-19,-3,7,4,0],[-27,-3,6,5,1],[10,-3,6,4,0]][v]);plate(...[[14,1,5,3,1],[-12,-5,6,4,0],[-22,-2,8,4,1]][v]);
for(let i=0;i<3;i++){Q(-29+i*3,-1+(v===1?3:0),2,3,OL);Q(-28+i*3,0+(v===1?3:0),1,1,P.nc)}intake(4,0,14,5);
Q(20,-4,4,8,st);Q(20,-4,4,1,'#f07a5a');Q(20,3,4,1,'#7a2018');Q(27,0,2,3,rp[1]);
{const w=[[-14,4],[3,11],[-5,12],[-23,4]];blade(w,2,P.nc,1,2);L(-13,5,2,11,rp[0]);L(-4,8,-10,9,st);L(-4,9,-11,10,st)}
Q(6,6,17,3,OL);Q(6,7,16,1,m[1]);Q(23,6,3,2,m[0]);Q(9,8,6,3,OL);Q(10,8,4,2,m[2]);jnoz(-33,0,3);L(-31,-5,-24,-7,m[0]);eye(24,-1);
if(o.hit>0){c.globalCompositeOperation='source-atop';c.globalAlpha=.7;c.fillStyle='#ffffff';c.fillRect(0,0,96,56);c.globalAlpha=1;c.globalCompositeOperation='source-over'}}
//@ addTo 14s9omw
function addTo(A,it){for(let i=0;i<A.length&&it.n>0;i++){const q=A[i];if(q&&q.id===it.id&&q.n<MAXS(q.id)){const k=Math.min(it.n,MAXS(q.id)-q.n);q.n+=k;it.n-=k}}for(let i=0;i<A.length&&it.n>0;i++)if(!A[i]){A[i]={...it};it.n=0}return it.n<=0}
//@ gunFit qx27b2
const gunFit=it=>!CB.gun||!it||!!WEAP[it.id].mag||(CB.no=t+1.2,false);
//@ reserveOf 17key69
function reserveOf(type){if(SET.dev)return Infinity;let n=0;for(const q of HB)if(q&&q.id===type)n+=q.n;return n}
//@ aptLights+1 1m0z5t2
Object.assign(WEAP,{grill:{name:'Grilled Fish',grid:["........kkkk.","......kkppppk","......kpwpwpk","......kkppppk","........kkkk."],tonic:1,heal:45,stack:6},
soup:{name:'Fish Soup',grid:["......u.u.u.","......kkkkkk","......kqqqqk","......kkqqkk",".......kkkk."],tonic:1,heal:80,stack:4},
tart:{name:'Apple Tart',grid:["......kkkkkkk","......kryrryk","......kpppppk",".......kkkkk."],tonic:1,heal:60,stack:4}});
//@ RCP 18xedgj
const RCP=[{o:'fondue',need:[['gruyere',2],['bread',1]]},{o:'grill',need:[['F',1]]},{o:'soup',need:[['F',2],['bread',1]]},{o:'tart',need:[['apple',3],['bread',1]]},{o:'hotchoc',need:[['choc',1]]}];
//@ ingN 10va1sr
const ingN=id=>id==='F'?CREEL.length:[...HB,...CS].reduce((a,q)=>a+(q&&q.id===id?q.n:0),0);
//@ ingName 1kd0bt
const ingName=id=>id==='F'?'FISH':WEAP[id].name.toUpperCase().replace('È','E');
//@ ENG 1ac238l
const ENG={pw:0,use:0,r:.15,g:0,s:0,b:0,sl:0,lim:0,lk:0,pop:0};
//@ torq 1lycnvu
const torq=x=>{const p=CSP.M.pk;return x<p?1-.5*((p-x)/p)**1.6:1-.26*((x-p)/(1-p))**2};
//@ TURB xdzrmn
const TURB=[null,[.22,.5,.3],[.42,.72,.75],[.2,.46,.24]];
//@ engBoost 927frg
function engBoost(dt,gas,x){const q=TURB[CSP.tk];if(!q){ENG.b=0;return 1}const to=gas?clamp((x-q[0])/(q[1]-q[0]),0,1):0;ENG.b+=(to-ENG.b)*Math.min(1,dt/(to>ENG.b?q[2]:.16));return 1+(CSP.tb-1)*1.12*ENG.b}
//@ gearPull 1ye6m6b
const gearPull=(g,x,k)=>CSP.A*torq(x)*k*WLV*CSP.f1/CSP.V[g];
//@ shiftTo 1kp34x
function shiftTo(g){if(g===ENG.g)return;if(g>ENG.g&&ENG.b>.5)ENG.pop=.09;ENG.g=g;ENG.s=CSP.sh*(g<ENG.g?.6:1);ENG.b*=.55}
//@ engTick 1w1f5qh
function engTick(dt,v,gas,stop,cr){const F=engTick0(dt,v,gas,stop,cr);ENG.pw=F*Math.max(v,CSP.f0*.3);return F}
//@ engTick0 16s89b9
function engTick0(dt,v,gas,stop,cr){const S=CSP,E=ENG,i=S.M.idle/S.M.red;E.lim=0;E.pop=Math.max(0,E.pop-dt);let x=v/S.V[E.g];
if(E.s>0){E.s=Math.max(0,E.s-dt);engBoost(dt,0,E.r);E.sl*=Math.exp(-9*dt);E.r+=(Math.max(i,x)-E.r)*Math.min(1,dt*13);return 0}
if(cr&&E.g<S.n-1&&v/S.V[E.g+1]>.4&&gearPull(E.g+1,v/S.V[E.g+1],1)>(airDrag(v)+12)*1.25){shiftTo(E.g+1);return 0}
if(gas>.6&&E.g<S.n-1&&x>.965-.02*E.g/S.n){shiftTo(E.g+1);return 0}
if(!(gas>.6)&&E.g<S.n-1&&x>.78&&!stop){shiftTo(E.g+1);return 0}
if(E.g>0&&!cr){const y=v/S.V[E.g-1];if(gas>.6?y<.7&&x<.62:y<(stop?.5:.34)){const g=E.g-1;if(stop){E.g=g;E.s=Math.min(.05,S.sh)}else shiftTo(g);if(gas>.6)return 0;x=v/S.V[E.g]}}
const la=gas>0?i+(.42-i)*gas:i,xx=Math.max(x,la),k=engBoost(dt,gas>.1,E.r);let F=gas>0?gearPull(E.g,Math.min(1,xx),k)*gas:0;
if(F>S.ga){E.lim=1;E.sl+=(clamp((F/S.ga-1)*3.2+.12,0,.55)-E.sl)*Math.min(1,dt*7);F=S.ga*.97}else E.sl*=Math.exp(-6*dt);
const to=Math.min(1.02,Math.max(xx,i)+E.sl*(1-x*.5));E.r+=(to-E.r)*Math.min(1,dt*(x<la?8:22));if(E.r>=1.01&&(t*30|0)%2)E.r=.97;return F}
//@ airDrag vcq7qs
const airDrag=v=>CSP.kd*(v/CSP.vt)**2;
//@ dial qzthl6
function dial(cx,cy,r,u,o){g.save();const A0=Math.PI*.78,A1=Math.PI*2.22,an=u=>A0+(A1-A0)*clamp(u,0,1);
g.globalAlpha=.9;g.fillStyle='#07070f';g.beginPath();g.arc(cx,cy,r+2,0,7);g.fill();g.fillStyle='#0f1024';g.beginPath();g.arc(cx,cy,r,0,7);g.fill();g.globalAlpha=1;
g.lineWidth=1;g.strokeStyle='#8045ff';g.beginPath();g.arc(cx,cy,r+1.5,0,7);g.stroke();
g.lineWidth=2;g.strokeStyle='#262a50';g.beginPath();g.arc(cx,cy,r-2,A0,A1);g.stroke();g.strokeStyle=o.c;g.beginPath();g.arc(cx,cy,r-2,A0,an(u));g.stroke();if(o.red){g.strokeStyle='#ff3040';g.beginPath();g.arc(cx,cy,r-2,an(o.red),A1);g.stroke()}
if(o.cap!=null&&o.cap<.995){const a=an(o.cap);g.strokeStyle='#ffcc30';g.lineWidth=2;g.beginPath();g.moveTo(cx+Math.cos(a)*(r-5),cy+Math.sin(a)*(r-5));g.lineTo(cx+Math.cos(a)*(r+1),cy+Math.sin(a)*(r+1));g.stroke()}
g.lineWidth=.8;g.strokeStyle='#aab4e8';for(let i=0;i<=o.n;i++){const a=an(i/o.n),q=i%(o.m||1)===0?4:2;g.beginPath();g.moveTo(cx+Math.cos(a)*(r-4),cy+Math.sin(a)*(r-4));g.lineTo(cx+Math.cos(a)*(r-4-q),cy+Math.sin(a)*(r-4-q));g.stroke()}
const a=an(u);g.lineWidth=1.6;g.strokeStyle='#ff4a5a';g.beginPath();g.moveTo(cx-Math.cos(a)*3,cy-Math.sin(a)*3);g.lineTo(cx+Math.cos(a)*(r-6),cy+Math.sin(a)*(r-6));g.stroke();g.fillStyle='#e6ecff';g.beginPath();g.arc(cx,cy,1.8,0,7);g.fill();g.restore()}
//@ fuelDial 1ue1sxr
function fuelDial(cx,cy,r,u,L,use,air){const low=u<.15,bl=low&&(t*3|0)%2;dial(cx,cy,r,u,{n:4,m:2,c:low?'#ff3040':'#ffb03a'});g.save();g.lineWidth=2;g.strokeStyle='#ff3040';g.beginPath();g.arc(cx,cy,r-2,Math.PI*.78,Math.PI*(.78+1.44*.15));g.stroke();g.restore();
ptxt(g,'E',cx-r+5,cy+r*.5-1,bl?'#ff3040':'#8f96c8');ptxt(g,'F',cx+r-8,cy+r*.5-1,'#8f96c8');const x=Math.round(cx)-3,y=Math.round(cy-r*.62),c=bl?'#ff3040':'#ffd98a';R(g,x,y,4,6,c);R(g,x+1,y+1,2,2,'#0f1024');R(g,x+5,y+1,1,4,c);R(g,x+4,y+4,2,1,c);
const s=SET.dev?'MAX':Math.ceil(L)+' L';ptxt(g,s,cx-pfw(s)/2,cy+r*.5+1,'#ffffff');if(use==null)return;const w=r*2-6;R(g,cx-w/2-1,cy-r-9,w+2,5,'#07070f');R(g,cx-w/2,cy-r-8,w,3,'#262a50');R(g,cx-w/2,cy-r-8,Math.round(w*clamp(use,0,1)),3,use>.6?'#ff5a3a':use>.25?'#ffb03a':'#2affc0');ptxt(g,'FUEL USE',cx-pfw('FUEL USE')/2,cy-r-16,'#8f96c8')}
//@ KPH q55q1c
const KPH=.45,SBW=88,SBPX=()=>HUDC.width-100,SBPY=()=>HUDC.height-105;
//@ CSHP 1t01huz
const CSHP=[{hd:[-4,5],p:[[-27,-13],[-25,-17],[-14,-19],[-9,-26],[3,-26],[13,-17],[25,-12],[28,-8]],g:[-12,11],h:0},{p:[[-27,-14],[-26,-29],[8,-29],[19,-18],[26,-14],[28,-8]],g:[-2,16],h:7},{p:[[-27,-12],[-26,-17],[-15,-18],[-9,-27],[7,-27],[15,-18],[26,-15],[28,-8]],g:[-12,13],h:0},{p:[[-26,-13],[-24,-20],[-19,-27],[5,-27],[15,-18],[25,-14],[28,-8]],g:[-18,13],h:0},{p:[[-27,-14],[-26,-18],[-17,-19],[-11,-26],[6,-26],[15,-18],[26,-15],[28,-8]],g:[-13,12],h:0,hd:[-2,7]},{p:[[-27,-14],[-26,-18],[-19,-18.4],[-13,-25],[-2,-25],[7,-18],[25,-16.4],[28,-9]],g:[-14,4],h:0,hd:[-8,5]},{p:[[-27,-13],[-25,-17],[-19,-18.6],[-9,-24.4],[1,-24.4],[12,-16.4],[24,-12.5],[28,-7]],g:[-13,10],h:0,b:13.6,hd:[-5,5]},{p:[[-27,-13],[-25,-16.4],[-17,-18],[-8,-23.6],[2,-23.6],[13,-15.4],[25,-11.5],[28,-6.5]],g:[-12,11],h:0,b:13.2,hd:[-4,5]},{p:[[-27,-12],[-26,-15],[-15,-16],[-6,-22.4],[4,-22.4],[15,-14.4],[25,-9.4],[28,-6]],g:[-11,13],h:0,b:12.8,hd:[-1,5]},{p:[[-27,-14],[-27,-33],[-25,-35],[5,-35],[12,-31],[20,-19],[26,-15],[28,-8]],g:[5,15],h:0,hd:[4,6]},{p:[[-27,-14],[-6,-14],[-5.5,-41],[-4,-44],[5,-44],[8,-41],[11.5,-26],[26,-23],[28,-10]],g:[1,9],h:0,b:21,hd:[1,6],hy:28}];
//@ carHt 1oyh6w3
const carHt=c=>{const s=CSHP[(c.st||MYST()).shape];return s.ht||(s.ht=Math.min(...s.p.map(q=>q[1]))*-.8+4)};
//@ SIMC 16j8a44
const SIMC={};
//@ simCar 1wvmixm
function simCar(c){const q=carCond(c),key=c.id+UPK.map(k=>c.up[k]).join('')+'|'+q.d.toFixed(2)+'|'+q.w.toFixed(2);if(SIMC[key])return SIMC[key];const s0=CSP,e0={...ENG},w0=WLV;WLV=1;CSP=carSpec(c);Object.assign(ENG,{r:.15,g:0,s:0,b:0,sl:0,lim:0,lk:0,pop:0});let v=0,T=0,t60=0,tt=0,lim=0;const V9=80/KPH;while(T<60){const F=engTick(1/60,v,1);v=clamp(v+(F-airDrag(v)-(ENG.s>0?7:3))/60,0,CSP.vt);if(ENG.lim)lim+=1/60;T+=1/60;if(!t60&&v>=V9)t60=T;if(v>=CSP.vt*.985){tt=T;break}}
const a=Math.min(CSP.br,CSP.gb),r={t80:t60,tt:tt||T,top:CSP.top,d80:V9*V9/2/a*.125,lim,blim:CSP.br>CSP.gb,ga:CSP.ga,gb:CSP.gb,n:CSP.n,kg:CSP.kg,tank:Math.round(CSP.M.tank*TKM[c.up.f||0]),grip:CSP.ga/1.34};CSP=s0;WLV=w0;Object.assign(ENG,e0);return SIMC[key]=r}
//@ GPR 1mwku8m
const GPR={x:12,y:8,w:360,h:200},GPB=[],num=n=>(''+n).replace(/\B(?=(\d{3})+$)/g,"'");
//@ PLL exndoz
const PLL=['moi','hov','hyd','bou','hir','lib','bat'],upaPrice=(k,u)=>{const n=PUP[k][u];return n>2||u==='f'&&n<PFO[k]?0:Math.round(UPA[u].pr[n]*(.7+PTYPES[k].price/130000)/100)*100};
//@ airOwn n030ly
const airOwn=()=>PLL.filter(k=>OWNED.has(k));
//@ airNext 1k0eowu
function airNext(){const S=shopOpen,L=airOwn();S.pk=L[(L.indexOf(S.pk)+1)%L.length];S.say=''}
//@ freeSpots 1brgci4
const freeSpots=()=>SPOTS-CARS.length;
//@ fixPrice 1h9r4hm
const fixPrice=c=>{const h=c===MYC()?CAR.hp:c.hp,M=CARM[c.id],mx=carHpMax(c);return h>=mx-.5&&!(c===MYC()&&CAR.glass)?0:Math.round((mx-Math.max(0,h))/M.hp*M.price*.12+M.price*.01+40)};
//@ sf lr1p42
const sf=(u,k=0)=>{const f=v=>(k?v.toFixed(k):num(Math.round(v)))+u;f.d=v=>k?v.toFixed(k):num(Math.max(1,Math.round(v)));return f};
//@ F_KM vr1hww
const F_KM=sf(' KM'),F_S=sf(' S',1),F_KMH=sf(' KM/H'),F_M=sf(' M'),F_KG=sf(' KG'),F_L=sf(' L'),F_P=sf('%'),F_HP=sf(' HP');
//@ F_ALT 1piu0i4
const F_ALT=v=>num(Math.round(v/50)*50)+' M';
//@ F_ALT+1 2skio5
F_ALT.d=v=>num(Math.round(v/50)*50);
//@ carRange jl1gml
const carRange=c=>{const v=Math.min(80,carSpec(c).top*.9);return tankL(c)/(carUse(c)*(.05+crzUse(v)))*v/3600};
//@ carStats s4nsj3
function carStats(x,y,c,c2,st=8){SBH=7;if(st===8){st=7;SBH=5}const q=c=>({...simCar(c),rng:carRange(c),hp:carHpMax(c),ej:ejKmh(c)}),a=q(c),b=c2?q(c2):null,row=(i,n,k,fr,f,good)=>statBar(x,y+i*st,n,a[k],b?b[k]:null,fr,f,good);
row(0,'ACCELERATION','t80',v=>1.25/Math.sqrt(v||400),F_S,-1);row(1,'TOP SPEED','top',v=>v/300,F_KMH,1);row(2,'BRAKING','d80',v=>14/v,F_M,-1);row(3,'GRIP','grip',v=>v/420,F_P,1);row(4,'FUEL TANK','tank',v=>v/200,F_L,1);row(5,'WEIGHT','kg',v=>v/2300,F_KG,-1);row(6,'HEALTH','hp',v=>v/1100,F_HP,1);row(7,'EJECTED AT','ej',v=>v/200,F_KMH,1);if(SBH<7)row(8,'ONE TANK','rng',v=>Math.sqrt(v/220),F_KM,1);const i9=SBH<7?9:8;SBH=7;if(st>10)return;
const r=b||a;if(r.lim>.25||r.blim)ptxt(g,r.blim?'TIRES WILL LOCK WHEN BRAKING HARD':'TIRES WILL SPIN AT FULL POWER',x,y+i9*st,'#ff9a5a');else ptxt(g,'ACCELERATION 0-80, BRAKING 80-0 KM/H',x,y+i9*st,'#8f96c8')}
//@ planeStats 1fj7899
function planeStats(x,y,k,u2,st=9){const a=planeSim(k),b=u2?planeSim(k,u2):null,row=(i,n,q,fr,f,good)=>statBar(x,y+i*st,n,a[q],b?b[q]:null,fr,f,good);
row(0,'ACCELERATION','t100',v=>1/Math.sqrt(v)*.9,F_S,-1);row(1,'TOP SPEED','top',v=>v/900,F_KMH,1);if(a.hov){row(2,'FUEL TANK','tank',v=>v/800,F_L,1);row(3,'WEIGHT','kg',v=>Math.sqrt(v/5500),F_KG,-1);ptxt(g,'HOVERS ONE STORY HIGH, NEEDS NO RUNWAY',x,y+4*st,'#8f96c8');return}
row(2,'ALTITUDE','ceil',v=>Math.sqrt(v/22000),F_ALT,1);row(3,'TAKEOFF','run',v=>Math.sqrt(120/v),F_M,-1);row(4,'BRAKING','brk',v=>Math.sqrt(60/v),F_M,-1);row(5,'FUEL TANK','tank',v=>Math.sqrt(v/800),F_L,1);row(6,'WEIGHT','kg',v=>Math.sqrt(v/5500),F_KG,-1)}
//@ bigCar 1p2os8l
function bigCar(id,x,y,k){const S=CARM[id].st;R(g,x-62,y+4,124,10,'#1a1c36');R(g,x-62,y+4,124,1,'#38e8ff');glowE(x,y+4,60,14,S.nc,.5);k=Math.min(k,33/carHt({st:S}));drawCar3({st:S,brk:0},(t*26+200)%360,x,y,k)}
//@ INS 52zphx
let INS={on:0,day:1,dead:0,items:null};
//@ INSP 101jlvj
const INSP=120,insRate=()=>INSP*(1+INS.dead);
//@ itName thr99p
const itName=i=>i.arm?armName(i.arm,i.s):i.fish?FSP[i.fish.sp].n:WEAP[i.id].name+(i.n>1?' x'+i.n:'');
//@ FILL 13bqtoq
let FILL=null;
//@ pumpCar 1ab9ui9
const pumpCar=()=>{if(CAR.gar||CAR.dead||pl.car||CAR.ly>4||!CARS.length)return null;return PUMPS.find(p=>p.k==='car'&&p.s===curSec&&Math.abs(CAR.x-p.x)<46)||null},capX=()=>CAR.x-CAR.dir*21;
//@ tankOf 29n4gg
const tankOf=k=>k==='car'?[MYC().gas,tankL(MYC())]:[PFU[PTYPE],planeTank(PTYPE)];
//@ GAMT 1id58xc
const GAMT=[10,25,50,100],SNACK=[['sand',1,9],['chips',1,5],['nrg',1,8],['cafe',1,4],['choc',2,6],['gcan',1,40]];
//@ gasFull l9idk8
const gasFull=()=>Math.max(0,Math.ceil((tankL(MYC())-MYC().gas)*GASP-1e-6)),gasAmt=i=>i<4?GAMT[i]:i===4?shopOpen.amt:gasFull();
//@ gasTune uxxyej
function gasTune(d){const S=shopOpen;if(S.own)return;S.sel=4;S.amt=clamp(S.amt+d,1,9999)}
//@ carHurt 1qrtmwq
const carHurt=c=>(c===MYC()?CAR.hp:c.hp)<carHpMax(c)-.5||c===MYC()&&CAR.glass;
//@ proPrice jf517e
const proPrice=c=>{const M=CARM[c.id],w=c.wr||0;return w<.002&&!carHurt(c)?0:Math.round((fixPrice(c)*3+w*M.price*.9+w*2500+350)/10)*10};
//@ towFee e4rl6w
const towFee=c=>Math.round((80+CARM[c.id].price*.01)/10)*10,dropFee=c=>Math.round(towFee(c)*1.8/10)*10;
//@ siren ay7bli
const siren=c=>c.pol&&!c.dead&&(c.m==='pull'||c.m==='chase'||c.m==='resp'||c.m==='park'||c.m==='stopd');
//@ EJP 1ytudnu
const EJP={fly:[0,1.3,-.55,-1.2,.35,-1.55,.5,1.5,.25,1.1,.4],lie:[0,1.5,-.12,-1.5,.12,-1.62,.3,.95,.9,-.5,.5]};
//@ ejPose kmstn0
function ejPose(o){const e=o.ej;if(e.ph==='fly')return[EJP.fly,16];if(e.ph==='slide'||e.ph==='lie')return[EJP.lie,18];
if(e.ph==='up'){const k=clamp(e.t/.8,0,1),q=POSE.crouch.slice();return[k<.55?q:POSE.stand,7]}
const s=Math.sin(e.cy),c=Math.cos(e.cy),a=.4*s,b=-.4*s;return[[0,1.33+.03*c,-1.12+.05*s,a,a+1.5+.3*Math.max(0,c),b,b+1.5+.3*Math.max(0,-c),0,0,0,0],18]}
//@ C3 xaw919
const C3=new Map(),C3W=76,C3H=64,C3X=38,C3Y=48,C3Z=.27;
//@ car3d yejaob
function car3d(S,yaw,on,glass,nw){S=S||MYST();const st=((Math.round(yaw/7.5)%48)+48)%48,key=S.bd+(S.b2||'')+S.nc+S.shape+(S.me?'m':'')+(S.taxi?'t':'')+(S.pol?'p':'')+'|'+st+(on?'b':'')+(glass?'g':'')+(nw?'w':'');let cv=C3.get(key);if(cv)return cv;
cv=document.createElement('canvas');cv.width=C3W;cv.height=C3H;const c=cv.getContext('2d'),im=c.createImageData(C3W,C3H),D=im.data,sh=CSHP[S.shape],P0=sh.p,th=st*7.5*Math.PI/180,co=Math.cos(th),si=Math.sin(th);
const top=l=>{if(l<P0[0][0])return -P0[0][1]*.8;for(let i=0;i+1<P0.length;i++)if(l<=P0[i+1][0]){const k=(l-P0[i][0])/(P0[i+1][0]-P0[i][0]);return -(P0[i][1]+(P0[i+1][1]-P0[i][1])*k)*.8}return 6.4};
const STR=S.strp&&hexA(S.strp),van=S.shape===1||S.shape===9,sem=S.shape===10,WHS=sem?[15,-15,-3.6]:[15,-15],peak=Math.min(...P0.map(p=>p[1]))*-.8,BELT=sh.b||14.2,b2=S.b2&&hexA(S.b2),b1=hexA(S.bd),h1=hexA(S.hi),hx=q=>hexA(q),bd=hx(S.bd),hi=hx(S.hi),nc=hx(S.nc),lit=(q,k)=>q.map(v=>v+k),WH=[230,235,255],BK=[11,11,18],GL=[27,60,92],GS=[122,216,248];
const rf0=van?-27:P0.find(p=>-p[1]*.8>=peak-.4)[0],rf1=[...P0].reverse().find(p=>-p[1]*.8>=peak-.4)[0];
const cols=[];for(let l=-27;l<=28;l+=.5)for(let w=-12;w<=12;w+=.5){if((l>26.4||l<-25.6)&&Math.abs(w)>10.8)continue;cols.push([l,w,-l*si+w*co])}cols.sort((a,b)=>a[2]-b[2]);
const put=(x,y,q)=>{x|=0;y|=0;if(x<0||y<0||x>=C3W||y>=C3H)return;const i=(y*C3W+x)*4;D[i]=clamp(q[0],0,255);D[i+1]=clamp(q[1],0,255);D[i+2]=clamp(q[2],0,255);D[i+3]=255};
for(const [l,w,z] of cols){if(b2)for(let i=0;i<3;i++){const k=clamp((9-l)/34,0,1);bd[i]=b1[i]+(b2[i]-b1[i])*k;hi[i]=h1[i]+(b2[i]+60-h1[i])*k}const aw=Math.abs(w),H0=top(l),cab=H0>BELT+.6,cw=van?11.2:sem?10.8:9.6-(H0-BELT)*.12,full=!cab||aw<=cw,H=full?H0:BELT,x=C3X+l*co+w*si,yb=C3Y+z*C3Z,edge=aw>=11.4||(l>26.2||l<-25.4)&&aw>=10.2,wd=aw>9.4?Math.min(...WHS.map(q=>Math.abs(l-q))):99;if(sem&&l>=-8.5&&l<=-6.5&&aw>=7.6&&aw<=9.4)for(let h=6;h<42;h++)put(x,yb-h,h>39?BK:l<-7.5?[120,130,170]:[214,222,250]);if(sem&&l<-6&&aw>7&&wd>=6)continue;
for(let h=wd<6?0:3;h<=H;h++){const t1=h>H-1,wr=wd<7?Math.hypot(wd,h-5):99;let q;if(sem&&l<-6&&aw>7&&h>10.4)break;
if(nw&&w>-7&&wr<=5.4){if(h<3)continue;q=BK}else if(wr<=5.4)q=edge?(wr<1.2?[255,255,255]:wr<2.4?[20,16,20]:wr<3.5?nc:[42,42,48]):BK;else if(h<3)continue;else if(wr<=6.6&&edge)q=BK;
else if(sem&&l<-6)q=l<=-26&&h>=7&&h<=9&&aw>3.5?(on?[255,42,32]:[176,34,72]):t1?(Math.hypot(l+17,w)<5?[70,76,110]:[44,48,74]):h>8?[34,37,58]:[22,24,38];else if(sem&&l>=25&&h>8&&aw<6.4)q=h%2?[196,206,240]:[40,44,66];
else if(l>=25){q=t1?lit(bd,12):lit(bd,-6);if(h>=5&&h<=8&&aw>5.6&&aw<10.8)q=aw>9.8||aw<6.4?[154,234,255]:[240,252,255];else if(h>=3&&h<=6&&aw<4.6)q=h%2?BK:[40,44,66];else if(h<=4)q=nc}
else if(l<=-25){q=t1?lit(bd,16):lit(bd,-10);if(van&&h>12&&aw>1&&aw<9&&h<20)q=GL;if(h>=8&&h<=10&&aw>4.6&&aw<11)q=on?(h===9?[255,224,208]:[255,42,32]):[176,34,72];else if(h>=5&&h<=7&&aw<3.2)q=S.pol?[28,44,120]:WH;else if(h<=4)q=nc}
else if(cab&&full&&h>BELT){const sd=aw>=cw-.6,gl=l>=sh.g[0]&&l<=sh.g[1];
if(t1&&l>=rf0&&l<=rf1)q=S.pol?WH:lit(bd,aw<cw-1.2?22:44);
else if(l>rf1||l<rf0&&!van){q=aw>cw-1.1?lit(hi,-10):l>rf1?((l*2+w|0)%9<2&&w<4&&w>-7?GS:lit(GL,10)):GL}
else if(sem&&sd)q=gl&&h>22&&h<32&&Math.abs(l-1)>.4?(h>29?GS:GL):h===20||h===33?nc:l<0&&(l*2|0)%5===0?lit(bd,-14):lit(bd,8);else if(sd)q=gl&&Math.abs(l+3)>.8&&h<H-1.4?(h>H-3?GS:GL):lit(bd,6);else q=lit(bd,8)}
else if(edge){q=h>=6&&h<8&&!S.pol?(h<7?nc:lit(bd,-18)):h>10?lit(bd,8):h<5?lit(bd,-22):bd;if(S.pol&&l>-13&&l<14&&h>4)q=h>=7&&h<9&&Math.abs(l)<9&&(l*2|0)%3?[28,44,120]:WH;if(Math.abs(l-2)<.4&&h>6)q=lit(bd,-22);if(t1)q=lit(hi,-6)}
else{q=lit(bd,l>13?14:l<-14?6:2);if(aw>10)q=lit(hi,-14);if(l>13&&Math.abs(aw-4)<.6)q=lit(bd,-14);if(S.pol&&aw<3)q=WH}
if(S.strp&&t1&&aw>.9&&aw<3.6&&(!cab||l>=rf0&&l<=rf1)&&Math.abs(l)<25)q=STR;if(S.lb&&l<=-25&&h===9)q=on?[255,60,50]:[210,30,70];if(S.lb&&l>=25&&h===6&&aw<11)q=[240,252,255];if(glass&&l>rf1&&cab&&(l*3+w*5|0)%4<2)q=[190,226,244];
put(x,yb-h,q)}
if(l>=-3&&l<=0&&aw<=8&&cab)if(S.pol)for(let h=0;h<3;h++)put(x,yb-H-h-1,h<1||aw<.8?BK:w<0?[122,28,44]:[28,52,136]);else if(S.taxi&&aw<5)for(let h=0;h<4;h++)put(x,yb-H-h-1,h>0&&h<3&&aw<4?[255,224,138]:BK);
if(S.wing&&l>=-27&&l<=-22.5&&aw<=11.8){for(let h=aw>10.8?12:aw>6&&aw<7.6&&l<-23.5?12:17;h<(aw>10.8?20:19);h++)put(x,yb-h,h===18&&aw<=10.8?nc:aw>10.8?[24,20,60]:[40,34,90])}else if(S.lip&&l>=-26.5&&l<=-24&&aw<=10.5)for(let h=H+1;h<H+3;h++)put(x,yb-h,h>H+1.5?hi:BK);if(S.me&&l>=-26.5&&l<=-22.5&&aw<=11.5)for(let h=aw>7&&aw<9?0:3;h<5;h++)put(x,C3Y+z*C3Z-13-h,h>3?hi:BK)}
c.putImageData(im,0,0);// dark outline
{const o=document.createElement('canvas');o.width=C3W;o.height=C3H;const k=o.getContext('2d');for(const [a,b] of [[1,0],[-1,0],[0,-1],[0,1]])k.drawImage(cv,a,b);k.globalCompositeOperation='source-in';k.fillStyle='#07070f';k.fillRect(0,0,C3W,C3H);k.globalCompositeOperation='source-over';k.drawImage(cv,0,0);cv=o}
C3.set(key,cv);return cv}
//@ drawCar3 44op7y
function drawCar3(c,yaw,X,Y,k=1){const a=yaw*Math.PI/180,hx=Math.round((27*Math.abs(Math.cos(a))+12*Math.abs(Math.sin(a)))*k),hy=Math.max(2,Math.round((27*Math.abs(Math.sin(a))+12*Math.abs(Math.cos(a)))*C3Z*k));g.globalAlpha=.4;for(let i=-hy;i<=hy;i+=1){const w=Math.round(hx*Math.sqrt(1-(i/(hy+1))**2*.7));R(g,X-w,Math.round(Y+i),w*2,1,'#000')}g.globalAlpha=1;
const im=car3d(c.st,yaw,c.brk>.3||c.dead&&0,c.glass);g.drawImage(im,Math.round(X-C3X*k),Math.round(Y-C3Y*k),Math.round(C3W*k),Math.round(C3H*k));
if(c.st&&c.st.pol&&siren(c)){const p=(t*7|0)%2,H=(27*.8+2)*k;R(g,Math.round(X+(p?-7:1)*k),Math.round(Y-H),Math.round(6*k),2,p?'#ff4050':'#5a90ff')}}
//@ ATK wo9tfz
const ATK={jab:{d:.24,h:.4,r:25},cross:{d:.27,h:.42,r:26},body:{d:.26,h:.42,r:25},upper:{d:.44,h:.42,r:24},kick:{d:.42,h:.45,r:30},stomp:{d:.46,h:.5,r:22},khi:{d:.32,h:.42,r:38,kn:1},kmid:{d:.32,h:.42,r:38,kn:1},klo:{d:.34,h:.44,r:36,kn:1},kst:{d:.5,h:.5,r:26,kn:1}};
//@ wrest 1v3o7f2
const wrest=o=>{const c=pl.detained;if(!c||o!==pl&&o!==c||pl.dying>0)return null;const q=o===pl?c:pl;return{f:q.x>=o.x?1:-1,d:Math.abs(q.x-o.x),me:o===pl}};
//@ wrestPose 1pepd52
function wrestPose(w){const s=t*8.6+(w.me?0:Math.PI),a=Math.sin(s),b=Math.sin(s*.53+1),tg=(pl.tug||0)*(w.me?1:-1);return[[Math.max(0,a)*.7,.22+a*.2+tg*.3,-.1+b*.1,.62+a*.26,.55+Math.max(0,-a)*.5,-.62+a*.2,.3+Math.max(0,a)*.45,1.35,.3,1.2,.4],26]}
//@ atkE 1gfdzb2
function atkE(a){const x=a.t-a.w,h=ATK[a.k].h*a.d;if(x<0)return -Math.sin(Math.min(1,a.t/a.w)*Math.PI/2);if(x<h){const k=x/h;return -1+2*k*k*(3-2*k)}const k=(x-h)/(a.d-h);return k<.3?1:1-(k-.3)/.7}
//@ mixP 7k8wri
const mixP=(p,o,k)=>{for(const i in o)p[i]+=(o[i]-p[i])*k;return p};
//@ atkPose 7h3ipd
function atkPose(o,p0){const a=o.atk,e=atkE(a),p=p0.slice(),u=Math.max(0,e),w=Math.max(0,-e),k=a.k;
if(k==='jab'||k==='body'){const g=k==='body'&&!(o===pl&&pl.hiP)?1.3:1.85;mixP(p,{7:.75,8:1.9,9:.8,10:1.9},1);p[1]+=.16*u-.08*w;p[7]+=(g-.75)*u-.5*w;p[8]-=1.85*u;if(!o.duck){p[3]+=.35*u;p[5]-=.3*u}}
else if(k==='cross'){const g=o===pl&&!pl.hiP?1.35:1.85;mixP(p,{7:.85,8:1.9,9:.7,10:1.9},1);p[1]+=.28*u-.16*w;p[9]+=(g-.6)*u-.7*w;p[10]-=1.85*u;if(!o.duck){p[3]+=.5*u;p[4]+=.2*u;p[5]-=.5*u}}
else if(k==='upper'){mixP(p,{7:.3,8:1.7,9:.8,10:1.9},1);p[1]+=.3*w-.18*u;p[2]-=.15*u;p[7]+=2.15*u-.7*w;p[8]-=1.1*u;mixP(p,{3:1.1,4:1.4,5:-.1,6:1.2},w*.9);if(u){mixP(p,{3:.12,4:.05,5:-.32,6:.1},u);p[0]+=2.4*u}}
else if(k==='kick'){mixP(p,{7:.4,8:1.7,9:-.4,10:1.2},1);p[1]+=-.3*u-.05*w;mixP(p,{3:.75,4:1.7,5:-.05,6:.15},w);mixP(p,{3:1.0,4:.02,5:-.12,6:.12},u)}
else if(k==='stomp'){mixP(p,{7:1.1,8:.9,9:-.9,10:.8},1);p[1]+=.05*w+.22*u;mixP(p,{3:1.55,4:1.75,5:-.05,6:.1},w);mixP(p,{3:.34,4:.1,5:-.2,6:.35},u)}
else if(k==='khi'){p[1]+=.22*u-.14*w;p[7]=1.3+1.5*w+.55*u;p[8]=.9*w+.05;p[9]=-.7*u+.5;p[10]=1.2;if(!o.duck){p[3]+=.45*u;p[5]-=.4*u}}
else if(k==='kmid'){p[1]+=.26*u-.12*w;p[7]=1.0-1.5*w+.6*u;p[8]=.9-.8*u;p[9]=-.8*u+.4;p[10]=1.1;if(!o.duck){p[3]+=.55*u;p[4]+=.3*u;p[5]-=.45*u}}
else if(k==='klo'){p[1]+=.42*u+.1*w;p[7]=.35+.75*u-1.1*w;p[8]=.15;p[9]=-.7;p[10]=.9;mixP(p,{3:1.05,4:1.4,5:-.25,6:1.0},Math.max(u,w*.6))}
else{p[1]+=.5*u+.1*w;p[7]=1.15*u+2.5*w+.1;p[8]=.25;p[9]=.7;p[10]=.9;mixP(p,{3:1.2,4:1.55,5:-.1,6:1.3},Math.max(u,.35*w))}
return p}
//@ bladeA 1a6kxg
const bladeA=o=>{const a=o.atk;if(!a||!ATK[a.k].kn)return .62;const e=atkE(a);return a.k==='kst'?1.45-.5*Math.max(0,-e):a.k==='khi'?-.9*Math.max(0,-e)-.05:a.k==='klo'?.55-.2*e:.3*Math.max(0,-e)};
//@ crowdTick+1 hmamgk
Object.assign(WEAP,{knife:{name:'Edge Knife',grid:["kkkkk.......","cccccswwkeee","cccccswwkmm.","kkkkk......."],knife:1,cd:.75}});
//@ crowdTick+3 4ltxh7
{const i=HB.indexOf(null);if(i>=0)HB[i]={id:'knife',n:1}}
//@ RW 1rtx8zh
const RW=128,RH2=96,ROX=64,ROY=74,RB=document.createElement('canvas');
//@ RW+1 17egzwe
RB.width=RW;
//@ RW+2 7kou8a
RB.height=RH2;
//@ rg 19ap777
const rg=RB.getContext('2d');
//@ rg+1 1siondx
rg.imageSmoothingEnabled=false;
//@ pxPart 1tnqu9s
const pxPart=(rows,pal)=>{const c=document.createElement('canvas');c.width=Math.max(...rows.map(r=>r.length));c.height=rows.length;const x=c.getContext('2d');rows.forEach((r,y)=>[...r].forEach((ch,i)=>{if(ch!=='.'&&pal[ch])R(x,i,y,1,1,pal[ch])}));return c};
//@ FACEG 1ui79n2
const FACEG=["","","","","...iiiiiii...","...iiiiiii...","...isswesin..","...iiiweiin..","....iiiiijn..","....npiijn...",".....nnnn...."].map(r=>r.padEnd(13,'.'));
//@ HAIRG n5zl7u
const HAIRG={messy:[".....oo.oooo.","..ooomlommllo","..omllllllmo.",".ommmllmlmllo",".ollllmmllolo",".omlmllmmo.o.","..olsm.......","..ol.........","..oo........."],
mohawk:["....llllll...","...llmmmmll..","....lmmmml...","....ooooo....","...osssssn...","..oss........","...s.........","...s........."],
long:["....oooooo...","..oommmmmmo..",".omlllllllmo.",".omlllllllmo.",".omlmmmmllmo.",".omlm...mmo..",".omlo....o...",".omlo........",".omlo........",".omlo........",".ommo........","..oo........."],
buzz:["","","...ooooooo...","..ommmmmmmo..","..ommmmmmmo..","..omm....o...","..om.........","...o........."],
bob:["","...ooooooo...","..olllllllo..",".olllllllllo.",".ollmllllmlo.",".ollm....lo..",".ollo....o...",".ollo........",".ommo........","..oo........."],
bun:["..ooo........",".olllo.......",".ollmoooooo..","..oolllllllo.","..olllllllmo.","..olmm...mo..","..olo........","..oo........."],
swept:["","....ooooooo..","..oollllllloo",".olllllmmmlo.",".ollmmmmmoo..","..olm........","..oo.........","..o.........."],
bald:["","","....ooooo....","...isssssi...","...iiiiiii..."]};
//@ HATG 8844vu
const HATG={visor:["","","","","","","..KVVVVVVV...","..KKVVVVVK..."],phones:["","","....KKKKK....","","","..GG.........","..GVG........","..GVG........","..GG........."],
hood:["...KKKKKKK...","..KAAAAAAAK..",".KAAABBBAAAK.",".KAABBAAAAAK.",".KABBAKKKKK..",".KABAK.......",".KABAK.......",".KABAK.......",".KAABK.......",".KKAABK......","..KAAAAK....."],
cap:["","...KKKKKK....","..KAAAABBK...",".KAAAAAABBK..",".KAAAAAAAAKKK",".KVVVVVVVVKKK"],
beanie:["","...KKKKKK....","..KABABABK...",".KABABABABK..",".KABABABABK..",".KBBBBBBBBK.."],
helm:["....KKKKKK...","..KKBBBBAAK..",".KBBAAAAAACK.",".KBAAAAAAACK.",".KAAAAAAAACCK",".KAAKKKKKKKKK",".KAAKVVVVVVVK",".KCAKKKKKKKK.","..KCA.....K..","...KK....K..."],
full:["...KKKKKKK...",".KKBBBBAAAK..",".KBBAAAAAACK.","KBBAAAAAAACCK","KBAAKKKKKKKKK","KAAKVVVVVVVVK","KAAKVVVVVVVK.","KCAAKKKKKKKK.",".KCAAGAGACK..","..KKCCCCCK...","....KKKK....."],
crest:["..GGGGGGG....",".GGKKKKKKK...",".GKBBBBAAAK..",".KBBAAAAAACK.",".KBAAAAAAACCK",".KAAKKKKKKKKK",".KAKVVVVVVVK.",".KAAKKKKKKK..","..KCAAGACK...","...KKCCCK...."],
crown:["....Y.Y.Y....","...YYYYYYY...","...YrYrYrY..."],
wraith:["aaaabbaaaaaaba...","...aaabbbbbbaba..","....ababbbbbbba..",".....abbaaaaaaaa.",".....babbcdeefaaa","....aabbaaagaaaaa",".....abaaaaaaaaa.","....aaaaaaaaaa...",".....aaaaaaaa...."],
// the hats of the airship and of the rebels
side:["","..KKKKKKKK...",".KAAAAABBBKK.",".KAAAAAAABBBK",".KVVVVVVVVVVK",".KKKKKKKKKKK."],
flyer:["","...KKKKKK....","..KABBBBAAK..",".KAABBBAAAAK.",".KAKKKKKKKKK.",".KKKVVKVVVVK.",".KAAKKKKKKK..",".KAA.........",".KCAA........",".KCA.........","..KK........."],
// from here on: hats on the full 20 by 14 field of headPart (see HATF)
wedge:["","...KKKKK","..KBBBBBKKK","..KMMMMMBBBKK","..KAMMMMMMMBBKK","..KAAAMMMMMMMMBKK","..KAAAAAAAAAAMMMBK","..KCAAKKKKKKKKKKKKK","..KCAAKVVVVVVVVWWK","..KCCAAKKKKKKKKKKK","...KCAAMMMMMMMK","...KCCAAAAAAAK","...KCCCCCCCCK","...KKKKKKKKK"],
high:["....KKK","...KNNBKKK","..KNNBBBBBKK","..KNKMMMMBBBKK","..KNKAMMMMMMBBK","..KNKAAMMMMMMMBK","..KNKAAKKKKKKKKKKK","..KKKAAKVVVVVVVVWK","..KCAAAAKKVVVVVWK","..KCAAAAAAKKKKKK","..KCCAAAAAMMMMK","...KCCAAAAAMMK","...KCCCCCAAAK","...KKKKKKKKK"],
crew:["","","","...KKKKKKKKK","..KBBBBBBBBBKK","..KMMMMMMMMMBBKK","..KAMMMMMMMMMMBBK","..KAAAAAAAAAAAAAKK","..KNNAKKKKKKKKKKKKK","..KNNAKVVVVVVVVWK","..KCAAKKKKKKKKKK","...KCCAAK","....KCCCK",".....KKKK"],
captain:[".............KKK","..........KKKBBK","......KKKKMMMBBK","..KKKKMMMMMMYMBK","..KAAAAAAAAYNYBK","...KAAAAAAAAYAAK","...KNNNNNNNNNNNK","...KKKKKKKKKKKKKKKK"]};
//@ HATF sd3is6
const HATF={wedge:14,high:14,crew:11,captain:8};
//@ WRPAL 630gpm
const WRPAL={a:'#000000',b:'#2b2b2b',c:'#787878',d:'#959595',e:'#a6a6a6',f:'#868686',g:'#24222e'};
//@ TORG po5ggi
const TORG={shirt:["..LLLLLL..",".LLLLLLLL.",".LLLLLLLL.","KLLLLLLLMK","KLMLLLLLMK","KLLLLLMLMK","KMLLLLLMDK","KMMLLLLMDK","KDMMLMMDDK","KYDYDYDDYK"],
jacket:["..LLWWLL..",".LLLWWLLL.",".LLLWWLLL.","KLLMWWMLLK","KLLMWWMLLK","KLLMWWMLMK","KMLMWWMLDK","KMLMWWMLDK","KDMDDDDMDK","KYDYDYDDYK"],
neon:["..LLLLLL..",".LLNLLNLL.",".LLNLLNLL.","KLLNLLNLMK","KLLLNNLLMK","KLLLLLMLMK","KMLLLLLMDK","KNNNNNNNNK","KDMMLMMDDK","KYDYDYDDYK"],
vest:["..DLLLLD..",".WDLLLLDW.",".WDLLLLDW.","KWDNLLNDWK","KWDLLLLDWK","KWDLLLLDMK","KMDNLLNDDK","KMDLLLLDDK","KDMMLMMDDK","KYDYDYDDYK"],
suit:["..LWWWWL..",".LLLWNLLL.",".LLLWNLLL.","KLLLLNLLMK","KLLMLLLLMK","KLLLLLMLMK","KMLLLLLMDK","KMMLLLLMDK","KDMMLMMDDK","KDDDDDDDDK"],
flight:["..WWWWWW..",".LWWWWWWL.",".LLLWWLLL.","KLDLLLLDLK","KLLDLLDLMK","KLLLDDLLMK","KMLDLLDLDK","KMDLLLLDDK","KDNNYYNNDK","KYDYDYDDYK"],
// from here on: on the full 20 by 14 field of torsoPart, in the colors of TIER (see TORF)
wedge:["","......KKKKKKK","....KKMMMMMMBKK","...KMMMMMMMMMBBK","...KAAMMMMMMMMBBK","...KAAAMMNNMMMMBK","....KAAAANNNAMMK","....KCAAAANNNAK",".....KCAAAANNK",".....KCCAAAAAK",".....KDDDDYYDK",".....KKKKKKKKK"],
high:["","......KKKKKKK","...KKKBBBBBBKKK","..KBBKMMMMMMKBBK","..KMMKMMNNMMKMMK","...KKAMNVVNMBKK","....KAAMNNMMK","....KCAAAAAAK","....KCKKKKKCK","....KCAAAAACK","....KDDDYYDDK","....KKKKKKKKK"],
captain:["....KK.....KKK","....KMKKKKKMBK","....KMMKNNKMBK","...KMMMMKNKMMBK","...KAMMMMKKMMBK","...KAAMMMKYMYMK","...KAAAMMKNMMK","....KAAAAKYAAK","....KCAAAKNAAK","....KKKKKKYYKK","....KCAAAKAAAK","....KCCAAKAAAK","....KKKKKKKKKK"],
crew:["","......KKKKKKK","....KKBBBBBBKK","...KBMMMMMMMBBK","...KMMMMMMMMMMK","...KKKKKMKKKKKK","....KAAKNKAAAK","....KAAKNKAAAK","....KCAKNKAAAK","....KCCAKAAAAK","....KDDDYDDDK","....KKKKKKKKK"]};
//@ TORF 1x1pe3e
const TORF={wedge:1,high:1,captain:1,crew:1};
//@ PLG q5jb50
const PLG=["...j.........","..jlj......hj","..jjj......joj","...j.j.....jjj",".....tttttt",".....tvtwtvt",".....wwwtwwt",".....ttttttt",".....twwtwwt",".....ttwtwtt",".....tttttt"];
//@ PLG2 10q1llp
const PLG2=["..jjj......jjj",".jjljj....jjlj",".jjjjj....jjjj","..jjtttttttjj",".....tNNtNNt",".....ttttttt",".....wwwNwww",".....ttttttt",".....twwNwwt",".....ttNNNtt",".....ttttttt"];
//@ WTOR 1yek5tn
const WTOR=["..aaaadcaeacaada.","....aaaceabadeda.","..aaabbcebacbca..","...aacbdcbabbba..","....adcaaabaaaaa.","...aaddbbbabbbba.","...aacbaaaeaaaba.","....abbaeaaaeaba.","....abbaaaaaaaba.","....aabafcacfaba.",".....aaaaaaaaaa.."];
//@ WTPAL 17v3ez5
const WTPAL={a:'#000000',b:'#2b2b2b',c:'#232323',d:'#272727',e:'#adadad',f:'#4b4a4b'};
//@ HAIRC 1h0j3co
const HAIRC={brown:['#391e0b','#4c2d17','#613d24'],black:['#0c0a12','#1c1a26','#2c2a3a'],blond:['#7a5a20','#b8903a','#dcb860'],silver:['#4a5060','#8a92a4','#bcc4d4'],red:['#4a1408','#8a2c14','#b84a24'],
pink:['#5a0f3c','#c8267c','#ff5cae'],cyan:['#0a3c50','#148cb0','#3ce0f0'],violet:['#2a1058','#6a2cd0','#a064ff'],green:['#0c4028','#1c9c54','#54f08c']};
//@ SKINC c6edjj
const SKINC=[['#c99a7b','#e0ac89','#d18469','#bc775e','#443226'],['#dcb69a','#f0d0b0','#e09a80','#c88468','#5a4030'],['#a87850','#c8946a','#b87048','#985838','#3a2618'],['#845434','#a06a44','#8c5030','#6c3c24','#2c1a10'],['#50301c','#6a4228','#5c3420','#44241a','#1c100a']];
//@ lk 73mbvv
const lk=o=>Object.assign({hs:'messy',hc:'brown',sk:0,top:'shirt',tc:'#656565',in:'#c8ccd8',neon:'#8045ff',tr:'#2b2b2b',ol:'#00002e',shoe:'#a6a6a6',hat:null,hatc:'#3a3f52',vis:'#38e8ff',bare:0,coat:0,arm:{}},o);
//@ TIER xo8tx7
const TIER={scrap:{K:'#1c1410',C:'#3a2a20',A:'#5e4632',B:'#7a5e44',V:'#ffb040',G:'#8a8078',j:'#3a2e26',l:'#1c1612',t:'#6a5038',w:'#54402e',v:'#8a8078',N:'#ffb040'},
bronze:{K:'#2a120a',C:'#7a3a24',A:'#b86144',B:'#d88460',V:'#ffd070',G:'#a3340f',j:'#7a3a24',l:'#272527',t:'#b86144',w:'#ba4923',v:'#a3340f',N:'#ffd070'},
steel:{K:'#22242a',C:'#6a6e78',A:'#adadad',B:'#d4d6dc',V:'#9ae8ff',G:'#8b8b8b',j:'#7a3a24',l:'#272527',t:'#adadad',w:'#9b9b9b',v:'#8b8b8b',N:'#9ae8ff'},
carbon:{K:'#05070c',C:'#141a24',A:'#232c3a',B:'#3a4860',V:'#20e8ff',G:'#20e8ff',j:'#1a222e',l:'#20e8ff',t:'#28323f',w:'#1a222c',v:'#20e8ff',N:'#20e8ff'},
titan:{K:'#10081e',C:'#3a2c5c',A:'#5c4a8a',B:'#8c78c4',V:'#ff4cf0',G:'#c050ff',j:'#3e2e66',l:'#ff4cf0',t:'#64529a',w:'#4a3a78',v:'#c050ff',N:'#ff4cf0'},
// police officers and their special unit: colors of helmet, vest, shoulders, legs and boots
police:{K:'#05060e',C:'#1a2444',A:'#243868',B:'#6a7eae',M:'#3a4e7e',V:'#38a0ff',G:'#122656',j:'#1b2a50',l:'#6a7eae',t:'#243868',w:'#3a4e7e',v:'#122656',N:'#38a0ff'},
swat:{K:'#05060e',C:'#12141c',A:'#1e2230',B:'#646876',M:'#343846',V:'#ff3040',G:'#0c101e',j:'#14161e',l:'#646876',t:'#1e2230',w:'#343846',v:'#0c101e',N:'#ff3040'},
// the Empire's airship: near-black violet with purple lights. high = high-level guards
high:{K:'#040308',C:'#14101e',A:'#241e34',B:'#8478a4',M:'#3a3150',V:'#a050ff',G:'#14101e',j:'#4a3e68',l:'#c090ff',t:'#241e34',w:'#3a3150',v:'#14101e',N:'#a050ff'},
captain:{K:'#040308',C:'#15111d',A:'#1f1a2a',B:'#6a5f84',M:'#2c253a',V:'#a050ff',G:'#15111d',j:'#c8ccd8',l:'#ffffff',t:'#1f1a2a',w:'#2c253a',v:'#15111d',N:'#a050ff'},
crew:{K:'#06050a',C:'#24202e',A:'#332e40',B:'#7a7390',M:'#484258',V:'#a050ff',G:'#24202e',j:'#2a2636',l:'#7a7390',t:'#332e40',w:'#484258',v:'#24202e',N:'#a050ff'}};
//@ PCACHE nysj9u
const PCACHE=new Map(),memo=(k,f)=>{let v=PCACHE.get(k);if(!v){v=f();PCACHE.set(k,v)}return v};
//@ hatPal 3lmsao
const hatPal=(col,vis)=>({K:shade(col,-46),C:shade(col,-22),A:col,B:shade(col,26),V:vis,G:vis,Y:'#e8c050',r:'#ff3060'});
//@ headPart r0y74u
function headPart(L){const a=L.arm.head,k='h'+[L.hs,L.hc,L.sk,L.hat,L.hatc,L.vis,L.eye||'',a||'',L.face||''].join('|');return memo(k,()=>{const c=document.createElement('canvas');c.width=20;c.height=14;const x=c.getContext('2d'),S=SKINC[L.sk],H=HAIRC[L.hc]||HAIRC.brown;
const pal={s:S[0],i:S[1],j:S[2],p:S[3],n:S[4],w:'#e6ebd6',e:L.eye||'#24222e',o:H[0],m:H[1],l:H[2]};
if(a==='wraith'){x.drawImage(pxPart(FACEG,pal),3,2);x.drawImage(pxPart(HATG.wraith,WRPAL),0,2);return c}
x.drawImage(pxPart(FACEG,pal),3,3);const covered=L.hat==='hood'||L.hat==='helm'||L.hat==='full'||L.hat==='crest'||L.hat==='flyer'||HATF[L.hat]>8||a;
if(L.face==='mask'){R(x,6,11,8,2,'#2e2a2c');R(x,7,11,6,1,'#443e40')}else if(L.face==='beard'){R(x,8,11,5,2,H[1]);R(x,10,11,2,1,S[3])}else if(L.face==='stache')R(x,9,11,4,1,H[1]);
if(!covered){const hr=HAIRG[L.hs];if(L.hat==='cap'||L.hat==='beanie'||L.hat==='side'||HATF[L.hat]){if(hr.slice(5).join(''))x.drawImage(pxPart(hr.map((r,i)=>i<5?'':r),pal),3,3)}else x.drawImage(pxPart(hr,pal),3,3)}
if(a){const T0=TIER[a],g2={scrap:'cap',bronze:'helm',steel:'helm',carbon:'full',titan:'crest'}[a];x.drawImage(pxPart(HATG[g2],T0),3,3)}
else if(HATF[L.hat]){x.clearRect(0,0,20,HATF[L.hat]);x.drawImage(pxPart(HATG[L.hat],{...TIER[L.hatc],V:L.vis,W:shade(L.vis,90),Y:'#e8c050'}),0,0)}
else if(L.hat)x.drawImage(pxPart(HATG[L.hat],hatPal(L.hatc,L.vis)),3,3);return c})}
//@ torsoPart 6qirgk
function torsoPart(L){const a=L.arm.chest,k='t'+[L.top,L.tc,L.in,L.neon,a||''].join('|');return memo(k,()=>{const c=document.createElement('canvas');c.width=20;c.height=14;const x=c.getContext('2d');
if(a==='wraith'){x.drawImage(pxPart(WTOR,WTPAL),0,2);return c}
if(TORF[L.top]){x.drawImage(pxPart(TORG[L.top],{...TIER[a],D:'#0c0e18',Y:'#e8c050'}),0,0);return c}
const pal={L:L.tc,M:shade(L.tc,-9),D:shade(L.tc,-24),K:shade(L.tc,-44),W:L.in,N:L.neon,Y:'#6a6020'};x.drawImage(pxPart(TORG[L.top],pal),5,2);
if(a)x.drawImage(pxPart(a==='titan'||a==='carbon'?PLG2:PLG,TIER[a]),2,0);return c})}
//@ RCACHE 42qpvd
const RCACHE=new Map();
//@ rotPart 1k8t9ta
function rotPart(src,px,py,a){const st=Math.round(a/(Math.PI/40)),key=st;let m=RCACHE.get(src);if(!m){m=new Map();RCACHE.set(src,m)}let q=m.get(key);if(q)return q;
if(st===0){q={c:src,x:px,y:py};m.set(key,q);return q}const an=st*Math.PI/40,ca=Math.cos(an),sa=Math.sin(an),rad=Math.ceil(Math.hypot(Math.max(px,src.width-px),Math.max(py,src.height-py)))+1,D=rad*2+1,c=document.createElement('canvas');c.width=c.height=D;
const sd=src.getContext('2d').getImageData(0,0,src.width,src.height).data,x=c.getContext('2d'),id=x.createImageData(D,D);for(let dy=-rad;dy<=rad;dy++)for(let dx=-rad;dx<=rad;dx++){const sx=Math.round(dx*ca+dy*sa+px),sy=Math.round(-dx*sa+dy*ca+py);if(sx<0||sy<0||sx>=src.width||sy>=src.height)continue;const i=(sy*src.width+sx)*4,j=((dy+rad)*D+dx+rad)*4;if(!sd[i+3])continue;id.data[j]=sd[i];id.data[j+1]=sd[i+1];id.data[j+2]=sd[i+2];id.data[j+3]=sd[i+3]}
x.putImageData(id,0,0);q={c,x:rad,y:rad};m.set(key,q);return q}
//@ blitRot 19fo9po
const blitRot=(c,src,px,py,x,y,a)=>{const q=rotPart(src,px,py,a);c.drawImage(q.c,Math.round(x)-q.x,Math.round(y)-q.y)};
//@ seg k7aahp
function seg(c,x0,y0,x1,y1,w,col){c.fillStyle=col;const dx=x1-x0,dy=y1-y0;if(Math.abs(dy)>=Math.abs(dx)){const a=dy<0?-1:1,n=Math.max(1,Math.round(Math.abs(dy)));for(let i=0;i<=n;i++)c.fillRect(Math.round(x0+dx*i/n-w/2),Math.round(y0)+a*i,w,1)}
else{const a=dx<0?-1:1,n=Math.max(1,Math.round(Math.abs(dx)));for(let i=0;i<=n;i++)c.fillRect(Math.round(x0)+a*i,Math.round(y0+dy*i/n-w/2),1,w)}}
//@ POSE 1g8v010
const POSE={stand:[0,0,0,.02,.04,-.02,.04,-.06,.12,.06,.12],stand2:[0,.03,.02,.02,.1,-.02,.1,-.1,.2,.02,.2],
crouch:[0,.16,-.1,1.25,1.5,-.12,1.35,.3,.9,.5,.9],slide:[0,-.26,.2,1.5,.42,.42,2.1,1.1,.3,-1,-.5],
ko:[0,-.98,.62,2.3,1.75,1.9,.95,1.3,.2,.02,-.15],thrown:[5,-1.12,.5,1.75,.7,1.35,.9,2.4,.3,-1.7,-.2],
buckle:[0,.28,.35,1.1,1.9,.2,1.7,-.2,.4,.3,.4],dead:[0,-1.52,-.05,1.5,.08,1.62,.5,-2.6,-.3,2.4,.4],
climb:[0,.02,.12,.9,1.5,.1,.5,2.7,.5,2.2,.9],up:[0,.1,-.06,.75,1.3,-.35,.7,-.8,.7,1,.9],fall:[0,-.06,.1,.4,.6,-.4,.7,1.9,.5,-1.6,-.4],
land:[0,.3,-.1,.9,1.5,.2,1.3,-.5,.4,.5,.7],glide:[0,.55,-.35,-.25,.3,-.5,.45,-.5,.3,.3,.4],swim:[0,1.35,-.9,-.2,.2,.1,.3,1.6,.2,1.2,.3]};
//@ SQH xzgn2b
const SQH=5.4;
//@ legTo 17gp3s
function legTo(q,i,fx,fy){const d=clamp(Math.hypot(fx,fy),2,THI+SHI-.05),a=Math.atan2(fx,fy)+Math.acos(clamp((THI*THI+d*d-SHI*SHI)/(2*THI*d),-1,1));q[i]=a;q[i+1]=Math.PI-Math.acos(clamp((THI*THI+SHI*SHI-d*d)/(2*THI*SHI),-1,1))}
//@ squatPose qoq9dn
function squatPose(o,w,mv){const q=[0,.42,-.34,0,0,0,0,.3,.9,.5,.9];if(o.cover)q[1]=.06;
if(!mv){const b=Math.sin(t*2)*.15;legTo(q,3,4.2,SQH+b);legTo(q,5,1.8,SQH+b);q[1]+=b*.12;return[q,18]}
const c=w*1.95/(Math.PI*2),h=SQH+Math.abs(Math.sin(c*Math.PI*2))*.5;
for(const [i,ph,x] of [[3,0,1.7],[5,.5,3.6]]){const u=((c+ph)%1+1)%1;let fx,l=0;if(u<.6)fx=4.4-7.6*u/.6;else{const k=(u-.6)/.4;fx=-3.2+7.6*(k*k*(3-2*k));l=Math.sin(k*Math.PI)*2.2}legTo(q,i,fx+x,h-l)}
q[1]+=Math.sin(c*Math.PI*4)*.03;q[7]+=Math.sin(c*Math.PI*2)*.12;q[9]-=Math.sin(c*Math.PI*2)*.12;return[q,34]}
//@ poseFor wbcx7e
function poseFor(o){const w=o.walk||0;if(o.act)return actPose(o);if(o.ej&&!(o.dying>0))return ejPose(o);
if(o.dead||o.dying>0)return shotPose(o);
if(o.ko>0)return o.ko>1.72?[POSE.thrown,20]:[POSE.ko,14];
if(o.climb){const s=Math.sin(w*1.2),q=POSE.climb.slice();q[3]=.55+s*.5;q[4]=1.1+s*.6;q[5]=.55-s*.5;q[6]=1.1-s*.6;q[7]=2.5+s*.45;q[9]=2.5-s*.45;return[q,24]}
if(o.glide)return[POSE.glide.map((v,i)=>i===3||i===5?v+Math.sin(t*3+i)*.08:v),10];
if(!o.ground)return[(o.vy||0)<0?POSE.up:POSE.fall,14];
if(o.slide>0)return[POSE.slide,20];
{const w2=wrest(o);if(w2)return wrestPose(w2)}
const dv=o.wk||o.ej||o===pl&&!onWalk()?0:o.dv||0,mv=Math.abs(o.vx||0)>8||dv>8;
if(o.duck||o.cover)return squatPose(o,w,mv);
if(o.land>0)return[POSE.land,26];
// limping: the near leg is hurt and dragged along half bent, the far leg does the work, bent over the leg that a hand holds (limpArm in rig.js)
if(mv&&o.limp>0){const s=Math.sin(w),c=Math.cos(w),b=Math.max(0,-s);return[[0,.5+b*.14,-.36-b*.08,.34-.2*s,.42+Math.max(0,-c)*.3,.5*s,.16+Math.max(0,c)*.75,-.3*s,.5,-.5*s-.25,.5],30]}
if(mv){const sp=Math.max(Math.abs(o.vx||0),dv*1.25),r=clamp((sp-60)/70,0,1),A=.52+r*.34,s=Math.sin(w),c=Math.cos(w);
return[[0,.05+r*.2,-.04-r*.14,s*A,.16+Math.max(0,c)*(.8+r*.6),-s*A,.16+Math.max(0,-c)*(.8+r*.6),-s*A*.9,.3+r*.9,s*A*.9,.3+r*.9],30]}
const b=(Math.sin(t*2.1+(o.ox||0))+1)/2;return[POSE.stand.map((v,i)=>v+(POSE.stand2[i]-v)*b),12]}
//@ easePose 12txyny
function easePose(o){const[q,rate]=poseFor(o),dtp=o.rt===undefined?1:Math.min(.1,Math.max(0,t-o.rt));o.rt=t;{const h=o.limp>0&&o.ground&&Math.abs(o.vx||0)>8&&!(o.ko>0||o.dying>0||o.dead||o.slide>0||o.duck||o.cover||o.climb||o.ej)?1:0;o.lh=(o.lh||0)+(h-(o.lh||0))*(1-Math.exp(-dtp*9))}if(!o.rp||dtp>=.1&&o.far)o.rp=q.slice();else{const k=1-Math.exp(-dtp*rate);for(let i=0;i<q.length;i++)o.rp[i]+=(q[i]-o.rp[i])*k}return o.rp}
//@ THI 3hozgu
const THI=5.4,SHI=5.2,UAR=4.5,FAR=3.9;
//@ skel 17zzky7
function skel(p){const s={},la=p[1];const leg=(x,a,k)=>{const kx=x+Math.sin(a)*THI,ky=Math.cos(a)*THI,b=a-k;return{kx,ky,ax:kx+Math.sin(b)*SHI,ay:ky+Math.cos(b)*SHI,b}};
s.F=leg(1,p[3],p[4]);s.B=leg(-1.5,p[5],p[6]);const nx=Math.sin(la)*9.5,ny=-Math.cos(la)*9.5;
const foot=l=>l.ay+(Math.abs(l.b)<.5?2.6:2);const low=Math.max(foot(s.F),foot(s.B),3,ny+2.5,ny-Math.cos(la+p[2])*5+3.5);
s.hy=-low-p[0];s.nx=nx;s.ny=ny;const ca=Math.cos(la),sa=Math.sin(la);s.sh=(x,y)=>[x*ca-y*sa,x*sa+y*ca];return s}
//@ drawRig uupd9e
function drawRig(o,L,opt={}){const f=o.face;let p=easePose(o);if(o.atk&&!o.dead&&!(o.ko>0))p=atkPose(o,p);const s=skel(p),c=rg,X=ROX,Y=ROY+s.hy;c.clearRect(0,0,RW,RH2);
const A=L.arm,la=p[1],S=SKINC[L.sk],chT=A.chest&&A.chest!=='wraith'?TIER[A.chest]:null;
const sleeve=L.bare&&!A.chest?S[1]:A.chest==='wraith'?'#232323':chT&&A.chest!=='bronze'&&A.chest!=='steel'?chT.C:L.tc,fore=chT?(A.chest==='bronze'||A.chest==='steel'?L.tc:chT.A):A.chest==='wraith'?'#141414':sleeve;
const swd=clamp((o.vx||0)*f*.05,-3,5);
const lying=Math.abs(la)>.8;
// coat tails / the dark cape
if((A.legs==='wraith'||A.chest==='wraith'||L.coat)&&!lying){const w=A.legs==='wraith'||A.chest==='wraith',n=Math.round(Math.min(12,-s.hy-2)),cc=w?'#141414':shade(L.tc,-18);for(let i=0;i<n;i++){const k=i/12,x=Math.round(X-5-k*(w?3.2:1)-swd*k-Math.sin(t*3+i*.4)*k),wd=Math.round((w?5:7)+k*2);R(c,x,Math.round(Y)+i,wd,1,'#000000');R(c,x+1,Math.round(Y)+i,wd-2,1,i%4===3&&w?'#232323':cc)}}
// arms: angle measured from straight down, forwards positive
const g0=!o.rest&&!opt.noArm&&!o.noArm&&opt.gun,aimA=(f>0?o.ang||0:Math.PI-(o.ang||0));let aim=Math.atan2(Math.sin(aimA),Math.cos(aimA));if(o.reloading>0)aim=.75+Math.sin(t*14)*.08;if(o.cover)aim=-1.25;
const lh=!lying&&!o.atk&&o.lh>.02?o.lh:0,
cw=o.ej&&o.ej.ph==='crawl'&&!(o.dying>0)?o.ej.cy:null,cs=cw===null?0:Math.sin(cw),cc2=cw===null?0:Math.cos(cw),kick=o.kick||0,shF=s.sh(cw===null?-3.5:-.6,-7.5),shB=s.sh(cw===null?2.6:1,-7.5),hnd=(sh,k,d)=>[X+sh[0]+1.2-3.4*k,ROY-1.2-1.9*Math.max(0,d)];
const arm=(sh,a1,a2,back,tgt)=>{let x0=X+sh[0],y0=Y+sh[1],ex,ey,hx,hy;if(tgt){let dx=tgt[0]-x0,dy=tgt[1]-y0,d=Math.hypot(dx,dy)||1;const z=o.hk?clamp(d/(UAR+FAR-.2),1,1.3):1,U=UAR*z,W=FAR*z,m=U+W-.2;if(d>m){dx*=m/d;dy*=m/d;d=m}const q=Math.acos(clamp((U*U+d*d-W*W)/(2*U*d),-1,1)),b=Math.atan2(dy,dx)+q;ex=x0+Math.cos(b)*U;ey=y0+Math.sin(b)*U;hx=x0+dx;hy=y0+dy}
else{const a=a1+la*.6;ex=x0+Math.sin(a)*UAR;ey=y0+Math.cos(a)*UAR;const b=a+a2;hx=ex+Math.sin(b)*FAR;hy=ey+Math.cos(b)*FAR}
if(o.dead||o.dying>0){ey=Math.min(ey,ROY-2);hy=Math.min(hy,ROY-2)}
const ol=A.chest==='wraith'?'#000000':shade(L.tc,-44),dk=back?-16:0,c1=dk?shade(sleeve,dk):sleeve,c2=dk?shade(fore,dk):fore;
seg(c,x0,y0,ex,ey,4,ol);seg(c,ex,ey,hx,hy,4,ol);R(c,Math.round(hx)-2,Math.round(hy)-1,4,4,L.glove?shade(L.glove,-26):S[4]);seg(c,x0,y0,ex,ey,2,c1);seg(c,ex,ey,hx,hy,2,c2);
R(c,Math.round(hx)-1,Math.round(hy),2,2,L.glove||(back?S[0]:S[1]));if(chT&&!back&&A.chest!=='steel'&&A.chest!=='bronze')R(c,Math.round((ex+hx)/2)-1,Math.round((ey+hy)/2),2,1,chT.N);
if(chT){R(c,Math.round(x0)-2,Math.round(y0)-1,4,3,chT.j);R(c,Math.round(x0)-1,Math.round(y0)-1,1,1,chT.l)}return[hx,hy]};
let gunT=null;if(g0){const G=opt.gun,lng=G.fx!==undefined,rd=lng?5:8.6,sx=X+shF[0]+2.5,sy=Y+shF[1]+.5-4*(o.ads||0),back=kick*2.2,ca=Math.cos(aim-kick*.2),sa=Math.sin(aim-kick*.2);const hx=sx+ca*(rd-back),hy=sy+sa*(rd-back);gunT={G,x:hx,y:hy,a:aim-kick*.2,hand:[hx,hy],fore:lng?[hx+ca*(G.fx-G.gx)-sa*(G.fy-G.gy),hy+sa*(G.fx-G.gx)+ca*(G.fy-G.gy)]:null}}
const guard=!g0&&!o.atk&&!lying&&!o.dead&&!(o.ko>0)&&!o.climb&&!opt.knife&&(o===pl?o.guardT>0&&!pl.detained:(o.fgt>0||o.brw>t)&&pl.detained!==o&&Math.abs(o.x-pl.x)<60);
// limping: the free hand holds the hurt leg above the knee. With a gun or a knife in the near hand it is the far one
const hT=k=>handAt(o,s,k,X,Y),nearFree=!gunT&&!opt.knife&&!guard,limpArm=(sh,a1,a2,back)=>{const a=a1+la*.6,x=X+sh[0]+Math.sin(a)*UAR+Math.sin(a+a2)*FAR,y=Y+sh[1]+Math.cos(a)*UAR+Math.cos(a+a2)*FAR,hx=X+1.8+(s.F.kx-1)*.72,hy=Y+s.F.ky*.62;return arm(sh,0,0,back,[x+(hx-x)*lh,y+(hy-y)*lh])};
if(hT('B'))arm(shB,0,0,1,hT('B'));else if(lh&&!nearFree&&cw===null);else if(gunT)arm(shB,0,0,1,gunT.fore||(lying?null:[gunT.hand[0]-1,gunT.hand[1]+1]));else if(cw!==null)arm(shB,0,0,1,hnd(shB,-cs,cc2));else if(guard)arm(shB,1.3,1.4,1);else arm(shB,p[9],p[10],1);
// legs
const wl=A.legs==='wraith',lt=!wl&&A.legs?TIER[A.legs]:null,bt=A.boots==='wraith'?{A:'#2b2b2b',B:'#3a3a3a',C:'#111111',K:'#000000',V:'#4b4a4b'}:A.boots?TIER[A.boots]:null,trF=wl?'#2b2b2b':L.tr,ol=wl?'#000000':L.ol;
const leg=(l,hx,back)=>{const x0=X+hx,y0=Y,kx=X+l.kx,ky=Y+l.ky,ax=X+l.ax,ay=Y+l.ay,b=l.b,col=back?shade(trF,-8):trF;
const flat=Math.abs(b)<.55||Math.abs(ay+2.6-ROY)<1.2&&b>-1&&b<1,sb=bt?bt.A:L.shoe,sh2=bt?bt.B:shade(L.shoe,26),shd=bt?bt.C:shade(L.shoe,-34),oc=bt?bt.K:ol;
seg(c,x0,y0,kx,ky,5,ol);seg(c,kx,ky,ax,ay,5,ol);
const fx=Math.round(ax),fy=Math.round(ay);if(flat){R(c,fx-3,fy-(bt?2:0),bt?7:7,bt?5:3,oc)}else{const u=Math.cos(b),v=-Math.sin(b);seg(c,ax-u,ay-v,ax+u*3.4,ay+v*3.4,4,oc)}
seg(c,x0,y0,kx,ky,3,col);seg(c,kx,ky,ax,ay,3,col);
if(wl){seg(c,x0+.6,y0+2,kx+.6,ky-1,1,'#656565');seg(c,kx+.6,ky+2,ax+.6,ay-1,1,'#656565')}
if(lt){seg(c,(x0+kx)/2,(y0+ky)/2-1,kx,ky-1,3,lt.A);seg(c,kx+(ax-kx)*.25,ky+(ay-ky)*.25,ax,ay-1,3,lt.A);seg(c,kx+(ax-kx)*.3+1,ky+(ay-ky)*.3,ax+1,ay-1,1,lt.B);R(c,Math.round(kx)-1,Math.round(ky)-1,3,2,lt.C);R(c,Math.round(kx),Math.round(ky)-1,2,1,lt.V)}
if(flat){if(bt){R(c,fx-2,fy-1,3,2,sb);R(c,fx,fy-1,1,1,bt.V)}R(c,fx-2,fy+(bt?1:0),bt?5:5,1,sb);R(c,fx,fy+(bt?1:0),2,1,sh2);R(c,fx-2,fy+(bt?1:1),5,bt?1:1,back?shd:sb);R(c,fx+1,fy+1,1,1,sh2)}else{const u=Math.cos(b),v=-Math.sin(b);seg(c,ax,ay,ax+u*3,ay+v*3,2,back?shd:sb)}};
leg(s.B,-1.5,1);leg(s.F,1,0);if(lh&&!nearFree&&cw===null)limpArm(shB,p[9],p[10],1);
// torso
const tp=torsoPart(L);if(Math.abs(la)<.34){const x0=Math.round(X)-10,y0=Math.round(Y)-12;for(let r=0;r<14;r++){const off=Math.round(Math.sin(la)*(12-r));c.drawImage(tp,0,r,20,1,x0+off,y0+r+Math.round((1-Math.cos(la))*4),20,1)}}
else{blitRot(c,tp,10,12,X,Y,la)}
if(o.pack)drawPack(c,s,X,Y,la,o);
// head
{const hp=headPart(L),ha=la*.55+p[2],hx=X+s.nx,hy=Y+s.ny;blitRot(c,hp,10,13,hx,hy,Math.abs(la)>.5||Math.abs(ha)>.42?la+p[2]:0)}
if(hT('F')){const h=arm(shF,0,0,0,hT('F'));if(o.bound)drawBonds(c,h,o)}else if(gunT){const G=gunT.G;blitRot(c,G.c,G.gx,G.gy,gunT.x,gunT.y,gunT.a);arm(shF,0,0,0,gunT.hand)}
else if(cw!==null)arm(shF,0,0,0,hnd(shF,cs,-cc2));else if(guard)arm(shF,0,0,0,[X+shF[0]+5,Y+shF[1]-1+Math.sin(t*7+(o.ox||0))*.7]);else if(lh&&nearFree)limpArm(shF,p[7],p[8],0);else{const h=arm(shF,p[7],p[8],0);if(opt.knife&&!lying){const K2=opt.knife;blitRot(c,K2.c,K2.gx,K2.gy,h[0],h[1]+1,bladeA(o));R(c,Math.round(h[0])-1,Math.round(h[1]),2,2,S[1])}}
// only the near arm: for a hand that lies on somebody who stands in front
if(opt.armOnly){c.clearRect(0,0,RW,RH2);if(hT('F')){const h=arm(shF,0,0,0,hT('F'));if(o.hk.F.at==='mouth'&&o.hk.F.k>.6){const G=L.glove||S[1];R(c,Math.round(h[0])-2,Math.round(h[1])-2,6,4,shade(G,-26));R(c,Math.round(h[0])-1,Math.round(h[1])-1,5,2,G)}}}
const sx=Math.round(o.x+(o.dead||o.dying>0?shotX(o):0)-camX),sy=Math.round(o.y-camY)-(opt.lift||0);
if(!opt.noShadow&&(o.ground||lying)&&!o.climb){g.globalAlpha=(opt.a??1)*.3;R(g,sx-(lying?15:7),sy-1,lying?30:14,2,'#000');}
g.globalAlpha=opt.a??1;g.save();g.translate(sx,sy);if(f<0)g.scale(-1,1);if(opt.rot){g.translate(0,-14);g.rotate(opt.rot);g.translate(0,14)}g.drawImage(RB,-ROX,-ROY);g.restore();g.globalAlpha=1;
if(gunT&&!opt.rot){const mz=[gunT.G.mx-gunT.G.gx,gunT.G.my-gunT.G.gy],lz=gunT.G.lx!==undefined?[gunT.G.lx-gunT.G.gx,gunT.G.ly-gunT.G.gy]:null,ca=Math.cos(gunT.a),sa=Math.sin(gunT.a),W=q=>({x:o.x+f*(gunT.x-ROX+q[0]*ca-q[1]*sa),y:o.y-(opt.lift||0)+gunT.y-ROY+q[0]*sa+q[1]*ca});o.mzp=W(mz);o.lzp=lz?W(lz):null}else{o.mzp=null;o.lzp=null}}
//@ GUNART 1crtazz
const GUNART={pistol:{g:["AAAAAAAAAAA","ACBBZBZBBBA","AABBAAAAAAA",".ABA.DDDV..",".ABA.......",".AAA......."],gx:2,gy:3,m:[11,1],l:[8,3]},
revolver:{g:["..A.AAAAAAAAA",".AACBBBBBBBBA",".ABZEEZAAAAAA",".ABAEEADDDV..",".ABA.........","AABA........."],gx:2,gy:3,m:[13,1],l:[10,3]},
shotgun:{g:["........Z.Z.Z.Z........","AAA..AAAAAAAAAAAAAAAAAA","ABBAAABBBBBBCCCCCCCCCCA","ABBBBBBBZZBBAAAAAAAAAAA","AAAAAABAAAAAEBEBEBA....","......BA....AAAAAADDDV.","......AA..............."],gx:7,gy:4,f:[15,4],m:[23,2],l:[21,5]},
tesla:{g:["....AAAAAA.........","....ACBBDA.........","AA.AAAAAAAAAAAAAA..","ABAABBBTBTBTBBBBBAA","ABBBBBBTBTBTBBAAAA.","AAAAABAAAAAA.DDDV..",".....BA.AEA........",".....AA.AEA........","........AAA........"],gx:6,gy:5,f:[13,5],m:[19,3],l:[16,5]},
rifle:{g:[".....AAAAAAAAA...........",".....ACBBBBDA............","......AAAAAA..Z.Z.Z.Z.Z..","AAA.AAAAAAAAAAAAAAAAAAAAA","ABBABBBBBBBBBBBBBBBBBBBBA","ABBBBAABZBZZBZBAAAAAAAAA.","AAA..A..AAAAAA..DDDDV....",".........AEEA............",".........AEEA............",".........AAAA............"],gx:6,gy:6,f:[15,6],m:[25,4],l:[20,6]},
hunt:{g:["........AAAAAAAAAA...........","........ATBBBBBBTA...........",".........AA.AA.AA............",".HHA...AAAAAAAAAAAAAAAAAAAAAA","HIIHHHAABBBZZBBCCCCCCCCCCCCCA","HIIIIIHHAAAAAAHHHHHHHHH......","HIIHHIIH.AEA.HIIIIIIIH.......","HHH..HHA.AAA.AAAAAAAA........"],gx:8,gy:5,f:[17,5],m:[29,4],l:[19,6]},
knife:{g:["........CCC.","DDDDZCCCCCCC","DDDDZVVVVVV.","............"],gx:2,gy:2,m:[12,1]},
rod:{g:["AAAAAEEEEEEEEEEEE","...AA............"],gx:2,gy:1,m:[17,0]}};
//@ GUNART+1 9b9o1f
Object.assign(ACOL,{A:'#2e2e33',B:'#4c4c52',C:'#77777f',D:'#212126',E:'#6c6c74',Z:'#000000',V:'#8045ff',W:'#4200c7',T:'#38e8ff',H:'#4a2c20',I:'#8a5638'});
//@ GUNART+2 19uqjra
for(const id in GUNART){const W=WEAP[id];if(!W)continue;W.grid=GUNART[id].g.map(r=>'......'+r);const G=GUNART[id];W.grid.gun=G;if(W.muzzle)W.muzzle=G.m[0]-G.gx+(G.f?5:9)}
//@ GUNART+3 1u178zu
GFC.clear();
//@ LASERS p4crh9
const LASERS={lviolet:['#4200c7','#5500ff','#8c00ff','#8045ff','#bd2ded','#d072ed'],lred:['#7a0018','#c80028','#ff1838','#ff4058','#ff6a70','#ff9a90'],lcyan:['#005a8c','#0090d0','#00c8ff','#38e8ff','#80f0ff','#b8f8ff'],lamber:['#7a2a00','#c84a00','#ff7a10','#ff9a40','#ffb870','#ffd8a0'],lgreen:['#00602a','#00a040','#10e060','#48ff88','#90ffb0','#c0ffd0']};
//@ LASK 6rrm0s
const LASK=['violet','red','cyan','green','off'],LASL={violet:'V',red:'X',cyan:'T',green:'U'};
//@ LASK+1 1dixes1
ACOL.X='#ff2040';
//@ LASK+2 msfge
ACOL.U='#30ff70';
//@ laserOf 1h0zvv0
const laserOf=it=>it&&WEAP[it.id].mag?(attOf(it).laser||'off'):'off';
//@ gridFor 1exmrnf
function gridFor(it){if(!it)return HAND;const W=WEAP[it.id];if(W.isAmmo)return HAND;const G=W.grid.gun;if(!G||!W.mag)return W.grid;const a=attOf(it),lz=laserOf(it);if(!a.optic&&!a.muzzle&&!a.mag&&lz==='violet')return W.grid;
const key=[it.id,a.optic||'',a.muzzle||'',a.mag||'',lz].join('|');if(GFC.has(key))return GFC.get(key);const up=a.optic?3:0,dn=a.mag?2:0,w0=G.g[0].length,mz=a.muzzle==='sil'?6:a.muzzle==='comp'?3:0;
const rows=[];for(let i=0;i<up;i++)rows.push(Array(w0+mz).fill('.'));for(const r of G.g)rows.push([...r.padEnd(w0+mz,'.')]);for(let i=0;i<dn;i++)rows.push(Array(w0+mz).fill('.'));
const put=(x,y,art)=>art.forEach((r,j)=>[...r].forEach((ch,i)=>{if(ch!=='.'&&rows[y+j]&&x+i>=0&&x+i<w0+mz)rows[y+j][x+i]=ch}));
const m=[G.m[0]+mz,G.m[1]+up];if(a.muzzle==='sil')put(G.m[0]-1,m[1]-1,['AAAAAAA','DBBBBBD','AAAAAAA']);else if(a.muzzle==='comp')put(G.m[0]-1,m[1]-1,['AZAA','ABAC','AZAA']);
if(a.optic){let top=0;const cx=G.gx+(G.f?3:3);for(;top<rows.length&&(rows[top][cx]==='.'||rows[top][cx+2]==='.');top++);put(cx-2,Math.max(0,top-3),a.optic==='tele'?['AAAAAAAAA','ACBBBBBBT','.AA...AA.']:['AAAAAA','ACBBBT','..AA..'])}
if(a.mag){const f=G.f?G.f[0]-4:G.gx,y=up+(G.f?G.gy+1:G.g.length-1);put(f-1,y,['.AAAA.','AEEEEA','AEZZEA','.AAAA.'])}
if(lz!=='violet')for(const r of rows)for(let i=0;i<r.length;i++)if(r[i]==='V'){if(lz==='off'){r[i]='.';for(let k=1;k<4;k++)if(r[i-k]==='D')r[i-k]='.'}else r[i]=LASL[lz]}
const out=rows.map(r=>'......'+r.join(''));out.gun={gx:G.gx,gy:G.gy+up,f:G.f?[G.f[0],G.f[1]+up]:undefined,m,l:lz==='off'?undefined:[G.l[0],G.l[1]+up]};GFC.set(key,out);return out}
//@ TOPS 5a0hll
const TOPS=['shirt','jacket','neon','vest','suit'],TOPN=['SWEATER','JACKET','NEON SUIT','TECH VEST','SUIT'],TOPC=['#656565','#2a2e3a','#3a2a5a','#1e4a5a','#5a1e3a','#7a2a1e','#6a5a2a','#20382e','#a8acb8'];
//@ TRSC jvh80
const TRSC=['#2b2b2b','#1e2440','#3a2a44','#2a3a34','#4a3a2a','#5a5c68'],SHOEC=['#a6a6a6','#3a3a42','#ff3d7a','#38e8ff','#c8a030'],HATL=[null,'cap','beanie','hood','visor','phones'],HATLN=['NONE','CAP','BEANIE','HOOD','VISOR','HEADSET'];
//@ HAIRL 1k34050
const HAIRL=Object.keys(HAIRG),HAIRCL=Object.keys(HAIRC),NEONC=['#8045ff','#38e8ff','#ff3d9a','#54f08c','#ffb040','#ff3040'],FACEL=['NONE','STUBBLE','BEARD'];
//@ LOOK cpeluu
let LOOK={top:0,tc:0,coat:0,tr:0,shoe:0,hat:0,neon:0,sk:0,hs:0,hc:0,eye:0,face:0};
//@ GEAR 1txogn8
const GEAR={head:null,chest:null,legs:null,boots:null};
//@ buildLook zunubc
function buildLook(){const L=LOOK;MYL=lk({top:TOPS[L.top],tc:TOPC[L.tc],coat:L.coat,tr:TRSC[L.tr],ol:L.tr?shade(TRSC[L.tr],-34):'#00002e',shoe:SHOEC[L.shoe],hat:HATL[L.hat],hatc:shade(TOPC[L.tc],L.tc===8?-90:10),vis:NEONC[L.neon],neon:NEONC[L.neon],sk:L.sk,hs:HAIRL[L.hs],hc:HAIRCL[L.hc],eye:['#24222e','#2a5ab0','#2a7a4a','#c02040','#20e8ff'][L.eye],face:[null,'stache','beard'][L.face],arm:GEAR})}
//@ SHOT 12la0b5
const SHOT={
headF:{thud:.4,dx:-7,lie:-1,pool:11,k:[[.06,[0,-.3,-.95,.12,.2,-.1,.25,.5,.3,-.3,.3]],[.2,[1,-.8,-.7,.75,.35,.45,.7,1.9,.3,1.5,.4]],[.38,[0,-1.5,-.12,1.75,.25,1.5,.3,.2,-.2,-.9,-.2]],[.48,[1.5,-1.44,.18,1.6,.3,1.52,.35,-.3,-.2,-1.2,-.1]],[.62,[0,-1.55,-.04,1.55,.06,1.62,.3,-.75,-.1,2.45,.1]]]},
headB:{thud:.44,dx:7,lie:1,pool:11,k:[[.06,[0,.22,.85,.05,.1,-.1,.15,-.5,.1,-.6,.1]],[.24,[0,.75,.35,-.45,.15,-.7,.25,-1.3,.1,-1.5,.1]],[.43,[0,1.5,-.05,-1.4,.3,-1.55,.5,-2.3,-.1,-2.5,-.1]],[.52,[1,1.42,-.25,-1.45,.4,-1.5,.6,-2.3,-.1,-2.5,-.1]],[.66,[0,1.54,.02,-1.52,.05,-1.62,.12,-2.42,-.05,-2.55,0]]]},
headU:{thud:.5,dx:-2,lie:-1,pool:10,k:[[.07,[0,.12,.8,.5,.9,-.1,.8,.1,.1,-.1,.1]],[.26,[0,.35,.75,1.5,2.2,.7,2.1,.2,.1,-.1,.1]],[.4,[0,-.35,.6,1.9,2.2,1.6,1.9,.3,.2,-.3,.1]],[.58,[0,-1.45,.2,2.2,2.1,1.55,.3,.9,.3,-.5,.1]],[.8,[0,-1.52,0,2.1,1.95,1.58,.1,1.5,.3,-.8,0]]]},
chestF:{thud:.66,dx:-13,lie:-1,pool:7,k:[[.07,[0,-.35,.5,.35,.3,-.15,.3,1.3,.2,1,.2]],[.24,[0,-.28,.3,.55,.35,-.65,.35,.9,1.6,-.7,.4]],[.42,[0,-.5,.25,.95,.9,.1,1.15,.8,1.9,-1.1,.2]],[.64,[0,-1.45,.15,1.95,.7,1.7,.8,1.9,1.1,-.9,-.1]],[.74,[1.2,-1.42,.3,1.7,.5,1.6,.6,1.6,1.3,-1,-.1]],[.92,[0,-1.53,-.03,1.52,.1,1.95,1.25,1.25,1.75,-.75,-.1]]]},
chestB:{thud:.8,dx:12,lie:1,pool:7,k:[[.07,[0,-.28,-.65,.2,.4,-.4,.5,-1.3,.3,-1.6,.3]],[.24,[0,-.05,-.5,.7,.5,-.5,.6,-.9,.4,-1.2,.5]],[.46,[0,.15,-.3,.35,1.75,-.05,1.65,-.4,.3,-.6,.4]],[.62,[0,.55,-.2,.05,1.6,-.15,1.7,.9,.5,-.4,.4]],[.8,[0,1.45,-.2,-1.2,.5,-1.45,.8,.9,.4,-1.5,.2]],[.98,[0,1.53,.02,-1.5,.06,-1.6,.55,.75,.1,-2.3,.1]]]},
chestU:{thud:.92,dx:3,lie:1,pool:7,k:[[.08,[0,.35,.3,.7,1.2,.1,1.1,.6,1.9,.2,.4]],[.26,[0,.2,.5,.3,1.85,0,1.75,.4,2.2,-.2,.3]],[.56,[0,.38,.6,.3,1.9,0,1.8,.3,2.2,-.1,.3]],[.9,[0,1.4,.1,-.75,1,-1.35,.5,-.4,1.8,.6,.3]],[1.08,[0,1.52,0,-1.2,.75,-1.6,.1,.4,1.5,.7,.1]]]},
bellyF:{thud:1.1,dx:-5,lie:1,pool:3,k:[[.08,[0,.75,-.35,-.05,.15,-.3,.1,.9,.9,.8,1]],[.3,[0,.95,-.2,.45,.75,-.1,.7,-.5,1.7,-.4,1.8]],[.52,[0,.8,.1,.4,1.85,.1,1.75,-.5,1.8,-.4,1.8]],[.8,[0,.9,.3,.4,1.9,.1,1.8,-.5,1.8,-.4,1.8]],[1.08,[0,1.62,.35,.45,2,.2,1.95,-1,1.7,-.9,1.7]],[1.25,[0,1.72,.3,.5,2.05,.25,2,-1.1,1.7,-1,1.7]]]},
bellyB:{thud:.98,dx:8,lie:1,pool:2,k:[[.08,[0,-.42,-.3,-.25,.35,-.5,.4,-.6,-.2,-.5,-.6]],[.3,[0,-.35,-.45,.15,1,-.35,.9,-.9,-.9,.6,.5]],[.52,[0,-.3,-.35,.15,1.7,-.15,1.6,-.9,-.9,.3,.4]],[.74,[0,.35,-.1,.1,1.65,-.15,1.7,-1,-.8,1,.4]],[.96,[0,1.42,-.35,-1,.9,-1.4,.6,-1.6,-.5,.9,.2]],[1.15,[0,1.52,0,-1.55,1.2,-1.55,.05,-1.9,-.6,.7,.05]]]},
bellyU:{thud:.42,dx:-3,lie:-1,pool:3,k:[[.08,[0,.5,.2,.6,1,.1,1,.2,1.8,.1,1.6]],[.4,[0,.12,.35,1.5,.55,1.35,.7,.4,1.9,.2,1.8]],[.52,[1,.3,.5,1.5,.6,1.35,.75,.3,1.9,.2,1.8]],[.95,[0,-.15,.7,1.5,.4,1.4,.6,.5,1.8,-.5,.1]],[1.25,[0,-1.3,.4,1.7,.9,1.6,.7,1,1.8,-.6,.1]],[1.42,[0,-1.52,.02,2.05,1.35,1.58,.15,1.3,1.8,-.8,0]]]},
legsF:{thud:.42,dx:6,lie:1,pool:-7,k:[[.09,[0,.4,-.35,-.75,.7,.15,.4,1.3,.4,.9,.5]],[.26,[0,.95,-.6,-1.1,.6,-.2,.9,1,.3,.7,.4]],[.42,[0,1.32,-.7,-1.3,.5,-1.1,.7,-.3,.9,-.1,.9]],[.8,[0,1.2,-.75,-1.35,.3,-1.1,.9,-.6,.3,.5,.3]],[1.1,[0,1.28,-.5,-1.4,.2,-1.3,.5,.4,.3,-.4,.6]],[1.35,[0,1.53,.02,-1.5,.05,-1.35,.75,.75,.05,-.2,1.3]]]},
legsB:{thud:.36,dx:-4,lie:-1,pool:-7,k:[[.08,[0,-.25,.2,.85,1.5,-.1,.4,.7,.3,.9,.4]],[.34,[0,-.4,.3,1.9,1.2,1.35,.5,-.7,.2,-1,.1]],[.46,[1,-.1,.4,2,1.5,1.4,.4,.9,.5,.8,.6]],[.95,[0,-.2,-.45,2.05,1.6,1.45,.3,1.15,.4,1,.5]],[1.25,[0,-1.3,.2,1.9,1.1,1.55,.2,1.2,.3,-.6,.1]],[1.42,[0,-1.53,0,1.6,.3,1.58,.05,1.9,.2,-.9,0]]]},
legsU:{thud:1.1,dx:4,lie:1,pool:-5,k:[[.09,[0,.45,.1,.9,1.7,-.1,1,.4,.4,-.5,.3]],[.28,[0,.6,-.3,1.35,1.5,-.15,1.55,.2,.4,-.3,.3]],[.72,[0,.72,-.45,1.35,1.5,-.15,1.55,0,.5,-.3,.3]],[1.08,[0,1.42,-.2,-.6,1.2,-1.2,.6,.8,.5,-.6,.8]],[1.28,[0,1.52,.02,-1.1,1.05,-1.58,.08,.6,.4,-.7,1]]]}};
//@ shotOf 1r55w1d
function shotOf(o){const tt=o.dead?o.dt||0:2.2-o.dying;if(o.sf&&tt>=o.sf.tt-.01){o.sf.tt=tt;return o.sf}
const b=o.hb&&Math.abs(t-tt-o.hb.t)<.2?o.hb:null,m=o!==pl&&pl.atk?pl.atk.k:'';let a='chest',d='F';
if(b){const h=b.h+(o.slide>0?11:o.duck||o.cover?8:0);a=h>23?'head':h>17.5?'chest':h>13?'belly':'legs';d=b.vy>Math.abs(b.vx)*.9?'U':b.vx*o.face>0?'B':'F'}
else if(o!==pl){a=m==='khi'||m==='upper'?'head':m==='klo'||m==='kick'?'legs':m?'belly':'chest';d=(pl.x-o.x)*o.face<0?'B':'F'}
const la=o.rp?o.rp[1]:0,q=SHOT[a+d];if(Math.abs(la)>1)return o.sf={tt,q:{...q,thud:0,dx:0,lie:la>0?1:-1},p:la>0?SHOT.chestB:SHOT.chestF};return o.sf={tt,q}}
//@ shotPose gf9nyy
function shotPose(o){const S=shotOf(o),K=(S.p||S.q).k,n=K.length;if(S.p||S.tt>=K[n-1][0])return[K[n-1][1],S.p?12:26];
let i=0;while(S.tt>K[i][0])i++;if(!i)return[K[0][1],34];const u=(S.tt-K[i-1][0])/(K[i][0]-K[i-1][0]),e=u*u*(3-2*u),a=K[i-1][1];return[a.map((v,j)=>v+(K[i][1][j]-v)*e),34]}
//@ shotX ch0qib
function shotX(o){const S=shotOf(o),u=clamp(S.tt/Math.max(.3,S.q.thud),0,1);return o.face*S.q.dx*(1-(1-u)*(1-u))}
//@ ACTP stkg7e
const ACTP={attention:[0,-.04,-.05,.02,.02,-.03,.02,.02,.04,.02,.04],listen:[0,.3,-.2,.42,.6,-.3,.35,1.5,1.9,.5,.9],creep:[0,.3,-.2,.6,.8,-.45,.6,.9,1,.7,1],
reach:[0,.32,-.2,.6,.6,-.6,.35,1.6,.2,1.5,.3],hold:[0,.1,-.05,.42,.5,-.42,.3,1.4,1.2,1.3,1.2],holdB:[0,.02,.02,.55,.6,-.5,.35,1.4,1.2,1.3,1.2],
yank:[1,-.3,-.2,.6,.5,-.1,.3,1.6,1.9,1.4,1.9],kickA:[2.5,-.34,-.2,1.25,.5,-.1,.5,1.6,1.9,1.4,1.9],kickB:[1.5,-.24,0,.1,.6,1.05,.7,1.6,1.9,1.4,1.9],
wind:[0,-.1,.1,.4,.4,-.42,.3,2.9,1.1,1.2,1],strike:[0,.34,.12,.6,.6,-.5,.3,1.5,.5,1,.8],jolt:[0,.35,.75,.3,.6,-.2,.5,.2,.2,-.2,.3],sag:[0,.3,.8,.65,1.8,.1,1.7,.1,.2,-.1,.2],
down:[0,1.5,-.05,-1.45,.35,-1.55,.4,.7,.2,-2.3,-.1],flat:[0,1.54,.02,-1.52,.06,-1.6,.3,.75,.1,-2.4,0],
slump:[1.6,.42,.75,.42,2.02,.2,1.95,-.5,.2,-.5,.2],wake:[1.6,.16,-.1,.42,2.02,.2,1.95,-.5,.2,-.5,.2],turn:[1.6,.05,-.35,.42,2.02,.2,1.95,-.5,.2,-.5,.2],
kneel:[0,.34,-.05,1.3,1.6,-.1,1.6,1,.8,.8,.9],rise:[0,.16,.1,.7,1,-.3,.8,.6,.8,.4,.8],
proud:[0,-.1,-.12,.1,.05,-.14,.05,-.55,.5,-.6,.5],point:[0,.1,-.08,.3,.15,-.25,.1,1.62,.02,-.55,.5],chamber:[1,-.12,.1,1.75,2.05,-.08,.15,-.4,1,.8,1],
boot:[.5,-.42,.35,1.62,.05,-.2,.12,-.9,.5,1.1,.7],bootEnd:[0,.12,0,.55,.5,-.35,.2,-.2,.6,.4,.6],bow:[0,.18,.3,.1,.1,-.06,.1,-.5,.2,-.5,.2],stiff:[0,-.02,-.2,.12,.1,-.08,.1,-.5,.2,-.5,.2],
fold:[1.5,.55,.45,.95,.25,.6,.4,-.5,.2,-.5,.2],over:[2,-.9,.1,1.5,.5,1.1,.7,-.5,.2,-.5,.2],tumble:[0,-.5,.2,1.4,1.2,.7,1,-.5,.2,-.5,.2]};
//@ actPose vmvboi
function actPose(o){const a=o.act;if(!a.a){const s=Math.sin(o.walk),c=Math.cos(o.walk);return[[0,.22,-.2,s*.55,.3+Math.max(0,c)*.9,-s*.55,.3+Math.max(0,-c)*.9,.5-s*.3,1,.5+s*.3,1],30]}
const p=ACTP[a.a],q=ACTP[a.b];return[p.map((v,i)=>v+(q[i]-v)*a.u),40]}
//@ handAt 4gpudy
function handAt(o,s,k,X,Y){if(o.bound){const q=s.sh(-6.5,k==='F'?-.6:-1.4);return[X+q[0],Y+q[1]]}const h=o.hk&&o.hk[k];if(!h||h.k<.02)return null;
const S=o.act.S,y=S.bodies.you,me=o===y,p=y.rp||POSE.stand,z=skel(p),la=p[1];let q;
if(h.at==='mouth'||h.at==='wrist')q=[z.nx+Math.sin(la+p[2])*3+4.2,z.ny-Math.cos(la+p[2])*3+.5+(h.at==='wrist'?k==='F'?3:1.5:0)];else if(h.at==='chest')q=z.sh(3.5,-5);else if(h.at==='pack')q=z.sh(-6,k==='F'?-4:-7.5);else q=z.sh(-7,k==='F'?-.4:-1.6);
const wx=y.x+y.face*q[0],wy=y.y+q[1]+z.hy,tx=me?X+q[0]:ROX+(wx-o.x)*o.face,ty=me?Y+q[1]:ROY+wy-o.y,b=k==='F'?s.sh(-.6,-7.5):s.sh(1,-7.5),fx=X+b[0]+4,fy=Y+b[1]+6;return[fx+(tx-fx)*h.k,fy+(ty-fy)*h.k]}
//@ drawPack nlas8o
function drawPack(c,s,X,Y,la,o){const k=clamp(o.pack,0,1);if(k<.02)return;const im=drawPack.c||(drawPack.c=pxPart(PACKG,PACKP())),q=s.sh(-7-3*(1-k),-5.5);blitRot(c,im,2,5,X+q[0],Y+q[1],la)}
//@ drawBonds 1dky1gx
function drawBonds(c,h,o){const x=Math.round(h[0]),y=Math.round(h[1]);R(c,x-2,y-2,5,4,'#05050c');R(c,x-1,y-1,3,2,'#1a1626');R(c,x,y-1,1,2,'#a050ff');
for(let i=0;i<(o.det||0);i++){const dx=x-4+i*5,on=(t*3+i*.5)%1<.5;R(c,dx,y,3,3,'#05050c');R(c,dx+1,y+1,1,1,on?'#ff8a2a':'#6a3410')}}
//@ ARMT bgx9zc
const ARMT=['scrap','bronze','steel','carbon','titan','wraith'],ARMS=['head','chest','legs','boots'],ARMN={scrap:'Scrap',bronze:'Bronze',steel:'Steel',carbon:'Carbon',titan:'Titan',wraith:'Blackout'},ARMP={head:'Helmet',chest:'Chestplate',legs:'Legplates',boots:'Boots'};
//@ ARMD 1gob1zj
const ARMD={scrap:.15,bronze:.26,steel:.38,carbon:.48,titan:.6,wraith:.78},ARMW={head:.25,chest:.4,legs:.2,boots:.15},ARMG={scrap:20,bronze:60,steel:140,carbon:380},ARMF={head:1,chest:1.6,legs:1.2,boots:.8},ARMCOL={scrap:'#ffb040',bronze:'#d88460',steel:'#d4d6dc',carbon:'#20e8ff',titan:'#ff4cf0',wraith:'#a66bff'};
//@ armPrice ejbevk
const armPrice=(a,s)=>Math.round(ARMG[a]*ARMF[s]/5)*5,armName=(a,s)=>ARMN[a]+' '+ARMP[s];
//@ OWNA laekpa
const OWNA=new Set();
//@ armorDef jwsv6j
function armorDef(){let d=0;for(const s of ARMS)if(GEAR[s])d+=ARMD[GEAR[s]]*ARMW[s];if(GEAR.head&&ARMS.every(s=>GEAR[s]===GEAR.head))d+=.04;return d}
//@ LEGG vm6fab
const LEGG=["KKKKKKKKKK","KBBAAAAAAK","KAAACCAAAK","KBAK..KBAK","KVAK..KVAK","KAAK..KAAK","KAAK..KAAK","KACK..KACK","KKKK..KKKK"],BOOTG=["KKKK..KKKK..","KBAK..KBAK..","KVAK..KVAK..","KAAK..KAAK..","KAAAK.KAAAK.","KAAAAKKAAAAK","KCCCCKKCCCCK","KKKKKKKKKKKK"];
//@ WPAL2 1asek35
const WPAL2={K:'#000000',C:'#1c1c1c',A:'#2b2b2b',B:'#4b4a4b',V:'#8b8b8b'};
//@ armIcon 1wax1p
const armIcon=(a,s)=>memo('ic'+a+s,()=>{const T0=TIER[a],src=s==='head'?(a==='wraith'?pxPart(HATG.wraith,WRPAL):pxPart(HATG[{scrap:'cap',bronze:'helm',steel:'helm',carbon:'full',titan:'crest'}[a]],T0)):s==='chest'?(a==='wraith'?pxPart(WTOR,WTPAL):pxPart(a==='titan'||a==='carbon'?PLG2:PLG,T0)):pxPart(s==='legs'?LEGG:BOOTG,a==='wraith'?WPAL2:T0);
const c=document.createElement('canvas');c.width=src.width+2;c.height=src.height+2;const x=c.getContext('2d'),sil=document.createElement('canvas');sil.width=src.width;sil.height=src.height;const q=sil.getContext('2d');q.drawImage(src,0,0);q.globalCompositeOperation='source-in';q.fillStyle=ARMCOL[a];q.fillRect(0,0,99,99);
for(const [dx,dy] of [[0,1],[2,1],[1,0],[1,2]])x.drawImage(sil,dx,dy);x.drawImage(src,1,1);c.sil=sil;return c});
//@ ARMH 6w7cwj
let ARMH=null;
//@ PICK x4nu1d
const PICK=[];
//@ dvOpen 18ovn8n
let dvOpen=false,dvSure=0;
