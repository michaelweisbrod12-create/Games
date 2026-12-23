// The lake: surface, light, weeds, fish, ships. Keep the "//@" lines as they are.
//@ BUBS b64enu
const BUBS=[],RIP=[];
//@ WATERS 1nva7gi
const WATERS=[{x0:LK0*T,x1:955*T,y0:LKS*T,y1:(GY+25)*T,lake:1,bh:RH0,lad:429*T,pier:[420*T,429*T],ly0:GY*T+6},{x0:0,x1:11*T,y0:(GY+13)*T,y1:(GY+15)*T,bh:18},{x0:11*T,x1:91*T,y0:(GY+10)*T,y1:(GY+11)*T,canal:1},{x0:PIT0*T,x1:1700*T,y0:PITW*T,y1:(GY+10)*T,bh:20,pil:[80,280,480,680].map(q=>({x:PIT0*T+q-9,w:18,c:'#3a4060',h:'#5a6690'}))},...QUAYS.map(([s,a,b])=>({x0:(SEC[s].x0+a)*T,x1:SEC[s].x1*T,y0:(GY+3)*T,y1:(GY+8)*T,bh:26,lad:(SEC[s].x0+b)*T,ly0:GY*T+6,pil:Array.from({length:Math.ceil((b-a)*T/44)},(_,i)=>({x:(SEC[s].x0+a)*T+i*44+8,w:5,c:'#2c2438',h:'#4a4058'}))}))];
//@ WATERS+1 627bod
for(const w of WATERS){w.motes=[];const n=Math.round((w.x1-w.x0)*(w.y1-w.y0)/1800);for(let i=0;i<n;i++)w.motes.push({x:w.x0+hsh(i,w.x0,31)%(w.x1-w.x0),y:w.y0+6+hsh(i,w.y0,32)%Math.max(1,w.y1-w.y0-10),ph:hsh(i,5,33)%628/100,r:1+hsh(i,6,34)%3});
w.weeds=[];if(!w.canal)for(let x=w.x0+10;x<w.x1-6;x+=16+hsh(x,3,35)%18)w.weeds.push({x,k:hsh(x,9,40)%5<2?0:hsh(x,9,40)%5<4?1:2,h:14+hsh(x,4,36)%44,ph:hsh(x,5,37)%628/100,c:hsh(x,6,38)%3})}
//@ WATERS+2 8de3ve
for(const w of WATERS)if(w.lake){w.motes=w.motes.filter(q=>q.y<LBED(Math.floor(q.x/T))*T-6)}
//@ mkCaustic 12sqxcz
function mkCaustic(seed){const N=256,c=document.createElement('canvas');c.width=c.height=N;const x=c.getContext('2d'),id=x.createImageData(N,N),G=7,pts=[];
for(let j=0;j<G;j++)for(let i=0;i<G;i++)pts.push([(i+(hsh(i,j,seed)%1000)/1000)/G,(j+(hsh(i,j,seed+1)%1000)/1000)/G]);
for(let py=0;py<N;py++)for(let px=0;px<N;px++){const u=px/N,v=py/N,ci=Math.floor(u*G),cj=Math.floor(v*G);let f1=9,f2=9;
for(let dj=-1;dj<=1;dj++)for(let di=-1;di<=1;di++){const ii=(ci+di+G)%G,jj=(cj+dj+G)%G,p=pts[jj*G+ii];let dx=p[0]+((ci+di)<0?-1:(ci+di)>=G?1:0)-u,dy=p[1]+((cj+dj)<0?-1:(cj+dj)>=G?1:0)-v;const d=Math.hypot(dx,dy);if(d<f1){f2=f1;f1=d}else if(d<f2)f2=d}
const e=Math.max(0,1-(f2-f1)*G*2.1),b=e*e*(.55+.45*e),k=(py*N+px)*4;id.data[k]=190;id.data[k+1]=250;id.data[k+2]=255;id.data[k+3]=Math.round(b*255)}
x.putImageData(id,0,0);const c2=document.createElement('canvas');c2.width=c2.height=N;const x2=c2.getContext('2d');x2.filter='blur(2.5px)';for(const ox of [-N,0,N])for(const oy of [-N,0,N])x2.drawImage(c,ox,oy);return c2}
//@ CBF stt7m4
const CBF=document.createElement('canvas'),cbx=CBF.getContext('2d');
//@ CAU1 1cwcloz
const CAU1=mkCaustic(41),CAU2=mkCaustic(57),CP1=wq.createPattern(CAU1,'repeat'),CP2=wq.createPattern(CAU2,'repeat');
//@ RAY 1babbhr
const RAY=(()=>{const c=document.createElement('canvas');c.width=64;c.height=256;const x=c.getContext('2d'),id=x.createImageData(64,256);for(let py=0;py<256;py++){const v=py/255,fv=Math.pow(1-v,1.6)*Math.min(1,v*14);for(let px=0;px<64;px++){const h=(px-31.5)/31.5,fh=Math.exp(-h*h*4.5),k=(py*64+px)*4;id.data[k]=205;id.data[k+1]=245;id.data[k+2]=255;id.data[k+3]=Math.round(255*fh*fv)}}x.putImageData(id,0,0);return c})();
//@ MOTE 1g09qj5
const MOTE=(()=>{const c=document.createElement('canvas');c.width=c.height=32;const x=c.getContext('2d'),gr=x.createRadialGradient(16,16,0,16,16,16);gr.addColorStop(0,'rgba(220,255,255,1)');gr.addColorStop(.25,'rgba(140,230,255,.55)');gr.addColorStop(1,'rgba(80,200,255,0)');x.fillStyle=gr;x.fillRect(0,0,32,32);return c})();
//@ WTX 6kpi35
const WTX=(()=>{const mk=(fn)=>{const c=document.createElement('canvas');c.width=512;c.height=48;fn(c.getContext('2d'));return c},mix=(a,b,k)=>'#'+a.map((v,i)=>Math.round(v+(b[i]-v)*k).toString(16).padStart(2,'0')).join('');
// rows from the far edge to the near edge: darker and flatter far off, wider and lighter ripples close by
const dash=(c,n,sd,cols)=>{for(let i=0;i<n;i++){const u=Math.sqrt((hsh(i,1,sd)%1000)/1000),y=Math.min(46,u*47|0),w=2+Math.round(u*(5+hsh(i,2,sd)%12)),x=hsh(i,3,sd)%512;c.fillStyle=cols[hsh(i,4,sd)%cols.length];for(const o of [0,-512]){c.fillRect(x+o,y,w,1);if(u>.55&&w>6)c.fillRect(x+o+3,y+1,w-5,1)}}};
return[mk(c=>{for(let y=0;y<48;y+=2){R(c,0,y,512,2,mix([19,54,92],[38,118,156],Math.pow(y/47,1.25)))}dash(c,300,151,['#1c4f7c','#23648e','#184570'])}),mk(c=>dash(c,120,152,['#3f93b8','#54acc8','#357fa8'])),mk(c=>dash(c,46,153,['#9fe0ee','#7fcfe4']))]})();
//@ wOpen 3gjiip
const wOpen=w=>!w.canal&&w.y0-w.bh-camY<VHz+4&&w.y0-camY>-6&&w.x1>camX-4&&w.x0<camX+VWz+4;
//@ drawWaterTop 1klb9us
function drawWaterTop(w){const cx=Math.floor(camX),a=Math.max(w.x0,cx),b=Math.min(w.x1,cx+VWz+2),n=b-a,h=w.bh,Y=w.y0-h-Math.round(camY);if(n<=0)return;const sy=48-h;
// behind it: the harbour mole by the city, open water further out
if(w.lake){const G=GY*T-Math.round(camY),H=Y-G,mole=Math.min(b,470*T);R(g,a-cx,G,n,H+1,'#142c50');for(let i=0;i<14;i++){const x=((hsh(i,7,154)%900+t*2)%900+900)%900-60;R(g,x|0,G+3+hsh(i,8,154)%Math.max(1,H-5),10+hsh(i,9,154)%22,1,'#1f4470')}
if(mole>a){R(g,a-cx,G+4,mole-a,H-4,'#23263c');R(g,a-cx,G+4,mole-a,2,'#4c5278');for(let x=Math.floor(a/22)*22;x<mole;x+=22)if(x>=a)R(g,x-cx,G+6,1,H-6,'#191b2c');for(let x=Math.ceil(a/88)*88;x<mole;x+=88){R(g,x-cx,G-5,2,9,'#2f3454');R(g,x-cx-1,G-7,4,2,'#8ff0ff')}}
}
for(const [i,v,s] of [[0,0,0],[1,5,.5],[2,-8,.8]]){let x=a;const off=Math.round(v*t+(s?Math.sin(t*.5+i)*3:0));while(x<b){const o=(((x+off)%512)+512)%512,q=Math.min(512-o,b-x);g.globalAlpha=i===2?.55+.25*Math.sin(t*.9):1;g.drawImage(WTX[i],o,sy,q,h,x-cx,Y,q,h);x+=q}}g.globalAlpha=1;
R(g,a-cx,Y,n,1,'#0e2744');R(g,a-cx,Y+1,n,1,'#4f8fb4');
// posts and piers that stand in it, with a little foam round their feet
for(const p of w.pil||[]){if(p.x+p.w<a||p.x>b)continue;const y=w.y0-Math.round(h*.45)-Math.round(camY),x=p.x-cx;R(g,x,Y-2,p.w,y-Y+2,p.c);R(g,x,Y-2,Math.max(1,p.w>>3),y-Y+2,p.h);R(g,x-2,y,p.w+4,1,'#9fe0ee');R(g,x-1,y+1,p.w+2,1,'#54acc8')}
if(w.pier){const [p0,p1]=w.pier,G=GY*T-Math.round(camY);if(p1>a&&p0<b){for(let x=p0+22;x<p1;x+=48){const y=w.y0-Math.round(h*.3)-Math.round(camY);R(g,x-cx,G+6,6,y-G-6,'#23263c');R(g,x-cx,G+6,1,y-G-6,'#565c86');R(g,x-cx-2,y,10,1,'#9fe0ee');R(g,x-cx-1,y+1,8,1,'#54acc8')}
R(g,p0-cx,G,p1-p0,8,'#0e0f1a');R(g,p0-cx,G,p1-p0,6,'#4a4058');R(g,p0-cx,G,p1-p0,1,'#7a6c90');for(let x=p0;x<p1;x+=7)R(g,x-cx,G+1,1,5,'#2c2438');R(g,p1-cx-2,G,2,8,'#2c2438')}}
if(w.lad!==undefined&&w.lad>=a&&w.lad<b){const x=w.lad-cx,y0=w.ly0-Math.round(camY),y1=w.y0-Math.round(camY);R(g,x+3,y0,2,y1-y0,'#4a5290');R(g,x+11,y0,2,y1-y0,'#4a5290');for(let y=y0+2;y<y1;y+=4)R(g,x+3,y,10,1,'#6a74b8')}}
//@ drawWaterSurf vfj2vx
function drawWaterSurf(VW,VH){for(const w of WATERS){if(!wOpen(w))continue;drawWaterTop(w.lake?{...w,x1:930*T}:w);
// the near edge, where the surface folds down into the cut
const cx=Math.floor(camX),a=Math.max(w.x0,cx),b=Math.min(w.x1,cx+VW+2);for(let px=a;px<b;px+=2){const sy=Math.round(w.y0+wvOff(px)),X=px-cx,Y=sy-Math.round(camY);if(sy>w.y0)R(g,X,Y-(sy-w.y0),2,sy-w.y0,'#26769c');R(g,X,Y,2,w.y0+WTOP-sy,'#1f4c74');R(g,X,Y,2,1,'#bdf0fa');R(g,X,Y+1,2,1,'#5a9ac8')}}}
//@ WEEDC 9mr9wa
const WEEDC=[['#0f4a3c','#1f7a58','#46b27a'],['#1b4a2c','#3a7a3c','#7ab84e'],['#3a2a4e','#6a3f7c','#a765a8']];
//@ drawWeeds ry8h2t
function drawWeeds(w,k,X0,X1,YB){const cx=Math.floor(camX),cy=Math.round(camY),px=(x,y,wd,h,c)=>{wq.fillStyle=c;wq.fillRect(Math.round((x-cx)*k),Math.round((y-cy)*k),Math.ceil(wd*k),Math.ceil(h*k))};
for(const s of w.weeds){if(s.x<camX-24||s.x>camX+VWz+24)continue;const by=w.lake?LBED(Math.floor(s.x/T))*T:w.y1,C=WEEDC[s.c],H=Math.min(s.h,by-w.y0-10);if(H<6)continue;const sw=i=>Math.round((Math.sin(t*.8+s.ph+i*.09)*2.2)*Math.min(1,i/16));
if(s.k===0){for(let i=0;i<H;i++){const x=s.x+sw(i);px(x,by-i-1,2,1,C[1]);if(i%5===2&&i>3){const d=(i/5|0)%2?1:-1;px(d>0?x+2:x-3,by-i-1,3,1,C[2]);px(d>0?x+3:x-3,by-i-2,2,1,C[1]);px(d>0?x+2:x-1,by-i,1,1,C[0])}}px(s.x+sw(H),by-H-2,1,2,C[2])}
else if(s.k===1){for(let j=0;j<5;j++){const h=Math.round(H*(.35+(hsh(s.x,j,155)%50)/100)),x0=s.x+j*3-6;for(let i=0;i<h;i++)px(x0+sw(i+j*3)+(i>h*.7?(j<2?-1:j>2?1:0):0),by-i-1,1,1,i<h*.3?C[0]:i>h*.8?C[2]:C[1])}}
else{const r=4+(s.x%4);for(let y=0;y<r+2;y++)for(let x=-r-1;x<=r+1;x++){const q=hsh(x+s.x,y,156)%5;if(x*x/((r+1)*(r+1))+y*y/((r+2)*(r+2))<1&&q)px(s.x+x+(y>r-2?sw(12):0),by-y-1,1,1,q===1?C[2]:q===2?C[0]:C[1])}}}}
//@ fq mm1ms2
let fq=null;
//@ LSPR wkr1q2
const LSPR=new Map();
//@ lifeSprite ron0mb
function lifeSprite(key,w,h,thr,al,fn){let c=LSPR.get(key);if(c)return c;c=document.createElement('canvas');c.width=w;c.height=h;const x=c.getContext('2d');fq=x;fn();fq=wq;
const id=x.getImageData(0,0,w,h),d=id.data;for(let i=0;i<d.length;i+=4){if(d[i+3]<thr)d[i+3]=0;else{d[i+3]=al;}}x.putImageData(id,0,0);c.ox=w>>1;c.oy=h>>1;LSPR.set(key,c);return c}
//@ blitLife xsr6e7
function blitLife(c,wx,wy,dir,k,SX,SY){wq.save();wq.imageSmoothingEnabled=false;wq.translate(SX(Math.round(wx)),SY(Math.round(wy)));wq.scale(dir*k,k);wq.drawImage(c,-c.ox,-c.oy);wq.restore()}
//@ drawWaterFX b2fecw
function drawWaterFX(){const W=WFX.width,H=WFX.height;wq.setTransform(1,0,0,1,0,0);wq.clearRect(0,0,W,H);if(inside)return;
const vw=Math.abs(zoom-1)>.001?VWz:VW,k=W/vw,SX=x=>(x-camX)*k,SY=y=>(y-camY)*k;
for(const w of WATERS){if(w.canal&&covA>.5)continue;const X0=Math.max(0,SX(w.x0)),X1=Math.min(W,SX(w.x1)),Y0=SY(w.y0),YB=SY(w.y1),Y1=Math.min(H,YB);if(X1<=X0||Y1<=0||Y0>=H)continue;
const depth=w.y1-w.y0,surf=x=>SY(w.y0+wvOff(x/k+camX)),open=!w.canal;wq.save();wq.beginPath();if(w.lake){wq.moveTo(SX(w.x0),surf(SX(w.x0)));for(let x=Math.max(SX(w.x0),-8);x<Math.min(SX(w.x1),W+8);x+=2)wq.lineTo(x,surf(x));wq.lineTo(SX(w.x1),surf(SX(w.x1)));for(let tx=Math.min(LK1,Math.ceil((camX+W/k)/T));tx>=Math.max(LK0,Math.floor(camX/T)-1);tx--){const by=SY(Math.max(LKS,LBED(tx))*T);wq.lineTo(SX((tx+1)*T),by);wq.lineTo(SX(tx*T),by)}wq.closePath()}else if(open){wq.moveTo(X0,surf(X0));for(let x=X0;x<X1;x+=2)wq.lineTo(x,surf(x));wq.lineTo(X1,surf(X1));wq.lineTo(X1,Y1);wq.lineTo(X0,Y1);wq.closePath()}else wq.rect(X0,Math.max(0,Y0-4*k),X1-X0,Y1-Math.max(0,Y0-4*k));wq.clip();wq.globalCompositeOperation='source-over';wq.globalAlpha=1;if(!w.canal)drawWeeds(w,k);if(w.lake)drawLakeLife(k,SX,SY);
const gr=wq.createLinearGradient(0,Y0,0,YB);gr.addColorStop(0,'rgba(60,190,215,.38)');gr.addColorStop(Math.min(.5,30/depth),'rgba(24,120,165,.5)');gr.addColorStop(.6,'rgba(10,62,112,.64)');gr.addColorStop(1,'rgba(5,22,54,.8)');wq.fillStyle=gr;wq.fillRect(X0,Y0,X1-X0,Y1-Y0);
// clear halo so the swimmer stays readable
if(pl.swim&&pl.x>w.x0-20&&pl.x<w.x1+20&&pl.y>w.y0-10&&pl.y<w.y1+30){const px=SX(pl.x),py=SY(pl.y-11),hr=wq.createRadialGradient(px,py,0,px,py,34*k);hr.addColorStop(0,'rgba(0,0,0,.72)');hr.addColorStop(.5,'rgba(0,0,0,.4)');hr.addColorStop(1,'rgba(0,0,0,0)');wq.globalCompositeOperation='destination-out';wq.fillStyle=hr;wq.fillRect(px-34*k,py-34*k,68*k,68*k)}
wq.globalCompositeOperation='lighter';
// surface glow
const sg=wq.createLinearGradient(0,Y0,0,Y0+48*k);sg.addColorStop(0,'rgba(140,235,255,.34)');sg.addColorStop(1,'rgba(140,235,255,0)');wq.fillStyle=sg;wq.fillRect(X0,Y0,X1-X0,48*k);
// god rays: soft cones of light slanting down from the surface, drifting and breathing
if(depth>40){const n=Math.ceil((w.x1-w.x0)/30);for(let i=0;i<n;i++){const h1=hsh(i,w.x0,11),base=w.x0+(i+.5)*(w.x1-w.x0)/n+((h1&63)-32)*.5,drift=Math.sin(t*.21+i*1.7)*14+Math.sin(t*.53+i*.9)*6,
inten=Math.max(0,.55+.45*Math.sin(t*.7+i*2.3)*Math.sin(t*.31+i*1.1)+.2*Math.sin(t*1.9+i*4.1));if(inten<.04)continue;
const len=Math.min(depth*1.15,120+((h1>>6)&127)),wid=9+((h1>>13)&15),ang=.3+Math.sin(t*.17+i)*.05,x=SX(base+drift);if(x<X0-80*k||x>X1+40*k)continue;
wq.save();wq.translate(x,Y0);wq.rotate(-ang);wq.globalAlpha=.2*inten;wq.drawImage(RAY,-wid*1.6*k,0,wid*3.2*k,len*k);wq.globalAlpha=.14*inten;wq.drawImage(RAY,-wid*.5*k,0,wid*k,len*.8*k);wq.restore()}}
// caustics, strongest near the surface and again on the bed
for(const [P2,ox,oy,sc,al] of [[CP1,t*9,t*4,.5,1],[CP2,-t*7,t*5,.62,.8]]){P2.setTransform(new DOMMatrix().translateSelf(SX(ox),SY(oy)).scaleSelf(k*sc,k*sc));wq.fillStyle=P2;
{const ch=Math.ceil(64*k);if(CBF.width!==W||CBF.height!==ch){CBF.width=W;CBF.height=ch}cbx.globalCompositeOperation='source-over';cbx.clearRect(0,0,W,ch);P2.setTransform(new DOMMatrix().translateSelf(SX(ox),SY(oy)-Y0).scaleSelf(k*sc,k*sc));cbx.fillStyle=P2;cbx.fillRect(X0,0,X1-X0,ch);cbx.globalCompositeOperation='destination-in';const mg=cbx.createLinearGradient(0,0,0,ch);mg.addColorStop(0,'rgba(0,0,0,1)');mg.addColorStop(.35,'rgba(0,0,0,.55)');mg.addColorStop(1,'rgba(0,0,0,0)');cbx.fillStyle=mg;cbx.fillRect(0,0,W,ch);wq.globalAlpha=al*.3;wq.drawImage(CBF,0,Y0);P2.setTransform(new DOMMatrix().translateSelf(SX(ox),SY(oy)).scaleSelf(k*sc,k*sc));wq.fillStyle=P2}
if(depth>40){wq.globalAlpha=al*.14;if(w.lake){wq.save();wq.beginPath();const a0=Math.max(LK0,Math.floor(camX/T)-1),a1=Math.min(LK1,Math.ceil((camX+W/k)/T));wq.moveTo(SX(a0*T),SY(Math.max(LKS,LBED(a0))*T)-24*k);for(let tx=a0;tx<=a1;tx++)wq.lineTo(SX(tx*T+8),SY(Math.max(LKS,LBED(tx))*T)-24*k);wq.lineTo(SX((a1+1)*T),SY(Math.max(LKS,LBED(a1))*T)-24*k);for(let tx=a1;tx>=a0;tx--){const by=SY(Math.max(LKS,LBED(tx))*T);wq.lineTo(SX((tx+1)*T),by);wq.lineTo(SX(tx*T),by)}wq.closePath();wq.clip();wq.fillRect(X0,0,X1-X0,H);wq.restore()}else wq.fillRect(X0,YB-22*k,X1-X0,22*k)}}wq.globalAlpha=1;if(w.lake)drawJellies(k,SX,SY);
// glowing motes drifting in the water
for(const q of w.motes){const x=SX(q.x+Math.sin(t*.3+q.ph)*10+((t*3)%20)),y=SY(q.y+Math.sin(t*.5+q.ph*1.3)*6);if(x<X0||x>X1||y<Y0||y>Y1)continue;const f=.35+.35*Math.sin(t*1.3+q.ph*3);wq.globalAlpha=f*(1-Math.min(.6,(q.y-w.y0)/depth*.6));const r=q.r*2.6*k;wq.drawImage(MOTE,x-r,y-r,r*2,r*2)}wq.globalAlpha=1;

// bubbles
wq.lineWidth=Math.max(1,.7*k);for(const b of BUBS){if(b.x<w.x0||b.x>w.x1||b.y<w.y0||b.y>w.y1)continue;const x=SX(b.x),y=SY(b.y),r=b.r*k;wq.strokeStyle='rgba(210,250,255,.75)';wq.beginPath();wq.arc(x,y,r,0,6.283);wq.stroke();wq.fillStyle='rgba(255,255,255,.8)';wq.fillRect(x-r*.45,y-r*.55,Math.max(1,r*.35),Math.max(1,r*.35))}
// the surface: a glowing rippling line, sparkles and splash rings
wq.globalCompositeOperation='lighter';const ns=Math.ceil((w.x1-w.x0)/12);for(let i=0;i<ns;i++){const s=Math.pow(Math.max(0,Math.sin(t*2.6+i*7.13)),10);if(s<.05)continue;const x=SX(w.x0+(hsh(i,w.x0,39)%(w.x1-w.x0))),y=surf(x);wq.globalAlpha=s;wq.drawImage(MOTE,x-5*k,y-5*k,10*k,10*k)}wq.globalAlpha=1;
for(const r of RIP){if(r.x<w.x0||r.x>w.x1||Math.abs(r.y-w.y0)>4)continue;const e=1-r.l/r.m,rr=(6+40*r.s*e)*k;wq.strokeStyle='rgba(210,250,255,'+(.7*(1-e))+')';wq.lineWidth=1.2*k;wq.beginPath();wq.ellipse(SX(r.x),surf(SX(r.x)),rr,rr*.22,0,0,6.283);wq.stroke()}
wq.restore();
// the glowing surface line rides exactly on the pixel wave
if(open){wq.save();wq.beginPath();wq.rect(X0,0,X1-X0,H);wq.clip();wq.globalCompositeOperation='lighter';wq.shadowColor='rgba(120,230,255,.9)';wq.shadowBlur=7*k;wq.strokeStyle='rgba(150,225,255,.55)';wq.lineWidth=1*k;wq.beginPath();for(let x=X0;x<=X1+2;x+=2){const y=surf(x)+.5*k;x===X0?wq.moveTo(x,y):wq.lineTo(x,y)}wq.stroke();wq.restore()}}}
//@ shipArt 1c4pgqj
function shipArt(W,H,o){const c=document.createElement('canvas');c.width=W;c.height=H;const x=c.getContext('2d'),wl=H-16,dk=wl-o.fb,L=[],S=[];
for(let y=dk;y<H;y++){const u=(y-dk)/(H-dk),xl=Math.round(4+u*u*22),xr=Math.round(W-3-Math.pow(u,1.4)*o.rake);R(x,xl,y,xr-xl,1,y<wl-1?o.hull:y<wl+1?'#8a91bc':'#322552')}
R(x,6,dk-2,W-12,2,'#7a5cff');for(let px=10;px<W-10;px+=6)R(x,px,dk-6,1,4,'#393f6c');R(x,8,dk-6,W-16,1,'#7a5cff');
for(let px=12;px<W-o.rake;px+=7)R(x,px,dk+3,1,1,'#44465e');
for(let px=24;px<W-o.rake-10;px+=16){disc(x,px,dk+10,2,'#141014');const lit=((px*7)%5)<3;if(lit){R(x,px-1,dk+9,2,2,'#9c74fb');L.push({x:px,y:dk+10,r:6})}}
const hx0=Math.round(W*o.h0),hx1=Math.round(W*o.h1);R(x,hx0,dk-o.hh,hx1-hx0,o.hh,'#2e3154');R(x,hx0-3,dk-o.hh-3,hx1-hx0+6,3,'#1b132b');for(let px=hx0+4;px<hx1-6;px+=9){R(x,px,dk-o.hh+5,5,6,'#101121');if((px*3)%4<3){R(x,px+1,dk-o.hh+6,3,4,'#9c74fb');L.push({x:px+2,y:dk-o.hh+8,r:7})}}
if(o.wh){const w0=Math.round(W*o.wh),wy=dk-o.hh-3;R(x,w0,wy-14,30,14,'#363a61');R(x,w0-2,wy-17,34,3,'#1b132b');R(x,w0+3,wy-11,24,6,'#93e7fc');L.push({x:w0+15,y:wy-8,r:10});for(let i=0;i<4;i++)R(x,w0+8+i*6,wy-11,1,6,'#242646')}
for(const sx0 of o.stacks){const sx=Math.round(W*sx0),top=dk-o.hh-o.sh;R(x,sx,top,10,o.sh,'#3d2d64');R(x,sx,top,2,o.sh,'#b3216f');R(x,sx,top,10,3,'#110c1b');R(x,sx-1,top+5,12,2,'#7a5cff');R(x,sx-1,top+o.sh*.5|0,12,2,'#7a5cff');S.push({x:sx+5,y:top})}
if(o.paddle){const px=Math.round(W*o.paddle),r=o.pr;for(let a=Math.PI;a<=2*Math.PI;a+=.02)for(let k=0;k<r;k++)R(x,Math.round(px+Math.cos(a)*k),Math.round(dk+6+Math.sin(a)*k),1,1,k>r-3?'#7a5cff':'#1f213a');for(let a=Math.PI;a<=2*Math.PI;a+=Math.PI/8)for(let k=4;k<r-3;k++)R(x,Math.round(px+Math.cos(a)*k),Math.round(dk+6+Math.sin(a)*k),1,1,'#393f6c');disc(x,px,dk+6,3,'#7a5cff')}
for(const m0 of o.masts||[]){const mx2=Math.round(W*m0),top=dk-o.mh;R(x,mx2,top,2,o.mh,'#232050');R(x,mx2-14,top+12,30,2,'#232050');for(let i=0;i<8;i++)R(x,mx2+2+i,top+i%2,1,1,'#cc1e7b');
const ln=(x0,y0,x1,y1)=>{const n=Math.max(Math.abs(x1-x0),Math.abs(y1-y0));for(let i=0;i<=n;i++)R(x,Math.round(x0+(x1-x0)*i/n),Math.round(y0+(y1-y0)*i/n),1,1,'#1b132b')};ln(mx2,top,10,dk-2);ln(mx2+1,top,W-o.rake*.3,dk-2)}
if(o.sprit){for(let i=0;i<34;i++)R(x,W-8+i*.0,dk-2-i*.4,1,1,'#232050');R(x,W-10,dk-6,10,3,'#232050')}
R(x,W-o.rake-24,dk+4,16,4,'#7a5cff');R(x,W-o.rake-23,dk+5,14,2,'#393f6c');return{c,L,S,wl}}
//@ SHIPS 1715sjp
const SHIPS=[{x:430*T,ph:0,a:shipArt(300,150,{fb:30,rake:46,hull:'#21222e',h0:.22,h1:.74,hh:22,wh:.55,stacks:[.38,.5],sh:54,paddle:.45,pr:34,masts:[.16,.84],mh:96})},
{x:449*T+4,ph:2,a:shipArt(120,90,{fb:20,rake:22,hull:'#222330',h0:.25,h1:.62,hh:16,wh:.36,stacks:[.5],sh:30,masts:[],mh:0})},
{x:458*T+8,ph:4,a:shipArt(300,170,{fb:28,rake:40,hull:'#24303a',h0:.3,h1:.66,hh:18,wh:.62,stacks:[.42],sh:42,masts:[.2,.5,.8],mh:120,sprit:1})}];
//@ shipY tkw73t
function shipY(s){return LKS*T-26-s.a.wl+Math.round(Math.sin(t*.8+s.ph)*1.2)}
//@ drawShips 1yq9l8q
function drawShips(){for(const s of SHIPS){const x=Math.round(s.x-camX);if(x>VWz+20||x+s.a.c.width<-20)continue;g.drawImage(s.a.c,x,Math.round(shipY(s)-camY))}}
