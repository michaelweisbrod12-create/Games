// Clouds, the high sky, the country seen from above. Keep the "//@" lines as they are.
//@ CLOUDS 8oitze
const CLOUDS=Array.from({length:9},(_,i)=>({x:i*260+hsh(i,4)%120,y:20+hsh(i,5)%70,w:30+hsh(i,6)%40}));
//@ skyDark 2r5mru
function skyDark(VW,VH){if(camY>-SKYUP)return;for(let y=0;y<VH;y+=6){const a=clamp((-(y+camY)-SKYUP)/9000,0,1);if(a<=0)break;g.globalAlpha=Math.min(.93,a*1.15);R(g,0,y,VW,6,'#04040f')}g.globalAlpha=1;const n=clamp((-camY-4200)/4000,0,1);if(n>0)for(let i=0;i<120;i++){const x=((hsh(i,5,77)%1700-camX*.01)%VW+VW)%VW|0,y=hsh(i,6,77)%(VH*.7|0);g.globalAlpha=n*(Math.sin(t*1.9+i*2.1)>-.3?.95:.4);R(g,x,y,1,1,i%4?'#ffffff':'#ffe8c0')}g.globalAlpha=1}
//@ CLW 1ox3sjr
const CLW=430,CLH=250,CLB=[[470,.0],[700,.16],[1060,0],[1750,.5],[2400,.2],[3300,.42],[4700,.14],[7000,.3],[1e9,0]],clD=a=>{for(const b of CLB)if(a<b[0])return b[1];return 0};
//@ CSP2 oswvzm
const CSP2=[];
//@ cloudShape 1744n3i
function cloudShape(i){const r=mkR(9100+i*77),ci=i>7,fl=i>4,w=ci?250+r()*110:fl?210+r()*90:130+r()*150,h=ci?22:fl?38+r()*16:60+r()*36,D=[];const n=ci?26:fl?13:15;for(let k=0;k<n;k++){const u=(k+.5)/n,e=Math.sin(Math.PI*u)**.6,rr=ci?3+r()*5:(fl?9+r()*9:11+r()*17)*(.5+.6*e);D.push([w*u,h-rr*(ci?1:.72)-r()*(h-rr*1.5)*e*(ci?.9:.75),rr])}return{w:Math.ceil(w)+16,h:Math.ceil(h)+16,D,b:h,ci}}
//@ inPuff gymf3g
const inPuff=(S,x,y)=>y<=S.b+8&&S.D.some(d=>(x-8-d[0])**2/(S.ci?9:1)+(y-8-d[1])**2<d[2]*d[2]);
//@ cloudCol 1lghwe6
function cloudCol(){const n=1-DAYK,d=DUSK*.8,f=(day,ngt,dsk)=>lerpC(lerpC(lerpC(day,ngt,n),dsk,d),'#6a7086',STM.k*.7);return[f('#ffffff','#a8acdc','#ffe2c8'),f('#eef1ff','#8088c0','#ffc0a8'),f('#cdd6f6','#5f669e','#e89ab0'),f('#a6b2e0','#474c82','#b078b0'),f('#8a96cc','#363a6a','#8a62a4')]}
//@ cloudImg y1x8jr
function cloudImg(i){const key=Math.round(TOD*5)+'|'+Math.round(STM.k*6);let q=CSP2[i]=CSP2[i]||{S:cloudShape(i)};if(q.key===key)return q;if(q.key&&CSP2.bu===t)return q;CSP2.bu=t;q.key=key;const S=q.S,c=q.c||document.createElement('canvas');if(!q.c){c.width=S.w;c.height=S.h;q.c=c;const N=q.N=new Int8Array(S.w*S.h).fill(-1);
for(let y=0;y<S.h;y++)for(let x=0;x<S.w;x++){let best=-1,z=-1;for(const d of S.D){const dx=(x-8-d[0])/(S.ci?3:1),dy=y-8-d[1],rr=d[2]*d[2]-dx*dx-dy*dy;if(rr>0&&y<=S.b+8){const zz=Math.sqrt(rr);if(zz>z){z=zz;best=.5+dy/d[2]*.42-dx/d[2]*.12}}}if(z<0)continue;const v=best*2.7+(y-8)/S.b*2.1-.35+((x+y)&1?.2:-.2);N[y*S.w+x]=clamp(Math.floor(v),0,4)}}
const k=c.getContext('2d'),im=k.createImageData(S.w,S.h),C=cloudCol().map(h=>{const n=parseInt(h.slice(1),16);return[n>>16,n>>8&255,n&255]});for(let j=0;j<q.N.length;j++){const v=q.N[j];if(v<0)continue;const p=C[v];im.data[j*4]=p[0];im.data[j*4+1]=p[1];im.data[j*4+2]=p[2];im.data[j*4+3]=S.ci?150:255}k.putImageData(im,0,0);return q}
//@ skyHigh 1l8qu6j
const skyHigh=()=>!inside&&(curSec<3||curSec===13||curSec===22);
//@ eachCloud 1v7drgl
function eachCloud(x0,y0,x1,y1,f){const dr=t*5;for(let cy=Math.floor((GY*T-y1)/CLH)-1;cy<=Math.floor((GY*T-y0)/CLH)+1;cy++){if(cy<2)continue;const a=cy*CLH,p=clD(a);if(!p)continue;for(let cx=Math.floor((x0-dr-380)/CLW);cx<=Math.floor((x1-dr)/CLW);cx++){const h=hsh(cx,cy,401);if(h%1000>=p*1000)continue;const v=h>>>10,i=a>4700?8+v%3:a>2350?5+v%3:v%5,x=cx*CLW+dr+(v>>4)%150,y=GY*T-a-(v>>9)%130;f(i,x,y,(v>>3)%4!==0)}}}
//@ skyClouds 5laxyj
function skyClouds(front,VW,VH){if(!skyHigh()||camY>GY*T-560)return;eachCloud(camX,camY,camX+VW,camY+VH,(i,x,y,thru)=>{if(front&&!thru)return;const q=cloudImg(i),X=Math.round(x-camX),Y=Math.round(y-camY);if(X>VW||X+q.S.w<0||Y>VH||Y+q.S.h<0)return;g.globalAlpha=front?.5:q.S.ci?.75:.93;g.drawImage(q.c,X,Y)});g.globalAlpha=1}
//@ farClouds 1yfofzl
function farClouds(VW,VH){if(!skyHigh())return;const A=GY*T-(camY+VH*.5);if(A<DKB+60)return;for(const [f,sc,al] of [[.22,.42,.5],[.45,.66,.68]]){const gx=330,gy=150,ox=camX*f+t*3*f,oy=A*f,fade=al*clamp((A-DKB-60)/200,0,1);for(let cy=Math.floor((oy-VH*.62)/gy);cy<=Math.floor((oy+VH*.6)/gy);cy++){const a=cy*gy/f;if(a<1130)continue;const p=Math.min(.62,clD(clamp(a,1130,6900))*1.15)*(a>7600?0:1);for(let cx=Math.floor((ox-200)/gx);cx<=Math.floor((ox+VW)/gx);cx++){const h=hsh(cx,cy,411+f*100|0);if(h%1000>=p*1000)continue;const v=h>>>10,q=cloudImg(a>4700?8+v%3:a>2350?5+v%3:v%5),x=cx*gx+(v>>4)%140-ox,y=VH*.5-(cy*gy+(v>>8)%90-oy);if(y>VH+4||y+q.S.h*sc<0)continue;g.globalAlpha=fade;g.drawImage(q.c,Math.round(x),Math.round(y),Math.round(q.S.w*sc),Math.round(q.S.h*sc))}}}g.globalAlpha=1}
//@ DKB 55v6n7
const DKB=800,DKT=930,SEA=[];
//@ DKB+1 17gyyvc
{let s=.004;while(s<1.001){SEA.push({s,k:0});s*=s<.05?1.16:1.1}const f=1/SEA[SEA.length-1].s;SEA.forEach((q,i)=>{q.s*=f;q.i=i})}
//@ geoX 14whexk
const geoX=x=>curSec===13?x+480*T-SEC[13].x1*T:curSec===0?x+(AE0-SEC[13].x1)*T:curSec===22?x-SEC[22].x1*T+(AE0-SEC[13].x1)*T:x;
//@ GCITY 1mdp9dq
const GCITY=-3000,SCITY=.018,seaD=d=>d<=0?d:340*Math.log(1+d/340),seaZ=s=>s>.4?s:.4*(s/.4)**.45;
//@ seaShape 1yrdd28
function seaShape(q){const s=seaZ(q.s),r=mkR(7000+q.i*131),W=q.W=q.s>.4?1536:1024,slab=q.s>.4,H=q.H=Math.ceil((slab?DKT-DKB+40:235)*s)+4,cr=Math.max(2,20*s),N=q.N=new Int8Array(W*H).fill(-1);
const puff=(cx,cy,rr,dk)=>{for(let y=Math.max(0,Math.floor(cy-rr));y<=Math.min(H-1,cy+rr);y++){const dy=(y-cy)/rr,w=Math.sqrt(Math.max(0,1-dy*dy))*rr;for(let x=Math.ceil(cx-w);x<=cx+w;x++){const dx=(x-cx)/rr,v=1.15+dy*1.75-dx*.35+dk+((x+y)&1?.22:-.22);N[y*W+((x%W)+W)%W]=clamp(Math.floor(v),0,4)}}};
// long swells: high where the clouds pile up, low and darker in between
const ph=r()*6.28,ph2=r()*6.28,F=Math.max(3,Math.round(W/(300*s))),F2=Math.round(F*2.3),swell=x=>{const a=x/W*Math.PI*2;return .5+.32*Math.sin(a*F+ph)+.18*Math.sin(a*F2+ph2)};
const step=Math.max(1.6,17*s),top=(slab?34:30)*s,end=slab?H-Math.max(4,46*s):H+20*s;let row=0;
for(let y=top+cr*.9;y<end;y+=step,row++){const n=Math.ceil(W/Math.max(2.4,27*s));for(let i=0;i<n;i++){const x=(i+r())*W/n,b=swell(x+row*9*s),rr=Math.max(1.5,(9+r()*r()*20+b*15)*s);puff(x,y+(row?r()*step:0)+(.5-b)*(row?1:1.5)*top*(slab?1.15:1),rr,(1-b)*(slab?1.15:1.9)-(slab?.35:.6)+Math.min(1.5,y/H*(slab?1.1:1.5))+r()*.3)}}
if(slab){const n=Math.ceil(W/(23*s));for(let j=0;j<2;j++)for(let i=0;i<n;i++){const x=(i+r())*W/n,b=swell(x*1+W*.31),rr=(9+r()*r()*18+b*9)*s;puff(x,H-rr-2-(1-b)*30*s-(1-j)*14*s,rr,1.55+(1-b)*.5)}}}
//@ seaImg 104ulgh
function seaImg(q,must){const key=Math.round(TOD*5)+'|'+Math.round(STM.k*6);if(q.key===key)return q;if(q.key&&SEA.bu===t)return q;if(!q.key&&!must&&SEA.bu===t)return null;SEA.bu=t;if(!q.N)seaShape(q);q.key=key;
if(!q.c){q.c=document.createElement('canvas');q.c.width=q.W;q.c.height=q.H}const C0=cloudCol(),hz=lerpC(SKCV.s[6],'#b8c8ee',DAYK*.55),far=clamp(1-Math.sqrt(q.s/.3),0,1)*.6,nt=1-DAYK,C=C0.map((h,i)=>lerpC(i>2?lerpC(h,'#8a3f9c',nt*.16*(i-2)):h,hz,far)).map(h=>{const n=parseInt(h.slice(1),16);return[n>>16,n>>8&255,n&255]});q.f=lerpC(lerpC(C0[1],C0[2],.5),hz,far);
const k=q.c.getContext('2d'),im=k.createImageData(q.W,q.H),d=im.data,N=q.N;for(let j=0,o=0;j<N.length;j++,o+=4){const v=N[j];if(v<0)continue;const p=C[v];d[o]=p[0];d[o+1]=p[1];d[o+2]=p[2];d[o+3]=255}k.putImageData(im,0,0);return q}
//@ seaPrep inv6q2
function seaPrep(){if(!pl.plane||!skyHigh()||altOf(plane.y)<120)return;for(let i=SEA.length-1;i>=0;i--)if(!SEA[i].key){SKCV&&seaImg(SEA[i]);return}}
//@ CTY gidc23
let CTY=null;
//@ cityFar 1003ihe
function cityFar(){if(CTY)return CTY;const c=document.createElement('canvas');c.width=250;c.height=74;const k=c.getContext('2d'),r=mkR(1602);for(let L=0;L<3;L++){const col=['#4a3f86','#352c68','#231d4a'][L];for(let x=2+L*4;x<196;){const w=4+r()*8|0,e=Math.sin(Math.PI*clamp(x/200,0,1)),h=(8+r()*16+(r()<.24?20:0))*(.35+.75*e)*(1-L*.17)|0;R(k,x,72-h,w,h,col);if(r()<.35)R(k,x+(w>>1),72-h-3-r()*4,1,7,col);R(k,x,72-h,w,1,['#ff4fd8','#38e8ff','#8f5cff','#5a50a0','#5a50a0'][r()*5|0]);for(let y=72-h+2;y<71;y+=2)for(let i=x+1;i<x+w-1;i+=2)if(r()<.36)R(k,i,y,1,1,['#ffd98a','#ffd98a','#8ff0ff','#ff8ad0'][r()*4|0]);x+=w+(r()<.3?1:0)}}
// Saint-Pierre with its green spire
R(k,92,34,5,38,'#6a6296');R(k,101,34,5,38,'#6a6296');R(k,90,46,18,26,'#5a5286');for(let i=0;i<15;i++)R(k,98-(i>>2),20+i,1+(i>>1),1,'#5ac0a0');R(k,98,14,1,7,'#8ff0d0');R(k,98,52,2,4,'#ffd98a');return CTY=c}
//@ JETD oa1ce7
const JETD=[];
//@ farLake 1oihbmm
function farLake(VW,VH,yh,D,cx){const X=VW/2+(GCITY-cx)*SCITY+cityIn(VW,cx),Dw=seaD(D+DKT),n=1-DAYK,yb=Math.min(VH,yh+Dw*.14+30),x1=Math.min(VW,X+330);if(x1<0)return;const top=lerpC(lerpC('#7fb4e8','#3a4a94',n),'#e890a8',DUSK*.6),bot=lerpC(lerpC('#2f6fb0','#141c4c',n),'#6a4a90',DUSK*.5);
for(let y=yh;y<yb;y+=2)R(g,0,y,x1,2,lerpC(top,bot,clamp((y-yh)/(Dw*.075+6),0,1)));
// waves glitter; each has its own place on the water
for(let i=0;i<170;i++){const s=.006+(hsh(i,3,511)%1000)/1000*.075,P0=1100,x=(((hsh(i,4,511)%P0)-cx*s)%P0+P0)%P0,y=yh+Dw*s;if(x>x1||y>yb)continue;if(Math.sin(t*1.7+i*2.3)<-.2)continue;g.globalAlpha=.55;R(g,Math.round(x),Math.round(y),Math.max(2,Math.round(s*190)),1,i%5?lerpC('#cfe8ff','#8a9ae0',n):lerpC('#ffffff','#ffb0e0',n))}g.globalAlpha=1;
// far shore, the city, its light on the water
const yc=Math.round(yh+Dw*.0105),xc=Math.round(X);R(g,0,yc-2,Math.max(0,Math.min(VW,xc+30)),3,lerpC('#4a6a5a','#1c2240',n));const c=cityFar();g.drawImage(c,xc-196,yc-73);for(let i=0;i<34;i++){const x=xc-190+i*5.6,l=5+hsh(i,2,512)%14;g.globalAlpha=(.2+.25*n)*(.7+.3*Math.sin(t*2+i*1.9));R(g,Math.round(x),yc+1,2,l,['#ff4fd8','#38e8ff','#ffd98a','#8f5cff'][hsh(i,1,512)%4])}g.globalAlpha=1;
g.globalAlpha=1}
//@ cityIn aibnpd
const cityIn=(VW,cx)=>Math.max(0,212-VW/2-(GCITY-cx)*SCITY);
//@ seaEdge nhxq0s
const seaEdge=(q,VW,cx)=>VW/2+(GCITY-cx)*q.s+200+Math.sin(q.i*1.1)*13-q.s*500+cityIn(VW,cx);
//@ cloudSea 1u5ncod
function cloudSea(VW,VH){if(!skyHigh())return;const c0=GY*T-camY,up=smooth01((c0-VH*.6-DKT)/3000),yh=Math.round(VH*(.6+.07*up)),A=c0-yh,D=A-DKT,cx=geoX(camX)+VW/2;if(yh-(DKB-A)*.42<0)return;
const hz=lerpC(SKCV.s[6],'#b8c8ee',DAYK*.55),above=A>DKB+30,Dt=seaD(D),Db=seaD(A-DKB);
if(above){const al=clamp((A-DKB-30)/90,0,1);const px=Math.round(-50-cx*.004),w=PANO.width*.8,h=PANO.height*.8;g.globalAlpha=al;for(let i=0;i<14;i++){g.globalAlpha=al*.34*(1-i/14);R(g,0,yh-4-i*4,VW,4,hz)}g.globalAlpha=al;g.drawImage(PANO,px,yh-h+6,w,h);g.globalAlpha=1;if(D>0){R(g,0,yh,VW,Math.min(VH-yh,Dt*.012+4),hz);farLake(VW,VH,yh,D,cx)}}
const thin=q=>{const gap=Dt*q.s*(q.s<.05?.16:.1);return(q.i%2&&gap<1.6)||(q.i%4&&gap<.8)};for(const q of SEA){const s=q.s;if(!above&&s<.42)continue;const yt=yh+Dt*s,yb=yh+Db*s;if(D>0?yt>VH:yt>VH||yb<0)continue;if(D>0&&s<.4&&thin(q))continue;const im=seaImg(q,1),Y=Math.round(yt)-Math.round(26*seaZ(s)),W=q.W;let x=-Math.round(((cx*s)%W+W)%W)+((q.i*397)%W)-W;
const ed=D>0&&s<.4?Math.round(seaEdge(q,VW,cx)):-1;if(ed>VW)continue;if(ed>0){g.save();g.beginPath();g.rect(ed,0,VW-ed,VH);g.clip()}
for(;x<VW;x+=W)if(x+W>0)g.drawImage(im.c,x,Y);if(D>0&&s<.4){const y2=Y+q.H-1;if(y2<VH&&s<.4)R(g,0,y2,VW,Math.min(VH-y2,Math.ceil(Dt*s*.17)+2),q.f)}if(ed>0){g.restore();
const r0=Math.max(2,20*seaZ(s));for(let i=0;i<5;i++){const h=hsh(q.i,i,513),rr=r0*(.7+(h%60)/100),px=ed+((h>>6)%100/100-.35)*r0*1.6,py=Y+r0*.9+i*r0*.75;disc(g,Math.round(px),Math.round(py),Math.round(rr),q.f);disc(g,Math.round(px+rr*.15),Math.round(py-rr*.25),Math.max(1,Math.round(rr*.7)),lerpC(q.f,'#ffffff',.22*DAYK+.06))}}}
}
//@ smooth01 18d4j14
const smooth01=u=>{u=clamp(u,0,1);return u*u*(3-2*u)};
//@ seaVeil 1hwdr47
function seaVeil(VW,VH){if(!skyHigh()||!pl.plane)return;const y=GY*T-DKT-camY;if(y>VH||y+DKT-DKB<0)return;const q=SEA[SEA.length-1],W=q.W,cx=geoX(camX)+VW/2;if(!q.c)return;g.globalAlpha=.5;for(let x=-Math.round(((cx*1.0+700)%W+W)%W);x<VW;x+=W)g.drawImage(q.c,x,Math.round(y)-26);g.globalAlpha=1}
