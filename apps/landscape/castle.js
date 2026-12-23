// The castle: rooms, front, lights. Keep the "//@" lines as they are.
//@ COV oga5ji
const COV=document.createElement('canvas');
//@ COV+1 1mrjkif
COV.width=OW*T;
//@ COV+2 1cadisd
COV.height=(MH-GY-1)*T;
//@ COV+3 1vp0w1b
{const c=COV.getContext('2d');
for(let y=GY+1;y<MH;y++)for(let x=0;x<OW;x++){if(isGorge(x)||O(x,y)===QUAY)continue;const X=x*T,Y=(y-GY-1)*T,base=y===MH-1?'#14151c':y===GY+1?'#23253b':y>GY+11?'#1f2032':'#2c2e49';R(c,X,Y,T,T,base);
for(let i=0;i<5;i++)R(c,X+hsh(x,y,i+30)%14,Y+hsh(x,y,i+35)%14,2,2,i%2?shade(base,14):shade(base,-14));if(hsh(x,y,40)%11===0)R(c,X+4,Y+6,5,3,shade(base,-24))}}
//@ ROYAL+1 1ghlh3v
// the plaza under the Space Needle: glass hall, pools, trees, the monorail stop
{const G=GY*T,X0=214*T,X1=251*T,P={w:'#d5dbf2',a:'#a8b0d6',b:'#7880aa',c:'#4d5480',d:'#2c3154',k:'#0d0f1c'},cy='#38e8ff';
R(m,X0-16,G-3,X1-X0+32,3,P.b);R(m,X0-16,G-3,X1-X0+32,1,P.w);for(let x=X0-16;x<X1+16;x+=22)R(m,x,G-2,1,2,P.c);
// monorail: beam on slim Y posts, a stop with a train, going on into the next house
{const y=G-92,x0=241*T;for(const x of [x0+4,x0+94]){R(m,x,y+12,8,G-y-15,P.b);R(m,x,y+12,2,G-y-15,P.w);R(m,x+6,y+12,2,G-y-15,P.c);for(let i=0;i<14;i++){R(m,x-i,y+22-i,4,1,P.a);R(m,x+4+i,y+22-i,4,1,P.b)}}
R(m,x0-34,y,12*T+24,10,P.b);R(m,x0-34,y,12*T+24,2,P.w);R(m,x0-34,y+9,12*T+24,2,P.k);for(let x=x0-30;x<252*T;x+=26)R(m,x,y+3,1,5,P.c);R(m,x0-30,y+7,12*T+18,1,cy);neonL(x0+60,y+8,100,10,cy,.35);
for(let i=0;i<150;i++){const e=i<26?Math.round(24*Math.pow(1-i/26,1.6)):0;R(m,x0-24+i,y-30+e,1,30-e,i<26?'#e8ecfb':i%50<2?P.c:P.w)}R(m,x0-6,y-24,132,10,P.k);for(let i=0;i<7;i++){R(m,x0-2+i*18,y-23,15,8,i%3===1?'#ffd890':'#8ae8ff');R(m,x0-2+i*18,y-23,15,2,'#ffffff');WINL.push({x:x0+6+i*18,y:y-19,c:i%3===1?'#ffb050':'#38e8ff'})}R(m,x0-20,y-9,146,2,cy);R(m,x0-24,y-3,150,3,P.c);neonL(x0+50,y-8,90,14,cy,.3);
R(m,x0-10,y-52,11*T+2,4,P.a);R(m,x0-10,y-52,11*T+2,1,'#ffffff');R(m,x0-10,y-48,11*T+2,1,cy);for(const x of [x0+20,x0+118])R(m,x,y-48,2,18,P.a);ptxt(m,'Monorail',x0+50,y-45,'#ffffff');for(let i=0;i<9;i++)R(m,x0+128+i*4,G-3-(i+1)*10,4,(i+1)*10,i%2?P.c:P.b),R(m,x0+128+i*4,G-3-(i+1)*10,4,1,P.w)}
// glass hall at the foot
{const x0=224*T+6,w=16*T+4,h=50;for(let i=0;i<w;i++){const u=Math.abs(i-w/2)/(w/2),top=Math.round(h*(1-.5*u*u*u));R(m,x0+i,G-3-top,1,top,i%22<2?P.w:'#1d3352');if(i%22>=2){for(let y=8;y<top;y+=12)R(m,x0+i,G-3-top+y,1,1,'#4a7aa8');if((i+3)%22<9)R(m,x0+i,G-3-(top*.55|0),1,(top*.55|0),'#2a5a80')}R(m,x0+i,G-3-top,1,2,'#ffffff')}for(let i=0;i<9;i++){R(m,x0+14+i*28,G-22,3,12,'#ffd890');WINL.push({x:x0+15+i*28,y:G-16,c:'#ffb050'})}neonL(x0+w/2,G-24,w*.55,36,'#38a8ff',.4)}
// pools with thin fountains of light
for(const [x0,w] of [[215*T,58],[219*T+6,58]]){R(m,x0,G-7,w,5,P.a);R(m,x0,G-7,w,1,'#ffffff');R(m,x0+2,G-6,w-4,3,'#1a6a90');for(let i=0;i<5;i++){const x=x0+7+i*11,q=9+hsh(i,x0,921)%9;R(m,x,G-7-q,1,q,'#8ae8ff');R(m,x-1,G-7-q,3,1,'#ffffff')}neonL(x0+w/2,G-12,w*.6,16,cy,.45)}
// trees in white rings, with pink leaves of light
for(const x of [216*T+4,222*T+8,239*T+4]){R(m,x-9,G-8,20,6,P.a);R(m,x-9,G-8,20,1,'#ffffff');for(let i=0;i<30;i++)R(m,x+Math.round(Math.sin(i*.2)*1.6),G-9-i,2,1,i%5?'#4a3a58':'#6a5678');for(let i=0;i<46;i++){const a=hsh(i,x,922)%628/100,q=(hsh(i,x,923)%100)/100*15,X=Math.round(x+Math.cos(a)*q*1.25),Y=Math.round(G-46+Math.sin(a)*q*.8);R(m,X-1,Y,4,3,['#a83a80','#d2609e','#7a2c68'][i%3]);if(i%4===0)R(m,X,Y,2,1,'#ffb8dc')}neonL(x,G-46,24,18,'#ff5ab0',.25)}
// light posts
for(const x of [218*T+10,247*T]){for(let i=0;i<54;i++)R(m,x+(i>40?Math.round((i-40)*(i-40)*.05):0),G-4-i,2,1,i%9?P.a:P.b);R(m,x+8,G-58,11,2,P.w);R(m,x+9,G-56,9,1,'#e8fbff');LAMPS.push({x:x+13,y:G-55})}}
//@ PAL0 1ytehuy
const PAL0=214,PAL1=250,PWL=[];
//@ FAC 8qtvww
const FAC=document.createElement('canvas');
//@ FAC+1 1qjv0na
FAC.width=320;
//@ FAC+2 49p17u
FAC.height=632;
//@ FAC+3 1wzv09z
// the Space Needle. x = 160 is the middle, the street is at the lower edge, h(y) counts up from there. Its deck lies at 432
{const f=FAC.getContext('2d'),C=160,P={w:'#eef1ff',a:'#c3cae8',b:'#8f97c2',c:'#5f6794',d:'#363c64',k:'#0e101e'},cy='#38e8ff',at=(h,x0,x1,col,t0=1)=>R(f,Math.round(C+x0),FAC.height-h-t0,Math.round(x1-x0),t0,col),hw=h=>h<270?12+44*Math.pow((270-h)/270,1.75):12+34*Math.pow((h-270)/145,2);
// shaft with the lift rail and the ladder
for(let h=0;h<416;h++){at(h,-10,10,h%18<1?P.k:'#232849');at(h,-10,-8,P.c);at(h,8,10,P.k);at(h,-6,-4,'#3d6a94');if(h%6<1)at(h,-4,6,'#7c88b8');at(h,-5,-4,'#8ac8e8');at(h,5,6,'#5a78a0')}
// the middle leg behind, then the two outer pairs, each of two beams tied together
for(let h=0;h<414;h++){const w=hw(h);for(const k of [-1,1]){const x=k*w,i=k*Math.max(9,w*.52);at(h,x-3,x+4,k<0?P.a:P.b);at(h,x-3,x-1,k<0?P.w:P.a);at(h,x+2,x+4,P.c);if(w>20){at(h,i-2,i+2,P.c);at(h,i-2,i-1,P.b)}
if(h%27<3){const l=Math.min(x,k*10),q=Math.max(x,k*10);at(h,l,q,h%27===2?P.w:P.b)}else if(w>17&&h<250){const u=(h%27)/27,l=k*(10+(w-10)*((h/27|0)%2?u:1-u));at(h,l-1,l+1,P.d)}}}
for(let h=40;h<400;h+=54)for(const k of [-1,1])at(h,k*hw(h)-1,k*hw(h)+1,cy,8);
// low ring with rooms
for(let h=66;h<92;h++){const u=(h-66)/26,w=h<74?30+34*(h-66)/8:h<86?64:64-(h-86)*5;at(h,-w,w,h<74?(h%2?P.c:P.b):h<86?P.k:P.a);if(h<74)at(h,-w,-w*.4,P.b)}for(let i=-60;i<58;i+=9)at(75,i,i+7,(i+60)%4?'#ffd890':'#8ae8ff',10);at(86,-66,66,P.w,2);at(73,-66,66,cy);
// foot plates
for(const k of [-1,1]){at(0,k*56-12,k*56+12,P.c,8);at(8,k*56-12,k*56+12,P.w)}
// dish: ribs under the deck, the bright rim, the walkway
for(let h=392;h<418;h++){const w=22+84*Math.pow((h-392)/26,.8);at(h,-w,w,P.d);for(let i=-9;i<=9;i++){const x=i/9*w;at(h,x-1,x+1,i<-2?P.a:i<4?P.b:P.c)}}
for(let h=416;h<432;h++){const w=h<421?108+(h-416)*2.4:h<428?120:119;at(h,-w,w,h<420?P.c:h<427?P.b:P.a);at(h,-w,-w*.35,h<420?P.b:h<427?P.a:P.w)}at(422,-119,119,P.k,3);at(423,-117,117,'#c8fbff');at(431,-120,120,'#ffffff');for(let i=-114;i<114;i+=12)at(427,i,i+5,P.c,2);
at(416,-4,8,'#232849',16);for(let h=416;h<432;h+=4)at(h,-6,8,'#7c88b8');
// room on the deck with a ring of windows, open walk around it
at(432,-66,66,P.k,42);for(let i=-64;i<62;i+=16){at(438,i,i+14,'#1f4468',30);at(438,i,i+14,'#ffcf8a',9);at(447,i,i+14,'#8a6a68',2);at(464,i+1,i+5,'#5a9ac8',3);at(436,i-1,i+15,P.b)}at(432,-8,8,P.d,34);at(432,-6,6,'#8ae8ff',30);at(432,-1,1,P.k,30);
for(let i=-116;i<=116;i+=8){at(432,i,i+1,P.b,17)}at(448,-118,119,P.w,2);at(440,-118,119,P.b);
for(const k of [-1,1])for(let h=432;h<476;h++){const x=k*(104-(h-432)*.35);at(h,x-1,x+2,h%9?P.b:P.w)}
// roof: flat rim, light ring, stepped crown
for(let h=474;h<486;h++){const w=h<478?96+(h-474)*2:104-(h-478)*2.5;at(h,-w,w,h<476?P.c:P.a);at(h,-w,-w*.3,h<476?P.b:P.w)}at(476,-102,102,cy);
for(let h=486;h<506;h++){const w=82*Math.pow(1-(h-486)/20,1.4)+14;at(h,-w,w,(h-486)%5===4?P.c:P.b);at(h,-w,-w*.25,(h-486)%5===4?P.b:P.a)}
at(506,-14,14,P.a,9);at(508,-12,12,'#8ae8ff',3);at(515,-16,16,P.w,2);
// mast with rings
for(let h=517;h<628;h++){const w=h<545?5-(h-517)*.09:h<590?2:1;at(h,-w,w,P.b);at(h,-w,-w+1,P.w)}for(const [h,w] of [[528,9],[545,7],[560,6],[575,5],[590,4]]){at(h,-w,w,P.w,2);at(h-1,-w,w,cy)}at(628,-1,1,'#ff5a6a',3);
const wy=h=>GY*T-h,X=232*T+8;for(let i=-100;i<=100;i+=40){neonL(X+i,wy(423),32,14,cy,.5);neonL(X+i,wy(476),30,11,cy,.4)}neonL(X,wy(450),80,24,'#ffb050',.4);neonL(X,wy(80),76,16,'#ffb050',.35);for(let h=60;h<400;h+=54)for(const k of [-1,1])neonL(X+k*hw(h),wy(h-14),11,16,cy,.4);for(const h of [528,560,590])neonL(X,wy(h),14,8,cy,.5);BLK.push({x:X,y:wy(630)})}
//@ palIn 1s6gtwa
// nobody can go inside any more: the Needle is climbed from outside
function palIn(x,y){return false}
//@ palIn+1 1ohwt0u
for(let i=0;i<PWL.length;i++)PWL[i].c='#38a8ff';
//@ palIn+2 1xw3uv2

//@ drawPalFacade pv3j7s
function drawPalFacade(VW){if(inside)return;const X=232*T+8-160-camX,Y=GY*T-FAC.height-camY;if(X>VW+20||X+FAC.width<-20)return;g.drawImage(FAC,Math.round(X),Math.round(Y));drawPalaceFX()}
//@ drawPalFacade+1 107693d
for(const l of LAMPS)if(palIn(l.x,(l.fy||l.y)-4))l.pal=1;
//@ drawPalaceFX 180hn1w
// the lift of the Needle on its way up and down
function drawPalaceFX(){const X=Math.round(232*T+8-camX),u=(t*.035)%2,k=smooth01(clamp((u<1?u:2-u)*1.25-.12,0,1)),Y=Math.round(GY*T-46-k*338-camY);R(g,X-9,Y,18,24,'#0e101e');R(g,X-8,Y+1,16,22,'#ffd890');R(g,X-8,Y+1,16,3,'#ffffff');R(g,X-1,Y+4,1,19,'#0e101e');R(g,X-8,Y+17,16,6,'#c08a50');R(g,X-10,Y+23,20,2,'#eef1ff')}
