// The watch of the fishing village (in the code still "castle") and the hunters at the camp. Only the numbers are meant to be changed here. Keep the "//@" lines as they are.
//@ castleW+1 13gq0br
{const mk=(x,oy,o={})=>CG.push(Object.assign({cg:1,ox:x*T+8,x:x*T+8,y:oy,oy,face:-1,walk:0,ang:Math.PI-.35,kick:0,ground:true,climb:false,vx:0,vy:0,hp:60,hostile:false,cd:1+Math.random(),dir:1,pause:Math.random()*2,dead:false,dt:0,hurt:0,lost:0,rng:3*T,minX:961*T+6,maxX:1012*T},o));
// the watch of the fishing village, all on the street: six who walk, then a still one with a rifle at each end
mk(968,GY*T,{rng:2*T});mk(976,GY*T,{rng:4*T});mk(986,GY*T,{rng:5*T});mk(992,GY*T,{rng:3*T});mk(998,GY*T,{rng:5*T});mk(1007,GY*T,{rng:2*T,face:1});
mk(965,GY*T,{sn:1,rng:0});mk(1011,GY*T,{sn:1,rng:0,face:1})}
//@ updCastle dkqec7
function updCastle(dt){castleW=Math.max(0,castleW-dt);wildTick(dt);
for(const c of CG){if(c.hu)continue;coAim(c);c.kick=Math.max(0,c.kick-dt*10);c.slow=Math.max(0,(c.slow||0)-dt);c.hurt=Math.max(0,c.hurt-dt);
if(c.dead){c.dt+=dt*(c.mur&&c.dt>8?.35:1);if(c.dt>.5&&c.dt<26&&Math.random()<dt*(3+14*Math.exp(-c.dt/5)))bleed(c);if(c.dt>40)resetCG(c);continue}if(c.ko>0){c.ko-=dt;continue}
const R0=c.sn?560:330,hx=c.x,hy=c.y-21;let tg=null,tk=null,best=1e9;
if(castleW>0&&!(pl.dying>0)&&!inside&&!pl.plane){const d=Math.hypot(pl.x-hx,pl.y-18-hy);if(d<R0&&lineClear(hx,hy,pl.x,pl.y-18)){tg={x:pl.x,y:pl.y-(pl.duck?13:18)};tk='pl';best=d}}
if(!tg)for(const o of COPS){if(o.dead||o.pg)continue;const d=Math.hypot(o.x-hx,o.y-21-hy);if(d<R0&&d<best&&lineClear(hx,hy,o.x,o.y-21)){best=d;tg={x:o.x,y:o.y-21};tk='cop'}}
if(!tg)for(const a of AIRC){if(a.dead||a.leave)continue;const d=Math.hypot(a.x-hx,a.y-hy);if(d<(c.sn?700:430)&&d<best){best=d;tg={x:a.x+(a.vx||0)*.25,y:a.y};tk='air'}}
let vx=0;c.cd-=dt;if(tg&&!c.hostile)c.cd=Math.max(c.cd,.3+Math.random()*.9);c.hostile=!!tg;
if(tg){c.face=tg.x>=c.x?1:-1;c.ang=Math.atan2(tg.y-hy,tg.x-hx);
if(c.cd<=0){c.cd=c.sn?2.2+Math.random()*1.6:1+Math.random()*.6;
if(tk==='pl'){const a=c.ang+wob(.15),bx=c.x+Math.cos(a)*14,by=hy+Math.sin(a)*14;EB.push({x:bx,y:by,vx:Math.cos(a)*400,vy:Math.sin(a)*400,l:1.4,c:'#7aff9a',c2:'#c8ffd0',dmg:c.sn?20:10});FL.push({x:bx,y:by,a,l:.07});c.kick=1}
else fireFB(c,tg.x,tg.y,'castle',c.sn?.06:tk==='air'?.05:.08,c.sn?20:10)}
if(tk==='pl'&&!c.sn){const ad=Math.abs(pl.x-c.x);if(ad>150)vx=c.face*60;else if(ad<50)vx=-c.face*35}}
else if(!c.sn){if(Math.abs(c.x-c.ox)>c.rng+4)c.home=1;if(c.home){const d=c.ox-c.x;if(Math.abs(d)<3){c.home=0;c.pause=1+Math.random()*2;c.dir=Math.random()<.5?1:-1}else vx=Math.sign(d)*34}else if(c.pause>0)c.pause-=dt;else if(c.rng<8){c.pause=2}else{if((c.x-c.ox)*c.dir>=c.rng){c.dir=-c.dir;c.pause=1+Math.random()*2.5}else{vx=c.dir*26;if(Math.random()<dt*.15){c.pause=1+Math.random()*3;c.dir*=-1}}}c.ang=c.face>0?.35:Math.PI-.35}
else c.ang=c.face>0?.12:Math.PI-.12;
if(c.slow>0)vx*=.3;if(vx){const nx=clamp(c.x+vx*dt,c.minX,c.maxX);if(nx!==c.x+vx*dt&&!tg){c.dir=-Math.sign(vx);c.pause=1}c.x=nx;if(!tg)c.face=Math.sign(vx);c.walk+=dt*clamp(Math.abs(vx)*.19,4.5,16)*(Math.sign(vx)*c.face||1)}c.vx=vx;
if(c.kb){c.x=clamp(c.x+c.kb*dt,c.minX,c.maxX);c.kb*=Math.pow(.002,dt);if(Math.abs(c.kb)<6)c.kb=0}}
coAim();
// city police answer the castle's fire
for(const o of COPS){if(o.dead||o.pg||o.ko>0)continue;o.fcd=(o.fcd??1+Math.random())-dt;const R0=o.sn?560:330;let tg=null,best=1e9;
for(const c of CG){if(c.dead)continue;const d=Math.hypot(c.x-o.x,c.y-o.y);if(d<R0&&d<best&&lineClear(o.x,o.y-21,c.x,c.y-21)){best=d;tg=c}}
if(tg){if(!(o.hostile&&(wanted||arrestW))){o.face=tg.x>=o.x?1:-1;o.ang=Math.atan2(tg.y-o.y,tg.x-o.x)}if(o.fcd<=0){o.fcd=o.sn?2.6+Math.random()*1.6:1.2+Math.random()*.5;fireFB(o,tg.x,tg.y-21,'city',o.sn?.06:.08,o.sn?20:10)}}}
{const _d=dt;for(let _s=0;_s<4;_s++){const dt=_d/4;for(let i=FB.length-1;i>=0;i--){const b=FB[i];b.x+=b.vx*dt*BSP;b.y+=b.vy*dt*BSP;b.l-=dt*BSP;if(bulWater(b,dt)){FB.splice(i,1);continue}let hit=false;
if(b.side==='castle'){for(const o of COPS){if(o.dead||o.pg)continue;if(Math.abs(b.x-o.x)<6&&b.y>o.y-33&&b.y<o.y){npcDmg(o,b.dmg,b.x,b.y);hit=true;break}}if(!hit)hit=npcAirHit(b)}
else for(const c of CG){if(c.dead)continue;if(Math.abs(b.x-c.x)<6&&b.y>c.y-33&&b.y<c.y){npcDmg(c,b.dmg,b.x,b.y);hit=true;break}}
if(hit){sparks(b.x,b.y,b);FB.splice(i,1);continue}const o=O(Math.floor(b.x/T),Math.floor(b.y/T));if(b.l<=0||b.y<-200||solidT(o)){if(b.l>0&&b.y>0)ricochet(b);FB.splice(i,1)}}}}}
//@ updHunters 6f29r4
function updHunters(dt){HUW=Math.max(0,HUW-dt);for(const c of HUS){coAim(c);const pd=pl.dying>0||inside||pl.plane;c.grid=WEAP.hunt.grid;c.kick=Math.max(0,c.kick-dt*6);c.slow=Math.max(0,(c.slow||0)-dt);c.hurt=Math.max(0,c.hurt-dt);if(c.say)c.say=Math.max(0,c.say-dt);c.sayC=(c.sayC||0)-dt;
if(c.dead){c.dt+=dt;if(c.dt>.5&&c.dt<26&&Math.random()<dt*(3+14*Math.exp(-c.dt/5)))bleed(c);if(c.dt>75&&(c.sec!==curSec||Math.abs(c.ox-pl.x)>700))resetCG(c);continue}
if(c.sec!==curSec){if(c.hostile&&HUW<=0)c.hostile=false;continue}
if(c.kb){c.x=clamp(c.x+c.kb*dt,c.minX,c.maxX);c.kb*=Math.pow(.002,dt);if(Math.abs(c.kb)<6)c.kb=0}c.y=c.oy=GY*T-GH(c.x);if(c.ko>0){c.ko-=dt;c.aim=0;continue}
const hx=c.x,hy=c.y-21,dx=pl.x-hx,ty=pl.y-(pl.car?10:pl.duck?13:18),d=Math.hypot(dx,ty-hy);let vx=0;c.cd-=dt;
if(HUW<=0||pd)c.hostile=false;
if(c.reloading>0){c.reloading-=dt;if(c.reloading<=0){c.reloading=0;c.mag=3}}
if(c.hostile){const see=d<880&&hillClear(hx,hy,pl.x,ty);c.face=dx>=0?1:-1;if(see)HUW=Math.max(HUW,9);
if(see){const ta=Math.atan2(ty-hy,dx);c.ang+=(((ta-c.ang)%(Math.PI*2)+Math.PI*3)%(Math.PI*2)-Math.PI)*Math.min(1,dt*6);if(c.reloading>0){c.aim=0;if(d<260)vx=-c.face*46}else{if(d<110)vx=-c.face*40;if(c.cd<=0){c.aim+=dt;if(c.aim>1.05){c.aim=0;c.mag--;c.cd=1.9+Math.random()*.7;const a=c.ang+wob(.022),bx=c.x+Math.cos(a)*30,by=hy+Math.sin(a)*30;EB.push({x:bx,y:by,vx:Math.cos(a)*1450,vy:Math.sin(a)*1450,l:1.1,dz:c.dz,dmg:58,c:'#ff9a40',c2:'#ffe0b0'});FL.push({x:bx,y:by,a,l:.12});c.kick=1;SHL.push({x:c.x+c.face*7,y:c.y-16,vx:-c.face*60,vy:-110,r:0,vr:15,t:3,len:2,l:5,rest:0});if(c.mag<=0)c.reloading=4.2}}}}
else{c.aim=0;c.ang=c.face>0?.2:Math.PI-.2;if(Math.abs(dx)>60)vx=c.face*58}}
else{c.aim=0;if(Math.abs(dx)<70&&!pd&&!pl.car){c.face=dx>=0?1:-1;if(c.sayC<=0&&!c.role&&Math.abs(dx)<56){c.sayC=9+Math.random()*9;c.say=3.2;c.ln=HLINES[(c.id*3+(t|0))%HLINES.length]}}
else if(Math.abs(c.x-c.ox)>c.rng+6)vx=Math.sign(c.ox-c.x)*30;else if(c.rng>8){if(c.pause>0)c.pause-=dt;else{vx=c.dir*20;if((c.x-c.ox)*c.dir>=c.rng){c.dir*=-1;c.pause=2+Math.random()*4}else if(Math.random()<dt*.2)c.pause=2+Math.random()*4}}
c.ang=c.face>0?.7:Math.PI-.7}
if(c.slow>0)vx*=.3;if(vx){c.x=clamp(c.x+vx*dt,c.minX,c.maxX);if(!c.hostile)c.face=Math.sign(vx);c.walk+=dt*clamp(Math.abs(vx)*.19,4.5,16)*(Math.sign(vx)*c.face||1)}c.vx=vx;c.y=c.oy=GY*T-GH(c.x)}coAim()}
