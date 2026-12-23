// Garage at home, gas stations, towing. Needs the town, so the mini game does not load it. Keep the "//@" lines as they are.
//@ slotX 3zp6m2
const slotX=i=>APX*T+GCX+i*64;
//@ carSpot h3ljut
function carSpot(){if(inside!==APT)return null;for(let i=0;i<CARS.length;i++)if((i!==CUR||CAR.gar)&&!CARS[i].imp&&Math.abs(pl.x-slotX(i))<30)return{k:'car',i};return null}
//@ takeCar pqhr1
function takeCar(i){if(i===CUR)return;MYC().hp=Math.max(1,CAR.hp>0?CAR.hp:CAR.max*.25);CUR=i;parkCar();applyCar(true);saveCars()}
//@ drawHomeCars 4302h4
function drawHomeCars(){for(let i=0;i<SPOTS;i++){const x=slotX(i)-camX,y=APFY-camY,c=CARS[i];if(c&&!c.imp&&(i!==CUR||CAR.gar))drawCar3({st:CARM[c.id].st,brk:0,glass:i===CUR&&CAR.glass},0,x,y);if(c)vanDoorsAt(c,Math.round(x),Math.round(y),1)}}
//@ parkCar d637k
const parkCar=()=>{offBay();Object.assign(CAR,{gar:1,x:GRX,ly:-400,vx:0,vl:0,w:null,ut:null,yw:null,perp:0,brn:0,lk:0,dir:1,turn:1,dead:0,stop:0,slow:0,glass:0,exq:0,drag:false});CAR.max=carHpMax(MYC());if(CAR.hp<=0)CAR.hp=Math.round(CAR.max*.4)};
//@ stAt 1ufyxe5
const stAt=x=>curSec>2||curSec===0?GST.find(q=>q.s===curSec&&x>q.x0-20&&x<q.x1+20):null;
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
//@ parkOK 11nnxja
function parkOK(){if(rdI(CAR.x)===14)return true;if(CAR.gar||CAR.bay)return true;const r=RDS[rdI(CAR.x)];if(!r.two||GST.some(q=>q.s===r.sec&&CAR.x>q.x0-20&&CAR.x<q.x1+20))return false;const u=(((CAR.x-r.x0*T-20)%70)+70)%70;return Math.abs(u-35)<=20&&(CAR.ly<=13.5||CAR.ly>=36.5)}
//@ towFee e4rl6w
const towFee=c=>Math.round((80+CARM[c.id].price*.01)/10)*10,dropFee=c=>Math.round(towFee(c)*1.8/10)*10;
//@ towNow fbqeak
function towNow(){const c=MYC();TRK=null;CAR.twd=0;parkCar();c.imp=1;TWS=null;saveCars();msg='Your car was towed. Pay at Ghost Towing, Rue de Monthoux';msgT=5}
//@ impGet gjt8c2
function impGet(i){const c=CARS[i];c.imp=0;if(i!==CUR)takeCar(i);const h=clamp(MYC().hp,1,carHpMax(c)),r=RDS[3],x0=r.x0*T+20,k=Math.round((TOWQ.x0+30-x0-35)/70);applyCar(false);Object.assign(CAR,{gar:0,x:x0+35+k*70,lane:0,ly:8,dir:-1,turn:-1,hp:h,w:null,twd:0});TWS=-1;saveCars()}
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
