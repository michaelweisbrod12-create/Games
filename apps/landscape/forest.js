// The redwood forest: trees, bushes, ferns, creeks, light shafts. Keep the "//@" lines as they are.
//@ RWC 5z16mr
const RWC=['#24161c','#36212a','#4b2c30','#643a35','#7f4a3c','#9a5c46','#b87656','#d69a70'];
//@ bigTree 1dzsjms
function bigTree(w,h,sd,o={}){const W=Math.round(w*2.3)+70,cx=W>>1,pal=(o.pal||RWC).map(hexA);return layer(W,h,(c)=>{const im=c.createImageData(W,h),D=im.data,hollow=o.hollow;
for(let y=0;y<h;y++){const e=h-y,hw=w/2*(1-.34*e/h)+w*.34*Math.exp(-e/20)+w*.13*Math.exp(-e/85),lean=(pn2(e/160,sd,sd+3)-.5)*w*.12*Math.min(1,e/140);
for(let x=Math.max(0,Math.floor(cx+lean-hw));x<=Math.min(W-1,cx+lean+hw);x++){const u=(x-cx-lean)/hw,th=Math.asin(clamp(u,-1,1)),q=th*w/9+(pn2(y/38,th*2+9,sd)-.5)*1.6,fr=q-Math.floor(q),rid=Math.abs(fr-.5)*2,n=pn2(q*.7+40,y/30,sd+1),br=pn2(x/2,y/13,sd+2);
let v=.60-.44*u-(u>.62?(u-.62)*.7:0)+(u<-.9?-.16:0)-(rid>.72?.24*(1+n*.5):0)+(n-.5)*.26+(br-.5)*.13;if(e<26)v-=(26-e)/26*.2;
if(hollow){const dx=(x-cx-hollow*w*.12)/(w*.2),dy=e/74;if(dx*dx+dy*dy<1)v=dx*dx+dy*dy<.72?-.1:v-.3}
let k=clamp(Math.floor(v*7.2+((x+y)&1?.22:-.22)),0,7),C=pal[k];const i=(y*W+x)*4;let r=C[0],gg=C[1],b=C[2];if(e<120&&u>.05&&pn2(x/9,y/9,sd+5)>.42+e/260){const m2=[[38,56,42],[56,82,50],[78,110,60]][clamp(k>>1,0,2)];r=m2[0];gg=m2[1];b=m2[2]}
D[i]=r;D[i+1]=gg;D[i+2]=b;D[i+3]=255}}c.putImageData(im,0,0);
// branches and needle sprays, only high up
const lf=o.leaf||['#1f3a34','#2c5040','#3f6a48','#5f8a56'];for(let i=0;i<46;i++){const e=h-(hsh(i,sd,821)%Math.round(h*.36))-6,y=h-e,s=hsh(i,sd,822)%2?1:-1,l=26+hsh(i,sd,823)%(Math.round(w*.55)+20),x0=cx+s*w*.3;for(let q=0;q<l;q+=2){const yy=y+q*q/(l*2.4);R(c,Math.round(x0+s*q),Math.round(yy),2,2,'#2c1c20');const r=3+hsh(i,q,824)%6;R(c,Math.round(x0+s*q-r),Math.round(yy)-2,r*2,3,lf[hsh(i,q,825)%3]);if(q%6===0)R(c,Math.round(x0+s*q-r+1),Math.round(yy)-3,r,1,lf[3])}}})}
//@ rowTree 17g5k6p
function rowTree(c,x,yb,w,P,sd,W){for(const X of [x,x-W,x+W]){if(X<-w*2||X>W+w*2)continue;for(let y=0;y<yb;y+=2){const e=yb-y,hw=w/2*(1-.3*e/yb)+w*.3*Math.exp(-e/(w*.35))+w*.08*Math.exp(-e/70),l=Math.round(X-hw),z=Math.max(2,Math.round(hw*2));R(c,l,y,z,2,P[1]);R(c,l+Math.round(z*.12),y,Math.max(1,Math.round(z*.26)),2,P[2]);R(c,l+Math.round(z*.6),y,Math.round(z*.4),2,P[0]);if(w>24){for(let k=0;k<w/8;k++){const u=clamp((k+.5)/(w/8|0||1)+(pn2(y/44,k*3.1,sd)-.5)*.13,.05,.93);if(pn2(y/26,k*2.3+7,sd+1)>.4)R(c,Math.round(l+z*u),y,w>50?2:1,2,k%2?P[0]:P[3])}}}
for(let i=0;i<(w>24?9:4);i++){const y=hsh(i,sd,831)%Math.round(yb*.34),s=i%2?1:-1,l=12+hsh(i,sd,832)%Math.round(w*.6+16);for(let q=0;q<l;q+=3){const r=2+hsh(i,q,833)%5;R(c,Math.round(X+s*(w*.32+q)-r),Math.round(y+q*q/(l*2.2)),r*2,2,P[4])}}}}
//@ fern 8g3w62
function fern(c,x,y,h,a,b){for(let k=-3;k<=3;k++){const n=Math.round(h*(1-Math.abs(k)*.1));for(let i=0;i<n;i++){const u=i/n,X=x+k*u*h*.36,Y=y-Math.sin(u*2.1)*h*.78+Math.abs(k)*u*u*h*.2;R(c,Math.round(X),Math.round(Y),1,1,u>.55?b:a);if(i%2)R(c,Math.round(X+(k<0?-1:1)),Math.round(Y+1),1,1,a)}}}
//@ WLA 1frajq7
let WLA=null;
//@ mkWild 1danbg2
function mkWild(){if(WLA)return;const W1=1100,W2=1300,W3=1500,H=560,gl=(x,W,n,a,sd)=>H-84-a*pn1(((x%W)+W)%W,W,n,sd);
const mk=(W,sd,ws,P,gc,n,a,fe)=>layer(W,H,(c)=>{const L=ws.map((w,i)=>[(i+.15+(hsh(i,sd,841)%70)/100)*W/ws.length,w]);for(const [x,w] of L)rowTree(c,Math.round(x),Math.round(gl(x,W,n,a,sd))+6,w,P,sd*31+(x|0),W);
for(let x=0;x<W;x+=2){const y=Math.round(gl(x,W,n,a,sd));R(c,x,y,2,H-y,gc[0]);R(c,x,y,2,2+hsh(x,sd,842)%3,gc[1]);for(let k=0;k<4;k++)R(c,x,y+5+hsh(x,k,843)%74,2,1,k%2?gc[1]:gc[2])}
for(let i=0;i<fe;i++){const x=hsh(i,sd,844)%W,y=gl(x,W,n,a,sd)+hsh(i,sd,845)%46;fern(c,x,Math.round(y)+3,7+hsh(i,sd,846)%Math.round(5+w3(sd)),gc[2],gc[1])}}),w3=sd=>sd===3?9:4;
WLA={L1:mk(W1,1,[16,22,13,26,17,20,14,28,18,15,24,19,13,21],['#8d9c8c','#9aa996','#a8b6a0','#8f9d8c','#8fa890'],['#93aa92','#a3b89c','#869e8a'],6,30,0),
L2:mk(W2,2,[38,52,30,60,42,34,56,46,36],['#5f6460','#76746a','#8c8576','#605f5b','#6a8a72'],['#6a8670','#7f9c7a','#5b7664'],5,34,46),
L3:mk(W3,3,[84,62,102,74,92,66],['#3f3438','#5c4540','#7a5a4a','#46363a','#476850'],['#46604e','#5f7f58','#3a5044'],4,30,80),
T:[bigTree(104,640,11),bigTree(138,660,12,{hollow:1}),bigTree(86,620,13),bigTree(122,650,14),bigTree(158,660,15),bigTree(112,640,16,{hollow:-1})],
// a shaft of light: soft across, bright at the top, gone near the ground
S:['255,226,160','255,170,130','150,180,255'].map(q=>layer(64,128,c=>{for(let x=0;x<64;x++){const a=Math.pow(Math.sin((x+.5)/64*Math.PI),1.6)*(.8+.2*Math.sin(x*.9));for(let y=0;y<128;y++){const v=a*(y<70?1:1-(y-70)/58*.72);c.fillStyle='rgba('+q+','+v.toFixed(3)+')';c.fillRect(x,y,1,1)}}}))}}
//@ WTR od0rch
const WTR=[];
//@ WTR+1 1k893tp
{let x=FO0*T+30,i=0;while(x<FO1*T+40){let ok=true;for(const c of CRK)if(Math.abs(x-c.x)<c.h+70)ok=false;if(ok)WTR.push({x,k:hsh(i,1,851)%6,f:hsh(i,2,851)%2});x+=190+hsh(i,3,851)%190;i++}for(const [q,k] of [[24,1],[-60,3],[196,5]])WTR.push({x:CMX+q,k,f:0})}
//@ WSH mdtt8s
const WSH=[];
//@ WSH+1 11upb2q
for(let x=FO0*T+60,i=0;x<FO1*T;i++){WSH.push({x,w:30+hsh(i,1,852)%46,p:hsh(i,2,852)%628/100,a:.5+(hsh(i,3,852)%50)/100});x+=90+hsh(i,4,852)%190}
//@ shCol gp1ajn
const shCol=()=>DAYK<.35?2:DUSK>.35?1:0,shA=()=>(.24+.76*clamp(DAYK*1.25,0,1))*(1-STM.k*.6)*(curSec===24?1-.9*FDL(camX+VWz/2):1);
//@ wildF 1jmdc26
function wildF(W,H){mkWild();const h=GHs(camX+W/2),B=(f,up)=>Math.round(GY*T-(h*f+165*(1-f))-up-camY),b1=B(.55,46),top=b1-470,x0=FO0*T;
{const y0=Math.max(0,top),gr=g.createLinearGradient(0,top,0,b1+20);gr.addColorStop(0,'rgba(120,150,120,0)');gr.addColorStop(.16,'rgba(150,180,140,.9)');gr.addColorStop(.5,'#dfe6b4');gr.addColorStop(.8,'#c3d6ae');gr.addColorStop(1,'#9fbfa4');g.fillStyle=gr;g.fillRect(0,y0,W,Math.max(0,H-y0))}
const row=(cv,f,b,c,hz,a)=>{wrapLay(cv,f,b+84,x0,W);if(b+84<H)R(g,0,b+84,W,H-b-84,c);haze(b+30,150,hz,a,W,H)};
row(WLA.L1,.16,b1,'#8aa28e','214,226,176',.5);shafts(W,H,.3,.5,1.6);row(WLA.L2,.36,B(.72,30),'#5f7a68','176,200,160',.42);shafts(W,H,.55,.42,1.25);row(WLA.L3,.62,B(.87,16),'#3d5447','110,140,120',.3)}
//@ shafts 1k5qjtu
function shafts(W,H,f,al,sc){const c=WLA.S[shCol()],A=shA()*al;g.globalCompositeOperation='screen';const n=5,sp=210*sc;let i0=Math.floor(camX*f/sp)-2;for(let i=i0;i<i0+W/sp+5;i++){const x=i*sp+hsh(i,f*100|0,853)%90-camX*f,w=(26+hsh(i,f*100|0,854)%50)*sc;g.globalAlpha=A*(.55+.3*Math.sin(t*.35+i*1.7));g.save();g.transform(1,0,-.42,1,x+H*.42,0);g.drawImage(c,0,-10,w,H*.95);g.restore()}g.globalAlpha=1;g.globalCompositeOperation='source-over'}
//@ wildM 184b7mx
function wildM(W,H){mkAlps();const h=GHs(camX+W/2),gs=GY*T-h-camY,S0=MT0*T,yb=(f,b,d)=>Math.round(150+(gs-150)*f+h*d)-b;let b=yb(.3,8,.05);wrapLay(ALP.A,.014,b,S0-900,W);haze(b,46,'150,130,200',.3+.12*DAYK,W,H);b=yb(.46,2,.12);wrapLay(ALP.B,.05,b,S0-300,W);haze(b,40,'104,100,172',.42,W,H);
b=yb(.7,0,.2);wrapLay(ALP.C,.14,b,S0,W);R(g,0,b,W,Math.max(0,H-b),'#1d3550');haze(b+10,44,'120,126,190',.34,W,H);b=yb(.92,-8,.2);wrapLay(ALP.D,.42,b,S0,W);if(b<H)R(g,0,b,W,H-b,'#152434')}
//@ wChunk wsjupq
function wChunk(i){let q=WCH.get(i);if(q){WCH.delete(i);WCH.set(i,q);return q}const X0=NX0+i*WCW,X1=X0+WCW,F=X0>=FO0*T-WCW+64;let lo=1e9,hi=-1e9;for(let x=X0-40;x<=X1+40;x+=8){const y=GY*T-GH(x);lo=Math.min(lo,y);hi=Math.max(hi,y)}lo=Math.floor(lo)-(F?70:170);hi=Math.ceil(hi)+(F?210:300);
const c=layer(WCW,hi-lo,c=>{c.translate(-X0,-lo);(F?forCols:mtnCols)(c,X0,X1,hi)});q={c,y:lo};WCH.set(i,q);if(WCH.size>9)WCH.delete(WCH.keys().next().value);return q}
//@ FU ihfp8q
const FU=x=>(FO1*T-x)/T,GRN=x=>{const u=FU(x);return clamp(.12+u/2100,.12,1)},FDL=x=>ss3(clamp((FU(x)-150)/2250,0,1));
//@ AMBF 1gj1qn8
let AMBF='',AMBFK='';
//@ LFP dmjd9o
const LFP=[['#16291f','#234232','#33603c','#4d8449','#79ab5a'],['#14272a','#1d3f3c','#2b5c4c','#43805c','#74a870'],['#1e2a1a','#374a22','#56692c','#7a8c3a','#a6b052']];
//@ GSP 10z638h
let GSP=null;
//@ mkGreen b53i3q
function mkGreen(){if(GSP)return;const leafy=(c,x,y,rx,ry,P,sd,n)=>{for(let i=0;i<n;i++){const a=hsh(i,sd,971)%628/100,q=Math.sqrt((hsh(i,sd,972)%100)/100),X=x+Math.cos(a)*rx*q,Y=y+Math.sin(a)*ry*q,l=clamp(.5-(Y-y)/ry*.38-(X-x)/rx*.24+(hsh(i,sd,973)%40-20)/100,0,.99),k=l*5|0;const w=2+hsh(i,sd,974)%3;R(c,Math.round(X),Math.round(Y),w,2,P[k]);if(k>2&&i%3===0)R(c,Math.round(X),Math.round(Y)-1,w-1,1,P[Math.min(4,k+1)])}};
const bush=(k)=>{const W=[46,62,54,78,58,70][k],H=[26,30,34,38,28,33][k],P=LFP[k%3];return layer(W,H,c=>{for(let i=0;i<7;i++)seg(c,W/2+(i-3)*2,H,W/2+(i-3)*W*.13,H*.35,1,'#2a1e20');const n=5+k%3;for(let i=0;i<n;i++){const u=(i+.5)/n,x=5+u*(W-10),h=H*(.5+.42*Math.sin(u*Math.PI))*(.8+(hsh(i,k,975)%40)/100);disc(c,Math.round(x),Math.round(H-h*.5),Math.round(h*.42),P[0]);leafy(c,x,H-h*.52,W/n*.95,h*.5,P,k*20+i,58)}
for(let i=0;i<14;i++){const x=hsh(i,k,976)%W;R(c,x,H-2-hsh(i,k,977)%5,1,5,P[1+i%3])}if(k===2||k===5)for(let i=0;i<9;i++)R(c,5+hsh(i,k,978)%(W-10),8+hsh(i,k,979)%(H-14),2,2,i%3?'#c0344a':'#ff7a6a');if(k===3)for(let i=0;i<7;i++){const x=6+hsh(i,k,978)%(W-12),y=6+hsh(i,k,979)%(H-16);R(c,x-1,y,3,1,'#e8e0f4');R(c,x,y-1,1,3,'#e8e0f4')}})};
// a sword fern: long arched fronds
const swf=(k)=>{const W=70,H=36,P=LFP[k%2];return layer(W,H,c=>{for(let q=-5;q<=5;q++){const l=34-Math.abs(q)*1.2,dx=q*6.4,top=H-30+Math.abs(q)*3.2;for(let i=0;i<l;i++){const u=i/l,X=W/2+dx*u*1.05,Y=H-1-(H-top)*Math.sin(u*2.1)/.96;const w=Math.max(1,Math.round(4*(1-u)*(u<.12?.3:1)));R(c,Math.round(X-w),Math.round(Y),w*2,1,P[(i%2?1:2)+(q<0?1:0)]);R(c,Math.round(X),Math.round(Y),1,1,P[4])}}})};
// young trees and vine maples under the giants
const sap=(k)=>{const H=[92,130,168,112,196,146][k],W=[64,84,110,96,124,104][k],P=LFP[[0,1,0,2,1,0][k]],con=k===1||k===4;return layer(W,H,c=>{const lean=(k%2?1:-1)*(con?3:10),bx=W/2-lean/2;for(let y=0;y<H;y++){const u=1-y/H,x=bx+lean*u*u+Math.sin(u*5+k)*(con?0:2),w=Math.max(1,Math.round((1-u*.75)*(con?5:4)));R(c,Math.round(x-w/2),y,w,1,'#33242a');R(c,Math.round(x-w/2),y,1,1,'#5a4040')}
if(con){for(let i=0,y=5;y<H*.84;i++){const u=y/H;for(const s of [-1,1]){const z=hsh(i,s+2,980);if(z%6===0&&u>.2)continue;const l=(7+W*.4*u)*(.55+(z>>3)%50/100),x0=bx+lean*(1-u)*(1-u),dr=.22+(z>>8)%20/100;for(let q=0;q<l;q+=1){const x=x0+s*q,Y=y+q*dr+q*q*.004,w=Math.max(1,Math.round((1-q/l)*5*Math.min(1,q/4+.3)));R(c,Math.round(x),Math.round(Y),1,1,'#33242a');if(hsh(q,i,977)%5)R(c,Math.round(x),Math.round(Y)-(q%3?0:1),2,w,P[(hsh(q,i,978)%3)+(s<0&&q%2?1:0)]);if(q%4===1)R(c,Math.round(x),Math.round(Y)-1,2,1,P[s<0?4:3])}}y+=6+hsh(i,k,979)%6}}
else for(let i=0;i<9;i++){const u=.42+.56*i/8,s=i%2?1:-1,l=W*(.16+.2*Math.sin(i*1.7+k)**2),x0=bx+lean*u*u,y0=H*(1-u),x1=clamp(x0+s*l,14,W-16),y1=Math.max(10,y0-8);seg(c,x0,y0,x1,y1,1,'#3a2a2e');leafy(c,x1,y1,15,8,P,k*31+i,52);leafy(c,(x0+x1)/2,(y0+y1)/2-3,11,6,P,k*31+i+15,26)}})};
GSP={b:[0,1,2,3,4,5].map(bush),f:[0,1].map(swf),s:[0,1,2,3,4,5].map(sap)};GSP.b.push(...GSP.f);
// the same shapes, darker, for the plants closest to the eye
GSP.d=[1,3,6,7,5].map(k=>{const s=GSP.b[k];return layer(s.width,s.height,c=>{c.drawImage(s,0,0);c.globalCompositeOperation='source-atop';c.fillStyle='rgba(8,18,20,.55)';c.fillRect(0,0,s.width,s.height)})})}
//@ nearCrk ri60ku
const nearCrk=(x,m)=>CRK.some(c=>Math.abs(x-c.x)<c.h+m);
//@ BSH 1w8rpeb
const BSH=[],USL=[],FFR=[],VIN=[],LOGS=[],MUSH=[];
//@ BSH+1 1mzc5mf
{const run=(gap,fn,a=60)=>{let i=0;for(let u=a;u<FO1-FO0-30;i++){const x=FO1*T-u*T,g0=GRN(x);fn(x,g0,i,u);u+=gap(g0)*(.6+(hsh(i,gap.length+a,981)%80)/100)/T}};
run(g0=>400-300*g0,(x,g0,i,u)=>{if(nearCrk(x,26))return;const q=hsh(i,1,982)%10,dz=u<790?(q<6?2+q:41+q%6):q<4?2+q:q<7?42+q%5:12+hsh(i,3,982)%24;BSH.push({x:Math.round(x),dz,k:hsh(i,2,982)%8,f:i%2,s:0})});
run(g0=>250-185*g0,(x,g0,i)=>{if(nearCrk(x,14))return;USL.push({x:Math.round(x),k:hsh(i,1,983)%6,f:hsh(i,2,983)%2,d:hsh(i,3,983)%9})},40);
run(g0=>520-430*g0,(x,g0,i)=>{if(nearCrk(x,60))return;FFR.push({x:Math.round(x),k:hsh(i,1,984)%5,f:i%2,d:62+hsh(i,2,984)%24})},120);
run(g0=>1500-1420*g0,(x,g0,i,u)=>{if(u<500)return;VIN.push({x:Math.round(x),l:60+hsh(i,1,985)%74,p:hsh(i,2,985)%628/100,k:hsh(i,3,985)%3})},500);
run(()=>1700,(x,g0,i)=>{if(nearCrk(x,150))return;LOGS.push({x:Math.round(x),w:130+hsh(i,1,986)%90,r:11+hsh(i,2,986)%6,i})},150);
run(g0=>900-760*g0,(x,g0,i,u)=>{if(nearCrk(x,20))return;MUSH.push({x:Math.round(x),dz:hsh(i,1,987)%3?1+hsh(i,2,987)%5:34+hsh(i,2,987)%12,n:2+hsh(i,3,987)%4,c:u>1500&&i%3===0?'#7a8cff':i%5===4?'#ff9a5a':'#38e8d8',i})},90)}
//@ sprAt 1nuownb
function sprAt(s,x,y,f){if(f){g.save();g.translate(x,0);g.scale(-1,1);g.drawImage(s,-(s.width>>1),y);g.restore()}else g.drawImage(s,x-(s.width>>1),y)}
//@ underTrees htfr2l
function underTrees(){mkGreen();for(const q of USL){const s=GSP.s[q.k];if(q.x<camX-70||q.x>camX+VWz+70)continue;sprAt(s,Math.round(q.x-camX),Math.round(GY*T-GH(q.x)+5-q.d-camY)-s.height,q.f)}
for(const q of VIN){if(q.x<camX-10||q.x>camX+VWz+10)continue;const y0=Math.round(GY*T-GH(q.x)-camY)-250;for(let i=0;i<250-q.l;i+=3){const w=Math.sin(t*.7+q.p+i*.012)*i*.018,X=Math.round(q.x-camX+w);R(g,X,y0+i,1,3,'#24382a');if(i%9===q.k*3)R(g,X-2+(i%2)*2,y0+i,3,2,i%4?'#3f6a40':'#5a8a4a')}}}
//@ drawBush 5g90re
function drawBush(q){const s=GSP.b[q.k],rs=q.s>0?Math.round(Math.sin(t*34)*Math.min(2,q.s*3)):0,y=Math.round(GY*T-GH(q.x)+q.dz-camY),x=Math.round(q.x-camX);g.globalAlpha=.3;R(g,x-(s.width>>1)+4,y-2,s.width-8,3,'#000');g.globalAlpha=1;sprAt(s,x+rs,y-s.height+2,q.f)}
//@ frontGreen 1u4fy0s
function frontGreen(){mkGreen();for(const q of FFR){const s=GSP.d[q.k];if(q.x<camX-50||q.x>camX+VWz+50)continue;sprAt(s,Math.round(q.x-camX),Math.round(GY*T-GH(q.x)+q.d-camY)-s.height,q.f)}}
//@ mush 2mfki7
function mush(c,q){const y=gyA(q.x)+q.dz;for(let i=0;i<q.n;i++){const x=q.x-8+hsh(q.i,i,988)%17,h=3+hsh(q.i,i,989)%5;R(c,x,y-h,1,h,'#c8d4d0');R(c,x-2,y-h-1,5,2,shade(q.c,-50));R(c,x-1,y-h-2,3,1,q.c);R(c,x-2,y-h,5,1,q.c)}}
//@ logArt gflnsk
function logArt(c,q){for(let i=0;i<q.w;i+=2){const x=q.x-q.w/2+i,y=gyA(x)+3,r=Math.round(q.r*(1-.18*i/q.w)+(hsh(i>>2,q.i,990)%3));for(let k=0;k<r*2;k+=2){const v=k/(r*2);R(c,x,y-r*2+k,2,2,v<.16?(hsh(i,k,991)%3?'#4d7044':'#6a9450'):v<.3?'#57704a':v<.55?(((i>>1)+k)%7<2?'#4a2f30':'#6d4740'):v<.8?'#4f3334':'#2e1f26')}}
const e=q.x+q.w/2,y=gyA(e)+3-q.r;disc(c,Math.round(e),Math.round(y),q.r,'#3a2529');disc(c,Math.round(e),Math.round(y),q.r-2,'#8a5c46');disc(c,Math.round(e),Math.round(y),q.r-5,'#a87656');disc(c,Math.round(e),Math.round(y),Math.max(1,q.r-8),'#6d4438');for(let i=0;i<5;i++)fern(c,q.x-q.w/2+14+hsh(q.i,i,992)%(q.w-30),gyA(q.x)+4-q.r*2,8+hsh(q.i,i,993)%7,'#33563a','#6a9a52')}
//@ forCols 1h4v2gf
function forCols(c,X0,X1,hi){const out=x=>x>FO1*T||x<FO0*T-32||!dryX(x);for(let x=X0;x<X1;x+=2){const y=gyA(x),h=k=>hsh(x>>1,k,861);if(x<FO0*T-32||x>FO1*T+40)continue;const u=FU(x),gr=GRN(x),pk=clamp((800-u)/110,0,1);
// the floor: moss and needles, green taking over the further in, a worn path that fades out where nobody walks any more
R(c,x,y,2,hi-y,'#26332a');R(c,x,y-1-h(1)%3,2,5,h(2)%3?'#4d6a40':'#6a8a4c');for(let k=0;k<50;k+=2){const pt=k>12+3*Math.sin(x/33)&&k<33+4*Math.sin(x/47+1)&&hsh(x>>1,k,963)%100<pk*100,v=hsh(x>>1,k>>1,862)%9,m2=pn2(x/41,k/9+x/130,964)+(h(k+60)%30-15)/100<.16+gr*.66;let q=pt?(v<2?'#8d6750':v<6?'#7d5843':'#6f4d3c'):m2?(v<2?'#5c7f48':v<5?'#46683e':v<7?'#3a5836':'#2f4a32'):(v<2?'#6a4438':v<6?'#573830':'#4a302b');if(k<5&&v>4)q='#4d6a40';if(k>42&&v>3)q='#33402f';R(c,x,y+3+k,2,2,q)}
for(let k=0;k<14;k++){const yy=y+50+h(k+30)%150,w=(yy-y-50)/150;R(c,x,yy,2,2+k%2,w<.12?(k%2&&gr<.5?'#573830':'#4a5a38'):w<.35?(k%2?'#4a6440':'#3a5036'):w<.7?(k%2?'#32452f':'#2c3d30'):'#223028')}
// blades of grass
if(h(11)%100<gr*70){const d=h(12)%48,l=3+h(13)%6;if(!(d>12&&d<34&&pk>.5))for(let i=0;i<l;i++)R(c,x+(i>l/2?(h(14)%3-1):0),y+4+d-i,1,1,i>l*.6?'#86b05a':'#4c7440')}}
for(const q of LOGS)if(q.x>X0-160&&q.x<X1+160)logArt(c,q);
const gm=GRN((X0+X1)/2),rnd=(n,a,f)=>{for(let i=0;i<n;i++)f(i,X0+8+hsh(X0,i,a)%(WCW-16))};
rnd(150,863,(i,x)=>{if(out(x))return;const y=gyA(x)+6+hsh(X0,i,864)%42;R(c,x,y,2+i%3,1,i%4?'#94694c':'#b08a5c');if(i%11===0){R(c,x,y-1,3,2,'#6f6c6c');R(c,x,y-1,2,1,'#96928e')}});
// twigs, clover, ferns on the back edge, small ones between, big ones on the slope below
rnd(9,994,(i,x)=>{if(out(x))return;const y=gyA(x)+8+hsh(X0,i,995)%38;seg(c,x,y,x+8+i%7,y-2+i%4,1,'#3e2a26')});
rnd(26*gm+4|0,996,(i,x)=>{if(out(x))return;const y=gyA(x)+4+hsh(X0,i,997)%46;for(let k=0;k<5;k++){const a=hsh(i,k,998);R(c,x+a%9,y+(a>>5)%4,2,1,k%2?'#7ab05c':'#58904c')}});
rnd(22+46*gm|0,865,(i,x)=>{if(!out(x))fern(c,x,gyA(x)+2,9+hsh(X0,i,866)%(10+8*gm|0),'#3a5c3c','#6a9450')});
rnd(20*gm|0,999,(i,x)=>{if(out(x)||FU(x)<810&&i%2)return;fern(c,x,gyA(x)+12+hsh(X0,i,1001)%30,7+hsh(X0,i,1002)%7,'#31533a','#5f8c4e')});
rnd(20+26*gm|0,867,(i,x)=>{if(!out(x))fern(c,x,gyA(x)+66+hsh(X0,i,868)%50,18+hsh(X0,i,869)%16,'#2f4a36','#527a4a')});
for(const q of MUSH)if(q.x>X0-20&&q.x<X1+20)mush(c,q);
for(const q of CRK)if(q.x+q.h*1.3>X0-60&&q.x-q.h*1.3<X1+60)creekBed(c,q)}
//@ ckHW u3ppeq
const ckHW=(q,r,s)=>q.h*(.66+.4*clamp(r/150,-.05,1.3))+(pn2(r/19+40,s*3+q.h,900)-.5)*(12+r*.08);
//@ ckStep 1hqqlp0
const ckStep=(q,i)=>26+i*46+hsh(i,q.h,1003)%14,ckLine=(q,i,x)=>ckStep(q,i)+Math.round(7*Math.cos((x-q.x)/q.h*1.5)+2.5*Math.sin(x/9+i));
//@ ckStones 1ci1nak
function ckStones(q){if(q.st)return q.st;const L=[];for(let r=3,i=0;r<206;i++){for(const s of [1,2]){const k=hsh(r,s,1004);if(k%5)L.push({x:q.x+(s===1?-1:1)*(ckHW(q,r,s)+(k>>3)%9-3),r:r+(k>>5)%5,w:3+(k>>7)%5+r*.02,m:(k>>9)%3})}r+=8+hsh(r,q.h,1005)%8}
for(let i=0;i<4;i++)for(let k=0;k<q.h/13;k++){const h=hsh(i*40+k,q.h,1006);if(h%7<2)continue;const x=q.x+((h>>4)%200/100-1)*q.h*.92;L.push({x,r:ckLine(q,i,x)-1,w:2.5+(h>>9)%4+i*.4,m:(h>>12)%4,b:1})}
return q.st=L.sort((a,b)=>a.r-b.r)}
//@ rockAt 18liqmp
function rockAt(c,x,y,w,m,sd){const h=Math.max(2,Math.round(w*.72));for(let j=-h;j<=Math.round(h*.45);j++){const e=j<0?j/h:j/(h*.5),l=w*Math.sqrt(Math.max(0,1-e*e));for(let i=-Math.round(l);i<=l;i++){const v=.55-i/w*.34-e*.4+(hsh(x+i|0,j+sd,1007)%20-10)/90,k=v>.92?'#aeb0a8':v>.68?'#8a8d88':v>.44?'#676b6c':v>.2?'#484c52':'#2c3036';R(c,Math.round(x+i),Math.round(y+j),1,1,m&&e<-.25+(hsh(x+i|0,3,1008)%4)*.1&&m!==3?(i<0?'#7ba352':'#4f7a40'):k)}}}
//@ creekBed 1a5z2ot
function creekBed(c,q){const Y=gyA(q.x),n=q.h;for(let r=-3;r<215;r+=2){const a=q.x-ckHW(q,r,1),b=q.x+ckHW(q,r,2);let st=0;while(st<4&&r>ckStep(q,st)+4)st++;
for(let x=Math.round((a-20)/2)*2;x<b+20;x+=2){const e=Math.min(x-a,b-x),j=hsh(x>>1,r>>1,902),y=Y+r;
if(e<0){const w=7+7*pn2(x/15,r/17,1009);if(e<-w)continue;const p=hsh(x>>2,r>>2,1010)%9;R(c,x,y,2,2,e>-3?(j%3?'#3f3c36':'#524d42'):p<2?'#9a927e':p<4?'#7a7466':p<7?'#615b4f':'#4c483f');if(e<=-3&&j%19===0)R(c,x,y,2,1,'#c4bca4');continue}
// how far down the pool it is: deep in the middle, shallow just above a step
const s0=st<4?ckLine(q,st,x)-r:60,sp=st>0?r-ckLine(q,st-1,x):60,dp=clamp((e-3)/(n*.42),0,1)*clamp(s0/16,.15,1),v=pn2(x/13,r/5,901);
let k;if(sp>=0&&sp<3)k=j%4?'#dff6f0':'#a8d8d4';else if(sp>=3&&sp<9)k=(j%(sp|0)<2)?'#b8e4dc':'#5f9a9c';else if(s0>0&&s0<3)k=j%3?'#8fc4c0':'#74aaa8';
else if(dp<.3){const p=hsh(x>>2,(r+(x>>3)%2)>>2,1011)%8;k=p<2?'#8a8a6c':p<4?'#6f7a66':p<6?'#5d7468':'#4e6a64'}
else if(dp<.55)k=v>.58?'#4f8580':v<.34?'#39686a':'#437674';
else{const m=pn2(x/11,r/70+4,1012);k=m>.62?(v>.5?'#3a5a62':'#33505c'):m<.36?(v>.5?'#5a949c':'#4b828e'):v>.6?'#2f6a78':v<.3?'#1f4a5a':'#285a6a'}
if(e<3)k=j%3?'#6e8f86':'#9cc0b4';R(c,x,y,2,2,k);if(dp<.3&&j%17===0)R(c,x,y,2,1,'#b0ae8a')}}
for(const s of ckStones(q))rockAt(c,s.x,Y+s.r,s.w,s.m,s.r|0);
// boulders at the back, where the water comes through, then roots, reeds and ferns over the banks
for(let x=q.x-ckHW(q,0,1)-8,i=0;x<q.x+ckHW(q,0,2)+10;i++){const r=6+hsh(i,q.h,906)%8;if(i%3!==1)rockAt(c,Math.round(x),Y-2,r+1,1,i);x+=r*1.5+3}
for(let i=0;i<22;i++){const s=i%2,r=4+hsh(i,q.h,1013)%180,x=q.x+(s?1:-1)*(ckHW(q,r,s?2:1)+4+hsh(i,q.h,1014)%10),y=Y+r;if(i%5===0)for(let k=0;k<4;k++)seg(c,x+(s?6:-6),y-4,x-(s?1:-1)*(6+k*4),y+3+k*2,1,k%2?'#4a322e':'#6a4840');else if(i%3===0)for(let k=0;k<7;k++){const l=9+hsh(i,k,1015)%9;for(let j=0;j<l;j++)R(c,Math.round(x+k*1.6-5+(k-3)*j*j*.012),y-j,1,1,j>l*.7?'#a6bc68':'#55783f')}else fern(c,x,y,10+hsh(i,q.h,1016)%10,'#2f5238','#6a9a52')}
if(q.h>60&&q.h%4<2){const r0=62,L=q.h*1.15;for(let i=-L;i<L;i+=2){const x=q.x+i,y=Y+r0+i*.16,w=(8+Math.sin(i*.05)+(i>L-14?(i-L+14)*.12:0))*(i<-L+12?.72+.28*(i+L)/12:1);for(let k=0;k<w*2;k+=2){const v=k/(w*2);R(c,Math.round(x),Math.round(y-w*2+k),2,2,v<.22?(hsh(i|0,k,1017)%3?'#5a8248':'#7aa656'):v<.6?(((i|0)+k*3)%9<2?'#4a3230':'#735044'):v<.85?'#4a3232':'#2a1e24')}R(c,Math.round(x),Math.round(y),2,2,'#1c3c48')}
for(const [u,l] of [[-.5,9],[.1,13],[.55,7]]){const x=q.x+L*u,y=Y+r0+L*u*.16-14;seg(c,x,y,x+4,y-l,2,'#5a3e36');seg(c,x+4,y-l,x+8,y-l-3,1,'#7a5a4a')}{const x=q.x+L,y=Y+r0+L*.16-9;for(const [r,k] of [[10,'#33222a'],[8,'#8a5c46'],[6,'#a87656'],[4,'#8a5c46'],[2,'#5f3c34']])for(let j=-r;j<=r;j++)R(c,Math.round(x-Math.sqrt(r*r-j*j)*.55),Math.round(y+j),Math.max(1,Math.round(Math.sqrt(r*r-j*j)*1.1)),1,k)}
for(let i=0;i<5;i++)fern(c,q.x+(hsh(i,q.h,1021)%200/100-1)*L*.9,Y+r0-13+((hsh(i,q.h,1021)%200)/100-1)*L*.144,6+i%3*2,'#33563a','#6a9a52')}}
//@ creek e2bn6b
function creek(q){const Y=gyA(q.x)-camY,n=q.h,day=.45+.55*DAYK;
for(let i=0;i<n*1.1;i++){const h=hsh(i,n,1018),s=((h%200)/100-1)*.94,sp=15+(h>>8)%16,r=((h>>4)%210+t*sp)%210,x=q.x+s*ckHW(q,r,s<0?1:2)+Math.sin(r/13+i)*2,y=Math.round(Y+r);if(y<0||y>VHz)continue;const l=2+(h>>6)%4;g.globalAlpha=(.16+.24*((h>>10)%3)/2)*day;R(g,Math.round(x-camX),y,(h>>12)%3?1:2,l,(h>>7)%3?'#9ad4d8':'#e4fbf8')}
for(let i=0;i<4;i++){const r=ckStep(q,i),a=q.x-ckHW(q,r,1)+4,b=q.x+ckHW(q,r,2)-4;for(let k=0;k<(b-a)/4;k++){const h=hsh(k+(t*11|0)*7,i+n,1019),x=a+(h%1000)/1000*(b-a),y=Y+ckLine(q,i,x)+(h>>10)%7;if(y<0||y>VHz)continue;g.globalAlpha=.75*day;R(g,Math.round(x-camX),Math.round(y),1+(h>>5)%3,1,'#f4fffc')}
if(i<3&&Math.random()<.02)P.push({x:a+Math.random()*(b-a),y:Y+camY+r+4,vx:(Math.random()-.5)*6,vy:-8,g:0,l:1.1,m:1.1,s0:2,s1:6,c:'#d8f0ec',a:.12})}
for(const s of ckStones(q))if(s.b||s.w>6){const f=(t*.8+s.x*.13)%1,y=Y+s.r+2+f*5;if(y<0||y>VHz)continue;g.globalAlpha=(1-f)*.5*day;const w=s.w+f*4;R(g,Math.round(s.x-camX-w),Math.round(y),Math.round(w*.7),1,'#dff8f2');R(g,Math.round(s.x-camX+w*.3),Math.round(y),Math.round(w*.7),1,'#dff8f2')}
for(let i=0;i<n/7;i++){const h=hsh(i,n,1020),f=Math.sin(t*(1.6+(h%5)*.3)+h%63);if(f<.8)continue;const r=8+(h>>6)%180,x=q.x+((h>>3)%180/100-.9)*ckHW(q,r,1);g.globalAlpha=(f-.8)*4*day;R(g,Math.round(x-camX)-1,Math.round(Y+r),3,1,'#ffffff')}
for(let i=0;i<3;i++){const r=(t*13+i*77)%230-10,x=q.x+Math.sin(r/21+i*2)*n*.34;if(r<0||r>205)continue;g.globalAlpha=1;R(g,Math.round(x-camX),Math.round(Y+r),3,1,i%2?'#c87a3a':'#9ab04a');R(g,Math.round(x-camX)+1,Math.round(Y+r)-1,1,1,'#e0a050')}g.globalAlpha=1;
for(let x=q.x-ckHW(q,0,1)-8,i=0;x<q.x+ckHW(q,0,2)+10;i++){const r=6+hsh(i,n,906)%8;if(i%3===1)for(let k=-r+1;k<r;k++){const X=Math.round(x+k-camX),h=13-((k*k)>>4);R(g,X,Y-h+4,1,h,k%3?'#6fb4c2':'#a4dce0');const u=(t*(1.6+(k&3)*.15)+hsh(k+20,i,907)%100/100)%1;R(g,X,Math.round(Y-h+4+u*(h-2)),1,3,'#f0fffc');if((k+(t*9|0))%4===0)R(g,X,Y+4,1,1,'#ffffff')}x+=r*1.5+3}}
//@ wildGround 1rnpxpp
function wildGround(){if(curSec===LABS){labGround();return}const V=VWz;if(curSec===24){mkWild();for(const q of WTR)treeAt(q);underTrees();frontShafts(.34)}else{mkWild();mkCamp();if(camX<CMX+CMW)for(const q of WTR)if(q.x<CMX+400)treeAt(q)}
R(g,0,Math.round(GY*T-GH(camX+V/2)+200-camY),V,VHz,curSec===24?'#223028':'#17242f');for(let i=Math.floor((camX-NX0)/WCW);NX0+i*WCW<camX+V;i++){if(i<0||NX0+i*WCW>MW*T)continue;const q=wChunk(i);g.drawImage(q.c,Math.round(NX0+i*WCW-camX),q.y-camY);const b=q.y+q.c.height-camY;if(b<VHz)R(g,Math.round(NX0+i*WCW-camX),b,WCW,VHz-b,curSec===24?'#223028':'#17242f')}
if(curSec===23){const y=gyA(CMX+600)-camY;if(camX<CMX+CMW)g.drawImage(CMPC,Math.round(CMX-camX),y-250+3);for(const x of FALLS)if(vis2(x,GY*T-GH(x),120))waterfall(x);if(camX<CMX+700&&Math.random()<.25)P.push({x:CMX+519,y:gyA(CMX+600)-126,vx:6+Math.random()*8,vy:-14,g:0,l:2.4,m:2.4,s0:3,s1:9,c:'#8a8898',a:.3})}
else for(const c of CRK)if(c.x+c.h>camX&&c.x-c.h<camX+V)creek(c)}
//@ treeAt iharkt
function treeAt(q){const s=WLA.T[q.k],w=s.width*.36;if(q.x+s.width<camX||q.x-s.width>camX+VWz)return;const y=Math.round(Math.max(GY*T-GH(q.x-w),GY*T-GH(q.x+w),GY*T-GH(q.x))+6-camY-s.height),x=Math.round(q.x-camX);if(q.f){g.save();g.translate(x,0);g.scale(-1,1);g.drawImage(s,-(s.width>>1),y);g.restore()}else g.drawImage(s,x-(s.width>>1),y)}
//@ frontShafts 8ba0vp
function frontShafts(al){if(curSec!==24)return;const c=WLA.S[shCol()],A=shA()*al;g.globalCompositeOperation='screen';for(const q of WSH){const gy=GY*T-GH(q.x)+26-camY,L=Math.min(gy+30,460),x=q.x-camX;if(x<-60||x-L*.42>VWz+240||x+L*.42+q.w<0)continue;g.globalAlpha=Math.max(0,A*q.a*(.7+.3*Math.sin(t*.4+q.p)));g.save();g.transform(1,0,-.42,1,x-q.w/2+L*.42,gy-L);g.drawImage(c,0,0,q.w,L);g.restore()}g.globalAlpha=1;g.globalCompositeOperation='source-over'}
//@ wildFront 16a1wu9
function wildFront(){if(curSec!==24||inside)return;const wet=(x,d,w)=>{const c=crkAt(x,d);if(!c)return;const X=Math.round(x-camX),Y=Math.round(GY*T-GH(x)+d-camY);g.globalAlpha=.75;R(g,X-w,Y-3,w*2,4,'#2f6070');g.globalAlpha=1;R(g,X-w-2,Y-4+Math.round(Math.sin(t*7)*.6),w*2+4,1,'#bfeaf0')};if(onWalk()&&Math.abs(pl.y-gAt(pl.x))<4)wet(pl.x,pl.dz,6);for(const a of GAME)if(!a.gone&&vis2(a.x,a.y,20))wet(a.x,a.dz,9);frontGreen()}
//@ dryX 1xyt9z5
const dryX=x=>{for(const c of CRK)if(Math.abs(x-c.x)<c.h+10)return false;return true};
