// The rebel fighters of the opening scene: look, flight, attack runs, going down. Keep the "//@" lines as they are.
//@ REBT gt6brg
const REBT={hp:60,speed:235,turn:2.5,dmg:6,range:430,burst:4,gap:.09,rest:1.1,guns:[[25,5],[25,-2]],engine:[-34,0]};
//@ REBP gidarq
const REBP=[['#ff8a30','#ffd98a',['#e6cfa4','#bb9a70','#8f6e4e','#684e3a','#45352b','#251d1b']],['#ff8a30','#ffd98a',['#d2d0b0','#a3a17c','#79785a','#575641','#3c3b30','#22211d']],['#ff8a30','#ffd98a',['#e0b494','#b57f5f','#8a5a42','#643f32','#432c27','#241a19']]].map(([nc,nc2,ramp])=>palFill({nc,nc2,ramp}));
//@ paintRebel 1cam3hs
function paintRebel(c,P,o,k){const {Q,L,hull,blade,can,intake,jnoz,eye}=k,rp=P.ramp,OL='#07070f',v=o.reb-1,st='#c8402c',m=['#7c8494','#5a6072','#40465a'];
// a stubby home-built jet: forward-swept wing, big open engine, plates that do not match
blade([[-2,-3],[8,-11],[0,-12],[-16,-4]],4,P.nc,1,2);blade([[-20,-4],[-28,-12],[-33,-12],[-31,-3]],4,P.nc,1,2);
hull([[-32,-4],[-22,-6],[-6,-7],[8,-6],[18,-4],[25,-2],[28,0]],[[-32,4],[-20,6],[-4,7],[12,6],[22,5],[28,3]],8);if(o.open){Q(-3,-9,19,4,OL);Q(-2,-8,17,2,'#2a1810');Q(-1,-8,5,3,'#4a4e70');Q(15,-10,1,4,m[0])}else can(-2,17,-6,8);
blade([[-15,-5],[-24,-19],[-32,-19],[-32,-3]],2,P.nc,1,2);for(let i=0;i<4;i++)L(-21-i,-14+i-1,-31,-14+i-1,st);
const plate=(x,y,w,h,q)=>{Q(x,y,w,h,m[q]);Q(x,y,w,1,m[Math.max(0,q-1)]);Q(x,y+h,w,1,OL);Q(x+w,y,1,h+1,OL);Q(x,y,1,1,'#c8ccd8');Q(x+w-1,y+h-1,1,1,OL)};plate(...[[-19,-3,7,4,0],[-27,-3,6,5,1],[10,-3,6,4,0]][v]);plate(...[[14,1,5,3,1],[-12,-5,6,4,0],[-22,-2,8,4,1]][v]);
for(let i=0;i<3;i++){Q(-29+i*3,-1+(v===1?3:0),2,3,OL);Q(-28+i*3,0+(v===1?3:0),1,1,P.nc)}intake(4,0,14,5);
Q(20,-4,4,8,st);Q(20,-4,4,1,'#f07a5a');Q(20,3,4,1,'#7a2018');Q(27,0,2,3,rp[1]);
{const w=[[-14,4],[3,11],[-5,12],[-23,4]];blade(w,2,P.nc,1,2);L(-13,5,2,11,rp[0]);L(-4,8,-10,9,st);L(-4,9,-11,10,st)}
Q(6,6,17,3,OL);Q(6,7,16,1,m[1]);Q(23,6,3,2,m[0]);Q(9,8,6,3,OL);Q(10,8,4,2,m[2]);jnoz(-33,0,3);L(-31,-5,-24,-7,m[0]);eye(24,-1);
if(o.hit>0){c.globalCompositeOperation='source-atop';c.globalAlpha=.7;c.fillStyle='#ffffff';c.fillRect(0,0,96,56);c.globalAlpha=1;c.globalCompositeOperation='source-over'}}
//@ REBC 1ccrwzz
const REBC={},rebPic=(v,hit,open=0)=>REBC[v+'|'+hit+open]=REBC[v+'|'+hit+open]||(()=>{const c=document.createElement('canvas');c.width=96;c.height=56;paintPlane(c.getContext('2d'),REBP[v],{reb:v+1,fly:1,pv:40,pilot:1,hit,open});return c})();
//@ REB 1rmzfmd
const REB=[];
//@ spawnRebel hlrij3
function spawnRebel(x,y,a,z=1,tgt=null){const v=REB.n=((REB.n||0)+1)%3,r={x,y,vx:0,vy:0,a,sy:Math.cos(a)<0?-1:1,v,z,tgt,hp:REBT.hp,st:'in',tm:0,cd:.4+Math.random(),n:0,hit:0,dead:0,side:Math.random()<.5?-1:1,off:Math.random()*6.28,spd:.9+Math.random()*.25};REB.push(r);return r}
//@/
// ship = the airship they swarm (its movement carries them along), man = who the fighters without a target of their own go for, shoot(shot) = adds a shot
//@ updRebels j8huc6
function updRebels(dt,ship,man,shoot){for(let i=REB.length;i--;){const r=REB[i];r.hit=Math.max(0,r.hit-dt);
if(r.dead){r.dead+=dt;r.vy+=230*dt;r.x+=r.vx*dt;r.y+=r.vy*dt;r.a+=r.spin*dt;if(Math.random()<dt*55)P.push({x:r.x,y:r.y,vx:(Math.random()-.5)*16,vy:-12,g:0,l:1.7,m:1.7,s0:3,s1:9,c:Math.random()<.5?'#2a2632':'#4a4450',a:.65});if(Math.random()<dt*45)P.push({x:r.x,y:r.y,vx:r.vx*.5+(Math.random()-.5)*40,vy:r.vy*.5-20,g:0,l:.35,m:.35,s0:3,s1:1,c:Math.random()<.5?'#ff8a30':'#ffd070',a:1,add:1});
const on=r.z>0&&r.dead>.25&&inWarship(ship,r.x,r.y);if(r.dead>r.end||on){boom(r.x,r.y,on?1.3:1);planeDebris(r.x,r.y,r.vx,r.vy,REBP[r.v],0);if(on)hitWarship(ship,r.x,r.y,30);REB.splice(i,1)}continue}
const T0=r.tgt?warAt(ship,r.tgt):man;if(!T0)continue;const dx=T0.x-r.x,dy=T0.y-r.y,d=Math.hypot(dx,dy),aim=Math.atan2(dy,dx);let to=aim;r.tm-=dt;
if(r.st==='in'){if(d<105||d<200&&Math.abs(angD(aim,r.a))>1.4){r.st='out';r.tm=1.1+Math.random()*1.1;r.side=r.y<T0.y-10||!r.tgt?-1:Math.random()<.5?-1:1;r.up=r.tgt?.35+Math.random()*.6:.4+Math.random()*.95}}else{const f=Math.cos(r.a)>=0?1:-1;to=f>0?r.side*r.up:Math.PI-r.side*r.up;if(r.tm<=0&&d>210||d>620){r.st='in';if(r.tgt&&r.pick)r.tgt=r.pick()}}
to+=Math.sin(t*1.7+r.off)*.16;for(const q of REB)if(q!==r&&!q.dead&&q.z===r.z){const e=Math.hypot(q.x-r.x,q.y-r.y);if(e<46)to+=(angD(Math.atan2(q.y-r.y,q.x-r.x),r.a)>0?-1:1)*.7}
// those who hunt the player stay above the deck
if(!r.tgt&&r.y>T0.y-(d<170?52:14)&&Math.abs(r.x-ship.x)<WSP.w/2+260)to=Math.cos(r.a)>=0?-.6:Math.PI+.6;
const tu=clamp(angD(to,r.a),-REBT.turn*dt,REBT.turn*dt);r.a+=tu;const sp=REBT.speed*r.spd*(r.st==='out'?1.15:1);r.vx=ship.vx+Math.cos(r.a)*sp;r.vy=ship.vy+Math.sin(r.a)*sp;r.x+=r.vx*dt;r.y+=r.vy*dt;r.sy+=((Math.cos(r.a)>=0?1:-1)-r.sy)*Math.min(1,dt*7);
if(r.hp<REBT.hp*.5&&Math.random()<dt*18)P.push({x:r.x,y:r.y,vx:ship.vx,vy:-10,g:0,l:.9,m:.9,s0:2,s1:5,c:'#4a4450',a:.5});
r.cd-=dt;if(r.cd<=0&&(r.n>0||r.st==='in'&&d<REBT.range&&Math.abs(angD(aim,r.a))<.22)){if(r.n<=0)r.n=REBT.burst;r.n--;r.cd=r.n?REBT.gap:REBT.rest;const q=REBT.guns[r.n%2],o=rebAt(r,q),b=(Math.abs(angD(aim,r.a))<.22?aim:r.a)+(Math.random()-.5)*.13;shoot({x:o.x,y:o.y,vx:Math.cos(b)*640+ship.vx,vy:Math.sin(b)*640,l:1.1,dmg:REBT.dmg,c:'#ff8a30',c2:'#ffd070',z:r.z,reb:1})}}}
//@ rebAt pel987
function rebAt(r,q){const c=Math.cos(r.a),s=Math.sin(r.a),y=q[1]*(r.sy<0?-1:1);return{x:r.x+q[0]*c-y*s,y:r.y+q[0]*s+y*c}}
//@ hitRebel bibonv
function hitRebel(b){for(const r of REB){if(r.dead||r.z!==(b.z||1))continue;const dx=b.x-r.x,dy=b.y-r.y,c=Math.cos(r.a),s=Math.sin(r.a),u=dx*c+dy*s,v=-dx*s+dy*c;if(Math.abs(u)>32||Math.abs(v)>11)continue;r.hp-=b.dmg;r.hit=.1;sparks(b.x,b.y,b);if(r.hp<=0){r.dead=.001;r.end=.9+Math.random()*.9;r.spin=(Math.random()<.5?-1:1)*(1.5+Math.random()*4);boom(r.x,r.y,.6)}return r}return null}
//@ throwPilot new
// the cockpit of a fighter that was hit flies open; returns where the pilot leaves it and how fast. at = [x, y] he should land on, s = after how many seconds
function throwPilot(r,at,s=1.1,grav=420){const o=rebAt(r,[6,-10]);r.open=1;for(let i=0;i<7;i++)DEB.push({x:o.x,y:o.y,vx:r.vx*.5+(Math.random()-.5)*160,vy:-90-Math.random()*150,r:Math.random()*6,vr:(Math.random()-.5)*20,img:PIX(i?3:9,i?2:4,'#5ab4d8','#c8f6ff'),ox:2,oy:1,l:5,rest:0});puff(o.x,o.y,6,'#e8e8f0',60);return at?{x:o.x,y:o.y,vx:(at[0]-o.x)/s,vy:(at[1]-o.y)/s-grav*s/2}:{x:o.x,y:o.y,vx:r.vx*.6,vy:-170}}
//@ drawRebels 1a4jvv2
function drawRebels(z){for(const r of REB){if(r.z!==z||!vis2(r.x,r.y,80))continue;const X=Math.round(r.x-camX),Y=Math.round(r.y-camY);if(!r.dead){const e=rebAt(r,[REBT.engine[0]-3,0]);drawJet(e.x-camX,e.y-camY,r.a+Math.PI,26,5,r.st==='out'?.9:.6)}
g.save();g.translate(X,Y);g.rotate(r.a);g.scale(1,Math.abs(r.sy)<.15?.15:r.sy);g.drawImage(rebPic(r.v,r.hit>0?1:0,r.open||0),-48,-28);g.restore()}}
