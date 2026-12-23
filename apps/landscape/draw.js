// The order in which everything is drawn. Keep the "//@" lines as they are.
//@ drawWorld 1e5ub2e
function drawWorld(VW,VH){RDI.length=0;rdN=rdW=0;
const groundS=GY*T-camY;
// sky
const sky=['#231f58','#33286c','#48307e','#64388c','#884494','#b05292','#d6688a','#f08a80','#ffb07e'];
const hiS=['#0a0820','#0e0b2a','#130f34','#181340','#1c174a','#201b52','#231f58'];const SKC=skyCols(sky,hiS);for(let y=0;y<VH;y+=4){const wy=(y+camY)/(GY*T);R(g,0,y,VW,4,wy<0?SKC.h[clamp(Math.floor((wy+.8)/.8*hiS.length),0,hiS.length-1)]:SKC.s[clamp(wy*sky.length|0,0,sky.length-1)])}
if(camY<0&&DAYK<.7)for(let i=0;i<90;i++){const sx2=(hsh(i,1,61)%2000-camX*.02)%VW,sy2=hsh(i,2,61)%(SKYUP+80)-SKYUP-camY*.98-80;if(sy2<0||sy2>VH)continue;const tw=Math.sin(t*2+i)>.3;R(g,(sx2+VW)%VW|0,sy2|0,1,1,tw?'#ffffff':'#9aa8d0')}
drawCelestial(VW,VH,groundS);skyDark(VW,VH);seaPrep();farClouds(VW,VH);const oc=skyHigh()?1-clamp((GY*T-(camY+VH*.5)-240)/260,0,1):1;if(oc>0)for(const cl of CLOUDS){g.globalAlpha=oc;const x=Math.round(((cl.x-camX*.1)%2600+2600)%2600-120),y=Math.round(cl.y-camY*.15);R(g,x,y,cl.w,6,SKC.c);R(g,x+6,y-4,cl.w-14,4,SKC.c);R(g,x+2,y+6,cl.w-4,2,lerpC(SKC.c,'#ff7ac0',DUSK*.5+.12))}g.globalAlpha=1;
const FA=GY*T-(camY+VH*.5)>DKT+290?0:1,lay=(cvs,f,fy,base,ox0=0,str=1,hz)=>{if(FA<=0)return 0;g.globalAlpha=FA;try{return layA(cvs,f,fy,base,ox0,str,hz&&[hz[0],hz[1],hz[2]*FA])}finally{g.globalAlpha=1}},layA=(cvs,f,fy,base,ox0=0,str=1,hz)=>{const bottom=Math.round(150+(groundS-150)*fy)-base,sx=Math.round(-(camX-ox0)*f);g.drawImage(cvs,sx,bottom-cvs.height);const to=Math.min(VH,groundS+2);if(str)bgStretch(cvs,sx,bottom,VW,to);if(hz)haze(bottom,hz[0],hz[1],hz[2],VW,str?to:bottom);return bottom};
const S0=SEC[curSec].x0*T,C0=S0-(BGO[curSec]||0)*T;
if(curSec===24)wildF(VW,VH);else if(curSec===23)wildM(VW,VH);else if(curSec>16)alps(VW,VH,groundS,S0);else{{const pb=[[0,.05],[250,.02],[120,.05]][curSec]||[(BGO[curSec]||0)*2,.05],bottom=Math.round(150+(groundS-150)*.3)-16;const FW=GY*T-(camY+VH*.5)>DKT+290?0:1;if(FW>0){g.globalAlpha=FW;horizonWater(VW,VH,bottom-3);g.globalAlpha=1}{const A=GY*T-(camY+VH*.5),al=A>DKT+290?0:1;if(al>0){g.globalAlpha=al;g.drawImage(PANO,Math.round(-pb[0]-(camX-S0)*pb[1]),bottom-PANO.height);g.globalAlpha=1}}
haze(bottom+1,10,'130,104,170',.35*FW,VW,bottom+1)}
lay(SHORE[curSec>2?0:curSec],.14,.36,8,S0,0,[8,'104,90,150',.3]);
const cityA=curSec===0||curSec>2?1:0,forA=curSec===2?1:0;
if(cityA>0){lay(CITY2,.3,.5,6,C0,1,[16,'74,48,120',.34]);if(!inside&&FA>.6)bgNeon(VW,2)}if(FA>.6)drawTraffic(VW,2);if(forA>0)lay(FOR1,.28,.5,6,930*T,1,[14,'74,80,130',.3]);
if(cityA>0)lay(CITY,.45,.7,0,C0,1,[16,'58,40,104',.3]);
if(cityA>0&&curSec!==13){lay(CITY3,.62,.84,0,C0,1,[18,'44,30,84',.28]);if(!inside&&FA>.6)bgNeon(VW,3)}if(FA>.6)drawTraffic(VW,3);
if(cityA>0&&curSec!==13){lay(CITY4,.88,.96,0,C0,1,[14,'20,16,44',.3]);if(!inside&&FA>.6)bgNeon(VW,4)}
if(forA>0)lay(FOR2,.55,.84,0,930*T,1,[16,'34,36,74',.28]);
if(curSec===1){lay(LAKEW,.45,.7,0,S0,0,[10,'74,60,124',.3])}}

if(!inside&&ship.x-camX>-130&&ship.x-camX<VW+130)drawAirship('mid',ship.x-camX,ship.y-camY+Math.sin(t*.6)*2,1,0);
// world, with the lake behind the rocks, reeds and posts of the castle shore
if(!inside&&curSec===2&&camX<962*T){const w=WATERS[0];if(wOpen({...w,x1:961*T}))drawWaterTop({...w,x0:930*T,x1:961*T})}
{const nw=curSec>2,c=curSec>16?wc5:curSec>13?wc4:curSec>9?wc3:nw?wc2:wc,ox=curSec>16?camX-OX5*T:curSec>13?camX-OX4*T:curSec>9?camX-OX3*T:nw?camX-OW*T:camX;if(nw)R(g,0,(GY+9)*T-camY,VW,VH,'#12131d');if(curSec===13){const q=clamp(AED-camX,0,VW),w=clamp((AE0+262)*T-camX,0,VW);R(g,0,(GY+10)*T-camY,q,VH,'#141830');R(g,q,(GY+10)*T-camY,w-q,VH,'#1d3a34')}if(camY<0){const h=VH+camY;if(h>0)g.drawImage(c,ox,0,VW,h,0,-camY,VW,h)}else{const h=nw?Math.min(VH,c.height-camY):VH;if(h>0)g.drawImage(c,ox,camY,VW,h,0,0,VW,h)}}drawPalFacade(VW);if(!inside)drawWaterSurf(VW,VH);
const tx0=camX>>4,ty0=camY>>4;
const ug=!inside&&!pl.wk&&!pl.ej&&pl.y>(GY+1)*T+4&&!isGorge(Math.floor(pl.x/T));covA+=((ug?0:1)-covA)*Math.min(1,1/60*5);
const drawCov=()=>{if(covA<.02||curSec>2)return;const sy0=Math.max(0,camY-(GY+1)*T),dy=(GY+1)*T+sy0-camY,h=Math.min(COV.height-sy0,VH-dy);if(h>0){g.globalAlpha=covA;g.drawImage(COV,camX,sy0,VW,h,0,dy,VW,h);g.globalAlpha=1}};

drawCov();if(!inside){drawRoad();if(covA>.5){drawCds();drawLot('a')}}
const vis=(x,y,mg=30)=>x>camX-mg&&x<camX+VW+mg&&y>camY-mg&&y<camY+VH+mg;
for(const c of CLOCKS)if(vis(c.x,c.y))hands(c.x-camX,c.y-camY,c.r,c.sq||1);
for(const q of GEARS)if(vis(q.x,q.y))gear(q.x-camX,q.y-camY,t*2);
if(inside){const b=inside;g.globalAlpha=.62;R(g,0,0,VW,VH,'#06060e');g.globalAlpha=1;g.drawImage(b.icv,b.x*T-camX,b.top*T-camY);
for(const f of b.fx){const x=f.x-camX,y=f.y-camY;if(f.t==='fire'){for(let i=0;i<6;i++){const fh=3+Math.random()*9|0;R(g,x-6+(Math.random()*11|0),y-fh,2,fh,['#f8a030','#f8d060','#e05020'][i%3])}}
if(f.t==='pend')R(g,x+Math.round(Math.sin(t*3)*2),y,1,10,'#c9973f')}
for(const f of b.ctr||[]){if(f.kp){drawCiv(f.kp);if(f.kp.angry>0)R(g,Math.round(f.x-camX),Math.round(f.y-camY)-44,2,5,'#ff5040')}ctrArt(g,f.x-16-camX,f.y-camY)}if(b===APT)drawAptDyn();if(b.van)drawVanDyn();if(b.shc)drawShowCars(b);if(b.folk)drawFolk(b)}
if(!inside)drawHolos();if(inside!==APT)drawDistrictFX();
// bullets, player, particles
if(!inside){drawXBack();drawSignals();for(const q of COIN)if(vis(q.x,q.y)){const x=Math.round(q.x-camX),y=Math.round(q.y+(q.dz||0)-camY);R(g,x-3,y-2,6,3,'#141014');R(g,x-2,y-3,4,2,'#e8b830');R(g,x-3,y-1,6,1,'#c89820');if((t*4+q.x)%3<.3)R(g,x,y-4,1,1,'#ffffff')}}
if(!inside&&!inPal&&vis(AX,GY*T,40))drawAptDoor();drawGarage();if(!inside&&curSec===0)drawStairs();
for(const s2 of STN){if(!vis(s2.x,s2.y))continue;const o=s2.o;g.globalAlpha=o===pl?1:(o.dt>26?Math.max(0,(30-o.dt)/4):1);R(g,s2.x-camX-(s2.w>>1),Math.round(s2.y+(s2.dz||0)-camY),s2.w,1,s2.c);g.globalAlpha=1}
for(const c of DEB){if(!vis(c.x,c.y))continue;g.globalAlpha=Math.min(1,c.l/2);g.save();g.translate(Math.round(c.x-camX),Math.round(c.y+(c.dz||0)-camY));g.rotate(c.r);g.drawImage(c.img,-c.ox,-c.oy);g.restore();g.globalAlpha=1}
drawGnd();for(const c of SHL){if(!vis(c.x,c.y))continue;const a=c.l<1?c.l:1;g.globalAlpha=a;const len=c.t===3?3:2,cx=Math.round(c.x-camX),cy=Math.round(c.y+(c.dz||0)-camY),dx=Math.round(Math.cos(c.r)),dy=Math.round(Math.sin(c.r));
const body=c.t===2?'#c02a2a':'#d8a84a',head=c.t===2?'#e0b050':'#ffe08a';for(let k=0;k<=len;k++)R(g,cx+dx*k,cy+dy*k,1,1,k===len?head:body);if(c.t===3)R(g,cx+dx,cy+dy-(dy?0:1),1,1,'#b88a30');g.globalAlpha=1}
if(!inside){drawShips();drawHideoutFX();drawPalaceFX();drawAA();drawAirport();drawParked();cloudSea(VW,VH);if(curSec===HWS2&&camY<GY*T-DKB)drawMts(DKB+70);skyClouds(0,VW,VH);drawTrails();drawPlaneW();skyClouds(1,VW,VH);seaVeil(VW,VH)}
streetLayer(VW,VH,()=>{drawPick();drawStreet();drawFishLine();if(!inside)drawSwans();
if(!inside)for(const c of CG)if(!c.hu&&vis(c.x,c.y,40))drawCop(c);
if(!inside)for(const a of AIRC)if(vis(a.x,a.y,160))drawAirc(a)});
if(!inside){drawCars();drawPumps();hwFront();wildFront()}drawAirFront();drawDnAlleys();if(plFront())drawPl();drawUpHints();drawDnFX();drawZone();

for(const q of P){if(q.add)continue;const k=1-q.l/q.m,s=Math.round(q.s0+(q.s1-q.s0)*k);g.globalAlpha=q.a*Math.min(1,q.l/q.m*1.5);R(g,Math.round(q.x-camX-s/2),Math.round(q.y+(q.dz||0)-camY-s/2),s,s,q.c)}g.globalAlpha=1;
if(!inside&&!inPal&&STM.k>.05&&covA>.5)drawRain(VW,VH);// lighting: ambient by time of day, then additive glow
const amb=inside?'#c4c0dc':!pl.wk&&!pl.ej&&pl.y>(GY+1)*T?'#8c88b8':forAmb(ambNow());
g.globalCompositeOperation='multiply';R(g,0,0,VW,VH,amb);g.globalCompositeOperation='source-over';const WG=g;g=litOpen(litg,VW,VH);lightScene();groundScene();
if(!inside){skyLights(VW,VH);if(onRd()){signalHeads();polWash()}garLights();zoneLights();for(const s of SHIPS){const y0=shipY(s);if(s.x-camX>VWz+40||s.x+300-camX<-40)continue;for(const l of s.a.L)glow(s.x+l.x-camX,y0+l.y-camY,l.r+2,'#5ab8ff',.5)}for(const l of SHIPL)if(vis(l.x,l.y))glow(l.x-camX,l.y-camY,l.r,'#8f7bff',.5);for(const q of FFL){if(!vis(q.x,q.y))continue;const f=Math.max(0,Math.sin(t*2.2+q.ph*3));if(f<.2)continue;glow(q.x+Math.sin(t*.7+q.ph)*8-camX,q.y+Math.sin(t*.9+q.ph*2)*5-camY,5,'#d8ff70',.55*f)}
for(const w of WINL)if(vis(w.x,w.y))glow(w.x-camX,w.y-camY,18,w.c||'#ff9a3a',.42*LF);if(!inPal)for(const w of PWL)if(vis(w.x,w.y))glow(w.x-camX,w.y-camY,18,w.c||'#ff9a3a',.42*LF);
if(ship.x-camX>-130&&ship.x-camX<VW+130)airshipLights('mid',ship.x-camX,ship.y-camY+Math.sin(t*.6)*2,1,.4);
for(const q of COIN)if(vis(q.x,q.y))glow(q.x-camX,q.y+(q.dz||0)-camY-2,6,'#ffd040',.35);

neonLights();districtLights();for(const c of CH)if(c.big&&vis(c.x,c.y))glow(c.x-camX,c.y-camY,14,'#ff6a20',.35);
cutOut(OLS,0,0,VW,VH,.62);lampLights();fireLights();hwLights();wildLights();if(onRd())roadCut();roadLight(VW,VH);frontCut();alleyLights()}
else{const b=inside;if(b===APT)aptLights();if(b.van)vanLights();if(b.party)partyLights(b);for(let k=0;k<b.fl.length;k++){const y0=(b.top+b.sr[k+1]+1)*T-camY;glow(b.x*T+b.w*T/2-camX,y0+10,b.w*T*.45,'#9a8cff',.34*Math.min(1,14/b.w));glowE(b.x*T+b.w*T/2-camX,y0,b.w*T*.5,12,'#38e8ff',.5);R(g,b.x*T+b.w*T/2-camX-8,y0,16,2,'#e8faff')}
cutOut(OLS,0,0,VW,VH,.4);for(const f of b.fx)if(f.t==='lamp'){rayGlow(f.x,f.y,52,'#a48cff',.62);glow(f.x-camX,f.y-camY,6,'#f0f4ff',.9)}else if(f.t==='fire'){rayGlow(f.x,f.y-8,60,'#ff8030',.62+.1*Math.sin(t*9));glow(f.x-camX,f.y-camY-6,12,'#ffe0a0',.7)}}
for(const q of P)if(q.add&&vis(q.x,q.y)){if(q.sk){drawSpark(q);continue}const k=Math.min(1,q.l/q.m);g.globalAlpha=Math.min(1,k*1.6);R(g,Math.round(q.x-camX),Math.round(q.y+(q.dz||0)-camY),1,1,q.c);if(q.gr){R(g,Math.round(q.x-camX)-1,Math.round(q.y+(q.dz||0)-camY),3,1,q.c);R(g,Math.round(q.x-camX),Math.round(q.y+(q.dz||0)-camY)-1,1,3,q.c);R(g,Math.round(q.x-camX),Math.round(q.y+(q.dz||0)-camY),1,1,'#ffffff')}g.globalAlpha=1;if(q.gr){glow(q.x-camX,q.y+(q.dz||0)-camY,q.gr+3,q.c,k);glow(q.x-camX,q.y+(q.dz||0)-camY,3,'#ffffff',.6*k);if((q.id=q.id||(Math.random()*4|0)+1)===1)glow(q.x-camX,q.y+(q.dz||0)-camY,30,q.c,.16*k)}else glow(q.x-camX,q.y+(q.dz||0)-camY,3,'#ff9a40',.5*k)}
jetpackLights();pickLights();
if(!inside)airLights();
flashLights();
slashLights();if(!AT)laserLights();for(const b of RIB)drawRib(b);for(const b of BUL)drawTracer(b);for(const b of FB)drawTracer(b);for(const b of EB)drawTracer(b);
for(const f of FL){const k=f.l/(f.hit?.05:.07),x=f.x-camX,y=f.y+(f.dz||0)-camY;
if(f.hit){glow(x,y,11,'#ff6a18',.55*k);glow(x,y,3,'#ffd8b0',.9*k)}
else drawFlash(f,x,y)}
g.globalAlpha=1;g=WG;

}
