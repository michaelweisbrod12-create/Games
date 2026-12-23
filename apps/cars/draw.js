// How a car looks: shapes, body, wheels, lights, the 3D view while turning. Keep the "//@" lines as they are.
//@ CARC+1 17y9c8p
CARC.width=76;
//@ CARC+2 h18jpf
CARC.height=64;
//@ carc 10bs43a
const carc=CARC.getContext('2d');
//@ carc+1 1k4c1c3
carc.imageSmoothingEnabled=false;
//@ CSHP 1t01huz
const CSHP=[{hd:[-4,5],p:[[-27,-13],[-25,-17],[-14,-19],[-9,-26],[3,-26],[13,-17],[25,-12],[28,-8]],g:[-12,11],h:0},{p:[[-27,-14],[-26,-29],[8,-29],[19,-18],[26,-14],[28,-8]],g:[-2,16],h:7},{p:[[-27,-12],[-26,-17],[-15,-18],[-9,-27],[7,-27],[15,-18],[26,-15],[28,-8]],g:[-12,13],h:0},{p:[[-26,-13],[-24,-20],[-19,-27],[5,-27],[15,-18],[25,-14],[28,-8]],g:[-18,13],h:0},{p:[[-27,-14],[-26,-18],[-17,-19],[-11,-26],[6,-26],[15,-18],[26,-15],[28,-8]],g:[-13,12],h:0,hd:[-2,7]},{p:[[-27,-14],[-26,-18],[-19,-18.4],[-13,-25],[-2,-25],[7,-18],[25,-16.4],[28,-9]],g:[-14,4],h:0,hd:[-8,5]},{p:[[-27,-13],[-25,-17],[-19,-18.6],[-9,-24.4],[1,-24.4],[12,-16.4],[24,-12.5],[28,-7]],g:[-13,10],h:0,b:13.6,hd:[-5,5]},{p:[[-27,-13],[-25,-16.4],[-17,-18],[-8,-23.6],[2,-23.6],[13,-15.4],[25,-11.5],[28,-6.5]],g:[-12,11],h:0,b:13.2,hd:[-4,5]},{p:[[-27,-12],[-26,-15],[-15,-16],[-6,-22.4],[4,-22.4],[15,-14.4],[25,-9.4],[28,-6]],g:[-11,13],h:0,b:12.8,hd:[-1,5]},{p:[[-27,-14],[-27,-33],[-25,-35],[5,-35],[12,-31],[20,-19],[26,-15],[28,-8]],g:[5,15],h:0,hd:[4,6]},{p:[[-27,-14],[-6,-14],[-5.5,-41],[-4,-44],[5,-44],[8,-41],[11.5,-26],[26,-23],[28,-10]],g:[1,9],h:0,b:21,hd:[1,6],hy:28}];
//@ CHI 1jshuc0
const CHI=()=>CSHP[MYST().shape].hy?10:0;
//@ carBody 1vjhu1n
function carBody(car){const c=carc,S=car.st,sh=CSHP[(S||MYST()).shape],cx=C3X,by=C3Y+3,on=car.brk>.3&&!(car.stop>0&&Math.abs(car.vx)<3),hz=(car.stop>0||car.dead)&&(t*2.6|0)%2,pol=S&&S.pol;c.clearRect(0,0,C3W,C3H);c.drawImage(car3d(S,0,on,car.glass,1),0,0);
// whoever drives, seen through the side window
const L=S?(car.dead||car.pk?null:pol?car.crew>0?LKCOP:null:car.L||(car.L=mkLook(car.sd))):pl.car?MYL:null;if(L){const [x,w]=sh.hd||[[-4,5],[0,7],[0,7],[-4,6]][S.shape];c.drawImage(headPart(L),4,5,10,7,cx+x,by-(sh.hy||19),w,4)}if(S&&S.taxi){R(c,cx-5,by-30,8,4,'#07070f');R(c,cx-4,by-29,6,2,'#ffe08a')}
if(pol){R(c,cx-13,by-10,27,6,'#e6ebff');const f=car.turn<0;c.save();if(f){c.translate(C3W,0);c.scale(-1,1)}ptxt(c,'POLICE',f?C3W-(cx+1)-12:cx-12,by-10,'#1c2c78');c.restore();if(siren(car)){const p=(t*7|0)%2;R(c,cx-3,C3Y-(p?27:24),4,3,p?'#ff4050':'#5a90ff')}}
if(on){R(c,cx-27,by-11,2,4,'#ff2a20');R(c,cx-27,by-10,1,2,'#ffe0d0');if(!S&&MYST().me)R(c,cx-26,C3Y-15,3,1,'#ff5040')}else if(hz)R(c,cx-27,by-11,2,3,'#ff9a2a');
if(car.dead)R(c,cx+25,by-9,3,5,'#3a4050');else if(hz)R(c,cx+25,by-8,3,3,'#ff9a2a');
if(car.hp<car.max*.75){R(c,cx+16,by-9,5,1,'#07070f');R(c,cx+19,by-8,4,1,'#07070f');R(c,cx-23,by-9,3,1,'#07070f')}if(car.hp<car.max*.4){R(c,cx+7,by-10,8,2,'#101018');R(c,cx+21,by-9,4,3,'#101018');R(c,cx-19,by-8,5,2,'#101018')}}
//@ WHL 15z1mer
const WHL={};
//@ wheelArt lgw114
function wheelArt(nc){let v=WHL[nc];if(v)return v;v=document.createElement('canvas');v.width=v.height=13;const c=v.getContext('2d');for(let y=-6;y<=6;y++)for(let x=-6;x<=6;x++){const r=Math.hypot(x,y);if(r<=6.4)R(c,x+6,y+6,1,1,r<1.5?'#ffffff':r<2.5?'#141014':r<3.6?nc:r<=5.3?'#2a2a30':'#07070f')}return WHL[nc]=v}
//@ carSeen j6e2fo
const carSeen=c=>c.x-camX>-60&&c.x-camX<VWz+60;
//@ drawCar 149waw2
function drawCar(c){c.brk+=((c.slow>0?1:0)-c.brk)*.3;if(!carSeen(c)){c.w=null;return}carPhys(c);if(c.yw!=null){c.b=RT0+c.ly;if(c.ut||c.me){c.b=roadTop(c.x)+c.ly;const sl=Math.atan2(roadTop(c.x+15)-roadTop(c.x-15),30)+(c.ut&&c.ut.dr?c.ut.d0*.07*Math.sin(clamp(c.ut.u*1.15,0,1)*Math.PI)*Math.abs(Math.sin(c.yw*Math.PI/180)):0);if(Math.abs(sl)>.02){g.save();g.translate(Math.round(c.x-camX),Math.round(c.b-camY));g.rotate(sl);drawCar3(c,c.yw,0,0);g.restore();return}}drawCar3(c,c.yw,c.x-camX,c.b-camY);return}if(c.perp>.08){const a=clamp(c.perp,0,1)*90;drawCar3(c,c.dir>0?(c.turn>0?-a:180+a):c.turn>0?a:180-a,c.x-camX,c.b-camY);return}const tn=c.turn*Math.cos((c.perp||0)*Math.PI/2),d=(tn<0?-1:1)*Math.max(.05,Math.abs(tn)),yl=c.w[0].y,yr=c.w[1].y;
{const X=Math.round(c.x-camX),Y=Math.round(roadTop(c.x)+c.ly-camY);g.globalAlpha=.4;for(let i=-3;i<=3;i++){const w=Math.round(27*Math.abs(d)*Math.sqrt(1-(i/4)**2*.7));R(g,X-w,Y+i,w*2,1,'#000')}g.globalAlpha=1}
carBody(c);g.save();g.translate(Math.round(c.x-camX),Math.round(c.b-6-camY));if(Math.abs(c.pa)>.015)g.rotate(c.pa);g.scale(d,1);g.drawImage(CARC,-C3X,6-C3Y);g.restore();
for(const k0 of (c.st||MYST()).shape===10?[-1,-.24,1]:[-1,1]){const wx=c.x+15*k0*tn,wy=(yl+yr)/2+(yr-yl)/2*k0*tn;g.save();g.translate(Math.round(wx-camX),Math.round(wy-2-camY));g.scale(Math.abs(d),1);g.drawImage(wheelArt((c.st||MYST()).nc),-6,-6);if(Math.abs(c.vx)>4||c.brn)for(let k=0;k<3;k++){const an=c.spin+(k0<0?c.sp2||0:0)+k*Math.PI*2/3;R(g,Math.round(Math.cos(an)*2.6),Math.round(Math.sin(an)*2.6),1,1,'#e6ecff')}g.restore()}if(c.me&&MYM().cargo)vanDoorsAt(MYC(),Math.round(c.x-camX),Math.round(c.b-camY),c.turn<0?-1:1)}
//@ drawCars 88ek33
function drawCars(){if(!hasRoad(curSec)||covA<.05){for(const c of allCars())c.w=null;return}g.globalAlpha=1;drawSkids();DRW=1;for(const c of [...allCars().filter(c=>!c.xq&&!(c.me&&pl.trn&&pl.trn.s<-62&&!pl.trn.gar)),...(xHere()?xHere().cars.filter(c=>!xBack(c)):[]),...(curSec===11&&!inside&&Math.abs(TOWQ.x0+110-camX-VWz/2)<VWz/2+130?[{fk:drawYard,ly:-30}]:[]),...(TRK&&!inside?[{fk:drawTruck,ly:TRK.ly}]:[]),...(curSec===HWS2&&!inside?[{fk:drawRail,ly:25}]:[]),...WALKERS(),...(plRoad()?[pl]:[]),...RDFOLK(),...(curSec===0?[{isl:1,ly:CDS.y}]:curSec===12?[{lot:'b',ly:LTY[0]-.1},{lot:'n',ly:LTY[1]-.1}]:[])].sort((a,b)=>dly(a)-dly(b)))rdItem(c,()=>{c.fk?c.fk():c.isl?drawIsl():c.lot?drawLot(c.lot):c===pl&&!pl.wk&&!pl.ej?drawPl():c.xq?drawX(c):c.me&&pl.trn?drawTrn():c.ej?drawEj():c.wk?drawWalker(c):(drawCar(c),c.me&&driveArm(c))});DRW=0}
//@ WHLk insonx
let WHLk=null;
//@ drvX 12jd9ew
const drvX=()=>TRK.x-TRK.d*26,atDrv=()=>TRK&&TRK.ph==='hook'&&!pl.car&&!pl.wk&&!pl.ej&&!inside&&pl.ground&&Math.abs(pl.x-drvX())<26&&!(Math.abs(pl.x-CAR.x)<16&&Math.abs(pl.x-CAR.x)<Math.abs(pl.x-drvX()));
//@ C3 xaw919
const C3=new Map(),C3W=76,C3H=64,C3X=38,C3Y=48,C3Z=.27;
//@ car3d yejaob
function car3d(S,yaw,on,glass,nw){S=S||MYST();const st=((Math.round(yaw/7.5)%48)+48)%48,key=S.bd+(S.b2||'')+S.nc+S.shape+(S.me?'m':'')+(S.taxi?'t':'')+(S.pol?'p':'')+'|'+st+(on?'b':'')+(glass?'g':'')+(nw?'w':'');let cv=C3.get(key);if(cv)return cv;
cv=document.createElement('canvas');cv.width=C3W;cv.height=C3H;const c=cv.getContext('2d'),im=c.createImageData(C3W,C3H),D=im.data,sh=CSHP[S.shape],P0=sh.p,th=st*7.5*Math.PI/180,co=Math.cos(th),si=Math.sin(th);
const top=l=>{if(l<P0[0][0])return -P0[0][1]*.8;for(let i=0;i+1<P0.length;i++)if(l<=P0[i+1][0]){const k=(l-P0[i][0])/(P0[i+1][0]-P0[i][0]);return -(P0[i][1]+(P0[i+1][1]-P0[i][1])*k)*.8}return 6.4};
const STR=S.strp&&hexA(S.strp),van=S.shape===1||S.shape===9,sem=S.shape===10,WHS=sem?[15,-15,-3.6]:[15,-15],peak=Math.min(...P0.map(p=>p[1]))*-.8,BELT=sh.b||14.2,b2=S.b2&&hexA(S.b2),b1=hexA(S.bd),h1=hexA(S.hi),hx=q=>hexA(q),bd=hx(S.bd),hi=hx(S.hi),nc=hx(S.nc),lit=(q,k)=>q.map(v=>v+k),WH=[230,235,255],BK=[11,11,18],GL=[27,60,92],GS=[122,216,248];
const rf0=van?-27:P0.find(p=>-p[1]*.8>=peak-.4)[0],rf1=[...P0].reverse().find(p=>-p[1]*.8>=peak-.4)[0];
const cols=[];for(let l=-27;l<=28;l+=.5)for(let w=-12;w<=12;w+=.5){if((l>26.4||l<-25.6)&&Math.abs(w)>10.8)continue;cols.push([l,w,-l*si+w*co])}cols.sort((a,b)=>a[2]-b[2]);
const put=(x,y,q)=>{x|=0;y|=0;if(x<0||y<0||x>=C3W||y>=C3H)return;const i=(y*C3W+x)*4;D[i]=clamp(q[0],0,255);D[i+1]=clamp(q[1],0,255);D[i+2]=clamp(q[2],0,255);D[i+3]=255};
for(const [l,w,z] of cols){if(b2)for(let i=0;i<3;i++){const k=clamp((9-l)/34,0,1);bd[i]=b1[i]+(b2[i]-b1[i])*k;hi[i]=h1[i]+(b2[i]+60-h1[i])*k}const aw=Math.abs(w),H0=top(l),cab=H0>BELT+.6,cw=van?11.2:sem?10.8:9.6-(H0-BELT)*.12,full=!cab||aw<=cw,H=full?H0:BELT,x=C3X+l*co+w*si,yb=C3Y+z*C3Z,edge=aw>=11.4||(l>26.2||l<-25.4)&&aw>=10.2,wd=aw>9.4?Math.min(...WHS.map(q=>Math.abs(l-q))):99;if(sem&&l>=-8.5&&l<=-6.5&&aw>=7.6&&aw<=9.4)for(let h=6;h<42;h++)put(x,yb-h,h>39?BK:l<-7.5?[120,130,170]:[214,222,250]);if(sem&&l<-6&&aw>7&&wd>=6)continue;
for(let h=wd<6?0:3;h<=H;h++){const t1=h>H-1,wr=wd<7?Math.hypot(wd,h-5):99;let q;if(sem&&l<-6&&aw>7&&h>10.4)break;
if(nw&&w>-7&&wr<=5.4){if(h<3)continue;q=BK}else if(wr<=5.4)q=edge?(wr<1.2?[255,255,255]:wr<2.4?[20,16,20]:wr<3.5?nc:[42,42,48]):BK;else if(h<3)continue;else if(wr<=6.6&&edge)q=BK;
else if(sem&&l<-6)q=l<=-26&&h>=7&&h<=9&&aw>3.5?(on?[255,42,32]:[176,34,72]):t1?(Math.hypot(l+17,w)<5?[70,76,110]:[44,48,74]):h>8?[34,37,58]:[22,24,38];else if(sem&&l>=25&&h>8&&aw<6.4)q=h%2?[196,206,240]:[40,44,66];
else if(l>=25){q=t1?lit(bd,12):lit(bd,-6);if(h>=5&&h<=8&&aw>5.6&&aw<10.8)q=aw>9.8||aw<6.4?[154,234,255]:[240,252,255];else if(h>=3&&h<=6&&aw<4.6)q=h%2?BK:[40,44,66];else if(h<=4)q=nc}
else if(l<=-25){q=t1?lit(bd,16):lit(bd,-10);if(van&&h>12&&aw>1&&aw<9&&h<20)q=GL;if(h>=8&&h<=10&&aw>4.6&&aw<11)q=on?(h===9?[255,224,208]:[255,42,32]):[176,34,72];else if(h>=5&&h<=7&&aw<3.2)q=S.pol?[28,44,120]:WH;else if(h<=4)q=nc}
else if(cab&&full&&h>BELT){const sd=aw>=cw-.6,gl=l>=sh.g[0]&&l<=sh.g[1];
if(t1&&l>=rf0&&l<=rf1)q=S.pol?WH:lit(bd,aw<cw-1.2?22:44);
else if(l>rf1||l<rf0&&!van){q=aw>cw-1.1?lit(hi,-10):l>rf1?((l*2+w|0)%9<2&&w<4&&w>-7?GS:lit(GL,10)):GL}
else if(sem&&sd)q=gl&&h>22&&h<32&&Math.abs(l-1)>.4?(h>29?GS:GL):h===20||h===33?nc:l<0&&(l*2|0)%5===0?lit(bd,-14):lit(bd,8);else if(sd)q=gl&&Math.abs(l+3)>.8&&h<H-1.4?(h>H-3?GS:GL):lit(bd,6);else q=lit(bd,8)}
else if(edge){q=h>=6&&h<8&&!S.pol?(h<7?nc:lit(bd,-18)):h>10?lit(bd,8):h<5?lit(bd,-22):bd;if(S.pol&&l>-13&&l<14&&h>4)q=h>=7&&h<9&&Math.abs(l)<9&&(l*2|0)%3?[28,44,120]:WH;if(Math.abs(l-2)<.4&&h>6)q=lit(bd,-22);if(t1)q=lit(hi,-6)}
else{q=lit(bd,l>13?14:l<-14?6:2);if(aw>10)q=lit(hi,-14);if(l>13&&Math.abs(aw-4)<.6)q=lit(bd,-14);if(S.pol&&aw<3)q=WH}
if(S.strp&&t1&&aw>.9&&aw<3.6&&(!cab||l>=rf0&&l<=rf1)&&Math.abs(l)<25)q=STR;if(S.lb&&l<=-25&&h===9)q=on?[255,60,50]:[210,30,70];if(S.lb&&l>=25&&h===6&&aw<11)q=[240,252,255];if(glass&&l>rf1&&cab&&(l*3+w*5|0)%4<2)q=[190,226,244];
put(x,yb-h,q)}
if(l>=-3&&l<=0&&aw<=8&&cab)if(S.pol)for(let h=0;h<3;h++)put(x,yb-H-h-1,h<1||aw<.8?BK:w<0?[122,28,44]:[28,52,136]);else if(S.taxi&&aw<5)for(let h=0;h<4;h++)put(x,yb-H-h-1,h>0&&h<3&&aw<4?[255,224,138]:BK);
if(S.wing&&l>=-27&&l<=-22.5&&aw<=11.8){for(let h=aw>10.8?12:aw>6&&aw<7.6&&l<-23.5?12:17;h<(aw>10.8?20:19);h++)put(x,yb-h,h===18&&aw<=10.8?nc:aw>10.8?[24,20,60]:[40,34,90])}else if(S.lip&&l>=-26.5&&l<=-24&&aw<=10.5)for(let h=H+1;h<H+3;h++)put(x,yb-h,h>H+1.5?hi:BK);if(S.me&&l>=-26.5&&l<=-22.5&&aw<=11.5)for(let h=aw>7&&aw<9?0:3;h<5;h++)put(x,C3Y+z*C3Z-13-h,h>3?hi:BK)}
c.putImageData(im,0,0);// dark outline
{const o=document.createElement('canvas');o.width=C3W;o.height=C3H;const k=o.getContext('2d');for(const [a,b] of [[1,0],[-1,0],[0,-1],[0,1]])k.drawImage(cv,a,b);k.globalCompositeOperation='source-in';k.fillStyle='#07070f';k.fillRect(0,0,C3W,C3H);k.globalCompositeOperation='source-over';k.drawImage(cv,0,0);cv=o}
C3.set(key,cv);return cv}
//@ drawCar3 44op7y
function drawCar3(c,yaw,X,Y,k=1){const a=yaw*Math.PI/180,hx=Math.round((27*Math.abs(Math.cos(a))+12*Math.abs(Math.sin(a)))*k),hy=Math.max(2,Math.round((27*Math.abs(Math.sin(a))+12*Math.abs(Math.cos(a)))*C3Z*k));g.globalAlpha=.4;for(let i=-hy;i<=hy;i+=1){const w=Math.round(hx*Math.sqrt(1-(i/(hy+1))**2*.7));R(g,X-w,Math.round(Y+i),w*2,1,'#000')}g.globalAlpha=1;
const im=car3d(c.st,yaw,c.brk>.3||c.dead&&0,c.glass);g.drawImage(im,Math.round(X-C3X*k),Math.round(Y-C3Y*k),Math.round(C3W*k),Math.round(C3H*k));
if(c.st&&c.st.pol&&siren(c)){const p=(t*7|0)%2,H=(27*.8+2)*k;R(g,Math.round(X+(p?-7:1)*k),Math.round(Y-H),Math.round(6*k),2,p?'#ff4050':'#5a90ff')}}
