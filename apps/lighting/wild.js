// Forest, hunting camp and highway tunnel. Keep the "//@" lines as they are.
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
else{const G0=GY*T-GH(CMX+600)+3;if(camX<CMX+CMW)for(const l of CMPL){const x=CMX+l.x-camX,y=G0+l.y-camY;if(x<-80||x>VWz+80)continue;if(l.e)onFloor(x,y,l.r,14,()=>glowE(x,y,l.r,14,l.c,l.a*LF));else glow(x,y,l.r,l.c,l.a*LF);if(l.p)onFloor(x,RY(CMX+l.x)-DZM+6-camY,56,24,()=>gPool(CMX+l.x,-DZM+6,54,l.c,.5*LF))}
for(let x=Math.ceil(camX/192)*192;x<camX+VWz;x+=192)if(x>CMX+CMW)glow(x-camX,GY*T-GH(x)+65-camY,4,'#ff7a3a',.5*LF)}
for(const c of HUS)if(c.hostile&&!c.dead&&c.aim>.15&&c.sec===curSec&&c.mzp){const k=c.aim/1.05;glow(c.mzp.x-camX,c.mzp.y+c.dz-camY,3+7*k,'#ff5020',.4+.6*k)}}
