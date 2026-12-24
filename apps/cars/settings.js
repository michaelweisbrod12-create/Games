// The numbers: cars, parts, prices, engine, limits, lanes, traffic colours. Keep the "//@" lines as they are.
//@ CARM 12mof4b
const CARM={
grillon:{n:'Cricket 4',d:'SMALL, SLOW, YOURS',price:900,top:95,acc:124,dr:.5,gr:[.29,.53,.77,1],br:240,ga:134,gb:268,sh:.42,red:5600,idle:800,pk:.55,hp:400,st:{bd:'#22243c',hi:'#5a6090',nc:'#8f5cff',shape:0,me:1}},
saleve:{n:'Rainier Sedan',d:'QUIET FAMILY CAR',price:3500,top:125,acc:140,dr:.45,gr:[.25,.44,.64,.83,1],br:300,ga:152,gb:335,sh:.34,red:6200,idle:750,pk:.52,hp:460,st:{bd:'#1d3b46',hi:'#6fb6c4',nc:'#38e8ff',shape:4}},
mulet:{n:'Mule Cargo',d:'GUN RACK, CHEST, WORKBENCH',price:7500,top:112,acc:120,dr:.48,gr:[.26,.47,.7,.86,1],br:255,ga:140,gb:285,sh:.4,red:4800,idle:750,pk:.45,hp:640,cargo:1,st:{bd:'#3d4668',hi:'#8d9ad8',nc:'#ffb03a',shape:9}},
taureau:{n:'Sasquatch V8',d:'LONG HOOD, BIG ENGINE',price:9000,top:158,acc:172,dr:.42,gr:[.3,.52,.76,1],br:335,ga:178,gb:372,sh:.32,red:5800,idle:850,pk:.42,hp:520,st:{bd:'#5a1420',hi:'#d8485a',nc:'#ff5a2a',shape:5,strp:'#f0e6d8'}},
colosse:{n:'Colossus 6x4',d:'SEMI TRUCK, HEAVY AND THIRSTY',price:14000,top:92,acc:150,dr:.6,gr:[.13,.22,.33,.45,.58,.72,.86,1],br:190,ga:190,gb:225,sh:.3,red:2400,idle:600,pk:.4,hp:1100,mass:1,st:{bd:'#7a1f2c',hi:'#e8606a',nc:'#38e8ff',shape:10}},
mistral:{n:'Chinook S',d:'LIGHT SPORTS COUPE',price:21000,top:185,acc:208,dr:.4,gr:[.22,.38,.55,.72,.87,1],br:420,ga:222,gb:462,sh:.22,red:8200,idle:950,pk:.68,hp:420,st:{bd:'#c8a01c',hi:'#ffe86a',nc:'#2affc0',shape:6,lip:1}},
comete:{n:'Aurora GT',d:'TWELVE CYLINDERS, ALL NIGHT',price:48000,top:212,acc:250,dr:.36,gr:[.21,.36,.52,.68,.84,1],br:505,ga:270,gb:548,sh:.17,red:7800,idle:850,pk:.6,hp:480,st:{bd:'#1a3f8a',hi:'#7ab0ff',nc:'#ff3fb4',shape:7,lip:1,lb:1}},
zero:{n:'Absolute Zero',d:'HYPERCAR. ONE OF THREE',price:120000,top:235,acc:330,dr:.3,gr:[.21,.35,.5,.65,.8,.91,1],br:640,ga:352,gb:690,sh:.1,red:9200,idle:1100,pk:.66,hp:520,st:{bd:'#f2f4ff',b2:'#4a2ad0',hi:'#ffffff',nc:'#19f0ff',shape:8,wing:1,lb:1}}};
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
//@ UPK wwt8p6
const UPK=['t','g','b','w','f','a','s'],SPOTC=[[1,0],[2,6000],[3,14000],[4,30000],[6,75000]];
//@ crzUse 15qq1tb
const crzUse=k=>.03*k/50+.17*(k/100)**2;
//@ laneY 1cfzf05
const laneY=k=>10+10*k,laneDir=k=>k<2?-1:1,laneOf=ly=>clamp(Math.round((ly-10)/10),0,3),CARL=27,CARW=3.2;
//@ CSTY i8b1t3
const CSTY=[{bd:'#3a2450',hi:'#8a5ab0',nc:'#ff3fb4',shape:0},{bd:'#1c3a48',hi:'#5aa0b8',nc:'#38e8ff',shape:1},{bd:'#4a3a18',hi:'#d8a840',nc:'#ffb03a',shape:2,taxi:1},{bd:'#3a1c24',hi:'#b05a68',nc:'#ff4a4a',shape:0},{bd:'#20402e',hi:'#5ab080',nc:'#2affa0',shape:3},{bd:'#33364c',hi:'#9aa0c4',nc:'#8f8cff',shape:1},{bd:'#262a44',hi:'#6a78b8',nc:'#5a8cff',shape:3},{bd:'#402c1c',hi:'#c08858',nc:'#ff8a3a',shape:2}];
//@ torq 1lycnvu
const torq=x=>{const p=CSP.M.pk;return x<p?1-.5*((p-x)/p)**1.6:1-.26*((x-p)/(1-p))**2};
//@ TURB xdzrmn
const TURB=[null,[.22,.5,.3],[.42,.72,.75],[.2,.46,.24]];
//@ gearPull 1ye6m6b
const gearPull=(g,x,k)=>CSP.A*torq(x)*k*WLV*CSP.f1/CSP.V[g];
//@ airDrag vcq7qs
const airDrag=v=>CSP.kd*(v/CSP.vt)**2;
//@ DIK 112rct5
const DIK=1.35;
//@ CSET mvv9g3
let CSET=95;
//@ KPH q55q1c
const KPH=.45,SBW=88,SBPX=()=>HUDC.width-100,SBPY=()=>HUDC.height-105;
//@ RVT 1up908k
const RVT=20/.45;
//@ SKD ejj12s
const SKD=[],HBV=50/.45;
//@ CARC 2h1ibr
const CARC=document.createElement('canvas');
//@ dly o8tj69
const dly=a=>a===pl&&!pl.wk&&!pl.ej?pl.dz-DZM:a.ej?a.ej.ly+(a.ej.ph==='fly'?6:0):a.wk?a.wk.dl??a.wk.ly-3:a.ly;
//@ GDO 1x19e1u
let GDO=0;
//@ FILL 13bqtoq
let FILL=null;
//@ TOWS meiuw0
const TOWS=180;
//@ TWS fzs8c2
let TWS=null,TRK=null;
//@ WARR ifzcig
let WARR=0;
