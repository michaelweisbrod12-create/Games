// The hoverjet: how it floats, hits and climbs. Keep the "//@" lines as they are.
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
//@ hovStep 15rw7rh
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
if(man&&fire&&p.cd<=0&&!(pl.dying>0)){p.cd=PQ.cd;const a=p.ga+(Math.random()-.5)*.04,ox=p.gx+Math.cos(a)*12,oy=p.gy+Math.sin(a)*12;const bv=980+Math.max(0,p.vx*Math.cos(a)+p.vy*Math.sin(a))*.5;BUL.push({x:ox,y:oy,vx:Math.cos(a)*bv,vy:Math.sin(a)*bv,l:.8,dmg:PQ.dmg,c:'#ffe070'});FL.push({x:ox,y:oy,a,l:.06,sp:980,pw:1.3,vx:p.vx,vy:p.vy});p.kick=1;
SHL.push({x:p.gx,y:p.gy,vx:-p.dir*40+p.vx*.6,vy:-30+p.vy*.6,r:0,vr:14,t:1,l:5,rest:0});if(SHL.length>60)SHL.shift();if(p.x<LAKEX)heat=Math.min(100,heat+.8);for(const c of COPS)if(!c.dead&&canSee(c)){if(!wanted)crime(14,26);if(!c.hostile)c.cd=Math.max(c.cd||0,.35+Math.random()*1.1);c.hostile=true}}
if(man){pl.x=p.x;pl.y=p.y+8;pl.vx=p.vx;pl.vy=p.vy;pl.face=p.dir;pl.ground=false;pl.climb=false;pl.glide=false;pl.duck=false}}
