// Fronts and rooms of car dealer, workshop, office, gas station, tow yard, body shop, hospital, insurance, garage. Keep the "//@" lines as they are.
//@ shopDoor o1pdam
function shopDoor(X,b,G0,nc){const dX=X+b.d*T+1;R(m,dX-4,G0-34,22,34,'#0c0d18');R(m,dX-3,G0-33,20,33,nc);R(m,dX-2,G0-32,18,32,'#0c0d18');R(m,dX,G0-29,14,29,'#2a3250');R(m,dX,G0-29,14,1,'#5a6690');R(m,dX+7,G0-29,1,29,'#0c0d18');for(const q of [2,9]){R(m,dX+q,G0-24,3,9,'#9af0ff');R(m,dX+q,G0-24,3,2,'#ffffff')}R(m,dX+15,G0-17,2,4,'#2affc0');R(m,dX-4,G0-2,22,2,'#4c5474');neonL(dX+7,G0-18,22,26,nc,.5,0,{rf:1})}
//@ fDealer 1b7735s
function fDealer(b){const X=b.x*T,Y=b.top*T,Wp=b.w*T,G0=b.gy*T,cx=X+(Wp>>1),nc=b.nc='#38e8ff';R(m,X,Y,Wp,G0-Y,'#141629');for(let i=0;i<Wp;i+=32)R(m,X+i,Y,1,G0-Y,'#1e2140');
b.gl=[];for(let k=0;k<b.fl.length;k++){const y1=(b.top+b.sr[k])*T,y0=(b.top+b.sr[k+1]+1)*T;const L=k?[[8,Wp-16]]:[[8,b.d*T-22],[b.d*T+26,Wp-b.d*T-26-82]];for(const [a,w] of L){const x=X+a,h=y1-y0-(k?14:8),y=y0+6;R(m,x-2,y-2,w+4,h+4,'#4a5078');R(m,x,y,w,h,'#1b2446');for(let q=0;q<h;q++)R(m,x,y+q,w,1,shade('#141c3a',Math.round(q/h*26)));R(m,x,y+h-5,w,5,'#39426e');R(m,x,y+h-5,w,1,'#7a86c0');for(let q=14;q<w-8;q+=30){R(m,x+q,y+2,12,2,'#eef6ff');neonL(x+q+6,y+8,20,14,'#cfe6ff',.35)}b.gl.push({x,y,w,h,k})}
R(m,X-2,y0-10,Wp+4,8,'#0c0d18');R(m,X-2,y0-3,Wp+4,1,nc);neonL(cx,y0-2,Wp*.52,10,nc,.4)}
const s='LEMAN MOTORS',tw=pfw(s,3);R(m,cx-(tw>>1)-8,Y-30,tw+16,25,'#08080f');R(m,cx-(tw>>1)-8,Y-30,tw+16,1,'#8045ff');signW(s,cx-(tw>>1),Y-25,nc,3);neonL(cx,Y-17,tw*.6,24,nc,.65);for(const q of [-.4,.4])R(m,cx+tw*q|0,Y-5,2,5,'#3a3f58');
shopDoor(X,b,G0,nc);ptxt(m,'OUVERT',X+b.d*T+8-(pfw('OUVERT')>>1),G0-42,'#2affc0');R(m,X+Wp-3,Y,3,G0-Y,'#0c0d18');R(m,X,Y,3,G0-Y,'#0c0d18');ptxt(m,'LIVRAISON',DLX()-(pfw('LIVRAISON')>>1),G0-54,'#ffb03a')}
//@ fWork z8nndm
function fWork(b){facade(b);const X=b.x*T,Y=b.top*T,Wp=b.w*T,G0=b.gy*T,H=88,nc=b.nc='#ff9a2a';R(m,X,G0-H,Wp,H,'#262a3c');for(let x=X;x<X+Wp;x+=5)R(m,x,G0-H,1,H,x%10?'#1e2132':'#31364e');for(let y=G0-H;y<G0;y+=22)R(m,X,y,Wp,1,'#191b2a');
R(m,X-2,G0-H-4,Wp+4,5,'#0c0d18');for(let x=0;x<Wp;x+=12){R(m,X+x,G0-H-3,6,3,'#ffb03a')}const s='VOLTA TUNING',tw=pfw(s,2),sx=X+Wp-tw-14;R(m,sx-6,G0-H+8,tw+12,18,'#08080f');signW(s,sx,G0-H+12,nc,2);neonL(sx+tw/2,G0-H+17,tw*.6,18,nc,.6);
// window into the workshop, and what stands outside
const wx=X+b.d*T+30,ww=X+Wp-10-wx;R(m,wx-2,G0-50,ww+4,38,'#4a5078');R(m,wx,G0-48,ww,34,'#4a3a2a');for(let q=0;q<34;q++)R(m,wx,G0-48+q,ww,1,shade('#3a2c22',Math.round(q*.9)));R(m,wx+4,G0-47,ww-8,2,'#fff0cc');for(let i=0;i<6;i++){R(m,wx+6+i*8,G0-42,2,6+(i%3)*3,'#c8cce8');R(m,wx+5+i*8,G0-43,4,2,'#8a90b8')}R(m,wx+ww-22,G0-28,18,14,'#c0342a');for(let i=0;i<3;i++)R(m,wx+ww-21,G0-25+i*4,16,1,'#6a1812');for(let q=16;q<ww;q+=18)R(m,wx+q,G0-48,1,34,'#4a5078');neonL(wx+ww/2,G0-30,ww*.6,24,'#ffb860',.4);
for(const [x,n] of [[wx+4,3],[wx+18,2]])for(let i=0;i<n;i++){R(m,x,G0-5-i*5,13,5,'#0b0b12');R(m,x+1,G0-4-i*5,11,2,'#2a2a34');R(m,x+4,G0-4-i*5,5,1,'#5a5c70')}
shopDoor(X,b,G0,nc);ptxt(m,'ATELIER',WKX()-(pfw('ATELIER')>>1),G0-54,'#ffb03a')}
//@ fOffice kenfpi
function fOffice(b){facade(b);const X=b.x*T,Y=b.top*T,Wp=b.w*T,G0=b.gy*T,cx=X+(Wp>>1),nc=b.nc='#ffcc30',s='ROCHAT',s2='CONSTRUCTION';R(m,X+4,G0-78,Wp-8,30,'#08080f');for(let x=0;x<Wp-8;x+=8)for(let i=0;i<4;i++)R(m,X+4+x+i,G0-50+i,4,1,'#ffcc30');signW(s,cx-(pfw(s,2)>>1),G0-74,nc,2);ptxt(m,s2,cx-(pfw(s2)>>1),G0-60,'#ffffff');neonL(cx,G0-66,Wp*.55,24,nc,.55);
// tower crane on the roof
const mx=X+Wp-34,top=Y-86;for(let y=top;y<Y;y+=6){R(m,mx,y,1,6,'#c8961c');R(m,mx+7,y,1,6,'#ffcc30');for(let i=0;i<6;i++)R(m,mx+1+((y/6|0)%2?i:5-i),y+i,1,1,'#8a6410')}R(m,mx-4,Y-4,16,4,'#5a5f80');R(m,mx-2,top-10,12,10,'#2e3450');R(m,mx+3,top-8,6,5,'#9af0ff');
for(let x=mx-86;x<mx+34;x++){R(m,x,top-14,1,1,'#ffcc30');if(x<mx+30)R(m,x,top-19,1,1,'#c8961c');if((x-mx)%5===0)for(let i=0;i<5;i++)R(m,x+i,top-19+i,1,1,'#8a6410')}R(m,mx+3,top-32,1,18,'#ffcc30');for(let i=0;i<=60;i++)R(m,mx+3-i,top-32+Math.round(i*.22),1,1,'#4a4f70');for(let i=0;i<=28;i++)R(m,mx+3+i,top-32+Math.round(i*.46),1,1,'#4a4f70');R(m,mx+22,top-14,11,9,'#4a4f70');R(m,mx-64,top-14,1,40,'#5a5f80');R(m,mx-74,top+26,20,3,'#8a90b8');R(m,mx-86,top-16,2,2,'#ff3040');neonL(mx-85,top-15,8,8,'#ff3040',.8);neonL(mx+4,top-32,8,8,'#ff3040',.8)}
//@ GST c7lt3c
const GST=[],PUMPS=[],GASP=2,AVP=8,AVP2=8;
//@ inGas 1xxyqva
const inGas=x=>GST.some(q=>x>=q.x0-10&&x<=q.x1+10)||x>=TOWQ.x0-6&&x<=TOWQ.x1+6;
//@ gasSt zfikfe
function gasSt(p,w){const s=secOf(p*T);const q={s,x0:(p+10)*T+4,x1:(p+w)*T-4};q.b=put(p,10,[5],'shop','Leman Fuel',{f:fGas,style:'flat',b:{room:[rGas]}});q.b.gst=q;const n=q.x1-q.x0;for(const [i,u] of [[1,.3],[2,.74]])PUMPS.push({s,k:'car',n:i,x:Math.round(q.x0+n*u),q});GST.push(q)}
//@ pumpArt j87lc9
function pumpArt(x,G,n,air){R(m,x-10,G-3,20,3,'#8a94ca');R(m,x-10,G-3,20,1,'#c8d0f8');R(m,x-8,G-32,16,29,'#0c0d18');R(m,x-7,G-31,14,28,air?'#3a4a7a':'#d8def4');R(m,x-7,G-31,2,28,air?'#5a6cae':'#ffffff');R(m,x+5,G-31,2,28,air?'#263258':'#9aa4cc');R(m,x-7,G-36,14,5,'#0c0d18');R(m,x-6,G-35,12,3,air?'#ffc83a':'#2affc0');R(m,x-5,G-28,10,8,'#07120f');R(m,x-7,G-17,14,3,air?'#ffc83a':'#ff3fb4');ptxt(m,''+n,x-1,G-13,air?'#ffffff':'#23284a');R(m,x+7,G-27,3,5,'#23253b');neonL(x,G-33,18,10,air?'#ffc83a':'#2affc0',.45)}
//@ fGas iqt9fk
function fGas(b){const X=b.x*T,Y=b.top*T,Wp=b.w*T,G=b.gy*T,q=b.gst||{x0:X+Wp+4,x1:X+Wp+160},nc=b.nc='#2affc0';
// the shop: white panels, a big lit window, a coffee sign
R(m,X,Y,Wp,G-Y,'#2a3052');for(let x=0;x<Wp;x+=16)R(m,X+x,Y,1,G-Y,'#20264a');R(m,X-2,Y-6,Wp+4,20,'#e4e9fb');R(m,X-2,Y-6,Wp+4,1,'#ffffff');R(m,X-2,Y+11,Wp+4,3,nc);R(m,X-2,Y+14,Wp+4,1,'#0c0d18');{const s='LEMAN FUEL',w=pfw(s,2);ptxt(m,s,X+((Wp-w)>>1),Y-2,'#1a2a6a',2)}neonL(X+Wp/2,Y+12,Wp*.55,14,nc,.5);
const dl=b.d*T-6,dr=b.d*T+26;for(const [a,w] of [[8,dl-14],[dr,Wp-dr-8]]){const x=X+a;R(m,x-2,G-56,w+4,48,'#4a5078');R(m,x,G-54,w,44,'#ffe6b8');for(let i=0;i<44;i++)R(m,x,G-54+i,w,1,shade('#f0cf98',-Math.round(i*1.1)));for(let r=0;r<2;r++){R(m,x+2,G-32+r*14,w-4,2,'#7a5a4a');for(let i=0;i*6<w-10;i++){const h=5+hsh(i,r,401)%5;R(m,x+4+i*6,G-32+r*14-h,4,h,['#ff5a4a','#38a8e8','#2ac08a','#ffc83a','#c05ad8'][hsh(i,r,402)%5])}}for(let k=0;k<20;k++)R(m,x+w-6-(k>>1),G-52+k*2,3,2,'#fff6e0');neonL(x+w/2,G-30,w*.7,30,'#ffd8a0',.4)}
shopDoor(X,b,G,nc);ptxt(m,'COFFEE · SNACKS',X+10,G-64,'#ffb03a');ptxt(m,'24H',X+Wp-22,G-64,'#ff3fb4');BLK.push({x:X+12,y:Y-8});
// the forecourt behind the pumps: low wall, poster, air and water
const a=q.x0,z=q.x1,W=z-a;R(m,a,G-24,W,24,'#23284a');R(m,a,G-25,W,2,'#6a74aa');for(let x=a;x<z;x+=12)R(m,x,G-22,1,22,'#1b1f3c');R(m,a,G-6,W,1,nc);neonL(a+W/2,G-6,W*.5,8,nc,.3);
{const x=a+Math.round(W*.52)-17;R(m,x,G-50,34,30,'#0c0d18');R(m,x+1,G-49,32,28,'#141c40');ptxt(m,'SP 95',x+4,G-46,'#8ff0ff');ptxt(m,''+GASP,x+6,G-37,'#ffd040',2);ptxt(m,'GOLD/L',x+4,G-26,'#ffd98a');R(m,x+16,G-20,2,20,'#4a5078');neonL(x+17,G-36,24,20,'#ffd040',.35)}
for(const x of [a+4,z-9]){R(m,x,G-70,6,70,'#8a94ca');R(m,x,G-70,2,70,'#d8def4');R(m,x+5,G-70,1,70,'#4a5288');for(let k=0;k<3;k++){R(m,x,G-12+k*4,6,2,'#ffc83a')}}
// roof over the pumps
R(m,a-6,G-86,W+12,18,'#e4e9fb');R(m,a-6,G-86,W+12,1,'#ffffff');R(m,a-6,G-73,W+12,3,nc);R(m,a-6,G-70,W+12,2,'#0c0d18');{const s='LEMAN FUEL',w=pfw(s,W>130?2:1);ptxt(m,s,a+((W-w)>>1),G-83+(W>130?0:3),'#1a2a6a',W>130?2:1)}neonL(a+W/2,G-70,W*.5,8,nc,.4);
for(let x=a+18;x<z-20;x+=36){R(m,x,G-68,20,2,'#f8fcff');if(((x-a-18)/36)%2===1)LAMPS.push({x:x+10,y:G-58,c:'#5a7290'})}for(const p of PUMPS)if(p.q===q||p.q&&p.q.x0===a)pumpArt(p.x,G,p.n)}
//@ rGas 68a6wt
function rGas(c,b,by,fx){const W=b.w*T,y0=fr(c,b,by,b.fl[0],'#d0d8ee','#c2cbe6');R(c,T,by-3,W-2*T,3,'#5a6490');for(let x=T;x<W-T;x+=10)R(c,x,by-3,5,1,'#e8ecff');R(c,T,y0+10,W-2*T,3,'#2affc0');for(const x of [30,76,120]){R(c,x,y0+2,22,2,'#ffffff');if(x===30)fx.push({t:'lamp',x:x+11,y:y0+5})}
// fridge with drinks
R(c,20,by-50,34,47,'#1c2442');R(c,22,by-48,30,43,'#9ae0f8');for(let r=0;r<4;r++){R(c,22,by-38+r*11,30,1,'#4a78a0');for(let i=0;i<6;i++){const h=6+hsh(i,r,411)%3;R(c,23+i*5,by-38+r*11-h,3,h,['#ff4a5a','#2ac08a','#ffc83a','#3a78e8','#ffffff'][hsh(i,r,412)%5])}}R(c,36,by-48,1,43,'#1c2442');
// shelf with snacks
R(c,58,by-34,28,31,'#7a86b8');for(let r=0;r<3;r++){R(c,58,by-25+r*10,28,2,'#4a5688');for(let i=0;i<5;i++)R(c,60+i*5,by-31+r*10,4,6,['#ff8a3a','#c05ad8','#ffd040','#38a8e8','#e84a6a'][hsh(i,r,413)%5])}
// coffee and gas cans behind the counter
R(c,90,by-46,30,2,'#5a6490');R(c,92,by-58,10,12,'#2a2e4a');R(c,94,by-55,6,3,'#ff5a4a');R(c,96,by-50,2,4,'#e8d8c0');for(const x of [106,113]){R(c,x,by-53,6,7,'#e03a2a');R(c,x+1,by-55,3,2,'#ffc83a')}putCtr(c,94,by,fx,'gas','Checkout');ptxt(c,'CAISSE',98,by-68,'#1a2a6a')}
//@ TOWQ 49nkhh
const TOWQ={x0:0,x1:0,s:11};
//@ towSt 1lhmvqy
function towSt(p){TOWQ.x0=(p+9)*T+4;TOWQ.x1=(p+23)*T;TOWQ.b=put(p,9,[6],'shop','Ghost Towing',{f:fTow,style:'flat',b:{room:[rTow]}})}
//@ stripes 14i7k9y
function stripes(x,y,w,h){R(m,x,y,w,h,'#ffb03a');for(let i=0;i<w+h;i+=10)for(let k=0;k<h;k++){const a=Math.max(0,i-k),e=Math.min(w,i-k+5);if(e>a)R(m,x+a,y+k,e-a,1,'#16161c')}}
//@ fTow 1nzsfng
function fTow(b){const X=b.x*T,Y=b.top*T,Wp=b.w*T,G=b.gy*T,nc=b.nc='#ffb03a',q=TOWQ;R(m,X,Y,Wp,G-Y,'#2c2836');for(let y=Y;y<G;y+=8)R(m,X,y,Wp,1,'#221f2c');R(m,X-2,Y-4,Wp+4,5,'#4a4458');
R(m,X+4,Y+8,Wp-8,24,'#0b0b12');const s='TOWING',s2='GHOST · 24H';ptxt(m,s,X+((Wp-pfw(s,2))>>1),Y+11,'#ffb03a',2);ptxt(m,s2,X+((Wp-pfw(s2))>>1),Y+24,'#ffffff');neonL(X+Wp/2,Y+20,Wp*.5,20,nc,.5);stripes(X,G-46,Wp,4);
{const dl=b.d*T-6,dr=b.d*T+26;for(const [a,w] of [[8,dl-14],[dr,Wp-dr-8]])if(w>12){R(m,X+a-2,G-38,w+4,24,'#4a4458');R(m,X+a,G-36,w,20,'#ffd8a0');for(let i=0;i<w;i+=4)R(m,X+a+i,G-36,1,20,'#c89a60');neonL(X+a+w/2,G-26,w*.6,18,'#ffc070',.4)}}
shopDoor(X,b,G,nc);BLK.push({x:X+12,y:Y-6});
// the yard: back wall with a big sign, flood light, stacked tires
const a=q.x0,W=q.x1-a;R(m,a,G-62,W,62,'#1e2034');for(let x=a;x<a+W;x+=9)R(m,x,G-62,1,62,x%2?'#191b2c':'#262a42');R(m,a,G-64,W,3,'#4a5078');stripes(a,G-6,W,3);const z='TOW YARD';R(m,a+W/2-60,G-58,120,17,'#0b0b12');ptxt(m,z,a+((W-pfw(z,2))>>1),G-54,'#ff5a3a',2);neonL(a+W/2,G-50,90,20,'#ff5a3a',.45);
for(const x of [a+8,a+W-12]){R(m,x,G-92,3,92,'#5a5f80');R(m,x-6,G-94,15,4,'#e8f0ff');LAMPS.push({x:x+1,y:G-88,c:'#7a90b8'})}for(let r=0;r<3;r++)for(let i=0;i<3-r;i++){const x=a+W-46+i*13+r*6,y=G-11-r*5;R(m,x,y,12,5,'#0b0b12');R(m,x+1,y+1,10,2,'#2a2a34')}}
//@ rTow tilcwd
function rTow(c,b,by,fx){const W=b.w*T,y0=fr(c,b,by,b.fl[0],'#26222e','#2c2836');R(c,T,by-3,W-2*T,3,'#4a4458');R(c,34,y0+3,26,2,'#fff0cc');fx.push({t:'lamp',x:47,y:y0+6});
R(c,22,by-52,40,26,'#0b0b12');for(let i=0;i<8;i++)for(let k=0;k<4;k++){R(c,25+i*5,by-49+k*6,1,4,'#8a94c4');if(hsh(i,k,431)%2)R(c,25+i*5,by-46+k*6,2,3,['#ffd040','#ff5a4a','#38e8ff'][hsh(i,k,432)%3])}ptxt(c,'KEYS',34,by-60,'#ffb03a');
R(c,22,by-15,24,12,'#4a3a4a');R(c,22,by-24,4,21,'#5a4a5c');R(c,42,by-15,4,12,'#3a2c3a');putCtr(c,82,by,fx,'tow','Checkout');for(let i=0;i<60;i+=8)R(c,74+i,by-44,4,2,'#ffb03a');ptxt(c,'PAY HERE',84,by-54,'#ffffff')}
//@ fPro jm1zgu
function fPro(b){const X=b.x*T,Y=b.top*T,Wp=b.w*T,G=b.gy*T,nc=b.nc='#ff3fb4';R(m,X,Y,Wp,G-Y,'#181a30');for(let i=0;i<Wp;i+=13)R(m,X+i,Y,1,G-Y,'#22253f');for(let y=Y+20;y<G;y+=26)R(m,X,y,Wp,1,'#22253f');R(m,X-2,Y-5,Wp+4,6,'#c8d0f0');R(m,X-2,Y+1,Wp+4,2,nc);
const s='BODY SHOP',s2='LEMAN PRO',cx=X+(Wp>>1);R(m,X+10,Y+12,Wp-20,36,'#0a0a14');R(m,X+10,Y+12,Wp-20,1,'#38e8ff');R(m,X+10,Y+47,Wp-20,1,nc);ptxt(m,s,cx-(pfw(s,2)>>1),Y+17,'#ffffff',2);ptxt(m,s2,cx-(pfw(s2,2)>>1),Y+32,nc,2);neonL(cx,Y+30,Wp*.6,30,nc,.55);
// lit bay with a robot arm at work on a car
const dl=b.d*T-8,w=dl-12>70?dl-12:Wp-b.d*T-40,x=dl-12>70?X+8:X+b.d*T+30;R(m,x-2,G-54,w+4,46,'#4a5078');R(m,x,G-52,w,42,'#dfe8ff');for(let i=0;i<42;i++)R(m,x,G-52+i,w,1,shade('#dfe8ff',-i*2));R(m,x+10,G-14,w-20,2,'#8a94ca');const bx=x+(w>>1)-20;R(m,bx,G-22,42,7,'#ff3fb4');R(m,bx+9,G-28,22,6,'#1c2442');R(m,bx+4,G-17,7,5,'#0b0b12');R(m,bx+31,G-17,7,5,'#0b0b12');for(let i=0;i<12;i++)R(m,x+w-14-i,G-50+i,3,2,'#ffb03a');for(let i=0;i<10;i++)R(m,x+w-26+(i>>1),G-38+i,2,1,'#ff8a2a');neonL(x+w/2,G-30,w*.6,36,'#cfe0ff',.45);
shopDoor(X,b,G,nc);ptxt(m,'FULL RESTORE',X+10,G-64,'#38e8ff');BLK.push({x:X+16,y:Y-6})}
//@ rPro e2upfm
function rPro(c,b,by,fx){const W=b.w*T,y0=fr(c,b,by,b.fl[0],'#d4dcf2','#c8d2ec');R(c,T,by-3,W-2*T,3,'#5a6490');for(const x of [34,96,150]){R(c,x,y0+3,24,2,'#ffffff')}fx.push({t:'lamp',x:46,y:y0+6});R(c,T,by-46,W-2*T,2,'#ff3fb4');
R(c,26,by-9,74,3,'#8a94ca');R(c,40,by-6,4,6,'#5a6490');R(c,82,by-6,4,6,'#5a6490');(b.shc=b.shc||[]).push({id:'comete',x:b.x*T+63,y:b.top*T+by-9,yaw:0});R(c,104,by-60,5,60,'#ffb03a');R(c,104,by-60,1,60,'#ffe0a0');for(let i=0;i<22;i++)R(c,104-i,by-60+(i>>2),2,4,'#ffb03a');for(let i=0;i<14;i++)R(c,82+(i>>2),by-55+i,3,1,'#c87a1a');R(c,84,by-41,4,3,'#38e8ff');
for(let i=0;i<6;i++){R(c,112+i*6,y0+14,4,9,['#ff3fb4','#38e8ff','#ffd040','#2affc0','#ff5a4a','#8045ff'][i])}putCtr(c,132,by,fx,'pro','Body shop')}
//@ fHosp 4h9oac
function fHosp(b){const X=b.x*T,Y=b.top*T,Wp=b.w*T,G=b.gy*T,nc=b.nc='#38e8ff',cx=X+(Wp>>1);R(m,X,Y,Wp,G-Y,'#8892b8');for(let y=Y;y<G;y+=16)R(m,X,y,Wp,1,'#727ca4');for(let x=X;x<X+Wp;x+=32)R(m,x,Y,1,G-Y,'#7c86ae');R(m,X,Y,6,G-Y,'#667098');R(m,X+Wp-6,Y,6,G-Y,'#667098');R(m,X-3,Y-5,Wp+6,6,'#b4bee0');R(m,X-3,Y+1,Wp+6,2,'#ff3048');
// wards behind the windows, most of them lit
for(let k=1;k<b.fl.length;k++){const y=(b.top+b.sr[k])*T-50;for(let x=X+18,i=0;x<X+Wp-36;x+=42,i++){if(k===b.fl.length-1&&Math.abs(x+13-cx)<44)continue;const on=hsh(x,k,77)%10<7;R(m,x-2,y-2,30,30,'#8a96be');R(m,x,y,26,26,on?'#dff4ff':'#26324e');R(m,x+12,y,2,26,'#8a96be');if(on){R(m,x,y+16,26,10,'#a8d8e8');R(m,x+3,y+4,7,9,i%3?'#7ad0b8':'#ffffff');WINL.push({x:x+13,y:y+13,c:'#bfeaff'})}}}
// the red cross on the roof line
const cy=Y+30;R(m,cx-26,cy-22,52,46,'#0b0e1c');R(m,cx-25,cy-21,50,44,'#ffffff');R(m,cx-6,cy-17,12,36,'#ff2038');R(m,cx-18,cy-5,36,12,'#ff2038');neonL(cx,cy,52,50,'#ff3048',.6);
const s='HOSPITAL',w=pfw(s,3);R(m,cx-(w>>1)-10,G-90,w+20,25,'#0b0e1c');R(m,cx-(w>>1)-10,G-90,w+20,1,nc);R(m,cx-(w>>1)-10,G-66,w+20,1,'#ff3048');ptxt(m,s,cx-(w>>1),G-86,'#ffffff',3);neonL(cx,G-78,w*.7,24,'#bfeaff',.6);
const dl=b.d*T-10,dr=b.d*T+30;for(const [a,q] of [[14,dl-20],[dr,Wp-dr-14]]){R(m,X+a-2,G-50,q+4,38,'#8a96be');R(m,X+a,G-48,q,34,'#e4f6ff');for(let i=26;i<q;i+=28)R(m,X+a+i,G-48,2,34,'#8a96be');R(m,X+a,G-24,q,10,'#9ad0e0');neonL(X+a+q/2,G-32,q*.6,26,'#cfeeff',.42)}
ptxt(m,'EMERGENCY',X+20,G-62,'#d81830');ptxt(m,'RELEASE DESK',X+Wp-70,G-62,'#2a5a8a');shopDoor(X,b,G,nc);BLK.push({x:X+14,y:Y-6},{x:X+Wp-14,y:Y-6})}
//@ hBed 1bjqi36
function hBed(c,x,by,fx,i){R(c,x,by-11,46,4,'#f4f8ff');R(c,x,by-14,46,4,'#ffffff');R(c,x+13,by-15,33,5,i%2?'#7ac8d8':'#8ad0b8');R(c,x+2,by-17,10,4,'#ffffff');R(c,x-1,by-24,2,24,'#8a96be');R(c,x+45,by-17,2,17,'#8a96be');R(c,x+3,by-7,40,1,'#8a96be');for(const q of [3,41]){R(c,x+q,by-6,1,4,'#6a76a0');R(c,x+q-1,by-2,3,2,'#2a3048')}
R(c,x-9,by-46,1,46,'#8a96be');R(c,x-12,by-46,7,1,'#8a96be');R(c,x-13,by-45,4,8,'#bfeaff');R(c,x-13,by-41,4,4,'#ff8a9a');R(c,x+4,by-44,18,13,'#1a2238');R(c,x+5,by-43,16,11,'#0a1420');for(let q=0;q<14;q++)R(c,x+6+q,by-38+(q===5?-3:q===6?3:q===7?-1:0),1,1,'#2affa0');fx.push({t:'mon',x:x+13,y:by-38})}
//@ rHosp 827bzx
function rHosp(c,b,by,fx,furnish,k){const W=b.w*T,y0=fr(c,b,by,b.fl[k],'#dfe7f8','#d2dcf2');R(c,T,by-3,W-2*T,3,'#7a8ab4');for(let x=T;x<W-T;x+=12)R(c,x,by-3,6,3,'#8c9cc4');R(c,T,by-30,W-2*T,2,'#38c8d8');for(let x=T+22;x<W-T-24;x+=62){R(c,x,y0+3,26,2,'#ffffff');fx.push({t:'lamp',x:x+13,y:y0+6})}
if(k){const no=[b.lad(k)*T,(k+1<b.fl.length?b.lad(k+1):-9)*T];for(let x=T+22,i=0;x<W-T-54;x+=62,i++)if(!no.some(q=>q+18>x-14&&q<x+50))hBed(c,x,by,fx,i+k);return}
for(let i=0;i<2;i++)hBed(c,40+i*66,by,fx,i);R(c,154,y0+10,2,by-y0-10,'#8a96be');for(let y=y0+12;y<by-4;y+=1)if(y%3)R(c,150+Math.round(Math.sin(y*.25)),y,5,1,'#a8d8e0');
ptxt(c,'WARD 1',62,by-64,'#2a5a8a');ptxt(c,'RELEASE DESK',210,by-56,'#d81830');putCtr(c,218,by,fx,'hosp','Release desk');for(const x of [268,280]){R(c,x,by-8,10,2,'#38a0c0');R(c,x,by-17,2,10,'#38a0c0');R(c,x+1,by-6,1,6,'#6a76a0');R(c,x+8,by-6,1,6,'#6a76a0')}R(c,196,by-46,10,10,'#ffffff');R(c,200,by-45,2,8,'#ff2038');R(c,197,by-42,8,2,'#ff2038')}
//@ fIns t5ps
function fIns(b){const X=b.x*T,Y=b.top*T,Wp=b.w*T,G=b.gy*T,nc=b.nc='#ffcf5a',cx=X+(Wp>>1);R(m,X,Y,Wp,G-Y,'#22305a');for(let x=X;x<X+Wp;x+=11)R(m,x,Y,1,G-Y,'#1b2748');for(let y=Y+20;y<G;y+=30)R(m,X,y,Wp,1,'#31437a');R(m,X-2,Y-5,Wp+4,6,'#4a5a94');R(m,X-2,Y+1,Wp+4,2,nc);
for(let i=0;i<5;i++){const x=X+16+i*34;if(x+20>X+Wp-8)break;const y=G-5*T-46;R(m,x-1,y-1,22,28,'#0c1226');R(m,x,y,20,26,i%3===1?'#1a2442':'#ffe2a0');R(m,x+9,y,2,26,'#0c1226');if(i%3!==1)WINL.push({x:x+10,y:y+12,c:'#ffd890'})}
const s='SECOND LIFE',s2='INSURANCE',w=pfw(s,2);R(m,X+8,G-88,Wp-16,34,'#0a0e1e');R(m,X+8,G-88,Wp-16,1,nc);R(m,X+8,G-55,Wp-16,1,nc);ptxt(m,s,cx-(w>>1),G-84,'#ffffff',2);ptxt(m,s2,cx-(pfw(s2,2)>>1),G-70,nc,2);neonL(cx,G-72,Wp*.55,28,nc,.55);
// a shield in the window
const x=X+14,sh=x+22;R(m,x-2,G-48,48,36,'#4a5a94');R(m,x,G-46,44,32,'#ffe8b8');for(let i=0;i<22;i++){const h=i<12?11:Math.round(11*Math.sqrt(1-((i-12)/10)**2));R(m,sh-h,G-42+i,h*2,1,i<2?'#ffffff':'#2a6ad0')}R(m,sh-2,G-39,4,14,'#ffffff');R(m,sh-7,G-34,14,4,'#ffffff');neonL(sh,G-30,34,26,'#ffd890',.4);{const a=X+b.d*T+34,q=X+Wp-12-a;if(q>16){R(m,a-2,G-48,q+4,36,'#4a5a94');R(m,a,G-46,q,32,'#ffe8b8');R(m,a,G-24,q,10,'#8a6a4a');neonL(a+q/2,G-30,q*.7,24,'#ffd890',.4)}}shopDoor(X,b,G,nc)}
//@ rIns 1h2ujsm
function rIns(c,b,by,fx){const W=b.w*T,y0=fr(c,b,by,b.fl[0],'#2c3a66','#33447a');R(c,T,by-3,W-2*T,3,'#7a5a38');R(c,30,y0+3,26,2,'#fff0cc');fx.push({t:'lamp',x:43,y:y0+6});R(c,118,y0+3,26,2,'#fff0cc');fx.push({t:'lamp',x:131,y:y0+6});
// lockers full of other people's things
for(let i=0;i<3;i++)for(let k=0;k<3;k++){const x=20+i*13,y=by-62+k*13;R(c,x,y,12,12,'#4a5a94');R(c,x+1,y+1,10,10,(i+k)%3?'#1a2442':'#ffe2a0');if((i+k)%3)R(c,x+8,y+5,2,2,'#ffcf5a')}ptxt(c,'KEPT SAFE',20,by-20,'#ffcf5a');putCtr(c,60,by,fx,'ins','Insurance agent');R(c,120,by-12,18,3,'#8a6248');R(c,122,by-9,2,9,'#5a4030');R(c,134,by-9,2,9,'#5a4030');R(c,124,by-20,9,8,'#c8d4f8')}
//@ WKX 1y5vn9w
function WKX(){return (SEC[11].x0+47.6)*T}
//@ DLX t1rl4g
function DLX(){return (SEC[10].x0+104)*T+4}
//@ putCtr 1y74kr6
function putCtr(c,x,by,fx,d,n){fx.push({t:'ctr',x:x+16,y:by,d:[d],n})}
//@ rShow a9jdky
function rShow(c,b,by,fx,furnish,k){const W=b.w*T,y0=fr(c,b,by,b.fl[k],'#1c1f38','#20243f');R(c,T,by-5,W-2*T,5,'#2c3258');R(c,T,by-5,W-2*T,1,'#6a76b8');for(let x=T+10;x<W-T;x+=22)R(c,x,by-4,9,1,'#4a5590');R(c,T,y0,W-2*T,3,'#0e0f1e');for(let x=T+14;x<W-T-20;x+=44){R(c,x,y0+3,20,2,'#eef6ff');fx.push({t:'lamp',x:x+10,y:y0+6})}R(c,T,by-44,W-2*T,1,'#38e8ff');
if(!k){putCtr(c,132,by,fx,'cars','Sales');ptxt(c,'LEMAN MOTORS',236,by-62,'#38e8ff',2)}else{ptxt(c,'NEW & USED',W/2-40|0,by-58,'#ff3fb4')}
(b.shc=b.shc||[]).push(...(k?[['saleve',98],['taureau',190],['mistral',290]]:[['comete',72],['zero',286]]).map(([id,x],i)=>({id,x:b.x*T+x,y:b.top*T+by-3,yaw:i%2?200:340,spin:id==='zero'})));for(const [,x] of k?[[0,98],[0,190],[0,290]]:[[0,72],[0,286]]){R(c,x-36,by-3,72,3,'#3e4678');R(c,x-36,by-3,72,1,'#38e8ff')}}
//@ rWork m5wy7b
function rWork(c,b,by,fx){const W=b.w*T,y0=fr(c,b,by,b.fl[0],'#2a2624','#322d2a');R(c,T,by-3,W-2*T,3,'#4a4a56');for(let x=T;x<W-T;x+=12)R(c,x,by-3,6,1,'#ffb03a');for(let x=T+20;x<W-T-20;x+=70){R(c,x,y0+3,26,2,'#fff0cc');fx.push({t:'lamp',x:x+13,y:y0+6})}
// lift with a car up in the air
for(const x of [30,104]){R(c,x,by-66,6,66,'#c0342a');R(c,x,by-66,1,66,'#ff6a50');R(c,x-3,by-3,12,3,'#6a1812')}R(c,34,by-36,72,3,'#8a90b8');(b.shc=b.shc||[]).push({id:'saleve',x:b.x*T+70,y:b.top*T+by-37,yaw:0});
const tx=W-120;R(c,tx,by-58,64,30,'#4a5078');R(c,tx+1,by-57,62,28,'#30344e');for(let i=0;i<9;i++){R(c,tx+5+i*6,by-54,2,8+(i*5)%11,'#c8cce8');R(c,tx+4+i*6,by-55,4,3,i%3?'#8a90b8':'#ff9a2a')}for(let i=0;i<4;i++)for(let q=0;q<2;q++)disc(c,tx+8+i*15,by-20+q*12,6,'#0b0b12'),disc(c,tx+8+i*15,by-20+q*12,3,'#5a5c70');
R(c,W-50,by-26,30,26,'#c0342a');for(let i=0;i<5;i++){R(c,W-49,by-24+i*5,28,1,'#6a1812');R(c,W-38,by-22+i*5,6,1,'#ffd0c0')}putCtr(c,186,by,fx,'tune','Atelier');ptxt(c,'VOLTA',142,by-60,'#ff9a2a',2)}
//@ rOffice 1i6c8x4
function rOffice(c,b,by,fx){const W=b.w*T,y0=fr(c,b,by,b.fl[0],'#2c2e3e','#33364a');R(c,T,by-3,W-2*T,3,'#6a4a34');fx.push({t:'lamp',x:W>>1,y:y0+8});R(c,(W>>1)-8,y0+3,17,3,'#fff4d8');for(const x of [24,W-58]){R(c,x,by-56,34,24,'#e8ecff');R(c,x+1,by-55,32,22,'#1c4a8a');for(let i=0;i<3;i++)R(c,x+4,by-51+i*6,26,1,'#9ac8ff');R(c,x+8,by-52,1,17,'#9ac8ff');R(c,x+22,by-52,1,17,'#9ac8ff')}
R(c,W-54,by-12,32,3,'#8a6248');R(c,W-52,by-9,2,9,'#5a4030');R(c,W-26,by-9,2,9,'#5a4030');for(const [x,h] of [[0,8],[7,13],[15,6],[21,10]]){R(c,W-51+x,by-12-h,6,h,'#c8cce8');R(c,W-50+x,by-10-h,1,1,'#ffb03a')}putCtr(c,26,by,fx,'build','Quotes')}
//@ drawFronts tnaioo
function drawFronts(){if(inside||curSec!==10&&curSec!==11)return;for(const b of B){if(!b.shc||!b.gl||b.x*T-camX>VWz||(b.x+b.w)*T<camX)continue;for(const w of b.gl){g.save();g.beginPath();g.rect(Math.round(w.x-camX),Math.round(w.y-camY),w.w,w.h);g.clip();for(const q of b.shc){const k=q.y>w.y&&q.y<w.y+w.h+26;if(!k||q.x<w.x-10||q.x>w.x+w.w+10)continue;const X=clamp(q.x,w.x+32,w.x+w.w-32)-camX,Y=w.y+w.h-3-camY;glowE(X,Y,40,9,CARM[q.id].st.nc,.5);drawCar3({st:CARM[q.id].st,brk:0},q.spin?(t*22)%360:q.yaw,X,Y)}
g.globalAlpha=.1;for(let i=0;i<4;i++){const x=w.x+((i*97+30)%w.w)-camX;for(let q=0;q<w.h;q+=2)R(g,Math.round(x-q*.5),Math.round(w.y-camY+q),i%2?5:11,2,'#ffffff')}g.globalAlpha=1;g.restore()}}}
//@ DRVD 6fj1nq
const DRVD=[{s:3,x:GRX,k:'home'},{s:11,x:WKX(),k:'tune',n:'Volta Tuning'},{s:10,x:DLX(),k:'deal',n:'Leman Motors'}];
//@ gDoor 1hb34s5
const gDoor=()=>DRVD.find(d=>d.s===curSec)||DRVD[0],gdX=()=>gDoor().x;
//@ parkCar+1 1z0l4ns
PUMPS.push({s:13,k:'air',n:1,x:AED+104},{s:2,k:'air',n:1,x:1067*T});
//@ drawApron 218w4n
function drawApron(){for(const q of GST){if(q.s!==curSec||q.x1<camX-30||q.x0>camX+VWz+30)continue;const X=Math.round(q.x0-camX),W=q.x1-q.x0,Y=GY*T-camY;R(g,X-8,Y,W+16,24,'#2f3452');for(let x=0;x<W+16;x+=28)R(g,X-8+x,Y,1,22,'#262a46');R(g,X-8,Y+10,W+16,1,'#262a46');R(g,X-8,Y,W+16,1,'#565f8c');
for(let i=0;i<6;i++){R(g,X-12+i*2,Y+13+i,3,1,'#ffc83a');R(g,X+W+10-i*2,Y+13+i,3,1,'#ffc83a')}for(const p of PUMPS)if(p.q===q){const x=p.x-camX;for(const d of [-32,32])R(g,x+d,Y+3,2,16,'#ffc83a');R(g,x-32,Y+19,66,1,'#8a7430')}for(let x=8;x<W;x+=44)for(let i=0;i<4;i++)R(g,X+x+i,Y+20-i,8-i*2>0?8-i*2:1,1,'#8f96c8')}}
//@ drawPumps 6wex7w
function drawPumps(){for(const p of PUMPS){if(p.s!==curSec||p.x<camX-60||p.x>camX+VWz+60)continue;const X=Math.round(p.x-camX),Y=GY*T-camY,F=FILL&&FILL.p===p?FILL:null,hx=X+9,hy=Y-25;if(F){ptxt(g,(''+F.paid).slice(-3),X-4,Y-27,'#2affc0');const car=F.k==='car',ex=car?capX()-camX:plane.x-camX-plane.dir*2,ey=car?roadTop(CAR.x)+CAR.ly-15-camY:plane.y-camY+2,n=26;let px=hx,py=hy;const sag=18;for(let i=1;i<=n;i++){const k=i/n,x=Math.round(hx+(ex-hx)*k),y=Math.round(hy+(ey-hy)*k+Math.sin(k*Math.PI)*sag);const s=Math.max(Math.abs(x-px),Math.abs(y-py),1);for(let j=0;j<s;j++){const q=j/s;R(g,Math.round(px+(x-px)*q),Math.round(py+(y-py)*q),2,2,((i+t*9)|0)%5===0&&F.t>.5?'#2affc0':'#0c0d18')}px=x;py=y}R(g,Math.round(ex)-2,Math.round(ey)-2,5,4,'#c8d0f8');R(g,Math.round(ex)-1,Math.round(ey)+1,2,3,'#e03a2a');glow(X,Y-24,16,'#2affc0',.6)}
else{ptxt(g,(t*1.2|0)%2?'--':p.k==='car'?''+GASP:''+AVP,X-3,Y-27,'#2a9a78');for(let i=0;i<=12;i++){const k=i/12;R(g,Math.round(hx+Math.sin(k*Math.PI)*5),Math.round(hy+k*15),1,2,'#0c0d18')}R(g,hx-1,hy,3,4,'#e03a2a')}}}
//@ GRW g8jrwj
const GRW=66,GRH=38;
//@ drawGarage 1kjg0s7
function drawGarage(){drawFronts();if(inside||!DRVD.some(d=>d.s===curSec)||Math.abs(gdX()-camX-VWz/2)>VWz/2+60)return;const X=Math.round(gdX()-camX)-GRW/2,Y=GY*T-camY;R(g,X,Y-GRH,GRW,GRH,'#0b0b14');
R(g,X+7,Y-GRH+4,GRW-14,GRH-11,'#232538');R(g,X+7,Y-GRH+4,GRW-14,1,'#34375a');R(g,X+14,Y-GRH+6,GRW-28,2,'#d8f4ff');for(let i=0;i<4;i++)R(g,X+12+i*11,Y-20,8,8,i%2?'#2c3050':'#1a1c2e');R(g,X+7,Y-7,GRW-14,7,'#1c1d2c');for(let i=0;i<7;i++){R(g,X+i,Y-i-1,1,1,'#34375a');R(g,X+GRW-1-i,Y-i-1,1,1,'#34375a')}
const h=Math.round((GRH-3)*(1-GDO));for(let y=0;y<h;y++){const v=(y+Math.round(GDO*(GRH-3)))%5;R(g,X,Y-GRH+y,GRW,1,v===0?'#1b1c2c':v===1?'#565b84':'#3a3d5e')}if(h>4){R(g,X,Y-GRH+h-2,GRW,2,'#ffb03a');for(let i=0;i<GRW;i+=8)R(g,X+i,Y-GRH+h-2,4,2,'#16161c')}
R(g,X-4,Y-GRH-1,4,GRH+1,'#4a3aa0');R(g,X+GRW,Y-GRH-1,4,GRH+1,'#4a3aa0');R(g,X-4,Y-GRH-4,GRW+8,4,'#7a5cff');const on=GDO>.03&&(t*3|0)%2;R(g,X+GRW+1,Y-GRH-8,3,3,on?'#ffb03a':'#5a4020')}
//@ homeFront 1xj783w
function homeFront(b){slum(b,1);const X=b.x*T,G=GY*T,W=b.w*T;R(m,X+2,G-58,W-4,58,'#1d1a2b');for(let y=G-56;y<G;y+=7)for(let x=X+2+((y/7|0)%2)*7;x<X+W-3;x+=14)R(m,x,y,Math.min(13,X+W-3-x),6,hsh(x,y,154)%4?'#242036':'#2b2640');R(m,X,G-61,W,3,'#4a3aa0');R(m,X,G-61,W,1,'#8045ff');neonL(X+W/2,G-60,W/2,14,'#8045ff',.4);
ptxt(m,'GARAGE',GRX-12,G-53,'#ffb03a');ptxt(m,'RUE DE BERNE 13'.slice(12),AX+16,G-34,'#8ff0ff');R(m,X+W-16,G-40,9,14,'#141014');R(m,X+W-15,G-39,7,12,'#2e3150');for(let i=0;i<3;i++)R(m,X+W-14,G-37+i*3,5,1,'#8ff0ff')}
