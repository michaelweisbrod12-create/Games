// Light in the air: rays that stop at people and crates. Keep the "//@" lines as they are.
//@ PPL gx5be4
const PPL=[];
//@ lightScene 1liamf0
function lightScene(){PPL.length=0;const add=(q,ko)=>{const D=dzOf(q);PPL.push({o:q,x:q.x,b:q.y+D,l:D-DZM,g:!inside&&Math.abs(q.y-gAt(q.x))<5,flat:ko,h:ko?11:q.duck?24:33,x0:q.x-(ko?14:4.6),x1:q.x+(ko?14:4.6)})};
for(const v of CIV)if(!v.gone&&vis2(v.x,v.y,60)&&palVis(v))add(v,v.dead||v.ko>0);for(const c of COPS)if(!c.wk&&vis2(c.x,c.y,60)&&palVis(c))add(c,c.dead||c.ko>0);if(!inside)for(const c of CG)if(vis2(c.x,c.y,60))add(c,c.dead||c.ko>0);
if(!pl.car&&!pl.plane&&!(pl.u>0))add(pl,pl.dying>0||pl.ko>0);if(inside)for(const v of inside.folk||[])add(v,0);for(const q of PPL){q.y0=q.b-q.h;q.y1=q.b}}
//@ bodyHit 10b9l44
const bodyHit=(q,x,y)=>{const u=q.b-y,d=Math.abs(x-q.x);return u>=0&&u<=q.h&&(q.flat?d<14:u>q.h-9?d<4.3:u>12?d<4.6:d<3.2)};
//@ airList 1xg5jzj
function airList(x,y,R,obs=1,ppl=1){const L=[];if(ppl)for(const q of PPL)if(q.x1>x-R&&q.x0<x+R&&q.y1>y-R&&q.y0<y+R&&!bodyHit(q,x,y))L.push(q);
if(obs&&!inside&&!inPal&&(curSec===0||curSec>2))for(const o of OBS){const ax=o.x0-OAX,ay=GY*T+o.dz-OAH;if(o.x1+6<x-R||o.x0-6>x+R||GY*T+o.dz<y-R||GY*T+o.dz-o.h-8>y+R)continue;const A=obsArt(o),q={o,A,ax,ay,x0:o.x0-5,x1:o.x1+5,y0:GY*T+o.dz-o.h-9,y1:GY*T+o.dz};if(!boxHitPx(q,x,y))L.push(q)}return L}
//@ boxHitPx 99qkf2
const boxHitPx=(q,x,y)=>{const u=Math.floor(x)-q.ax,v=Math.floor(y)-q.ay;return v>=0&&v<OAH&&u>=0&&u<q.A.W&&!!q.A.m[v*q.A.W+u]};
//@ aRay e3dgtp
function aRay(ox,oy,c,s,R,L){let d=R;for(const q of L){let a=0,b=d;if(Math.abs(c)<1e-6){if(ox<q.x0||ox>q.x1)continue}else{const u=(q.x0-ox)/c,v=(q.x1-ox)/c;a=Math.max(a,Math.min(u,v));b=Math.min(b,Math.max(u,v))}if(Math.abs(s)<1e-6){if(oy<q.y0||oy>q.y1)continue}else{const u=(q.y0-oy)/s,v=(q.y1-oy)/s;a=Math.max(a,Math.min(u,v));b=Math.min(b,Math.max(u,v))}
for(let e=a;e<=b;e+=1.5)if(q.A?boxHitPx(q,ox+c*e,oy+s*e):bodyHit(q,ox+c*e,oy+s*e)){d=Math.min(d,e+(q.A?4:3));break}}return d}
//@ aFan 1bxqs4z
function aFan(ox,oy,R,L){const A=[],n=L.length?36:20;for(let i=0;i<n;i++)A.push(-Math.PI+i/n*2*Math.PI);
for(const q of L){const m=Math.atan2((q.y0+q.y1)/2-oy,(q.x0+q.x1)/2-ox);let lo=0,hi=0;for(const x of [q.x0,q.x1])for(const y of [q.y0,q.y1]){let a=Math.atan2(y-oy,x-ox)-m;if(a>Math.PI)a-=2*Math.PI;if(a<-Math.PI)a+=2*Math.PI;lo=Math.min(lo,a);hi=Math.max(hi,a)}const k=Math.min(26,Math.max(8,Math.ceil((hi-lo)*30)));for(let i=0;i<=k;i++){let a=m+lo-.01+(hi-lo+.02)*i/k;if(a>Math.PI)a-=2*Math.PI;if(a<-Math.PI)a+=2*Math.PI;A.push(a)}}
A.sort((a,b)=>a-b);return A.map(a=>{const c=Math.cos(a),s=Math.sin(a);return[c,s,aRay(ox,oy,c,s,R,L)]})}
//@ rayGlow ivai1u
function rayGlow(x,y,R,col,a,L){if(LX.on){if(g===litg)lxAdd(x,y,9,R*2.3,col,a*1.2);return}L=L||airList(x,y,R);if(!L.length){g.save();g.translate(x-camX,y-camY);g.scale(R,R);g.fillStyle=fallOff(col,'r');g.globalAlpha=Math.min(1,a);g.beginPath();g.arc(0,0,1,0,7);g.fill();g.restore();g.globalAlpha=1;return}const J=[[-1.6,0],[1.6,.6]];g.fillStyle=fallOff(col,'r');g.save();g.translate(x-camX,y-camY);g.scale(R,R);g.globalAlpha=Math.min(1,a*.3);g.beginPath();g.arc(0,0,1,0,7);g.fill();g.restore();a*=.7;for(const [u,v] of J){const F=aFan(x+u,y+v,R,L);g.save();g.translate(x-camX,y-camY);g.scale(R,R);g.beginPath();F.forEach((r,i)=>{const X=(u+r[0]*r[2])/R,Y=(v+r[1]*r[2])/R;i?g.lineTo(X,Y):g.moveTo(X,Y)});g.closePath();g.globalAlpha=Math.min(1,a/J.length);g.fill();g.restore()}g.globalAlpha=1}
//@ gunLights 18rud2x
function gunLights(z){const f=z.f,x=z.x-camX,y=z.y-camY,r=(z.rot||0)+clamp(z.vx*.0022,-.14,.14),c=Math.cos(r),s=Math.sin(r),at=(u,v)=>[x+u*f*c-v*s,y+u*f*s+v*c];
g.save();g.imageSmoothingEnabled=false;g.globalAlpha=.2;g.translate(Math.round(x),Math.round(y));g.rotate(r);g.scale(f,1);g.drawImage(gunPic(0),-GNS.w/2,-GNS.h/2);g.restore();
if(z.dead){glow(x,y,100,'#ff6a20',.55);return}
const bl=(t*5|0)%2;GNS.lights.forEach(([u,v],i)=>{const [lx,ly]=at(u,v-4);glow(lx,ly,16,(i+bl)%2?'#ff3050':'#3a8cff',.6)});
for(const [u,v] of GNS.pods){const [px,py]=at(u,v+20);glow(px,py,24,'#8adfff',.5);const [qx,qy]=at(u,v+11);glow(qx,qy,9,'#e8f6ff',.7)}
const [sx,sy]=at(...GNS.lamp);if(LX.on){lxAdd(sx+camX,sy+camY,9,460,'#fff2c0',2.2,{flat:1,dir:[Math.cos(z.la),-Math.sin(z.la),0],half:.15,fog:1.2});glow(sx,sy,10,'#fffbe0',.95);return}const wx=sx+camX,wy=sy+camY,D=340,L=airList(wx,wy,D);
const G=g.createRadialGradient(sx,sy,2,sx,sy,D);G.addColorStop(0,'rgba(255,242,192,.1)');G.addColorStop(.5,'rgba(255,242,192,.05)');G.addColorStop(1,'rgba(255,242,192,0)');g.fillStyle=G;
for(let k=0;k<7;k++){const w=.17-k*.018;g.beginPath();g.moveTo(sx,sy);for(let i=0;i<=16;i++){const a=z.la+(i/8-1)*w,ca=Math.cos(a),sa=Math.sin(a);let d=aRay(wx,wy,ca,sa,D,L);if(sa>.05)d=Math.min(d,Math.max(0,(gAt(wx+ca*d)+14-wy)/sa));g.lineTo(sx+ca*d,sy+sa*d)}g.closePath();g.fill()}
const sa=Math.sin(z.la),gd=sa>.2?(gAt(wx)+9-wy)/sa:D;if(gd<D&&aRay(wx,wy,Math.cos(z.la),sa,gd,L)>=gd){const x=sx+Math.cos(z.la)*gd,y=sy+sa*gd;onFloor(x,y,gd*.2,9,()=>glowE(x,y,gd*.2,9,'#fff2c0',.6*(1-gd/D)))}
glow(sx,sy,10,'#fffbe0',.95)}
