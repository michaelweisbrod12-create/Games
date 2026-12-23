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
