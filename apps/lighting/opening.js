// Light of the opening scene, up to the fall: sun above the clouds, white-out in a cloud, gunfire, ship lamps, cell, blackouts. Keep the "//@" lines as they are.
//@ OPC new
const OPC={emp:['#9a62ff','#d9c4ff'],reb:['#ff8a30','#ffe2a8'],amb:{calm:'#ffffff',battle:'#a098bc',gun:'#b0aad0',hall:'#8078a8',cell:'#5e5788',deck:'#8c84ae'}};
//@ OPSH new
const OPSH=[],OPB=[];
//@ opSun new
function opSun(x,y,k,VW){if(k<=0)return;glow(x,y,150,'#ffc07a',.3*k);glow(x,y,44,'#ffe3b4',.5*k);glow(x,y,17,'#ffffff',k);glowE(x,y,VW*.5,4,'#ffe4c0',.3*k);
g.save();g.translate(x,y);g.scale(330,330);g.fillStyle=fallOff('#ffdca8','r');for(let i=0;i<9;i++){const a=.35+i*.3+Math.sin(t*.12+i*1.7)*.05,w=.035+.03*(i*5%3);g.globalAlpha=k*(.085+.04*Math.sin(t*.4+i*2.1));for(const e of [1,.55]){g.beginPath();g.moveTo(0,0);g.lineTo(Math.cos(a-w*e),Math.sin(a-w*e));g.lineTo(Math.cos(a+w*e),Math.sin(a+w*e));g.fill()}}g.restore();g.globalAlpha=1}
//@ opRim new
function opRim(ux,uy,col,a,VW,VH,s=OLS){if(a<=0||!s)return;const q=bufCv(OPB,VW*WN,VH*WN),k=q.k,w=VW*WN,h=VH*WN;k.setTransform(1,0,0,1,0,0);k.globalAlpha=1;k.imageSmoothingEnabled=false;k.globalCompositeOperation='source-over';k.clearRect(0,0,w+2,h+2);k.drawImage(s,0,0,w,h,0,0,w,h);k.globalCompositeOperation='destination-out';k.drawImage(s,0,0,w,h,-Math.round(ux*WN),-Math.round(uy*WN),w,h);k.globalCompositeOperation='source-in';k.fillStyle=col;k.fillRect(0,0,w+2,h+2);k.globalCompositeOperation='source-over';
const m=g.imageSmoothingEnabled;g.imageSmoothingEnabled=false;g.globalAlpha=Math.min(1,a);g.drawImage(q,0,0,w,h,0,0,VW,VH);g.globalAlpha=1;g.imageSmoothingEnabled=m}
//@ opWhite new
function opWhite(k,VW,VH,v=1){if(k<=0)return;g.globalAlpha=Math.min(1,k*k*1.1);R(g,0,0,VW,VH,'#f4f2ff');g.globalAlpha=1;const n=Math.min(1,k*1.6);for(let i=0;i<14;i++){const r=70+hsh(i,1,61)%70,w=VW+r*4,x=w-r*2-((t*(420+hsh(i,2,61)%260)*v+hsh(i,3,61)%w)%w),y=hsh(i,4,61)%VH;glowE(x,y,r*1.7,r*.6,'#ffffff',.5*n)}}
//@ opShot new
function opShot(x,y,a,side='reb',big=0,v=620){OPSH.push({k:'muz',x,y,a,c:OPC[side],b:big,l:.1+.06*big,m:.1+.06*big});OPSH.push({k:'trc',x,y,a,c:OPC[side],b:big,v,l:1.1,m:1.1})}
//@ opFlak new
function opFlak(x,y,r=60,side='reb'){OPSH.push({k:'flak',x,y,r,c:OPC[side],l:.7,m:.7})}
//@ opTick new
function opTick(dt){for(let i=OPSH.length;i--;){const q=OPSH[i];q.l-=dt;if(q.k==='trc'){q.x+=Math.cos(q.a)*q.v*dt;q.y+=Math.sin(q.a)*q.v*dt}if(q.l<=0)OPSH.splice(i,1)}}
//@ opFire new
function opFire(L=OPSH){let n=0;for(const q of L){const u=q.l/q.m,x=q.x-camX,y=q.y-camY,c=Math.cos(q.a||0),s=Math.sin(q.a||0);
if(q.k==='trc'){const L=q.b?26:15,f=Math.min(1,u*2.2);g.lineCap='round';for(const [w,o,h] of [[q.b?7:4.5,.16,q.c[0]],[q.b?3:2,.5,q.c[0]],[q.b?1.6:1,1,q.c[1]]]){g.globalAlpha=o*f;g.strokeStyle=h;g.lineWidth=w;g.beginPath();g.moveTo(x-c*L,y-s*L);g.lineTo(x,y);g.stroke()}g.globalAlpha=1;glow(x,y,q.b?16:9,q.c[0],.45*f);continue}
if(q.k==='muz'){const r=q.b?150:95;if(n++<4)rayGlow(q.x,q.y,r,q.c[0],.6*u);else glow(x,y,r,q.c[0],.5*u);for(let i=1;i<6;i++)glow(x+c*i*(q.b?8:5),y+s*i*(q.b?8:5),(q.b?17:11)-i*1.6,q.c[0],.55*u);glow(x+c*3,y+s*3,q.b?18:11,'#ffffff',u);continue}
const e=1-u,k=u*u;glow(x,y,q.r*(1.1+e*1.3),q.c[0],.55*k);glow(x,y,q.r*(.35+e*.5),q.c[1],.85*k);if(e<.25)glow(x,y,q.r*.5,'#ffffff',1-e*4)}}
//@ opWedge new
function opWedge(x,y,a0,a1,rad,col,a,d0=0){const L=airList(x,y,rad),d=typeof d0==='number'?()=>d0:d0,mid=(a0+a1)/2,far=rad/Math.cos(Math.min(1.2,(a1-a0)/2))*1.02,W=[];for(let i=0;i<4;i++){const h=(a1-a0)/2*(1.09-i*.06),p=new Path2D();for(const [b,q] of [[mid-h,0],[mid-h,1],[mid+h,1],[mid+h,0]])p.lineTo(Math.cos(b)*(q?far:d(b)),Math.sin(b)*(q?far:d(b)));p.closePath();W.push(p)}
for(const [u,v] of L.length?[[-1.4,-.8],[1.4,.8]]:[[0,0]]){const q=new Path2D();for(const r of aFan(x+u,y+v,rad,L))q.lineTo(u+r[0]*r[2],v+r[1]*r[2]);q.closePath();for(const p of W){g.save();g.translate(x-camX,y-camY);g.clip(p);g.globalAlpha=Math.min(1,a/(L.length?8:4));g.clip(q);g.scale(rad,rad);g.fillStyle=fallOff(col,'r');g.fillRect(-1,-1,2,2);g.restore()}}}
//@ opLamps new
function opLamps(L,k=1,box){if(box){g.save();g.beginPath();g.rect(box.x-camX,box.y-camY,box.w,box.h);g.clip();opLamps(L,k);g.restore();return}for(const [i,q] of L.entries()){const f=k*(q.a??1)*(q.fl?(Math.sin(t*23+i)>.75&&Math.sin(t*2.7+i*2)>.1?.25:.93+.07*Math.sin(t*13+i)):1),c=q.c||OPC.emp[0],e=q.e||OPC.emp[1],x=q.x-camX,y=q.y-camY;if(f<=0||!vis2(q.x,q.y,260))continue;
if(q.k==='lamp'){rayGlow(q.x,q.y,q.r||64,c,.62*f);if(q.fy)glowE(x,q.fy-camY,(q.r||64)*.75,9,c,.5*f);glow(x,y,7,e,.9*f)}
else if(q.k==='strip'){const h=q.h>q.w,w=q.w/2,v=q.h/2;for(const [m,o] of [[26,.3],[10,.5]])glowE(x+w,y+v,w*(h?1:1.25)+m,v*(h?1.25:1)+m,c,o*f);g.globalAlpha=Math.min(1,f);R(g,x,y,q.w,q.h,e);g.globalAlpha=1}
else if(q.k==='blink'){const b=((t*(q.v||.9)+i*.13)%1)<.3?1:.12;glow(x,y,q.r||14,c,.85*f*b);glow(x,y,3,e,f*b)}
else if(q.k==='door'){const s=q.d||1,X=q.x-s*q.b,Y=q.y+q.h*.35,a=u=>Math.atan2(u-Y,q.x-X);let a0=a(q.y),a1=a(q.y+q.h);if(s<0){if(a0<0)a0+=2*Math.PI;if(a1<0)a1+=2*Math.PI;[a0,a1]=[a1,a0]}opWedge(X,Y,a0,a1,q.r||220,c,.8*f,q.b);glowE(x,y+q.h/2,4,q.h*.6,e,.8*f)}
else if(q.k==='bars'){const S=[q.x+q.w/2-(q.sx??40),q.y-(q.sy??60)],n=q.n||4,w=q.w/n;for(let j=0;j<n;j++){const p=u=>Math.atan2(q.y+q.h-S[1],u-S[0]),b1=p(q.x+j*w+1),b0=p(q.x+(j+1)*w-1),B=q.y+q.h-S[1];opWedge(S[0],S[1],b0,b1,q.r||230,c,.85*f,b=>B/Math.sin(b))}glowE(x+q.w/2,y+q.h/2,q.w*.7,q.h*.8,c,.5*f)}
else if(q.k==='spot'){const a=q.to?Math.atan2(q.to.y-q.y,q.to.x-q.x):Math.PI/2,o=q.o||.16,d=q.to?Math.hypot(q.to.y-q.y,q.to.x-q.x):(q.r||150)*.7;opWedge(q.x,q.y,a-o,a+o,q.r||d*1.5,c,.75*f);glow(x,y,12,e,.95*f);if(q.fy)glowE(x+Math.cos(a)*d,q.fy-camY,d*o*1.5,8,c,.6*f)}}}
//@ KO new
const KO={on:0,t:0,black:3},KOB=[];
//@ koHit new
function koHit(black=3){Object.assign(KO,{on:1,t:0,black})}
//@ koTick new
function koTick(dt){if(!KO.on)return'';KO.t+=dt;const u=KO.t;if(u<1.3)return'fall';if(u<1.3+KO.black)return'black';if(u<3.5+KO.black)return'wake';KO.on=0;return''}
//@ koLids new
function koLids(){const u=KO.t,w=u-1.3-KO.black;if(u<1.3)return u<.15?1:u<.6?1-.62*(u-.15)/.45:u<.8?.38+.2*Math.sin((u-.6)/.2*Math.PI):Math.max(0,.38*(1-(u-.8)/.45));if(w<0)return 0;return w<.5?.3*Math.sin(w/.5*Math.PI):w<.7?0:w<1.2?.62*Math.sin((w-.7)/.8*Math.PI):Math.min(1,.57+(w-1.2)*.55)}
//@ koDraw new
function koDraw(c){if(!KO.on)return;const k=c.getContext('2d'),W=c.width,H=c.height,u=KO.t,w=u-1.3-KO.black,o=koLids();k.save();k.setTransform(1,0,0,1,0,0);k.globalCompositeOperation='source-over';k.globalAlpha=1;if(o<=.005){k.fillStyle='#000';k.fillRect(0,0,W,H);k.restore();return}
const b=u<1.3?Math.min(1,u*1.8):Math.max(0,1-w/2.2);if(b>.02){const n=Math.max(1,b*W/110),q=bufCv(KOB,Math.ceil(W/n),Math.ceil(H/n)),z=q.k,sw=Math.ceil(W/n),sh=Math.ceil(H/n);z.setTransform(1,0,0,1,0,0);z.globalAlpha=1;z.globalCompositeOperation='source-over';z.imageSmoothingEnabled=true;z.imageSmoothingQuality='high';z.drawImage(c,0,0,W,H,0,0,sw,sh);k.imageSmoothingEnabled=true;k.imageSmoothingQuality='high';const d=W*.02*b;for(const [e,a] of [[-1,.8],[1,.5]]){k.globalAlpha=a*Math.min(1,b*2.5);k.drawImage(q,0,0,sw,sh,e*d+Math.sin(t*2.3)*d*.6,Math.sin(t*1.7)*d*.4,W,H)}}
if(u<.22){k.globalAlpha=1-u/.22;k.fillStyle='#efe6ff';k.fillRect(0,0,W,H)}
k.fillStyle='#000';const X=W*(.42+.55*o),Y=H*.72*o;if(o<.999)for(let i=0;i<7;i++){const e=1+i*.055;k.globalAlpha=i<6?.3:1;k.beginPath();k.rect(0,0,W,H);k.ellipse(W/2,H/2,X*e+W*.3*o,Y*e,0,0,7);k.fill('evenodd')}k.restore()}
