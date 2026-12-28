// Lights of single places: airfield, airships, hoverjet, parking lot, garage, van, alleys, police zone, armor to pick up, jetpack, neon of the far city. Keep the "//@" lines as they are.
//@ NEON jtsxv1
const NEON=['#ff3fb4','#38e8ff','#8f5cff','#2affc0','#ffa83a'],NE2=[],NE3=[],NE4=[],STK=[];
//@ bgNeon 1syxs8v
function bgNeon(VW,lv){const gs=GY*T-camY,cityA=curSec===0||curSec>2?1:0,C0=(SEC[curSec].x0-(BGO[curSec]||0))*T;if(cityA<=0)return;
const LB={2:[.3,.5,6,CITY2,NE2],3:[.62,.84,0,CITY3,NE3],4:[.88,.96,0,CITY4,NE4]}[lv],ox=-(camX-C0)*LB[0],bb=Math.round(150+(gs-150)*LB[1])-LB[2],H=LB[3].height;
for(const q of STK){if(q.l!==lv)continue;const x0=q.x+ox;if(x0<-40||x0>VW+40)continue;const y0=bb-(H-q.y);
for(let i=0;i<5;i++){const u=((t*.25+i/5+q.x*.013)%1),px=x0+u*u*26*q.s+Math.sin(t+i+q.x)*2,py=y0-u*40*q.s,rr=(2+u*7)*q.s;g.globalAlpha=(1-u)*.28*cityA;disc(g,Math.round(px),Math.round(py),Math.round(rr),lv===4?'#4a4470':'#5a5084')}}g.globalAlpha=1;
for(const n of LB[4]){const x=n.x+ox;if(x<-30||x>VW+30)continue;let a=lv===2?.7:lv===4?.6+.08*Math.sin(t*9+n.x):.75;if(n.blink&&((t*1.3+n.x)%2)>=1)continue;if(n.fl&&Math.sin(t*23+n.x)>.6&&Math.sin(t*3.1+n.x*.7)>0)a=.08;glow(x,bb-(H-n.y),n.r,n.c,a*cityA)}}
//@ hovLights 17a4xne
function hovLights(p){const l=p.lift||0;if(l<.03)return;for(const lx of [-21,11]){const e=loc(lx,12),sf=hovSurf(e.x),h=Math.max(0,sf-e.y),L=clamp(h*.8+6,6,26);drawJet(e.x-camX,e.y-camY,Math.PI/2+(p.pitch||0)*-p.dir,L,6,.62*l);const k=clamp(1.15-h/120,.25,1)*l,wt=waterAtX(e.x);glowE(e.x-camX,sf-camY+1,30+h*.35,wt?8:6,'#38c8ff',.75*k);glowE(e.x-camX,sf-camY+1,14+h*.12,3,'#e0fbff',.6*k)}
{const sf=hovSurf(p.x);glowE(p.x-camX,sf-camY,74,waterAtX(p.x)?16:11,'#6a5cff',.5*l)}}
//@ airLights 1i20491
function airLights(){const p=plane;
if(!p.dead&&vis2(p.x,p.y,90)){const ha=p.dir>0?-p.pitch:Math.PI+p.pitch,n=loc(22,1);glow(n.x-camX,n.y-camY,9,'#fff0c0',.7);if(pl.plane)for(let s=1;s<7;s++)glow(n.x-camX+Math.cos(ha)*s*15,n.y-camY+Math.sin(ha)*s*15,5+s*3,'#fff0c0',.11);
const wt=loc(-34,-14),bn=loc(-6,2),pc=PT().pal==='PLP'?PLP:PT().pal;if((t*2|0)%2)glow(wt.x-camX,wt.y-camY,7,'#ff3050',.9);glow(bn.x-camX,bn.y-camY,44,pc.nc,.34);litPlane(()=>{planeBuf();blitPlane(p.x,p.y+(p.belly?5:0),p.dir>0?-p.pitch:p.pitch,p.turn,p.sy)});const ck=loc(4,-9);glow(ck.x-camX,ck.y-camY,9,'#ffb060',pl.plane?.45:.15);
if(PT().opt.hov)hovLights(p);p.jpw=(p.jpw||0)+((PT().opt.hov?(pl.plane&&p.thx*p.dir>.1?p.boost?1:.5:0):p.boost?1:pl.plane&&!p.ground?.42:pl.plane?.18:0)-(p.jpw||0))*.12;if(p.jpw>.03){const tl=loc(-38,0);drawJet(tl.x-camX,tl.y-camY,ha+Math.PI,p.boost?54:30,p.boost?7:5,p.jpw);jetGround(tl.x,tl.y,p.jpw,1.6)}}
for(const a of AIRC){if(!vis2(a.x,a.y,a.k==='plane'?160:350))continue;const bl=(t*3|0)%2;if(a.k==='plane'){glow(a.x-camX,a.y-camY-15,6,bl?'#ff3030':'#3070ff',.9);if(a.dead)glow(a.x-camX,a.y-camY,28,'#ff7020',.6);else{const nx=a.x+Math.cos(a.ang)*24,ny=a.y+Math.sin(a.ang)*24;glow(nx-camX,ny-camY,8,'#d8f6ff',.6);litPlane(()=>drawAirc(a));drawJet(a.x-Math.cos(a.ang)*37-camX,a.y-Math.sin(a.ang)*37-camY,a.ang+Math.PI,30,5,.55)}continue}
gunLights(a)}
if(vis2(FIRE.x,FIRE.y,140)){const f=.85+.15*Math.sin(t*13)+.06*Math.sin(t*31);glow(FIRE.x-camX,FIRE.y-camY-8,84,'#ff7a28',.62*f);glow(FIRE.x-camX,FIRE.y-camY-6,18,'#ffe0a0',.8*f);glowE(FIRE.x-camX,FIRE.y-camY,64,8,'#ff8030',.4*f)}
const ph=(t*10)%(RWL.length+6);for(let i=0;i<RWL.length;i++){const l=RWL[i];if(!vis2(l.x,l.y))continue;const on=Math.abs(i-ph)<1.2;glow(l.x-camX,l.y-camY,on?14:6,on?'#ffe070':'#ff5030',on?.95:.5)}}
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
//@ zoneLights g6ql0y
function zoneLights(){if(inside||PH<=0||HZ.s!==curSec||inPal)return;const r=zoneR(),k=.3+.12*Math.sin(t*3),y=GY*T-camY;for(let x=HZ.x-r+30;x<HZ.x+r;x+=60){const sx=x-camX;if(sx>-60&&sx<VWz+60)glowE(sx,y-1,44,8,'#ff2a20',k*.8)}
for(const s of [-1,1]){const sx=HZ.x+s*r-camX;if(sx<-20||sx>VWz+20)continue;for(let i=0;i<9;i++)glow(sx,y-i*13,8,'#ff3a28',(k+.15)*(1-i/9))}}
//@ jetpackLights 3ybiqu
function jetpackLights(){pl.jpw=(pl.jpw||0)+(((pl.glide&&(pl.fuel??FUEL)>0)?1:0)-(pl.jpw||0))*.25;if(pl.jpw<.03)return;const f=pl.face,a=(pl.jd??-Math.PI/2)+Math.PI;for(const o of [[-10,-11],[-5,-11]])drawJet(pl.x+f*o[0]-camX,pl.y+dzOf(pl)+o[1]-camY,a+Math.sin(t*9+o[0])*.03,26,2.6,pl.jpw);jetGround(pl.x-f*8,pl.y-10,pl.jpw,1)}
//@ pickLights xn0h5a
function pickLights(){for(const q of PICK){if(!pickOn(q)||!vis2(q.x,q.y,60)||(q.ug&&covA>.5))continue;const x=q.x-camX,y=q.y-camY,c=ARMCOL[q.a];glow(x,y-14,30,c,.55+.15*Math.sin(t*3));glowE(x,y-2,20,6,c,.8);for(let i=0;i<5;i++){const u=(t*.6+i/5)%1;g.globalAlpha=(1-u)*.8;R(g,Math.round(x+Math.sin(i*2.4)*8),Math.round(y-4-u*30),1,2,c)}g.globalAlpha=1}}
//@ lxKind new
// ---- what the traced light needs to know about the game ----
// where are we: street, room, ug (below the street), os (rooms of the opening). null = this picture keeps the older light
const lxKind=()=>OSC.on?OSC.mode==='room'?(LX.amb='#b8b0d0','os'):null:inside?(LX.amb='#c4c0dc','room'):!pl.wk&&!pl.ej&&pl.y>(GY+1)*T&&covA<.5?(LX.amb='#8c88b8','ug'):(LX.amb=forAmb(ambNow()),LX.half=CO.on&&CO.half,'street');
//@ lxGround new
const lxGround=x=>LX.kind!=='street'?camY+4000:curSec===1||curSec===2?gAt(x):GY*T-roadLv(x)*T;
//@ lxWall new
// what light can fall on behind the street (everything else is sky), and what is solid through and through
function lxWall(k,W,H){const wall=()=>{k.globalCompositeOperation='source-in';k.fillStyle='rgb(0,255,0)';k.fillRect(0,0,W,H);k.globalCompositeOperation='source-over';k.fillStyle='rgb(1,40,255)'};
if(LX.kind==='street'){const nw=curSec>2,c=curSec>16?wc5:curSec>13?wc4:curSec>9?wc3:nw?wc2:wc,ox=curSec>16?camX-OX5*T:curSec>13?camX-OX4*T:curSec>9?camX-OX3*T:nw?camX-OW*T:camX,y=Math.max(0,camY),d=Math.max(0,-camY),h=Math.min(H-d,c.height-y);if(h>0)k.drawImage(c,ox,y,W,h,0,d,W,h);wall();const q=xHere();if(q)k.clearRect(q.cx-camX-47,0,94,GY*T-camY);return}
if(LX.kind==='room'){const b=inside;k.fillRect(b.x*T-camX,b.top*T-camY,b.w*T,b.icv.height);wall();for(let i=1;i<b.fl.length;i++)k.fillRect(b.x*T-camX,(b.top+b.sr[i])*T-camY,b.w*T,T);k.fillRect(b.x*T-camX,(b.top+b.sr[0])*T+10-camY,b.w*T,60);return}
k.fillRect(0,0,W,H);wall();if(LX.kind==='os'){k.fillRect(0,OPF+18-camY,W,200);return}
for(let y=camY>>4;y<=(camY+H)>>4;y++)for(let x=camX>>4;x<=(camX+W)>>4;x++)if(tAt(x*T+8,y*T+8)===1)k.fillRect(x*T-camX,y*T-camY,T,T)}
//@ lxSun new
// where sun or moon stand, and how strong the shadows are that they throw
function lxSun(){if(LX.kind!=='street')return null;const day=DAYK>.12,u=day?clamp((TOD-5.5)/13.5,0,1):((TOD-18.5+24)%24)/12,k=(day?clamp(DAYK*1.5,0,1):.3)*(1-STM.k*.9);if(k<.05||u>1)return null;const x=2*u-1,y=.4+Math.sin(Math.PI*u)*.9,z=.75,n=Math.hypot(x,y,z);return{d:[x/n,y/n,z/n],k}}
//@ lxFog new
const lxFog=()=>LX.kind==='street'?(curSec>22?1.25:.95)*(1-DAYK*.55)+STM.k*.8:LX.kind==='ug'?1.1:.7;
//@ lxRidge new
// what stands in front of the sun in the opening: the mountains, and a little the clouds
function lxRidge(W,H){if(!OSC.on||!OSC.o)return null;const L=opLayers(OSC.o),b=bufCv(LX.B[2],W,H),G=g;g=b.k;g.setTransform(1,0,0,1,0,0);g.globalCompositeOperation='source-over';g.globalAlpha=1;g.imageSmoothingEnabled=false;g.clearRect(0,0,b.width,b.height);L[1][1](W,H);g.globalAlpha=1;g=G;return b}
//@ lxShade new
// the mountains stand against the light: darker and cooler, except where clouds or the falcon are in front of them
function lxShade(b,W,H){const G=g,k=b.k,L=opLayers(OSC.o);g=k;g.save();g.globalCompositeOperation='destination-out';for(let i=2;i<L.length;i++){L[i][1](W,H);g.globalAlpha=1}if(OLS)g.drawImage(OLS,0,0,W*WN,H*WN,0,0,W,H);g.globalCompositeOperation='source-in';g.fillStyle='#8c78b4';g.fillRect(0,0,W,H);g.restore();g=WB.k;g.save();g.globalCompositeOperation='multiply';g.globalAlpha=.8;g.drawImage(b,0,0,W,H,0,0,W,H);g.restore();g=G}
