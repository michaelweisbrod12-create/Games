// Things on the ground: Q drops what you hold, E picks it up, trash cans, and the tier glow around guns. Keep the "//@" lines as they are.
//@ GND 1k9932z
const GND=[],gKey=()=>inside||(inPal?'palace':0),itN=it=>(isGun(it)?GTR[tierOf(it)].name+' ':'')+WEAP[it.id].name+(it.n>1?' x'+it.n:'');
//@ gndNear 4hruoe
const gndNear=()=>{if(pl.car||pl.plane||pl.dr||pl.trn||pl.dying>0||pl.u>0||SC.on)return null;const k=gKey();let b=null,bd=27;for(const q of GND){const d=Math.abs(q.x-pl.x);if(q.in===k&&q.rest&&d<bd&&Math.abs(q.y-pl.y)<22&&(k||Math.abs(q.dz-pl.dz)<11)){b=q;bd=d}}return b};
//@ canNear 1uoughd
const canNear=()=>inside||inPal||pl.car||pl.plane||pl.u>0||pl.dr?null:OBS.find(o=>o.k==='can'&&Math.abs((o.x0+o.x1)/2-pl.x)<24&&Math.abs(pl.y-GY*T)<30&&pl.dz<=DZM+6);
//@ dropHeld eam8sb
function dropHeld(){const it=HB[sel];if(!it||paused||LOAD||AT||pl.car||pl.plane||pl.dr||pl.dc||pl.trn||pl.wk||pl.ej||pl.climb||pl.detained||pl.ko>0||pl.dying>0||chestOpen||shopOpen||wsOpen||aptUI||SC.on)return;
if(tAt(pl.x,pl.y-8)===3){msg='Not in the water, it would sink';msgT=1.6;return}
const c=canNear();pl.reloading=0;HB[sel]=null;pl.kick=0;
if(c){const x=(c.x0+c.x1)/2,y=GY*T-24;GND.push({...it,x:pl.x+pl.face*6,y:pl.y-16,dz:c.dz,in:0,rest:0,bin:.42,b0:pl.x+pl.face*6,b1:x,h0:pl.y-16,h1:y,o:c});c.op=.75;pl.face=x>=pl.x?1:-1;msg='Threw away: '+itN(it);msgT=1.8;return}
const k=gKey(),f=k?0:pl.face*12,dz=k||pl.u>0?0:clamp(pl.dz+3,0,nearEdge(curSec)-4);GND.push({...it,x:pl.x+f*.5,y:pl.y-14,vx:f*3.2,vy:-60,dz,in:k,rest:0,gy:pl.ground?pl.y:null,bin:0});if(GND.length>60)GND.shift();msg='Dropped: '+itN(it);msgT=1.4}
//@ takeGnd 1d6xp1z
function takeGnd(q){const it={id:q.id,n:q.n};for(const k of ['att','mag','parts','tier'])if(q[k]!==undefined)it[k]=q[k];if(addTo(HB,it)){GND.splice(GND.indexOf(q),1);msg='Picked up: '+itN(q);msgT=1.4}else{q.n=it.n;msg='No room in your bag';msgT=1.6}}
//@ gndTick 1181tmb
function gndTick(dt){for(const o of OBS)if(o.op>0)o.op-=dt;for(let i=GND.length-1;i>=0;i--){const q=GND[i];if(q.bin>0){q.bin-=dt;const k=1-Math.max(0,q.bin)/.42;q.x=q.b0+(q.b1-q.b0)*k;q.y=q.h0+(q.h1-q.h0)*k-Math.sin(k*Math.PI)*22;if(q.bin<=0){for(let j=0;j<6;j++)P.push({x:q.b1+(Math.random()-.5)*8,y:q.h1+q.dz,vx:(Math.random()-.5)*40,vy:-30-Math.random()*30,g:260,l:.4,m:.4,s0:1,s1:1,c:j%2?'#6a72a8':'#38e8ff',a:1});q.o.op=.35;GND.splice(i,1)}continue}
if(q.l!==undefined&&(q.l-=dt)<=0){GND.splice(i,1);continue}if(q.rest)continue;if(q.vr)q.r+=q.vr*dt;q.vy+=420*dt;q.x+=q.vx*dt;const ny=q.y+q.vy*dt,f=q.gy??null;if(SM()&&!q.in){if(ny>=gAt(q.x)){q.y=gAt(q.x);q.rest=1}else q.y=ny}else if(f!==null&&q.vy>0&&ny>=f){q.y=f;q.rest=1}else if(f===null&&q.vy>0){const k=tAt(q.x,ny+1);if(k===3){splash(q.x,ny,.5);GND.splice(i,1);continue}if(k===1||k===2){q.y=Math.floor((ny+1)/T)*T;q.rest=1}else q.y=ny;if(q.y>MH*T)GND.splice(i,1)}else q.y=ny}}
//@ drawGnd 1jek1mt
function drawGnd(){const k=gKey();for(const q of GND){if(q.in!==k||Math.abs(q.x-camX-VWz/2)>VWz/2+20)continue;const gun=isGun(q),gr=gun?gridFor(q):WEAP[q.id].grid,w=gr[0].length-6,h=gr.length,X=Math.round(q.x-camX),Y=Math.round(q.y+(k?0:q.dz)-camY);if(q.rest)shad(X,Y,Math.min(9,(w>>1)+3));if(gun){if(q.l<4&&(t*8|0)%2)continue;tierGlow(gunCanvas(gr),X,Y-(h>>1),tierOf(q),q.rest?0:q.r||0)}else drawIcon(q.id,X-(w>>1),Y-h,1);if(q.rest&&(t*1.3+q.x)%2<.16)R(g,X+(w>>1)-1,Y-h-1,1,1,'#ffffff')}}
//@ gndPrompt 4gewrs
function gndPrompt(){const q=gndNear();if(q){prompt='E  Pick up '+itN(q);return}const it=HB[sel],c=it&&canNear();if(c)prompt=(prompt?prompt+'     ':'')+'Q  Throw away '+itN(it)}
//@ gndPrompt+1 1sv7lyf
addEventListener('keydown',e=>{if(e.code==='KeyQ'&&!e.repeat&&!JAM&&!(nearPlane()&&OWNED.size>1&&Math.abs(plane.x-HANG)<40))dropHeld()});
