// Knocked out, blood, thrown out of the car. Keep the "//@" lines as they are.
//@ EJV 1l6ffwt
const EJV=200,ejV=()=>ejKmh(MYC())/KPH;
//@ SHK 1k0pcou
let SHK=0;
//@ EJP 1ytudnu
const EJP={fly:[0,1.3,-.55,-1.2,.35,-1.55,.5,1.5,.25,1.1,.4],lie:[0,1.5,-.12,-1.5,.12,-1.62,.3,.95,.9,-.5,.5]};
//@ ejPose kmstn0
function ejPose(o){const e=o.ej;if(e.ph==='fly')return[EJP.fly,16];if(e.ph==='slide'||e.ph==='lie')return[EJP.lie,18];
if(e.ph==='up'){const k=clamp(e.t/.8,0,1),q=POSE.crouch.slice();return[k<.55?q:POSE.stand,7]}
const s=Math.sin(e.cy),c=Math.cos(e.cy),a=.4*s,b=-.4*s;return[[0,1.33+.03*c,-1.12+.05*s,a,a+1.5+.3*Math.max(0,c),b,b+1.5+.3*Math.max(0,-c),0,0,0,0],18]}
//@ ejectPl f41069
function ejectPl(v,hit){const f=Math.sign(v)||CAR.dir,sp=Math.abs(v);if(!CAR.dead)wreckCar(CAR);CAR.glass=1;CAR.exq=0;CAR.vx*=.35;CAR.drag=false;pl.car=false;pl.cover=null;pl.duck=false;pl.ads=0;pl.slide=0;pl.ko=0;pl.detained=null;pl.vx=pl.vy=0;pl.face=f;pl.fallY=null;pl.x=CAR.x+f*10;SHK=.5;
pl.ej={ph:'fly',t:0,ly:CAR.ly,z:15,vz:95+Math.min(90,sp*.24),vx:f*clamp(sp*.55+30,100,205),rot:0,cy:0,hit,f};
const y=roadTop(CAR.x)+CAR.ly-17;for(let i=0;i<34;i++)P.push({x:CAR.x+f*(6+Math.random()*8),y:y-Math.random()*7,vx:f*(50+Math.random()*240),vy:-20-Math.random()*150,g:430,l:.6+Math.random()*.7,m:1.2,s0:Math.random()<.3?2:1,s1:1,c:['#ffffff','#bfe8ff','#7ad8f8'][i%3],a:.95});
LGT.push({x:CAR.x+f*20,y,r:60,c:'#ffb060',l:.16,m:.16,w:6});msg='You went through the windshield';msgT=2.6}
//@ ejTick 1yi01fl
function ejTick(dt,ix=0,iy=0){const e=pl.ej,q=e.dm?RDS[roadSec()]:rdOf(CAR),f=e.f;pl.face=f;if(pl.dying>0||inside){pl.ej=null;pl.y=gAt(pl.x);pl.ground=true;pl.fallY=null;return}
e.t+=dt;pl.ko=0;pl.grace=Math.max(pl.grace||0,.3);pl.moving=true;pl.fallY=null;pl.ground=true;pl.climb=false;const go=v=>{pl.x=clamp(pl.x+v*dt,q.x0*T+14,q.x1*T-18)};pl.vx=0;let ny=null;
if(e.ph==='fly'){e.z+=e.vz*dt;e.vz-=430*dt;go(e.vx);e.rot+=f*dt*8.4;
if(e.z<=0){e.z=0;e.ph='slide';e.t=0;e.rot=0;const d=Math.max(1,Math.round((e.dm||clamp((e.hit-EJV)*.2+25,25,80))*(1-armorDef()*.6))),h=pl.hp;pl.hp=Math.max(Math.min(h,12),h-d);pl.hurt=.25;SHK=.25;TX.push({x:pl.x+6,y:roadTop(pl.x)+e.ly-24,s:'-'+Math.round(h-pl.hp),l:1,c:'#ff7060'});puff(pl.x,roadTop(pl.x)+e.ly-2,10,'#8a86a8',50);for(let i=0;i<8;i++)bleed(pl)}}
else if(e.ph==='slide'){go(e.vx);e.vx-=Math.sign(e.vx)*Math.min(Math.abs(e.vx),430*dt);if(Math.random()<dt*40)P.push({x:pl.x-f*8,y:roadTop(pl.x)+e.ly-2,vx:e.vx*.3,vy:-14*Math.random(),g:0,l:.5,m:.5,s0:2,s1:4,c:'#6a6890',a:.4});if(Math.abs(e.vx)<4){e.ph='lie';e.t=0}}
else if(e.ph==='lie'){if(e.t>(e.dm?.6:1)){e.ph='crawl';e.t=0;msg='Crawl with A D W S';msgT=2.4}}
else if(e.ph==='crawl'){// anywhere you like: over the road, up the kerb, along the pavement; crates and cars are in the way
const x0=pl.x,d0=DZM+e.ly;{const a=Math.min(1,dt*12);e.wx=(e.wx||0)+(ix*15-(e.wx||0))*a;e.wz=(e.wz||0)+(iy*11-(e.wz||0))*a;const v=Math.hypot(e.wx,e.wz*1.3);if(ix)e.f=ix>0?1:-1;if(v>2){e.cy+=dt*v*.72;go(e.wx);e.ly=clamp(e.ly+e.wz*dt,hillX(pl.x)?1.5:-DZM+1,RDM-DZM);if(Math.random()<dt*3)bleed(pl)}}
if(e.ly>0)for(const c of allCars()){const ox=carHL(c)+10-Math.abs(pl.x-c.x),oy=carHW(c)+4-Math.abs(e.ly-c.ly);if(ox<=0||oy<=0)continue;if(ox<oy*2.2)pl.x+=(pl.x<c.x?-1:1)*Math.min(ox,60*dt);else e.ly=clamp(e.ly+(e.ly<c.ly?-1:1)*Math.min(oy,40*dt),1.5,RDM-DZM)}
pl.dz=DZM+e.ly;if(d0>DZM&&pl.dz<=DZM+1.2&&kerbBlock())pl.dz=DZM+1.2;solidPl(x0,d0,1);e.ly=pl.dz-DZM;if(e.t>=3){e.ph='up';e.t=0}}
else if(e.t>.85){pl.ej=null;standOn(pl.x,e.ly);pl.limp=e.lim||20;msg='You are limping';msgT=1.8;return}
pl.dz=DZM+e.ly;pl.y=(e.ly>0?roadTop(pl.x)+e.ly:gAt(pl.x)+pl.dz)-1-e.z}
//@ drawEj 18me9sf
function drawEj(){const e=pl.ej;pl.face=e.f;const x=Math.round(pl.x-camX),y=Math.round(pl.y-camY);g.globalAlpha=.4;R(g,x-9,Math.round(roadTop(pl.x)+e.ly-camY)-1,18,2,'#000');g.globalAlpha=1;
if(e.ph!=='fly'){drawPlayer();return}g.save();g.translate(x,y-7);g.rotate(Math.round(e.rot/(Math.PI/12))*Math.PI/12);g.translate(-x,-(y-7));drawPlayer();g.restore()}
//@ bloodPool 1o1mcuv
function bloodPool(o,tt,a){const S=shotOf(o),t0=S.q.thud+.15;if(tt<=t0)return;const sx=Math.round(o.x+shotX(o)-camX),sy=Math.round(o.y-camY),r=Math.min(20,4+(tt-t0)*2.4)|0;g.globalAlpha=.8*a;for(let dy=-1;dy<=1;dy++){const hw=Math.round(r*Math.sqrt(1-(dy/1.7)**2));R(g,sx+o.face*S.q.lie*S.q.pool-hw,sy-1+dy,hw*2+1,1,dy<0?'#7a1010':'#5a0808')}g.globalAlpha=1}
//@ thudCheck w16jn2
function thudCheck(o,tt,at){const S=o.dead||o.dying>0?shotOf(o):null;if(tt>=(S?S.q.thud:at)&&!o.thud){o.thud=1;puff(o.x+(S?shotX(o)+o.face*S.q.lie*8:-o.face*8),o.y-2,9,'#8a88a0',55)}}
//@ stars 1url9sk
function stars(o){for(let i=0;i<3;i++){const a=t*4+i*2.1;R(g,Math.round(o.x-camX-o.face*9+Math.cos(a)*7),Math.round(o.y-camY-22+Math.sin(a)*2),2,2,i?'#38e8ff':'#ff4cc0')}}
