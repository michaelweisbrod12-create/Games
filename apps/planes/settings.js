// The planes and their parts: numbers, prices, colors. Keep the "//@" lines as they are.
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
//@ OWNED+1 1sgray5
try{const q=JSON.parse(localStorage.getItem('geneva_planes'));if(q){for(const k of q.own||[])if(PTYPES[k])OWNED.add(k);for(const k in q.up||{})if(PUP[k])for(const u of UPAK)PUP[k][u]=clamp(q.up[k][u]|0,0,3);for(const k in PTYPES){PFO[k]=Math.max(PUP[k].f,clamp((q.fo||{})[k]|0,0,3));const c=planeTank(k),f=(q.fu||{})[k];PFU[k]=f>=0?Math.min(+f,c):c}if(OWNED.has(q.cur))PTYPE=q.cur}}catch(e){}
//@ PSLOT 1904b2p
const PSLOT={moi:1018.5,bat:1061,lib:1029.5,hir:1035.5,hyd:1041,bou:1046.5,hov:1054},PKC={};
//@ PT 1buritx
const PT=()=>PTYPES[PTYPE];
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
