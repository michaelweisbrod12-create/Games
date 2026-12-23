// The lighting code of the game, taken out of geneva/index.html by apps/sync.mjs. Edit the pieces here; keep the "//@" lines as they are.
//@ neonL pp5udk
function neonL(x,y,rx,ry,c,a,fl,o){NL.push(Object.assign({x,y,rx,ry,c,a,fl},o))}
//@ districtLights 1f1f9s5
function districtLights(){if(curSec<3)return;for(const q of BULB){if(!vis2(q.x,q.y,8))continue;const on=((t*6+q.p)|0)%3!==0;g.globalAlpha=on?.95:.25;R(g,Math.round(q.x-camX),Math.round(q.y-camY),2,2,q.c);g.globalAlpha=1;if(on)glow(q.x-camX+1,q.y-camY+1,q.g,'#ffb040',.5)}
const nk=1-DAYK*.8;for(const q of BEAM)if(vis2(q.x,q.y,260)){const a=-Math.PI/2+Math.sin(t*.5+q.p)*.55,c=Math.cos(a),s=Math.sin(a);for(let i=0;i<16;i++)glow(q.x-camX+c*i*15,q.y-camY+s*i*15,6+i*2.1,'#ffe6b0',.13*nk*(1-i/17))}
}
//@ fireLights 3yznjh
function fireLights(){if(curSec<3)return;for(const q of FIREB)if(vis2(q.x,q.y,80)){const f=.62+.12*Math.sin(t*11+q.x);rayGlow(q.x,q.y-6,52,'#ff7a28',f);gPool(q.x,-DZM+5,56,'#ff7a28',f);glow(q.x-camX,q.y-camY-4,10,'#ffe0a0',.8)}}
//@ partyLights uv3y73
function partyLights(b){const y0=(b.top+b.sr[1]+1)*T-camY,y1=(b.top+b.sr[0])*T-camY,X=b.x*T-camX,W=b.w*T;for(let i=0;i<6;i++){const x0=X+W*(i+.5)/6,a=Math.sin(t*1.3+i*1.9)*.7,c=PAQC[(i+(t*1.5|0))%6];for(let k=0;k<9;k++){const y=y0+6+(y1-y0-6)*k/8;glow(x0+Math.tan(a)*(y-y0),y,5+k*1.6,c,.2)}glowE(x0+Math.tan(a)*(y1-y0),y1-2,20,5,c,.55)}if(((t*8)|0)%16===0)glow(X+W/2,y0+40,W*.7,'#ffffff',.22)}
//@ NEON jtsxv1
const NEON=['#ff3fb4','#38e8ff','#8f5cff','#2affc0','#ffa83a'],NE2=[],NE3=[],NE4=[],STK=[];
//@ bgNeon 1syxs8v
function bgNeon(VW,lv){const gs=GY*T-camY,cityA=curSec===0||curSec>2?1:0,C0=(SEC[curSec].x0-(BGO[curSec]||0))*T;if(cityA<=0)return;
const LB={2:[.3,.5,6,CITY2,NE2],3:[.62,.84,0,CITY3,NE3],4:[.88,.96,0,CITY4,NE4]}[lv],ox=-(camX-C0)*LB[0],bb=Math.round(150+(gs-150)*LB[1])-LB[2],H=LB[3].height;
for(const q of STK){if(q.l!==lv)continue;const x0=q.x+ox;if(x0<-40||x0>VW+40)continue;const y0=bb-(H-q.y);
for(let i=0;i<5;i++){const u=((t*.25+i/5+q.x*.013)%1),px=x0+u*u*26*q.s+Math.sin(t+i+q.x)*2,py=y0-u*40*q.s,rr=(2+u*7)*q.s;g.globalAlpha=(1-u)*.28*cityA;disc(g,Math.round(px),Math.round(py),Math.round(rr),lv===4?'#4a4470':'#5a5084')}}g.globalAlpha=1;
for(const n of LB[4]){const x=n.x+ox;if(x<-30||x>VW+30)continue;let a=lv===2?.7:lv===4?.6+.08*Math.sin(t*9+n.x):.75;if(n.blink&&((t*1.3+n.x)%2)>=1)continue;if(n.fl&&Math.sin(t*23+n.x)>.6&&Math.sin(t*3.1+n.x*.7)>0)a=.08;glow(x,bb-(H-n.y),n.r,n.c,a*cityA)}}
//@ glow 1pluhan
function glow(x,y,r,col,a){if(a<=0)return;g.globalAlpha=Math.min(1,a);g.drawImage(gspr(col),x-r,y-r,r*2,r*2);g.globalAlpha=1}
//@ glowE 2r9nqy
function glowE(x,y,rx,ry,col,a){g.globalAlpha=Math.min(1,a);g.drawImage(gspr(col),x-rx,y-ry,rx*2,ry*2);g.globalAlpha=1}
//@ hovLights 17a4xne
function hovLights(p){const l=p.lift||0;if(l<.03)return;for(const lx of [-21,11]){const e=loc(lx,12),sf=hovSurf(e.x),h=Math.max(0,sf-e.y),L=clamp(h*.8+6,6,26);drawJet(e.x-camX,e.y-camY,Math.PI/2+(p.pitch||0)*-p.dir,L,6,.62*l);const k=clamp(1.15-h/120,.25,1)*l,wt=waterAtX(e.x);glowE(e.x-camX,sf-camY+1,30+h*.35,wt?8:6,'#38c8ff',.75*k);glowE(e.x-camX,sf-camY+1,14+h*.12,3,'#e0fbff',.6*k)}
{const sf=hovSurf(p.x);glowE(p.x-camX,sf-camY,74,waterAtX(p.x)?16:11,'#6a5cff',.5*l)}}
//@ airshipLights 1hs4747
function airshipLights(k,x,y,f,pw){g.imageSmoothingEnabled=false;g.globalAlpha=.2;drawAirship(k,x,y,f,0);g.globalAlpha=1;g.imageSmoothingEnabled=true;const A=ASH[k],[ox,oy]=ASD[k],s=A.sc,W2=(u,v,rx,ry,c,a)=>glowE(f>0?x+(ox-u):x-(ox-u),y+v-oy,rx,ry,c,a);
for(let i=0;i<6;i++){W2((130+i*40)*s,38*s+16*(1-s)+0,34*s,13*s,i%2?'#8adfff':'#ffd08a',.42)}for(let i=0;i<4;i++)W2((205+i*32)*s+2,(92+16)*s+16*(1-s),28*s,12*s,'#ffd08a',.42);
W2(250*s,(83+16)*s+16*(1-s),200*s,14*s,'#8f5cff',.5);W2(60*s,(62+16)*s+16*(1-s),60*s,16*s,'#8f5cff',.35);W2(8*s,(58+16)*s+16*(1-s),20*s+4,16*s+3,'#e8f6ff',.7);
A.N.forEach(([nx,ny],i)=>{if(((t*.8+i*.25)%1)<.5){const px=f>0?x+(ox-nx):x-(ox-nx);R(g,Math.round(px),Math.round(y+ny-oy),1,1,'#ffb0b8');glow(px,y+ny-oy,10,i%2?'#ff3050':'#ff3fb4',.9)}});
if(pw>0)for(const [ex,ey,ew] of A.E){const px=f>0?x+(ox-ex):x-(ox-ex);drawJet(px,y+ey-oy,f>0?Math.PI:0,ew*3.2,ew*.8,pw)}}
//@ airLights 13gdr61
function airLights(){const p=plane;
if(!p.dead&&vis2(p.x,p.y,90)){const ha=p.dir>0?-p.pitch:Math.PI+p.pitch,n=loc(22,1);glow(n.x-camX,n.y-camY,9,'#fff0c0',.7);if(pl.plane)for(let s=1;s<7;s++)glow(n.x-camX+Math.cos(ha)*s*15,n.y-camY+Math.sin(ha)*s*15,5+s*3,'#fff0c0',.11);
const wt=loc(-34,-14),bn=loc(-6,2),pc=PT().pal==='PLP'?PLP:PT().pal;if((t*2|0)%2)glow(wt.x-camX,wt.y-camY,7,'#ff3050',.9);glow(bn.x-camX,bn.y-camY,44,pc.nc,.34);litPlane(()=>{planeBuf();blitPlane(p.x,p.y+(p.belly?5:0),p.dir>0?-p.pitch:p.pitch,p.turn,p.sy)});const ck=loc(4,-9);glow(ck.x-camX,ck.y-camY,9,'#ffb060',pl.plane?.45:.15);
if(PT().opt.hov)hovLights(p);p.jpw=(p.jpw||0)+((PT().opt.hov?(pl.plane&&p.thx*p.dir>.1?p.boost?1:.5:0):p.boost?1:pl.plane&&!p.ground?.42:pl.plane?.18:0)-(p.jpw||0))*.12;if(p.jpw>.03){const tl=loc(-38,0);drawJet(tl.x-camX,tl.y-camY,ha+Math.PI,p.boost?54:30,p.boost?7:5,p.jpw);jetGround(tl.x,tl.y,p.jpw,1.6)}}
for(const a of AIRC){if(!vis2(a.x,a.y,160))continue;const bl=(t*3|0)%2;if(a.k==='plane'){glow(a.x-camX,a.y-camY-15,6,bl?'#ff3030':'#3070ff',.9);if(a.dead)glow(a.x-camX,a.y-camY,28,'#ff7020',.6);else{const nx=a.x+Math.cos(a.ang)*24,ny=a.y+Math.sin(a.ang)*24;glow(nx-camX,ny-camY,8,'#d8f6ff',.6);litPlane(()=>drawAirc(a));drawJet(a.x-Math.cos(a.ang)*37-camX,a.y-Math.sin(a.ang)*37-camY,a.ang+Math.PI,30,5,.55)}continue}
const x=a.x-camX,y=a.y-camY,f=a.f;if(!a.dead)airshipLights('mid',x,y,f,.45);glow(x-36,y-15,16,bl?'#ff3030':'#3070ff',.8);glow(x+32,y-15,16,bl?'#3070ff':'#ff3030',.8);
if(!a.dead){const sx=x+f*25,sy=y+27;glow(sx,sy,10,'#fffbe0',.95);for(let s=14;s<320;s+=12)glow(sx+Math.cos(a.la)*s,sy+Math.sin(a.la)*s,5+s*.17,'#fff2c0',.12*(1-s/340))}else glow(x,y,100,'#ff6a20',.55)}
if(vis2(RSHX+250,RSHY+66,290))airshipLights('big',RSHX+250-camX,RSHY+74-camY,-1,.22);
if(vis2(FIRE.x,FIRE.y,140)){const f=.85+.15*Math.sin(t*13)+.06*Math.sin(t*31);glow(FIRE.x-camX,FIRE.y-camY-8,84,'#ff7a28',.62*f);glow(FIRE.x-camX,FIRE.y-camY-6,18,'#ffe0a0',.8*f);glowE(FIRE.x-camX,FIRE.y-camY,64,8,'#ff8030',.4*f)}
const ph=(t*10)%(RWL.length+6);for(let i=0;i<RWL.length;i++){const l=RWL[i];if(!vis2(l.x,l.y))continue;const on=Math.abs(i-ph)<1.2;glow(l.x-camX,l.y-camY,on?14:6,on?'#ffe070':'#ff5030',on?.95:.5)}}
//@ LIT 110yyb6
const LIT=document.createElement('canvas'),litg=LIT.getContext('2d'),mkCv=(w,h)=>{const c=document.createElement('canvas');c.width=w;c.height=h;return c},LI2=mkCv(8,8),li2=LI2.getContext('2d');
//@ OLSB lqm8s2
const OLSB=[];
//@ OLS nhsanv
let OLS=null,olg=null;
//@ LTK 19efokf
let LTK=2,LITQ=1;
//@ litOpen u2jyna
function litOpen(c,VW,VH){LTK=LIT.width/VW;c.setTransform(1,0,0,1,0,0);c.globalCompositeOperation='source-over';c.globalAlpha=1;c.clearRect(0,0,LIT.width,LIT.height);c.setTransform(LTK,0,0,LTK,0,0);c.globalCompositeOperation='lighter';c.imageSmoothingEnabled=true;return c}
//@ streetLayer 15a2n0z
function streetLayer(VW,VH,f){const G=g;OLS=bufCv(OLSB,VW*WN,VH*WN);olg=OLS.k;olg.imageSmoothingEnabled=false;olg.setTransform(WN,0,0,WN,0,0);olg.globalAlpha=1;olg.globalCompositeOperation='source-over';olg.clearRect(0,0,VW+2,VH+2);g=olg;f();g=G;g.drawImage(OLS,0,0,VW*WN,VH*WN,0,0,VW,VH)}
//@ cutOut 2bid2y
const cutOut=(cv,x,y,w,h,a)=>{const s=g.imageSmoothingEnabled;g.imageSmoothingEnabled=false;g.globalCompositeOperation='destination-out';g.globalAlpha=a;const n=cv===OLS?WN:1;g.drawImage(cv,0,0,w*n,h*n,x,y,w,h);g.globalAlpha=1;g.globalCompositeOperation='lighter';g.imageSmoothingEnabled=s};
//@ RDI 1xz3unf
const RDI=[],RDC=[],RDW=[];
//@ rdN 1dm4ppy
let rdN=0,rdW=0;
//@ rdItem 17cnu8m
function rdItem(c,f){const o=c.o||c,wide=c.lot||c.fk===drawYard||c.fk===drawRail||c.wk||o===pl&&(!pl.ground||pl.ej)||c.ej,G=g;let q,x=0,y=0,w=VWz,h=VHz;if(wide){q=bufCv(RDW[rdW]=RDW[rdW]||[],w+2,h+2);rdW++}else{q=RDC[rdN]=RDC[rdN]||mkCv(172,168);rdN++;const X=c.isl?CDS.cx:c.fk===drawTruck?TRK.x:o.x,L=c.isl?CDS.y:dly(c),b=c.xq?c.b:roadTop(X)+L;w=172;h=168;x=Math.round(X-camX)-86;y=Math.round(b-camY)-130;if(x>VWz||x+w<0||y>VHz||y+h<0)return}
const k=q.k=q.k||q.getContext('2d');k.setTransform(1,0,0,1,0,0);k.globalAlpha=1;k.globalCompositeOperation='source-over';k.imageSmoothingEnabled=false;k.clearRect(0,0,Math.min(q.width,w+2),h+2);k.translate(-x,-y);g=k;f();g=G;g.drawImage(q,0,0,w,h,x,y,w,h);RDI.push({c,o,q,x,y,w,h})}
//@ GRC 1kz86pi
const GRC=[];
//@ groundScene 10vrjz4
function groundScene(){GRC.length=0;const put=(o,x,l,hx,hl)=>GRC.push({o,x0:x-hx,x1:x+hx,l0:l-hl,l1:l+hl}),x0=camX-220,x1=camX+VWz+220;
if(hasRoad(curSec))for(const c of [...allCars(),...(curSec===12?lotCars():[])]){if(c.x<x0||c.x>x1)continue;const y=c.yw??(c.me&&pl.trn?pl.trn.yaw:c.perp>.08?90*c.perp:0),a=y*Math.PI/180,co=Math.abs(Math.cos(a)),si=Math.abs(Math.sin(a)),k=c.k||1;put(c,c.x,c.ly,(26*co+11*si)*k,(26*si+11*co)*XIN*k)}
if(TRK&&hasRoad(curSec))put(TRK,TRK.x,TRK.ly,30,3);for(const q of PPL)if(q.g)put(q.o,q.x,q.l,q.flat?13:3.4,1.1);
if(curSec===0||curSec>2)for(const o of OBS)if(o.x1>x0&&o.x0<x1)GRC.push({o,obs:1,x0:o.x0,x1:o.x1,l0:o.dz-KD[o.k][0]-DZM,l1:o.dz-DZM})}
//@ gRay jm61ez
function gRay(ox,ol,c,s,R,L){let d=R,o=null;for(const q of L){let a=0,b=d;if(Math.abs(c)<1e-6){if(ox<q.x0||ox>q.x1)continue}else{const u=(q.x0-ox)/c,v=(q.x1-ox)/c;a=Math.max(a,Math.min(u,v));b=Math.min(b,Math.max(u,v))}if(Math.abs(s)<1e-6){if(ol<q.l0||ol>q.l1)continue}else{const u=(q.l0-ol)/s,v=(q.l1-ol)/s;a=Math.max(a,Math.min(u,v));b=Math.min(b,Math.max(u,v))}if(a<=b&&a<d){d=a;o=q}}return{d,o}}
//@ gFan 1s3tpey
function gFan(ox,ol,a0,a1,R,n,skip){const c0=(a0+a1)/2,L=GRC.filter(q=>q.o!==skip&&q.x1>ox-R&&q.x0<ox+R&&q.l1>ol-R*XIN&&q.l0<ol+R*XIN&&!(ox>q.x0&&ox<q.x1&&ol>q.l0&&ol<q.l1)),A=[];for(let i=0;i<=n;i++)A.push(a0+(a1-a0)*i/n);
for(const q of L)for(const x of [q.x0,q.x1])for(const l of [q.l0,q.l1]){let a=Math.atan2((l-ol)/XIN,x-ox);while(a<c0-Math.PI)a+=2*Math.PI;while(a>c0+Math.PI)a-=2*Math.PI;for(const e of [-.004,.004])if(a+e>a0&&a+e<a1)A.push(a+e)}
A.sort((x,y)=>x-y);return A.map(a=>{const c=Math.cos(a),s=Math.sin(a)*XIN,r=gRay(ox,ol,c,s,R,L);if(s<0&&ol+s*r.d<-DZM-.5){r.d=Math.max(0,(-DZM-.5-ol)/s);r.o=null}return{a,c,s,d:r.d,o:r.o}})}
//@ LGR xs16ji
const LGR=new Map();
//@ fallOff 1rm1gi0
function fallOff(col,k){const id=k+col;let q=LGR.get(id);if(q)return q;q=litg.createRadialGradient(0,0,0,0,0,1);const S=k==='b'?[[0,'ff'],[.12,'d8'],[.35,'82'],[.65,'38'],[.88,'0e'],[1,'00']]:[[0,'ff'],[.12,'d0'],[.3,'84'],[.55,'3c'],[.8,'10'],[1,'00']];for(const [u,a] of S)q.addColorStop(u,col+a);LGR.set(id,q);return q}
//@ gFill olfqeo
function gFill(ox,ol,R,F,col,a,k,full){if(F.length<2||a<=0)return;const Y=RY(ox)+ol-camY,sy=XIN*R;g.save();g.translate(ox-camX,Y);g.scale(R,sy);g.beginPath();if(!full)g.moveTo(0,0);let st=0;for(const r of F){const x=r.c*r.d,y=(RY(ox+x)-RY(ox)+r.s*r.d)/sy;st++||!full?g.lineTo(x/R,y):g.moveTo(x/R,y)}g.closePath();g.fillStyle=fallOff(col,k);g.globalAlpha=Math.min(1,a);g.fill();g.restore();g.globalAlpha=1}
//@ RY 1u2mt8
const RY=x=>roadTop(x);
//@ gPool apq071
function gPool(ox,ol,R,col,a,skip){const F=gFan(ox,ol,-Math.PI,Math.PI,R,40,skip);if(!F.some(r=>r.o)){gFill(ox,ol,R,F,col,a,'r',1);return}gFill(ox,ol,R,F.map(r=>r.o?{...r,d:r.s<0?Math.min(R,(-DZM-.5-ol)/r.s):R}:r),col,a*.35,'r',1);gFill(ox,ol,R,F,col,a*.65,'r',1)}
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
//@ rayGlow c33d77
function rayGlow(x,y,R,col,a,L){L=L||airList(x,y,R);if(!L.length){g.save();g.translate(x-camX,y-camY);g.scale(R,R);g.fillStyle=fallOff(col,'r');g.globalAlpha=Math.min(1,a);g.beginPath();g.arc(0,0,1,0,7);g.fill();g.restore();g.globalAlpha=1;return}const J=[[-1.6,0],[1.6,.6]];g.fillStyle=fallOff(col,'r');g.save();g.translate(x-camX,y-camY);g.scale(R,R);g.globalAlpha=Math.min(1,a*.3);g.beginPath();g.arc(0,0,1,0,7);g.fill();g.restore();a*=.7;for(const [u,v] of J){const F=aFan(x+u,y+v,R,L);g.save();g.translate(x-camX,y-camY);g.scale(R,R);g.beginPath();F.forEach((r,i)=>{const X=(u+r[0]*r[2])/R,Y=(v+r[1]*r[2])/R;i?g.lineTo(X,Y):g.moveTo(X,Y)});g.closePath();g.globalAlpha=Math.min(1,a/J.length);g.fill();g.restore()}g.globalAlpha=1}
//@ LSP 10ducx2
const LSP=new Map(),LSS=3;
//@ lspN 1pw01pf
let lspN=-1;
//@ LAR 1xwpcht
const LAR=50,LGRR=52;
//@ lampParts v2basv
function lampParts(l,c,f=1){const st=!l.u&&l.fy===undefined&&(curSec===0||curSec>2)&&l.y>GY*T-110&&l.y<GY*T;rayGlow(l.x,l.y,l.u?30:LAR,c,.62*f);if(st)gPool(l.x,-DZM+4,LGRR,c,.62*f);else if(!l.u)glowE(l.x-camX,(l.fy||GY*T)-camY,36,7,c,.5*f)}
//@ lampSprite 1s4f7gd
function lampSprite(l,i,c){if(lspN!==OBS.length){LSP.clear();lspN=OBS.length}let q=LSP.get(i);if(q){LSP.delete(i);LSP.set(i,q);return q}const x0=Math.floor(l.x)-56,y0=Math.floor(l.y)-52,w=112,h=Math.max(104,(l.fy||GY*T)+30-y0>220?104:(l.fy||GY*T)+30-y0),cv=mkCv(w*LSS,h*LSS),k=cv.getContext('2d'),G=g,cx=camX,cy=camY,P0=PPL.splice(0),G0=GRC.splice(0);for(const o of G0)if(o.obs)GRC.push(o);
k.setTransform(LSS,0,0,LSS,0,0);k.globalCompositeOperation='lighter';g=k;camX=x0;camY=y0;try{lampParts(l,c)}finally{g=G;camX=cx;camY=cy;PPL.push(...P0);GRC.length=0;GRC.push(...G0)}q={cv,x0,y0,w,h};LSP.set(i,q);if(LSP.size>36)LSP.delete(LSP.keys().next().value);return q}
//@ lampLights 4al1m8
function lampLights(){for(let i=0;i<LAMPS.length;i++){const l=LAMPS[i];if(!vis2(l.x,l.y,60)||(l.u&&covA>.5)||(l.pal&&!inPal))continue;const f=(.93+.07*Math.sin(t*11+i*3.1))*(l.u?1:LF),c=l.c||(l.u===2?'#2affc0':l.u?'#ff5ac0':'#a07aff');
const near=PPL.some(q=>Math.abs(q.x-l.x)<56&&q.y1>l.y-50&&q.y0<l.y+80);if(near)lampParts(l,c,f);else{const q=lampSprite(l,i,c);g.globalAlpha=Math.min(1,f);g.drawImage(q.cv,q.x0-camX,q.y0-camY,q.w,q.h)}g.globalAlpha=1;glow(l.x-camX,l.y-camY,l.c?5:7,'#f4f6ff',l.c?.7:.8)}}
//@ carSrc 4entq4
function carSrc(c){const st=c.st||MYST(),d={c,x:c.x,l:c.ly,k:1,yaw:0,b:0,nc:st.nc,dead:c.dead>0||c.dead===true,brk:c.brk||0,haz:(c.stop>0&&!(c.pk&&c.stop<=0)||c.dead)&&(t*2.6|0)%2,off:0,far:0};if(c.stop>0&&Math.abs(c.vx)<3)d.brk=0;
if(c.me&&pl.trn){const r=pl.trn;if(r.gar&&CAR.ly<-3)return null;d.yaw=r.yaw;d.k=r.k;d.b=CAR.b;d.far=r.s!==undefined&&r.s>-900&&r.s<-30}
else if(c.xq){d.yaw=c.dir>0?270:90;d.k=c.k;d.b=c.b;d.far=c.s<-22;d.dead=!!c.dead}
else if(c.yw!=null){d.yaw=c.yw;d.b=c.b}
else if(c.perp>.08){const a=clamp(c.perp,0,1)*90;d.yaw=c.dir>0?(c.turn>0?-a:180+a):c.turn>0?a:180-a;d.b=c.b}
else{d.yaw=c.turn<0?180:0;d.b=roadTop(c.x)+c.ly;d.sy=c.sy||0}
if(c.pk&&!(c.stop>0))d.off=1;if(c.me&&!pl.car)d.off=2;if(c.me&&pl.car&&carDry())d.off=2;d.rev=c.me&&pl.car&&c.rv;return d}
//@ PAT 1f4pqqv
const PAT=new Map(),patch=(o,x,l,i,col)=>{const L=PAT.get(o)||[];L.push([x,l,i,col]);PAT.set(o,L)};
//@ beam o7n4ah
function beam(s,ox,ol,yaw,R,half,col,a){const a0=-yaw*Math.PI/180,F=gFan(ox,ol,a0-half,a0+half,R,14,s.c);for(const [w,q] of [[1,.34],[.62,.36],[.3,.3]]){const G=w===1?F:F.filter(r=>Math.abs(r.a-a0)<=half*w+1e-6);gFill(ox,ol,R,G,col,a*q,'b')}
const H=new Map();for(let i=0;i+1<F.length;i++){const r=F[i];if(!r.o||F[i+1].o!==r.o)continue;const w=F[i+1].a-r.a,h=H.get(r.o)||{w:0,d:1e9};h.w+=w;if(r.d<h.d){h.d=r.d;h.r=r}H.set(r.o,h)}
for(const [o,h] of H)if(h.w>.02)patch(o.o,ox+h.r.c*h.d,ol+h.r.s*h.d,a*Math.min(1,h.w/half*1.4)*(1-h.d/R)**1.6,col);return F}
//@ carGround 168sr8d
function carGround(s){const X=s.x-camX,Y=s.b-camY,k=s.k,a=s.yaw*Math.PI/180,co=Math.cos(a),si=Math.sin(a),nk=DAYK<.6||STM.k>.4,dk=1-DAYK*.5;glowE(X,Y-1,(36*Math.abs(co)+20*Math.abs(si))*k,(6+4*Math.abs(si))*k,s.nc,s.dead?.15:s.c.me?.75:.5);if(s.dead||s.off)return;
if(!s.far&&k>.8){if(nk)for(const e of [-8,8])beam(s,s.x+(co*26+si*e)*k,s.l+(-si*26+co*e)*XIN*k,s.yaw,Math.abs(co)>.5?190:120,.2,'#a8dcff',.8*dk);
if(s.brk>.05)beam(s,s.x-co*27*k,s.l+si*27*XIN*k,s.yaw+180,56,.75,'#ff2a20',.85*s.brk);if(s.rev)beam(s,s.x-co*27*k,s.l+si*27*XIN*k,s.yaw+180,60,.5,'#e8f0ff',.6)}
else if(nk&&si<-.3){const q=gRay(s.x,s.l+12*k,0,XIN,60,GRC.filter(q=>q.o!==s.c));glowE(X,Y+Math.min(14,q.d*XIN+4)*k,24*k,Math.min(10,q.d*XIN*.7+3)*k,'#9ae4ff',.3)}
if(s.c.pol&&siren(s.c)){const u=(t*7|0)%2;for(const q of [-1,1])beam(s,s.x,s.l,q>0?0:180,130,1.1,(q>0)===!!u?'#ff2838':'#2868ff',.5)}}
//@ carBulbs 1azdumm
function carBulbs(s){const X=s.x-camX,Y=s.b-camY,k=s.k,a=s.yaw*Math.PI/180,co=Math.cos(a),si=Math.sin(a),nk=DAYK<.6||STM.k>.4,sd=Math.abs(si)<.3,sy=s.sy||0;
for(const p of PAT.get(s.c)||[]){const y=roadTop(p[0])+s.l-camY;glowE(p[0]-camX,y-9,8,11,p[3],Math.min(.8,p[2]*1.1));glowE(p[0]-camX,y-3,14,4,p[3],p[2]*.6)}
for(const e of sd?[8]:[-9,9]){const fx=X+(co*27+si*e)*k,fy=Y+(-si*27+co*e*(sd?.3:1))*XIN*k-(sd?8:6.5)*k+sy,tx=X+(-co*28+si*e)*k,ty=Y+(si*27+co*e*(sd?.3:1))*XIN*k-9*k+sy;
if(si<.5&&!s.dead&&!s.off&&nk){glow(fx,fy,15*k,'#8fd4ff',.4);glow(fx,fy,6*k,'#e8f8ff',.95);if(sd)glowE(fx+co*20,fy+2,24,5,'#a8dcff',.16)}
if(si>-.5&&!s.dead&&s.off!==1){glow(tx,ty,7*k,'#ff2f5a',.5);if(s.brk>.03&&!s.off){glow(tx,ty,18*k,'#ff2018',.55*s.brk);glow(tx,ty,6*k,'#ff8a70',.95*s.brk)}if(s.rev)glow(tx,ty,11,'#f4f8ff',.85)}
if(s.haz){glow(tx,ty,11*k,'#ff9a2a',.8);glow(fx,fy,11*k,'#ff9a2a',.8)}}
if(s.c.pol&&!s.dead){const y=Y-(Math.abs(si)>.6?24:31)*k;if(siren(s.c)){const u=(t*7|0)%2,r=u?'#ff2838':'#2868ff',b=u?'#2868ff':'#ff2838';glow(X-6,y,30,r,.45);glow(X+6,y,30,b,.45);glow(X-4,y,6,r,.95);glow(X+4,y,6,b,.95)}else if(!s.far){glow(X-4,y,5,'#ff5060',.4);glow(X+4,y,5,'#5080ff',.4)}}}
//@ signalPools 60xcrf
function signalPools(){const q=xHere();if(!q)return;const X=q.cx-camX,Y=GY*T-camY;if(X<-420||X>VWz+420)return;const l=xMain(q),c=XCOL[l],b=XCOL[xSide(q)],pu=l==='y'?.8+.2*Math.sin(t*14):1;for(const s of [-1,1]){const x=X+s*XSL,y=Y+SWK+(s<0?37:15);glowE(x+s*40,y,84,13,c,.3*pu);glowE(x+s*4,y,26,13,c,.42*pu)}glowE(X-15,Y-6,24,7,b,.5);glowE(X+18,Y+66+SWK,34,15,b,.45)}
//@ signalHeads 18tgfst
function signalHeads(){const q=xHere();if(!q)return;const X=q.cx-camX,Y=GY*T-camY;if(X<-120||X>VWz+120)return;const l=xMain(q),c=XCOL[l],sb=xSide(q),b=XCOL[sb],pu=l==='y'?.8+.2*Math.sin(t*14):1;for(const s of [-1,1]){const hx=X+s*50+(s<0?-13:14),hy=Y-69+(l==='r'?0:l==='y'?7:14),h2=Y-47+(sb==='r'?0:sb==='y'?4:8);glow(hx,hy,20,c,.8*pu);glow(hx,hy,6,'#ffffff',.6);glowE(hx,Y+2,26,6,c,.4);glow(X+s*50+(s<0?5:-5),h2,10,b,.75)}}
//@ onRd 1evzi73
const onRd=()=>!inside&&covA>=.5&&hasRoad(curSec);
//@ roadCut 1mewaf2
function roadCut(){for(const q of RDI)cutOut(q.q,q.x,q.y,q.w,q.h,.74)}
//@ roadLight 17lybvs
function roadLight(VW,VH){if(!onRd())return;if(LI2.width!==LIT.width||LI2.height!==LIT.height){LI2.width=LIT.width;LI2.height=LIT.height}const G=g;g=litOpen(li2,VW,VH);PAT.clear();signalPools();cdsLights();lotLights();
const S=new Map();for(const q of RDI){const c=q.c;if(c.fk===drawTruck){S.set(c,{c:TRK,x:TRK.x,l:TRK.ly,k:1,yaw:TRK.d>0?0:180,b:roadTop(TRK.x)+TRK.ly,nc:TWST.nc,dead:0,brk:TRK.ph==='hook'?1:0,haz:0,off:0});continue}if(c.fk||c.isl||c.lot||c.ej||c.wk||q.o===pl||!(c.me||c.st))continue;const s=carSrc(c);if(s)S.set(c,s)}
// lights of cars just outside the picture reach into it
for(const c of allCars())if(!c.xq&&!RDI.some(q=>q.c===c)&&c.x>camX-230&&c.x<camX+VWz+230&&!(c.me&&pl.trn)){const s=carSrc(c);if(s&&c.yw==null)carGround(s)}
for(const s of S.values())carGround(s);
for(const [o,L] of PAT)if(o.x0!==undefined&&o.k)for(const p of L)glowE(p[0]-camX,GY*T+o.dz-o.h*.45-camY,7,o.h*.6,p[3],p[2]*.7);
for(const q of RDI){cutOut(q.q,q.x,q.y,q.w,q.h,1);const s=S.get(q.c);if(s)carBulbs(s);else if(q.o&&PAT.has(q.o)&&!q.c.isl){const D=dzOf(q.o);for(const p of PAT.get(q.o))glowE(p[0]-camX,q.o.y+D-15-camY,5.5,18,p[3],Math.min(.8,p[2]))}}
for(const q of PPL)if(q.g&&PAT.has(q.o)&&!RDI.some(r=>r.o===q.o))for(const p of PAT.get(q.o))glowE(p[0]-camX,q.b-15-camY,5.5,18,p[3],Math.min(.7,p[2]));
g=G;g.save();g.setTransform(1,0,0,1,0,0);g.globalAlpha=1;g.drawImage(LI2,0,0);g.restore()}
//@ polWash ee6eh
function polWash(){if(inside||!onRd())return;for(const c of TRAF){if(!c.pol||!carSeen(c)||c.dead||!siren(c))continue;const x=c.x-camX,u=(t*7|0)%2;glowE(x+(u?50:-50),GY*T-20-camY,80,54,'#2868ff',.2);glowE(x+(u?-50:50),GY*T-20-camY,80,54,'#ff2838',.2)}}
//@ flashLights efyyqf
function flashLights(){let n=0;for(const L of LGT){const k=L.l/L.m,y=L.y+(L.dz||0),R=L.r*(1.2-k*.2);if(R>=24&&n<4){n++;rayGlow(L.x,y,Math.min(R,170),L.c,.7*k)}else glow(L.x-camX,y-camY,R,L.c,.7*k);glow(L.x-camX,y-camY,L.w||24,L.w?'#ffd8b0':'#ffffff',k)}}
//@ frontCut 166uakn
function frontCut(){const s=g.imageSmoothingEnabled;g.imageSmoothingEnabled=false;g.globalCompositeOperation='destination-out';drawDnAlleys();drawAirFront();g.globalCompositeOperation='lighter';g.globalAlpha=1;g.imageSmoothingEnabled=s}
//@ TOD xgehqk
let TOD=19.6,DAY=1,DAYK=1,DUSK=0,LF=.3,aptUI=null,WFXO=-1;
//@ STM l661q6
const STM={on:0,k:0,cd:200,dur:0,fl:0,bolt:null};
//@ lerpC 1ck9omj
const lerpC=(a,b,k)=>{k=clamp(k,0,1);const A=parseInt(a.slice(1),16),B=parseInt(b.slice(1),16),f=s=>Math.round(((A>>s)&255)+((((B>>s)&255)-((A>>s)&255))*k));return '#'+((1<<24)|(f(16)<<16)|(f(8)<<8)|f(0)).toString(16).slice(1)};
//@ dayKOf 1myvn6p
const dayKOf=h=>h<5||h>=21?0:h<7?(h-5)/2:h<18?1:1-(h-18)/3;
//@ duskOf 1mfdtyo
const duskOf=h=>Math.max(0,1-Math.abs(h-6)/1.5,1-Math.abs(h-19.5)/1.6);
//@ DAYS zt6exc
const DAYS=['#3c56a4','#4a62ae','#5a6eb6','#6e7cbe','#848ac6','#9c9acc','#b4a8d0','#ccb6d2','#e0c4d4'],NIGHTS=['#07061a','#0a0820','#0e0b28','#130e32','#1a123e','#24184a','#321f58','#442664','#58306e'];
//@ SKCK 1y35ijt
let SKCK='',SKCV=null,AMBK='',AMBV='#8084b8';
//@ skyCols 3g0bki
function skyCols(sky,hiS){const key=Math.round(TOD*30)+'|'+Math.round(STM.k*30);if(key===SKCK)return SKCV;SKCK=key;
const s=sky.map((c,i)=>lerpC(lerpC(lerpC(NIGHTS[i],DAYS[i],DAYK),c,DUSK*.9),lerpC('#4a5060','#6a7080',i/8),STM.k*.75)),h=hiS.map(c=>lerpC(lerpC(c,'#34489a',DAYK*.85),'#3a4050',STM.k*.6));
SKCV={s,h,c:lerpC(lerpC('#f2ece0','#4a4e66',(1-DAYK)*.7),'#5a5e6e',STM.k)};return SKCV}
//@ ambNow b90s6n
function ambNow(){const key=Math.round(TOD*30)+'|'+Math.round(STM.k*30);if(key===AMBK)return AMBV;AMBK=key;
let a=lerpC('#7470ae','#dcdaec',DAYK);a=lerpC(a,'#8a78b8',DUSK*.85);a=lerpC(a,'#5c6078',STM.k*.5);AMBV=a;return a}
//@ tickSky 3qr4x2
function tickSky(dt){TOD+=dt/40;if(TOD>=24){TOD-=24;DAY++}DAYK=dayKOf(TOD);DUSK=duskOf(TOD);LF=1-DAYK*.5;
if(STM.on){STM.dur-=dt;if(STM.dur<=0)STM.on=0}else{STM.cd-=dt;if(STM.cd<=0){STM.on=1;STM.dur=110+Math.random()*150;STM.cd=320+Math.random()*420;if(!inside){msg='A storm is rolling in over the lake';msgT=2.4}}}
STM.k+=((STM.on?1:0)-STM.k)*Math.min(1,dt*.3);STM.fl=Math.max(0,STM.fl-dt*2.2);
if(STM.k>.6&&Math.random()<dt*.14){STM.fl=1;STM.bolt={x:camX+30+Math.random()*(VWz-60),sd:Math.random()*1e4|0}}
{const A=parseInt(ambNow().slice(1),16),lum=(.3*((A>>16)&255)+.59*((A>>8)&255)+.11*(A&255))/255,op=Math.round(clamp((lum-.2)/.5,.3,1)*20)/20;if(op!==WFXO){WFXO=op;WFX.style.filter=op>=1?'':'brightness('+op+')';WFX.style.opacity=.55+.45*op}}}
//@ drawCelestial rrvoe3
function drawCelestial(VW,VH,groundS){const hb=Math.round(150+(groundS-150)*.3)-16,arc=Math.max(30,hb-24);
const na=(1-DAYK)*(1-STM.k);if(na>.04)for(let i=0;i<80;i++){const x=((hsh(i,3,77)%1400-camX*.01)%VW+VW)%VW|0,y=(hsh(i,4,77)%Math.max(8,hb-6))-(camY<0?camY*.05:0)|0;if(y<0||y>=VH)continue;g.globalAlpha=na*(Math.sin(t*1.7+i*2.3)>-.4?1:.45);R(g,x,y,1,1,i%5?'#e8ecff':'#ffe8c0')}g.globalAlpha=1;
const body=(u,r,col,moon)=>{if(u<0||u>1)return;const x=Math.round(VW*(.1+.8*u)),y=Math.round(hb-10-Math.sin(Math.PI*u)*arc);if(y>VH+r)return;g.globalAlpha=(1-STM.k*.85)*.35;disc(g,x,y,r+3,moon?'#c8d0e8':'#fff0c0');g.globalAlpha=1-STM.k*.85;disc(g,x,y,r,col);if(moon){R(g,x-2,y-1,2,2,'#b8b4a4');R(g,x+2,y+2,1,1,'#b8b4a4');R(g,x+1,y-3,1,1,'#c8c4b4')}g.globalAlpha=1};
body((TOD-5.5)/13.5,7,lerpC('#fff4c8','#ff9a50',DUSK),0);body(((TOD-18.5+24)%24)/12,5,'#ece8d8',1);
if(STM.k>.05){g.globalAlpha=STM.k*.9;for(let i=0;i<16;i++){const x=Math.round(((i*72-camX*.12+t*7)%1150+1150)%1150-110),y=Math.round(4+hsh(i,9,3)%46-(camY<0?camY*.15:0));R(g,x,y,96,10,'#4a4e5c');R(g,x+10,y-5,70,6,'#555a68');R(g,x+4,y+10,86,3,'#3e4250')}g.globalAlpha=1}}
//@ drawRain 97m2et
function drawRain(VW,VH){const n=Math.round(190*STM.k),gl=Math.min(VH,GY*T-camY+2);if(gl<=0)return;g.globalAlpha=.55;for(let i=0;i<n;i++){const sp=360+hsh(i,1,5)%180,W2=VW+40,x=(((hsh(i,2,5)%W2)-camX-t*sp*.22)%W2+W2)%W2-20|0,y=(((hsh(i,3,5)%(VH+30))-camY*.2+t*sp)%(VH+30)+VH+30)%(VH+30)-20|0;if(y+6>gl)continue;R(g,x,y,1,3,'#a8bcd8');R(g,x-1,y+3,1,3,'#8aa0c0')}g.globalAlpha=1}
//@ skyLights 1ghtk28
function skyLights(VW,VH){if(covA<.5)return;
if(STM.fl>0){g.globalAlpha=STM.fl*.32;R(g,0,0,VW,VH,'#c8d4ff');g.globalAlpha=1;if(STM.fl>.55&&STM.bolt){const rr=mkR(STM.bolt.sd);let x=STM.bolt.x-camX,y=-camY<0?0:0;const yb=Math.min(VH,GY*T-camY);g.globalAlpha=STM.fl;while(y<yb){const nx=x+(rr()*6-3|0);for(let k=0;k<6;k++)R(g,Math.round(x+(nx-x)*k/6),y+k,1,1,'#ffffff');x=nx;y+=6}g.globalAlpha=1;glow(STM.bolt.x-camX,20,60,'#c8d4ff',STM.fl*.6)}}}
//@ aptLights 129a7wm
function aptLights(){glow(CHX-camX,CHY-14-camY,26,'#68e4f7',chestOpen?.6:.2);glow(AX*0+APX*T+28-camX,APTOP*T+20-camY,40,'#c8d8ff',.18*DAYK+.05)}
//@ carLights 1cs06x
function carLights(){if(inside||covA<.5||!hasRoad(curSec))return;crossLights();cdsLights();lotLights();for(const c of allCars())if(carSeen(c)&&c.w&&!c.xq&&!(c.me&&pl.trn)&&!(c.pk&&c.stop<=0)){if(c.yw!=null){if(!(c.me&&!pl.car))yawGlow(c,c.yw,1);continue}if(c.perp>.3){const X=c.x-camX,Y=c.b-camY;for(const q of [-9,9])glow(X+q,Y+(c.dir>0?1:-2),c.dir>0?10:7,c.dir>0?'#d8f6ff':'#ff2f4a',c.dir>0?.7:.5);if(c.dir>0)glowE(X,Y+14,22,9,'#9ae4ff',.35);continue}const tn=c.turn,cx=c.x-camX+tn*27,gy=roadTop(c.x)+c.ly-camY,cy=gy-8+c.sy,nk=DAYK<.6||STM.k>.4;if(nk&&!c.dead){glow(cx,cy,9,'#d8f6ff',.85);glowE(cx+tn*34,cy+4,12+34*Math.abs(tn),7,'#9ae4ff',.42*(1-DAYK*.5))}glowE(c.x-camX,gy-1,34,6,(c.st||MYST()).nc,c.dead?.15:c.st?.45:.75);
const tx=c.x-camX-tn*28,b=c.stop>0&&Math.abs(c.vx)<3||c.dead?0:c.brk;if(!c.dead)glow(tx,cy-1,8,'#ff2f7a',.4);if(b>.03){glow(tx,cy-1,26,'#ff2018',.7*b);glow(tx,cy-1,9,'#ff7a60',.9*b);glowE(tx-tn*16,gy,32,5,'#ff2018',.65*b)}
if(c.me&&pl.car&&c.rv){glow(tx,cy-1,13,'#f4f8ff',.85);glowE(tx-tn*16,gy,24,5,'#dfe8ff',.4)}
if((c.stop>0||c.dead)&&(t*2.6|0)%2){glow(tx,cy-1,15,'#ff9a2a',.8);glow(cx,cy,15,'#ff9a2a',.8)}}}
//@ vanLights 16wrwal
function vanLights(){const x=VANR.x*T-camX,y=VNF-camY;glow(x+81,y-14,22,'#68e4f7',chestOpen&&CB.van&&!CB.gun?.6:.18);glowE(x+65,y-26,30,12,CARM.mulet.st.nc,.12)}
//@ garLights h3mhhn
function garLights(){if(inside||!DRVD.some(d=>d.s===curSec)||covA<.5)return;const X=gdX()-camX,Y=GY*T-camY;if(GDO>.05){glowE(X,Y-4,40,16,'#bfe8ff',.5*GDO);glow(X,Y-GRH+8,26,'#d8f4ff',.45*GDO);if((t*3|0)%2)glow(X+GRW/2+2,Y-GRH-7,16,'#ffb03a',.8)}glowE(X,Y-GRH-3,46,6,'#7a5cff',.45);if(pl.trn&&pl.trn.gar&&!pl.trn.in&&CAR.ly<8){const y=CAR.b-camY;for(const q of [-9,9])glow(X+q+(CAR.x-gdX()),y-7,9,'#d8f6ff',.8);glowE(X+(CAR.x-gdX()),y+12,24,9,'#9ae4ff',.4)}}
//@ alleyLights 10qzu47
function alleyLights(){if(inside)return;for(const e of ALE){if(e.s!==curSec||!vis2(e.x,GY*T,200))continue;const X=e.x-camX;if(e.d==='dn'){if(e.closed||e.xd)continue;const Y=GY*T+nearEdge(e.s)-camY;glow(X,Y-2,40,'#1fa8e8',.42+.06*Math.sin(t*2.3));for(const q of [-44,45]){glow(X+q,Y+25,26,'#ffb860',.55);glowE(X+q*.7,Y+46,22,10,'#ffb860',.35)}for(const q of [-27,26])glow(X+q,Y-(q<0?32:27),7,'#9ae0ff',.6)}else{glowE(X,GY*T-4-camY,34,8,'#ffc890',.3)}}}
//@ cdsLights 1kfvfc9
function cdsLights(){if(curSec!==0||CDS.cx-camX>VWz+140)return;const X=CDS.cx-camX,Y=RT0+CDS.y-camY;glowE(X,Y,44,13,'#38e8ff',.5);glow(X,Y-34,30,'#b07aff',.4);glowE(X-84+22,GY*T-57-camY,44,14,'#5a8cff',.5);glowE(X-20,Y+60,30,34,'#3a74ff',.25)}
//@ lotLights 16mk5o5
function lotLights(){if(curSec!==12)return;for(let i=0;i<LTN;i+=7){const x=bayX(i)-camX;if(x<-60||x>VWz+60)continue;glowE(x,RT0+24-camY,60,16,'#9ab8ff',.22)}}
//@ hwLights 1x0ynko
function hwLights(){if(curSec!==HWS2||inside)return;const G=GY*T-camY;for(const [a,b,n] of HWZ){if(n!=='tunnel')continue;const x0=Math.max(camX-60,HX1-b),x1=Math.min(camX+VWz+60,HX1-a);for(let x=Math.ceil(x0/92)*92;x<x1;x+=92){const X=x-camX;glowE(X,G-78,60,26,'#ffb050',.7);glowE(X,G+34,64,34,'#ff9a3a',.42);glow(X,G-82,12,'#fff0d0',.8)}}
for(let x=Math.ceil(camX/240)*240;x<camX+VWz;x+=240){glow(x+11-camX,G+33,5,'#ffb03a',.5)}
for(const s of hwSigns())if(s.k!=='bar'&&vis2(s.x,GY*T-60,100))glowE(s.x-camX,s.k==='gore'?G-14:s.k==='lim'?G-46:G-72,s.k==='lim'?16:s.k==='gore'?26:60,s.k==='gore'?12:22,s.k==='lim'?'#ffd0d0':'#4affb0',.22);
for(const e of HEX)if(vis2(e.cx,GY*T,120)){glow(e.cx-camX,G+54,40,'#ff3fb4',.3)}
for(let d=2000;d<HWL;d+=4000)if(vis2(HX1-d,GY*T,60))glow(HX1-d-camX,G-37,16,'#ffb050',.7);
if(ALP&&DAYK<.7)for(let i=0;i<5;i++){const x=(((i*430-camX*.012)%2150)+2150)%2150;if((t+i*.4)%2<.25&&x<VWz)glow(x,G*.3-60+i*9,5,'#ff3050',.9)}}
//@ forAmb xeonva
function forAmb(a){if(curSec!==24||inside)return a;const k=Math.round(FDL(camX+VWz/2)*60)/60,key=a+k;if(key===AMBFK)return AMBF;AMBFK=key;const n=parseInt(a.slice(1),16),f=[lerp1(1,DAYK>.4?.37:.55,k),lerp1(1,DAYK>.4?.49:.65,k),lerp1(1,DAYK>.4?.5:.68,k)];return AMBF='#'+[n>>16&255,n>>8&255,n&255].map((v,i)=>Math.round(v*f[i]).toString(16).padStart(2,'0')).join('')}
//@ wildLights 1gginfa
function wildLights(){if(curSec<23||inside)return;if(curSec===24){const col=['#ffe2a0','#ffaa82','#96b4ff'][shCol()],A=shA();
// light on the ground where a shaft lands, and the shaft itself once more, falling over whoever stands in it
const o=g.globalCompositeOperation;for(const q of WSH){const x=q.x-camX;if(x<-300||x>VWz+320)continue;const y=GY*T-GH(q.x)+24-camY,k=A*q.a*(.75+.25*Math.sin(t*.4+q.p));glowE(x,y,q.w*.95,15,col,.42*k);const L=Math.min(y+20,420),c=WLA.S[shCol()];g.globalAlpha=.2*k;g.save();g.transform(1,0,-.42,1,x-q.w/2+L*.42,y-L);g.drawImage(c,0,0,q.w,L);g.restore();
for(let i=0;i<4;i++){const u=((t*.03+hsh(i,q.x|0,898)%100/100)%1),X=x+Math.sin(t*.5+i*2)*q.w*.4+(1-u)*60,Y=y-(1-u)*130;g.globalAlpha=.7*k*Math.sin(u*Math.PI);R(g,Math.round(X),Math.round(Y),1,1,'#fff4d0')}}g.globalAlpha=1;g.globalCompositeOperation=o;
const DK0=Math.min(DAYK,1-.95*FDL(camX+VWz/2));
// mushrooms light the dark parts; and something out there looks back at you
{const dk=clamp(1-DK0*.9,.12,1);for(const q of MUSH)if(q.x>camX-40&&q.x<camX+VWz+40){const y=GY*T-GH(q.x)+q.dz-6-camY;glow(q.x-camX,y,17+q.n*3,q.c,.42*dk*(.85+.15*Math.sin(t*1.3+q.i)));glowE(q.x-camX,y+6,26,5,q.c,.22*dk)}
const e=EVT;if(e&&!e.dead&&vis2(e.x,e.y,40)&&(e.st==='omen'||e.st==='stalk')&&(t*.7+e.x)%3.1>.14){const h=headOf(e),X=Math.round(h.x-camX),Y=Math.round(h.y-camY),c=GMK[e.k].eye;for(const o of [0,4]){glow(X+o-2,Y,5,c,.75);R(g,X+o-2,Y,2,1,c);R(g,X+o-2,Y,1,1,'#ffffff')}}
if(e&&e.k==='hollow'&&!e.dead&&vis2(e.x,e.y,60)){const h=headOf(e);glow(h.x-camX,h.y-18-camY,20,'#58f0ff',.3)}}
if(DK0<.6)for(let i=Math.floor(camX/70);i<(camX+VWz)/70;i++){const x=i*70+hsh(i,1,899)%60+Math.sin(t*.6+i)*14,y=GY*T-GH(x)-14-hsh(i,2,899)%50+Math.sin(t*.9+i*2)*7,f=Math.max(0,Math.sin(t*2+i*3));if(f>.2){glow(x-camX,y-camY,6,'#d8ff70',.7*f*(1-DK0));R(g,Math.round(x-camX),Math.round(y-camY),1,1,'#f4ffc0')}}
for(const q of WCH.keys());}
else{const G0=GY*T-GH(CMX+600)+3;if(camX<CMX+CMW)for(const l of CMPL){const x=CMX+l.x-camX,y=G0+l.y-camY;if(x<-80||x>VWz+80)continue;if(l.e)glowE(x,y,l.r,14,l.c,l.a*LF);else glow(x,y,l.r,l.c,l.a*LF);if(l.p)gPool(CMX+l.x,-DZM+6,54,l.c,.5*LF)}
for(let x=Math.ceil(camX/192)*192;x<camX+VWz;x+=192)if(x>CMX+CMW)glow(x-camX,GY*T-GH(x)+65-camY,4,'#ff7a3a',.5*LF)}
for(const c of HUS)if(c.hostile&&!c.dead&&c.aim>.15&&c.sec===curSec&&c.mzp){const k=c.aim/1.05;glow(c.mzp.x-camX,c.mzp.y+c.dz-camY,3+7*k,'#ff5020',.4+.6*k)}}
//@ crossLights 1wtpzgh
function crossLights(){const q=xHere();if(!q||inside||covA<.5)return;const X=q.cx-camX,Y=GY*T-camY;if(X<-420||X>VWz+420)return;const l=xMain(q),c=XCOL[l],b=XCOL[xSide(q)],pu=l==='y'?.8+.2*Math.sin(t*14):1;
for(const s of [-1,1]){const x=X+s*XSL,y=Y+SWK+(s<0?37:15);glowE(x+s*62,y,120,15,c,.55*pu);glowE(x+s*22,y,46,15,c,.9*pu);glowE(x,y,16,16,c,.9*pu);const hx=X+s*50+(s<0?-13:14),hy=Y-73+4+(l==='r'?0:l==='y'?7:14);glow(hx,hy,24,c,.95*pu);glow(hx,hy,7,'#ffffff',.6);glowE(hx,Y+2,30,7,c,.6);const sb=xSide(q),h2=Y-50+3+(sb==='r'?0:sb==='y'?4:8);glow(X+s*50+(s<0?5:-5),h2,11,b,.8)}
glowE(X-15,Y-6,24,7,b,.85);glowE(X+18,Y+66+SWK,34,15,b,.8);
for(const o of q.cars){if(o.dead)continue;const x=o.x-camX,y=o.b-camY,k=o.k;if(x<-60||x>VWz+60||y>VHz+50)continue;xCarGlow(x,y,k,o.dir>0,o.brk,o.st.nc);if(o.stop>0&&(t*2.6|0)%2)for(const e of [-9,9])glow(x+e*k,y-5*k,12*k,'#ff9a2a',.8)}
if(pl.trn){const r=pl.trn,a=r.yaw*Math.PI/180,k=r.k,x=CAR.x-camX,y=CAR.b-camY,co=Math.cos(a),si=Math.sin(a);glowE(x,y,34*k,9*k,'#a03aff',.7);for(const e of [-9,9]){const fx=x+(co*27+si*e)*k,fy=y+(-si*27+co*e)*XIN*k-6*k;if(si<.5){glow(fx,fy,9*k,'#d8f6ff',.8);glowE(fx+co*26*k,fy+6*k+(-si)*9*k,(12+16*Math.abs(co))*k,8*k,'#9ae4ff',.4)}const tx=x+(-co*27+si*e)*k,ty=y+(si*27+co*e)*XIN*k-9*k;if(si>-.5)glow(tx,ty,(7+9*CAR.brk)*k,'#ff2f4a',.6)}}}
//@ xCarGlow 13sse7h
function xCarGlow(x,y,k,front,brk,nc){glowE(x,y,22*k,8*k,nc,.4);for(const e of [-8.5,8.5])if(front){glow(x+e*k,y+1*k,10*k,'#d8f6ff',.8)}else glow(x+e*k,y-2*k,(6+9*brk)*k,'#ff2f4a',.5+.35*brk);if(front)glowE(x,y+14*k,24*k,10*k,'#9ae4ff',.38)}
//@ polLights fuvj2b
function polLights(){if(inside||curSec!==0)return;const q=1/(1+.55*Math.max(0,TRAF.filter(c=>siren(c)&&carSeen(c)).length-1));for(const c of TRAF){if(!c.pol||!c.w||!carSeen(c)||c.dead)continue;const x=c.x-camX,y=c.b-(c.perp>.62?24:31)-camY;if(siren(c)){const a=(t*7|0)%2,r=a?'#ff2838':'#2868ff',b=a?'#2868ff':'#ff2838';glow(x-6,y,40,r,.5*q);glow(x+6,y,40,b,.5*q);glow(x-4,y,7,r,.9);glow(x+4,y,7,b,.9);glowE(x+(a?-50:50),roadTop(c.x)+c.ly-camY,80,12,r,.36*q);glowE(x+(a?50:-50),GY*T-20-camY,70,50,b,.15*q)}else{glow(x-4,y,5,'#ff5060',.4);glow(x+4,y,5,'#5080ff',.4)}}}
//@ zoneLights g6ql0y
function zoneLights(){if(inside||PH<=0||HZ.s!==curSec||inPal)return;const r=zoneR(),k=.3+.12*Math.sin(t*3),y=GY*T-camY;for(let x=HZ.x-r+30;x<HZ.x+r;x+=60){const sx=x-camX;if(sx>-60&&sx<VWz+60)glowE(sx,y-1,44,8,'#ff2a20',k*.8)}
for(const s of [-1,1]){const sx=HZ.x+s*r-camX;if(sx<-20||sx>VWz+20)continue;for(let i=0;i<9;i++)glow(sx,y-i*13,8,'#ff3a28',(k+.15)*(1-i/9))}}
//@ jetpackLights 3ybiqu
function jetpackLights(){pl.jpw=(pl.jpw||0)+(((pl.glide&&(pl.fuel??FUEL)>0)?1:0)-(pl.jpw||0))*.25;if(pl.jpw<.03)return;const f=pl.face,a=(pl.jd??-Math.PI/2)+Math.PI;for(const o of [[-10,-11],[-5,-11]])drawJet(pl.x+f*o[0]-camX,pl.y+dzOf(pl)+o[1]-camY,a+Math.sin(t*9+o[0])*.03,26,2.6,pl.jpw);jetGround(pl.x-f*8,pl.y-10,pl.jpw,1)}
//@ drawHolos ebw8ca
function drawHolos(){for(const h of HOLO){if(!vis2(h.x,h.y,60))continue;const gr=HGR[h.k],w=gr[0].length,H=gr.length,S=2.4,sq=Math.cos(t*1.1+h.x),fk=Math.sin(t*31+h.x)>.93?.35:1,x=h.x-camX,y=h.y-camY+Math.sin(t*1.6+h.x)*2;
for(let i=0;i<H;i++)for(let k=0;k<w;k++){if(gr[i][k]!=='#')continue;const px=(k-w/2+.5)*S*sq,py=(i-H/2)*S;g.globalAlpha=fk*(.62+.2*Math.sin(t*6-i));R(g,Math.round(x+px-1),Math.round(y+py),Math.max(1,Math.round(S*Math.abs(sq))),2,h.c)}
g.globalAlpha=1;glow(x,y,34,h.c,.42*fk);for(let i=0;i<9;i++){g.globalAlpha=.16*(1-i/9)*fk;const hw=2+i*1.3;R(g,Math.round(x-hw),Math.round(y+H*S/2+13-i*1.4),Math.round(hw*2),1,h.c)}g.globalAlpha=1}}
//@ neonLights 2vyxpt
function neonLights(){const nk=.62+.38*(1-DAYK);for(let i=0;i<NL.length;i++){const n=NL[i];if(n.x+n.rx<camX||n.x-n.rx>camX+VWz||n.y+n.ry<camY-20||n.y-n.ry>camY+VHz+20||(n.pal&&inPal)||(n.ug&&covA>.5))continue;let a=n.a*nk*(.93+.07*Math.sin(t*7+i*1.7));if(n.fl&&Math.sin(t*23+n.x)>.6&&Math.sin(t*3.1+n.x*.7)>0)a*=.15;glowE(n.x-camX,n.y-camY,n.rx,n.ry,n.c,a);
if(n.rf&&covA>.5&&(curSec===0&&n.x<300*T||curSec>2)){const ry=GY*T+11-camY;glowE(n.x-camX,ry,Math.min(26,n.rx),9,n.c,a*.8);glowE(n.x-camX,ry+2,5,12,n.c,a*.9)}}
g.imageSmoothingEnabled=false;for(const q of SGN){if(q.x+q.w<camX||q.x>camX+VWz||q.y<camY-12||q.y>camY+VHz)continue;if(q.fl&&Math.sin(t*23+q.sx+4)>.6&&Math.sin(t*3.1+(q.sx+4)*.7)>0)continue;g.globalAlpha=.85;ptxt(g,q.s,q.x-camX,q.y-camY,q.c,q.sc);g.globalAlpha=1}g.imageSmoothingEnabled=true;
for(const q of BLK)if(vis2(q.x,q.y,20)&&((t*.9+q.x*.013)%1)<.5){R(g,Math.round(q.x-camX),Math.round(q.y-camY),1,1,'#ff5060');glow(q.x-camX,q.y-camY,9,'#ff3050',.9)}
if(!inside)for(const o of OBS){const L=OBL[o.k];if(!L||o.x1<camX-20||o.x0>camX+VWz+20)continue;glow(o.x0+L[0]-camX,GY*T+(o.dz||0)+L[1]-camY,L[2],L[3],.5*nk)}}
//@ pickLights xn0h5a
function pickLights(){for(const q of PICK){if(!pickOn(q)||!vis2(q.x,q.y,60)||(q.ug&&covA>.5))continue;const x=q.x-camX,y=q.y-camY,c=ARMCOL[q.a];glow(x,y-14,30,c,.55+.15*Math.sin(t*3));glowE(x,y-2,20,6,c,.8);for(let i=0;i<5;i++){const u=(t*.6+i/5)%1;g.globalAlpha=(1-u)*.8;R(g,Math.round(x+Math.sin(i*2.4)*8),Math.round(y-4-u*30),1,2,c)}g.globalAlpha=1}}
