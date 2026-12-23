// The planes code of the game, taken out of geneva/index.html by apps/sync.mjs. Edit the pieces here; keep the "//@" lines as they are.
//@ AESLOT ub4zz8
const AESLOT={moi:0,hov:0,hyd:0,bou:0,hir:0,lib:0,bat:0},aeBay=()=>AEH+176;
//@ parkSpots 1e486bq
function parkSpots(){const L=[];if(curSec===13)return L;for(const k of Object.keys(PTYPES))if(OWNED.has(k)&&!(k===PTYPE&&planeHere()&&!plane.dead&&!plane.sink))L.push([k,PSLOT[k]*T]);return L}
//@ apPlane r464gy
function apPlane(p,x0){if(p.x<OW*T||p.dead||p.sink)return;const n=p.x+p.dir*22;
if(p.x>=AED+22)p.ap=0;else if(!p.ap){if(p.y>AEC+8)p.ap=1;else if(p.y+PW<AER+4)p.ap=2;else if(n<AED){const imp=Math.abs(p.vx);p.x=AED+22;p.vx=imp*.25;if(imp>70){hurtPlane((imp-50)*10/7);sparks(AED,p.y)}}}
if(p.ap===1){if(p.y<AEC+15){p.y=AEC+15;if(p.vy<-120)sparks(p.x,AEC+2);p.vy=Math.max(0,p.vy);if(p.pitch>.1)p.pitch*=.9}if(p.x<AEH+34){const imp=Math.abs(p.vx);p.x=AEH+34;p.vx=0;if(imp>90){hurtPlane((imp-60)*10/7);sparks(AEH+10,p.y)}}}
else if(p.ap===2&&p.ground&&p.x<AE0*T+60){p.x=AE0*T+60;p.vx=0}}
//@ plX jqte57
const plX=()=>curSec===22?[HX0+40,HX1-18]:plane.x>OW*T?[AE0*T+18,SEC[13].x1*T-18]:[40,OW*T-40];
//@ airLink 1f638j1
function airLink(){if(!pl.plane||pl.dying>0||plane.dead)return false;const p=plane,go=(to,nx,hd,y)=>{const d=nx-p.x;LOAD={t:0,to,from:curSec,hd,fn(){p.x=nx;p.ap=0;if(to===13){const hi=altOf(p.y)>330;if(!hi)p.y=clamp(p.y,GY*T-165,GY*T-(p.float?8:70));p.float=0;msg=hi?'The airport is below you':'Runway ahead: slow down and set it down';msgT=3.2}pl.x=p.x;for(let i=AIRC.length-1;i>=0;i--){AIRC[i].x+=d;if(Math.abs(AIRC[i].x-p.x)>900)AIRC.splice(i,1)}for(const a of [BUL,EB,P,SHL,DEB,FL,LGT,RIB])a.length=0}};return true};
if(curSec===0&&p.x<60&&p.vx<0)return go(22,HX1-70,'over the mountains, heading west');if(curSec===22){if(p.x>HX1-26&&p.vx>0)return go(0,64,'back over the city');return true}
if(curSec===1&&p.x<480*T)return go(13,SEC[13].x1*T-60,'cleared to land, runway 22');
if(curSec===13){if(p.x>SEC[13].x1*T-26&&p.vx>0)return go(1,480*T+60,'out over the lake');if(p.x<AE0*T+26&&p.vx<0&&p.ap===2)return go(0,480*T-60,'over the rooftops, heading west');return true}return false}
//@ airWalk 782xrb
function airWalk(){if(curSec!==13||inside||pl.plane)return;if(pl.x<AED&&pl.y>AER+3&&pl.y-33<AEC){pl.y=AEC+33;pl.vy=Math.max(0,pl.vy)}
if(pl.px13!==undefined&&pl.y>AEC&&pl.y-30<GY*T-66&&(pl.px13-AEH)*(pl.x-AEH)<=0&&Math.abs(pl.px13-pl.x)<20){pl.x=pl.px13;pl.vx=0}pl.px13=pl.x}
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
//@ planeTank u7z99s
function planeTank(k,f){return Math.round(PTYPES[k].tank*TKM[f??PUP[k].f])}
//@ planeKg 1m0bo0g
function planeKg(k,u,q=10){const P=PTYPES[k],cap=planeTank(k,u.f);let w=P.kg+(cap-P.tank)*.8;for(const i of UPAK)w+=P.kg*((UPA[i].kg||[0,0,0,0])[u[i]]);return w-.8*cap*(1-q/10)}
//@ planeDry v1wjfk
const planeDry=()=>!SET.dev&&!(PFU[PTYPE]>0),fuelQ=k=>SET.dev?10:clamp(Math.ceil(PFU[k]/planeTank(k)*10),0,10),pLive=()=>pspec(PTYPE,null,fuelQ(PTYPE));
//@ burnPlane ad2h82
function burnPlane(p,dt,f){const k=p.type,P=PTYPES[k];const r=planeDry()?0:.06+f;p.use=(p.use||0)+(Math.min(1,r/1.4)-(p.use||0))*Math.min(1,dt*5);if(SET.dev||!r)return;const cap=planeTank(k),a=PFU[k]/cap;PFU[k]=Math.max(0,PFU[k]-P.use*r*dt);const b=PFU[k]/cap;
if(a>.2&&b<=.2){msg='Low fuel. Land at the airport or at Chillon to fill up';msgT=3.4}if(!PFU[k]){msg='Out of fuel! The engine is dead, glide down';msgT=4}}
//@ planeBurn btyreq
function planeBurn(p,dt,v,rho,Q){const a=dt>0?(v-(p.lv??v))/dt:0;p.lv=v;p.la=(p.la||0)+(a-(p.la||0))*Math.min(1,dt*4);const up=Math.max(0,-(p.vy||0)/Math.max(60,v)),dn=Math.min(1,rho/Q.sc)**.6;
burnPlane(p,dt,(p.thr>.02?.8*(v/Q.max)**2+p.thr*dn*clamp(Math.max(0,p.la)/PTYPES[p.type].T0+up*1.1,0,1):0)*(1-.3*p.gu)*(p.boost?5:1)*UPA.t.m[Q.tk])}
//@ PUP mqewlx
const PUP={};
//@ PFO 1nyx9rh
const PFO={},PFU={};
//@ PTYPE 83dsrh
let PTYPE='moi';
//@ OWNED 11pvt26
const OWNED=new Set(['moi','hov']);
//@ savePlanes 6fq27v
function savePlanes(){try{localStorage.setItem('geneva_planes',JSON.stringify({own:[...OWNED],up:PUP,cur:PTYPE,fo:PFO,fu:PFU}))}catch(e){}}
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
//@ PSLOT 1904b2p
const PSLOT={moi:1018.5,bat:1061,lib:1029.5,hir:1035.5,hyd:1041,bou:1046.5,hov:1054},PKC={};
//@ nearParked 1p393ou
function nearParked(){if(inside||pl.plane||Math.abs(pl.y-GY*T)>4)return null;for(const [k,x] of parkSpots())if(Math.abs(pl.x-x)<26)return k;return null}
//@ drawParked f7zzz2
function drawParked(){for(const [k,x] of parkSpots()){const y=GY*T-PW;if(x-camX<-80||x-camX>VWz+80||y-camY<-60||y-camY>VH*zoom+60)continue;let c=PKC[k];if(!c){c=document.createElement('canvas');c.width=96;c.height=56;const q=PTYPES[k];paintPlane(c.getContext('2d'),q.pal==='PLP'?PLP:q.pal,{...q.opt,prop:0,pv:0,flap:0,pilot:null,hit:0});PKC[k]=c}
g.globalAlpha=.3;R(g,Math.round(x-camX-22),Math.round(GY*T-camY-2),44,2,'#000');g.globalAlpha=1;g.drawImage(c,Math.round(x-camX-48),Math.round(y-camY-28))}}
//@ takeParked 157ml7r
function takeParked(k){const x=parkSpots().find(q=>q[0]===k)[1];PTYPE=k;savePlanes();resetPlane();plane.x=x;plane.gx=x+10;boardPlane();msg='Took out the '+PT().n;msgT=1.6}
//@ PT 1buritx
const PT=()=>PTYPES[PTYPE];
//@ plane 1glfsie
const plane={};
//@ resetPlane 19iegz6
function resetPlane(){const q=PT();Object.assign(plane,{type:PTYPE,x:HANG,y:GY*T-PW,vx:0,vy:0,dir:1,turn:1,sy:1,pitch:0,hp:q.hp,max:q.hp,fuel:3,prop:0,pv:0,ground:true,float:0,dead:0,sink:0,cd:0,boost:false,loop:0,roll:0,tip:0,hit:0,kick:0,gx:HANG+10,gy:GY*T-PW+7,hh:44,gear:1,gu:0,belly:0,alt:0,warn:0,lift:0,stun:0,thx:0,ga:0,ap:0,thr:0})}
//@ loc 375ssm
function loc(lx,ly,p=plane){const r=p.dir>0?-p.pitch:p.pitch,c=Math.cos(r),s=Math.sin(r),X=lx*p.turn,Y=ly*p.sy;return{x:p.x+X*c-Y*s,y:p.y+X*s+Y*c}}
//@ nearPlane 82cxqf
const nearPlane=()=>!inside&&!pl.plane&&!plane.dead&&!plane.sink&&plane.ground&&Math.abs(pl.x-plane.x)<30&&(Math.abs(pl.y-(plane.y+PW))<14||plane.float&&(Math.abs(pl.y-(plane.y-17))<4||Math.abs(pl.y-(plane.y+PW))<30));
//@ boardPlane j23vio
function boardPlane(){FS=null;pl.plane=true;pl.glide=false;pl.cover=null;pl.duck=false;pl.climb=false;pl.reloading=0;plane.tip=6;puff(plane.x,plane.y,6,'#e8e0d0',40)}
//@ exitPlane oe6q1t
function exitPlane(){const p=plane;pl.plane=false;pl.face=p.dir;pl.x=clamp(p.x-p.dir*16,plX()[0]-8,plX()[1]+8);if(p.ground&&p.float){pl.x=p.x+3*p.dir;pl.y=p.y-17;pl.vx=0;pl.vy=0;pl.swim=0}else if(p.ground){pl.y=p.y+PW;pl.vx=0;pl.vy=0}else if(PT().opt.hov&&waterAtX(p.x)){pl.x=p.x+3*p.dir;pl.y=p.y-18;pl.vx=p.vx*.5;pl.vy=0;p.vx*=.3}else if(PT().opt.hov){pl.y=p.y+PW-2;pl.vx=p.vx*.3;pl.vy=0;p.vx*=.3}else{pl.y=p.y+10;pl.vx=p.vx*.4;pl.vy=Math.min(0,p.vy*.4)-80;pl.fuel=FUEL}if(hits(pl.x,pl.y))pl.x=p.x;pl.ground=p.ground;puff(pl.x,pl.y-12,5,'#e8e0d0',40)}
//@ hurtPlane 114e2hi
function hurtPlane(d){const p=plane;if(p.dead||p.sink)return;p.hp-=d;p.hit=.12;d=Math.max(1,Math.round(d));TX.push({x:p.x+6,y:p.y-22,s:'-'+d,l:.7,c:'#ffb070'});if(p.hp<=0)explodePlane()}
//@ planeDebris 1i80zdf
function planeDebris(x,y,vx,vy,P,bat){const pcs=[PIX(14,3,P.wing,P.hi),PIX(10,3,P.wing,P.wlo),PIX(9,5,P.body,P.hi),PIX(7,4,P.body,P.lo),PIX(6,6,P.lo,P.acc),PIX(3,9,P.lo,P.acc),PIX(4,4,'#141014','#3a3a42'),PIX(5,3,P.str,P.body),PIX(3,7,'#5a5c68','#8a8c98')];if(bat)pcs.push(PIX(9,5,'#2d2e42','#8f5cff'),PIX(7,4,'#1d1e2c','#8f5cff'),PIX(7,2,'#ff3f5a','#ffffff'));
for(let i=0;i<pcs.length*2;i++){const img=pcs[i%pcs.length],a=Math.random()*6.283,v=60+Math.random()*180;DEB.push({x:x+(Math.random()-.5)*30,y:y+(Math.random()-.5)*10,vx:vx*.4+Math.cos(a)*v,vy:vy*.4+Math.sin(a)*v-90,r:Math.random()*6,vr:(Math.random()-.5)*24,img,ox:img.width>>1,oy:img.height>>1,l:12+Math.random()*4,rest:0,burn:i%3===0?3+Math.random()*4:0})}}
//@ waterAtP mvnvdl
function waterAtP(x,y){for(const w of WATERS)if(!w.canal&&x>=w.x0&&x<w.x1&&y>=w.y0&&y<w.y1&&tAt(x,y)===3)return w;return null}
//@ ditchPlane 1gq71v6
function ditchPlane(w){const p=plane,sy=w.y0,sp=Math.hypot(p.vx,p.vy),k=clamp(sp/250,.8,1.8);
// big splash: a tall crown, a wide sheet of spray, mist and a heavy ripple
for(let i=0;i<5;i++)splash(p.x+(i-2)*12+p.vx*.04,sy,2.2*k);
for(let i=0;i<Math.round(160*k);i++){const a=-Math.PI/2+(Math.random()-.5)*(i%3?1.1:2.6),v=(90+Math.random()*330)*k;P.push({x:p.x+(Math.random()-.5)*44,y:sy-1,vx:Math.cos(a)*v+p.vx*.25,vy:Math.sin(a)*v,g:480,l:.7+Math.random()*.9,m:1.4,s0:1,s1:Math.random()<.3?2:1,c:['#ffffff','#e8f8ff','#9ad8f0','#c4ecff'][i%4],a:1,add:i%4===0?1:0})}
for(let i=0;i<Math.round(90*k);i++){const v=200+Math.random()*420*k,sp2=(Math.random()-.5)*60;P.push({x:p.x+sp2,y:sy-1,vx:sp2*1.2+p.vx*.15,vy:-v,g:520,l:.9+Math.random()*.9,m:1.6,s0:2,s1:Math.random()<.5?3:2,c:['#ffffff','#e8f8ff','#bfe8ff'][i%3],a:1,add:i%5<2?1:0})}
for(let i=0;i<70;i++)P.push({x:p.x+(Math.random()-.5)*90,y:sy-4-Math.random()*20,vx:(Math.random()-.5)*50+p.vx*.1,vy:-10-Math.random()*30,g:0,l:1.4+Math.random(),m:2.2,s0:2,s1:9,c:'#e8f4ff',a:.35});
RIP.push({x:p.x,y:sy,l:2.4,m:2.4,s:5});RIP.push({x:p.x+30,y:sy,l:1.8,m:1.8,s:3});RIP.push({x:p.x-30,y:sy,l:1.8,m:1.8,s:3});
LGT.push({x:p.x,y:sy-10,r:120,c:'#c8f0ff',l:.35,m:.35});
let bed=Math.floor(sy/T),tx=Math.floor(p.x/T);while(bed<MH-1&&O(tx,bed)===WATER)bed++;
p.sink={t:0,bed:bed*T,sy,rest:0};p.vx*=.35;p.vy=Math.min(p.vy*.3,60);p.ground=false;p.loop=0;p.roll=0;p.sy=1;p.turn=p.dir;p.boost=false;p.stall=false;p.hit=0;
if(pl.plane){pl.plane=false;pl.face=p.dir;pl.x=clamp(p.x-p.dir*10,plX()[0]-8,plX()[1]+8);pl.y=sy+20;pl.vx=p.vx*.6-p.dir*40;pl.vy=-40;pl.ground=false;pl.glide=false;pl.climb=false;msg='DITCHED!  Swim for it';msgT=2.4}else{msg='Your plane sank';msgT=2}}
//@ sinkStep 1cq894z
function sinkStep(p,dt){const s=p.sink;s.t+=dt;p.pv*=Math.exp(-3*dt);p.prop+=p.pv*dt;
if(!s.rest){p.vx*=Math.exp(-1.6*dt);p.vy+=(62-p.vy)*Math.min(1,dt*1.5);p.x+=p.vx*dt;p.y+=p.vy*dt;
p.pitch+=clamp(-.55-p.pitch,-.6*dt,.6*dt)+Math.sin(s.t*1.7)*.15*dt;
let tx=Math.floor((p.x+p.dir*20)/T);if(O(tx,Math.floor((p.y+8)/T))!==WATER&&O(tx,Math.floor((p.y+8)/T))!==AIR){p.vx=0}
let by=Math.floor(s.sy/T)+1,cx=Math.floor(p.x/T);while(by<MH-1&&O(cx,by)===WATER)by++;s.bed=by*T;
if(p.y+PW>=s.bed){p.y=s.bed-PW;s.rest=1;p.vx=0;p.vy=0;p.pitch=clamp(p.pitch,-.15,.15);for(let i=0;i<24;i++)P.push({x:p.x+(Math.random()-.5)*50,y:s.bed-2,vx:(Math.random()-.5)*40,vy:-8-Math.random()*14,g:-4,l:1.6+Math.random(),m:2.4,s0:2,s1:6,c:'#b8a070',a:.5})}
if(Math.random()<dt*18)BUBS.push({x:p.x+(Math.random()-.5)*30,y:p.y+4,r:.8+Math.random()*2.2,vy:-25-Math.random()*25,ph:Math.random()*6,l:4})}
else{p.pitch*=Math.exp(-2*dt);if(Math.random()<dt*2.5)BUBS.push({x:p.x+(Math.random()-.5)*20,y:p.y+2,r:.6+Math.random()*1.4,vy:-20-Math.random()*15,ph:Math.random()*6,l:4})}
if(s.t>30){resetPlane();if(!pl.plane){msg='A new plane is ready at Chillon or the airport desk';msgT=2}}
const gm=loc(10,7);p.gx=gm.x;p.gy=gm.y}
//@ explodePlane 630bmw
function explodePlane(){const p=plane,x=p.x,y=p.y;boom(x,y,1.6);boom(x+(Math.random()-.5)*20,y-6,.8);planeDebris(x,y,p.vx,p.vy,PLP,1);
p.dead=25;if(pl.plane){pl.plane=false;pl.x=x;pl.face=p.dir;const gy=gAt(x);pl.y=gy;pl.vx=0;pl.vy=0;pl.ground=true;pl.glide=false;pl.ko=0;pl.cover=null;pl.hp=0;pl.dying=2.2;pl.thud=0;dropDebris(pl,null,0,2.2);for(let i=0;i<14;i++)bleed(pl);msg='SHOT DOWN';msgT=2.4}else{msg='Your plane went down';msgT=2.4}}
//@ wrapA 1daaonp
const wrapA=a=>{while(a>Math.PI)a-=Math.PI*2;while(a<-Math.PI)a+=Math.PI*2;return a};
//@ TKO 1unnxkq
const TKO=1.07*1.5,GUP=.15,HGV=50;
//@ gearKey gishcb
function gearKey(){const p=plane;if(!pl.plane||p.dead||p.sink||pspec(p.type).opt.hov)return;if(p.ground&&!p.float&&p.gear){msg='The wheels carry the plane. Take off first';msgT=1.8;return}p.gear=p.gear?0:1;GTIP=1;msg=p.gear?'Landing gear down':'Landing gear up';msgT=1.4}
//@ GTIP 1tu5gdg
let GTIP=0;
//@ gearTick 1l5dhji
function gearTick(p,dt){p.gu=clamp((p.gu||0)+(p.gear?-dt:dt)/1.1,0,1);if(p.gear&&p.gu<.4)p.belly=0;if(!p.ground)p.belly=0;if(p.belly&&Math.abs(p.vx)>14&&Math.random()<dt*60)for(let i=0;i<2;i++)P.push({x:p.x-p.dir*Math.random()*22,y:p.y+PW-1,vx:p.vx*.3-p.dir*Math.random()*60,vy:-20-Math.random()*70,g:320,l:.3,m:.5,s0:1,s1:1,c:Math.random()<.5?'#ffe9a0':'#ff8a30',a:1,add:1})}
//@ hangarLimit plcd21
function hangarLimit(p,dt){if(p.ap!==1||Math.abs(p.vx)<=HGV)return;p.vx=Math.sign(p.vx)*Math.max(HGV,Math.abs(p.vx)-900*dt)}
//@ planeSteer 52m6vm
function planeSteer(p,dt,ix,up,down,brk,man){const PT2=PT(),m=p.m||0,vy=(up?1:0)-(down?1:0),key=man&&(ix||vy)&&!(p.stl&&!brk),psi=p.dir>0?p.pitch:Math.PI-p.pitch;let turn=0;p.key=0;
if(key){const want=Math.atan2(vy,ix),d=wrapA(want-psi),id=ix*3+vy;
// the key against the flying direction: up and over, never down
if(p.kid!==id){p.kid=id;p.ks=0;p.kd=Math.abs(d)}if(!p.ks||Math.abs(d)<1.6)p.ks=Math.abs(d)>Math.PI-.44?p.dir:Math.sign(d)||1;const left=p.ks>0?(d+Math.PI*2)%(Math.PI*2):(Math.PI*2-d)%(Math.PI*2),rem=Math.abs(d)<.02?0:left;
p.key=rem<.3?2:1;if(!rem)p.pitch+=d*p.dir;if(rem){const lift=p.ks*p.dir>0?1:0;
// slow, the tail has little air to push with: the nose comes up only as far as the speed allows
let r=PT2.turn*(brk?2.3:lift&&!p.loop&&p.pitch<1.5&&p.pitch>-.2?Math.max(clamp((m-1)/.5,0,1),(p.pull||0)>2?.5:0):clamp(m/1.1,.5,1));turn=p.ks*Math.min(rem,r*dt);p.loop=!brk&&p.kd>1.7&&(p.loop?rem>.12:rem>.9&&m>1.02)?1:0}else p.loop=0}
else{p.kid=0;p.ks=0;p.loop=0}
p.pitch+=turn*p.dir;
if(brk){p.pitch-=(key?.35:1)*dt*(p.pitch>-1.35?1:0)}
else if(!p.stl&&!p.loop&&!(p.rcv>0)){
// too little speed for this climb in this air: the nose sinks to an angle the plane can hold
const clr=planeFloor(p,p.x)-p.y-PW,lo=Math.max(1.13,(p.mb||1.3)*.86),tp=m>lo?clamp((m-lo)/.5,0,1)*1.35:clr<100?0:-.24*clamp((1.2-m)/.14,0,1);if(m<lo+.5&&p.pitch>tp)p.pitch-=Math.min(p.pitch-tp,dt*(.3+1.3*clamp((lo+.35-m)/.4,0,1)));
else if(!key&&p.pitch<p.hold)p.pitch+=Math.min(Math.min(p.hold,Math.max(tp,0))-Math.min(p.pitch,Math.max(tp,0)),dt*.35);
// close to the ground it levels off, unless it comes in too steep and too fast
if(p.pitch<0){const x=p.x+p.vx*.35,h=Math.min(planeFloor(p,p.x),planeFloor(p,x))-p.y-PW,sp=Math.hypot(p.vx,p.vy),lim=-(.1+Math.max(0,h-14)/Math.max(80,sp*.42));if(h<Math.max(100,sp*.45)&&p.pitch<lim)p.pitch+=Math.min(lim-p.pitch,dt*4)}}
if(key||brk||p.stl||p.hold===undefined||p.rcv>0)p.hold=p.pitch;
// past straight up or down it carries on the other way and rolls upright
if(Math.abs(p.pitch)>Math.PI/2+.16){p.pitch=Math.sign(p.pitch)*Math.PI-p.pitch;p.dir=-p.dir;p.turn=p.dir;p.sy=-1;p.roll=.4}}
//@ planeFloor 1rvjpvz
const planeFloor=(p,x)=>{const w=waterAtX(x);return w?Math.min(w.y0,gAt(x)):Math.min(pgAt(x),x===p.x?aeRoof(p):1e9)};
//@ updPlane 15erw80
function updPlane(dt,ix,up,down,boost,fire,stk){const p=plane;p.tip=Math.max(0,p.tip-dt);p.hit=Math.max(0,p.hit-dt);p.kick=Math.max(0,p.kick-dt*10);p.cd-=dt;
if(p.dead){p.dead-=dt;if(p.dead<=0){resetPlane();if(!pl.plane){msg='A new plane is ready at Chillon or the airport desk';msgT=2}}return}
if(p.sink){sinkStep(p,dt);return}
if((PTYPES[p.type]||PTYPES.moi).opt.hov){hovStep(p,dt,ix,up,down,boost,fire);return}
const man=pl.plane;p.grace=Math.max(0,(p.grace||0)-dt);
// at the two ends of the world it turns round by itself; the key still held there counts again once let go
const rim=man&&!p.ground&&(curSec===22?p.dir<0&&p.x<HX0+150:p.x<OW*T&&p.dir>0&&p.x>OW*T-150);if(rim&&!p.rim){p.rim=p.dir;msg='End of the map';msgT=1.6}if(p.rim){if(rim||ix*p.rim>0){ix=-p.rim;up=down=false}else if(curSec===22?p.x>HX0+200:p.x<OW*T-200)p.rim=0}
const back=man&&ix&&ix*p.dir<0,brk=!!(man&&stk&&!p.ground);
// letting go of the stall: the wings bite again and the speed that is left goes where the nose points
if(brk)p.wsb=1;else if(p.wsb){p.wsb=0;p.rcv=Math.hypot(p.vx,p.vy)>(p.vsA||150)*.6?.8:0}p.rcv=Math.max(0,(p.rcv||0)-dt);
if(p.roll){p.roll=Math.max(0,p.roll-dt);const k=1-p.roll/.4;p.sy=-Math.cos(k*Math.PI);if(!p.roll)p.sy=1}
if(p.ground){p.loop=0;p.kid=0;if(back&&Math.abs(p.vx)<60){p.dir=-p.dir;p.pitch=0}p.turn+=(p.dir-p.turn)*Math.min(1,dt*9);
if(man){const pt=up&&!down&&(p.m||0)>=TKO&&!p.belly?.3:0,r=PT().turn*dt;p.pitch+=clamp(pt-p.pitch,-r,r)}p.pitch=clamp(p.pitch,-.05,.42)}
else planeSteer(p,dt,ix,up,down,brk,man);
if(brk&&Math.random()<dt*40){const e=loc((Math.random()-.5)*30,-6);P.push({x:e.x,y:e.y,vx:p.vx*.5,vy:p.vy*.5,g:0,l:.45,m:.45,s0:2,s1:6,c:'#dfe6ff',a:.45})}
const ha=p.dir>0?-p.pitch:Math.PI+p.pitch,hx=Math.cos(ha),hy=Math.sin(ha),sp=Math.hypot(p.vx,p.vy),fwd=p.vx*hx+p.vy*hy;
const dry=planeDry(),PQ=pLive(),H=altOf(p.y),rho=airD(H),vsA=PQ.vs/Math.sqrt(rho),m=fwd/vsA,clr=planeFloor(p,p.x)-p.y-PW;gearTick(p,dt);const gK=1+GUP*p.gu;p.m=m;p.vsA=vsA;p.rho=rho;p.mb=PQ.mb;p.pull=man&&up&&!p.ground&&!p.stl&&!p.loop&&rho<.86&&p.vy>-7?(p.pull||0)+dt:Math.max(0,(p.pull||0)-dt*2);
// gas: full while a key points where the nose points, while turning and in a climb; cruise with no key; nearly off in a descent and in a stall turn
const thrT=!man||dry?0:p.ground?(back||down?0:ix||up?1:0):brk?.12:p.loop||p.key===2||p.rcv>0||p.pitch>.05?1:p.pitch<-.09?clamp((1.32-m)/.14,.1,1):Math.max(.55,clamp((vsA*1.45-fwd)/40+.5,0,1));p.thr=(p.thr||0)+clamp(thrT-(p.thr||0),-dt*2.4,dt/PQ.sp*(p.rcv>0?2.5:1));
p.boost=man&&boost&&p.fuel>0&&!dry;let acc=p.thr*thrAt(PQ,rho)*gK;if(p.boost){acc+=PQ.T0*.9*Math.sqrt(rho)*gK;p.fuel=Math.max(0,p.fuel-dt)}else p.fuel=Math.min(3,p.fuel+dt*(p.ground?1:.3));
// out of a stall turn the engine kicks in, so the plane flies on where the nose points
if(p.rcv>0&&fwd<vsA*1.12&&!dry)acc+=vsA*1.7;if(man)planeBurn(p,dt,fwd,rho,PQ);
p.vx+=hx*acc*dt;p.vy+=hy*acc*dt;
// drag: the hull's grows with speed, the wings' grows the slower it flies and the thinner the air is, and only while they carry the plane (less of it close to the ground)
{const s2=Math.hypot(p.vx,p.vy);if(s2>1){const D=PQ.cd/gK*rho*s2*s2+(p.ground?0:PQ.ci/(rho*Math.max(s2,vsA*.8)**2)*(clr<45?.55:1)*(p.loop?.35:hx*hx*clamp(m*m,0,1)**2));const k=Math.max(0,1-D*dt/s2-(brk&&!p.ground?.6*dt:0));p.vx*=k;p.vy*=k}}
if(p.ground){hangarLimit(p,dt);const v=Math.abs(p.vx);let b=6;if(p.belly)b+=150;if(down||back){const lim=PQ.br>PQ.gb;b+=p.float?26:lim?PQ.gb*.97:PQ.br;if(lim&&v>30&&!p.float&&Math.random()<dt*50)P.push({x:p.x-p.dir*(4+Math.random()*16),y:p.y+PW-1,vx:p.vx*.2,vy:-6-Math.random()*14,g:-6,l:.7,m:.8,s0:2,s1:8,c:'#a8a4c8',a:.4})}else if(p.float)b+=v*.06;p.vx-=Math.sign(p.vx)*Math.min(v,b*dt)}
else{const s2=Math.hypot(p.vx,p.vy),k=brk?Math.min(1,dt*.45):p.loop||p.rcv>0?Math.min(1,dt*7):Math.min(1,dt*3.6*clamp((m-.72)/.5,0,1));p.vx+=(hx*s2-p.vx)*k;p.vy+=(hy*s2-p.vy)*k;{const n=Math.hypot(p.vx,p.vy);if(n>1){const q=1+(s2/n-1)*.85;p.vx*=q;p.vy*=q}}
// too slow for this air: the wings let go, the nose drops and it only flies again once it has picked up speed
if(p.loop||brk||p.rcv>0)p.stl=0;else if(m<.965)p.stl=1;else if(m>1.13)p.stl=0;p.stall=!!p.stl||brk;
if(p.stl){if(clr>90){p.pitch+=(-clamp(Math.atan2(p.vy,Math.abs(p.vx)),.5,1.15)-p.pitch)*Math.min(1,dt*3);if(man)SHK=Math.max(SHK,.1)}else p.pitch+=(-.04-p.pitch)*Math.min(1,dt*3)}
const ga=PGE*hy*(p.loop?clamp((m-1.2)/.8,.1,.7):1),lift=brk?.12:p.loop||p.rcv>0?1:clamp(m*m*(p.stl?.8:1),0,1);p.vx+=hx*ga*dt;p.vy+=hy*ga*dt;p.vx-=330*hy*hx*(1-lift)*dt;p.vy+=330*(1-hy*hy)*(1-lift)*dt}
if(p.ground){p.stall=false;p.stl=0;if(m>=TKO*.97&&p.pitch>.1)p.vy=hy*fwd*.6;else p.vy=0}
{const s3=Math.hypot(p.vx,p.vy);if(s3>950){p.vx*=950/s3;p.vy*=950/s3}}
if(!PQ.opt.boat){const w=waterAtP(p.x,p.y+PW+1)||waterAtP(p.x+hx*22,p.y+PW+hy*22);if(w){ditchPlane(w);return}}else if(!waterAtX(p.x)){const w=waterAtP(p.x,p.y+PW+1);if(w){ditchPlane(w);return}}
const nx=p.x+p.vx*dt,nose=nx+Math.sign(p.vx||1)*24;
if(curSec===HWS2&&mtH(nose)>40&&pgAt(nose)<p.y-2){mtCrash();return}if((PQ.opt.boat&&waterAtX(nose)?1e9:pgAt(nose))<p.y+PW-5&&Math.abs(p.vx)>1){const imp=Math.abs(p.vx);if(imp>70)hurtPlane((imp-50)*10/7);sparks(nose,p.y+6);p.vx=-p.vx*.25}else p.x=nx;
p.y+=p.vy*dt;if(p.y<-SKYTOP){p.y=-SKYTOP;if(p.vy<0)p.vy=0}
{const [a,b]=plX();if(p.x<a||p.x>b){const out=p.x>b&&p.x>OW*T;p.x=clamp(p.x,a,b);if(!out)p.vx=0}}apPlane(p);if(p.dead)return;
const wW=PQ.opt.boat?waterAtX(p.x):null,lg=x=>PQ.opt.boat&&waterAtX(x)?1e9:pgAt(x),gy=wW?Math.min(wW.y0+wvOff(p.x)+3,lg(p.x-14),lg(p.x+14)):Math.min(pgAt(p.x-14),pgAt(p.x),pgAt(p.x+14),aeRoof(p));
if(p.y+PW>=gy){if(!p.ground){const upside=Math.cos(ha)*p.dir<0||p.sy<.5;if(wW){if(p.vy>130||sp>340||upside||p.pitch<-.3||p.pitch>.6||p.loop){hurtPlane(60);if(!p.dead){ditchPlane(wW);msg='Bad water landing! Come in slow and level';msgT=2.6}return}splash(p.x,wW.y0+2,.8);RIP.push({x:p.x,y:wW.y0+2,l:1.4,m:1.4,s:3});if(man){msg='Smooth water landing';msgT=1.4}}else{if(p.vy>PQ.hard||upside&&sp>60||p.pitch<-.5&&sp>120){hurtPlane(10*Math.max((p.vy-PQ.hard+10)/6,p.pitch<-.5||upside?(sp-90)/10:0,5));sparks(p.x,gy-2)}if(p.gu>.5){p.belly=1;hurtPlane(p.max*(.12+.2*clamp(sp/350,0,1)));sparks(p.x,gy-2);SHK=Math.max(SHK,.35);msg='Belly landing! Lower the gear with G before you land';msgT=3}puff(p.x,gy-1,7,'#a89c88',50)}p.loop=0;p.roll=0;p.sy=1;p.turn=p.dir;if(p.pitch>Math.PI/2){p.dir=-p.dir;p.pitch=Math.PI-p.pitch}}p.y=gy-PW;if(p.vy>0)p.vy=0;p.ground=true;p.pitch=clamp(p.pitch,-.05,.42)}else p.ground=false;p.float=!!(wW&&p.ground);
if(p.float&&Math.abs(p.vx)>60&&Math.random()<dt*Math.abs(p.vx)/12){const sx2=p.x-p.dir*(8+Math.random()*20);P.push({x:sx2,y:wW.y0+1,vx:-p.vx*.2+(Math.random()-.5)*30,vy:-40-Math.random()*60,g:300,l:.5,m:.5,s0:1,s1:1,c:['#ffffff','#c4ecff'][Math.random()*2|0],a:.9})}
if(!man&&p.float&&pl.ground&&!pl.plane&&Math.abs(pl.y-(p.y-17))<3&&pl.x>p.x-26&&pl.x<p.x+26){pl.x+=p.vx*dt;pl.y=p.y-17}
p.pv+=((man?(p.thr>.05?42:18):0)-p.pv)*Math.min(1,dt*1.5);p.prop+=p.pv*dt;
const tail=loc(-42,0);
if(p.boost)jetSparks(tail.x,tail.y,ha+Math.PI,p.vx,p.vy,Math.random()<dt*110?2:0);
if(man&&Math.random()<dt*7){const e=loc(15,-9);P.push({x:e.x,y:e.y,vx:-p.vx*.1+(Math.random()-.5)*8,vy:-10-Math.random()*8,g:0,l:.9,m:.9,s0:1,s1:4,c:'#d0d0d0',a:.5})}
if(p.hp<p.max*.45&&Math.random()<dt*(p.hp<p.max*.2?22:8)){const e=loc(10,-2);P.push({x:e.x,y:e.y,vx:(Math.random()-.5)*10,vy:-14,g:0,l:1.6,m:1.6,s0:2,s1:7,c:'#3a3430',a:.6});if(p.hp<p.max*.2)P.push({x:e.x,y:e.y,vx:(Math.random()-.5)*20,vy:-30,g:0,l:.35,m:.35,s0:1,s1:1,c:'#ff8a30',a:1,add:1})}
const gm=loc(10,7);p.gx=gm.x;p.gy=gm.y;
if(man&&fire&&p.cd<=0&&!(pl.dying>0)){p.cd=PQ.cd;const a=(p.dir>0?-p.pitch:Math.PI+p.pitch)+(Math.random()-.5)*.04;for(let gi=0;gi<PQ.guns;gi++){const off=PQ.guns>1?(gi?3.5:-3.5)*p.sy:0,ox=p.gx+Math.cos(a)*12-Math.sin(a)*off,oy=p.gy+Math.sin(a)*12+Math.cos(a)*off;const bv=980+Math.max(0,fwd)*.5;BUL.push({x:ox,y:oy,vx:Math.cos(a)*bv,vy:Math.sin(a)*bv,l:.8,dmg:PQ.dmg,c:'#ffe070'});FL.push({x:ox,y:oy,a,l:.06,sp:980,pw:1.3,vx:p.vx,vy:p.vy})}p.kick=1;
SHL.push({x:p.gx,y:p.gy,vx:-p.dir*40+p.vx*.6,vy:-30+p.vy*.6,r:0,vr:14,t:1,l:5,rest:0});if(SHL.length>60)SHL.shift();if(p.x<LAKEX)heat=Math.min(100,heat+.8);for(const c of COPS)if(!c.dead&&canSee(c)){if(!wanted)crime(14,26);if(!c.hostile)c.cd=Math.max(c.cd||0,.35+Math.random()*1.1);c.hostile=true}}
if(man){pl.x=p.x;pl.y=p.y+8;pl.vx=p.vx;pl.vy=p.vy;pl.face=p.dir;pl.ground=false;pl.climb=false;pl.glide=false;pl.duck=false}}
//@ heat hlr0iy
let heat=0,airCD=0;
//@ AIRC 1d0kva1
const AIRC=[];
//@ airTgt 1we521e
function airTgt(){return pl.plane?{x:plane.x,y:plane.y,vx:plane.vx,vy:plane.vy}:{x:pl.x,y:pl.y-18,vx:pl.vx,vy:pl.vy}}
//@ spawnAir 152dw4i
function spawnAir(k){const s=Math.random()<.5?-1:1;if(k==='plane')AIRC.push({k,x:clamp(camX+VWz/2+s*(VWz/2+260),60,MW*T-60),y:Math.max(-SKYUP+40,airTgt().y-60+Math.random()*90),ang:s>0?Math.PI:0,hp:80,max:80,cd:1.5,prop:0,dead:0,spin:0,leave:0,hit:0,vx:0,vy:0});
else AIRC.push({k,x:clamp(camX+VWz/2+s*(VWz/2+200),90,MW*T-90),y:Math.max(-SKYUP+50,airTgt().y-110+Math.random()*40),vx:0,vy:0,f:-s,hp:600,max:600,cd:3,burst:0,bt:0,la:Math.PI/2,ga:Math.PI/2,dead:0,leave:0,hit:0,rot:0})}
//@ updAir 1p3dtjd
function updAir(dt){cityAir(dt);const T0=airTgt(),flying=pl.plane&&!plane.ground&&!plane.dead;let contact=0;
for(const a of AIRC)if(!a.dead&&!a.leave&&Math.hypot(a.x-T0.x,a.y-T0.y)<(a.k==='zep'?460:380))contact++;
if(!cityLow()&&flying&&contact||flying&&curSec===0&&CAW>0)heat=Math.min(100,heat+dt*(1.2+contact*1.8));else heat=Math.max(0,heat-dt*(contact&&pl.x<LAKEX?1.2:4.5));
const swm=CAW>2.6,wantP=(heat>=20)+(heat>=45)+(heat>=70)+(swm?1:0),wantZ=heat>=60?1:0,live=k=>AIRC.filter(a=>a.k===k&&!a.dead&&!a.leave).length;airCD-=dt;
if(airCD<=0&&live('plane')<wantP){spawnAir('plane');airCD=swm?.7:7;if(swm)AIRC[AIRC.length-1].fast=1;if(live('plane')===1){msg='Police aircraft inbound';msgT=2}}
else if(airCD<=0&&live('zep')<wantZ){spawnAir('zep');airCD=swm?1.5:5;msg='Police airship sighted';msgT=2.2}
if(heat<8)for(const a of AIRC)a.leave=1;
for(let i=AIRC.length-1;i>=0;i--){const a=AIRC[i];a.hit=Math.max(0,a.hit-dt);if(a.k==='plane')updPolPlane(a,dt,T0);else updZep(a,dt,T0);if(a.gone)AIRC.splice(i,1)}}
//@ canShootAt 1uavziu
const canShootAt=()=>!inside&&!(pl.dying>0)&&!(pl.plane&&plane.dead);
//@ updPolPlane 1ne9dhk
function updPolPlane(a,dt,T0){a.prop+=dt*40;
if(a.dead){a.vy+=300*dt;a.x+=a.vx*dt;a.y+=a.vy*dt;a.spin+=dt*7;if(Math.random()<dt*30)P.push({x:a.x,y:a.y,vx:(Math.random()-.5)*10,vy:-10,g:0,l:1.4,m:1.4,s0:2,s1:7,c:'#3a3430',a:.6});if(Math.random()<dt*25)P.push({x:a.x,y:a.y,vx:(Math.random()-.5)*30,vy:-20,g:0,l:.3,m:.3,s0:1,s1:1,c:'#ff8a30',a:1,add:1});
if(a.y>=gAt(a.x)-4){boom(a.x,gAt(a.x)-4,1);COIN.push({x:a.x,y:gAt(a.x)-14,vy:-120,n:15,l:60,rest:0});a.gone=1}return}
const dx=T0.x-a.x,dy=T0.y-a.y,dist=Math.hypot(dx,dy);let des;
if(a.leave){des=dx>0?Math.PI+.25:-.25;if(dist>1100)a.gone=1}else{const ld=dist/720;des=Math.atan2(dy+T0.vy*ld,dx+T0.vx*ld);if(dist<85)des=a.ang}
const gy=gAt(a.x),rt=Math.cos(a.ang)>=0;if(a.y>gy-95)des=rt?-.75:Math.PI+.75;if(a.y<(a.fast?GY*T-DKT:45))des=rt?.45:Math.PI-.45;
const ftn=a.fast?2.7:1.6;a.ang+=clamp(angD(des,a.ang),-ftn*dt,ftn*dt);a.spd=Math.min(1,(a.spd||0)+dt*(a.fast?1:.25));const sp=a.leave?200:a.fast?95+a.spd*clamp(Math.hypot(T0.vx,T0.vy)*1.05-40,90,500):95+55*a.spd;a.vx=Math.cos(a.ang)*sp;a.vy=Math.sin(a.ang)*sp;a.x+=a.vx*dt;a.y+=a.vy*dt;a.cd-=dt;
if(Math.random()<dt*9){const c=Math.cos(a.ang),s2=Math.sin(a.ang),up=c>=0?1:-1,lx=-6,ly=-13*up;P.push({x:a.x+lx*c-ly*s2,y:a.y+lx*s2+ly*c,vx:-a.vx*.15+(Math.random()-.5)*8,vy:-12-Math.random()*8,g:0,l:1,m:1,s0:1,s1:5,c:'#d8d8d8',a:.55})}
const aim=Math.atan2(dy,dx);if(!a.leave&&canShootAt()&&dist<(a.fast?430:340)&&Math.abs(angD(aim,a.ang))<.3&&a.cd<=0){a.cd=a.fast?.4:.8;const bx=a.x+Math.cos(a.ang)*22,by=a.y+Math.sin(a.ang)*22,ba=a.ang+wob(.08);const bV=720+(a.fast?sp*.7:0);EB.push({x:bx,y:by,vx:Math.cos(ba)*bV,vy:Math.sin(ba)*bV,l:1,dmg:10,c:'#ff5a5a',c2:'#ffc0c0'});FL.push({x:bx,y:by,a:ba,l:.05})}
if(pl.plane&&!plane.dead&&Math.abs(a.x-plane.x)<26&&Math.abs(a.y-plane.y)<12&&!(a.ram>0)){a.ram=1;hurtPlane(50);a.hp-=50;sparks((a.x+plane.x)/2,(a.y+plane.y)/2);if(a.hp<=0)killAir(a)}a.ram=Math.max(0,(a.ram||0)-dt)}
//@ updZep a1hn2x
function updZep(z,dt,T0){z.prop=(z.prop||0)+dt*30;
if(z.dead){z.vy+=40*dt;z.y+=z.vy*dt;z.x+=z.vx*dt*.5;z.rot+=dt*.12*z.f;for(let i=0;i<3;i++)if(Math.random()<dt*20)P.push({x:z.x+(Math.random()-.5)*120,y:z.y+(Math.random()-.5)*30,vx:(Math.random()-.5)*20,vy:-40-Math.random()*30,g:0,l:.5,m:.5,s0:1,s1:1,c:Math.random()<.5?'#ff8a30':'#ffd070',a:1,add:1});
if(Math.random()<dt*14)P.push({x:z.x+(Math.random()-.5)*100,y:z.y-10,vx:(Math.random()-.5)*10,vy:-18,g:0,l:2,m:2,s0:3,s1:10,c:'#2a2420',a:.55});
if(z.y>=gAt(z.x)-22){boom(z.x,z.y,2.2);boom(z.x-45,z.y+4,1.2);boom(z.x+45,z.y+4,1.2);COIN.push({x:z.x,y:gAt(z.x)-14,vy:-150,n:40,l:60,rest:0});z.gone=1}return}
const tx=z.leave?(T0.x<z.x?z.x+600:z.x-600):T0.x;z.vx+=(clamp((tx-z.x)*.3,-38,38)-z.vx)*Math.min(1,dt*.8);z.x+=z.vx*dt;if(Math.abs(z.vx)>4)z.f=Math.sign(z.vx);
const ty=clamp(T0.y-110,60,Math.min(200,gAt(z.x)-130));z.y+=clamp(ty-z.y,-20,20)*dt;if(z.leave&&Math.abs(z.x-T0.x)>900)z.gone=1;
const sx=z.x+z.f*25,sy=z.y+27;z.la+=angD(Math.atan2(T0.y-sy,T0.x-sx),z.la)*Math.min(1,dt*1.5);
const gxp=z.x+z.f*18,gyp=z.y+27;z.ga+=angD(Math.atan2(T0.y-gyp,T0.x-gxp),z.ga)*Math.min(1,dt*3);const dist=Math.hypot(T0.x-gxp,T0.y-gyp);z.cd-=dt;
if(!z.leave&&canShootAt()&&dist<440&&z.cd<=0&&z.burst<=0){z.burst=3;z.bt=0}
if(z.burst>0){z.bt-=dt;if(z.bt<=0){z.burst--;z.bt=.16;const ba=z.ga+wob(.12),bx=gxp+Math.cos(ba)*9,by=gyp+Math.sin(ba)*9;EB.push({x:bx,y:by,vx:Math.cos(ba)*620,vy:Math.sin(ba)*620,l:1.2,dmg:15,c:'#ff8a3a',c2:'#ffd0a0'});FL.push({x:bx,y:by,a:ba,l:.06});if(z.burst===0)z.cd=2.4}}
if(z.hp<z.max*.5&&Math.random()<dt*8)P.push({x:z.x+(Math.random()-.5)*80,y:z.y-8,vx:(Math.random()-.5)*10,vy:-14,g:0,l:2,m:2,s0:2,s1:8,c:'#3a3430',a:.5})}
//@ AAG 3iaaqb
const AAG=[{x:196*T+8,side:'city'},{x:1048*T+8,side:'castle'}];
//@ FLAK 5myj28
const FLAK=[];
//@ aaTarget 1za3hh
function aaTarget(q){const R2=950;let best=null,bd=R2;const flying=pl.plane&&!plane.dead&&!plane.ground&&!plane.sink;
if(flying&&(q.side==='city'?(heat>0||wanted):castleW>0)){const d=Math.hypot(plane.x-q.x,plane.y-q.y);if(d<bd){bd=d;best={x:plane.x,y:plane.y,vx:plane.vx,vy:plane.vy,pl:1}}}
if(q.side==='castle')for(const a of AIRC){if(a.dead)continue;const d=Math.hypot(a.x-q.x,a.y-q.y);if(d<bd){bd=d;best={x:a.x,y:a.y,vx:a.vx||0,vy:a.vy||0,a}}}return best}
//@ updAA jotl0z
function updAA(dt){const SP=820;for(const q of AAG){q.cd-=dt;q.kick=Math.max(0,q.kick-dt*3);q.flash=Math.max(0,q.flash-dt);const tg=aaTarget(q);let ta=-Math.PI/2;
if(tg){let px=tg.x,py=tg.y;for(let k=0;k<3;k++){const tt=Math.hypot(px-q.x,py-(q.y-14))/SP;px=tg.x+tg.vx*tt;py=tg.y+tg.vy*tt}ta=Math.atan2(py-(q.y-14),px-q.x);if(ta>-.15)ta=-.15;if(ta<-Math.PI+.15)ta=-Math.PI+.15;
const da=((ta-q.ang+Math.PI*3)%(Math.PI*2))-Math.PI;q.ang+=clamp(da,-1.6*dt,1.6*dt);
if(q.cd<=0&&Math.abs(da)<.06){q.cd=4;q.kick=1;q.flash=.12;const a=q.ang,mx=q.x+Math.cos(a)*22,my=q.y-14+Math.sin(a)*22,fuse=Math.hypot(px-q.x,py-(q.y-14))/SP;
FLAK.push({x:mx,y:my,vx:Math.cos(a)*SP,vy:Math.sin(a)*SP,l:fuse+.05,side:q.side});FL.push({x:mx,y:my,a,l:.12,pw:3,sp:900});LGT.push({x:mx,y:my,r:120,c:'#ff8c3a',l:.25,m:.25});
for(let i=0;i<14;i++)P.push({x:mx,y:my,vx:Math.cos(a)*(40+Math.random()*90)+(Math.random()-.5)*50,vy:Math.sin(a)*(40+Math.random()*90)+(Math.random()-.5)*50,g:-10,l:1+Math.random(),m:2,s0:2,s1:7,c:'#8a8278',a:.55})}}
else{const da=((ta-q.ang+Math.PI*3)%(Math.PI*2))-Math.PI;q.ang+=clamp(da,-.5*dt,.5*dt)}}
for(let i=FLAK.length-1;i>=0;i--){const f=FLAK[i];f.x+=f.vx*dt;f.y+=f.vy*dt;f.vy+=40*dt;f.l-=dt;let near=false;
if(f.side==='city'||castleW>0){if(pl.plane&&!plane.dead&&Math.hypot(plane.x-f.x,plane.y-f.y)<20)near=true}if(f.side==='castle')for(const a of AIRC)if(!a.dead&&Math.hypot(a.x-f.x,a.y-f.y)<(a.k==='zep'?40:20))near=true;
if(f.l<=0||near||tAt(f.x,f.y)===1){flakBurst(f);FLAK.splice(i,1)}}}
//@ flakBurst 1b2iqny
function flakBurst(f){const x=f.x,y=f.y;boom(x,y,.7);LGT.push({x,y,r:150,c:'#ffb060',l:.3,m:.3});
for(let i=0;i<22;i++){const a=Math.random()*6.283,v=20+Math.random()*60;P.push({x:x+Math.cos(a)*6,y:y+Math.sin(a)*6,vx:Math.cos(a)*v,vy:Math.sin(a)*v-8,g:-6,l:1.8+Math.random()*1.4,m:3.2,s0:3,s1:11,c:i%3?'#2a2624':'#4a4440',a:.7})}
for(let i=0;i<18;i++){const a=Math.random()*6.283,v=180+Math.random()*260;P.push({x,y,vx:Math.cos(a)*v,vy:Math.sin(a)*v,g:300,l:.2+Math.random()*.3,m:.5,s0:1,s1:1,c:i%2?'#ffd070':'#ffffff',a:1,add:1})}
const fall=d=>clamp(1-(d-18)/42,0,1);
if((f.side==='city'||castleW>0)&&pl.plane&&!plane.dead){const k=fall(Math.hypot(plane.x-x,plane.y-y));if(k>0)hurtPlane(Math.round(140*k))}
if(f.side==='castle')for(const a of AIRC){if(a.dead)continue;const k=fall(Math.hypot(a.x-x,a.y-y)-(a.k==='zep'?30:0));if(k>0){a.hp-=120*k;a.hit=.12;if(a.hp<=0){killAir(a);msg=a.k==='plane'?'Castle flak downed a police plane':'Castle flak brought down the airship';msgT=2}}}}
//@ drawAA iinnpp
function drawAA(){for(const q of AAG){if(!vis2(q.x,q.y,80))continue;const x=Math.round(q.x-camX),y=Math.round(q.y-camY),cg=q.side==='castle',bd=cg?'#2e403c':'#303243',bl=cg?'#445c56':'#484a63';
// sandbag ring and turntable
for(let i=0;i<5;i++){R(g,x-21+i*8,y-6,8,6,'#4e5372');R(g,x-21+i*8,y-6,8,1,'#51577d');R(g,x-21+i*8,y-1,8,1,'#31344a')}for(let i=0;i<4;i++){R(g,x-17+i*9,y-11,8,5,'#4d5270');R(g,x-17+i*9,y-11,8,1,'#575f8e')}
R(g,x-9,y-15,18,5,bd);R(g,x-9,y-15,18,1,bl);R(g,x-3,y-19,6,5,'#7a5cff');R(g,x-2,y-19,4,1,'#5ae1f6');
// twin heavy barrels with a brass breech, recoil on fire
const a=q.ang,ca=Math.cos(a),sa=Math.sin(a),kk=q.kick*5;for(const off of [-2,2]){const ox=-sa*off,oy=ca*off;for(let s2=0;s2<26;s2++){const d=s2-kk,px=Math.round(x+ca*d+ox),py=Math.round(y-15+sa*d+oy);R(g,px,py,2,2,s2>23?'#15151d':s2<6?'#7a5cff':bd)}}
R(g,Math.round(x+ca*6-1),Math.round(y-15+sa*6-1),3,3,'#323760');R(g,x-12,y-13,4,4,'#21222e');R(g,x+8,y-13,4,4,'#21222e');
if(q.flash>0){const mx=x+ca*28,my=y-15+sa*28;glow(mx,my,22,'#a2ebfd',.9*q.flash/.12);R(g,Math.round(mx)-2,Math.round(my)-2,4,4,'#ffffff')}}
drawMsl();for(const f of FLAK){const x=f.x-camX,y=f.y-camY;glow(x,y,3,'#ffd890',.5);for(let s2=0;s2<10;s2++){g.globalAlpha=1-s2/10;R(g,Math.round(x-f.vx*s2*.003),Math.round(y-f.vy*s2*.003),2,2,s2<2?'#ffffff':'#ffb050')}g.globalAlpha=1}}
//@ killAir 31rfzc
function killAir(a){a.dead=1;heat=Math.min(100,heat+6);if(a.k==='plane'){boom(a.x,a.y,1.2);planeDebris(a.x,a.y,Math.cos(a.ang)*150,Math.sin(a.ang)*150,POLP,0);DEB.push({x:a.x,y:a.y-6,vx:(Math.random()-.5)*80,vy:-140,r:0,vr:9,img:PIX(6,5,'#26345c','#ff3050'),ox:3,oy:2,l:12,rest:0});const gy=gAt(a.x);COIN.push({x:a.x,y:Math.min(a.y,gy-14),vy:-60,n:15,l:60,rest:0});a.gone=1;msg='Police plane down';msgT=1.6}else{a.vy=0;boom(a.x,a.y+10,1);msg='The airship is going down!';msgT=2.4}}
//@ hitAir sb5w3b
function hitAir(b){for(const a of AIRC){if(a.dead)continue;const dx=b.x-a.x,dy=b.y-a.y;let hit=false;if(a.k==='plane')hit=Math.abs(dx)<20&&Math.abs(dy)<9;else hit=(dx/104)**2+(dy/17)**2<1||(Math.abs(dx)<36&&dy>10&&dy<28)||(Math.abs(dx)<50&&dy<0&&dy>-31);
if(hit){a.hp-=b.dmg||10;a.hit=.1;sparks(b.x,b.y,b);heat=Math.min(100,heat+1.5);TX.push({x:b.x,y:b.y-8,s:'-'+Math.round(b.dmg||10),l:.6,c:'#9ad0ff'});if(a.hp<=0)killAir(a);return true}}return false}
//@ PBUF o7ndlh
const PBUF=document.createElement('canvas');
//@ pbc 1c121nq
const pbc=PBUF.getContext('2d');
//@ HOVMAX 605y74
const HOVMAX=80,HOVMIN=14,HOVLOOK=74;
//@ hovClimb kvviz5
const hovClimb=v=>clamp(158-Math.abs(v)*.3,34,145);
//@ hovSurf 9lquiy
function hovSurf(x){const w=waterAtX(x);return w?Math.min(w.y0+wvOff(x)+2,gAt(x)):pgAt(x)}
//@ hovUnder 1x4b9wi
function hovUnder(x){return Math.min(hovSurf(x-22),hovSurf(x),hovSurf(x+22))}
//@ hovHit 1etr9yb
function hovHit(x,y,hard,back){const p=plane,d=Math.pow(Math.max(0,hard-60),2)/520,n=Math.round(clamp(hard/4.5,5,80));
for(let i=0;i<n;i++){const a=(back?Math.PI*(back>0?1.25:-.25):-Math.PI/2)+(Math.random()-.5)*(back?1.7:2.8),v=(60+Math.random()*150)*(.5+hard/260);P.push({x:x+(Math.random()-.5)*8,y:y+(Math.random()-.5)*4,vx:Math.cos(a)*v+p.vx*.25,vy:Math.sin(a)*v,g:420,l:.35+Math.random()*.75,m:.9,s0:1,s1:Math.random()<.2?2:1,c:'#ff8a30',a:1,add:1,sk:1})}
LGT.push({x,y,r:16+hard*.09,c:'#ffb060',l:.16,m:.16});if(hard>140)puff(x,y,Math.round(hard/45),'#8a86a8',60);
if(d>=1){hurtPlane(d);p.hit=Math.min(p.hit,.045)}return !!p.dead}
//@ hovStep jwatx5
function hovStep(p,dt,ix,up,down,boost,fire){const dry=planeDry(),man=pl.plane,PQ=pLive();p.grace=Math.max(0,(p.grace||0)-dt);p.stun=Math.max(0,(p.stun||0)-dt);p.loop=0;p.roll=0;p.sy=1;p.stall=false;
if(p.hh==null)p.hh=44;
// it faces the way you fly
if(man&&ix)p.dir=ix>0?1:-1;
p.turn+=(p.dir-p.turn)*Math.min(1,dt*10);
if(man&&up)p.hh=Math.min(HOVMAX,p.hh+70*dt);if(man&&down)p.hh=Math.max(HOVMIN,p.hh-70*dt);
const th=man&&!p.stun&&!dry?ix:0;if(man)burnPlane(p,dt,(.18+Math.abs(th)*.7)*(p.boost?5:1));p.boost=!!(man&&boost&&th&&p.fuel>0);if(p.boost)p.fuel=Math.max(0,p.fuel-dt);else p.fuel=Math.min(3,p.fuel+dt*.5);
p.thx=(p.thx||0)+(th-(p.thx||0))*Math.min(1,dt*8);
p.vx+=th*(PQ.thr+(p.boost?230:0))*dt;p.vx*=Math.exp(-(th&&th*p.vx>0?.8:man?1.3:2.4)*dt);if(Math.abs(p.vx)>PQ.max)p.vx=PQ.max*Math.sign(p.vx);hangarLimit(p,dt);
// sideways move: a wall of ground in front stops it, hard if it was fast
const s=Math.sign(p.vx||p.dir),nx=p.x+p.vx*dt,nose=nx+s*25,imp=Math.abs(p.vx);
p.hc=Math.max(0,(p.hc||0)-dt);const rise=p.y+PW-hovSurf(nose);
if(rise>6&&imp>1){// a low step is a glancing blow that knocks it up and over, a tall one stops it
const low=rise<30,hard=imp*clamp(rise/36,.45,1);if(!p.hc){if(imp>70){p.hc=.3;if(hovHit(nose,p.y+PW-2,hard,s))return}p.vy=Math.min(p.vy,-clamp(60+hard*.5,60,190));if(low)p.vx*=1-clamp(hard/900,.03,.3);else{p.vx=imp>70?-p.vx*.28:0;if(imp>150)p.stun=.3}}
if(low)p.y-=Math.min(rise-5,150*dt)}else p.x=nx;
{const [a,b]=plX();if(p.x<a||p.x>b){const out=p.x>b&&p.x>OW*T;p.x=clamp(p.x,a,b);if(!out)p.vx=0}}apPlane(p);if(p.dead)return;
// the cushion
const base=hovUnder(p.x),ah=Math.min(hovSurf(p.x+s*48),hovSurf(p.x+s*HOVLOOK)),bot=p.y+PW,h=base-bot,wet=waterAtX(p.x),want=man&&!dry?p.hh:0;
let ty=base-want;if(man&&(imp>12||th)&&ah<base)ty=Math.min(ty,ah-Math.min(want,24));ty=Math.max(ty,base-HOVMAX);
ty+=man?Math.sin(t*2.3)*1.6:0;
if(h>HOVMAX+14)p.vy=Math.min(340,p.vy+420*dt);else{const k=clamp((ty-bot)*4.2,-hovClimb(imp),man?170:90);p.vy+=(k-p.vy)*Math.min(1,dt*(p.vy>170?5:9))}
p.y+=p.vy*dt;
{const top=base-HOVMAX-PW;if(h<=HOVMAX+14&&p.y<top){p.y+=(top-p.y)*Math.min(1,dt*10)}}
const g2=hovUnder(p.x);if(p.y+PW>=g2){const hard=p.vy,sc=Math.abs(p.vx);if(!wet&&hard>70&&hovHit(p.x+s*12,g2-2,hard,0))return;if(wet&&hard>230){hurtPlane((hard-200)*.4);if(p.dead)return}
if(wet&&(hard>60||man&&sc>60)){splash(p.x,wet.y0+2,clamp(hard/200+sc/500,.3,1.4))}else if(!wet&&man&&sc>60&&Math.random()<dt*30){for(let i=0;i<3;i++)P.push({x:p.x-s*(4+Math.random()*20),y:g2-1,vx:-s*(40+Math.random()*sc*.6),vy:-20-Math.random()*80,g:360,l:.2+Math.random()*.3,m:.5,s0:1,s1:1,c:Math.random()<.5?'#ffe9a0':'#ff8a30',a:1,add:1});p.vx*=.985}
p.y=g2-PW;if(p.vy>0)p.vy=!wet&&hard>70&&man?-hard*.35:0;p.ground=!man}else p.ground=!man&&g2-(p.y+PW)<2;
p.float=!man&&!!wet&&p.ground;p.alt=Math.max(0,g2-(p.y+PW));
if(p.float&&pl.ground&&Math.abs(pl.y-(p.y-17))<4&&pl.x>p.x-26&&pl.x<p.x+26){pl.x+=p.vx*dt;pl.y=p.y-17}
// too fast for the rise ahead: flash a warning
p.warn=0;if(man&&imp>150){const cl=hovClimb(p.vx);let b=p.y+PW;for(let d=16;d<imp*1.5;d+=16){const x=p.x+s*d,u=Math.min(hovSurf(x),hovSurf(x+s*HOVLOOK)-0),tg=Math.max(Math.min(hovSurf(x)-p.hh,u-Math.min(p.hh,24)),hovSurf(x)-HOVMAX);b+=clamp(tg-b,-cl*16/imp,2.5);if(hovSurf(x+s*25)<b-5){p.warn=1;break}}}
// lean into the thrust, nose up when climbing
{const pt=man?clamp(-(p.thx*p.dir)*.045-p.vy*p.dir*s*.0011,-.24,.24):0;p.pitch+=(pt-p.pitch)*Math.min(1,dt*7)}
p.pv+=((man?30:0)-p.pv)*Math.min(1,dt*2);p.prop+=p.pv*dt;p.lift=(p.lift||0)+((man?1:0)-(p.lift||0))*Math.min(1,dt*4);
// spray, dust and smoke
const sf=hovSurf(p.x);if(man&&p.alt<HOVMAX+10&&Math.random()<dt*(16+imp*.09)*(1.25-p.alt/90)){const x=p.x+(Math.random()-.5)*44,d=x>p.x?1:-1;if(wet)P.push({x,y:sf-1,vx:d*(40+Math.random()*70)-p.vx*.15,vy:-20-Math.random()*70,g:260,l:.5,m:.5,s0:1,s1:Math.random()<.3?2:1,c:['#ffffff','#9ae8ff','#c8b0ff'][Math.random()*3|0],a:.85});else P.push({x,y:sf-2,vx:d*(30+Math.random()*50),vy:-4-Math.random()*12,g:-4,l:.7,m:.7,s0:1,s1:4,c:'#6a6890',a:.28})}
if(man&&wet&&p.alt<HOVMAX&&(p.rip=(p.rip||0)-dt)<0){p.rip=.28;RIP.push({x:p.x-p.vx*.05,y:wet.y0+2,l:.9,m:.9,s:1.6})}
if(p.boost){const tl=loc(-36,0);if(p.thx*p.dir>0)jetSparks(tl.x,tl.y,p.dir>0?Math.PI:0,p.vx,p.vy,Math.random()<dt*110?2:0)}
if(p.hp<p.max*.45&&Math.random()<dt*(p.hp<p.max*.2?22:8)){const e=loc(-8,-6);P.push({x:e.x,y:e.y,vx:(Math.random()-.5)*10,vy:-14,g:0,l:1.6,m:1.6,s0:2,s1:7,c:'#2c2c3a',a:.6})}
// the belly gun is fixed: it shoots where the nose points
const gm=loc(15,7);p.gx=gm.x;p.gy=gm.y;p.ga=p.dir>0?-p.pitch:Math.PI+p.pitch;
if(man&&fire&&p.cd<=0&&!(pl.dying>0)){p.cd=PQ.cd;const a=p.ga+(Math.random()-.5)*.04,ox=p.gx+Math.cos(a)*12,oy=p.gy+Math.sin(a)*12;const bv=980+Math.max(0,fwd)*.5;BUL.push({x:ox,y:oy,vx:Math.cos(a)*bv,vy:Math.sin(a)*bv,l:.8,dmg:PQ.dmg,c:'#ffe070'});FL.push({x:ox,y:oy,a,l:.06,sp:980,pw:1.3,vx:p.vx,vy:p.vy});p.kick=1;
SHL.push({x:p.gx,y:p.gy,vx:-p.dir*40+p.vx*.6,vy:-30+p.vy*.6,r:0,vr:14,t:1,l:5,rest:0});if(SHL.length>60)SHL.shift();if(p.x<LAKEX)heat=Math.min(100,heat+.8);for(const c of COPS)if(!c.dead&&canSee(c)){if(!wanted)crime(14,26);if(!c.hostile)c.cd=Math.max(c.cd||0,.35+Math.random()*1.1);c.hostile=true}}
if(man){pl.x=p.x;pl.y=p.y+8;pl.vx=p.vx;pl.vy=p.vy;pl.face=p.dir;pl.ground=false;pl.climb=false;pl.glide=false;pl.duck=false}}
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
//@ itp o9d171
const itp=(pts,x)=>{for(let i=0;i+1<pts.length;i++)if(x<=pts[i+1][0]){const [a,ya]=pts[i],[b,yb]=pts[i+1];return ya+(yb-ya)*(x-a)/((b-a)||1)}return pts[pts.length-1][1]};
//@ paintPlane 1f3r480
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
//@ ASD 1qu0os6
const ASD={big:[250,74],mid:[112,42]};
//@ drawAirship 2kwyfv
function drawAirship(k,x,y,f,hit){const A=ASH[k],[ox,oy]=ASD[k];if(f>0){g.save();g.translate(Math.round(x),0);g.scale(-1,1);g.drawImage(A.c,-ox,Math.round(y)-oy);g.restore()}else g.drawImage(A.c,Math.round(x)-ox,Math.round(y)-oy);
if(hit>0){g.globalAlpha=.4;g.globalCompositeOperation='lighter';drawAirship(k,x,y,f,0);g.globalCompositeOperation='source-over';g.globalAlpha=1}}
//@ RSHX 28dcz3
const RSHX=232*T+8-250,RSHY=-72,RTOP=ASH.big.top;
//@ shipDeck 1p058m1
function shipDeck(x){const i=Math.round(x-RSHX)-RTOP[0];return i>=0&&i<RTOP.length-1?RSHY+RTOP[i+1]:null}
//@ blitPlane 9x8ump
function blitPlane(x,y,r,sx,sy){g.save();g.translate(Math.round(x-camX),Math.round(y-camY));g.rotate(r);g.scale(sx||1e-3,sy||1e-3);g.drawImage(PBUF,-48,-28);g.restore()}
//@ planeBuf 1oypgql
function planeBuf(){const p=plane;{const q=PTYPES[p.type]||PTYPES.moi;paintPlane(pbc,q.pal==='PLP'?PLP:q.pal,{...q.opt,prop:p.prop,pv:p.pv,flap:p.ground||p.sink?0:Math.sin(t*3)*1.1,gr:1-(p.gu||0),pilot:pl.plane?headPart(MYL):null,hit:p.hit})}}
//@ litPlane 1yh103z
function litPlane(f){g.imageSmoothingEnabled=false;g.globalAlpha=.34-.26*DAYK;f();g.globalAlpha=1;g.imageSmoothingEnabled=true}
//@ drawPlaneW 1v82aiu
function drawPlaneW(){const p=plane;if(p.dead||!vis2(p.x,p.y,90))return;const gy=PT().opt.hov?hovSurf(p.x):gAt(p.x),h=gy-(p.y+PW);if(h<220&&!p.sink){g.globalAlpha=.3*(1-h/220);R(g,Math.round(p.x-camX-22),Math.round(gy-camY-2),44,2,'#000');g.globalAlpha=1}
planeBuf();
blitPlane(p.x,p.y+(p.belly?5:0),p.dir>0?-p.pitch:p.pitch,p.turn,p.sy);
const a=PT().opt.hov?p.ga:p.dir>0?-p.pitch:Math.PI+p.pitch,bx=Math.round(p.gx-camX),by=Math.round(p.gy-camY),kk=p.kick*2;disc(g,bx,by,2,'#2d2e42');R(g,bx-1,by-1,1,1,'#9293b4');
for(let s=1;s<=11;s++){const px=Math.round(bx+Math.cos(a)*(s-kk)),py=Math.round(by+Math.sin(a)*(s-kk));R(g,px,py,2,2,s>9?'#8f5cff':s<4?'#5a5b7e':'#1d1e2c')}}
//@ drawAirc 1vdr5vv
function drawAirc(a){if(a.k==='plane'){paintPlane(pbc,POLP,{prop:a.prop,pv:40,fly:1,police:1,pilot:headPart(LKCOP),hit:a.hit});const up=Math.cos(a.ang)>=0;blitPlane(a.x,a.y,a.ang+(a.dead?a.spin:0),1,up?1:-1);return}
const z=a,f=z.f,x=Math.round(z.x-camX),y=Math.round(z.y-camY);g.save();if(z.rot){g.translate(x,y);g.rotate(z.rot);g.translate(-x,-y)}
drawAirship('mid',x,y,f,z.hit);const bl=(t*4|0)%2;for(let i=0;i<9;i++)R(g,x-36+i*8,y-15,5,1,(i+bl)%2?'#ff3050':'#3a8cff');ptxt(g,'GENDARMERIE',x-22-f*6,y+4,'#e6ecff');
{const gx=x+f*18,gy2=y+27;for(let s=0;s<8;s++)R(g,Math.round(gx+Math.cos(z.ga)*s),Math.round(gy2+Math.sin(z.ga)*s),2,2,'#2d2e42');disc(g,gx,gy2,2,'#74759a')}
g.restore();if(!z.dead&&z.hp<z.max){R(g,x-30,y-46,60,3,'#2a0a1e');R(g,x-30,y-46,Math.round(60*z.hp/z.max),3,'#ff3f8a')}}
//@ planeHUD 1kw527i
function planeHUD(VW,VH){const p=plane,hv=PT().opt.hov,X=VW-100,Y=VH-146;panel(X,Y,96,hv?24:35);txt('PLANE',X+4,Y+3,'#ffd98a');R(g,X+46,Y+5,46,4,'#3a1010');R(g,X+46,Y+5,Math.round(46*Math.max(0,p.hp)/p.max),4,p.hp>p.max*.35?'#d0a040':'#ff5030');txt('BOOST',X+4,Y+13,'#8ff0ff');R(g,X+46,Y+15,46,4,'#141014');R(g,X+46,Y+15,Math.round(46*p.fuel/3),4,p.boost?'#ff60d0':'#8f5cff');if(!hv){const mv=p.gear?p.gu>0:p.gu<1,lowG=!p.ground&&p.gu>.5&&planeFloor(p,p.x)-p.y<150&&p.vy>-10&&!(PT().opt.boat&&waterAtX(p.x));txt('GEAR',X+4,Y+24,lowG&&(t*5|0)%2?'#ff4a4a':'#8ff0ff');txt(mv?'...':p.gear?'DOWN':'UP',X+92,Y+24,mv?'#ffcc30':p.gear?'#2affc0':'#ff9a5a','right');if(lowG&&(t*3|0)%2)txt('GEAR IS UP: PRESS G TO LAND',VW/2,94,'#ff5040','center');else if(!GTIP&&!p.ground&&p.gear&&planeFloor(p,p.x)-p.y>90)txt('PRESS G TO RAISE THE LANDING GEAR',VW/2,94,'#8ff0ff','center')}if(p.ap===1)txt('HANGAR LIMIT 50',VW/2,58,Math.hypot(p.vx,p.vy)>47?'#ff9a5a':'#ffcc30','center');const spd=Math.hypot(p.vx,p.vy)|0,vr=hv?0:pLive().vs*TKO;dialBox(VW,VH,pdAt);
if(hv){R(g,X-14,Y,5,24,'#141028');const k=Math.min(1,p.alt/HOVMAX);R(g,X-14,Y+24-Math.round(24*k),5,Math.round(24*k),'#38e8ff');R(g,X-16,Math.round(Y+24-24*p.hh/HOVMAX),9,1,'#ffe14a');if(p.warn&&(t*6|0)%2)txt('TOO FAST! HILL AHEAD',VW/2,70,'#ff5040','center')}
if(p.stall&&(t*4|0)%2){txt(p.stl?'STALL':'STALL TURN',VW/2,70,p.stl?'#ff5040':'#ffd98a','center');if(p.stl&&p.rho<.8)txt('The air is too thin to carry you',VW/2,82,'#ff9a60','center')}else if(planeDry()){if((t*2|0)%2)txt(hv?'OUT OF FUEL':p.ground?'OUT OF FUEL':'OUT OF FUEL: GLIDE DOWN AND LAND',VW/2,70,'#ff5040','center')}else if(!hv&&p.ground&&spd>20)txt(spd<vr?'TAKEOFF AT '+Math.round(vr):'W  PULL UP',VW/2,70,spd<vr?'#ffd98a':'#2affc0','center')}
//@ drawAirHUD 7bb4m4
function drawAirHUD(VW,VH){if(pl.plane)planeHUD(VW,VH);airWarn(VW);
if(heat>.5){const w=80,cxh=showMap&&!inside?VW-87:VW/2,x0=cxh-w/2,y0=PH>0?36:showMap&&!inside?36:6;txt('AIR PATROL',cxh,y0,heat>=60?((t*3|0)%2?'#ff5040':'#5aa8ff'):'#8ac0ff','center');R(g,x0,y0+10,w,4,'#141014');R(g,x0+1,y0+11,Math.round((w-2)*heat/100),2,heat>=70?'#ff5040':heat>=45?'#ffb040':'#5aa8ff');for(const th of [20,45,70])R(g,x0+1+Math.round((w-2)*th/100),y0+9,1,6,'#f3e6c6')}}
//@ CONT cgy4wm
const CONT=[];
//@ CLIN 1q33g86
let CLIN=0;
//@ skyTrail ku88oc
function skyTrail(dt){for(const c of CONT)c.l-=dt;while(CONT.length&&CONT[0].l<=0)CONT.shift();const p=plane;if(!pl.plane||p.dead||p.sink||p.ground||PT().opt.hov){CLIN=0;return}const H=altOf(p.y);let hit=inDeck(H)?1:0;if(H>450)eachCloud(p.x-40,p.y-30,p.x+40,p.y+30,(i,x,y)=>{const S=cloudImg(i).S;for(const o of [-18,0,18])if(inPuff(S,p.x+o-x,p.y-y))hit=1});
const sp=Math.hypot(p.vx,p.vy);if(hit){if(CLIN<.2)for(let i=0;i<16;i++)wisp(p,1.6);CLIN=1.1}else CLIN=Math.max(0,CLIN-dt);
if(CLIN>0){const C=cloudCol();for(let n=dt*(60+sp*.36)*(hit?1:CLIN*.8);n>0;n--)if(Math.random()<n)wisp(p,1,C)}
const cold=clamp((H-2600)/900,0,1);if(cold>0&&p.thr>.3){const e=loc(-36,0),q=CONT[CONT.length-1];if(!q||Math.hypot(q.x-e.x,q.y-e.y)>9)CONT.push({x:e.x,y:e.y,l:9,k:cold,b:CONT.length&&q&&Math.hypot(q.x-e.x,q.y-e.y)>70?1:0});if(CONT.length>420)CONT.shift()}}
//@ wisp 1j6x6r3
function wisp(p,f,C){C=C||cloudCol();const e=loc(-20-Math.random()*22,(Math.random()-.5)*22),a=Math.random()*6.28,v=6+Math.random()*22*f;P.push({x:e.x,y:e.y,vx:p.vx*.16+Math.cos(a)*v,vy:p.vy*.16+Math.sin(a)*v,g:0,l:.9+Math.random()*1.3,m:2.2,s0:1+Math.random()*3,s1:4+Math.random()*5,c:C[Math.random()*4|0],a:.6})}
//@ drawTrails 1ors6x5
function drawTrails(){if(!CONT.length)return;for(let i=1;i<CONT.length;i++){const c=CONT[i],o=CONT[i-1];if(c.b||!vis2(c.x,c.y,30))continue;const u=1-c.l/9,w=1.5+u*9,al=.55*c.k*Math.min(1,c.l/5);const n=Math.max(1,Math.ceil(Math.hypot(c.x-o.x,c.y-o.y)/4));g.globalAlpha=al;for(let j=0;j<n;j++){const x=o.x+(c.x-o.x)*j/n,y=o.y+(c.y-o.y)*j/n+Math.sin((x+i)*.05)*u*3;R(g,Math.round(x-camX-2),Math.round(y-w/2-camY),5,Math.round(w),'#eef2ff')}}g.globalAlpha=1}
//@ PLL exndoz
const PLL=['moi','hov','hyd','bou','hir','lib','bat'],upaPrice=(k,u)=>{const n=PUP[k][u];return n>2||u==='f'&&n<PFO[k]?0:Math.round(UPA[u].pr[n]*(.7+PTYPES[k].price/130000)/100)*100};
//@ buyPlane obtpgs
function buyPlane(k){const S=shopOpen,q=PTYPES[k];if(OWNED.has(k)){S.say='That one is already yours. Check in for it at the desk.';return}if(!pay(q.price))return;OWNED.add(k);savePlanes();saveCars();S.say='Yours! Check in for the '+q.n+' at a desk.'}
//@ fitPlane 18t4izq
function fitPlane(k,u){const S=shopOpen,n=PUP[k][u];if(PTYPES[k].opt.hov&&!'tgf'.includes(u)){S.say='The hoverjet has no use for that.';return}if(n>2){S.say='There is nothing better than that.';return}if(!pay(upaPrice(k,u)))return;PUP[k][u]++;if(u==='f')PFO[k]=Math.max(PFO[k],PUP[k].f);savePlanes();saveCars();S.say=UPA[u].tn[n+1]+' fitted to the '+PTYPES[k].n+'.'}
//@ airOwn n030ly
const airOwn=()=>PLL.filter(k=>OWNED.has(k));
//@ airGo 1lm400j
function airGo(){const S=shopOpen;if(S.own)fitPlane(S.pk,UPAK[S.sel]);else buyPlane(PLL[S.sel])}
//@ drawAirShop 17im2ws
function drawAirShop(X,Y,D,rx,row,mv){const S=shopOpen;[['Planes',0],['Parts',1]].forEach(([n,k],i)=>gpBtn(X+8+i*87,Y+19,85,14,()=>{S.own=k;S.sel=0;S.say=''},{t:n,on:S.own===k,c:S.own===k?'#ffffff':'#8f96c8'}));let k,u2=null;
if(!S.own){PLL.forEach((id,i)=>{const q=PTYPES[id],y=Y+36+i*19,own=OWNED.has(id);row(i,y,19,()=>{S.sel=i});txt(q.n,X+13,y+2,'#e6ecff');ptxt(g,q.d.toUpperCase(),X+13,y+12,'#8f96c8');const s=own?'YOURS':num(q.price);ptxt(g,s,X+176-pfw(s),y+12,own?'#7abeaf':gold>=q.price?'#ffd040':'#8a6a50')});k=PLL[S.sel];if(OWNED.has(k))S.pk=k}
else{k=S.pk;const L=airOwn();ptxt(g,PTYPES[k].n.toUpperCase(),X+14,Y+38,'#8ff0ff');if(L.length>1){const s='Q  NEXT PLANE';ptxt(g,s,X+176-pfw(s),Y+38,'#ffcc30');GPB.push({x:X+100,y:Y+34,w:80,h:11,f:()=>airNext()})}
UPAK.forEach((u,i)=>{const U=UPA[u],n=PUP[k][u],y=Y+47+i*21,no=PTYPES[k].opt.hov&&!'tgf'.includes(u);row(i,y,21,()=>{if(S.sel===i&&!mv)fitPlane(k,u);S.sel=i});txt(U.n,X+14,y+2,no?'#52577d':'#e6ecff');if(!no)for(let q=0;q<3;q++){R(g,X+98+q*13,y+2,11,7,q<n?'#2affc0':u==='f'&&q<PFO[k]?'#1c6a5a':'#26284c');if(q===n)R(g,X+98+q*13,y+8,11,1,'#ffcc30')}
const p=upaPrice(k,u),s=no?'-':n>2?u==='f'?'BIGGEST':'BEST':p?num(p):'YOURS';ptxt(g,s,X+176-pfw(s),y+3,n>2?'#2affc0':gold>=p?'#ffd040':'#8a6a50');ptxt(g,no?'NOT FOR THE HOVERJET':n>2?U.tn[3].toUpperCase()+' FITTED':U.tn[n+1].toUpperCase()+'  '+U.pc[n]+' '+U.u,X+14,y+13,'#8f96c8')});const u=UPAK[S.sel];if(u&&PUP[k][u]<3)u2={...PUP[k],[u]:PUP[k][u]+1}}
const q=PTYPES[k];txt(S.own&&u2?UPA[UPAK[S.sel]].tn[PUP[k][UPAK[S.sel]]+1]:q.n,rx+83,Y+22,'#ffffff','center');R(g,rx,Y+34,168,52,'#101a3c');for(let i=0;i<52;i++)R(g,rx,Y+34+i,168,1,shade('#101a3c',Math.round(i*.7)));for(let i=0;i<5;i++){const x=rx+((i*47+400-t*(6+i*3))%190+190)%190-20,y=Y+39+i*10;g.save();g.beginPath();g.rect(rx,Y+34,168,52);g.clip();g.globalAlpha=.35;R(g,x,y,26,3,'#c8d4ff');R(g,x+4,y-2,16,2,'#c8d4ff');g.restore()}
{const im=PIC[k]||(drawPlaneIcon(k,-99,-99),PIC[k]),s=g.imageSmoothingEnabled;g.imageSmoothingEnabled=false;g.drawImage(im,rx+27,Y+28+Math.round(Math.sin(t*1.6)*2),115,67);g.imageSmoothingEnabled=s}planeStats(rx,Y+92,k,u2);
if(!S.own){const own=OWNED.has(k);gpBtn(rx,Y+157,168,17,()=>buyPlane(k),{t:own?'Yours':'Buy  '+num(q.price),off:own,c:gold>=q.price?'#ffd040':'#a07a60'})}else{const u=UPAK[S.sel],no=q.opt.hov&&!'tgf'.includes(u),best=PUP[k][u]>2,dn=u==='f'&&PUP[k].f>0;if(dn)gpBtn(rx+88,Y+157,80,17,()=>tankDown(),{t:'Smaller',c:'#88e0cb'});gpBtn(rx,Y+157,dn?84:168,17,()=>fitPlane(k,u),{t:no?'Not for this one':best?dn?'Biggest':'Best part fitted':'Fit it  '+num(upaPrice(k,u)),off:no||best,c:'#ffd040'})}
return S.own?UPAK[S.sel]==='f'&&PUP[S.pk].f?'R PUTS A SMALLER TANK BACK, FREE':'TOP SPEED AND ALTITUDE WITH THE LANDING GEAR UP':'THIN AIR UP HIGH CARRIES LESS. BETTER WINGS FLY HIGHER.'}
//@ planeStats 1fj7899
function planeStats(x,y,k,u2,st=9){const a=planeSim(k),b=u2?planeSim(k,u2):null,row=(i,n,q,fr,f,good)=>statBar(x,y+i*st,n,a[q],b?b[q]:null,fr,f,good);
row(0,'ACCELERATION','t100',v=>1/Math.sqrt(v)*.9,F_S,-1);row(1,'TOP SPEED','top',v=>v/900,F_KMH,1);if(a.hov){row(2,'FUEL TANK','tank',v=>v/800,F_L,1);row(3,'WEIGHT','kg',v=>Math.sqrt(v/5500),F_KG,-1);ptxt(g,'HOVERS ONE STORY HIGH, NEEDS NO RUNWAY',x,y+4*st,'#8f96c8');return}
row(2,'ALTITUDE','ceil',v=>Math.sqrt(v/22000),F_ALT,1);row(3,'TAKEOFF','run',v=>Math.sqrt(120/v),F_M,-1);row(4,'BRAKING','brk',v=>Math.sqrt(60/v),F_M,-1);row(5,'FUEL TANK','tank',v=>Math.sqrt(v/800),F_L,1);row(6,'WEIGHT','kg',v=>Math.sqrt(v/5500),F_KG,-1)}
//@ CAW 1y0hsb
let CAW=0,MSLC=0;
//@ MSL wzb6fm
const MSL=[];
//@ cityLow 5r0pw4
const cityLow=()=>pl.plane&&!plane.dead&&!plane.sink&&!(pl.dying>0)&&curSec===0&&altOf(plane.y)<DKB;
//@ cityAir anu1sz
function cityAir(dt){const low=cityLow();if(low){if(!CAW){msg='RESTRICTED AIRSPACE. Climb above the clouds now';msgT=2.6}CAW+=dt;if(CAW>2.6){if(heat<100){msg='Air defense is firing on you';msgT=2.4}heat=100;MSLC-=dt;if(MSLC<=0&&MSL.length<4){MSLC=1.5+Math.random()*.7;const s=plane.vx>=0?1:-1,x=clamp(plane.x+s*(Math.random()<.7?1:-.6)*(260+Math.random()*320),60,LAKEX-60);MSL.push({x,y:gAt(x)-60,a:-Math.PI/2,v:170,l:8,s:Math.random()*6});FL.push({x,y:gAt(x)-56,a:-Math.PI/2,l:.2,pw:3,sp:900})}}}
else{CAW=Math.max(0,CAW-dt*.8);if(CAW<1.3&&CAW>0)CAW=0}
for(let i=MSL.length-1;i>=0;i--){const q=MSL[i];q.l-=dt;q.v=Math.min(560,q.v+330*dt);const T0=airTgt(),lock=pl.plane&&!plane.dead&&curSec===0&&altOf(plane.y)<DKT;if(lock){const d=Math.hypot(T0.x-q.x,T0.y-q.y),ld=d/q.v*.7,w=Math.atan2(T0.y+T0.vy*ld-q.y,T0.x+T0.vx*ld-q.x);q.a+=clamp(angD(w,q.a),-2.1*dt,2.1*dt)}
q.x+=Math.cos(q.a)*q.v*dt;q.y+=Math.sin(q.a)*q.v*dt;if(Math.random()<dt*70)P.push({x:q.x-Math.cos(q.a)*8,y:q.y-Math.sin(q.a)*8,vx:(Math.random()-.5)*14,vy:(Math.random()-.5)*14,g:-4,l:1.3,m:1.3,s0:2,s1:6,c:'#b8b4c8',a:.5});
const hit=pl.plane&&!plane.dead&&Math.hypot(plane.x-q.x,plane.y-q.y)<20,far=curSec!==0||q.l<=0||q.y>=gAt(q.x)-4&&q.l<7.6||!lock&&altOf(q.y)>DKT;if(hit){hurtPlane(95);SHK=Math.max(SHK,.5)}if(hit||far){if(curSec===0)flakBurst(q);MSL.splice(i,1)}}}
//@ drawMsl 1g6mwt1
function drawMsl(){for(const q of MSL){const x=q.x-camX,y=q.y-camY;if(x<-30||x>VWz+30||y<-30||y>VHz+30)continue;g.save();g.translate(Math.round(x),Math.round(y));g.rotate(q.a);R(g,-7,-2,14,4,'#c8cee6');R(g,-7,1,14,1,'#7a80a4');R(g,6,-2,3,3,'#e0403a');R(g,-9,-4,3,8,'#5a6088');R(g,1,-2,1,4,'#ffb040');const f=6+Math.random()*8;R(g,-9-f,-1,f,3,'#ff8a30');R(g,-9-f*.5,0,f*.5,1,'#fff0c0');g.restore()}}
//@ airWarn ur01jk
function airWarn(W){if(!pl.plane||plane.dead)return;const p=plane,B=(s,y,c)=>{const w=g.measureText(s).width;R(g,(W-w)/2-6,y-4,w+12,15,'#12060a');R(g,(W-w)/2-6,y-4,w+12,1,c);txt(s,W/2,y,c,'center')};if(cityLow()){const n=Math.ceil(2.6-CAW);if(n>0||(t*4|0)%2)B(n>0?'RESTRICTED AIRSPACE  '+n:'UNDER FIRE  CLIMB ABOVE THE CLOUDS',58,n>0?'#ffb040':'#ff5040')}
if(curSec===HWS2&&!p.ground){const s=Math.sign(p.vx)||p.dir,v=Math.abs(p.vx);let hd=0,top=0;for(let d=40;d<Math.max(900,v*9);d+=40){const h=mtH(p.x+s*d);top=Math.max(top,h);if(!hd&&h>altOf(p.y)-20)hd=d}if(hd&&(t*3|0)%3){const m=Math.round(top*2/100)*100;B((hd<v*3.2?'PULL UP':'MOUNTAIN AHEAD')+'  '+num(m)+' M',98,hd<v*3.2?'#ff5040':'#ffb040')}}}
