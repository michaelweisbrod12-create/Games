// The places of the opening scene: the sky above the clouds, the battle sky, and the rooms and decks of the Empire airship. Keep the "//@" lines as they are.
// Empire style: dark, angular, every light purple. All of it is painted the first time it is shown.
//@ EMP 1fvr8fh
const EMP={k:'#0a0a12',a:'#10101a',b:'#171724',c:'#1f1f2e',d:'#262737',e:'#343549',f:'#40415a',g:'#535472',h:'#757698',i:'#b9badb',p0:'#24183f',p1:'#5a3aa8',p2:'#9a62ff',p3:'#d9c4ff'};
//@ OPH 18qc7j3
const OPH=432,OPF=300;
//@/
// height of a painted place, and the height of its floor
//@ OPP 2hr38p
const OPP={},OPB=[0,8,2,10,12,4,14,6,3,11,1,9,15,7,13,5];
//@ opPat 1jxf1zz
function opPat(a,b,n){return OPP[a+b+n]=OPP[a+b+n]||(()=>{const c=mkCv(4,4),k=c.getContext('2d');for(let i=0;i<16;i++)R(k,i&3,i>>2,1,1,OPB[i]<n?b:a);return k.createPattern(c,'repeat')})()}
//@ opLine 17ymjla
function opLine(c,x0,y0,x1,y1,col){const n=Math.max(1,Math.round(Math.max(Math.abs(x1-x0),Math.abs(y1-y0))));c.fillStyle=col;for(let i=0;i<=n;i++)c.fillRect(Math.round(x0+(x1-x0)*i/n),Math.round(y0+(y1-y0)*i/n),1,1)}
//@/
// a flat plate with straight edges: colour a at the top runs into b at the bottom; hi = lit upper edges, lo = lower edges
//@ opPoly bkjtqo
function opPoly(c,p,a,b,hi,lo){let y0=1e9,y1=-1e9;for(const q of p){y0=Math.min(y0,q[1]);y1=Math.max(y1,q[1])}
for(let y=Math.round(y0);y<y1;y++){const X=[];for(let i=0;i<p.length;i++){const [ax,ay]=p[i],[bx,by]=p[(i+1)%p.length],m1=y+.5;if(ay<=m1!==by<=m1)X.push(ax+(m1-ay)/(by-ay)*(bx-ax))}X.sort((u,v)=>u-v);c.fillStyle=b&&b!==a?opPat(a,b,Math.round(clamp((y-y0)/(y1-y0),0,1)*16)):a;for(let i=0;i+1<X.length;i+=2){const l=Math.round(X[i]),r=Math.round(X[i+1]);c.fillRect(l,y,r-l,1)}}
if(!hi&&!lo)return;let ar=0;for(let i=0;i<p.length;i++){const q=p[(i+1)%p.length];ar+=p[i][0]*q[1]-q[0]*p[i][1]}for(let i=0;i<p.length;i++){const u=p[i],v=p[(i+1)%p.length],up=(v[0]-u[0])*(ar>0?1:-1),col=up>0?hi:lo;if(col&&up)opLine(c,u[0],Math.round(u[1])-(up>0?0:1),v[0]-(up>0?1:0),Math.round(v[1])-(up>0?0:1),col)}}
//@/
// a purple light strip, let into the metal; L collects its shine
//@ opStrip 11o7rm9
function opStrip(c,L,x0,y0,x1,y1,a=.5,r=15){const v=Math.abs(y1-y0)>Math.abs(x1-x0);for(const o of [-1,1])opLine(c,x0+(v?o:0),y0+(v?0:o),x1+(v?o:0),y1+(v?0:o),EMP.k);opLine(c,x0,y0,x1,y1,EMP.p2);const dx=(x1-x0)*.2,dy=(y1-y0)*.2;opLine(c,x0+dx,y0+dy,x1-dx,y1-dy,EMP.p3);const n=Math.max(1,Math.round(Math.hypot(x1-x0,y1-y0)/(r*1.1)));for(let i=0;i<n;i++)L.push([x0+(x1-x0)*(i+.5)/n,y0+(y1-y0)*(i+.5)/n,r,r,a]);if(L.fix)L.fix.push(['strip',Math.round((x0+x1)/2),Math.round((y0+y1)/2),Math.abs(x1-x0)+1,Math.abs(y1-y0)+1])}
//@/
// the sign of the Empire: a blade between two wings
//@ opSign 1idghw4
function opSign(c,x,y,s,a=EMP.p2,b=EMP.p3){for(const k of [-1,1]){opPoly(c,[[x+k*s*.36,y-s*.1],[x+k*s*1.25,y-s*.85],[x+k*s*.98,y-s*.1],[x+k*s*.36,y+s*.55]],a);opPoly(c,[[x+k*s*.36,y+s*.62],[x+k*s*.86,y+s*.12],[x+k*s*.7,y+s*.6],[x+k*s*.3,y+s*.98]],a)}opPoly(c,[[x,y-s],[x+s*.26,y],[x,y+s*1.45],[x-s*.26,y]],a);opPoly(c,[[x,y-s*.6],[x+s*.1,y],[x,y+s*.9],[x-s*.1,y]],b)}
//@/
// a frame of the hull: post, foot and two knees
//@ opRib gr1j5d
function opRib(c,L,x,y0,y1,kn=28){const E=EMP;for(const k of [-1,1]){opPoly(c,[[x+k*6,y0],[x+k*(6+kn),y0],[x+k*6,y0+kn*1.2]],E.f,E.d,E.h,E.k);opPoly(c,[[x+k*6,y0+4],[x+k*(kn-4),y0+4],[x+k*6,y0+kn*.9]],E.b,E.a);opPoly(c,[[x+k*6,y1-22],[x+k*14,y1-6],[x+k*14,y1],[x+k*6,y1]],E.f,E.c)}
R(c,x-7,y0,14,y1-y0,E.k);opPoly(c,[[x-6,y0],[x+6,y0],[x+6,y1],[x-6,y1]],E.f,E.d);R(c,x-6,y0,1,y1-y0,E.h);R(c,x+4,y0,2,y1-y0,E.c);R(c,x-3,y0,1,y1-y0,E.e);for(let y=y0+kn+8;y<y1-26;y+=22){R(c,x-5,y,2,1,E.i);R(c,x+3,y,1,1,E.g)}
opPoly(c,[[x-9,y0+kn+2],[x+9,y0+kn+2],[x+6,y0+kn+8],[x-6,y0+kn+8]],E.g,E.e,E.i,E.k);opPoly(c,[[x-6,y1-26],[x+6,y1-26],[x+9,y1-20],[x-9,y1-20]],E.g,E.e,E.i,E.k);if(L)opStrip(c,L,x,y0+kn+13,x,y1-31,.42,16)}
//@/
// wall plates between x0 and x1, with slanted seams, rivets and sunk fields
//@ opWall coe70i
function opWall(c,x0,x1,y0,y1,sd=0){const E=EMP;opPoly(c,[[x0,y0],[x1,y0],[x1,y1],[x0,y1]],E.d,E.b);const h=y1-y0,m1=y0+Math.round(h*.42);
for(let x=x0-40,i=0;x<x1;x+=46,i++){const q=hsh(i,sd,701),cl=v=>clamp(v,x0,x1);if(q%3===0)opPoly(c,[[cl(x+14),y0],[cl(x+60),y0],[cl(x+46),m1],[cl(x),m1]],E.e,E.c);if(q%4===1)opPoly(c,[[cl(x),m1],[cl(x+46),m1],[cl(x+60),y1],[cl(x+14),y1]],E.c,E.a);
for(let y=y0;y<y1;y++){const X=Math.round(y<m1?x+14*(1-(y-y0)/(m1-y0)):x+14*(y-m1)/(y1-m1));if(X>=x0&&X<x1-1){R(c,X,y,1,1,E.a);R(c,X+1,y,1,1,E.e);if((y-y0)%9===4){if(X+4<x1)R(c,X+4,y,1,1,E.g);if(X-3>x0)R(c,X-3,y,1,1,E.f)}}}}
R(c,x0,m1-1,x1-x0,1,E.f);R(c,x0,m1,x1-x0,2,E.k);R(c,x0,m1+2,x1-x0,1,E.e);opPoly(c,[[x0,y1-13],[x1,y1-13],[x1,y1],[x0,y1]],E.c,E.a,E.f);for(let x=x0+3;x<x1-5;x+=9)opPoly(c,[[x+3,y1-9],[x+7,y1-9],[x+4,y1-3],[x,y1-3]],E.k);
// soot and scratches
for(let i=0;i<(x1-x0)/7;i++){const q=hsh(i,sd,703),x=x0+q%(x1-x0-6),y=y0+4+(q>>>9)%(h-26);R(c,x,y,1+(q>>5)%4,1,(q>>4)%2?E.a:E.f)}}
//@/
// a sunk field with six corners
//@ opSunk 1k61ym5
function opSunk(c,x,y,w,h,k=8,a=EMP.a,b=EMP.b){const P=o=>[[x+k-o,y-o],[x+w-k+o,y-o],[x+w+o,y+k],[x+w+o,y+h-k],[x+w-k+o,y+h+o],[x+k-o,y+h+o],[x-o,y+h-k],[x-o,y+k]];opPoly(c,P(3),EMP.f,EMP.d,EMP.h,EMP.k);opPoly(c,P(1),EMP.k);opPoly(c,P(0),a,b)}
//@/
// pipes and cables along a wall
//@ opPipes 108973u
function opPipes(c,x0,x1,y,n=3){const E=EMP;for(let i=0;i<n;i++){const h=[4,2,3][i%3],Y=y+[0,6,10][i%3];R(c,x0,Y,x1-x0,h,E.c);R(c,x0,Y,x1-x0,1,i%3?E.g:E.h);R(c,x0,Y+h,x1-x0,1,E.k)}for(let x=x0+11;x<x1-8;x+=34){opPoly(c,[[x,y-2],[x+5,y-2],[x+7,y+14],[x-2,y+14]],E.f,E.d,E.h,E.k);R(c,x+2,y+1,1,1,E.i)}}
//@/
// the floor, and what is above and below the room: beams, struts, ducts
//@ opHull ebncwr
function opHull(c,x0,x1,y0){const E=EMP,W=x1-x0;R(c,x0,0,W,y0,E.a);R(c,x0,OPF,W,OPH-OPF,E.a);const truss=(a,b)=>{for(let x=x0-30;x<x1;x+=b-a){for(const o of [0,1,2,3]){opLine(c,x+o,a,x+(b-a)+o,b,o?E.c:E.e);opLine(c,x+(b-a)+o,a,x+o,b,o===3?E.d:E.b)}}};
truss(10,y0-22);truss(OPF+20,OPH-34);for(const [y,h] of [[0,10],[y0-22,8],[OPH-34,8]]){R(c,x0,y,W,h,E.d);R(c,x0,y,W,1,E.f);R(c,x0,y+h,W,2,E.k);for(let x=x0+4;x<x1;x+=12)R(c,x,y+4,2,1,E.g)}
for(let x=x0+40;x<x1-60;x+=190){opPoly(c,[[x+8,40],[x+72,40],[x+84,54],[x+72,68],[x+8,68],[x-4,54]],E.e,E.b,E.g,E.k);for(let i=0;i<5;i++)R(c,x+14+i*11,46,5,16,E.k)}
// ceiling edge
opPoly(c,[[x0,y0-12],[x1,y0-12],[x1,y0],[x0,y0]],E.f,E.c,E.h,E.k);for(let x=x0+6;x<x1;x+=16)opPoly(c,[[x+3,y0-8],[x+11,y0-8],[x+8,y0-3],[x,y0-3]],E.a);
opFloor(c,x0,x1)}
//@ opFloor 1w2sfof
function opFloor(c,x0,x1){const E=EMP,F=OPF;R(c,x0,F,x1-x0,1,E.i);R(c,x0,F+1,x1-x0,3,E.g);R(c,x0,F+4,x1-x0,1,E.k);opPoly(c,[[x0,F+5],[x1,F+5],[x1,F+16],[x0,F+16]],E.e,E.c);R(c,x0,F+16,x1-x0,4,E.k);for(let x=x0+2;x<x1-6;x+=8){R(c,x,F+2,5,1,E.f);opPoly(c,[[x+3,F+7],[x+6,F+7],[x+3,F+13],[x,F+13]],E.a)}for(let x=x0+48;x<x1;x+=64){R(c,x,F,1,16,E.k);R(c,x+1,F+1,1,14,E.h)}}
//@/
// a door with a pointed frame; open 0..1 slides the two halves apart
//@ opDoor smqv5u
function opDoor(c,L,x,open=0,txt=''){const E=EMP,F=OPF,w=34,h=58,fr=o=>[[x-w/2-o,F],[x-w/2-o,F-h+12-o*.4],[x-w/2+10-o*.6,F-h-o],[x+w/2-10+o*.6,F-h-o],[x+w/2+o,F-h+12-o*.4],[x+w/2+o,F]];opPoly(c,fr(8),E.g,E.d,E.i,E.k);opPoly(c,fr(5),E.k);opPoly(c,fr(3),E.e,E.c);opPoly(c,fr(0),E.k);
c.save();c.beginPath();c.rect(x-w/2,F-h,w,h);c.clip();for(const k of [-1,1]){const o=k*open*w*.42,P=[[x+o,F-h],[x+o+k*w/2,F-h],[x+o+k*w/2,F],[x+o,F]];if(open===0||k>0||1)opPoly(c,P,E.e,E.b);opPoly(c,[[x+o+k*3,F-h+18],[x+o+k*13,F-h+26],[x+o+k*13,F-14],[x+o+k*3,F-22]],E.b,E.a,E.k,E.g);R(c,x+o+(k<0?-1:0),F-h,1,h,k<0?E.k:E.g);for(let y=F-h+22;y<F-24;y+=5)R(c,x+o+(k<0?-11:5),y+4,6,1,E.d)}c.restore();
const cut=fr(1);for(const [i,j,X,Y] of [[1,2,x-w/2,F-h],[4,3,x+w/2,F-h]])opPoly(c,[[X,Y-1],cut[i],cut[j]],E.e);opStrip(c,L,x-9,F-h-13,x+9,F-h-13,.55,13);if(txt){const q=pfw(txt)+8;opPoly(c,[[x-q/2-4,F-h-27],[x+q/2+4,F-h-27],[x+q/2,F-h-17],[x-q/2,F-h-17]],E.b,E.a,E.f,E.k);ptxt(c,txt,x-pfw(txt)/2,F-h-24,E.i)}}
//@/
// boxes with bevelled corners
//@ opBox 1gvegqc
function opBox(c,x,y,w,h,sg=0){const E=EMP,k=5;opPoly(c,[[x+k,y-h],[x+w-k,y-h],[x+w,y-h+k],[x+w,y],[x,y],[x,y-h+k]],E.f,E.c,E.h,E.k);R(c,x,y-h+k,1,h-k,E.g);R(c,x+w-1,y-h+k,1,h-k,E.b);opPoly(c,[[x+5,y-h+6],[x+w-5,y-h+6],[x+w-5,y-6],[x+5,y-6]],E.d,E.b,E.k,E.g);opLine(c,x+6,y-7,x+w-7,y-h+7,E.f);opLine(c,x+7,y-7,x+w-6,y-h+7,E.k);for(const X of [x+2,x+w-4])for(const Y of [y-h+7,y-4])R(c,X,Y,2,1,E.i);if(sg){opPoly(c,[[x+w/2-9,y-h/2-8],[x+w/2+9,y-h/2-8],[x+w/2+7,y-h/2+9],[x+w/2-7,y-h/2+9]],E.a);opSign(c,x+w/2,y-h/2-1,5)}}
//@/
// a long pointed banner with the sign
//@ opFlag 1eib276
function opFlag(c,x,y,h,w=22){const E=EMP;R(c,x-w/2-3,y-3,w+6,3,E.g);R(c,x-w/2-3,y-3,w+6,1,E.i);opPoly(c,[[x-w/2,y],[x+w/2,y],[x+w/2,y+h-12],[x,y+h],[x-w/2,y+h-12]],'#2b1a50','#150d28');for(const k of [-1,1]){opLine(c,x+k*(w/2-2),y,x+k*(w/2-2),y+h-13,EMP.p1);opLine(c,x+k*(w/2-2),y+h-13,x,y+h-3,EMP.p1)}for(let i=0;i<3;i++)R(c,x-w/4+i*w/4|0,y+1,1,h-14,i%2?'#1c1136':'#34205f');opSign(c,x,y+h*.4,w*.34)}
//@/
// ---------- clouds: a strip that repeats, made of round puffs on puffs, softened, then cut into five colours. top(x) = where the cloud begins, C = colours from lit to dark ----------
//@ opBank l9ghhg
function opBank(w,h,sd,C,top,r0=16,ed=0){const c=mkCv(w,h),Z=new Float32Array(w*h).fill(-1e9),r=mkR(sd);let V=new Float32Array(w*h);
const puff=(cx,cy,rr,z0)=>{const lo=ed?Math.max(0,Math.ceil(cx-rr)):Math.ceil(cx-rr),hi=ed?Math.min(w-1,cx+rr):cx+rr;for(let y=Math.max(0,Math.ceil(cy-rr));y<=Math.min(h-1,cy+rr);y++)for(let x=lo;x<=hi;x++){const dx=(x-cx)/rr,dy=(y-cy)/rr,q=1-dx*dx-dy*dy;if(q<=0)continue;const z=z0+Math.sqrt(q)*rr,j=y*w+((x%w)+w)%w;if(z>Z[j]){Z[j]=z;V[j]=dy*.95-dx*.4-Math.sqrt(q)*.25}}};
const st=r0*1.5;for(let y=0,j=0;y<h+r0*2;y+=st,j++){const n=Math.ceil(w/(r0*1.7));for(let i=0;i<n;i++){const x=((i+(j%2)*.5+r()*.8)*w/n)%w,y0=top(x),e=y;if(y0+e-r0*2>h)continue;const R1=r0*(.8+r()*.9)*(1+.5*clamp(e/(r0*4),0,1)),cy=y0+e+R1*.8+(r()-.5)*r0*.7,z=e*.35+r()*r0*.9;puff(x,cy,R1,z);for(let k=0;k<7;k++){const a=-Math.PI*(r()*1.25-.12),d=R1*(.62+r()*.3);puff(x+Math.cos(a)*d,cy+Math.sin(a)*d,R1*(.24+r()*.3),z+R1*.42)}}}
// soften the light, so the puffs melt together
for(const rad of [Math.max(1,r0*.16|0),Math.max(1,r0*.1|0)])for(const hz of [1,0]){const B=new Float32Array(w*h);for(let y=0;y<h;y++)for(let x=0;x<w;x++){const j=y*w+x;if(Z[j]<-1e8)continue;let q=0,n=0;for(let d=-rad;d<=rad;d++){const X=hz?((x+d)%w+w)%w:x,Y=hz?y:y+d;if(Y<0||Y>=h)continue;const m1=Y*w+X;if(Z[m1]<-1e8)continue;q+=V[m1];n++}B[j]=q/n}V=B}
const k=c.getContext('2d'),im=k.createImageData(w,h),P=C.map(q=>parseInt(q.slice(1),16)),f1=Math.PI*2/w;for(let x=0;x<w;x++){const y0=top(x),big=.35*Math.sin(x*f1*3+sd)+.25*Math.sin(x*f1*7+sd*2);for(let y=0;y<h;y++){const j=y*w+x;if(Z[j]<-1e8)continue;const e=y-y0,v=1.5+V[j]*2+clamp(e/(r0*9),0,1.3)*1.25+big*Math.sin(e/(r0*2.4)+x*f1*5)+(OPB[(x&3)+(y&3)*4]/16-.5)*.55,q=P[clamp(Math.floor(v),0,4)];im.data[j*4]=q>>16;im.data[j*4+1]=q>>8&255;im.data[j*4+2]=q&255;im.data[j*4+3]=255}}k.putImageData(im,0,0);return c}
//@ opTile 1h2smc4
function opTile(im,sh,y,VW,fill,VH){let x=-(((Math.round(sh))%im.width+im.width)%im.width);for(;x<VW;x+=im.width)g.drawImage(im,x,Math.round(y));if(fill&&y+im.height<VH)R(g,0,Math.round(y)+im.height-1,VW,VH,fill)}
//@ opGrad 107wxpn
function opGrad(C,y0,y1,VW,VH){const n=C.length-1;for(let y=0;y<VH;y+=2){const u=clamp((y-y0)/(y1-y0),0,1)*n,i=Math.min(n-1,u|0),s=Math.round((u-i)*16);g.save();g.fillStyle=opPat(C[i],C[i+1],s);g.fillRect(0,y,VW,2);g.restore()}}
//@ OPK z3d06g
const OPK={},opK=(k,f)=>OPK[k]=OPK[k]||f();
//@ OPCOL 2jkkkc
const OPCOL={calm:['#fff6e4','#ffd9b8','#f0aeb0','#b98ab8','#7c70ae'],calmFar:['#ffe9cf','#fbcdb4','#e8adb4','#c79cbf','#a690c2'],war:['#8d84a8','#5f5880','#3f3a5e','#2a2744','#1a1930'],warFar:['#6d6590','#4f4872','#3a3458','#2d2948','#252240'],fire:['#b0707a','#74506e','#46385c','#2b2644','#1a1930']};
//@/
// calm: gold morning, sun, the real Alps standing out of a sea of clouds
//@ opCalm 1e22y5e
function opCalm(L){const w=(a,b,s)=>x=>a+b*Math.sin(x/1024*Math.PI*2*s)+b*.6*Math.sin(x/1024*Math.PI*2*(s*2+1)+2);const top=x=>{const d=Math.abs(x-512)/300;return 26+330*Math.min(1,d*d*.9+Math.max(0,d-.45)*.55)+9*Math.sin(x*.07)};
return[['Sky',(VW,VH)=>{opGrad(['#3f5fae','#6f8fd0','#a9b6e2','#ecc9d2','#ffdcae','#ffe9c4'],-150-camY,250-camY,VW,VH);const X=Math.round(VW*.72-camX*.02),Y=Math.round(176-camY);for(const [r,a] of [[150,.13],[96,.16],[58,.22],[34,.3]]){g.globalAlpha=a;disc(g,X,Y,r,'#fff1c8')}g.globalAlpha=1;disc(g,X,Y,17,'#fffdf0');for(let i=0;i<7;i++){const y=60+i*17,x=((hsh(i,1,811)%900-camX*.04+t*.6)%900+900)%900-160;g.globalAlpha=.5;for(let j=0;j<4;j++)R(g,Math.round(x+j*17),y+j*2-camY,70+hsh(i,j,812)%60,1,j%2?'#fff3e0':'#ffffff')}g.globalAlpha=1}],
['Mountains above the clouds',(VW,VH)=>{const y=Math.round(262-camY);g.globalAlpha=1;g.drawImage(opK('c0',()=>{const c=mkCv(PANO.width,PANO.height),k=c.getContext('2d');k.drawImage(PANO,0,0);k.globalCompositeOperation='source-atop';k.globalAlpha=.5;R(k,0,0,c.width,c.height,'#a987b4');return c}),Math.round(-60-camX*.05),y-PANO.height);g.globalAlpha=1;for(let i=0;i<20;i++){g.globalAlpha=.035*i*.5;R(g,0,y-40+i*2,VW,2,'#ffdcc0')}g.globalAlpha=1}],
['Far sea of clouds',(VW,VH)=>{opTile(opK('c1',()=>opBank(1024,90,31,OPCOL.calmFar,w(12,5,3),7)),camX*.1+t,232-camY,VW,'#c79cbf',VH);opTile(opK('c2',()=>opBank(1024,120,32,OPCOL.calmFar,w(14,8,2),11)),camX*.22+t*2,254-camY,VW,'#b795c0',VH)}],
['Near sea of clouds',(VW,VH)=>{opTile(opK('c3',()=>opBank(1024,170,33,OPCOL.calm,w(24,14,2),18)),camX*.5+t*4,284-camY,VW,'#7c70ae',VH)}],
['The cloud of the dive',(VW,VH)=>{const c=opK('c4',()=>opBank(1024,430,34,OPCOL.calm,top,24,1));g.drawImage(c,Math.round(1230-512-camX),4-camY);if(434-camY<VH)R(g,Math.max(0,718-camX),434-camY,VW,VH,'#7c70ae')}],
['Wisps in front',(VW,VH)=>{const c=opK('c5',()=>opBank(1024,120,35,OPCOL.calm,w(56,34,2),15));g.globalAlpha=.8;opTile(c,camX*1.5+t*14,350-camY,VW,'#7c70ae',VH);g.globalAlpha=1}]]}
//@/
// battle: the same height, but storm clouds and guns. Always five layers: 0 sky, 1 far, 2 behind the ship, 3 and 4 in front of it (Movement counts on that). only = 3: open sky for a long fight, all clouds drift. The ship comes out between the two big clouds
//@ opWar m50ia9
function opWar(L,only){const w=(a,b,s)=>x=>a+b*Math.sin(x/1024*Math.PI*2*s+1)+b*.6*Math.sin(x/1024*Math.PI*2*(s*2+1)+2),back=x=>64+Math.max(0,Math.abs(x-640)-150)*1.15+14*Math.sin(x*.045),front=x=>{const d=Math.abs(x-640);return 185-Math.min(1,d/330)*75+Math.max(0,d-420)*1.3+9*Math.sin(x*.06)};
const A=[['Sky',(VW,VH)=>{opGrad(['#0f0d20','#1a1634','#2c2148','#4a2c56','#7a3f5c','#b0604e'],-170-camY,280-camY,VW,VH);for(let i=0;i<5;i++){const y=40+i*31;g.globalAlpha=.35;for(let j=0;j<5;j++)R(g,Math.round(((hsh(i,2,821)%900-camX*.05+t*3)%1100+1100)%1100-200+j*23),y+j*3-camY,120,2,j%2?'#2a2040':'#3d2a50')}g.globalAlpha=1;bsSky(VW,VH);bsRoof(VW,VH)}],
['Far clouds, fleet and gunfire',(VW,VH)=>{opTile(opK('w0',()=>opBank(1400,200,46,['#7e4f62','#623f5a','#4c3350','#3c2a48','#302540'],w(66,34,3),12)),camX*.05+t*1.2,112-camY,VW,'#302540',VH);bsFleet(VW);bsFar(VW,VH);
opTile(opK('w1',()=>opBank(1024,240,41,OPCOL.warFar,w(74,30,2),13)),camX*.12+t*3,140-camY,VW,'#252240',VH);

bsNear(VW,VH)}],
['Cloud behind the ship',(VW,VH)=>{const c=opK('w2',()=>opBank(1280,420,42,OPCOL.war,back,24,1));g.drawImage(c,Math.round(-camX*.8-42),-24-camY);bsLit(VW)}],
['Cloud in front of the ship',(VW,VH)=>{const c=opK('w3',()=>opBank(1280,330,43,OPCOL.war,front,20,1));g.drawImage(c,Math.round(-camX+60),102-camY)}],
['Near storm clouds',(VW,VH)=>{opTile(opK('w4',()=>opBank(1024,150,44,OPCOL.fire,w(30,16,3),17)),camX*1.15+t*16,296-camY,VW,'#1a1930',VH);bsAsh(VW,VH)}]];if(only===3)return[A[0],A[1],['Clouds behind the ship',(VW,VH)=>{opTile(opK('w5',()=>opBank(1024,190,45,OPCOL.war,w(40,26,2),20)),camX*.5+t*9,268-camY,VW,'#1a1930',VH);bsLit(VW)}],['Clouds in front of the ship',(VW,VH)=>{opTile(opK('w6',()=>opBank(1400,210,48,OPCOL.war,w(84,24,3),24)),camX*.9+t*22,332-camY,VW,'#1a1930',VH)}],['Near storm clouds',(VW,VH)=>{opTile(opK('w4',()=>opBank(1024,150,44,OPCOL.fire,w(30,16,3),17)),camX*1.2+t*46,436-camY,VW,'#1a1930',VH);bsAsh(VW,VH)}]];return only?[...A.slice(0,2),['Clouds below',(VW,VH)=>{opTile(opK('w4',()=>opBank(1024,150,44,OPCOL.fire,w(30,16,3),17)),camX*.25+t*26,(only===2?270:250)-camY,VW,'#1a1930',VH);opTile(opK('w5',()=>opBank(1024,190,45,OPCOL.war,w(40,26,2),20)),camX*.5+t*60,(only===2?330:300)-camY,VW,'#1a1930',VH);if(VH+camY>440){opTile(opK('w6',()=>opBank(1400,210,48,OPCOL.war,w(84,24,3),24)),camX*.7+t*84,400-camY,VW,'#1a1930',VH);if(VH+camY>560)opTile(OPK.w6,camX*.9+t*110+500,520-camY,VW,'#1a1930',VH)}bsLit(VW);bsAsh(VW,VH)}]]:A}
//@/
// ---------- aboard the ship. Each place: w = width, paint(c, L, X) paints it once; L = shine of the lights, X = lamps and strips for Lighting, free spots, doors ----------
// gun deck: open to the sky under the belly of the ship. The spot for the mounted gun stays free (X.gun)
//@ opGunDeck 1kpkcar
function opGunDeck(c,L,X){const E=EMP,F=OPF,W=1100;
// belly of the hull above, its lower edge bent like a keel
opPoly(c,[[0,0],[W,0],[W,96],[930,120],[760,132],[300,132],[0,150]],E.d,E.a);for(let x=-40;x<W;x+=58){for(let y=0;y<150;y++){const X2=x+Math.round(y*.35),b=X2<300?150-X2*.06:X2<760?132:132-(X2-760)*.1;if(X2>=0&&X2<W&&y<b){R(c,X2,y,1,1,E.k);R(c,X2+1,y,1,1,E.e);if(y%11===5)R(c,X2+4,y,1,1,E.g)}}}
for(const y of [38,84]){R(c,0,y,W,1,E.k);R(c,0,y+1,W,1,E.e)}for(let x=60;x<W-80;x+=174){opSunk(c,x,50,64,24,8,E.k,E.a);for(let i=0;i<6;i++)R(c,x+8+i*9,54,5,16,E.b)}
const K=[[0,150],[300,132],[760,132],[930,120],[W,96]];for(let i=0;i<4;i++){const [ax,ay]=K[i],[bx,by]=K[i+1];opPoly(c,[[ax,ay-7],[bx,by-7],[bx,by+3],[ax,ay+3]],E.f,E.c,E.h,E.k);opStrip(c,L,ax+6,ay+5,bx-6,by+5,.4,18)}
// bulkhead with the door into the ship
opWall(c,0,150,152,F,3);opRib(c,L,150,140,F,22);opPoly(c,[[157,148],[196,146],[157,196]],E.e,E.b,E.g,E.k);opDoor(c,L,74,0,'Deck 2');opPipes(c,0,143,160,2);X.doors.push([74,0]);
opSunk(c,112,232,20,30,5,E.k,E.a);for(let i=0;i<4;i++){R(c,115,237+i*6,8,2,E.f);R(c,126,237+i*6,3,2,i===1?E.p2:E.p1)}
// slanted struts between deck and belly, leaving wide openings
for(const [x,b] of [[372,132],[700,132]]){for(const k of [-1,1]){opPoly(c,[[x+k*4,F],[x+k*20,F],[x+k*52,b+3],[x+k*40,b+3]],E.e,E.c,E.h,E.k);opLine(c,x+k*20-(k>0?1:0),F-1,x+k*52-(k>0?1:0),b+3,k<0?E.h:E.k);opLine(c,x+k*5,F-1,x+k*41,b+3,k>0?E.g:E.k)}opPoly(c,[[x-27,F-22],[x+27,F-22],[x+22,F],[x-22,F]],E.f,E.c,E.h,E.k);opSign(c,x,F-13,6);opPoly(c,[[x-56,b+2],[x+56,b+2],[x+46,b+16],[x-46,b+16]],E.f,E.d,E.g,E.k);opStrip(c,L,x-36,b+10,x+36,b+10,.5,16)}
// railing, open at the gun; the deck runs out into a point
const G=536;X.gun=[G,F];const rail=(a,b)=>{for(let x=a;x<=b;x+=22){opPoly(c,[[x-2,F],[x-1,F-20],[x+3,F-24],[x+3,F]],E.f,E.c,E.h);R(c,x,F-15,1,2,E.p2)}for(const y of [F-22,F-12]){R(c,a,y,b-a+2,2,E.g);R(c,a,y,b-a+2,1,E.h);R(c,a,y+2,b-a+2,1,E.k)}};rail(222,342);rail(404,488);rail(586,668);rail(734,1000);
opHullLow(c,0,W-30);opPoly(c,[[W-30,F],[W-2,F],[W-30,F+30]],E.f,E.b,E.i,E.k);opPoly(c,[[1006,F],[1012,F-30],[1046,F-34],[1062,F]],E.f,E.c,E.i,E.k);opStrip(c,L,1016,F-20,1048,F-22,.5,13);
// ring in the deck where the gun turns, shells, crates
opPoly(c,[[G-24,F-2],[G+24,F-2],[G+28,F+1],[G-28,F+1]],E.h,E.f,E.i);opStrip(c,L,G-22,F+10,G+22,F+10,.55,14);
opBox(c,250,F,32,24,1);opBox(c,284,F,24,18);opBox(c,256,F-24,22,16);opBox(c,884,F,34,26,1);opBox(c,920,F,24,18);for(const x0 of [612,800])for(let i=0;i<7;i++){const x=x0+i*6;R(c,x,F-12,4,12,'#4a4460');R(c,x,F-12,1,12,'#8a84a8');opPoly(c,[[x+2,F-18],[x+4,F-12],[x,F-12]],E.h,E.f);R(c,x,F-5,4,1,E.p1);if(i===6)opPoly(c,[[x0-3,F-8],[x+7,F-8],[x+7,F],[x0-3,F]],E.e,E.b,E.h,E.k)}
X.floor=[[0,1060]]}
//@/
// what hangs under an open deck: beams in a downward point
//@ opHullLow 1v6rqa0
function opHullLow(c,x0,x1){const E=EMP,F=OPF;opFloor(c,x0,x1);opPoly(c,[[x0,F+20],[x1,F+20],[x1-90,F+58],[x1-240,F+78],[x0,F+84]],E.c,E.a,E.k,E.e);for(let x=x0+16;x<x1-150;x+=84){opPoly(c,[[x,F+20],[x+12,F+20],[x+52,F+72],[x+40,F+72]],E.e,E.b,E.g);opLine(c,x+12,F+20,x+52,F+71,E.k);opSunk(c,x+50,F+30,24,14,5,E.k,E.a);R(c,x+56,F+36,12,2,E.p1)}}
//@/
// corridor and the captain's room. The door between them stands ajar: here you overhear them
//@ opCabin 1cqiaol
function opCabin(c,L,X){const E=EMP,F=OPF,W=1000,C=164,M=520;opHull(c,0,W,C);
opWall(c,0,M,C,F,5);for(const x of [96,216,336,456])opRib(c,L,x,C,F);opPipes(c,0,M-8,C+34,3);
opDoor(c,L,40,0,'Crew');opDoor(c,L,276,0,'Hold');X.doors.push([40,0],[276,0],[M+3,1]);
opSunk(c,132,222,50,44,9,E.k,E.a);R(c,137,226,40,36,E.a);for(let i=0;i<6;i++)opLine(c,140,230+i*5,140+18+hsh(i,2,831)%16,230+i*5,i%3?E.p1:E.p2);ptxt(c,'Orders',146,212,E.h);opSign(c,170,254,5,E.p1,E.p2);X.fix.push(['lamp',157,244,40,30]);L.push([157,244,34,28,.4]);
opFlag(c,396,C+42,66);opBox(c,362,F,30,22,1);opBox(c,392,F,22,16);
// hiding place: a recess beside the door
opPoly(c,[[472,F],[472,222],[480,208],[496,208],[504,222],[504,F]],E.h,E.d,E.i);opPoly(c,[[475,F],[475,223],[481,211],[495,211],[501,223],[501,F]],E.k,E.a);
// wall seen from the side, with the gap of light
opPoly(c,[[M-6,C],[M+12,C],[M+12,F-60],[M-6,F-60]],E.f,E.c);R(c,M-6,C,1,F-60-C,E.i);R(c,M+11,C,1,F-60-C,E.k);opPoly(c,[[M-12,F-66],[M+18,F-66],[M+14,F-56],[M-8,F-56]],E.g,E.d,E.i,E.k);R(c,M-3,F-57,12,57,'#1a1230');opPoly(c,[[M+4,F-57],[M+9,F-57],[M+9,F],[M+4,F]],E.f,E.c,E.h);R(c,M-1,F-54,2,53,EMP.p3);R(c,M+1,F-54,1,53,EMP.p2);X.fix.push(['door',M,F-27,3,54]);L.push([M,F-28,26,40,.6]);opPoly(c,[[M-2,F],[M-2,F+1],[M-70,F+3],[M-70,F+1]],EMP.p1);
// the captain's room
opPoly(c,[[M+12,C],[W,C],[W,F],[M+12,F]],'#241d3a','#14101f');for(let x=M+20;x<W;x+=26){opPoly(c,[[x,F-34],[x+20,F-34],[x+20,F-8],[x,F-8]],E.c,E.a,E.f,E.k);opPoly(c,[[x+3,F-31],[x+17,F-31],[x+17,F-22],[x+3,F-11]],E.d,E.b)}R(c,M+12,F-39,W-M-12,3,E.g);R(c,M+12,F-39,W-M-12,1,E.i);R(c,M+12,F-36,W-M-12,1,E.k);
for(let x=M+30;x<W;x+=34)for(let y=C+16;y<F-46;y+=22){opPoly(c,[[x,y-5],[x+3,y],[x,y+5],[x-3,y]],'#30264f')}
// tall window with slanted panes: the glass is cut out, so the sky shows
const wx=690,ww=170,wt=C+12,wb=F-46,pane=[[wx+34,wt],[wx+ww-34,wt],[wx+ww,wt+30],[wx+ww-16,wb],[wx+16,wb],[wx,wt+30]];opPoly(c,pane.map(([x,y])=>[x+(x<wx+ww/2?-8:8),y+(y<wt+20?-7:y>wb-5?7:0)]),E.g,E.d,E.i,E.k);opPoly(c,pane.map(([x,y])=>[x+(x<wx+ww/2?-2:2),y+(y<wt+20?-2:y>wb-5?2:0)]),E.k);c.globalCompositeOperation='destination-out';opPoly(c,pane,'#000000');c.globalCompositeOperation='source-over';
for(const [a,b,d,e] of [[wx+34,wt,wx+58,wb],[wx+ww-34,wt,wx+ww-58,wb],[wx,wt+30,wx+ww,wt+30],[wx+46,wt+30,wx+ww/2,wt],[wx+ww-46,wt+30,wx+ww/2,wt]]){opLine(c,a,b,d,e,E.k);opLine(c,a+1,b+(b===e?1:0),d+1,e+(b===e?1:0),E.g);opLine(c,a+2,b+(b===e?2:0),d+2,e+(b===e?2:0),E.d)}opStrip(c,L,wx+18,wb+4,wx+ww-18,wb+4,.4,18);
opFlag(c,660,C+10,92,24);opFlag(c,892,C+10,92,24);
// weapons and books
opSunk(c,566,196,62,52,8,E.a,E.c);for(let s=0;s<3;s++){const y=212+s*15;R(c,569,y,56,2,E.g);R(c,569,y+2,56,1,E.k);for(let x=571;x<621;){const q=hsh(x,s,832),bw=2+q%3,h=7+(q>>4)%5;R(c,x,y-h,bw,h,['#3a2a66','#2c3050','#4a4460','#5a3aa8','#23233a'][(q>>8)%5]);R(c,x,y-h+2,bw,1,E.h);x+=bw+((q>>11)%5?0:4)}}
opSunk(c,930,196,54,52,8,E.a,E.c);for(const k of [-1,1]){const x=957;opLine(c,x-k*18,238,x+k*18,204,E.i);opLine(c,x-k*18,239,x+k*18,205,E.g);opPoly(c,[[x-k*18-3,234],[x-k*18+3,240],[x-k*18,244],[x-k*18-5,240]],E.p1)}opSign(c,957,221,6);
// table with the course of the ship in light: Seattle, the bay, the way east. The captain's chair
opPoly(c,[[586,F-24],[668,F-24],[660,F-17],[594,F-17]],E.h,E.e,E.i,E.k);opPoly(c,[[604,F-17],[650,F-17],[642,F-6],[652,F],[602,F],[612,F-6]],E.f,E.b,E.k);opStrip(c,L,592,F-20,662,F-20,.6,16);X.map=[627,F-24];
opPoly(c,[[754,F-22],[848,F-22],[840,F-15],[762,F-15]],E.h,E.e,E.i,E.k);for(const k of [0,1]){const x=766+k*48;opPoly(c,[[x,F-15],[x+22,F-15],[x+18,F],[x+4,F]],E.e,E.b,E.g,E.k);R(c,x+8,F-10,6,1,E.p2)}R(c,800,F-25,16,3,'#d8d4ea');R(c,803,F-26,12,1,'#ffffff');opPoly(c,[[776,F-34],[786,F-34],[784,F-22],[778,F-22]],E.f,E.c,E.h);R(c,779,F-32,4,5,E.p3);L.push([781,F-30,18,14,.6]);X.fix.push(['lamp',781,F-30,4,5]);
opPoly(c,[[866,F-50],[874,F-60],[882,F-50],[884,F-16],[864,F-16]],'#3a2a66','#1c1336',E.h,E.k);opPoly(c,[[858,F-20],[886,F-20],[884,F-13],[860,F-13]],E.g,E.d,E.i,E.k);opPoly(c,[[868,F-13],[878,F-13],[884,F],[862,F]],E.e,E.b,E.g);R(c,857,F-30,9,2,E.g);opSign(c,874,F-46,4);
opRib(c,L,W-8,C,F);for(const x of [574,980]){opPoly(c,[[x-8,C],[x+8,C],[x+4,C+12],[x-4,C+12]],E.f,E.c,E.h,E.k);R(c,x-3,C+12,6,2,E.p3);L.push([x,C+15,46,40,.4]);X.fix.push(['lamp',x,C+13,6,2])}X.floor=[[0,W]]}
//@/
// hold with the cargo, and the cell behind it
//@ opHold gm0p5x
function opHold(c,L,X){const E=EMP,F=OPF,W=1000,C=140,Q=690;opHull(c,0,W,C);opWall(c,0,Q,C,F,8);for(const x of [14,176,338,520])opRib(c,L,x,C,F,34);opDoor(c,L,64,0,'Deck 3');X.doors.push([64,0]);opPipes(c,0,Q-6,C+40,3);
// crane on its rail
R(c,0,C+6,Q,5,E.g);R(c,0,C+6,Q,1,E.i);R(c,0,C+11,Q,2,E.k);for(let x=4;x<Q;x+=10)R(c,x,C+8,4,2,E.d);opPoly(c,[[240,C+3],[282,C+3],[276,C+20],[246,C+20]],E.f,E.c,E.i,E.k);R(c,250,C+14,22,1,E.p2);L.push([261,C+15,18,12,.4]);for(const x of [254,267])for(let y=C+20;y<C+54;y+=3)R(c,x+(y%2),y,2,2,E.h);opPoly(c,[[246,C+54],[276,C+54],[284,C+66],[238,C+66]],E.g,E.d,E.i,E.k);for(const k of [-1,1])opPoly(c,[[261+k*17,C+66],[261+k*23,C+66],[261+k*17,C+82],[261+k*11,C+82],[261+k*17,C+76]],E.g,E.d,E.h);
// crates
for(const [x,y,w,h,s] of [[104,0,40,30,1],[146,0,24,20,0],[110,30,30,22,0],[196,0,44,34,1],[242,0,38,28,0],[284,0,40,34,1],[204,34,34,24,0],[290,34,28,20,0],[622,0,42,32,1],[628,32,30,22,0]])opBox(c,x,F-y,w,h,s);
// the cargo: six glass tubes in a heavy frame, only half of them full
const tx=360,tw=142;opPoly(c,[[tx-6,F-104],[tx+8,F-118],[tx+tw-8,F-118],[tx+tw+6,F-104],[tx+tw+6,F],[tx-6,F]],E.f,E.c,E.i,E.k);opPoly(c,[[tx+2,F-94],[tx+tw-2,F-94],[tx+tw-2,F-18],[tx+2,F-18]],E.k,'#120c22');for(let i=0;i<6;i++){const x=tx+7+i*22,full=i<3;opPoly(c,[[x+3,F-92],[x+15,F-92],[x+18,F-86],[x,F-86]],E.h,E.e,E.i,E.k);opPoly(c,[[x,F-26],[x+18,F-26],[x+15,F-19],[x+3,F-19]],E.h,E.e,E.i,E.k);R(c,x+1,F-86,16,60,'#1a1430');if(full){opPoly(c,[[x+2,F-80],[x+16,F-80],[x+16,F-26],[x+2,F-26]],'#b88cff','#4a2494');R(c,x+2,F-80,14,1,E.p3);for(let k=0;k<9;k++){const q=hsh(x,k,841);R(c,x+4+q%10,F-76+(q>>5)%46,1+(q>>12)%2,1,E.p3)}L.push([x+9,F-54,22,42,.5]);X.fix.push(['lamp',x+9,F-54,14,56])}R(c,x+3,F-85,2,58,full?'#efe4ff':'#5a5480');R(c,x+16,F-86,1,60,E.f);R(c,x+5,F-14,8,3,full?E.p2:E.k)}opStrip(c,L,tx+10,F-99,tx+tw-10,F-99,.6,18);opPoly(c,[[tx+38,F-116],[tx+tw-38,F-116],[tx+tw-44,F-104],[tx+44,F-104]],E.a,E.k);ptxt(c,'Sealed',tx+tw/2-pfw('Sealed')/2,F-113,E.i);for(let i=0;i<9;i++)opPoly(c,[[tx+i*16,F-7],[tx+8+i*16,F-7],[tx+4+i*16,F-1],[tx-4+i*16,F-1]],E.p1);
for(let i=0;i<5;i++){const x=538+i*15;R(c,x,F-42,9,42,E.d);R(c,x,F-42,2,42,E.h);R(c,x+7,F-42,2,42,E.a);opPoly(c,[[x+2,F-49],[x+7,F-49],[x+9,F-42],[x,F-42]],E.g,E.e,E.i);R(c,x,F-30,9,2,i%2?E.p1:E.f)}R(c,534,F-22,78,3,E.g);R(c,534,F-22,78,1,E.i);
// the cell: bare plates, slanted bars, bench, chains, one lamp
opPoly(c,[[Q,C],[W,C],[W,F],[Q,F]],E.b,E.k);opWall(c,Q+8,W,C,F,12);opPoly(c,[[Q+8,C],[W,C],[W,C+26],[Q+8,C+26]],E.b,E.c,null,E.k);opSunk(c,900,178,48,26,7,E.k,'#1a1430');for(let x=905;x<945;x+=8){opPoly(c,[[x+3,178],[x+6,178],[x+3,204],[x,204]],E.f,E.d)}X.fix.push(['bars',924,191,48,26]);L.push([924,192,34,24,.3]);
opPoly(c,[[880,F-16],[972,F-16],[966,F-10],[886,F-10]],E.g,E.d,E.i,E.k);for(const x of [892,952])opPoly(c,[[x,F-10],[x+10,F-10],[x+5,F]],E.e,E.b);R(c,884,F-18,28,2,'#3a3450');for(const x of [806,840]){opPoly(c,[[x-5,222],[x+5,222],[x+3,230],[x-3,230]],E.g,E.d,E.i,E.k);for(let i=0;i<9;i++)R(c,x-1+(i%2),231+i*3,2,2,E.h);R(c,x-4,258,8,2,E.h);R(c,x-4,258,2,7,E.h);R(c,x+2,258,2,7,E.g);R(c,x-4,264,8,2,E.g)}
for(let i=0;i<4;i++)for(let j=0;j<5;j++)R(c,976+j*3,240+i*8,1,5,E.g);
opPoly(c,[[786,C+26],[814,C+26],[806,C+36],[794,C+36]],E.g,E.d,E.i,E.k);R(c,796,C+36,8,2,E.p3);L.push([800,C+38,60,70,.5]);X.fix.push(['lamp',800,C+37,8,2]);
opPoly(c,[[Q-8,C],[Q+10,C],[Q+10,C+34],[Q-8,C+34]],E.f,E.c,null,E.k);R(c,Q-8,C,1,34,E.i);for(let x=Q+2;x<Q+72;x+=9){const u=x+9;opPoly(c,[[u,C+30],[u+4,C+30],[u+4,F],[u,F]],E.f,E.c);R(c,u,C+30,1,F-C-30,E.i);R(c,u+3,C+30,1,F-C-30,E.k)}for(const y of [C+28,C+84,F-5]){opPoly(c,[[Q-2,y],[Q+84,y],[Q+84,y+5],[Q-2,y+5]],E.g,E.d,E.i,E.k)}opPoly(c,[[Q+38,C+76],[Q+58,C+76],[Q+62,C+86],[Q+54,C+100],[Q+42,C+100],[Q+34,C+86]],E.g,E.d,E.i,E.k);R(c,Q+46,C+84,4,8,E.p2);L.push([Q+48,C+88,14,14,.5]);X.fix.push(['lamp',Q+48,C+88,4,8]);opRib(c,null,Q+88,C,F,18);opRib(c,null,W-8,C,F,18);X.cell=[840,F];X.floor=[[0,W]]}
//@/
// top deck: the tower of the ship, banners, the walk and the gap in the railing at its end
//@ opTop rcxfkb
function opTop(c,L,X){const E=EMP,F=OPF,W=1200;opHullLow(c,0,W-60);
// tower with bands of windows, leaning back like a blade
const tw=[[0,30],[150,58],[214,92],[196,126],[250,150],[232,F],[0,F]];opPoly(c,tw,E.f,E.b,E.i,E.k);opPoly(c,[[0,38],[146,66],[200,94],[184,124],[0,124]],E.d,E.b);opPoly(c,[[0,132],[190,132],[240,154],[224,F-8],[0,F-8]],E.e,E.b,E.k);for(let x=20;x<230;x+=42)for(let y=134;y<F-8;y++){const X2=x-Math.round((y-134)*.12);if(X2>=0&&X2<222){R(c,X2,y,1,1,E.k);R(c,X2+1,y,1,1,E.f);if((y-134)%10===5)R(c,X2+4,y,1,1,E.h)}}R(c,0,190,234,1,E.k);R(c,0,191,234,1,E.f);
for(const [y,x1,n] of [[82,170,13],[104,182,14]]){opPoly(c,[[0,y-3],[x1+4,y-3],[x1,y+9],[0,y+9]],E.k);for(let i=0;i<n;i++)if(hsh(i,y,851)%6){opPoly(c,[[3+i*13,y],[12+i*13,y],[10+i*13,y+6],[1+i*13,y+6]],hsh(i,y,852)%3?E.p2:E.p3,E.p1)}for(let x=20;x<x1;x+=40){L.push([x,y+3,30,16,.4]);X.fix.push(['strip',x,y+3,36,6])}}
opPoly(c,[[0,124],[196,124],[252,148],[250,156],[190,134],[0,134]],E.g,E.d,E.i,E.k);opStrip(c,L,4,139,186,139,.5,18);opStrip(c,L,190,140,238,160,.5,14);opDoor(c,L,120,0,'Bridge');X.doors.push([120,0]);opSign(c,62,222,17);L.push([62,222,34,34,.35]);X.fix.push(['lamp',62,222,30,34]);opSunk(c,164,232,34,40,7,E.k,E.a);for(let i=0;i<6;i++)R(c,170,238+i*5,22,2,E.d);
// masts
for(const [x,y,h] of [[70,42,40],[132,54,54]]){R(c,x,y-h,2,h,E.g);R(c,x,y-h,1,h,E.i);for(let i=1;i<4;i++)R(c,x-8+i*2,y-h+i*9,18-i*4,1,E.h);R(c,x,y-h-2,2,2,E.p2);L.push([x+1,y-h-1,10,10,.6]);X.fix.push(['lamp',x+1,y-h-1,2,2])}
// pylons with banners, in a row along the walk
for(const x of [326,474,622,770]){opPoly(c,[[x-13,F],[x-8,F-14],[x-5,F-14],[x-3,F-116],[x+3,F-124],[x+4,F-14],[x+8,F-14],[x+13,F]],E.g,E.c,E.i,E.k);R(c,x-3,F-114,1,100,E.i);opPoly(c,[[x+3,F-112],[x+30,F-108],[x+30,F-105],[x+3,F-106]],E.g,E.d,E.i,E.k);opFlag(c,x+17,F-104,64,18);opStrip(c,L,x,F-96,x,F-24,.4,16);opStrip(c,L,x-9,F-4,x+9,F-4,.5,12)}
// railing to the gap, light lines in the deck, vents
const rail=(a,b)=>{for(let x=a;x<=b;x+=26){opPoly(c,[[x-3,F],[x-1,F-17],[x+4,F-24],[x+4,F]],E.f,E.c,E.i);R(c,x+1,F-14,1,6,E.p2);X.fix.push(['strip',x+1,F-11,1,6]);L.push([x+1,F-11,7,9,.4])}for(const y of [F-22,F-11]){R(c,a,y,b-a+3,2,E.g);R(c,a,y,b-a+3,1,E.i);R(c,a,y+2,b-a+3,1,E.k)}};rail(252,304);rail(350,454);rail(498,602);rail(646,750);rail(794,924);
for(let x=262;x<940;x+=62)opStrip(c,L,x,F+10,x+34,F+10,.35,14);
for(const x of [690,850]){opPoly(c,[[x,F],[x+5,F-13],[x+39,F-13],[x+44,F]],E.f,E.b,E.i,E.k);for(let i=0;i<5;i++)opPoly(c,[[x+8+i*6,F-10],[x+11+i*6,F-10],[x+9+i*6,F-3],[x+6+i*6,F-3]],E.k)}
// two blades mark the end of the walk; behind them the open edge
for(const [x,h] of [[958,74],[1000,58]]){opPoly(c,[[x-9,F],[x-5,F-h+20],[x+9,F-h],[x+5,F-h+30],[x+9,F]],E.g,E.c,E.i,E.k);opStrip(c,L,x,F-h+28,x,F-10,.55,16)}
opPoly(c,[[W-60,F],[W-6,F],[W-34,F+10],[W-60,F+20]],E.g,E.c,E.i,E.k);for(let i=0;i<12;i++)opPoly(c,[[1018+i*13,F+1],[1025+i*13,F+1],[1022+i*13,F+4],[1015+i*13,F+4]],i%2?E.p1:E.k);opStrip(c,L,1016,F+10,W-66,F+10,.6,16);
X.edge=[W-6,F];X.walk=[326,1000];X.floor=[[0,W-8]]}
//@/
// the map of light over the captain's table; hangs in the air and flickers a little
//@ opMapFx 1449r1r
function opMapFx(x,y){g.globalAlpha=.75+.15*Math.sin(t*7);for(let i=0;i<9;i++){const w=6+i*3.4;R(g,Math.round(x-w),y-4-i*2,Math.round(w*2),1,i%2?'#2a1a50':'#3a2470')}const P=[[-26,-9],[-17,-15],[-4,-19],[10,-18],[22,-13],[14,-10],[0,-12],[-14,-8]];for(let i=0;i<P.length;i++){const a=P[i],b=P[(i+1)%P.length];opLine(g,x+a[0],y+a[1],x+b[0],y+b[1],EMP.p2)}for(let i=0;i<8;i++)if((t*3|0)%8>=i)R(g,Math.round(x-22+i*6),Math.round(y-14-Math.sin(i*.5)*4),3,1,EMP.p3);if(t*2%1<.6)R(g,x+27,y-17,2,2,'#ffffff');g.globalAlpha=1}
//@/
// ---------- the list of places. sky: 0 = a sky of its own, 1 battle sky behind, 2 the same, seen from high up ----------
//@ OPN rjfp2t
const OPN=[{id:'calm',n:'Opening · Above the clouds',w:1500,at:.15,L:[],layers:opCalm},{id:'battle',n:'Opening · Battle sky',w:1400,at:.5,L:[],layers:opWar},{id:'fight',n:'Opening · Gun fight outside',w:1600,at:.5,L:[],layers:L=>opWar(L,3)},
{id:'guns',n:'Opening · Gun deck',w:1100,at:.45,sky:1,paint:opGunDeck},{id:'cabin',n:'Opening · Captain\'s room',w:1000,at:.62,sky:1,paint:opCabin},{id:'hold',n:'Opening · Cargo hold and cell',w:1000,at:.45,paint:opHold},{id:'top',n:'Opening · Top deck',w:1200,at:.1,sky:2,paint:opTop}];
//@ opPlace i0oayk
function opPlace(o){if(o.c||!o.paint)return o;o.c=mkCv(o.w,OPH);o.L=[];o.X={fix:[],doors:[],floor:[]};o.L.fix=o.X.fix;o.paint(o.c.getContext('2d'),o.L,o.X);o.X.fix=o.X.fix.map(([k,x,y,w,h])=>({k,x,y,w,h}));return o}
//@ opLayers fg4b7n
function opLayers(o){opPlace(o);if(!o.paint)return o.ls=o.ls||o.layers(o.L);return o.ls=o.ls||[...(o.sky?opWar(null,o.sky):[]),['Ship',(VW,VH)=>{if(!o.sky)R(g,0,0,VW,VH,EMP.k);g.drawImage(o.c,-camX,-camY);if(o.X.map)opMapFx(o.X.map[0]-camX,o.X.map[1]-camY)}]]}
//@/
// draws place o; one = only the layer with that number
//@ opDraw 1wjji1j
function opDraw(o,VW,VH,one=-1){const L=opLayers(o);L.forEach((q,i)=>{if(one<0||i===one)q[1](VW,VH)});g.globalAlpha=1;const G=g;g=litOpen(litg,VW,VH);if(one<0)for(const [x,y,rx,ry,a] of o.L)if(x+rx>camX&&x-rx<camX+VW)glowE(x-camX,y-camY,rx,ry,'#9a62ff',a*(o.paint?.62:1));g.globalAlpha=1;g=G}
