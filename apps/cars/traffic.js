// The other cars: following, changing lanes, queues. Keep the "//@" lines as they are.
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
//@ t0Car 93cnve
let t0Car=0;
//@ offCam 1gqvg1u
const offCam=x=>(inside||!hasRoad(curSec)||x<camX-90||x>camX+VWz+90)&&coFar(x,90);
//@ carsTick o40d8k
function carsTick(dt){if(dt<=0)return;const far=rdI(CAR.x)!==roadSec()||!hasRoad(curSec);if(far&&CAR.dead){CAR.dead=Math.max(.01,CAR.dead-dt);if(CAR.dead<=.01&&!pl.car)resetCar(CAR)}if(!hasRoad(curSec))return;t0Car+=dt;if(xHere())xTick(xHere(),dt);for(const c of RTR[roadSec()])npcTick(c,dt);
if(!pl.car&&!pl.trn&&!far){const v0=Math.abs(CAR.vx);CAR.vx-=Math.sign(CAR.vx)*Math.min(v0,300*dt);CAR.slow=v0>3?.12:0;moveCar(CAR,dt)}
if(CAR.ut&&(!pl.car||CAR.dead)){CAR.ut=null;CAR.turn=CAR.dir}if(!pl.trn&&!CAR.bay&&CAR.yw==null)CAR.perp=0;trnHit(dt);hitCars(dt);hwKeep(dt);pedTick(dt);if(pl.car&&!pl.trn)seatDriver();
for(const c of allCars()){if(c.xq&&c.dead)continue;const seen=!inside&&c.x>camX-90&&c.x<camX+VWz+90;if(c.hp<c.max*.55&&seen&&Math.random()<dt*(c.dead?22:7)){const y=roadTop(c.x)+c.ly-17;P.push({x:c.x+c.turn*(14+Math.random()*8),y,vx:(Math.random()-.5)*10,vy:-16-Math.random()*10,g:-4,l:1.5,m:1.5,s0:2,s1:7,c:'#2c2c3a',a:.55});if(c.dead)P.push({x:c.x+c.turn*(12+Math.random()*10),y:y+2,vx:(Math.random()-.5)*14,vy:-26-Math.random()*16,g:0,l:.35,m:.35,s0:1,s1:1,c:'#ff8a30',a:1,add:1})}
// wrecks are cleared away once nobody is looking
if(c.dead){c.dead=Math.max(.01,c.dead-dt);if(c.dead<=.01&&offCam(c.x))resetCar(c)}
// a car boxed in for a long time goes round the block
else if(!c.me&&!c.pol&&!c.xq&&!c.pk){c.idle=Math.abs(c.vx)<3&&c.stop<=0?(c.idle||0)+dt:0;if(c.idle>12&&offCam(c.x)){resetCar(c);c.hp=Math.max(c.hp,c.max*.6)}}}}
//@ carHL 1eh7bno
const carHL=c=>CARL-(CARL-12)*(c.perp||0),carHW=c=>CARW+(7.4-CARW)*(c.perp||0);
//@ swingCar 8ipr0u
function swingCar(c,dt){if(!c.side)return false;const ly=c.ly<25?15:35;if(!(c.perp>0)&&!sideRoom(c,ly)){c.side=0;return false}c.perp=Math.min(1,(c.perp||0)+dt*2.2);c.ly+=clamp(ly-c.ly,-dt*16,dt*16);return c.perp<1}
//@ unswing 13r612a
function unswing(c,dt){if(!(c.perp>0))return false;c.vx=0;c.slow=.1;c.ut=(c.ut||0)+dt;if(c.ut<6&&allCars().some(o=>o!==c&&Math.abs(o.x-c.x)<carHL(o)+CARL+2&&Math.abs(o.ly-c.ly)<carHW(o)+carHW(c)))return true;c.perp=Math.max(0,c.perp-dt*2.2);if(!c.perp){c.ut=0;c.side=0;c.rb=0;c.lane=c.dir>0?(c.ly<35?2:3):(c.ly<15?0:1)}return true}
