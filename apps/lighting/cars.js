// Headlights, brake lights, police lights and traffic lights. Keep the "//@" lines as they are.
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
//@ beam 1le708x
function beam(s,ox,ol,yaw,R,half,col,a){const a0=-yaw*Math.PI/180;if(LX.on){const zl=ol+Math.sin(a0)*1.5;lxAdd(ox,RY(ox)+zl-7+4*Math.abs(Math.sin(a0)),DZM+zl,R*1.7,col,a*(1.4+2.2*Math.abs(Math.sin(a0))),{dir:[Math.cos(a0),-.03,Math.sin(a0)],half:half*(1.15+.6*Math.abs(Math.sin(a0))),fog:.45});return}const F=gFan(ox,ol,a0-half,a0+half,R,14,s.c);for(const [w,q] of [[1,.34],[.62,.36],[.3,.3]]){const G=w===1?F:F.filter(r=>Math.abs(r.a-a0)<=half*w+1e-6);gFill(ox,ol,R,G,col,a*q,'b')}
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
//@ roadLight 1s5n3sp
function roadLight(VW,VH){if(!onRd())return;if(LI2.width!==LIT.width||LI2.height!==LIT.height){LI2.width=LIT.width;LI2.height=LIT.height}const G=g;g=litOpen(li2,VW,VH);PAT.clear();signalPools();cdsLights();lotLights();if(LX.on)cutOut(OLS,0,0,VWz,VHz,1);
const S=new Map();for(const q of RDI){const c=q.c;if(c.fk===drawTruck){S.set(c,{c:TRK,x:TRK.x,l:TRK.ly,k:1,yaw:TRK.d>0?0:180,b:roadTop(TRK.x)+TRK.ly,nc:TWST.nc,dead:0,brk:TRK.ph==='hook'?1:0,haz:0,off:0});continue}if(c.fk||c.isl||c.lot||c.ej||c.wk||q.o===pl||!(c.me||c.st))continue;const s=carSrc(c);if(s)S.set(c,s)}
// lights of cars just outside the picture reach into it
for(const c of allCars())if(!c.xq&&!RDI.some(q=>q.c===c)&&c.x>camX-230&&c.x<camX+VWz+230&&!(c.me&&pl.trn)){const s=carSrc(c);if(s&&c.yw==null)carGround(s)}
for(const s of S.values())carGround(s);
for(const [o,L] of PAT)if(o.x0!==undefined&&o.k)for(const p of L)glowE(p[0]-camX,GY*T+o.dz-o.h*.45-camY,7,o.h*.6,p[3],p[2]*.7);
for(const q of RDI){cutOut(q.q,q.x,q.y,q.w,q.h,1);const s=S.get(q.c);if(s)carBulbs(s);else if(q.o&&PAT.has(q.o)&&!q.c.isl){const D=dzOf(q.o);for(const p of PAT.get(q.o))glowE(p[0]-camX,q.o.y+D-15-camY,5.5,18,p[3],Math.min(.8,p[2]))}}
for(const q of PPL)if(q.g&&PAT.has(q.o)&&!RDI.some(r=>r.o===q.o))for(const p of PAT.get(q.o))glowE(p[0]-camX,q.b-15-camY,5.5,18,p[3],Math.min(.7,p[2]));
g=G;g.save();g.setTransform(1,0,0,1,0,0);g.globalAlpha=1;g.drawImage(LI2,0,0);g.restore()}
//@ polWash 10pr8sy
function polWash(){if(LX.on||inside||!onRd())return;for(const c of TRAF){if(!c.pol||!carSeen(c)||c.dead||!siren(c))continue;const x=c.x-camX,u=(t*7|0)%2;glowE(x+(u?50:-50),GY*T-20-camY,80,54,'#2868ff',.2);glowE(x+(u?-50:50),GY*T-20-camY,80,54,'#ff2838',.2)}}
//@ frontCut xkszx0
function frontCut(){if(LX.on){const G=g,b=bufCv(LX.B[3],VWz,VHz);b.k.setTransform(1,0,0,1,0,0);b.k.clearRect(0,0,b.width,b.height);b.k.imageSmoothingEnabled=false;g=b.k;drawDnAlleys();drawAirFront();g=G;LX.front=b}const s=g.imageSmoothingEnabled;g.imageSmoothingEnabled=false;g.globalCompositeOperation='destination-out';drawDnAlleys();drawAirFront();g.globalCompositeOperation='lighter';g.globalAlpha=1;g.imageSmoothingEnabled=s}
