// The lab on its mountain behind the redwood forest: concrete monoliths with thin lines of light. Keep the "//@" lines as they are.
//@ LBP new
const LBP={k:'#0d0d18',d:'#1d1e2e',c:'#2f3146',b:'#474a62',a:'#666a84',l:'#9498b2',w:'#f6f2ff',v:'#a66bff',u:'#6a35d8'},LBC=512,LBB=640,LBH=900,LBCH=new Map(),LBGL=[],LBTR=[];
//@ LBTR+1 new
// the last redwoods of the forest and the pines that dare up the slope
for(const [u,k] of [[5,1],[17,4],[29,0],[41,2],[56,5]])LBTR.push({x:LAB1*T-u*T,k,f:u%2});
//@ concX new
// raw concrete poured between boards: x, y = upper left. s = lighter or darker
function concX(c,x,y,w,h,s=0,o={}){x=Math.round(x);y=Math.round(y);w=Math.round(w);h=Math.round(h);const B=o.c||LBP.b,lift=o.lift||34,bay=o.bay||58;
for(let j=0;j<h;j+=3)for(let i=0;i<w;i+=2){const v=hsh(x+i>>2,y+j>>1,1101)%16,big=pn2((x+i)/60,(y+j)/44,1102),k=j/h;R(c,x+i,y+j,Math.min(2,w-i),Math.min(3,h-j),shade(B,s+(v<2?-5:v>13?5:0)+Math.round((big-.5)*16)-Math.round(k*(o.g??14))))}
for(let j=0;j<h;j+=6)for(let i=0;i<w;i+=bay){const v=hsh(x+i,y+j,1103)%5;if(v<2)R(c,x+i,y+j,Math.min(bay,w-i),1,shade(B,s-7-v*3))}
for(let j=lift;j<h;j+=lift){R(c,x,y+j,w,1,shade(B,s-24));R(c,x,y+j+1,w,1,shade(B,s+6));for(let i=bay/4;i<w-3;i+=bay/2){R(c,x+i,y+j-lift/2,2,2,shade(B,s-30));R(c,x+i,y+j-lift/2+2,2,1,shade(B,s+8))}}
for(let i=bay;i<w-4;i+=bay)R(c,x+i,y,1,h,shade(B,s-18));
for(let i=0;i<w/11;i++){const q=x+2+hsh(x,i,1104)%Math.max(1,w-5),z=14+hsh(y,i,1105)%Math.max(8,Math.min(90,h-6));c.globalAlpha=.22;R(c,q,y+1,1+i%3,Math.min(z,h-1),LBP.k);c.globalAlpha=1}
if(!o.raw){R(c,x,y,w,2,LBP.l);R(c,x,y,3,h,shade(B,s+26));R(c,x+w-4,y,4,h,shade(B,s-30))}}
//@ lineX new
// a line of light set into the concrete. x, y in the picture; f = the glow goes into the list with the same place on the map
function lineX(c,x,y,w,h,col=LBP.w,r=22,a=.42){R(c,x-1,y-1,w+2,h+2,LBP.k);R(c,x,y,w,h,col);const n=Math.max(1,Math.round(Math.max(w,h)/(r*1.5)));for(let i=0;i<n;i++)LBGL.push({x:x+(w>h?w*(i+.5)/n:w/2),h:LBH-y-(h>w?h*(i+.5)/n:h/2),rx:w>h?w/n*.8+8:r,ry:h>w?h/n*.8+8:r,c:col===LBP.w?'#d8c8ff':col,a})}
//@ LABA new
// the whole complex as one picture; its lower edge is the plateau, x = 0 is LBB pixels into the scene
let LABA=null;
//@ mkLab new
function mkLab(){if(LABA)return;const P=LBP;LABA=layer(1900,LBH,(c,W,H)=>{const Y=h=>H-h,shd=(x,h,w,n,a=.55)=>{for(let i=0;i<n;i++){c.globalAlpha=a*(1-i/n);R(c,x,Y(h)+i,w,1,P.k)}c.globalAlpha=1};
// far slabs in the mist
for(const [x,w,h] of [[330,70,520],[760,96,640],[1230,60,470],[1420,120,300]])for(let j=0;j<h;j+=2){const k=j/h;R(c,x,Y(h)+j,w,2,shade('#4a4a70',8-Math.round(k*18)));R(c,x,Y(h)+j,2,2,'#6c6c96')}for(const [x,h] of [[364,500],[806,620],[1259,450]])lineX(c,x,Y(h),1,h-250,P.v,14,.25);
// left: three leaning air shafts cut off at an angle
for(let k=0;k<3;k++){const x=40+k*74,w=52,h=176+k*34;concX(c,x,Y(h),w,h,-6+k*4,{bay:26});for(let i=0;i<w;i++){const z=Math.round(i*.7);c.clearRect(x+i,Y(h),1,z);R(c,x+i,Y(h)+z,1,3,P.l)}for(let j=0;j<9;j++){R(c,x+10,Y(h)+62+j*7,w-20,4,P.k);R(c,x+10,Y(h)+65+j*7,w-20,1,P.a)}lineX(c,x+w-9,Y(h)+66,1,h-90,P.v,12,.3)}
// the long low block with the glass hall
concX(c,250,Y(96),470,96,-10);R(c,262,Y(70),446,46,P.k);for(let i=0;i<440;i++){const v=i%44;for(let j=0;j<42;j++)if(j%2===0)R(c,265+i,Y(68)+j,1,2,shade('#3a2a6a',Math.round(j*.9)))}
for(let i=0;i<10;i++){const x=270+i*44;R(c,x+38,Y(68),3,42,P.k);R(c,x,Y(68),38,1,P.w);if(i%5===4){for(const q of [6,20]){R(c,x+q+2,Y(52),4,4,P.k);R(c,x+q,Y(48),8,12,'#dcd8f0');R(c,x+q+1,Y(36),6,10,P.k)}continue}R(c,x+9,Y(60),20,32,'#1a1438');R(c,x+10,Y(59),18,30,'#5a2cb0');for(let j=0;j<28;j+=2)R(c,x+11,Y(58)+j,16,1,j%6?'#8a4cf0':'#c89aff');R(c,x+13,Y(58),2,28,'#efe0ff');R(c,x+7,Y(62),24,3,P.a);R(c,x+7,Y(30),24,4,P.a);for(let j=0;j<4;j++)disc(c,x+15+hsh(i,j,1106)%9,Y(34+hsh(i,j,1107)%20),1,'#f4e8ff');LBGL.push({x:x+19,h:44,rx:26,ry:26,c:P.v,a:.5})}
lineX(c,250,Y(92),470,1,P.w,16,.3);
// the great cantilever: a slab of 420 on two fins, hanging free to the left
for(const x of [520,668]){for(let j=0;j<150;j++){const w=26+Math.round(j*.05);R(c,x+20-(w>>1),Y(246)+j,w,1,shade(P.c,8-(j%17===16?16:0)-(j>>4)));R(c,x+20-(w>>1),Y(246)+j,2,1,P.a)}}
concX(c,300,Y(330),540,86,8,{bay:90,lift:28});shd(300,244,540,26);R(c,300,Y(246),540,2,P.k);lineX(c,316,Y(251),508,1,P.w,26,.5);R(c,318,Y(304),420,13,P.k);for(let i=0;i<418;i++)R(c,319+i,Y(303),1,11,shade('#cdb8ff',(i%70<2?-140:0)-(hsh(i/35|0,1,1108)%3)*34));for(let i=0;i<6;i++)LBGL.push({x:354+i*70,h:298,rx:44,ry:16,c:'#b89aff',a:.36});for(const [i,z] of [[372,8],[455,9],[590,8]]){R(c,i,Y(301),3,3,P.k);R(c,i-1,Y(298),5,6,P.k)}
R(c,300,Y(330),1,84,P.w);LBGL.push({x:300,h:290,rx:14,ry:50,c:'#d8c8ff',a:.3});R(c,340,Y(352),60,22,P.c);R(c,340,Y(352),60,2,P.l);for(let i=0;i<5;i++)R(c,410+i*18,Y(336),12,6,P.d);R(c,368,Y(392),2,40,P.a);R(c,360,Y(384),18,2,P.a);BLKL.push({x:369,h:394});
// the monolith
{const x0=838,w=250,h=700;concX(c,x0,Y(h),w,h,2,{bay:125,lift:50,g:20});concX(c,x0+w-2,Y(h-46),56,h-46,-26,{bay:80,lift:50,g:12});for(let i=0;i<w;i++){const z=Math.round(i*.22);c.clearRect(x0+i,Y(h),1,z);R(c,x0+i,Y(h)+z,1,3,P.l)}
// one slit from the door to the top, and a square of light high up
R(c,x0+118,Y(620),14,620,P.k);for(let j=0;j<612;j++){R(c,x0+120,Y(618)+j,10,1,shade('#4a2a98',-Math.round(18*Math.sin(j*.03))));R(c,x0+123,Y(618)+j,4,1,'#c9a6ff');R(c,x0+124,Y(618)+j,2,1,P.w)}for(let i=0;i<13;i++)LBGL.push({x:x0+125,h:110+i*41,rx:46,ry:44,c:'#a87aff',a:.42});
for(const [q,hh] of [[24,560],[24,430],[176,500],[176,300]]){R(c,x0+q-2,Y(hh)-2,50,10,P.k);R(c,x0+q,Y(hh),46,5,hh===430?'#3a3a58':'#e6dcff');if(hh!==430)LBGL.push({x:x0+q+23,h:hh-2,rx:34,ry:14,c:'#d8c8ff',a:.34})}
// the mark of the Empire, cut into the stone
opSign(c,x0+62,Y(364),27,P.k,P.k);opSign(c,x0+61,Y(366),26,P.u,'#c9a6ff');LBGL.push({x:x0+62,h:366,rx:50,ry:42,c:P.v,a:.4});
// the gate: frames set one inside the other
for(let k=0;k<6;k++){const a=62-k*7,z=118-k*6;R(c,x0+125-a,Y(z),a*2,z,k%2?P.d:shade(P.c,k*3));R(c,x0+125-a,Y(z),a*2,1,k===5?P.w:P.a)}R(c,x0+98,Y(86),54,86,'#e8dcff');for(let j=0;j<84;j++)R(c,x0+100,Y(84)+j,50,1,shade('#d8c4ff',-Math.round(j*.9)));R(c,x0+124,Y(84),2,84,P.u);for(const q of [106,130]){R(c,x0+q,Y(64),14,40,shade('#b89af0',-20));R(c,x0+q,Y(64),14,1,P.w)}LBGL.push({x:x0+125,h:44,rx:74,ry:62,c:'#c8a8ff',a:.75});
BLKL.push({x:x0+4,h:h+4},{x:x0+w+50,h:h-40})}
// right: steps of stone going down to the forecourt
for(const [x,w,h,s] of [[1142,150,232,-4],[1292,120,164,4],[1412,96,104,-2]]){concX(c,x,Y(h),w,h,s,{bay:48});R(c,x+w-4,Y(h),4,h,P.d);lineX(c,x+12,Y(h-14),w-24,1,P.w,18,.36);for(let i=0;i<w-30;i+=22){const on=hsh(x+i,1,1109)%3;R(c,x+14+i,Y(h-34),7,h>120?58:30,P.k);if(on){R(c,x+15+i,Y(h-35),5,h>120?56:28,on>1?'#b48cff':'#e8e0ff');LBGL.push({x:x+17+i,h:h-34-(h>120?28:14),rx:13,ry:h>120?34:20,c:'#b89aff',a:.28})}}}
// a bridge from the monolith to the first step, dish and masts on the roofs
R(c,1086,Y(268),76,16,P.c);R(c,1086,Y(268),76,2,P.l);lineX(c,1088,Y(253),72,1,P.w,14,.35);for(let r=-15;r<=15;r++){const w=Math.sqrt(225-r*r);for(let i=0;i<w;i++)R(c,Math.round(1206-i*.6+r*.3),Math.round(Y(262)+r+i*.3),1,1,i<5?P.l:P.a)}R(c,1204,Y(250),4,18,P.a);for(const [x,h,z] of [[1330,164,44],[1372,164,26]]){R(c,x,Y(h+z),2,z,P.a);R(c,x-4,Y(h+z-8),10,1,P.a);BLKL.push({x:x+1,h:h+z+2})}
// pylons over the forecourt
for(let k=0;k<4;k++){const x=1560+k*84;for(let j=0;j<92;j++){const w=15-Math.round((92-j)*.04);R(c,x-(w>>1),Y(92)+j,w,1,shade(P.b,6-(j%31===30?20:0)));R(c,x-(w>>1),Y(92)+j,2,1,P.l);R(c,x+(w>>1)-3,Y(92)+j,3,1,P.c)}for(let i=0;i<13;i++)R(c,x-7+i,Y(92)+Math.round(i*.5)-2,1,3,P.l);lineX(c,x,Y(84),1,78,P.w,15,.42)}
// soot where stone meets ground
for(let i=0;i<W;i+=2){const v=4+hsh(i,1,1110)%8;c.globalAlpha=.35;R(c,i,H-v,2,v,P.k);c.globalAlpha=1}
// cut free: that dark foot only where something stands
{const D=c.getImageData(0,H-20,W,1).data;for(let i=0;i<W;i++)if(D[i*4+3]===0||D[i*4+3]<200)c.clearRect(i,H-14,1,14)}})}
//@ BLKL new
const BLKL=[];
//@ labFar new
// sky side: the white Olympics close by, their feet in cloud, the tops of the redwoods far below
function labFar(W,H){mkAlps();const h=GHs(camX+W/2),gs=GY*T-h-camY,S0=LAB0*T,u=clamp((h-340)/260,0,1),b0=Math.round(gs-6+u*20);wrapLay(ALP.A,.03,b0-58,S0-300,W);haze(b0-58,60,'150,130,200',.34,W,b0);wrapLay(ALP.B,.08,b0-14,S0-100,W);R(g,0,b0-14,W,Math.max(0,H-b0+14),'#3c3a66');haze(b0-10,56,'150,134,206',.5,W,H);
// a sea of cloud in three rows
for(let k=0;k<3;k++){const f=.12+k*.1,y=b0+10+k*17,c=['#7d72ae','#6a62a0','#57528e'][k];for(let i=Math.floor(camX*f/34)-1;i<(camX*f+W)/34+1;i++){const r=13+hsh(i,k,1111)%13+k*3,x=Math.round(i*34-camX*f+Math.sin(t*.1+i)*3),yy=y+hsh(i,k,1112)%9;disc(g,x,yy,r,c);disc(g,x-3,yy-4,r-6,shade(c,14))}R(g,0,y+8,W,Math.max(0,H-y),c)}
const y=b0+64+Math.round((1-u)*-16);wrapLay(ALP.D,.42,y+30,S0,W);if(y+30<H)R(g,0,y+30,W,H-y-30,'#152434')}
//@ labCols new
function labCols(c,X0,X1,hi){const rk=rockTile(),L=LAB0*T,P=LBP;
// the mountain itself behind the buildings, higher to the left
for(let x=X0;x<X1;x+=2){const u=x-L,y=gyA(x);if(u<0||u>LAB1*T-L)continue;const w=u<640?Math.round((70+250*Math.pow(1-u/640,1.3)+26*pn2(x/60,3,1113))*Math.min(1,(640-u)/170)):u>2640&&u<3560?Math.round(74*Math.sin((u-2640)/920*Math.PI)*(.6+.6*pn2(x/50,4,1113))):0;if(w>2){for(let yy=y-w;yy<y;){const o=((yy%256)+256)%256,n=Math.min(256-o,y-yy);c.drawImage(rk,((x%256)+256)%256,o,2,n,x,yy,2,n);yy+=n}for(let k=0;k<w;k+=3){const v=pn2((x+k*.6)/16,k/11,1114);if(v>.6)R(c,x,y-w+k,2,3,'#4a4872');if(pn2((x-k*.8)/22,k/16,1115)>.56+k/w*.3)R(c,x,y-w+k,2,3,k<w*.5?'#c9d4f6':'#8f9cd0')}R(c,x,y-w-1,2,3+hsh(x,1,1116)%4,'#e8eeff')}}
for(let x=X0-(X0%2);x<X1;x+=2){const u=x-L,y=gyA(x),h=k=>hsh(x>>1,k,1117);if(u<0||u>LAB1*T-L+40)continue;const wood=u>3540+(h(1)%80),court=u<2660,D=52;
if(wood){// needles and moss, snow in the hollows
R(c,x,y,2,hi-y,'#1c2a30');R(c,x,y-1-h(2)%3,2,5,h(3)%3?'#40604a':'#587a52');for(let k=0;k<50;k+=2){const v=hsh(x>>1,k>>1,1118)%9,s=pn2(x/30,k/8,1119)+(4160-u)/3000;R(c,x,y+3+k,2,2,s>.72?(v<5?'#b8c6ea':'#d8e2fb'):v<2?'#5c4a40':v<6?'#4a3b38':'#3a3034')}for(let k=0;k<12;k++)R(c,x,y+54+h(k+9)%150,2,2,k%2?'#2c4038':'#223430')}
else{// poured floor with inlaid light, then the wall down to the rock
const slope=!court,st=slope?((u/26)|0)%2:0;for(let k=0;k<D;k+=2){const v=hsh(x>>1,k,1120)%12,j=((u+k*.6)%72+72)%72<2||k%18===0;R(c,x,y+k,2,2,shade(slope?P.c:P.b,(j?-20:0)+(v<2?-6:v>9?6:0)+st*5-Math.round(k*.25)))}R(c,x,y,2,2,P.l);if(slope){if(u%26<2)R(c,x,y,2,D,shade(P.c,-18));R(c,x,y+6,2,1,u%52<34?P.w:P.d);R(c,x,y+46,2,1,u%52<34?P.v:P.d)}else{R(c,x,y+8,2,1,P.w);R(c,x,y+44,2,1,P.v);if(u>1960&&u<2560){for(let k=14;k<40;k+=2)R(c,x,y+k,2,2,hsh(x>>4,k,1121)%7===0?'#4a3f86':shade('#17142e',Math.round((40-k)*.5)));R(c,x,y+13,2,1,P.l);R(c,x,y+40,2,1,P.a)}}
R(c,x,y+D,2,5,P.a);R(c,x,y+D,2,1,P.l);R(c,x,y+D+5,2,4,P.k);const wh=court?66:34;for(let k=0;k<wh;k+=3){const v=hsh(x>>2,k,1122)%14;R(c,x,y+D+9+k,2,3,shade(P.c,(u%116<3?-18:0)+(k%22===0?-14:0)+(v<2?-5:v>11?5:0)-(k>>2)))}
for(let yy=y+D+9+wh;yy<hi;){const o=((yy%256)+256)%256,n=Math.min(256-o,hi-yy);c.drawImage(rk,((x%256)+256)%256,o,2,n,x,yy,2,n);yy+=n}for(let k=0;k<130;k+=2){const q=y+D+wh+10+k,v=pn2((x+k*1.5)/15,(k-x*.35)/15,1123);if(v>.6+k*.0014)R(c,x,q,2,2,v>.7?'#9aa6d6':'#6a70a6')}
// low wall on the climb
if(slope){const z=Math.max(2,Math.round((13+((u/130)|0)%2*4)*Math.min(1,(u-2660)/60,(3560-u)/60)));R(c,x,y-z,2,z,shade(P.b,((u%130)<3?-22:0)-4));R(c,x,y-z,2,2,P.l);if(u%130>30&&u%130<100)R(c,x,y-7,2,1,P.w)}}}
for(let x=X0-40-((X0-40)%2);x<X1+40;x+=2){const u=x-L;if(u>2700&&u<4140&&u%46===0){const f=(u-2700)/1440;if(hsh(u,1,1124)%10<3+f*7)pine(c,x+hsh(u,2,1124)%20,gyA(x)-(u<3540?10:0),24+f*46+hsh(u,3,1124)%22,'#29485a','#1e3648',f<.75)}}
for(let i=0;i<14;i++){const x=X0+hsh(X0,i,1125)%LBC,u=x-L;if(u>3560&&u<4160)fern(c,x,gyA(x)+4+hsh(i,X0,1126)%44,8+hsh(i,X0,1127)%8,'#2f5040','#5f8a5a')}}
//@ labGround new
function labGround(){mkLab();mkWild();for(const q of LBTR)if(LAB1*T-q.x>300)treeAt(q);R(g,0,Math.round(GY*T-GH(camX+VWz/2)+230-camY),VWz,VHz,'#14142a');const L=LAB0*T,X=Math.round(L+LBB-camX);
const dr=k=>{for(let i=Math.floor((camX-L)/LBC);L+i*LBC<camX+VWz;i++){if(i<0||L+i*LBC>=LAB1*T)continue;let q=LBCH.get(i);if(!q){const X0=L+i*LBC,X1=X0+LBC;let lo=1e9,hi=-1e9;for(let x=X0;x<=X1;x+=8){const y=gyA(x);lo=Math.min(lo,y);hi=Math.max(hi,y)}lo-=370;hi+=230;q={y:lo,c:layer(LBC,hi-lo,c=>{c.translate(-X0,-lo);labCols(c,X0,X1,hi)})};LBCH.set(i,q)}g.drawImage(q.c,Math.round(L+i*LBC-camX),q.y-camY)}};dr();
if(X<VWz&&X+LABA.width>0){const y=gyA(L+LBB+900)-camY;g.drawImage(LABA,X,y-LBH);
// the slit is mirrored in the basin, light runs up it
const u=(t*.16)%1;g.globalAlpha=.8;R(g,X+962,Math.round(y-20-u*590),2,16,'#ffffff');g.globalAlpha=.4;for(let k=0;k<4;k++){const x=L+1560+LBB-240+k*84-camX+Math.sin(t+k)*1;R(g,Math.round(L+LBB+1560+k*84-camX-(k<4?0:0)),y+15,1,24,'#d8c8ff')}g.globalAlpha=1}for(const q of LBTR)if(LAB1*T-q.x<=300)treeAt(q)}
//@ labLights new
function labLights(){if(curSec!==LABS||inside||!LABA)return;const L=LAB0*T+LBB,Y=gyA(L+900)-camY;for(const q of LBGL){const x=L+q.x-camX;if(x<-q.rx-10||x>VWz+q.rx+10)continue;glowE(x,Y-q.h,q.rx,q.ry,q.c,q.a*(.55+.45*LF))}
for(const q of BLKL){const x=L+q.x-camX;if(x>-30&&x<VWz+30&&(t*.7+q.x*.01)%2<1.1){glow(x,Y-q.h,15,'#ff4a6a',.8);R(g,Math.round(x),Math.round(Y-q.h),2,2,'#ffd0d8')}}
for(let u=30;u<3540;u+=60){const x=LAB0*T+u-camX;if(x<-60||x>VWz+60)continue;const y=gyA(LAB0*T+u)-camY;glowE(x,y+8,40,9,'#cbb8ff',.3);glowE(x,y+45,40,9,'#9a5cff',.36)}
glowE(L+963-camX,Y+24,150,26,'#b48cff',.55)}
