// Aiming light: what you see over the barrel. Keep the "//@" lines as they are.
//@ RAYF 1w00sfv
const RAYF=Math.PI/180;
//@ RAYS cl1jr0
let RAYS=null;
//@ rayScene 1eup8n7
function rayScene(){const cur=HB[sel],Wp=WEAP[cur.id],am=attMods(cur),D=dzOf(pl),G=gunAt(pl),mz=pl.mzp||{x:pl.x+pl.face*G[0]+Math.cos(pl.ang)*(Wp.muzzle+am.mz),y:pl.y+G[1]+Math.sin(pl.ang)*(Wp.muzzle+am.mz)},far=Wp.scope&&SC.k>0?Wp.speed*Wp.life:VWz*1.15,range=Wp.speed*Wp.life,near=q=>!q.dead&&!q.gone&&Math.abs(q.x-pl.x)<far,out=!inside,low=pl.duck&&pl.dkT!=null,ig=low?CVR.filter(c=>c.over).map(c=>c.o):null;
return{ln:!Wp.scope&&onLines(),ox:mz.x,oy:mz.y,D,hy:pl.y+G[1],sp:Wp.speed,range,far:Math.min(range,far),low,err:aimErr(Wp)*am.spr+(Wp.base||0)*(1-.35*(pl.ads||0)),
shut:out?boxSeg(pl.x,pl.y+G[1]+D,mz.x,mz.y+D,D):null,obs:out&&!inPal?OBS.filter(o=>o.x1>pl.x-far&&o.x0<pl.x+far&&D<=o.dz+.6).map(o=>({o,a:obsArt(o),x:o.x0-OAX,y:GY*T+o.dz-OAH})):[],
who:out?[...COPS.filter(q=>near(q)&&palVis(q)),...CG.filter(near),...CIV.filter(q=>near(q)&&palVis(q))]:[],air:out?AIRC.filter(q=>!q.dead):[],cov:low&&out?coverList().filter(c=>!ig.includes(c.o)):[]}}
//@ rayBox 1mbra6e
const rayBox=(S,x,y)=>{for(const q of S.obs){const px=Math.floor(x)-q.x,py=Math.floor(y)-q.y;if(py>=0&&py<OAH&&px>=0&&px<q.a.W&&q.a.m[py*q.a.W+px])return q.o}return null};
//@ rayWho dzazu2
const rayWho=(S,x,y)=>{for(const c of S.who){if(S.ln&&offLine(S.D,c))continue;const h=y+S.D-(c.dz||0),ko=c.ko>0;if(Math.abs(x-c.x)<(ko?16:h<c.y-24?5:6.5)&&h>c.y-(ko?14:33)&&h<c.y)return c}return null};
//@ rayAir 9hhagb
const rayAir=(S,x,y)=>{for(const a of S.air){const dx=x-a.x,dy=y-a.y;if(a.k==='plane'?Math.abs(dx)<20&&Math.abs(dy)<9:typeof inGunship==='function'?inGunship(a,dx,dy):(dx/104)**2+(dy/17)**2<1||Math.abs(dx)<36&&dy>10&&dy<28||Math.abs(dx)<50&&dy<0&&dy>-31)return a}return null};
//@ rayStop 1jbpppm
function rayStop(S,x,y,c,s){let q;if(q=rayBox(S,x,y+S.D))return{k:'box',o:q};if(!inside&&(q=carAt(x,y+S.D,S.D,S.D>DZM?upShot(c,s):0)))return{k:'car',o:q};if(S.cov.length&&S.cov.some(v=>x>=v.x0&&x<=v.x1&&y>=v.by-v.h&&y<=v.by))return{k:'cover'};
if(q=rayWho(S,x,y))return{k:'who',o:q};if(q=rayAir(S,x,y))return{k:'air',o:q};if(q=gameAt(x,y+S.D))return{k:'game',o:q};
if(tAt(x,y)===1&&lands(x,y,c*S.sp,s*S.sp,S.D))return{k:'wall'};return null}
//@ RSEE r7433c
const RSEE={game:6,car:3,cover:4,wall:5,who:6,air:8};
//@ castRay pm1ofa
function castRay(S,a){const c=Math.cos(a),s=Math.sin(a);if(S.shut)return{a,d:0,see:0,k:'box',o:S.shut.o};if(S.low&&crouchBlock(a,S.hy,S.ox,S.oy))return{a,d:0,see:0,k:'cover'};
const at=d=>rayStop(S,S.ox+c*d,S.oy+s*d,c,s);let max=S.far,lim=S.range<=S.far,wet=false;for(let d=0;d<max;d+=1.5){let h=at(d);
if(h){if(d>0)for(let w=.75;w>.15;w/=2){const q=at(d-w);if(q){h=q;d-=w}}
let see=d+RSEE[h.k];if(h.k==='box')for(see=d+.5;see<d+30&&rayBox(S,S.ox+c*see,S.oy+s*see+S.D)===h.o;)see+=.5;else if(h.k==='car')for(see=d+.5;see<d+64&&carAt(S.ox+c*see,S.oy+s*see+S.D,S.D,1)===h.o;)see+=1;else if(h.k==='who')see=h.o.ko>0||Math.abs(c)<.3?d+6:d+clamp((h.o.x-S.ox)/c-d,1,8);return{a,d,see,k:h.k,o:h.o}}
if(!wet&&tAt(S.ox+c*d,S.oy+s*d)===3){wet=true;const m=d+Math.max(0,S.sp-38)/6.5;if(m<max){max=m;lim=true}}}
return{a,d:max,see:max,k:'',lim}}
//@ castFan 77dfmr
function castFan(S,a0,a1,n){const L=[];let p=null;const split=(u,v,k)=>{if(k<=0||Math.abs(u.see-v.see)<7&&u.o===v.o)return;const m=castRay(S,(u.a+v.a)/2);split(u,m,k-1);L.push(m);split(m,v,k-1)};for(let i=0;i<=n;i++){const r=castRay(S,a0+(a1-a0)*i/n);if(p)split(p,r,4);L.push(r);p=r}return L}
//@ VGC 1vg7aiu
const VGC=document.createElement('canvas');
//@ VGC+1 1cls1s
VGC.width=768;
//@ VGC+2 twqe6t
VGC.height=432;
//@ vgc 4o1tee
const vgc=VGC.getContext('2d');
//@ SILM j1s6np
const SILM=document.createElement('canvas'),SILO=document.createElement('canvas'),slm=SILM.getContext('2d'),slo=SILO.getContext('2d');
//@ SHADE ykqicx
const SHADE=.46;
//@ outlines 1xbvd72
function outlines(hit){const W=VWz+2,H=VHz+2;for(const q of[SILM,SILO])if(q.width<W||q.height<H){q.width=W+64;q.height=H+64}
slm.setTransform(1,0,0,1,0,0);slm.globalCompositeOperation='source-over';slm.globalAlpha=1;slm.imageSmoothingEnabled=false;slm.clearRect(0,0,SILM.width,SILM.height);const G0=g,Z0=ZO;g=slm;
for(const o of hit){if(o.x0!==undefined){g.drawImage(obsArt(o).cv,Math.round(o.x0-camX)-OAX,GY*T+o.dz-camY-OAH);drawObsN(o)}else if(o.hurt>0&&!AIRC.includes(o)){const h=o.hurt;o.hurt=0;atDz(o,()=>CIV.includes(o)?drawCiv(o):drawCop(o));o.hurt=h}else if(AIRC.includes(o))drawAirc(o);else atDz(o,()=>CIV.includes(o)?drawCiv(o):drawCop(o))}g=G0;ZO=Z0;
// only the part of the screen that holds them needs any work
let x0=1e9,y0=1e9,x1=0,y1=0;for(const o of hit){const b=o.x0!==undefined?[o.x0-OAX,GY*T+o.dz-OAH,o.x1+OAX+8,GY*T+o.dz+6]:AIRC.includes(o)?[o.x-130,o.y-60,o.x+130,o.y+60]:[o.x-40,o.y+(o.dz||0)-62,o.x+40,o.y+(o.dz||0)+8];x0=Math.min(x0,b[0]-camX);y0=Math.min(y0,b[1]-camY);x1=Math.max(x1,b[2]-camX);y1=Math.max(y1,b[3]-camY)}
x0=Math.floor(clamp(x0,0,W));y0=Math.floor(clamp(y0,0,H));const w=Math.ceil(clamp(x1,0,W))-x0,h=Math.ceil(clamp(y1,0,H))-y0;if(w<=0||h<=0)return null;slo.globalCompositeOperation='source-over';slo.clearRect(x0,y0,w,h);slo.drawImage(SILM,x0,y0,w,h,x0,y0,w,h);return[x0,y0,w,h]}
//@ drawSights 1fuarp
function drawSights(W,H){RAYS=null;const k=pl.ads||0,it=HB[sel];if(k<=0||pl.plane||pl.car||!it||!WEAP[it.id].mag)return;const S=rayScene(),e=k*k*(3-2*k),a=pl.ang,z=zoom,X=(S.ox-camX)/z,Y=(S.oy+S.D-camY)/z,px=(pl.x-camX)/z,py=(pl.y+S.D-camY)/z-12/z,c=vgc,D=q=>q/360,err=Math.max(S.err,.004),hole=Math.max(12,err/RAYF+3)+(1-e)*50,A=CO.on?0:.82*e*(1-.85*CIN.k),half=1-SHADE/.82,
fan=castFan(S,a-(hole+6)*RAYF,a+(hole+6)*RAYF,96),core=castFan(S,a-err,a+err,err>.08?40:14),hit=[...new Set(fan.map(r=>r.k==='car'||r.k==='game'?null:r.o).filter(Boolean))];RAYS={S,fan,core,hit};
const at=(r,q)=>[X+Math.cos(r.a)*q/z,Y+Math.sin(r.a)*q/z],area=(L,f)=>{c.beginPath();c.moveTo(X,Y);for(const r of L)c.lineTo(...at(r,r.lim?r.see*f:r.see));c.closePath()},soft=(o,q0=c,x=X,y=Y)=>{if(!q0.createConicGradient)return'rgba(0,0,0,'+o+')';const q=q0.createConicGradient(a-Math.PI,x,y),v=n=>'rgba(0,0,0,'+n+')';q.addColorStop(0,v(0));q.addColorStop(.5-D(hole+6),v(0));q.addColorStop(.5-D(hole+2),v(o*.45));q.addColorStop(.5-D(hole),v(o));q.addColorStop(.5+D(hole),v(o));q.addColorStop(.5+D(hole+2),v(o*.45));q.addColorStop(.5+D(hole+6),v(0));q.addColorStop(1,v(0));return q};
c.setTransform(2,0,0,2,0,0);c.globalCompositeOperation='source-over';c.clearRect(0,0,384,216);c.fillStyle='rgba(4,3,16,'+A+')';c.fillRect(0,0,384,216);
// the whole view cone first gets the shadow level: still visible, only darker
c.globalCompositeOperation='destination-out';c.fillStyle=soft(half);const E=[a-(hole+6)*RAYF,a+(hole+6)*RAYF];c.beginPath();c.moveTo(X,Y);c.arc(X,Y,900,E[0],E[1]);c.closePath();c.fill();
// then the light itself; three passes, so a path that runs out of range fades instead of ending in a line
c.fillStyle=soft(.76);for(const f of[.84,.92,1]){area(fan,f);c.fill()}
// whatever the light hits stands in front of the shadow: fully lit inside the view, shadow level where it sticks out of it
const bx=hit.length&&outlines(hit);if(bx){const [u,v,w,h]=bx;slm.globalCompositeOperation='destination-in';slm.fillStyle=soft(1,slm,X*z,Y*z);slm.fillRect(u,v,w,h);slo.globalCompositeOperation='destination-out';slo.fillStyle=soft(1,slo,X*z,Y*z);slo.fillRect(u,v,w,h);
c.imageSmoothingEnabled=false;c.drawImage(SILM,u,v,w,h,u/z,v/z,w/z,h/z);c.globalAlpha=half;c.drawImage(SILO,u,v,w,h,u/z,v/z,w/z,h/z);c.globalAlpha=1}
{const r=c.createRadialGradient(px,py,8/z,px,py,34/z);r.addColorStop(0,'rgba(0,0,0,.75)');r.addColorStop(1,'rgba(0,0,0,0)');c.fillStyle=r;c.fillRect(0,0,384,216)}
// the paths this gun can really take right now, in warm light, and a bright edge on whatever they would hit
c.globalCompositeOperation='source-over';c.fillStyle='rgba(255,150,64,'+.13*e+')';for(const f of[.84,1]){area(core,f);c.fill()}
c.lineCap='round';for(const [w,o] of[[3.4,.22],[1.3,.85]]){c.lineWidth=w/Math.sqrt(z);c.strokeStyle='rgba(255,'+(w>2?'130,40,':'205,140,')+o*e+')';let on=false,l=null;c.beginPath();for(const r of core){if(!r.k||!r.d){on=false;l=null;continue}const q=at(r,r.d);if(on&&Math.hypot(q[0]-l[0],q[1]-l[1])<9)c.lineTo(...q);else{c.moveTo(...q);c.lineTo(q[0]+.01,q[1])}on=true;l=q}c.stroke()}
c.setTransform(1,0,0,1,0,0);const sm=g.imageSmoothingEnabled;g.imageSmoothingEnabled=true;g.drawImage(VGC,0,0,HUDC.width,HUDC.height);g.imageSmoothingEnabled=sm}
