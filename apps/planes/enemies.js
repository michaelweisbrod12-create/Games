// Other planes and guns that shoot at you: patrols, airship guns, flak, missiles. Keep the "//@" lines as they are.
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
//@ drawAirc 1vdr5vv
function drawAirc(a){if(a.k==='plane'){paintPlane(pbc,POLP,{prop:a.prop,pv:40,fly:1,police:1,pilot:headPart(LKCOP),hit:a.hit});const up=Math.cos(a.ang)>=0;blitPlane(a.x,a.y,a.ang+(a.dead?a.spin:0),1,up?1:-1);return}
const z=a,f=z.f,x=Math.round(z.x-camX),y=Math.round(z.y-camY);g.save();if(z.rot){g.translate(x,y);g.rotate(z.rot);g.translate(-x,-y)}
drawAirship('mid',x,y,f,z.hit);const bl=(t*4|0)%2;for(let i=0;i<9;i++)R(g,x-36+i*8,y-15,5,1,(i+bl)%2?'#ff3050':'#3a8cff');ptxt(g,'GENDARMERIE',x-22-f*6,y+4,'#e6ecff');
{const gx=x+f*18,gy2=y+27;for(let s=0;s<8;s++)R(g,Math.round(gx+Math.cos(z.ga)*s),Math.round(gy2+Math.sin(z.ga)*s),2,2,'#2d2e42');disc(g,gx,gy2,2,'#74759a')}
g.restore();if(!z.dead&&z.hp<z.max){R(g,x-30,y-46,60,3,'#2a0a1e');R(g,x-30,y-46,Math.round(60*z.hp/z.max),3,'#ff3f8a')}}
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
