// Damage zones, ricochets, sparks, what stops a bullet. Keep the "//@" lines as they are.
//@ coverHit 1g6356i
function coverHit(b){ricochet(b,0,[-Math.sign(b.vx)||1,0]);for(let i=0;i<4;i++)P.push({x:b.x,y:b.y,vx:-Math.sign(b.vx)*(20+Math.random()*70),vy:-30-Math.random()*60,g:380,l:.4,m:.4,s0:1,s1:1,c:i%2?'#6a6c92':'#3c3d56',a:1})}
//@ losBlocked 1fqa3ls
function losBlocked(c){if(!palVis(c))return true;const x0=c.x,y0=c.y-21,x1=pl.x,y1=pl.y-(pl.duck?14:29),n=Math.ceil(Math.hypot(x1-x0,y1-y0)/6);for(let i=1;i<n;i++){const k=i/n,qx=x0+(x1-x0)*k,qy=y0+(y1-y0)*k;if(losT(Math.floor(qx/T),Math.floor(qy/T)))return true}return boxBlocks(c)||carBlocks(c)}
//@ ZM 1vth2z4
const ZM={head:2,body:1,legs:.5};
//@ zoneOf 2b67b0
function zoneOf(o,bx,by){if(o.ko>0){const d=(bx-o.x)*-o.face;return d>5?'head':d<-3?'legs':'body'}const drop=o.slide>0?11:o.duck||o.cover?8:0;return by<o.y-23+drop?'head':by>=o.y-13+drop*.6?'legs':'body'}
//@ hitCop 1qoj50s
function hitCop(c,b,crr=.1){if(c.hu)huAnger(c);else if(c.cg){castleW=18;for(const o of CG)if(!o.dead&&Math.abs(o.x-c.x)<520)o.hostile=true}else if(!c.bandit&&(!c.civ||t-HLD<1||witness(c)))crime(c.civ?6:9,24);if(b.vx!==undefined)c.hb={h:c.y-b.y,vx:b.vx,vy:b.vy,t};const z=zoneOf(c,b.x,b.y),cr=Math.random()<crr,dm=Math.max(1,Math.round((b.dmg||10)*(cr?2:1)*ZM[z]));c.hp-=dm;c.hurt=.15;if(z==='legs')c.slow=5;TX.push({x:c.x+6,y:c.y-39,s:'-'+dm,l:.8,c:z==='head'?'#ff6040':z==='legs'?'#c0b090':'#ffe0a0'});if(cr)TX.push({x:c.x,y:c.y-44,s:c.hp>0?'CRITICAL KO!':'CRIT!',l:1.2,c:'#ffd040'});if(cr&&c.hp>0){c.ko=2;c.thud=0}for(let k=0;k<5;k++)P.push({x:b.x,y:b.y,vx:(Math.random()-.5)*70,vy:-30-Math.random()*50,g:320,l:.5,m:.5,s0:2,s1:2,c:'#a01818',a:1});
if(!c.cg)for(const o of COPS)if(!o.dead&&Math.abs(o.x-c.x)<(o.sn||c.sn?480:260)){if(!o.hostile)o.cd=.35+Math.random()*1;o.hostile=true}
if(c.hp<=0){if(!c.cg&&!c.bandit){c.mur=1;c.found=0;if(!c.civ||t-HLD<1||witness(c))crime(c.civ?9:15)}c.dead=true;c.dt=0;c.thud=0;c.ko=0;dropDebris(c,null,c.civ?0:(c.hu?WEAP.hunt.grid:c.sn?WEAP.rifle.grid:WEAP.pistol.grid),29);c.hostile=false;c.ang=0}}
//@ RIB 1u80uvt
const RIB=[];
//@ ricochet r6kj0a
function ricochet(b,_s,N){const sp=Math.hypot(b.vx,b.vy)||1,ux=b.vx/sp,uy=b.vy/sp,til=tAt(b.x,b.y)===1,S=(x,y)=>til?tAt(x,y)===1:solidT(O(Math.floor(x/T),Math.floor(y/T)));let x=b.x,y=b.y,nx=0,ny=0;
if(N){nx=N[0];ny=N[1]}else{let d=0;while(d<16&&S(x,y)){x-=ux;y-=uy;d++}if(d<16){const sx=S(x+ux*1.5,y),sy=S(x,y+uy*1.5);if(sy&&!sx)ny=-Math.sign(uy);else if(sx&&!sy)nx=-Math.sign(ux);else if(Math.abs(ux)>Math.abs(uy))nx=-Math.sign(ux);else ny=-Math.sign(uy)}else{x=b.x;y=b.y;nx=-ux;ny=-uy}}
const into=clamp(-(ux*nx+uy*ny),0,1),tx=ux+nx*into,ty=uy+ny*into,gz=1-into,V=Math.min(560,sp*.62)*(b.uw?.2:1),n=Math.round(9+gz*9+Math.min(6,(b.dmg||10)/12));
FL.push({x,y,a:0,l:.05,hit:1});if(!LGT.some(q=>q.w&&Math.abs(q.x-x)<30&&Math.abs(q.y-y)<20))LGT.push({x,y,r:22+gz*6,c:'#ff5a10',l:.08,m:.08,w:3});
for(let i=0;i<n;i++){const fwd=(.35+Math.random()*.75)*V,up=(.04+Math.random()*Math.random()*(.3+into*.75))*V,side=(Math.random()-.5)*V*(.12+into*1.1);spark(x+nx,y+ny,tx*fwd+nx*up-ny*side,ty*fwd+ny*up+nx*side,.12+Math.random()*Math.random()*.62)}
for(let i=0;i<3;i++)P.push({x,y,vx:nx*(14+Math.random()*26)+tx*30+(Math.random()-.5)*16,vy:ny*(14+Math.random()*26)+ty*20+(Math.random()-.5)*10,g:-6,l:.35+Math.random()*.3,m:.65,s0:1,s1:4,c:'#8f8a98',a:.32});
if(!b.uw&&Math.random()<(into<.62?.92:into<.87?.45:.12)){// the bullet itself skips off, a little flatter than it came in and slower
const o=into*(.45+Math.random()*.4),q=Math.sqrt(Math.max(.05,1-o*o)),tl=Math.hypot(tx,ty)||1,a=Math.atan2(ty/tl*q+ny*o,tx/tl*q+nx*o)+(Math.random()-.5)*.14,v=sp*(.72-into*.3);RIB.push({x:x+nx*2,y:y+ny*2,vx:Math.cos(a)*v,vy:Math.sin(a)*v,l:.16+Math.random()*.16,m:.32});if(RIB.length>40)RIB.shift()}}
//@ ribStep 18scp1h
function ribStep(dt){for(let i=RIB.length-1;i>=0;i--){const b=RIB[i];ZO=b.dz||0;b.vy+=260*dt;b.vx*=1-.9*dt;const nx=b.x+b.vx*dt*BSP,ny=b.y+b.vy*dt*BSP;b.l-=dt;if(b.l<=0||tAt(nx,ny)){if(b.l>0&&tAt(nx,ny)===1)for(let j=0;j<5;j++)spark(b.x,b.y,-b.vx*Math.random()*.25+(Math.random()-.5)*90,-Math.random()*110,.1+Math.random()*.25);RIB.splice(i,1);continue}b.x=nx;b.y=ny}ZO=0}
//@ drawRib 5x9e44
function drawRib(b){const v=Math.hypot(b.vx,b.vy)||1,ux=b.vx/v,uy=b.vy/v,x=b.x-camX,y=b.y+(b.dz||0)-camY,k=Math.min(1,b.l/b.m*1.6),L=Math.round(clamp(v*.026,5,17));for(let i=0;i<L;i++){g.globalAlpha=k*(1-i/L*.9);R(g,Math.round(x-ux*i),Math.round(y-uy*i),1,1,TRC[Math.min(7,1+Math.floor(i/L*7))])}g.globalAlpha=1;glow(x,y,4,'#ff7a28',.5*k)}
//@ sparks v15fvr
function sparks(x,y,b){const sp=b?Math.hypot(b.vx,b.vy)||1:1,a0=b?Math.atan2(-b.vy/sp-.25,-b.vx/sp):-Math.PI/2;for(let i=0;i<11;i++){const a=a0+(Math.random()+Math.random()-1)*(b?1.15:1.9),v=70+Math.random()*Math.random()*330;spark(x,y,Math.cos(a)*v,Math.sin(a)*v,.12+Math.random()*Math.random()*.5)}puff(x,y,2,'#8f8a98',22);FL.push({x,y,a:0,l:.05,hit:1})}
//@ bulWater 1kuq933
function bulWater(b,dt){if(tAt(b.x,b.y)!==3)return false;
if(!b.uw){b.uw=1;b.sp0=Math.hypot(b.vx,b.vy)||1;b.d0=b.dmg||10;const top=waterTop(b.x,b.y);if(b.y-top<24){splash(b.x,top,.22);for(let i=0;i<5;i++)BUBS.push({x:b.x+(Math.random()-.5)*4,y:top+2+Math.random()*8,r:.6+Math.random()*1.4,vy:-12-Math.random()*14,ph:Math.random()*6,l:2})}}
const k=Math.exp(-6.5*dt*BSP);b.vx*=k;b.vy=b.vy*k+26*dt*BSP;const sp=Math.hypot(b.vx,b.vy);b.dmg=Math.max(1,Math.round(b.d0*Math.min(1,sp/b.sp0)));
if(Math.random()<dt*BSP*110)BUBS.push({x:b.x+(Math.random()-.5)*2,y:b.y+(Math.random()-.5)*2,r:.4+Math.random()*.9,vy:-8-Math.random()*12,ph:Math.random()*6,l:1.4+Math.random()});
if(sp<38){for(let i=0;i<4;i++)BUBS.push({x:b.x+(Math.random()-.5)*3,y:b.y,r:.5+Math.random(),vy:-10-Math.random()*10,ph:Math.random()*6,l:2});return true}return false}
//@ npcDmg nha0zf
function npcDmg(c,dm,x,y){if(c.dead)return;c.hp-=dm;c.hurt=.15;TX.push({x:c.x+6,y:c.y-39,s:'-'+dm,l:.8,c:'#ffe0a0'});for(let k=0;k<4;k++)P.push({x,y,vx:(Math.random()-.5)*70,vy:-30-Math.random()*50,g:320,l:.5,m:.5,s0:2,s1:2,c:'#a01818',a:1});
if(c.hp<=0){c.dead=true;c.dt=0;c.thud=0;c.ko=0;dropDebris(c,null,c.sn?WEAP.rifle.grid:WEAP.pistol.grid,29);c.hostile=false;c.ang=0}}
