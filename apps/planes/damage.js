// Hits, water, sinking, explosions, pieces. Keep the "//@" lines as they are.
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
if(s.t>30){resetPlane();if(!pl.plane){msg='A new plane is ready at the fishing village or the airport desk';msgT=2}}
const gm=loc(10,7);p.gx=gm.x;p.gy=gm.y}
//@ explodePlane 630bmw
function explodePlane(){const p=plane,x=p.x,y=p.y;boom(x,y,1.6);boom(x+(Math.random()-.5)*20,y-6,.8);planeDebris(x,y,p.vx,p.vy,PLP,1);
p.dead=25;if(pl.plane){pl.plane=false;pl.x=x;pl.face=p.dir;const gy=gAt(x);pl.y=gy;pl.vx=0;pl.vy=0;pl.ground=true;pl.glide=false;pl.ko=0;pl.cover=null;pl.hp=0;pl.dying=2.2;pl.thud=0;dropDebris(pl,null,0,2.2);for(let i=0;i<14;i++)bleed(pl);msg='SHOT DOWN';msgT=2.4}else{msg='Your plane went down';msgT=2.4}}
