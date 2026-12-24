// A rebel thrown out of his burning plane: tumbles, smashes onto the deck, gets up and shoots. Keep the "//@" lines as they are.
//@ RBQ new
// poses, the same 11 numbers as POSE in poses.js
const RBQ={flail:[0,-.25,-.35,1.2,.9,-.7,1.1,2.7,.5,-1.9,-.4],flail2:[0,.15,-.5,-.5,1.3,1.3,.8,-1.6,-.5,2.5,.6],smash:[0,1.62,.3,-1.1,.9,-1.3,1.3,1.1,.2,-2.2,-.2],bounce:[5,1.35,-.5,-1.9,.5,-1.5,1,1.9,.3,-1.6,-.3],flat:[0,1.54,.02,-1.52,.08,-1.62,.35,.75,.1,-2.3,0],
stir:[0,1.46,-.35,-1.45,.15,-1.3,.9,.1,1.7,-.3,1.7],push:[0,1.16,-.55,-1.05,.2,-.7,1.35,-.55,.25,-.75,.2],fours:[0,1.12,-.3,.15,1.72,-.1,1.6,-.6,.1,-.7,.1],knee:[0,.42,.2,1.35,1.5,-.12,1.62,.25,.7,.1,.3],shake:[0,.34,-.3,1.35,1.5,-.12,1.62,-.2,.5,.1,.3]};
//@ RBK new
// after the hit on the deck: [second, pose]
const RBK=[[0,'smash'],[.1,'bounce'],[.27,'flat'],[1.25,'flat'],[1.6,'stir'],[2.05,'push'],[2.5,'fours'],[2.95,'knee'],[3.2,'shake'],[3.45,'knee']];
//@ rebThrow new
// o = a body (x, y, face, L = look), thrown from x, y; lands at "to" after "secs". floor = height of the ground, a number or x => height for a slope
function rebThrow(o,x,y,to,floor,secs=1.1){const g0=430,f=Math.sign(to-x)||1,fl=typeof floor==='function'?floor:()=>floor;floor=fl(to);Object.assign(o,{x,y,face:f,dead:0,ko:0,vx:0,vy:0,rp:null,sf:null,hk:null,duck:false,ground:false,rotA:0,kick:0,bound:0,ang:f>0?.05:Math.PI-.05,fly:{t:0,T:secs,ph:'air',vx:(to-x)/secs,vy:(floor-y)/secs-g0*secs/2,g:g0,floor,fl,n:Math.max(1,Math.round(secs*1.1)),cd:.7,b:3},act:{a:RBQ.flail,b:RBQ.flail2,u:0}})}
//@ rebTick new
// f(name): 'thud' hits the deck, 'up' on his feet with the gun out, 'shot' (add the bullet at o.mzp, angle o.ang). tx, ty = what he aims at
function rebTick(o,dt,tx,ty,f=()=>{}){const q=o.fly;if(!q)return;if(o.dead){o.act=null;o.fly=null;o.rotA=0;return}q.t+=dt;if(q.ph!=='air')o.y=q.floor=q.fl(o.x);const blood=(n,v,up)=>{for(let i=0;i<n;i++)P.push({x:o.x+o.face*6+(Math.random()-.5)*16,y:q.floor-3,vx:o.face*(Math.random()*1.4-.4)*v,vy:-Math.random()*up,g:330,l:.4+Math.random()*.3,m:.7,s0:2,s1:1,c:i%2?'#a01818':'#7a1010',a:1})};
if(q.ph==='air'){o.x+=q.vx*dt;q.vy+=q.g*dt;o.y=Math.min(q.floor,o.y+q.vy*dt);const u=Math.min(1,q.t/q.T);o.act.u=(1-Math.cos(q.t*15))/2;o.rotA=(u-1)*Math.PI*2*q.n+1.35*u*u;
if(Math.random()<dt*34)P.push({x:o.x+(Math.random()-.5)*8,y:o.y-14,vx:q.vx*.2,vy:-10,g:-12,l:.5,m:.5,s0:2,s1:5,c:Math.random()<.4?'#ff8a2a':'#4a4458',a:.5});
if(q.t>=q.T){q.ph='down';q.t=0;o.y=q.floor;o.rotA=0;o.ground=true;o.rp=RBQ.smash.slice();puff(o.x,q.floor-2,16,'#8a88a0',95);blood(22,85,110);for(let i=0;i<10;i++)spark(o.x,q.floor-2,(Math.random()-.5)*240,-Math.random()*130,.2+Math.random()*.3);for(let i=0;i<9;i++)P.push({x:o.x+o.face*(i*3-4),y:q.fl(o.x+o.face*(i*3-4))-.5,vx:0,vy:0,g:0,l:7,m:7,s0:2+i%2,s1:2,c:'#6a0c10',a:.9});f('thud',o)}return}
if(q.ph==='down'){const K=RBK;let i=0;while(i<K.length-1&&q.t>=K[i+1][0])i++;const n=Math.min(i+1,K.length-1),u=n>i?(q.t-K[i][0])/(K[n][0]-K[i][0]):0;o.act.a=RBQ[K[i][1]];o.act.b=RBQ[K[n][1]];o.act.u=u*u*(3-2*u);
// slides on in the direction he came from
const v=q.vx*.75*Math.exp(-q.t*5);o.x+=v*dt;o.y=q.floor=q.fl(o.x);if(Math.abs(v)>12&&Math.random()<dt*50)P.push({x:o.x-o.face*8,y:q.floor-2,vx:v*.2,vy:-12*Math.random(),g:0,l:.5,m:.5,s0:2,s1:4,c:'#6a6890',a:.4});if(q.t>=.27&&!q.b2){q.b2=1;puff(o.x,q.floor-2,7,'#8a88a0',50);blood(6,40,50)}
if(q.t>=K[K.length-1][0]){q.ph='up';q.t=0;o.act=null;o.duck=true;o.rest=o.noArm=0;f('up',o)}return}
// on his feet: first crouched, then standing. Three shots, a pause
if(q.t>1.9)o.duck=false;const dx=tx-o.x,dy=ty-(o.y-(o.duck?13:21)),to=Math.atan2(dy,dx);o.face=dx>=0?1:-1;const d=Math.atan2(Math.sin(to-o.ang),Math.cos(to-o.ang));o.ang+=d*Math.min(1,dt*9);o.kick=Math.max(0,(o.kick||0)-dt*8);
if((q.cd-=dt)<=0&&Math.abs(d)<.3&&o.mzp){o.kick=1;q.cd=--q.b>0?.17:.9+Math.random()*.6;if(q.b<=0)q.b=3;FL.push({x:o.mzp.x,y:o.mzp.y,a:o.ang,sp:620,pw:1,l:.07});f('shot',o)}}
