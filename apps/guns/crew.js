// The guns on the airship's back seen from outside, with a soldier on every one. New, not in the demo yet. Keep the "//@" lines as they are.
// C = cgMake(ship), ship = newWarship of Planes. Each step: cgStep(C, dt, foes, fire, tx, ty), foes = the planes to shoot at, tx, ty = the point the player aims at. Draw after drawWarship: cgDraw(C, look).
// cgTake(C, i) puts the player on gun i and shoves its soldier away, cgLeave(C) lets go. cgBlast(C, x, k) = an explosion on the ship at x. cgBusy(C) = the player is on a gun or thrown, so do not walk them.
//@ CGN 10q7v6
const CGN={spots:[330,450,560,1090,1270,1400],dmg:2,range:640,walk:70,near:26,throwR:58,first:7,every:[11,17]};
//@/
// the ship's back in the picture's own pixels: the roof with the deck, and the hull before and behind it
//@ CGR izoi1p
const CGR=[[498,96],[540,92],[622,74],[980,74],[1195,102],[1238,106]];
//@ cgFloor 1hlujoz
function cgFloor(s,x){const l=(x-s.x)*s.f+WSP.cx;return l<268||l>1500?null:s.y-WSP.cy+Math.round(l>=498&&l<=1238?itp(CGR,l):itp(WST,l))}
//@ cgMake 1eyatef
function cgMake(s,L=LKCREW){const C={s,sx:s.x,sy:s.y,man:-1,fly:null,rain:1,next:3,since:0,n:0,sh:[],sc:[]};
C.G=CGN.spots.map((l,i)=>{const x=s.x+(l-WSP.cx)*s.f,q=dgMake(x,cgFloor(s,x));q.a=-Math.PI/2+(i-2.5)*.3;return{q,L,st:'on',b:0,cd:.4+i*.3,aim:q.a,o:{x,y:q.y,vx:0,vy:0,face:1,ang:0,walk:0,ground:true,ko:0,ox:i*7,kick:0}}});return C}
//@ cgBusy 6qm1bx
const cgBusy=C=>C.man>=0||!!C.fly;
//@ cgNear 1rcbgfb
function cgNear(C){let b=-1,d=CGN.near;C.G.forEach((e,i)=>{const n=Math.abs(e.q.x-pl.x);if(n<d&&Math.abs(e.q.y-pl.y)<14){d=n;b=i}});return cgBusy(C)?-1:b}
//@ cgTake yu8wj6
function cgTake(C,i){const e=C.G[i];C.man=i;C.since=0;pl.vx=pl.vy=0;e.q.cd=.25;if(e.st!=='on')return;
// off you go: the soldier is shoved backwards over the deck
const o=e.o,d=e.q.f>0?-1:1;e.st='off';e.cd=.8;Object.assign(o,{face:-d,ko:1.95,vx:d*105,vy:-120,ground:false})}
//@ cgLeave 1n8yk9p
function cgLeave(C){const e=C.G[C.man];if(!e)return;C.man=-1;e.wait=.5;pl.y=e.q.y;pl.ground=true;pl.vy=0}
//@/
// everything on the deck that was thrown: flies, lands, lies there, gets up. True while it lasts
//@ cgFall d9kcod
function cgFall(C,o,dt){if(!(o.ko>0))return false;let y=cgFloor(C.s,o.x)??o.y;
if(!o.ground){o.ko=1.95;o.vy+=560*dt;o.x+=o.vx*dt;o.y+=o.vy*dt;const a=C.s.x-515,b=C.s.x+680;if(o.x<a||o.x>b){o.x=clamp(o.x,a,b);o.vx*=-.3}
// against the wall of the upper house: bounces back
const w=cgFloor(C.s,o.x);if(w!==null&&o.y>w+16){o.x-=o.vx*dt;o.vx*=-.35}else if(w!==null)y=w;if(o.vy>0&&o.y>=y){o.y=y;if(o.vy>190){o.vy*=-.28;o.vx*=.5;puff(o.x,y-1,6,'#8a88a0',50)}else{o.vy=0;o.ground=true;o.ko=1.35;puff(o.x,y-1,4,'#8a88a0',30)}}}
else{o.ko-=dt;o.vx*=Math.max(0,1-dt*7);o.x+=o.vx*dt;o.y=cgFloor(C.s,o.x)??y;if(o.ko<=0){o.ko=0;o.vx=0}}return true}
//@/
// the explosion: light, fire, smoke, a burnt spot. Whoever stands close is thrown, also off the gun
//@ cgBlast 1dkq3gl
function cgBlast(C,x,k=1){const y=cgFloor(C.s,x);if(y===null)return;LGT.push({x,y:y-10,r:110*k,c:'#ff9040',l:.4,m:.4});boom(x,y-6,.6*k);puff(x,y-10,Math.round(14*k),'#3a3444',90);puff(x,y-8,Math.round(8*k),'#ff9a40',70);
for(let i=0;i<22*k;i++){const a=-Math.PI*Math.random(),v=90+Math.random()*280;spark(x,y-4,Math.cos(a)*v,Math.sin(a)*v,.25+Math.random()*.5)}SHK=Math.max(SHK,.34*k);C.sc.push({x:x-C.s.x,l:9});if(C.sc.length>8)C.sc.shift();
const far=o=>Math.abs(o.x-x);if(!C.fly&&far(pl)<CGN.throwR*k&&Math.abs(pl.y-y)<60){const e=C.G[C.man],d=pl.x>=x?1:-1;if(e){C.man=-1;e.wait=1;pl.x=e.q.x+d*6}
C.fly=1;Object.assign(pl,{face:-d,ko:1.95,vx:d*(150+Math.random()*50),vy:-215,ground:false,duck:false});C.since=0;C.n++}
for(const e of C.G)if(e.st!=='on'&&!(e.o.ko>0)&&far(e.o)<CGN.throwR*k*.8)Object.assign(e.o,{ko:1.95,vx:(e.o.x>=x?1:-1)*120,vy:-160,ground:false});else if(e.st==='on'&&far(e.o)<70)e.cd=Math.max(e.cd,.7)}
//@/
// shells that come down on the ship. Most hit further away; every now and then one lands next to the player's gun
//@ cgRain 1p5b6nh
function cgRain(C,dt){C.since+=dt;if(C.rain&&(C.next-=dt)<=0){C.next=2.2+Math.random()*2.6;const due=C.man>=0&&C.since>(C.n?C.lim||(C.lim=CGN.every[0]+Math.random()*(CGN.every[1]-CGN.every[0])):CGN.first),s=Math.random()<.5?-1:1;let l;
if(due){C.lim=0;l=pl.x-C.s.x+s*(20+Math.random()*16)}else do l=-500+Math.random()*1160;while(Math.abs(C.s.x+l-pl.x)<CGN.throwR*1.35);C.sh.push({l,a:Math.PI/2+(Math.random()-.5)*1.3,d:620,k:due?1:.7+Math.random()*.3})}
for(let i=C.sh.length;i--;){const b=C.sh[i],x=C.s.x+b.l;b.d-=dt*560;if(b.d<=0){C.sh.splice(i,1);cgBlast(C,x,b.k);continue}if(Math.random()<dt*50){const y=cgFloor(C.s,x);P.push({x:x-Math.cos(b.a)*b.d,y:y-Math.sin(b.a)*b.d,vx:0,vy:-6,g:0,l:.7,m:.7,s0:2,s1:5,c:'#5a5468',a:.5})}}}
//@/
// aims the Empire rifle of o at tx, ty and fires it; for soldiers and for the player on foot
//@ cgRifle x8itio
function cgRifle(o,dt,fire,tx,ty,dmg=EMPW.erifle.dmg){const W=EMPW.erifle,y0=o.y-20,a=Math.atan2(ty-y0,tx-o.x),c=Math.cos(a),n=Math.sin(a);o.ang=a;o.face=c>=0?1:-1;o.kick=Math.max(0,(o.kick||0)-dt*8);o.rcd=(o.rcd||0)-dt;if(!fire||o.rcd>0)return false;o.rcd=W.cd;o.kick=1;
const b=a+(Math.random()-.5)*.07,x=o.x+c*17,y=y0+n*17;BUL.push({x,y,vx:Math.cos(b)*W.speed,vy:Math.sin(b)*W.speed,l:W.life,dmg,c:DGP.p,trc:EMPT});FL.push({x,y,a:b,as:[b],sp:W.speed,pw:.8,l:.06,trc:EMPT});LGT.push({x,y,r:34,c:DGP.p,l:.06,m:.06});return true}
//@/
// where a soldier's gun has to point to meet a plane, or null. Every gun takes the plane nearest to it that no other gun is after, if there is one
//@ cgPick 1sodw57
function cgPick(C,e,foes){const p=dgPivot(e.q),up=e.st==='on';let b=null,m=1e9;for(const r of foes){if(r.dead||up&&p.y-r.y<Math.abs(r.x-p.x)*.12+8)continue;const d=Math.hypot(r.x-p.x,r.y-p.y);if(d>CGN.range)continue;const w=d+(C.G.some(h=>h!==e&&h.tg===r)?260:0);if(w<m){m=w;b=r}}e.tg=b;if(!b)return null;const s=Math.hypot(b.x-p.x,b.y-p.y)/(DGS.speed*BSP);return{x:b.x+(b.vx||0)*s,y:b.y+(b.vy||0)*s}}
//@ cgStep 11pix28
function cgStep(C,dt,foes,fire,tx,ty){const s=C.s,dx=s.x-C.sx,dy=s.y-C.sy;C.sx=s.x;C.sy=s.y;
if(C.fly){pl.x+=dx;pl.y+=dy;if(!cgFall(C,pl,dt)){C.fly=null;pl.vx=0}}
cgRain(C,dt);for(const c of C.sc){c.l-=dt;if(c.l>3&&Math.random()<dt*7)P.push({x:s.x+c.x,y:cgFloor(s,s.x+c.x)-2,vx:s.vx*.5-8,vy:-22,g:-3,l:1.5,m:1.5,s0:2,s1:7,c:'#3a3444',a:.5})}C.sc=C.sc.filter(c=>c.l>0);
C.G.forEach((e,i)=>{const q=e.q,o=e.o,mine=C.man===i;q.x+=dx;q.y+=dy;o.x+=dx;o.y+=dy;e.wait=Math.max(0,(e.wait||0)-dt);
if(mine){dgStep(q,dt,fire,tx,ty);pl.x=dgGrip(q).x-q.f*6;pl.y=q.y;pl.face=q.f}
const h=cgPick(C,e,foes),p=dgPivot(q);e.cd-=dt;
if(e.st==='on'){o.x=q.x-q.f*20;o.y=q.y;if(h)e.aim=Math.atan2(h.y-p.y,h.x-p.x)+Math.sin(t*2.3+i*2)*.11;else e.aim=-Math.PI/2+Math.sin(t*.35+i*1.9)*1.1;
// bursts, also into the distance when nothing is close
if(e.b<=0&&e.cd<=0){e.b=h?.35+Math.random()*.55:.25;e.cd=e.b+(h?.5+Math.random()*.9:2.5+Math.random()*4)}e.b-=dt;const n=q.shots;dgStep(q,dt,e.b>0&&!C.calm,p.x+Math.cos(e.aim)*300,p.y+Math.sin(e.aim)*300);if(q.shots>n)Object.assign(BUL[BUL.length-1],{dmg:CGN.dmg,ai:1});return}
if(!mine)dgStep(q,dt,false,p.x+Math.cos(q.a)*300,p.y+Math.sin(q.a)*300);if(cgFall(C,o,dt))return;
// back to the gun as soon as it is free, else next to it with the rifle
const goal=mine||C.man===i?q.x+(o.x<q.x?-1:1)*46:q.x-q.f*20,d=goal-o.x,n1=Math.abs(d)>4?Math.sign(d):0,go=!mine&&e.wait>0||Math.abs((cgFloor(s,o.x+n1*2)??1e9)-o.y)>12?0:n1;o.vx=go*CGN.walk;o.x+=o.vx*dt;o.y=cgFloor(s,o.x);if(go){o.walk+=dt*13;o.face=go;o.ang=go>0?.2:Math.PI-.2;return}
if(!mine){if(!(e.wait>0)){e.st='on';e.cd=.4}return}
if(e.cd<=0)e.cd=e.b<=0?(e.b=.5,.5):.6+Math.random();e.b-=dt;if(cgRifle(o,dt,!!h&&e.b>0&&!C.calm,h?h.x:o.x+o.face*90,h?h.y:o.y-60,CGN.dmg))BUL[BUL.length-1].ai=1})}
//@ cgDraw 1979tw
function cgDraw(C,L){const s=C.s;for(const c of C.sc){const x=Math.round(s.x+c.x-camX),y=cgFloor(s,s.x+c.x)-Math.round(camY);g.globalAlpha=Math.min(1,c.l/2)*.8;R(g,x-9,y,18,2,'#08070e');R(g,x-5,y+2,11,1,'#08070e');g.globalAlpha=1}
C.G.forEach((e,i)=>{if(e.st==='on')dgDraw(e.q,()=>dgMan(e.q,e.o,e.L));else{dgDraw(e.q,C.man===i?()=>dgMan(e.q,pl,L):null);drawRig(e.o,e.L,{gun:e.o.ko>0?null:gunSpec(WEAP.erifle.grid),noShadow:!e.o.ground})}});
if(C.fly)drawRig(pl,L,{noShadow:!pl.ground});
for(const b of C.sh){const X=s.x+b.l,x=X-Math.cos(b.a)*b.d-camX,y=cgFloor(s,X)-Math.sin(b.a)*b.d-camY;for(let i=0;i<9;i++)R(g,Math.round(x-Math.cos(b.a)*i*2)-1,Math.round(y-Math.sin(b.a)*i*2)-1,3,3,i<3?'#fff0d0':i<6?'#ffb050':'#c8502a');glow(x,y,16,'#ff8a30',.7)}}
//@/
