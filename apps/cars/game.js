// The cars code of the game, taken out of geneva/index.html by apps/sync.mjs. Edit the pieces here; keep the "//@" lines as they are.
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
//@ carDry 1h9bejm
const carDry=()=>!SET.dev&&!(MYC().gas>0);
//@ crzUse 15qq1tb
const crzUse=k=>.03*k/50+.17*(k/100)**2;
//@ carFuel 154pbm9
function carFuel(dt,gas){const c=MYC(),M=MYM(),cap=tankL(c),run=pl.car&&!carDry();WLV=carKg(c)/(carKg(c)-.75*(cap-clamp(c.gas,0,cap)));const v=carV(),kh=v*KPH,ac=dt>0?clamp((v-(ENG.lv??v))/dt,-400,900):0;ENG.lv=v;ENG.la=(ENG.la||0)+(ac-(ENG.la||0))*Math.min(1,dt*6);const f=gas?crzUse(kh)+Math.max(0,ENG.la)*Math.max(v,CSP.f0*.3)*CSP.w/(M.acc*CSP.f0):0;ENG.pw=0;
const U=carUse(c),r=run?U*(.05+(CAR.brn||pl.trn&&(!pl.trn.gar||pl.trn.u>0)?.35:pl.trn?0:f)):0;ENG.use=(ENG.use||0)+(Math.min(1.05,r/.3)-(ENG.use||0))*Math.min(1,dt*6);if(!run||SET.dev)return;const a=c.gas/cap;c.gas=Math.max(0,c.gas-r*dt);const b=c.gas/cap;
if(a>.15&&b<=.15){msg='Low fuel. Gas stations: La Ville, Les Pâquis, Monthoux, Parking du Lac';msgT=3.4}if(!(c.gas>0)){msg='Out of gas! Walk to a gas station and buy a gas can';msgT=4}}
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
//@ mkCar pt3vdt
const mkCar=o=>({vx:0,dir:1,turn:1,slow:0,brk:0,spin:0,puff:0,sy:0,sv:0,pa:0,pv:0,pvx:0,hp:400,max:400,dead:0,stop:0,vl:0,...o});
//@ CAR 1kghcgc
const CAR=mkCar({x:142*T,ly:laneY(0),dir:-1,turn:-1,me:1});
//@ CSTY i8b1t3
const CSTY=[{bd:'#3a2450',hi:'#8a5ab0',nc:'#ff3fb4',shape:0},{bd:'#1c3a48',hi:'#5aa0b8',nc:'#38e8ff',shape:1},{bd:'#4a3a18',hi:'#d8a840',nc:'#ffb03a',shape:2,taxi:1},{bd:'#3a1c24',hi:'#b05a68',nc:'#ff4a4a',shape:0},{bd:'#20402e',hi:'#5ab080',nc:'#2affa0',shape:3},{bd:'#33364c',hi:'#9aa0c4',nc:'#8f8cff',shape:1},{bd:'#262a44',hi:'#6a78b8',nc:'#5a8cff',shape:3},{bd:'#402c1c',hi:'#c08858',nc:'#ff8a3a',shape:2}];
//@ nearCar 1lb7mip
const nearCar=()=>!CAR.gar&&(!CAR.twd||TRK&&TRK.ph==='hook')&&!pl.wk&&!pl.ej&&!inside&&!inPal&&!pl.car&&!pl.plane&&!CAR.dead&&Math.abs(pl.x-CAR.x)<26&&Math.abs(pl.y-(GY-roadLv(CAR.x))*T)<20&&pl.ground;
//@ enterCar 4lc78f
function enterCar(){pl.car=true;CAR.exq=0;pl.duck=false;pl.cover=null;pl.vx=0;pl.x=CAR.x;msg='A D drive · Shift + back reverses · W S lanes · Space handbrake · E out';msgT=4}
//@ carSide wahacs
function carSide(c){const p=c.perp||0;if(p>.5)return{x:c.x,ly:clamp(c.ly+(c.ly>30?-1:1)*(carHW(c)+5),2.5,RDM-DZM)};return{x:c.x-c.turn*8,ly:clamp(c.ly-8.6,2.5,RDM-DZM)}}
//@ standOn 1bq9d5p
function standOn(x,ly){pl.x=x;pl.dz=DZM+ly;pl.u=0;pl.y=hillX(x)&&ly>0?hrGnd(x):gAt(x);pl.vx=pl.vy=0;pl.ground=true;pl.fallY=null;pl.climb=false;pl.px0=x;pl.pd0=pl.dz;pl.kf=1;pl.hop=null;pl.ga=null;pl.dzA=null;pl.aw=0;pl.lnK=ly>1?laneOf(ly):-1;pl.lnT=t-3;pl.hitT=t+1.2;for(const c of allCars())c.rdl=.2}
//@ exitCar 1nou44m
function exitCar(){pl.car=false;if(hasRoad(curSec)&&!inside){const q=carSide(CAR);standOn(q.x,q.ly)}else{pl.x=CAR.x-CAR.dir*6;pl.y=gAt(pl.x)}pl.vx=0;pl.vy=0;pl.ground=true;pl.fallY=null;CAR.vx=0;CAR.slow=0;CAR.turn=CAR.dir}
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
//@ engFollow 30tij1
function engFollow(dt,v,gas){if(ENG.g>1&&v<CSP.V[1])ENG.g=1;ENG.s=0;ENG.lim=0;ENG.lk=0;const i=CSP.M.idle/CSP.M.red;engBoost(dt,gas,ENG.r);ENG.sl*=Math.exp(-5*dt);ENG.r+=(clamp(gas?Math.max(.62,v/CSP.V[ENG.g]):Math.max(i,v/CSP.V[ENG.g]),i,1)-ENG.r)*Math.min(1,dt*6)}
//@ carV 1fiaxwt
const carV=()=>pl.trn&&!pl.trn.bay?pl.trn.v||0:pl.trn&&pl.trn.bay?pl.trn.v*(pl.trn.u<1&&pl.trn.u>0?1:0):CAR.ut?CAR.ut.v||0:Math.abs(CAR.vx);
//@ brakeBy dows0h
function brakeBy(dt,cap){const lim=CSP.br>CSP.gb,a=Math.min(cap||1e9,lim?CSP.gb*.97:CSP.br),v0=Math.abs(CAR.vx);CAR.vx-=Math.sign(CAR.vx)*Math.min(v0,a*dt);if(lim&&v0>14&&!cap){ENG.lk=1;CAR.lk=1;tyreSmoke(CAR,dt,20+v0*.12)}}
//@ engFx 1qevheh
function engFx(dt){if(ENG.pop>0&&Math.random()<dt*70){const x=CAR.x-CAR.dir*28,y=roadTop(CAR.x)+CAR.ly-6;P.push({x,y,vx:-CAR.dir*(50+Math.random()*50)+CAR.vx*.6,vy:(Math.random()-.5)*14,g:0,l:.16,m:.2,s0:3,s1:1,c:['#8fc8ff','#ffb050','#ff7a28'][Math.random()*3|0],a:1,add:1})}}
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
//@ DIK 112rct5
const DIK=1.35;
//@ dialBox 16k2h5c
function dialBox(W,H,f){g.save();g.translate(W*(1-DIK),H*(1-DIK));g.scale(DIK,DIK);f(W,H);g.restore()}
//@ dialsAt 7994dx
function dialsAt(W,H){const S=CSP,v=carV()*KPH,mx=Math.ceil(S.top/20)*20+20,cx=W-35,cy=H-35,tx=W-87,ty=H-24;
dial(cx,cy,29,v/mx,{n:mx/20,c:'#38e8ff',cap:Math.min(CSET,S.top)/mx});
for(let k=0;k<=mx;k+=mx>200?80:40){const a=Math.PI*(.78+1.44*k/mx),s=''+k;ptxt(g,s,cx+Math.cos(a)*17-pfw(s)/2,cy+Math.sin(a)*17-2.5,'#8f96c8')}
txt(''+Math.round(v),cx,cy+11,'#ffffff','center');ptxt(g,'KM/H',cx-pfw('KM/H')/2,cy+21,'#8f96c8');
dial(tx,ty,18,ENG.r*S.M.red/(S.M.red*1.1),{n:Math.round(S.M.red*1.1/1000),c:ENG.r>.93?'#ff5030':'#b48cff',red:.91});
const gs=CAR.rv?'R':ENG.s>0?'-':CAR.ut||pl.trn?'1':v<1&&ENG.r<.3?'N':''+(ENG.g+1);txt(gs,tx,ty+6,ENG.s>0?'#ffcc30':'#ffffff','center');ptxt(g,'RPM',tx-pfw('RPM')/2,ty-9,'#8f96c8');
if(S.tk){const w=30,x=tx-w/2,y=ty-26;R(g,x-1,y-1,w+2,5,'#07070f');R(g,x,y,w,3,'#262a50');R(g,x,y,w*ENG.b,3,ENG.b>.95?'#ffb03a':'#2affc0');ptxt(g,'BOOST',tx-pfw('BOOST')/2,y-8,'#8f96c8')}
const c=MYC();fuelDial(W-128,ty,18,SET.dev?1:c.gas/tankL(c),c.gas,ENG.use||0);
{const u=Math.min(CSET,S.top)/mx,a=Math.PI*(.78+1.44*u),on=CAR.drag,off=CSET>=setTop();for(let i=0;i<5;i++){const q=30+i;for(let j=-i;j<=i;j++)R(g,Math.round(cx+Math.cos(a+j*.022)*q),Math.round(cy+Math.sin(a+j*.022)*q),1,1,on?'#ffffff':off?'#6a6890':'#ffcc30')}
const s=off?'LIMIT OFF':'LIMIT '+CSET;if(!((ENG.lim||ENG.lk||CAR.lk||CAR.brn)&&(t*8|0)%2))ptxt(g,s,cx-pfw(s)/2,cy-42,off?'#8f96c8':'#ffcc30')}
if((ENG.lim||ENG.lk||CAR.lk||CAR.brn)&&(t*8|0)%2)ptxt(g,'TIRES SLIP',cx-pfw('TIRES SLIP')/2,cy-42,'#ff9a5a')}
//@ CSET mvv9g3
let CSET=95;
//@ KPH q55q1c
const KPH=.45,SBW=88,SBPX=()=>HUDC.width-100,SBPY=()=>HUDC.height-105;
//@ setCarSpeed 157yj1a
function setCarSpeed(v){CSET=clamp(Math.round(v/5)*5,5,setTop())}
//@ carSelTick juwtyg
function carSelTick(){const k=HUDC.width/384,x=mx*k,y=my*k;const dx=x-(HUDC.width-35*DIK),dy=y-(HUDC.height-35*DIK),ds=Math.hypot(dx,dy);if(mdown&&!CAR.mp)CAR.drag=ds>12&&ds<50;if(!mdown)CAR.drag=false;CAR.mp=mdown;if(CAR.drag){let u=(((Math.atan2(dy,dx)/Math.PI-.78)%2)+2)%2/1.44;if(u>1.19)u=0;setCarSpeed(Math.min(1,u)*(Math.ceil(CSP.top/20)*20+20))}}
//@ RVT 1up908k
const RVT=20/.45;
//@ driveCar 1i3ce2j
function driveCar(dt,ix,out,up,down,hb){const rv0=CAR.rv;CAR.rv=0;carSelTick();carFuel(dt,ix*CAR.dir>0||!!rv0);if(carDry()){ENG.r=Math.max(0,ENG.r-dt*2);if(ix*CAR.dir>0||Math.abs(CAR.vx)<=HBV&&!CAR.ut&&!pl.trn)ix=0}CAR.lk=0;ENG.lk=0;engFx(dt);if(CAR.ut||pl.trn||CAR.bay)engFollow(dt,carV(),!!CAR.brn||!!(pl.trn&&pl.trn.v>30&&!pl.trn.gar));if(CAR.ut&&!(pl.dying>0||inside)){if(out)CAR.exq=1;CAR.ut.gas=ix*CAR.dir>0;if(!CAR.ut.gas)CAR.brn=0;utTick(CAR,dt);if(pl.car)seatDriver();return}if(pl.trn||ix*CAR.dir<=0)CAR.brn=0;if(pl.trn){if(pl.dying>0){pl.trn=null}else{if(pl.trn.lp){lpDrive(dt,ix,out,up,down);return}if(pl.trn.bay){bayMove(dt);return}if(ix)pl.trn.ix=ix;trnTick(dt);return}}if(!(pl.dying>0||inside)&&(bayTick(dt,ix,out,up,down)||lpEnter()))return;if(!(CAR.vx*CAR.dir<-4)&&(xTurn(dt,ix,up,down)||garIn(dt,ix,up)))return;if(pl.dying>0||inside){exitCar();return}if(out)CAR.exq=1;if(CAR.exq){ix=0;up=down=false;if(Math.abs(CAR.vx)<10&&CAR.turn===CAR.dir){startExit();return}CAR.vx-=Math.sign(CAR.vx)*Math.min(Math.abs(CAR.vx),380*dt)}const sl=(roadTop(CAR.x+6)-roadTop(CAR.x-6))/12;
const v0=Math.abs(CAR.vx),want=ix>0?1:ix<0?-1:0,flip=CAR.turn!==CAR.dir;let brake=false;
if(flip)CAR.turn=CAR.dir;
else if(want===-CAR.dir&&!hb&&!CAR.dead&&(rv0||K.ShiftLeft||K.ShiftRight)){// Shift + the other way: stop first, then back up; it stays in reverse until the key is let go
const f=CAR.vx*CAR.dir;if(f>3){brake=true;engTick(dt,v0,0,1);brakeBy(dt,0)}else{CAR.rv=1;engFollow(dt,v0,1);const to=-Math.min(RVT,CSET/KPH);CAR.vx=CAR.dir*(f>to?Math.max(to,f-62*dt):Math.min(to,f+300*dt))}}
else if(want===CAR.dir&&CAR.vx*CAR.dir<-3){brake=true;engTick(dt,v0,0,1);brakeBy(dt,0)}// rolling backwards with the gas on: catch it first
else if(want&&want!==CAR.dir){// the other key brakes and turns round once it has all but stopped; with the handbrake it is thrown round at up to 50 km/h, W or S picks the side
if(v0>(hb?HBV:22)||CAR.dead){brake=true;engTick(dt,v0,0,1);brakeBy(dt,hb&&!CAR.dead?Math.min(300,CSP.gb*.95):0);if(hb){CAR.lk=1;tyreSmoke(CAR,dt,46)}}else{CAR.dir=want;const lo=laneY(0)-1,hi=laneY(3)+1;utStart(CAR,up&&!down&&CAR.ly-lo>=14?Math.max(lo,CAR.ly-20):down&&!up&&hi-CAR.ly>=14?Math.min(hi,CAR.ly+20):undefined,hb);return}}
else if(hb){// handbrake alone: the back wheels lock and smoke; standing still with the gas on they spin on the spot
brake=true;if(v0>6||!want)engTick(dt,v0,0,1);else engFollow(dt,60,1);CAR.vx-=Math.sign(CAR.vx)*Math.min(v0,Math.min(300,CSP.gb*.95)*dt);if(v0>6){CAR.lk=1;tyreSmoke(CAR,dt,14+v0*.2)}else if(want){CAR.vx=0;CAR.brn=1;tyreSmoke(CAR,dt,40)}}
else{const top=Math.min(CSET/KPH,CSP.vt),cr=v0>=top-2&&CSET<CSP.top-1;if(want&&v0<=top+.5){const F=engTick(dt,v0,1,0,cr);CAR.vx+=want*Math.min((F-airDrag(v0)-(ENG.s>0?7:3))*dt,top-v0);if(ENG.lim&&!CAR.brn){tyreSmoke(CAR,dt,26+ENG.sl*60);CAR.sp2=(CAR.sp2||0)+CAR.dir*22*dt*(1+ENG.sl)}}else if(want){engTick(dt,v0,0);CAR.vx-=Math.sign(CAR.vx)*Math.min(v0-top,170*dt);brake=v0-top>4}else{engTick(dt,v0,0);CAR.vx-=Math.sign(CAR.vx)*Math.min(v0,(7+.1*v0)*dt)}CAR.vx+=sl*(want?80:110)*dt;if(Math.abs(CAR.vx)<2&&!want)CAR.vx=0;
if(CAR.brn){if(v0>=Math.min(HBV,top-2))CAR.brn=0;else tyreSmoke(CAR,dt,44)}}
if(CAR.lk)CAR.sp2=(CAR.sp2||0)-CAR.vx*dt/6;else if(CAR.brn)CAR.sp2=(CAR.sp2||0)+CAR.dir*30*dt;
CAR.slow=brake||flip?.12:Math.max(0,CAR.slow-dt);const mx2=CSP.vt*(sl*CAR.dir>.02?1.06:1);CAR.vx=clamp(CAR.vx,-mx2,mx2);
// W and S slide it across the road, quicker when it is rolling
{const w=((down?1:0)-(up?1:0))*(22+34*clamp(Math.abs(CAR.vx)/110,0,1));CAR.vl+=(w-CAR.vl)*Math.min(1,dt*9);{const lo=carLo(CAR.x);CAR.ly=clamp(CAR.ly+CAR.vl*dt,CAR.ly<lo?Math.min(lo,CAR.ly+(curSec===HWS2?16:20+Math.abs(CAR.vx)*.7)*dt):lo,curSec===HWS2?(h=>CAR.ly>h?Math.max(h,CAR.ly-16*dt):h)(hwHi(CAR.x,CAR.dir)):laneY(3)+1)}}
moveCar(CAR,dt);
CAR.puff-=dt*(1+Math.abs(CAR.vx)/60);if(CAR.puff<=0){CAR.puff=.18;P.push({x:CAR.x-CAR.dir*24,y:roadTop(CAR.x)+CAR.ly-5,vx:-CAR.dir*20+(Math.random()-.5)*10,vy:-6-Math.random()*6,g:0,l:.45,m:.6,s0:1,s1:3,c:'#6a5cc0',a:.4})}}
//@ seatDriver 13yihuw
function seatDriver(){pl.x=CAR.x;pl.y=roadTop(CAR.x)-DZM-4;pl.mzp=null;pl.vx=CAR.vx;pl.vy=0;pl.ground=true;pl.face=CAR.dir}
//@ moveCar 1vb8sqg
function moveCar(c,dt){const x0=c.x;c.x+=c.vx*dt;const cw=c.me&&c.x<OW*T&&cdsWall(c,x0);const q=rdOf(c),lo=q.x0*T+(q.lw?c.me?12:-48:32),hi=q.x1*T-(q.le?c.me?12:-48:48);if(cw||c.x<lo||c.x>hi){const v=c.vx;c.x=clamp(c.x,lo,hi);c.vx=0;if(c.me&&pl.car&&Math.abs(v)>=ejV()&&!(v<0&&q.lw||v>0&&q.le)){sparks(c.x+c.dir*26,roadTop(c.x)+c.ly-8);ejectPl(v,Math.abs(v))}}c.spin+=c.vx*dt/6}
//@ roadAhead 1kph6ta
function roadAhead(c,ly,dir=c.dir){let gap=1e9,v=0;for(const o of allCars()){if(o===c||Math.abs(o.ly-ly)>=CARW+carHW(o)+1||o.me&&pl.trn&&pl.trn.q&&(pl.trn.q.cx&&(pl.trn.rt||0)<.55&&(!pl.trn.up||c.dir!==pl.trn.d)||pl.trn.gar&&!pl.trn.in&&(pl.trn.rt||0)<.55))continue;const d=(o.x-c.x)*dir;if(d>0&&d-CARL-carHL(o)<gap){gap=d-CARL-carHL(o);v=o.vx*dir}}if(pl.ej&&!c.me&&pl.ej.ph!=='fly'&&Math.abs(pl.ej.ly-ly)<8){const d=(pl.x-c.x)*dir;if(d>0&&d-CARL-12<gap){gap=d-CARL-12;v=0}}if(!c.me&&pl.wk&&pl.wk.P&&pl.wk.t>.2&&Math.abs(pl.wk.P[pl.wk.P.length-1][1]-ly)<9){const d=(pl.x-c.x)*dir;if(d>0&&d-CARL-10<gap){gap=Math.max(0,d-CARL-10);v=0}}if(!c.me&&pl.dz>DZM+2&&Math.abs(pl.dz-DZM-ly)<9&&plRoad()&&seesPed(c)){const d=(pl.x-c.x)*dir;if(d>0&&d-CARL-10<gap){gap=Math.max(0,d-CARL-10);v=0}}if(!c.me){const q=folkAhead(c,ly,dir);if(q<gap){gap=q;v=0}}return{gap,v}}
//@ laneFree 1noaroc
const laneFree=(c,k)=>!allCars().some(o=>{if(o===c||o===c.self||Math.abs(o.ly-laneY(k))>=CARW+carHW(o)+1)return false;const d=(o.x-c.x)*c.dir;return d>-CARL*2-20-Math.max(0,o.vx*c.dir-c.vx*c.dir)*.9&&d<CARL*2+46});
//@ driveNpc 1fuf6nv
function driveNpc(c,dt){const y=laneY(c.lane),off=y-c.ly,v=c.vx*c.dir;
if(c.turn!==c.dir){utStart(c,laneY(c.lane));return}
if(c.dead||c.stop>0){c.stop-=dt;const v0=Math.abs(c.vx);c.vx-=Math.sign(c.vx)*Math.min(v0,300*dt);c.slow=.12;return}if(c.pk){c.vx-=Math.sign(c.vx)*Math.min(Math.abs(c.vx),300*dt);return}
// at the end of the road: stop, swing round and take the lanes that run the other way
const RQ=rdOf(c),lk=c.dir>0?RQ.le:RQ.lw;
// over the edge of the screen on the bridge: come back the other way once a lane there is clear
if(lk&&(c.dir>0?c.x-RQ.x1*T:RQ.x0*T-c.x)>32){c.vx=0;c.out=(c.out||0)+dt;const k=(c.dir>0?[0,1]:[3,2]).find(q=>!(RQ.two&&(q===0||q===3))&&!allCars().some(o=>o!==c&&Math.abs(o.x-c.x)<130&&Math.abs(o.ly-laneY(q))<9));if(c.out>1.2&&k!==undefined){c.out=0;c.dir=c.turn=-c.dir;c.lane=k;c.ly=laneY(k);c.w=null;c.vx=c.dir*60}return}
const cds=RQ.sec===0&&c.dir>0;if(cds&&c.x>CDS.xs-34&&lpGate(c))return;const end=lk?1e9:cds?1e9:c.dir>0?(RQ.x1-6)*T-c.x:c.x-(RQ.x0+5)*T;if(end<4&&v<20){const k=utLane(c);if(k!==undefined){c.dir=-c.dir;c.lane=k}c.vx=0;c.slow=.12;return}
const XP=xPlan(c,dt);if(XP.go)return;const RL=Math.min(redAhead(c),XP.gap);if(c.hold>t0Car){c.idle=0;c.blk=0}
// boxed in for a while: turn round into the nearest clear lane that runs the other way
if(c.idle>4&&!(c.uw>t0Car)){c.uw=t0Car+3;const k=utLane(c);if(k!==undefined){c.dir=-c.dir;c.lane=k;c.blk=0;return}}
const A=roadAhead(c,c.ly),B=Math.abs(off)>1.5?roadAhead(c,y):A,q=RL<Math.min(A.gap,B.gap)?{gap:RL,v:0}:B.gap<A.gap?B:A,close=Math.max(0,v-Math.max(0,q.v)),need=12+v*.28+close*close/520;
let want=Math.min(c.scare>t?c.cruise*1.6:c.cruise,XP.v,cds?CDS.xs-30-c.x<3?0:Math.sqrt((lpBusy()?0:75*75)+380*(CDS.xs-31-c.x)):1e9,end<1e4?Math.sqrt(Math.max(0,end-2)*2*190):c.cruise);if(Math.abs(off)>1.5)want=Math.min(want,90);
if(q.gap<need)want=Math.min(want,Math.max(0,q.v)*(q.gap<12?.8:1),Math.max(0,q.gap-8)*3);
if(v>want+1){c.vx-=c.dir*Math.min(v-want,(q.gap<need*.6?460:260)*dt);c.slow=.16}else{c.vx+=c.dir*Math.min(Math.max(0,want-v),130*dt);c.slow=Math.max(0,c.slow-dt)}
// stuck behind something slow: pull into the lane beside it when that lane is clear
if(q.gap<70&&q.v<c.cruise*.5&&Math.abs(off)<1)c.blk=Math.min(1,c.blk+dt);else c.blk=Math.max(0,c.blk-dt);if(c.blk>.5&&!RQ.two&&!(c.hold>t0Car)){const k=c.dir>0?5-c.lane:1-c.lane;if(laneFree(c,k)){c.lane=k;c.blk=0}}
if(Math.abs(off)>.05){const st=Math.sign(off)*Math.min(Math.abs(off),(v>4||A.gap<14?20:9)*dt);c.ly+=st}}
//@ carKnock 1wxzqem
function carKnock(a,b,hard,x,y,s){for(let i=0,n=Math.round(clamp(hard/5,4,46));i<n;i++){const v=(40+Math.random()*190)*(.5+hard/260);spark(x+(Math.random()-.5)*5,y-3-Math.random()*8,(Math.random()-.5)*2*v+(a.vx+b.vx)*.3,-Math.random()*v*.8,.15+Math.random()*.55)}
if(hard>70){puff(x,y-6,Math.round(hard/30),'#8a86a8',40);LGT.push({x,y:y-6,r:18+hard*.08,c:'#ff7a28',l:.12,m:.12,w:6})}
const d=Math.round(Math.pow(Math.max(0,hard-35),2)/520);for(const c of [a,b]){c.bv=(c.bv||0)-Math.min(60,hard*.28);c.pv=(c.pv||0)+(c===a?1:-1)*s*Math.min(2.4,hard*.011);if(d>=1&&!c.dead){const hv=(a.me||b.me)&&MYM().mass,dd=c.me?Math.max(1,Math.round(d*(hv?.4:1)*(1-.13*(MYC().up.a||0)))):hv?Math.round(d*1.7):d;c.hp-=dd;TX.push({x:c.x,y:roadTop(c.x)+c.ly-30,s:'-'+dd,l:.8,c:c.me?'#ff8a70':'#ffb070'});if(c.hp<=0)wreckCar(c)}if(!c.me&&!c.pol&&hard>18)c.stop=c.hw?1:Math.max(c.stop,14)}if((a.me||b.me)&&hard>18)playerCrash(a.me?b:a,hard)}
//@ wreckCar zs3phv
function wreckCar(c){c.hp=0;c.dead=c.me?25:40;puff(c.x,roadTop(c.x)+c.ly-14,14,'#2c2c3a',60);if(c.me){if(pl.car&&!c.noex)exitCar();msg='Your car is wrecked. It goes back to your garage, still damaged';msgT=3}}
//@ hitCars d15y70
function hitCars(dt){const L=allCars().filter(c=>!(c.me&&pl.trn));for(let r=0;r<2;r++)for(let i=0;i<L.length;i++)for(let j=i+1;j<L.length;j++){const a=L[i],b=L[j],dx=b.x-a.x,dy=b.ly-a.ly;if(a.xq&&b.xq||(a.lp||b.lp)&&!a.me&&!b.me||a.tn&&b.tn)continue;const ox=carHL(a)+carHL(b)-Math.abs(dx),oy=carHW(a)+carHW(b)-Math.abs(dy);if(ox<=0||oy<=0)continue;
const s=dx>=0?1:-1,close=(a.vx-b.vx)*s;
if(oy<2.6&&ox>5&&!(a.perp>.5||b.perp>.5)){// side by side: push them apart across the road
const q=dy>=0?1:-1,rub=Math.abs(a.vx-b.vx),HE=curSec===HWS2?11.5:1,fa=a.ly-q*oy/2<laneY(0)-HE||a.ly-q*oy/2>laneY(3)+HE,fb=b.ly+q*oy/2<laneY(0)-HE||b.ly+q*oy/2>laneY(3)+HE;a.ly-=q*(fa?0:fb?oy:oy/2);b.ly+=q*(fb?0:fa?oy:oy/2);if(a.me)a.vl*=.3;if(b.me)b.vl*=.3;
if(rub>40&&Math.random()<.5){const x=(a.x+b.x)/2+(Math.random()-.5)*ox,y=roadTop(x)+Math.min(a.ly,b.ly);for(let k=0;k<3;k++)spark(x,y-3-Math.random()*4,(a.vx+b.vx)*.3+(Math.random()-.5)*120,-20-Math.random()*90,.12+Math.random()*.3)}
if(rub>60&&!(a.rub>t)){a.rub=b.rub=t+.5;carKnock(a,b,35+rub*.22,(a.x+b.x)/2,roadTop(a.x)+Math.max(a.ly,b.ly)-2,0)}}
else{// nose or tail: neither can pass, the push is shared
const q=rdOf(a),lo=q.x0*T+(q.lw?-48:32),hi=q.x1*T-(q.le?-48:48),fa=s>0?a.x-ox/2<lo:a.x+ox/2>hi,fb=s>0?b.x+ox/2>hi:b.x-ox/2<lo;a.x-=s*(fa?0:fb?ox:ox/2);b.x+=s*(fb?0:fa?ox:ox/2);
if(close>0){const me=a.me?a:b.me?b:null,v1=me?me.vx:0,out=me&&pl.car&&close>=ejV()&&Math.abs(v1)>=75;if(out)CAR.noex=1;const m=(a.vx+b.vx)/2,e=close*.12;if(close>14)carKnock(a,b,close,a.x+s*carHL(a),roadTop(a.x)+Math.max(a.ly,b.ly)-4,s);a.vx=m-s*e;b.vx=m+s*e;if(out){CAR.noex=0;ejectPl(v1,close)}}}}}
//@ SKD ejj12s
const SKD=[],HBV=50/.45;
//@ tyreSmoke 1qfns7q
function tyreSmoke(c,dt,n){const yaw=c.yw??(c.dir>0?0:180),th=yaw*Math.PI/180,co=Math.cos(th),si=Math.sin(th);for(const w of [-9,9]){const l=-15,x=c.x+l*co+w*si,y=roadTop(c.x+l*co)+c.ly+(-l*si+w*co)*XIN;if(Math.abs(c.vx)>3||c.ut)SKD.push({x,y,l:9});if(Math.random()<dt*n)P.push({x:x+(Math.random()-.5)*5,y:y-1,vx:-co*(8+Math.random()*30)+c.vx*.12,vy:-6-Math.random()*16,g:-6,l:.7,m:.8,s0:2,s1:n>60?10:7,c:Math.random()<.5?'#b8b4d8':'#8a86b0',a:.42})}while(SKD.length>420)SKD.shift()}
//@ utRoom gxksnp
function utRoom(c,k){const y=laneY(k),lo=Math.min(y,c.ly),hi=Math.max(y,c.ly),R=Math.abs(y-c.ly)/XIN/2,d=c.dir;return laneFree({...c,dir:-d,vx:0,self:c},k)&&!allCars().some(o=>{if(o===c||o.ly<lo-5-carHW(o)||o.ly>hi+5+carHW(o))return false;const q=(o.x-c.x)*d;return q>-CARL-carHL(o)-4&&q<R+CARL+carHL(o)+6})}
//@ utLane wve4do
function utLane(c){const two=rdOf(c).two;return(c.dir>0?[c.lane-2,c.lane-3,...(two?[c.lane-1]:[])]:[c.lane+2,c.lane+3,...(two?[c.lane+1]:[])]).find(k=>k>=0&&k<4&&laneDir(k)!==c.dir&&!(two&&(k===0||k===3))&&utRoom(c,k))}
//@ utStart 1tzny8a
function utStart(c,y,hb){if(c.ut)return;if(c.me&&curSec===HWS2){c.dir=c.turn;if(msgT<=0){msg='No turning round on the highway. Take the next exit';msgT=2.4}return}const d0=c.turn,lo=laneY(0)-1,hi=laneY(3)+1,v0=Math.abs(c.vx);if(y===undefined){let s=d0>0?-1:1;if((s<0?c.ly-lo:hi-c.ly)<14)s=-s;y=clamp(c.ly+s*20,lo,hi)}
const s=y<c.ly?-1:1,D=Math.max(8,Math.abs(y-c.ly)),dr=!!c.me,R=D/XIN/2,v=c.pol?95:66;c.ut={d0,s,D:y-c.ly,R,u:0,dr,hb:!!hb,v0,ve:dr?46+v0*.22:52,T:dr?1.15+v0*.0035:clamp(Math.PI*R/(v*.9),1,2.6),yaw:d0>0?0:180,w:0,hold:0};c.yw=c.ut.yaw;c.perp=0}
//@ DRY 65npws
const DRY=[[0,0],[.07,-.05],[.36,.6],[.62,.76],[.84,1.08],[.93,.96],[1,1]];
//@ utAt 1el6z2g
function utAt(r){const u=r.u,e=u*u*(3-2*u);if(!r.dr){const a=e*Math.PI;return{x:r.d0*r.R*Math.sin(a),y:r.D*(1-Math.cos(a))/2,yaw:(r.d0>0?0:180)-r.s*r.d0*180*e}}
let i=0;while(i<DRY.length-2&&u>DRY[i+1][0])i++;const k=(u-DRY[i][0])/(DRY[i+1][0]-DRY[i][0]),w=DRY[i+1][0]-DRY[i][0],sl=j=>j<1||j>DRY.length-2?0:(DRY[j+1][1]-DRY[j-1][1])/(DRY[j+1][0]-DRY[j-1][0]),k2=k*k,k3=k2*k,yf=(2*k3-3*k2+1)*DRY[i][1]+(k3-2*k2+k)*w*sl(i)+(3*k2-2*k3)*DRY[i+1][1]+(k3-k2)*w*sl(i+1),yaw=(r.d0>0?0:180)-r.s*r.d0*180*yf,t=u*r.T,q=yf*Math.PI;
// it keeps sliding the old way while the tyres pull it back; it turns about its front wheels, so the tail sweeps wide
return{x:r.d0*(r.v0*t-(r.v0+r.ve)*t*t/2/r.T+8*(1-Math.cos(q))),y:r.D*e+r.s*9*Math.sin(q)*XIN*(1-u),yaw}}
//@ utEnd o8euz2
function utEnd(c,back){const r=c.ut;c.ut=null;c.yw=null;c.perp=0;if(back){c.dir=c.turn=r.d0;c.vx=0}else{c.turn=c.dir;c.vx=c.dir*(r.dr?Math.min(CSET/KPH,r.ve):52);if(r.hb&&r.gas)c.brn=1}c.lane=laneOf(c.ly);if(c.me)c.vl=0}
//@ utTick 1v055ad
function utTick(c,dt){const r=c.ut;if(c.dead){c.vx*=Math.exp(-5*dt);return}if(!c.me&&c.stop>0){c.stop-=dt;c.vx=0;c.slow=.12;return}
if(r.hold>0){r.hold-=dt;c.vx=0;c.slow=.12;return}
const a=utAt(r),u0=r.u;r.u=clamp(r.u+(r.rev?-.7:1)*dt/r.T,0,1);let b=utAt(r),dx=b.x-a.x,dy=b.y-a.y;const p=yawPerp(b.yaw);
// somebody in the way: touch, wait, and roll back if they do not leave
if(!(r.gh>0)){const o=allCars().find(o=>o!==c&&!(o.me&&pl.trn)&&boxHit(c.x+dx,c.ly+dy,p,o.x,o.ly,o.perp||0,1)&&Math.hypot(o.x-c.x-dx,(o.ly-c.ly-dy)/XIN)<Math.hypot(o.x-c.x,(o.ly-c.ly)/XIN)-.01);if(o){r.u=u0;const v=Math.hypot(dx,dy/XIN)/Math.max(dt,.001);c.vx=0;if(v>30&&!(r.kn>t)){r.kn=t+.6;carKnock(c,o,v*.7,(c.x+o.x)/2,roadTop(c.x)+(c.ly+o.ly)/2,o.x>c.x?1:-1);if(c.ut!==r)return}r.w+=.12;r.hold=.12;if(r.w>(c.me?.7:3)){r.w=0;if(r.rev)r.gh=1;r.rev=!r.rev}return}}else r.gh-=dt;
c.vx=dx/Math.max(dt,.0001);r.v=Math.hypot(dx,dy/XIN)/Math.max(dt,.0001);moveCar(c,dt);if(c.ut!==r)return;c.ly=clamp(c.ly+dy,laneY(0)-1,laneY(3)+1);r.yaw=b.yaw;c.yw=b.yaw;c.perp=p;c.idle=0;c.slow=r.u<(r.dr?.4:.2)?.12:Math.max(0,c.slow-dt);
if(r.dr&&(r.gas||r.u<.6&&r.v0>40)&&!r.rev)tyreSmoke(c,dt,r.hb?85:22);
if(r.u>=1&&!r.rev)utEnd(c);else if(r.u<=0&&r.rev)utEnd(c,1)}
//@ drawSkids p00j5m
function drawSkids(){if(!SKD.length)return;for(let i=SKD.length-1;i>=0;i--){const s=SKD[i];s.t0=s.t0??t;const k=1-(t-s.t0)/s.l;if(k<=0||t<s.t0){SKD.splice(i,1);continue}const x=Math.round(s.x-camX);if(x<-4||x>VWz+4)continue;g.globalAlpha=.5*Math.min(1,k*2);R(g,x-1,Math.round(s.y-camY),3,1,'#05050a')}g.globalAlpha=1}
//@ t0Car 93cnve
let t0Car=0;
//@ offCam j8b1gm
const offCam=x=>inside||!hasRoad(curSec)||x<camX-90||x>camX+VWz+90;
//@ resetCar cjfw94
function resetCar(c){if(c.hw){hwSpawn(c);return}if(c.me){if(!pl.car){parkCar();c.hp=c.max;c.glass=0;if(CARS.length){const q=MYC();q.gas=Math.max(q.gas,tankL(q)*.25)}}return}if(c.pol||c.xq)return;if(c.pk){Object.assign(c,{x:c.px,ly:laneY(c.lane)+(c.lane?1:-2),hp:c.max,dead:0,stop:0,vx:0,w:null});return}const nx=(c.me?[142*T]:(q=>[(q.x0+6)*T,q.sec===0?CDS.xs-12:(q.x1-8)*T,(q.x0+16)*T,q.sec===0?CDS.xs-12:(q.x1-18)*T])(rdOf(c))).find(x=>offCam(x)&&!allCars().some(o=>o!==c&&Math.abs(o.x-x)<70));if(nx===undefined)return;const k=c.me?0:rdOf(c).two?nx<(rdOf(c).x0+rdOf(c).x1)/2*T?2:1:nx<(rdOf(c).x0+rdOf(c).x1)/2*T?3-(hsh(nx,c.sd,t|0)%2):hsh(nx,c.sd,t|0)%2;Object.assign(c,{away:0,tn:null,lp:null,ut:null,yw:null,perp:0,brn:0,lk:0,xc:null,glass:0,dead:0,hp:c.max,stop:0,vx:0,x:nx,w:null,lane:k,ly:laneY(k),dir:laneDir(k),turn:laneDir(k),idle:0,blk:0})}
//@ carsTick o40d8k
function carsTick(dt){if(dt<=0)return;const far=rdI(CAR.x)!==roadSec()||!hasRoad(curSec);if(far&&CAR.dead){CAR.dead=Math.max(.01,CAR.dead-dt);if(CAR.dead<=.01&&!pl.car)resetCar(CAR)}if(!hasRoad(curSec))return;t0Car+=dt;if(xHere())xTick(xHere(),dt);for(const c of RTR[roadSec()])npcTick(c,dt);
if(!pl.car&&!pl.trn&&!far){const v0=Math.abs(CAR.vx);CAR.vx-=Math.sign(CAR.vx)*Math.min(v0,300*dt);CAR.slow=v0>3?.12:0;moveCar(CAR,dt)}
if(CAR.ut&&(!pl.car||CAR.dead)){CAR.ut=null;CAR.turn=CAR.dir}if(!pl.trn&&!CAR.bay&&CAR.yw==null)CAR.perp=0;trnHit(dt);hitCars(dt);hwKeep(dt);pedTick(dt);if(pl.car&&!pl.trn)seatDriver();
for(const c of allCars()){if(c.xq&&c.dead)continue;const seen=!inside&&c.x>camX-90&&c.x<camX+VWz+90;if(c.hp<c.max*.55&&seen&&Math.random()<dt*(c.dead?22:7)){const y=roadTop(c.x)+c.ly-17;P.push({x:c.x+c.turn*(14+Math.random()*8),y,vx:(Math.random()-.5)*10,vy:-16-Math.random()*10,g:-4,l:1.5,m:1.5,s0:2,s1:7,c:'#2c2c3a',a:.55});if(c.dead)P.push({x:c.x+c.turn*(12+Math.random()*10),y:y+2,vx:(Math.random()-.5)*14,vy:-26-Math.random()*16,g:0,l:.35,m:.35,s0:1,s1:1,c:'#ff8a30',a:1,add:1})}
// wrecks are cleared away once nobody is looking
if(c.dead){c.dead=Math.max(.01,c.dead-dt);if(c.dead<=.01&&offCam(c.x))resetCar(c)}
// a car boxed in for a long time goes round the block
else if(!c.me&&!c.pol&&!c.xq&&!c.pk){c.idle=Math.abs(c.vx)<3&&c.stop<=0?(c.idle||0)+dt:0;if(c.idle>12&&offCam(c.x)){resetCar(c);c.hp=Math.max(c.hp,c.max*.6)}}}}
//@ carRoad r3h402
const carRoad=(c,x)=>roadTop(x)+c.ly;
//@ carPhys 1162uw8
function carPhys(c){const dt=clamp(t-(c.pt??t),0,.05);c.pt=t;if(c.w&&c.lyp!=null){const q=c.ly-c.lyp;c.b+=q;for(const w of c.w)w.y+=q}c.lyp=c.ly;const x=c.x,gl=carRoad(c,x-15),gr=carRoad(c,x+15),W=c.w,mid=(gl+gr)/2;
if(!W||Math.abs(c.b-mid)>40){c.w=[{y:gl,v:0},{y:gr,v:0}];c.b=mid;c.bv=0;c.pa=Math.atan2(gr-gl,30);c.pv=0;c.pvx=c.vx}
else if(dt>0){const ax=clamp((c.vx-c.pvx)/dt,-700,700);c.pvx=c.vx;const N=Math.ceil(dt*300),h=dt/N,K=150,C=9,GR=380;
for(let i=0;i<N;i++){let fb=0,tq=0;for(let k=0;k<2;k++){const w=W[k],arm=k?15:-15,at=c.b+arm*c.pa,va=c.bv+arm*c.pv,F=Math.max(0,2*GR+K*(at-w.y)+C*(va-w.v));fb+=F;tq+=F*arm;
w.v+=(GR+F*.45)*h;w.y+=w.v*h;const x0=x+arm-c.vx*(dt-(i+1)*h),g0=carRoad(c,x0);if(w.y>=g0){const up=(g0-carRoad(c,x0-c.vx*.004))/.004;if(w.v>110&&w.air>.05){puff(x+arm,g0+2,3,'#6a6890',26);if(w.v>170)c.bv+=12}w.y=g0;w.v=Math.min(w.v>120?-w.v*.22:0,Math.max(up*.85,-190));w.air=0}else w.air=(w.air||0)+h;
if(w.y>at+6){w.y=at+6;w.v=Math.min(w.v,va)}if(w.y<at-5){c.bv+=(w.y+5-at)*6;w.y=Math.max(w.y,at-7)}}
c.bv+=(GR-fb/4)*h;c.pv+=(-tq/900-ax*.013-c.pv*1.2)*h;c.b+=c.bv*h;c.pa=clamp(c.pa+c.pv*h,-.34,.34)}
const m2=(W[0].y+W[1].y)/2;if(c.b>m2+5){c.b=m2+5;c.bv=Math.min(c.bv,0)}}
c.sy=c.b-(roadTop(x)+c.ly)}
//@ CARC 2h1ibr
const CARC=document.createElement('canvas');
//@ carc 10bs43a
const carc=CARC.getContext('2d');
//@ CSHP 1t01huz
const CSHP=[{hd:[-4,5],p:[[-27,-13],[-25,-17],[-14,-19],[-9,-26],[3,-26],[13,-17],[25,-12],[28,-8]],g:[-12,11],h:0},{p:[[-27,-14],[-26,-29],[8,-29],[19,-18],[26,-14],[28,-8]],g:[-2,16],h:7},{p:[[-27,-12],[-26,-17],[-15,-18],[-9,-27],[7,-27],[15,-18],[26,-15],[28,-8]],g:[-12,13],h:0},{p:[[-26,-13],[-24,-20],[-19,-27],[5,-27],[15,-18],[25,-14],[28,-8]],g:[-18,13],h:0},{p:[[-27,-14],[-26,-18],[-17,-19],[-11,-26],[6,-26],[15,-18],[26,-15],[28,-8]],g:[-13,12],h:0,hd:[-2,7]},{p:[[-27,-14],[-26,-18],[-19,-18.4],[-13,-25],[-2,-25],[7,-18],[25,-16.4],[28,-9]],g:[-14,4],h:0,hd:[-8,5]},{p:[[-27,-13],[-25,-17],[-19,-18.6],[-9,-24.4],[1,-24.4],[12,-16.4],[24,-12.5],[28,-7]],g:[-13,10],h:0,b:13.6,hd:[-5,5]},{p:[[-27,-13],[-25,-16.4],[-17,-18],[-8,-23.6],[2,-23.6],[13,-15.4],[25,-11.5],[28,-6.5]],g:[-12,11],h:0,b:13.2,hd:[-4,5]},{p:[[-27,-12],[-26,-15],[-15,-16],[-6,-22.4],[4,-22.4],[15,-14.4],[25,-9.4],[28,-6]],g:[-11,13],h:0,b:12.8,hd:[-1,5]},{p:[[-27,-14],[-27,-33],[-25,-35],[5,-35],[12,-31],[20,-19],[26,-15],[28,-8]],g:[5,15],h:0,hd:[4,6]},{p:[[-27,-14],[-6,-14],[-5.5,-41],[-4,-44],[5,-44],[8,-41],[11.5,-26],[26,-23],[28,-10]],g:[1,9],h:0,b:21,hd:[1,6],hy:28}];
//@ CHI 1jshuc0
const CHI=()=>CSHP[MYST().shape].hy?10:0;
//@ carBody 1vjhu1n
function carBody(car){const c=carc,S=car.st,sh=CSHP[(S||MYST()).shape],cx=C3X,by=C3Y+3,on=car.brk>.3&&!(car.stop>0&&Math.abs(car.vx)<3),hz=(car.stop>0||car.dead)&&(t*2.6|0)%2,pol=S&&S.pol;c.clearRect(0,0,C3W,C3H);c.drawImage(car3d(S,0,on,car.glass,1),0,0);
// whoever drives, seen through the side window
const L=S?(car.dead||car.pk?null:pol?car.crew>0?LKCOP:null:car.L||(car.L=mkLook(car.sd))):pl.car?MYL:null;if(L){const [x,w]=sh.hd||[[-4,5],[0,7],[0,7],[-4,6]][S.shape];c.drawImage(headPart(L),4,5,10,7,cx+x,by-(sh.hy||19),w,4)}if(S&&S.taxi){R(c,cx-5,by-30,8,4,'#07070f');R(c,cx-4,by-29,6,2,'#ffe08a')}
if(pol){R(c,cx-13,by-10,27,6,'#e6ebff');const f=car.turn<0;c.save();if(f){c.translate(C3W,0);c.scale(-1,1)}ptxt(c,'POLICE',f?C3W-(cx+1)-12:cx-12,by-10,'#1c2c78');c.restore();if(siren(car)){const p=(t*7|0)%2;R(c,cx-3,C3Y-(p?27:24),4,3,p?'#ff4050':'#5a90ff')}}
if(on){R(c,cx-27,by-11,2,4,'#ff2a20');R(c,cx-27,by-10,1,2,'#ffe0d0');if(!S&&MYST().me)R(c,cx-26,C3Y-15,3,1,'#ff5040')}else if(hz)R(c,cx-27,by-11,2,3,'#ff9a2a');
if(car.dead)R(c,cx+25,by-9,3,5,'#3a4050');else if(hz)R(c,cx+25,by-8,3,3,'#ff9a2a');
if(car.hp<car.max*.75){R(c,cx+16,by-9,5,1,'#07070f');R(c,cx+19,by-8,4,1,'#07070f');R(c,cx-23,by-9,3,1,'#07070f')}if(car.hp<car.max*.4){R(c,cx+7,by-10,8,2,'#101018');R(c,cx+21,by-9,4,3,'#101018');R(c,cx-19,by-8,5,2,'#101018')}}
//@ WHL 15z1mer
const WHL={};
//@ wheelArt lgw114
function wheelArt(nc){let v=WHL[nc];if(v)return v;v=document.createElement('canvas');v.width=v.height=13;const c=v.getContext('2d');for(let y=-6;y<=6;y++)for(let x=-6;x<=6;x++){const r=Math.hypot(x,y);if(r<=6.4)R(c,x+6,y+6,1,1,r<1.5?'#ffffff':r<2.5?'#141014':r<3.6?nc:r<=5.3?'#2a2a30':'#07070f')}return WHL[nc]=v}
//@ carSeen j6e2fo
const carSeen=c=>c.x-camX>-60&&c.x-camX<VWz+60;
//@ drawCar 149waw2
function drawCar(c){c.brk+=((c.slow>0?1:0)-c.brk)*.3;if(!carSeen(c)){c.w=null;return}carPhys(c);if(c.yw!=null){c.b=RT0+c.ly;if(c.ut||c.me){c.b=roadTop(c.x)+c.ly;const sl=Math.atan2(roadTop(c.x+15)-roadTop(c.x-15),30)+(c.ut&&c.ut.dr?c.ut.d0*.07*Math.sin(clamp(c.ut.u*1.15,0,1)*Math.PI)*Math.abs(Math.sin(c.yw*Math.PI/180)):0);if(Math.abs(sl)>.02){g.save();g.translate(Math.round(c.x-camX),Math.round(c.b-camY));g.rotate(sl);drawCar3(c,c.yw,0,0);g.restore();return}}drawCar3(c,c.yw,c.x-camX,c.b-camY);return}if(c.perp>.08){const a=clamp(c.perp,0,1)*90;drawCar3(c,c.dir>0?(c.turn>0?-a:180+a):c.turn>0?a:180-a,c.x-camX,c.b-camY);return}const tn=c.turn*Math.cos((c.perp||0)*Math.PI/2),d=(tn<0?-1:1)*Math.max(.05,Math.abs(tn)),yl=c.w[0].y,yr=c.w[1].y;
{const X=Math.round(c.x-camX),Y=Math.round(roadTop(c.x)+c.ly-camY);g.globalAlpha=.4;for(let i=-3;i<=3;i++){const w=Math.round(27*Math.abs(d)*Math.sqrt(1-(i/4)**2*.7));R(g,X-w,Y+i,w*2,1,'#000')}g.globalAlpha=1}
carBody(c);g.save();g.translate(Math.round(c.x-camX),Math.round(c.b-6-camY));if(Math.abs(c.pa)>.015)g.rotate(c.pa);g.scale(d,1);g.drawImage(CARC,-C3X,6-C3Y);g.restore();
for(const k0 of (c.st||MYST()).shape===10?[-1,-.24,1]:[-1,1]){const wx=c.x+15*k0*tn,wy=(yl+yr)/2+(yr-yl)/2*k0*tn;g.save();g.translate(Math.round(wx-camX),Math.round(wy-2-camY));g.scale(Math.abs(d),1);g.drawImage(wheelArt((c.st||MYST()).nc),-6,-6);if(Math.abs(c.vx)>4||c.brn)for(let k=0;k<3;k++){const an=c.spin+(k0<0?c.sp2||0:0)+k*Math.PI*2/3;R(g,Math.round(Math.cos(an)*2.6),Math.round(Math.sin(an)*2.6),1,1,'#e6ecff')}g.restore()}if(c.me&&MYM().cargo)vanDoorsAt(MYC(),Math.round(c.x-camX),Math.round(c.b-camY),c.turn<0?-1:1)}
//@ dly o8tj69
const dly=a=>a===pl&&!pl.wk&&!pl.ej?pl.dz-DZM:a.ej?a.ej.ly+(a.ej.ph==='fly'?6:0):a.wk?a.wk.dl??a.wk.ly-3:a.ly;
//@ drawCars 88ek33
function drawCars(){if(!hasRoad(curSec)||covA<.05){for(const c of allCars())c.w=null;return}g.globalAlpha=1;drawSkids();DRW=1;for(const c of [...allCars().filter(c=>!c.xq&&!(c.me&&pl.trn&&pl.trn.s<-62&&!pl.trn.gar)),...(xHere()?xHere().cars.filter(c=>!xBack(c)):[]),...(curSec===11&&!inside&&Math.abs(TOWQ.x0+110-camX-VWz/2)<VWz/2+130?[{fk:drawYard,ly:-30}]:[]),...(TRK&&!inside?[{fk:drawTruck,ly:TRK.ly}]:[]),...(curSec===HWS2&&!inside?[{fk:drawRail,ly:25}]:[]),...WALKERS(),...(plRoad()?[pl]:[]),...RDFOLK(),...(curSec===0?[{isl:1,ly:CDS.y}]:curSec===12?[{lot:'b',ly:LTY[0]-.1},{lot:'n',ly:LTY[1]-.1}]:[])].sort((a,b)=>dly(a)-dly(b)))rdItem(c,()=>{c.fk?c.fk():c.isl?drawIsl():c.lot?drawLot(c.lot):c===pl&&!pl.wk&&!pl.ej?drawPl():c.xq?drawX(c):c.me&&pl.trn?drawTrn():c.ej?drawEj():c.wk?drawWalker(c):(drawCar(c),c.me&&driveArm(c))});DRW=0}
//@ drawCarHUD u8vxg6
function drawCarHUD(VW,VH){if(!pl.car)return;drawXAhead();const X0=SBPX(),Y0=SBPY(),SBX=X0+4,SBY=Y0+5;panel(X0,Y0-17,96,14);txt('CAR',X0+4,Y0-14,'#ffd98a');R(g,X0+46,Y0-12,46,4,'#3a1010');R(g,X0+46,Y0-12,Math.round(46*Math.max(0,CAR.hp)/CAR.max),4,CAR.hp>CAR.max*.35?'#d0a040':'#ff5030');
dialBox(VW,VH,dialsAt)}
//@ saveCars 1w8q0hf
function saveCars(){MYC().hp=Math.max(1,Math.round(CAR.hp>0?CAR.hp:CAR.max*.25));try{localStorage.setItem('geneva_cars',JSON.stringify({cars:CARS,cur:CUR,spots:SPOTS,gold:SET.dev?realGold:gold}))}catch(e){}}
//@ applyCar 1kuolee
function applyCar(full){const at=CSET>=setTop();CSP=carSpec(MYC());CAR.max=carHpMax(MYC());if(full){CAR.hp=clamp(MYC().hp,1,CAR.max);CAR.glass=0;CAR.dead=0;Object.assign(ENG,{r:.15,g:0,s:0,b:0,sl:0,lim:0,lk:0,pop:0})}ENG.g=Math.min(ENG.g,CSP.n-1);if(at||full)CSET=setTop();else CSET=Math.min(CSET,setTop());WHLk=null}
//@ WHLk insonx
let WHLk=null;
//@ simCar 1wvmixm
function simCar(c){const q=carCond(c),key=c.id+UPK.map(k=>c.up[k]).join('')+'|'+q.d.toFixed(2)+'|'+q.w.toFixed(2);if(SIMC[key])return SIMC[key];const s0=CSP,e0={...ENG},w0=WLV;WLV=1;CSP=carSpec(c);Object.assign(ENG,{r:.15,g:0,s:0,b:0,sl:0,lim:0,lk:0,pop:0});let v=0,T=0,t60=0,tt=0,lim=0;const V9=80/KPH;while(T<60){const F=engTick(1/60,v,1);v=clamp(v+(F-airDrag(v)-(ENG.s>0?7:3))/60,0,CSP.vt);if(ENG.lim)lim+=1/60;T+=1/60;if(!t60&&v>=V9)t60=T;if(v>=CSP.vt*.985){tt=T;break}}
const a=Math.min(CSP.br,CSP.gb),r={t80:t60,tt:tt||T,top:CSP.top,d80:V9*V9/2/a*.125,lim,blim:CSP.br>CSP.gb,ga:CSP.ga,gb:CSP.gb,n:CSP.n,kg:CSP.kg,tank:Math.round(CSP.M.tank*TKM[c.up.f||0]),grip:CSP.ga/1.34};CSP=s0;WLV=w0;Object.assign(ENG,e0);return SIMC[key]=r}
//@ outCar 1329q2w
function outCar(){parkCar();const h=clamp(MYC().hp,1,CAR.max);Object.assign(CAR,{gar:0,x:DLK(),lane:0,ly:8,dir:-1,turn:-1,hp:h,w:null})}
//@ buyCar 1tsh3m7
function buyCar(id){const S=shopOpen,M=CARM[id],r=pl.trn;if(freeSpots()<1){S.say='Garage full. Sell a car or add a spot at Rochat Construction.';return}if(!pay(M.price))return;if(CARS.length&&!(r&&r.foot))MYC().hp=Math.max(1,CAR.hp);
CARS.push(newCar(id));CUR=CARS.length-1;applyCar(true);if(S.drv){r.foot=1;r.out=1}else outCar();S.say='Yours! It stands right outside.'+(CARS.length>1?' Your other car goes home.':'');saveCars()}
//@ sellCar 11y9h53
function sellCar(i){const S=shopOpen,c=CARS[i],r=pl.trn;if(!c){S.say='You have no car to sell.';return}if(c.imp){S.say='That car is at the tow yard. Get it back first.';return}if(cargoFull(c)){S.say='There are still things in the van. Take them out first.';return}const v=carWorth(c),me=i===CUR;gold+=v;CARS.splice(i,1);if(me){CUR=0;applyCar(true);if(S.drv){r.foot=1;r.out=0}else parkCar();CAR.hp=clamp(MYC().hp,1,CAR.max)}else if(i<CUR)CUR--;S.say='Sold the '+CARM[c.id].n+' for '+num(v)+' gold.'+(CARS.length?'':' You are on foot now.');S.sel=clamp(S.sel,0,Math.max(0,CARS.length-1));saveCars()}
//@ fitPart 1o8xvu6
function fitPart(k){const S=shopOpen,c=CARS[S.ci],n=c.up[k];if(k==='fix'){const p=fixPrice(c);if(!p){S.say='Nothing to repair on this one.';return}if(!pay(p))return;c.hp=carHpMax(c);if(S.ci===CUR){CAR.hp=CAR.max;CAR.glass=0;CAR.dead=0}S.say=(c.wr||0)<.005?'Good as new.':'It runs, but old damage stays. Only the body shop by the dealer takes that out.';saveCars();return}
if(n>2){S.say='There is nothing better than that.';return}if(!pay(upPrice(c,k)))return;c.up[k]++;if(k==='f')c.fo=Math.max(c.fo,c.up.f);if(S.ci===CUR)applyCar();saveCars();const r=simCar(c);S.say=UPG[k].tn[n+1]+' fitted.'+(k==='t'&&r.lim>.25||k==='b'&&r.blim?' But the tires cannot take it all, they will smoke!':'')}
//@ fixPrice 1h9r4hm
const fixPrice=c=>{const h=c===MYC()?CAR.hp:c.hp,M=CARM[c.id],mx=carHpMax(c);return h>=mx-.5&&!(c===MYC()&&CAR.glass)?0:Math.round((mx-Math.max(0,h))/M.hp*M.price*.12+M.price*.01+40)};
//@ carRange jl1gml
const carRange=c=>{const v=Math.min(80,carSpec(c).top*.9);return tankL(c)/(carUse(c)*(.05+crzUse(v)))*v/3600};
//@ carStats s4nsj3
function carStats(x,y,c,c2,st=8){SBH=7;if(st===8){st=7;SBH=5}const q=c=>({...simCar(c),rng:carRange(c),hp:carHpMax(c),ej:ejKmh(c)}),a=q(c),b=c2?q(c2):null,row=(i,n,k,fr,f,good)=>statBar(x,y+i*st,n,a[k],b?b[k]:null,fr,f,good);
row(0,'ACCELERATION','t80',v=>1.25/Math.sqrt(v||400),F_S,-1);row(1,'TOP SPEED','top',v=>v/300,F_KMH,1);row(2,'BRAKING','d80',v=>14/v,F_M,-1);row(3,'GRIP','grip',v=>v/420,F_P,1);row(4,'FUEL TANK','tank',v=>v/200,F_L,1);row(5,'WEIGHT','kg',v=>v/2300,F_KG,-1);row(6,'HEALTH','hp',v=>v/1100,F_HP,1);row(7,'EJECTED AT','ej',v=>v/200,F_KMH,1);if(SBH<7)row(8,'ONE TANK','rng',v=>Math.sqrt(v/220),F_KM,1);const i9=SBH<7?9:8;SBH=7;if(st>10)return;
const r=b||a;if(r.lim>.25||r.blim)ptxt(g,r.blim?'TIRES WILL LOCK WHEN BRAKING HARD':'TIRES WILL SPIN AT FULL POWER',x,y+i9*st,'#ff9a5a');else ptxt(g,'ACCELERATION 0-80, BRAKING 80-0 KM/H',x,y+i9*st,'#8f96c8')}
//@ tankDown i93rql
function tankDown(){const S=shopOpen;if(S.gp==='tune'){const c=CARS[S.ci];if(UPK[S.sel]!=='f'||!c.up.f){S.say='The standard tank is the smallest one.';return}c.up.f--;c.gas=Math.min(c.gas,tankL(c));if(S.ci===CUR)applyCar();saveCars();S.say='Smaller tank fitted. Lighter and quicker.'}
else if(S.gp==='air'&&S.own){const u=PUP[S.pk];if(UPAK[S.sel]!=='f'||!u.f){S.say='The standard tank is the smallest one.';return}u.f--;PFU[S.pk]=Math.min(PFU[S.pk],planeTank(S.pk));savePlanes();S.say='Smaller tank fitted. Lighter, climbs higher.'}}
//@ bigCar 1p2os8l
function bigCar(id,x,y,k){const S=CARM[id].st;R(g,x-62,y+4,124,10,'#1a1c36');R(g,x-62,y+4,124,1,'#38e8ff');glowE(x,y+4,60,14,S.nc,.5);k=Math.min(k,33/carHt({st:S}));drawCar3({st:S,brk:0},(t*26+200)%360,x,y,k)}
//@ slotX 3zp6m2
const slotX=i=>APX*T+GCX+i*64;
//@ carSpot h3ljut
function carSpot(){if(inside!==APT)return null;for(let i=0;i<CARS.length;i++)if((i!==CUR||CAR.gar)&&!CARS[i].imp&&Math.abs(pl.x-slotX(i))<30)return{k:'car',i};return null}
//@ takeCar pqhr1
function takeCar(i){if(i===CUR)return;MYC().hp=Math.max(1,CAR.hp>0?CAR.hp:CAR.max*.25);CUR=i;parkCar();applyCar(true);saveCars()}
//@ drawHomeCars 4302h4
function drawHomeCars(){for(let i=0;i<SPOTS;i++){const x=slotX(i)-camX,y=APFY-camY,c=CARS[i];if(c&&!c.imp&&(i!==CUR||CAR.gar))drawCar3({st:CARM[c.id].st,brk:0,glass:i===CUR&&CAR.glass},0,x,y);if(c)vanDoorsAt(c,Math.round(x),Math.round(y),1)}}
//@ GDO 1x19e1u
let GDO=0;
//@ parkCar d637k
const parkCar=()=>{offBay();Object.assign(CAR,{gar:1,x:GRX,ly:-400,vx:0,vl:0,w:null,ut:null,yw:null,perp:0,brn:0,lk:0,dir:1,turn:1,dead:0,stop:0,slow:0,glass:0,exq:0,drag:false});CAR.max=carHpMax(MYC());if(CAR.hp<=0)CAR.hp=Math.round(CAR.max*.4)};
//@ FILL 13bqtoq
let FILL=null;
//@ stAt 1ufyxe5
const stAt=x=>curSec>2||curSec===0?GST.find(q=>q.s===curSec&&x>q.x0-20&&x<q.x1+20):null;
//@ carLo f5l9qa
function carLo(x){if(curSec===HWS2)return hwLo(x,CAR.dir);const q=stAt(x);return q?9-19*clamp(Math.min(x-q.x0+16,q.x1+16-x)/44,0,1):9}
//@ pumpCar 1ab9ui9
const pumpCar=()=>{if(CAR.gar||CAR.dead||pl.car||CAR.ly>4||!CARS.length)return null;return PUMPS.find(p=>p.k==='car'&&p.s===curSec&&Math.abs(CAR.x-p.x)<46)||null},capX=()=>CAR.x-CAR.dir*21;
//@ pumpAir dy90zp
const pumpAir=()=>plane.dead||plane.sink||!plane.ground||Math.abs(plane.vx)>3?null:PUMPS.find(p=>p.k==='air'&&p.s===curSec&&Math.abs(plane.x-p.x)<84)||null;
//@ tankOf 29n4gg
const tankOf=k=>k==='car'?[MYC().gas,tankL(MYC())]:[PFU[PTYPE],planeTank(PTYPE)];
//@ pumpHere 639zr8
function pumpHere(){if(inside||inPal||pl.car||pl.plane||pl.wk||pl.ej||!pl.ground||Math.abs(pl.y-GY*T)>5)return null;const c=pumpCar();if(c&&Math.abs(pl.x-capX())<24&&Math.abs(pl.x-capX())<=Math.abs(pl.x-CAR.x-CAR.dir*9))return{p:c,k:'car',ok:1};
const p=PUMPS.find(p=>p.s===curSec&&Math.abs(pl.x-p.x)<20);if(!p)return null;if(p.k==='air'){return pumpAir()===p?{p,k:'air',ok:1}:{p,k:'air'}}return c?null:{p,k:'car'}}
//@ pumpUse 1onc96e
function pumpUse(h){if(FILL){fillStop();return}if(!h.ok){msg=h.k==='car'?'Drive your car up to the pump first':'Park your plane next to the pump first';msgT=2;return}const [a,c]=tankOf(h.k);if(a>=c-.05){msg='The tank is full';msgT=1.6;return}if(gold<1&&!(GPRE[curSec]>0&&h.k==='car')){msg='You have no gold left';msgT=1.6;return}
FILL={p:h.p,k:h.k,L:0,c:0,paid:0,pre:h.k==='car'?GPRE[curSec]||0:0,pr:h.k==='car'?GASP:AVP,x:h.k==='car'?CAR.x:plane.x,t:0,f:0};FILL.p0=FILL.pre}
//@ fillStop 1hjxjm0
function fillStop(why){const F=FILL;if(!F)return;FILL=null;let s=why||'Filled '+F.L.toFixed(1)+' L for '+num(F.paid)+' gold';if(F.p0){GPRE[F.p.s]=F.pre;const [a,c]=tankOf(F.k);if(F.pre>0&&a>=c-.05){gold+=F.pre;s='Tank full. '+num(F.pre)+' gold back';GPRE[F.p.s]=0}}msg=s;msgT=3;saveCars();savePlanes()}
//@ fillTick 1x5ypwu
function fillTick(dt){const F=FILL;if(!F)return;F.t+=dt;const v=F.k==='car'?CAR:plane;if(pl.car||pl.plane||inside||curSec!==F.p.s||Math.abs(v.x-F.x)>8||v.dead||pl.dying>0||pl.ko>0||Math.abs(pl.x-F.p.x)>90){fillStop();return}
F.f=Math.min(1,F.f+dt*1.2);if(F.t<.5)return;const [a,c]=tankOf(F.k),d=Math.min((F.k==='car'?2:4.5)*F.f*dt,c-a);
F.L+=d;F.c+=d*F.pr;if(F.k==='car')MYC().gas=a+d;else PFU[PTYPE]=a+d;
while(F.paid<Math.ceil(F.c-1e-6)){if(F.p0){if(F.pre<1){fillStop('That was your '+num(F.p0)+' gold of gas: '+F.L.toFixed(1)+' L');return}F.pre--}else{if(gold<1){fillStop('Your gold is gone. '+F.L.toFixed(1)+' L in the tank');return}gold--}F.paid++}
if(a+d>=c-.02)fillStop()}
//@ pumpPrompt 7ci7kz
function pumpPrompt(h){if(FILL)return 'E  Stop the pump';if(!h.ok)return h.k==='car'?'Park next to the pump to fill up':'Taxi next to the pump to fill up';const [a,c]=tankOf(h.k);return a>=c-.05?'The tank is full':h.k==='car'&&GPRE[curSec]>0?'E  Pump your '+num(GPRE[curSec])+' gold of gas':'E  Fill up: '+(h.k==='car'?GASP:AVP)+' gold a liter'}
//@ wrC k5j26o
let wrC=null,wrH=0,wrK='';
//@ wearTick zm8m3r
function wearTick(){const c=MYC();if(!CARS.length)return;if(wrC===c&&CAR.hp<wrH-.01){c.wr=Math.min(.6,(c.wr||0)+(wrH-Math.max(0,CAR.hp))/MYM().hp*.3+(CAR.hp<=0?.06:0))}
c.hp=Math.max(1,CAR.hp);const mx=carHpMax(c);if(CAR.max!==mx){CAR.max=mx;if(CAR.hp>mx)c.hp=CAR.hp=mx}wrC=c;wrH=CAR.hp;const k=c.id+(c.wr||0).toFixed(3)+Math.round(CAR.hp/mx*40);if(k!==wrK){wrK=k;CSP=carSpec(c)}}
//@ carHurt 1qrtmwq
const carHurt=c=>(c===MYC()?CAR.hp:c.hp)<carHpMax(c)-.5||c===MYC()&&CAR.glass;
//@ TOWS meiuw0
const TOWS=180;
//@ TWS fzs8c2
let TWS=null,TRK=null;
//@ parkOK 11nnxja
function parkOK(){if(rdI(CAR.x)===14)return true;if(CAR.gar||CAR.bay)return true;const r=RDS[rdI(CAR.x)];if(!r.two||GST.some(q=>q.s===r.sec&&CAR.x>q.x0-20&&CAR.x<q.x1+20))return false;const u=(((CAR.x-r.x0*T-20)%70)+70)%70;return Math.abs(u-35)<=20&&(CAR.ly<=13.5||CAR.ly>=36.5)}
//@ towFee e4rl6w
const towFee=c=>Math.round((80+CARM[c.id].price*.01)/10)*10,dropFee=c=>Math.round(towFee(c)*1.8/10)*10;
//@ WARR ifzcig
let WARR=0;
//@ towNow fbqeak
function towNow(){const c=MYC();TRK=null;CAR.twd=0;parkCar();c.imp=1;TWS=null;saveCars();msg='Your car was towed. Pay at Ghost Towing, Rue de Monthoux';msgT=5}
//@ impGet gjt8c2
function impGet(i){const c=CARS[i];c.imp=0;if(i!==CUR)takeCar(i);const h=clamp(MYC().hp,1,carHpMax(c)),r=RDS[3],x0=r.x0*T+20,k=Math.round((TOWQ.x0+30-x0-35)/70);applyCar(false);Object.assign(CAR,{gar:0,x:x0+35+k*70,lane:0,ly:8,dir:-1,turn:-1,hp:h,w:null,twd:0});TWS=-1;saveCars()}
//@ drvX 12jd9ew
const drvX=()=>TRK.x-TRK.d*26,atDrv=()=>TRK&&TRK.ph==='hook'&&!pl.car&&!pl.wk&&!pl.ej&&!inside&&pl.ground&&Math.abs(pl.x-drvX())<26&&!(Math.abs(pl.x-CAR.x)<16&&Math.abs(pl.x-CAR.x)<Math.abs(pl.x-drvX()));
//@ dropPay 9solej
function dropPay(){const f=dropFee(MYC());if(gold<f){msg='"'+num(f)+' gold or it goes to the yard." You are short';msgT=2.4;return}if(!SET.dev)gold-=f;TRK.ph='drop';TRK.t=0;TX.push({x:pl.x,y:pl.y-40,s:'-'+f+'g',l:1.2,c:'#ffd040'});msg='"Fine. Park it properly next time."';msgT=3;saveCars()}
//@ towSteal 14wdx5r
function towSteal(){const k=TRK;CAR.twd=0;k.ph='mad';k.t=0;const d=Math.round(CAR.max*.08);CAR.hp=Math.max(CAR.max*.05,CAR.hp-d);TX.push({x:CAR.x,y:roadTop(CAR.x)+CAR.ly-30,s:'-'+d,l:.9,c:'#ff8a70'});for(let i=0;i<20;i++)spark(CAR.x+k.d*22,roadTop(CAR.x)+CAR.ly-10,(Math.random()-.5)*220,-Math.random()*150,.2+Math.random()*.5);SHK=.2;TWS=null;
if(noCops(curSec)){WARR=1;msg='You tore it off the hook! The police wait outside these streets';msgT=3.6}else towChase()}
//@ towChase f4dwzy
function towChase(){WARR=0;crime(34,45);const d=CAR.dir,x=CAR.x-d*330,c=newPol(clamp(x,camX-120,camX+VWz+120),d,'chase');if(c&&!TRAF.includes(c))TRAF.push(c);msg='Stolen from a tow truck! The police are after you';msgT=3.2}
//@ TOWLK ausrxq
let TOWLK=null;
//@ towL 1q3ayrn
const towL=()=>TOWLK||(TOWLK=Object.assign(mkLook(7),{top:'jacket',tc:'#c86a1a',coat:0,hat:'cap',hatc:'#ffb03a',neon:'#ffb03a',bare:0}));
//@ TWST 5q31s2
const TWST={bd:'#b8641a',hi:'#ffc060',nc:'#ffb03a',shape:1};
//@ towTick 1uggoo2
function towTick(dt){vanTick(dt);if(WARR&&!LOAD){if(!noCops(curSec)&&hasRoad(curSec)&&pl.car&&fade<=.1)towChase();else if(!pl.car&&!pl.wk&&!(TRK&&TRK.ph==='mad'))WARR=0}if(TRK){truckTick(dt);if(TRK)return}
if(!CARS.length||pl.car||CAR.gar||CAR.dead||pl.trn||pl.ej){TWS=null;return}if(pl.wk||LOAD||inside&&inside===VANR)return;
if(TWS===null){const ok=parkOK();TWS=ok?-1:TOWS;msg=ok?'Parked in a parking spot. Your car is safe here':stAt(CAR.x)&&CAR.ly<4?'No parking at the pumps. Your car gets towed in 3 minutes':'No parking spot! Your car gets towed in 3 minutes';msgT=3.6;return}
if(TWS<0||FILL)return;const a=TWS;TWS=Math.max(0,TWS-dt);if(a>30&&TWS<=30){msg='The tow truck is on its way to your car!';msgT=3.4}
if(TWS<=0){const near=!inside&&RDS[roadSec()]===RDS[rdI(CAR.x)]&&hasRoad(curSec)&&Math.abs(CAR.x-pl.x)<VWz*.9;if(!near){towNow();return}const d=CAR.ly<25?-1:1;TRK={x:d>0?Math.min(CAR.x,camX)-120:Math.max(CAR.x,camX+VWz)+120,ly:CAR.ly+(CAR.ly<25?11:-11),d,v:150,ph:'in',t:0}}}
//@ truckTick bmzzz3
function truckTick(dt){const k=TRK,gx=CAR.x+k.d*66,left=(gx-k.x)*k.d;k.t+=dt;if(CAR.gar&&k.ph!=='bye'&&k.ph!=='mad'){TRK=null;return}
if(k.ph==='in'){if(pl.car||pl.wk||inside&&inside===VANR){k.ph='bye';TWS=null;msg='Just in time! The tow truck leaves without your car';msgT=3;return}k.v+=(clamp(left*1.6,14,150)-k.v)*Math.min(1,dt*5);k.x+=k.d*k.v*dt;if(left<44)k.ly+=clamp(CAR.ly-k.ly,-26*dt,26*dt);if(left<1.5&&Math.abs(k.ly-CAR.ly)<1){k.ph='hook';k.t=0;k.v=0;CAR.twd=1}}
else if(k.ph==='hook'){if(pl.wk&&!pl.car)k.t-=dt;if(pl.car){towSteal();return}k.hk=clamp(k.t/12,0,1);if(k.t>14){k.ph='out';k.t=0}}
else if(k.ph==='drop'){k.hk=clamp((k.hk||0)-dt*.8,0,1);if(k.t>1.6){CAR.twd=0;TWS=null;k.ph='bye';k.t=0}}
else if(k.ph==='mad'){const s=(k.x-CAR.x)*k.d;if(pl.car&&s>0&&s<58&&Math.abs(CAR.ly-k.ly)<12){if(CAR.vx*k.d>40)CAR.vx*=.8;CAR.x=Math.min(s,58)<58&&CAR.vx*k.d>0?k.x-k.d*Math.max(s,54):CAR.x;CAR.ly+=(k.d<0?1:-1)*34*dt*(CAR.vx*k.d>-1?1:0)}if(k.t>9&&!(pl.car&&Math.abs(CAR.x-k.x)<70)){k.ph='bye';k.t=0}}
else{k.v=Math.min(170,k.v+dt*60);k.x+=k.d*k.v*dt;if(k.ph==='out'){CAR.x=k.x-k.d*66;CAR.spin+=k.v*k.d*dt/6;CAR.w=null}else k.ly+=clamp((k.d<0?21:29)-k.ly,-20*dt,20*dt);const off=k.d>0?k.x-66-k.d*40>camX+VWz+20:k.x+66+40<camX-20;if(off||k.t>10){if(k.ph==='out')towNow();else TRK=null}}}
//@ drawTruck 1i8c1j7
function drawTruck(){const k=TRK,X=Math.round(k.x-camX),Y=Math.round(roadTop(k.x)+k.ly-camY),d=k.d;drawCar3({st:TWST,brk:k.ph==='hook'?1:0},d>0?0:180,X,Y);const bx=X-d*20;for(let i=0;i<22;i++)R(g,Math.round(bx-d*i*.75),Y-13-Math.round(i*.5),3,3,i%5<2?'#07070f':'#ffb03a');const tx=bx-d*17,ty=Y-24;if(k.ph==='hook'||k.ph==='out'||k.ph==='drop'){const h=k.ph==='out'?1:k.hk||0,n=Math.round(12*h)+2;R(g,tx,ty,1,n,'#c8d0f8');if(h>=1){for(let i=0;i<8;i++)R(g,tx-d*i,ty+n+Math.round(i*.3),1,1,'#c8d0f8')}R(g,tx-1,ty+n,3,2,'#ffb03a')}else R(g,tx,ty,1,5,'#c8d0f8');
const on=(t*5|0)%2;R(g,X+d*2-3,Y-28,3,2,on?'#ffb03a':'#5a3a10');R(g,X+d*2+1,Y-28,3,2,on?'#5a3a10':'#ffb03a');glow(X+d*2,Y-27,20,'#ffa020',on?.8:.45);if(k.ph==='hook'||k.ph==='mad'||k.ph==='drop'){const D=k.man||(k.man=Object.assign({},CIV[0],{L:towL(),vx:0,vy:0,dead:false,hurt:0,ko:0,panic:0,hp:30,grid:null,walk:0,atk:null,duck:false,vendor:null,kind:'tow',rp:null,rt:undefined,climb:false,ground:true,wk:null,ej:null,dz:0}));D.x=drvX();D.y=Math.round(roadTop(D.x)+(k.ly<25?-3:k.ly+9));D.face=k.ph==='mad'?(CAR.x>D.x?1:-1):Math.abs(pl.x-D.x)<70&&!inside?(pl.x>D.x?1:-1):-k.d;drawRig(D,D.L);if(k.ph==='mad'&&k.t<4){const s=k.t<2?'HEY! MY HOOK!':'POLICE!',w=pfw(s);R(g,D.x-camX-w/2-3,D.y-camY-46,w+6,9,'#0b0b12');ptxt(g,s,Math.round(D.x-camX-w/2),D.y-camY-44,'#ff8a5a')}}}
//@ drawTow 1xiy96x
function drawTow(VW){if(CAR.gar||pl.plane)return;if(TRK&&TRK.ph==='hook'){panel(VW-100,24,96,14);txt('LOADING',VW-96,27,'#ff9a5a');R(g,VW-32,29,24,4,'#3a1010');R(g,VW-32,29,Math.round(24*clamp(TRK.t/14,0,1)),4,'#ffb03a');return}if(TWS===null||TWS<0||TRK)return;const s=Math.ceil(TWS),q=(s/60|0)+':'+('0'+s%60).slice(-2),hot=s<=30;panel(VW-100,24,96,14);txt('TOW IN',VW-96,27,'#ffd98a');txt(q,VW-8,27,hot&&(t*3|0)%2?'#ff4a4a':hot?'#ff9a5a':'#ffffff','right')}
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
//@ carHL 1eh7bno
const carHL=c=>CARL-(CARL-12)*(c.perp||0),carHW=c=>CARW+(7.4-CARW)*(c.perp||0);
//@ swingCar 8ipr0u
function swingCar(c,dt){if(!c.side)return false;const ly=c.ly<25?15:35;if(!(c.perp>0)&&!sideRoom(c,ly)){c.side=0;return false}c.perp=Math.min(1,(c.perp||0)+dt*2.2);c.ly+=clamp(ly-c.ly,-dt*16,dt*16);return c.perp<1}
//@ unswing 13r612a
function unswing(c,dt){if(!(c.perp>0))return false;c.vx=0;c.slow=.1;c.ut=(c.ut||0)+dt;if(c.ut<6&&allCars().some(o=>o!==c&&Math.abs(o.x-c.x)<carHL(o)+CARL+2&&Math.abs(o.ly-c.ly)<carHW(o)+carHW(c)))return true;c.perp=Math.max(0,c.perp-dt*2.2);if(!c.perp){c.ut=0;c.side=0;c.rb=0;c.lane=c.dir>0?(c.ly<35?2:3):(c.ly<15?0:1)}return true}
//@ playerCrash 1c11mu0
function playerCrash(o,hard){if(!pl.car||Math.abs(CAR.vx)<22||curSec!==0)return;if(o.pol){if(PH>0){crime(5);return}if(o.m==='pull'&&o.mt<2)return;if(o.m==='pull'||o.m==='stopd'){flee(o,'You rammed a police car');return}startPull(o,'You hit a police car',250);return}
if(PH>0)return;const c=polCars().filter(q=>q.m==='patrol'&&!q.dead&&Math.abs(q.x-CAR.x)<520)[0];if(c)startPull(c,'You hit another car',120);else if(!PREQ&&(COPS.some(q=>!q.sn&&!q.dead&&secOf(q.x)===0&&Math.abs(q.x-CAR.x)<320)||hard>90))PREQ={t:5+Math.random()*4,why:'You hit another car',fine:120}}
