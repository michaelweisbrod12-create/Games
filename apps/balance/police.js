// Police: officers on foot, snipers, fines, how many come at which heat. Only the numbers are meant to be changed here. Keep the "//@" lines as they are.
//@ arrested 1ti8tfg
function arrested(){const fine=Math.floor(gold/2);respawn();gold-=fine;msg='ARRESTED  fined '+fine+' gold';msgT=3}
//@ snUpdate yjk6je
function snUpdate(c,dt){const dx=pl.x-c.x,dy=(pl.y-(pl.ko>0?8:pl.duck?13:18)+visDz(pl))-(c.y-21+dzOf(c)),dist=Math.hypot(dx,dy);c.cd-=dt;
if(c.hostile&&canSee(c)){c.lost=0;c.face=dx>=0?1:-1;const ta=Math.atan2(dy,dx);c.ang+=(((ta-c.ang)%(Math.PI*2)+Math.PI*3)%(Math.PI*2)-Math.PI)*Math.min(1,dt*5);
const clr=!(pl.cover&&Math.sign(c.x-pl.x)===pl.cover.side)&&!losBlocked(c);
if(clr&&!(c.ko>0)&&wanted){c.aim+=dt;if(c.aim>=1.2&&c.cd<=0){const a=c.ang+wob(.034),bx=c.x+c.face+Math.cos(a)*27,by=c.y-21+Math.sin(a)*27;EB.push({x:bx,y:by,vx:Math.cos(a)*1100,vy:Math.sin(a)*1100,l:1,dmg:40,c:'#ff6a50',c2:'#ffc0a0'});
FL.push({x:bx,y:by,a,l:.12});c.kick=1;c.cd=2.4;c.aim=0;SHL.push({x:c.x+c.face*7,y:c.y-16,vx:-c.face*60,vy:-110,r:0,vr:15,t:3,len:2,l:5,rest:0})}}
else if(c.ko>0){if(c.cd<=0&&Math.random()<dt*.5){const a=c.ang+(Math.random()-.5)*1.2;EB.push({x:c.x,y:c.y-12,vx:Math.cos(a)*1100,vy:Math.sin(a)*1100,l:1,dmg:40,c:'#ff6a50',c2:'#ffc0a0'});c.cd=2.4}}else c.aim=Math.max(0,c.aim-dt*2)}
else{c.aim=0;if(c.hostile){c.face=LK.x>=c.x?1:-1;const ta=c.face>0?.12:Math.PI-.12;c.ang+=(((ta-c.ang)%(Math.PI*2)+Math.PI*3)%(Math.PI*2)-Math.PI)*Math.min(1,dt*3)}else{c.ang=c.face>0?.08:Math.PI-.08;if(Math.random()<dt*.08)c.face*=-1}}}
//@ spotArmed 7at78h
function spotArmed(dt){if(!wanted&&!arrestW&&armed()&&!(pl.dying>0))for(const c of COPS)if(!c.pg&&canSee(c)&&!(c.ko>0)&&!c.wk&&!noCops(curSec)&&(c.rx=(c.rx??-.25-Math.random()*1.1)+dt)>0){c.rx=undefined;crime(6);c.hostile=true;TX.push({dz:dzOf(c),x:c.x,y:c.y-46,s:'HALT!',l:1,c:'#ffd040'});break}}
//@ updCops 1hr1nwh
function updCops(dt){spotArmed(dt);
if(wanted||arrestW){let any=false;for(const c of COPS)if(coSee(c)){any=true;if(!c.hostile)c.cd=Math.max(c.cd||0,.35+Math.random()*1.1);c.hostile=true}coHeat(any,dt)}else for(const c of COPS)c.hostile=false;for(const c of COPS){coAim(c);dzNpc(c,dt);if(!c.dead&&hillCop(c)){const y=c.dz>DZM?hrGnd(c.x):stairY(c.x,c.dz)??c.oy;c.y+=clamp(y-c.y,-170*dt,170*dt)}ZO=dzOf(c);c.kick=Math.max(0,c.kick-dt*10);c.slow=Math.max(0,(c.slow||0)-dt);c.hurt=Math.max(0,c.hurt-dt);
if(c.dead){c.dt+=dt*(c.mur&&c.dt>8?.35:1);if(c.dt>.5&&c.dt<26&&Math.random()<dt*(3+14*Math.exp(-c.dt/5)))bleed(c);if(c.dt>30)resetCop(c);continue}if(c.ko>0)c.ko-=dt;
if(c.sn){snUpdate(c,dt);continue}if((c.wk||c.tk||c.back)&&copDuty(c,dt))continue;
if(c.vault){const v=c.vault;v.t+=dt;const k=Math.min(1,v.t/v.dur);c.x=v.x0+(v.x1-v.x0)*k;c.y=c.oy-Math.sin(k*Math.PI)*(v.h+9);c.ground=false;c.vy=k<.5?-1:1;c.walk+=dt*6;if(k>=1){c.vault=null;c.y=c.oy;c.ground=true;c.vy=0;puff(c.x,c.y-1,4,'#a89c88',30)}continue}
const LL=onLines(),dx=pl.x-c.x,dy=(pl.y-(pl.car?9:pl.ko>0?8:pl.duck?13:18)+(LL?0:visDz(pl)))-(c.y-(c.ko>0?12:21)+(LL?0:dzOf(c))),dist=Math.hypot(dx,dy),see=c.hostile&&canSee(c);let vx=0;
if(see&&!wanted){c.face=dx>=0?1:-1;c.ang=c.face>0?.35:Math.PI-.35;const ad=Math.abs(dx);if(pl.detained===c){vx=0}else{vx=ad>13?c.face*74:0;
if(ad<=15&&Math.abs((c.dz||0)-(pl.dz||0))<10&&Math.abs(pl.y-c.y)<12&&!pl.detained&&!(pl.grace>0)&&!inside&&!pl.glide&&!pl.plane&&!pl.car&&!(pl.dying>0)&&!(c.ko>0)){pl.detained=c;pl.arrest=.25;pl.last='';pl.cover=null;TX.push({x:c.x,y:c.y-46,s:'HALT!',l:1,c:'#ffd040'})}}}
else if(see&&meleeCop(c,dx,dt))vx=c.mvx;
else if(see){c.lost=0;c.face=dx>=0?1:-1;c.ang=Math.atan2(dy,dx);const ad=Math.abs(dx),clear=dist<330&&!(pl.cover&&Math.sign(c.x-pl.x)===pl.cover.side)&&!losBlocked(c),al=!LL||Math.abs((c.dz||0)-pl.dz)<=LN-2;c.mis=al?0:(c.mis||0)+dt;
if(!clear||c.mis>1.2&&ad>40)vx=c.face*62;else if(ad>(c.rg??=80+Math.random()*90))vx=c.face*48;else if(ad<50)vx=-c.face*35;
c.cd=clear?c.cd-dt:Math.max(c.cd,.5);if(clear&&al&&c.cd<=0){c.cd=c.sw?.62:1;const a=c.ang+(c.ko>0?(Math.random()-.5)*1.4:wob(.16)),bx=c.x+Math.cos(a)*18,by=c.y-(c.ko>0?12:21)+Math.sin(a)*14;EB.push({x:bx,y:by,vx:Math.cos(a)*380,vy:Math.sin(a)*380,l:1.2,ln:LL});FL.push({x:bx,y:by,a,l:.07});c.kick=1}}
else if(c.hostile){const d2=searchX(c)-c.x;if(Math.abs(d2)>14){vx=Math.sign(d2)*(unseen<4?86:62);c.face=Math.sign(d2)}else if(Math.random()<dt*.9)c.face*=-1;c.ang=c.face>0?.2:Math.PI-.2}
else{if(Math.abs(c.x-c.ox)>(c.rng||8*T)){vx=Math.sign(c.ox-c.x)*40;c.dir=Math.sign(vx)}else if(c.pause>0)c.pause-=dt;else{vx=c.dir*28;if(Math.random()<dt*.15)c.pause=1+Math.random()*2.5}c.ang=c.face>0?.35:Math.PI-.35}
if(c.kb){const kr=Math.round(c.oy/T),kx=c.x+c.kb*dt,kt=O(Math.floor(kx/T),kr);if(kt!==AIR&&kt!==LADDER&&!solidT(O(Math.floor(kx/T),kr-1)))c.x=kx;c.kb*=Math.pow(.002,dt);if(Math.abs(c.kb)<6)c.kb=0}
if(c.ko>0)vx=0;if(c.slow>0)vx*=.3;const fr=Math.round(c.oy/T),nx=c.x+vx*dt,ot=O(Math.floor((nx+Math.sign(vx)*6)/T),fr),wl=!!vx&&solidT(O(Math.floor((nx+Math.sign(vx)*6)/T),fr-1)),ob=false&&vx&&!(c.ko>0)&&fr===GY?OBS.find(o=>nx+6>o.x0&&nx-6<o.x1):null;
if(ob){const lx=vx>0?ob.x1+8:ob.x0-8,lt=O(Math.floor(lx/T),GY);if(c.hostile&&(!see||Math.sign(vx)===Math.sign(pl.x-c.x))&&(lt===STREET||lt===DECK)){c.vault={x0:c.x,x1:lx,h:ob.h,t:0,dur:.4+ob.h/70};c.face=vx>0?1:-1;continue}if(!see)c.dir*=-1;vx=0}
if(vx&&hillCop(c)&&hillX(nx)&&(c.hostile||Math.abs(nx-c.ox)<=(c.rng||8*T)||Math.abs(nx-c.ox)<Math.abs(c.x-c.ox))){c.x=nx;if(c.oy0===undefined)c.oy0=c.oy;c.oy=gAt(nx)}else if(vx&&((!c.hostile&&Math.abs(nx-c.ox)>(c.rng||8*T)&&Math.abs(nx-c.ox)>Math.abs(c.x-c.ox))||ot===AIR||wl)){if(!c.hostile)c.dir*=-1}else c.x=nx;
if(!c.hostile&&vx)c.face=Math.sign(vx);c.vx=vx;if(vx)c.walk+=dt*clamp(Math.abs(vx)*.19,4.5,16)*(Math.sign(vx)*c.face||1)}
coAim();{const _d=dt;for(let _s=0;_s<4;_s++){const dt=_d/4;for(let i=EB.length-1;i>=0;i--){const b=EB[i];if(b.ts===undefined){b.ts=t;b.sx=b.x;b.dz=b.d0=b.dz||0;b.d1=b.ln?b.d0:visDz(pl);b.tx=pl.x}const bx0=b.x,by0=b.y+b.dz,bd0=b.dz;b.x+=b.vx*dt*BSP;b.y+=b.vy*dt*BSP;if(Math.abs(b.tx-b.sx)>4){const nd=b.d0+(b.d1-b.d0)*clamp((b.x-b.sx)/(b.tx-b.sx),0,1);b.y-=nd-b.dz;b.dz=nd}ZO=b.dz;
if(!inside){const q=boxSeg(bx0,by0,b.x,b.y+b.dz,Math.max(0,bd0),Math.max(0,b.dz));if(q){b.x=q.x;b.y=q.y-b.dz;coverHit(b);EB.splice(i,1);continue}
const k=carSeg(bx0,by0,b.x,b.y+b.dz,Math.max(bd0,b.dz),2);if(k&&!(pl.car&&k.c.me)){const z=DZM+k.c.ly;b.x=k.x;b.y=k.y-z;ZO=b.dz=z;shootCar(k.c,b);EB.splice(i,1);continue}}b.l-=dt*BSP;if(bulWater(b,dt)){EB.splice(i,1);continue}
if(CVR.length&&pl.duck&&b.ts>=pl.dkT&&coverStops(b.x,b.y)){coverHit(b);EB.splice(i,1);continue}
if(pl.plane&&!inside){if(Math.abs(b.x-plane.x)<22&&Math.abs(b.y-plane.y)<12){hurtPlane(b.dmg||10);sparks(b.x,b.y,b);EB.splice(i,1);continue}}else if(!inside&&!(pl.dying>0)&&!(pl.u>12&&Math.abs((b.sx||0)-pl.x)>60)&&!(b.ln&&Math.abs(b.dz-pl.dz)>LN)&&Math.abs(b.x-pl.x)<(pl.ko>0?16:6.5)&&b.y+b.dz-visDz(pl)>pl.y-(pl.car?21:pl.ko>0?14:pl.slide>0?21:pl.duck?25:33)&&b.y+b.dz-visDz(pl)<pl.y&&!(pl.cover&&Math.sign(-b.vx)===pl.cover.side)){pl.hb={h:pl.y-(b.y+b.dz-visDz(pl)),vx:b.vx,vy:b.vy,t};hurtPlayer(zoneOf(pl,b.x,b.y),b.dmg||10);sparks(b.x,b.y,b);EB.splice(i,1);continue}
const o=O(Math.floor(b.x/T),Math.floor(b.y/T));if(b.l<=0||(o!==AIR&&o!==WATER&&o!==LADDER)||SM()&&b.y>gAt(b.x)+22){if(b.l>0)ricochet(b);EB.splice(i,1)}}}}}
//@ noCops y2iuj0
const noCops=s=>s===1||s===2||s>2&&s<6||s===11||s>16,heatLv=()=>PH<=0?0:Math.min(5,1+Math.floor(PH/20)),zoneR=()=>250+70*heatLv(),inZone=()=>HZ.s===curSec&&Math.abs(pl.x-HZ.x)<zoneR(),heatHold=()=>7+4*heatLv();
//@ NEED 2ziw52
const NEED=[0,2,2,4,6,8],CARMAX=[0,1,1,2,3,4];
//@ footCop 17rldq6
function footCop(x,face){const sw=heatLv()>=4;COPS.push({rf:1,sec:curSec===0?undefined:curSec,oy:streetY(x),ox:x,x,y:streetY(x),face,walk:0,ang:.35,kick:0,ground:true,climb:false,vx:0,vy:0,hp:sw?90:50,mh:sw?90:50,sw,hostile:true,cd:1.5,dir:1,pause:0,dead:false,dt:0,hurt:0,lost:0})}
