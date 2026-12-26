// The light canvas: opening it, cutting people, cars and houses out of it. Keep the "//@" lines as they are.
//@ GC iom9dw
const GC={};
//@ gspr 1idjy8x
function gspr(col){if(GC[col])return GC[col];const c=document.createElement('canvas');c.width=c.height=64;const x=c.getContext('2d'),gr=x.createRadialGradient(32,32,0,32,32,32);gr.addColorStop(0,col);gr.addColorStop(.3,col+'99');gr.addColorStop(.65,col+'2a');gr.addColorStop(1,col+'00');x.fillStyle=gr;x.fillRect(0,0,64,64);return GC[col]=c}
//@ glow 1pluhan
function glow(x,y,r,col,a){if(a<=0)return;g.globalAlpha=Math.min(1,a);g.drawImage(gspr(col),x-r,y-r,r*2,r*2);g.globalAlpha=1}
//@ glowE 2r9nqy
function glowE(x,y,rx,ry,col,a){g.globalAlpha=Math.min(1,a);g.drawImage(gspr(col),x-rx,y-ry,rx*2,ry*2);g.globalAlpha=1}
//@ LIT 110yyb6
const LIT=document.createElement('canvas'),litg=LIT.getContext('2d'),mkCv=(w,h)=>{const c=document.createElement('canvas');c.width=w;c.height=h;return c},LI2=mkCv(8,8),li2=LI2.getContext('2d');
//@ OLSB lqm8s2
const OLSB=[];
//@ OLS nhsanv
let OLS=null,olg=null;
//@ LTK 19efokf
let LTK=2,LITQ=1;
//@ litOpen u2jyna
function litOpen(c,VW,VH){LTK=CO.w<384?LIT.height/VH:LIT.width/VW;c.setTransform(1,0,0,1,0,0);c.globalCompositeOperation='source-over';c.globalAlpha=1;c.clearRect(0,0,LIT.width,LIT.height);c.setTransform(LTK,0,0,LTK,0,0);c.globalCompositeOperation='lighter';c.imageSmoothingEnabled=true;return c}
//@ streetLayer 15a2n0z
function streetLayer(VW,VH,f){const G=g;OLS=bufCv(OLSB,VW*WN,VH*WN);olg=OLS.k;olg.imageSmoothingEnabled=false;olg.setTransform(WN,0,0,WN,0,0);olg.globalAlpha=1;olg.globalCompositeOperation='source-over';olg.clearRect(0,0,VW+2,VH+2);g=olg;f();g=G;g.drawImage(OLS,0,0,VW*WN,VH*WN,0,0,VW,VH)}
//@ cutOut 2bid2y
const cutOut=(cv,x,y,w,h,a)=>{const s=g.imageSmoothingEnabled;g.imageSmoothingEnabled=false;g.globalCompositeOperation='destination-out';g.globalAlpha=a;const n=cv===OLS?WN:1;g.drawImage(cv,0,0,w*n,h*n,x,y,w,h);g.globalAlpha=1;g.globalCompositeOperation='lighter';g.imageSmoothingEnabled=s};
//@ onFloor new
// light that lies on the floor, f draws it: whoever and whatever stands there is in front of it, with the shadow at the feet (cut twice, so the faint shadow shows too).
// x, y = middle on the screen, rx, ry = how far it can reach
function onFloor(x,y,rx,ry,f){if(LI2.width!==LIT.width||LI2.height!==LIT.height){LI2.width=LIT.width;LI2.height=LIT.height}const X=Math.max(0,Math.floor((x-rx)*LTK)),Y=Math.max(0,Math.floor((y-ry)*LTK)),W=Math.min(LIT.width,Math.ceil((x+rx)*LTK))-X,H=Math.min(LIT.height,Math.ceil((y+ry)*LTK))-Y;if(W<=0||H<=0)return;
const G=g,k=li2;k.save();k.setTransform(1,0,0,1,0,0);k.globalAlpha=1;k.clearRect(X,Y,W,H);k.beginPath();k.rect(X,Y,W,H);k.clip();k.setTransform(LTK,0,0,LTK,0,0);k.globalCompositeOperation='lighter';k.imageSmoothingEnabled=true;g=k;f();
for(let i=0;i<2;i++){cutOut(OLS,0,0,VWz,VHz,1);for(const q of RDI)if(q.x<x+rx&&q.x+q.w>x-rx&&q.y<y+ry&&q.y+q.h>y-ry)cutOut(q.q,q.x,q.y,q.w,q.h,1)}
k.restore();g=G;g.save();g.setTransform(1,0,0,1,0,0);g.globalAlpha=1;g.drawImage(LI2,X,Y,W,H,X,Y,W,H);g.restore()}
//@ RDI 1xz3unf
const RDI=[],RDC=[],RDW=[];
//@ rdN 1dm4ppy
let rdN=0,rdW=0;
//@ rdItem 17cnu8m
function rdItem(c,f){const o=c.o||c,wide=c.lot||c.fk===drawYard||c.fk===drawRail||c.wk||o===pl&&(!pl.ground||pl.ej)||c.ej,G=g;let q,x=0,y=0,w=VWz,h=VHz;if(wide){q=bufCv(RDW[rdW]=RDW[rdW]||[],w+2,h+2);rdW++}else{q=RDC[rdN]=RDC[rdN]||mkCv(172,168);rdN++;const X=c.isl?CDS.cx:c.fk===drawTruck?TRK.x:o.x,L=c.isl?CDS.y:dly(c),b=c.xq?c.b:roadTop(X)+L;w=172;h=168;x=Math.round(X-camX)-86;y=Math.round(b-camY)-130;if(x>VWz||x+w<0||y>VHz||y+h<0)return}
const k=q.k=q.k||q.getContext('2d');k.setTransform(1,0,0,1,0,0);k.globalAlpha=1;k.globalCompositeOperation='source-over';k.imageSmoothingEnabled=false;k.clearRect(0,0,Math.min(q.width,w+2),h+2);k.translate(-x,-y);g=k;f();g=G;g.drawImage(q,0,0,w,h,x,y,w,h);RDI.push({c,o,q,x,y,w,h})}
