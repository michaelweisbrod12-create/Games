// Time of day, sky colors, sun and moon, storm, rain, lightning. Keep the "//@" lines as they are.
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
