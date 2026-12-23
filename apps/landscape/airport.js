// The airport. Keep the "//@" lines as they are.
//@ airFront 1yb5gqt
function airFront(){const G=GY*T,X0=(SEC[12].x0+68)*T,W=61*T,H=87,cx=AEP,hw=42,D=150,vy=G-30,ph=74;
// control tower behind it
{const x=X0+W-150;R(m,x,G-250,26,130,'#23284a');R(m,x,G-250,4,130,'#39406c');R(m,x+20,G-250,6,130,'#191d38');for(let y=G-240;y<G-H;y+=14)R(m,x+11,y,4,7,y%28?'#38e8ff':'#16304a');R(m,x-16,G-258,58,8,'#39406c');R(m,x-16,G-258,58,1,'#6a74aa');for(let i=0;i<20;i++){const e=20+Math.round(i*.35);R(m,x+13-e,G-259-i,e*2,1,i<3?'#4a5288':'#1c4a66')}for(let i=0;i<7;i++)R(m,x-12+i*8,G-278,1,20,'#0e1c30');R(m,x-9,G-275,30,2,'#5ad8ff');R(m,x-16,G-284,58,6,'#2c3258');R(m,x-16,G-285,58,1,'#7a84ba');R(m,x+12,G-312,2,28,'#4a5288');R(m,x+4,G-300,18,1,'#4a5288');neonL(x+13,G-268,46,20,'#38e8ff',.5);LAMPS.push({x:x+13,y:G-313,c:'#ff3050',fy:-999})}
// tail fins of the planes on the other side
for(const [q,c,s] of [[150,'#c02a5a',1],[238,'#2a7a9a',1],[640,'#8045ff',-1]]){const x=X0+q;for(let i=0;i<34;i++){const w=30-Math.round(i*.55);R(m,s>0?x+Math.round(i*.8):x-Math.round(i*.8)-w,G-H-8-i,w,1,i>10&&i<16?'#e8ecff':i%9===0?shade(c,-14):c)}}
// glass front
R(m,X0,G-H,W,H,'#1b2140');for(let i=0;i*32<W;i++){const x=X0+i*32;for(let r=0;r<3;r++){const y=G-H+12+r*24,v=hsh(i,r,301)%7,c=r===2?(v<5?'#ffdca0':'#7ac8e8'):v<3?'#3a6a92':v<5?'#2c5278':'#8fd8f0';R(m,x+2,y,28,22,c);R(m,x+2,y,28,2,shade(c,24));for(let k=0;k<9;k++)R(m,x+5+k,y+16-k*2,3,2,shade(c,14));if(r===2){R(m,x+2,y+18,28,4,shade(c,-46));if(v<4){const px=x+6+hsh(i,r,302)%16;R(m,px,y+8,4,12,'#2a2440');R(m,px+1,y+5,3,3,'#3a2c3c')}}}}
for(let x=X0;x<=X0+W-4;x+=128){R(m,x,G-H,6,H,'#4a5288');R(m,x,G-H,2,H,'#7a84ba');R(m,x-2,G-6,10,6,'#2c3258')}
R(m,X0,G-4,W,4,'#2c3258');R(m,X0,G-4,W,1,'#5a64a0');
// the wing-shaped roof
for(let x=-26;x<W+26;x+=2){const u=(x+26)/(W+52),l=Math.round(18*Math.sin(u*Math.PI)+6*u);R(m,X0+x,G-H-6-l,2,18+l,'#39406c');R(m,X0+x,G-H-7-l,2,2,'#8a94ca');R(m,X0+x,G-H+9,2,2,'#38e8ff');R(m,X0+x,G-H+11,2,2,'#191d38')}
neonL(X0+W/2,G-H+10,W/2,16,'#38e8ff',.4);
// name in lights over the way in
{const s='SEA-TAC AIRPORT',w=pfw(s,3),x=cx-(w>>1);R(m,x-34,G-H-33,w+44,27,'#0a0b18');R(m,x-34,G-H-33,w+44,1,'#38e8ff');R(m,x-34,G-H-7,w+44,1,'#ff3fb4');ptxt(m,s,x+1,G-H-26,'#123c5a',3);ptxt(m,s,x,G-H-27,'#e8fbff',3);const px=x-22,py=G-H-19;R(m,px-7,py,16,3,'#ff3fb4');R(m,px-1,py-7,3,16,'#ff3fb4');R(m,px-7,py-3,2,8,'#ff3fb4');R(m,px+1,py-4,2,10,'#ff3fb4');neonL(cx-8,G-H-23,w*.6,30,'#38e8ff',.5)}
// the way in: a glass passage going away from you, same perspective as the alleys
const rgb=(a,k)=>rgbS(a[0]*k,a[1]*k,a[2]*k),fw=hw*.42;
R(m,cx-hw-5,G-ph-6,hw*2+10,ph+6,'#0d1022');
for(let y=G-ph;y<G;y++)for(let x=-hw;x<hw;x++){const kx=Math.abs(x+.5)/hw,ky=y<vy?(vy-y)/(ph-30):(y-vy+1)/30,k=Math.max(kx,ky,.42),u=(1/k-1)*D;let c;const li=.62+.5*k;
if(k<=.42){const yy=(y-vy)/k;c=yy>14?[120,130,170]:yy>8?[56,62,100]:Math.abs(x)<2?[40,48,84]:[255,226,170];if(yy<=8&&yy>-26&&((x+60)%9)<1)c=[70,80,120];if(yy<=-26)c=[90,220,250]}
else if(k===ky&&y<vy){c=((u/26)|0)%2&&Math.abs(x/k)<20?[225,246,255]:[46,52,92]}
else if(k===ky){const fx=x/k;c=(((u/22)|0)+((fx+90)/15|0))%2?[104,112,156]:[92,100,144];if(Math.abs(fx)<2)c=[56,232,255];if(Math.abs(fx)>32)c=[70,78,118]}
else{const v=(vy+30*k-y)/k;c=v<6?[44,50,86]:v>62?[60,68,112]:(u%34)<3?[122,132,186]:x<0?[60,120,164]:[70,104,158];if(v>30&&v<33)c=[255,63,180];if(x>0&&u>30&&u<64&&v>34&&v<60)c=[20,24,48];if(x>0&&u>34&&u<60&&v>40&&v<54)c=((v|0)%5)<2?[255,208,64]:[30,36,64]}
R(m,cx+x,y,1,1,rgb(c,li))}
for(const q of [-hw-6,hw+1]){R(m,cx+q,G-ph-6,5,ph+6,'#6a74aa');R(m,cx+q,G-ph-6,1,ph+6,'#aab4e6')}R(m,cx-hw-6,G-ph-8,hw*2+12,4,'#aab4e6');R(m,cx-30,G-ph-4,60,9,'#0a0b18');ptxt(m,'DEPARTURES',cx-(pfw('DEPARTURES')>>1),G-ph-2,'#ffd040');
neonL(cx,G-46,54,60,'#ffe0a8',.45);neonL(cx,G-6,60,14,'#38e8ff',.4);for(const q of [-64,60])LAMPS.push({x:cx+q,y:G-70,c:'#9adcff'});
for(const q of [-58,54]){R(m,cx+q,G-12,9,12,'#2c3258');R(m,cx+q,G-12,9,1,'#7a84ba');disc(m,cx+q+4,G-17,6,'#2f6a56');disc(m,cx+q+2,G-20,3,'#4a9a78')}}
//@ miniJet 1pp3lvi
function miniJet(x,y,L,c,d){const b='#cfd6ee',s='#8f99c4',X=(q,w)=>d>0?x+q:x+L-q-w,h=Math.max(6,Math.round(L*.11)),t=y-5-h;for(let i=0;i<L;i++){const n=i>L-h*1.6?Math.round(Math.pow((i-L+h*1.6)/(h*1.6),2)*h*.45):0,a=i<L*.25?Math.round((1-i/(L*.25))*h*.55):0;R(m,X(i,1),t+n,1,Math.max(2,h-n*2-a),b);R(m,X(i,1),t+Math.max(2,h-n-a)-2,1,2,s)}
const H=Math.round(L*.2);for(let k=0;k<H;k++)R(m,X(2+Math.round(k*.3),Math.round(L*.13-k*.32)),t-k,Math.round(L*.13-k*.32),1,k>H*.35&&k<H*.55?'#f0f2ff':c);for(let i=Math.round(L*.25);i<L*.8;i+=4)R(m,X(i,2),t+2,2,2,hsh(i,L,331)%4?'#ffdca0':'#2c3a5c');R(m,X(Math.round(L*.9),4),t+2,4,2,'#16304a');for(let k=0;k<Math.round(L*.16);k++)R(m,X(Math.round(L*.42)+Math.round(k*.3),Math.round(L*.2)-k),t+h-3+Math.round(k*.2),Math.round(L*.2)-k,1,k<1?'#eef2ff':'#7a84ba');for(const q of [.4,.82])R(m,X(Math.round(L*q),2),y-5,2,5,'#23263a')}
//@ airHall 1vc002r
function airHall(X0,G,C,lamp){
// hanging lamps, only where nothing else hangs
for(const q of [76,345,748,782,1000]){R(m,X0+q,C+6,1,G-78-C-6,'#1c2040');R(m,X0+q-5,G-78,11,2,'#ffd8a0');R(m,X0+q-3,G-81,7,3,'#4a5288');R(m,X0+q-1,G-83,3,2,'#6a74aa');lamp(X0+q,G-75,'#ffd8a0')}
for(const q of [127,205,283]){R(m,X0+q-4,G-77,8,2,'#fff0d0');lamp(X0+q,G-74,'#ffe0b0')}
for(const q of [574,684]){R(m,X0+q-3,G-79,7,3,'#4a3038');R(m,X0+q-2,G-76,5,1,'#fff0d0')}
// the way to the gates, past the security check
{const x=X0+968;R(m,x,G-70,40,70,'#4a5288');R(m,x+3,G-67,34,67,'#10142a');for(let k=0;k<30;k++)R(m,x+5+(k>>2),G-60+k*2,30-(k>>1),2,k%6<1?'#38e8ff':k%2?'#1c2444':'#222b50');R(m,x+19,G-67,2,67,'#2c3258');R(m,x+1,G-69,38,10,'#0a0b18');R(m,x+1,G-60,38,1,'#ffd040');ptxt(m,'GATES A',x+20-(pfw('GATES A')>>1),G-67,'#ffd040');neonL(x+20,G-64,28,10,'#ffd040',.35)}}
//@ airHangar l5vzl6
function airHangar(x,G,C){
// tool wall
R(m,x-104,G-56,46,26,'#39406c');R(m,x-104,G-56,46,1,'#6a74aa');for(const [q,w,h,c] of [[4,2,14,'#c8d0f0'],[9,2,11,'#c8d0f0'],[14,3,9,'#ff5a4a'],[20,2,16,'#aab4e6'],[25,5,5,'#ffc83a'],[33,2,13,'#c8d0f0'],[38,3,10,'#38e8ff']])R(m,x-104+q,G-52,w,h,c);
// a jet engine on its stand, waiting for work
for(let i=0;i<44;i++){const h=Math.round(9+3*Math.sin(i/44*Math.PI)-(i>34?(i-34)*.5:0));R(m,x-84+i,G-20-h,1,h*2,i%9===0?'#4a5288':'#7a84ba');R(m,x-84+i,G-20-h,1,3,'#c8d0f0');R(m,x-84+i,G-22+h,1,2,'#39406c')}R(m,x-86,G-30,3,20,'#d8def4');for(let k=0;k<5;k++)R(m,x-85,G-28+k*4,1,2,'#23284a');R(m,x-42,G-24,4,8,'#ff8a3a');for(const q of [-78,-52]){R(m,x+q,G-12,3,12,'#ffc83a');R(m,x+q-4,G-2,11,2,'#a8841a')}
// a spare propeller on the wall, wheels and drums
for(const s of [-1,1])for(let i=0;i<22;i++)R(m,x+70+s*i,G-46-Math.round(s*i*.5),2,Math.round(5-i*.12),'#8a94ca');disc(m,x+71,G-44,4,'#d8def4');disc(m,x+71,G-44,2,'#4a5288');
for(let k=0;k<3;k++){R(m,x+92,G-7-k*7,17,6,'#1a1c2a');R(m,x+92,G-7-k*7,17,1,'#4a4e68');R(m,x+98,G-6-k*7,5,3,'#6a74aa')}
// crane under the roof
R(m,x-134,C+42,290,3,'#c89a2a');R(m,x-134,C+42,290,1,'#ffd86a');R(m,x+92,C+40,18,8,'#4a5288');R(m,x+100,C+48,1,18,'#aab4e6');R(m,x+98,C+66,5,3,'#ffc83a');R(m,x+97,C+69,2,4,'#ffc83a');R(m,x+98,C+73,5,2,'#ffc83a')}
//@ airFar 7ipve7
function airFar(AED,DE,G,lamp){const RW=AED+640,B=G-20;R(m,AED,B-9,DE-AED,10,'#24473f');for(let x=AED;x<DE;x+=5)R(m,x,B-10-hsh(x,1,341)%2,2,2,'#2f5a48');for(let x=AED+30;x<DE-20;x+=48){R(m,x,B-6,2,2,'#5a8cff');neonL(x+1,B-5,6,4,'#3a6cff',.45)}
// a pier with gates and jets nosed up to it
{const x=RW+560,w=430;for(const [q,c,d] of [[-96,'#2a7a9a',1],[448,'#c02a5a',-1]])miniJet(x+q,B-3,92,c,d);R(m,x,B-46,w,43,'#2a3058');R(m,x-4,B-50,w+8,5,'#5a64a0');R(m,x-4,B-50,w+8,1,'#aab4e6');for(let i=0;i*12<w-10;i++){const v=hsh(i,1,342)%7;R(m,x+5+i*12,B-41,9,16,v<4?'#ffdca0':v<6?'#7ac8e8':'#1c2a4a');R(m,x+5+i*12,B-41,9,1,'#c8e8ff')}R(m,x,B-22,w,1,'#38e8ff');for(let i=0;i<4;i++){const q=x+36+i*108;R(m,q,B-20,26,17,'#12162c');R(m,q+5,B-19,16,9,'#0a0b18');ptxt(m,'A'+(i*2+1),q+8,B-17,'#ffd040');neonL(q+13,B-14,16,9,'#ffd040',.4)}neonL(x+w/2,B-32,w/2,18,'#ffdca0',.3);
const s='TERMINAL A',W=pfw(s,2);R(m,x+(w>>1)-W/2-8|0,B-68,W+16,17,'#0a0b18');R(m,x+(w>>1)-W/2-8|0,B-68,W+16,1,'#38e8ff');ptxt(m,s,x+(w>>1)-W/2|0,B-64,'#e8fbff',2);neonL(x+w/2,B-60,W*.6,14,'#38e8ff',.4)}
// the fire station with its truck
{const x=RW+1130;R(m,x,B-40,150,38,'#3a2438');R(m,x,B-43,150,4,'#6a4460');for(let i=0;i<3;i++){R(m,x+8+i*46,B-28,40,26,'#1a1426');if(i!==1)for(let k=0;k<5;k++)R(m,x+9+i*46,B-27+k*5,38,4,k%2?'#a8303c':'#c0384a')}R(m,x+58,B-18,32,13,'#e04048');R(m,x+80,B-16,9,6,'#bfe8ff');R(m,x+58,B-11,32,2,'#f4f6ff');for(const q of [62,81])R(m,x+q,B-6,5,5,'#14141c');R(m,x+72,B-21,6,3,'#5a8cff');ptxt(m,'FIRE STATION',x+75-(pfw('FIRE STATION')>>1),B-37,'#ffd0c0');R(m,x+136,B-86,8,46,'#4a2c44');R(m,x+132,B-90,16,5,'#6a4460');lamp(x+140,B-92,'#ff5a4a')}
// two cargo hangars, one open and lit
for(const [q,o] of [[1380,1],[1540,0]]){const x=RW+q;for(let i=0;i<140;i++){const h=34+Math.round(16*Math.sin(i/139*Math.PI));R(m,x+i,B-h-2,1,h,i%10?'#2c3258':'#232848');R(m,x+i,B-h-2,1,2,'#7a84ba')}R(m,x+26,B-32,88,30,o?'#6a4a2a':'#232848');if(o){R(m,x+26,B-32,88,4,'#ffc86a');miniJet(x+36,B-3,64,'#ffa83a',1);neonL(x+70,B-16,56,24,'#ffb050',.6)}else for(let k=0;k<11;k++)R(m,x+26+k*8,B-32,1,30,'#39406c');ptxt(m,o?'CARGO 1':'CARGO 2',x+70-(pfw('CARGO 1')>>1),B-43,'#aab4e6')}
// jets waiting, a radar dome, and lamps along the far road
miniJet(RW+330,B-3,84,'#8045ff',1);miniJet(RW+1790,B-3,110,'#2f9a74',-1);{const x=RW+2010;R(m,x-14,B-20,28,18,'#39406c');for(let i=0;i<30;i++){const w=Math.round(Math.sqrt(1-((i-15)/16)**2)*17);R(m,x-w,B-48+i,w*2,1,i<8?'#eef2ff':i<20?'#c8d0f0':'#8a94ca')}for(let i=-1;i<2;i++)R(m,x+i*9,B-46,1,26,'#9aa4cc')}
for(let x=RW+60;x<DE-40;x+=230){R(m,x,B-34,1,32,'#6a74aa');R(m,x-3,B-35,7,2,'#e8f8ff');lamp(x,B-33,'#c8e4ff')}}
//@ airStand 13f4b9l
function airStand(x,G){{const X=x+232;for(let k=0;k<12;k++){R(m,X+k*3,G-4-k*3-4,34-k*3+2,3,'#aab4e6');R(m,X+k*3,G-4-k*3-4,34-k*3+2,1,'#eef2ff')}for(let k=0;k<37;k++)R(m,X+k,G-20-k,1,2,'#ffc83a');R(m,X+34,G-57,14,2,'#ffc83a');R(m,X+34,G-43,14,40,'#5a64a0');R(m,X+34,G-43,14,2,'#c8d0f0');for(const q of [4,38]){R(m,X+q,G-5,7,6,'#14141c');R(m,X+q+2,G-3,3,2,'#8a94ca')}}
{const X=x+20;R(m,X,G-15,20,11,'#ffa83a');R(m,X+2,G-23,2,9,'#4a5288');R(m,X+2,G-24,14,2,'#d8def4');R(m,X+15,G-13,6,4,'#fff4d0');for(const q of [3,13]){disc(m,X+q+2,G-3,3,'#14141c')}for(let i=0;i<2;i++){const q=X-34-i*34;R(m,q,G-7,28,3,'#6a74aa');R(m,q+28,G-6,6,1,'#8a94ca');for(let k=0;k<4;k++){const h=6+hsh(k,i,351)%6;R(m,q+1+k*7,G-7-h,6,h,['#c03a7a','#3a6a8a','#ffa83a','#8045ff','#4a9a78'][hsh(k,i,352)%5]);R(m,q+3+k*7,G-8-h,2,1,'#14182e')}for(const w of [4,22])disc(m,q+w,G-3,2,'#14141c')}}
for(const q of [-10,206,300])for(let k=0;k<8;k++)R(m,x+q+(k>>1),G-1-k,8-k,1,k===3||k===4?'#ffffff':'#ff7a2a')}
//@ airWorld 18csqhe
function airWorld(){const G=GY*T,X0=AE0*T,X1=SEC[13].x1*T,YB=(GY+10)*T,DE=(AE0+262)*T,C=AEC;
const lamp=(x,y,c,o)=>LAMPS.push({x,y,c,...o});
// == terminal ==
R(m,X0,AER,AED-X0,G-AER,'#262c50');
const gl=(x,y,w,h)=>{m.clearRect(x,y,w,h);R(m,x,y,w,h,'rgba(60,130,190,.16)');for(let k=0;k<h;k+=2)R(m,x+w-8-(k>>1)>x?x+w-8-(k>>1):x,y+k,4,2,'rgba(200,240,255,.09)');R(m,x,y,w,1,'#7a84ba');R(m,x,y+h-1,w,1,'#161a34')};
for(let i=0;i<8;i++){const x=X0+i*128+10;for(let k=0;k<3;k++)gl(x+k*37,C+26,35,72)}
R(m,X0,G-52,AEH-X0,52,'#343b68');R(m,X0,G-52,AEH-X0,2,'#6a74aa');R(m,X0,G-30,AEH-X0,1,'#2a3058');for(let x=X0;x<AEH;x+=32)R(m,x,G-50,1,50,'#2a3058');R(m,X0,G-6,AEH-X0,6,'#1e2342');R(m,X0,G-6,AEH-X0,1,'#38e8ff');neonL(X0+520,G-5,540,9,'#38e8ff',.25);
for(let i=0;i<=8;i++){const x=X0+i*128;R(m,x-4,C,10,G-C,'#4a5288');R(m,x-4,C,3,G-C,'#8a94ca');R(m,x+4,C,2,G-C,'#2c3258');for(let k=0;k<12;k++){R(m,x-5-k,C+12-k,1,3,'#4a5288');R(m,x+6+k,C+12-k,1,3,'#4a5288')}}
// ceiling with light strips
R(m,X0,AER,AEH-X0,20,'#1a1e3a');R(m,X0,C,AEH-X0,2,'#6a74aa');for(let x=X0+20;x<AEH-30;x+=64){R(m,x,C+2,40,3,'#e8f8ff');R(m,x,C+5,40,1,'#7ac8e8');lamp(x+20,C+6,'#a8dcff');}
// way out, on the left
R(m,X0,G-62,30,62,'#0d1022');R(m,X0,G-58,26,58,'#5a90b8');R(m,X0,G-58,26,3,'#a8e4ff');R(m,X0+12,G-58,2,58,'#1c2444');R(m,X0+2,G-74,58,11,'#0a0b18');ptxt(m,'PARKING',X0+16,G-71,'#8ff0ff');for(let k=0;k<4;k++)R(m,X0+5+k,G-69-k,1,1+k*2,'#8ff0ff');R(m,X0+8,G-69,5,1,'#8ff0ff');neonL(X0+24,G-68,40,16,'#38e8ff',.4);
// check-in desks
for(let i=0;i<3;i++){const x=X0+96+i*78,c=['#ff3fb4','#38e8ff','#ffa83a'][i],n=['PUGET AIR','ALPINA','AERO SHOP'][i];R(m,x,G-92,62,14,'#0a0b18');R(m,x,G-92,62,1,c);R(m,x,G-79,62,1,c);ptxt(m,n,x+31-(pfw(n)>>1),G-88,c);neonL(x+31,G-85,42,16,c,.45);R(m,x+4,G-78,2,56,'#2c3258');R(m,x+56,G-78,2,56,'#2c3258');
R(m,x,G-24,62,24,'#5a64a0');R(m,x-2,G-26,66,3,'#aab4e6');R(m,x,G-20,62,1,c);R(m,x+4,G-16,24,14,'#4a5288');R(m,x+34,G-16,24,14,'#4a5288');R(m,x+38,G-37,13,10,'#14182e');R(m,x+39,G-36,11,7,'#7ae8ff');R(m,x+43,G-27,3,2,'#14182e');
}
// departures board
{const x=X0+362,y=C+32;R(m,x+20,C,2,32,'#4a5288');R(m,x+150,C,2,32,'#4a5288');R(m,x,y,172,66,'#07080f');R(m,x,y,172,1,'#ffd040');R(m,x,y+65,172,1,'#38e8ff');ptxt(m,'DEPARTURES',x+6,y+5,'#ffd040',2);ptxt(m,'GATE',x+92,y+10,'#7a84ba');[['ALKI','','','#2affc0'],['PUGET SOUND','','','#2affc0'],['PORTLAND','A3','CANCELLED','#ff5a6a'],['NEO TOKYO','A7','DELAYED','#ffa83a'],['LUGANO','B2','CANCELLED','#ff5a6a']].forEach((q,i)=>{const yy=y+20+i*9;ptxt(m,q[0],x+6,yy,'#ffb03a');ptxt(m,q[1],x+96,yy,'#e8ecff');ptxt(m,q[2],x+118,yy,q[3])});neonL(x+86,y+34,100,44,'#ffb03a',.3)}
// lounge seats, plants and the bar
const seat=x=>{for(let i=0;i<4;i++){R(m,x+i*13,G-24,11,13,'#c03a7a');R(m,x+i*13,G-24,11,2,'#ff6ab0');R(m,x+i*13,G-12,12,4,'#8a2a5a')}R(m,x-1,G-8,54,2,'#8a94ca');for(const q of [4,46])R(m,x+q,G-6,2,6,'#5a64a0')};
seat(X0+372);seat(X0+444);const pot=x=>{R(m,x-6,G-11,13,11,'#8a94ca');R(m,x-6,G-11,13,1,'#d8e0ff');for(let i=0;i<9;i++){const a=(i-4)*.34;for(let r=0;r<18+i%3*4;r++)R(m,Math.round(x+Math.sin(a)*r),Math.round(G-11-Math.cos(a)*r+r*r*.012),2,1,i%2?'#3f9a74':'#2f7a5c')}};pot(X0+350);pot(X0+508);pot(X0+746);
{const x=X0+534;R(m,x,G-96,190,16,'#0a0b18');R(m,x,G-96,190,1,'#ffa83a');ptxt(m,'SKY CAFE',x+95-pfw('SKY CAFE'),G-93,'#ffc86a',2);neonL(x+95,G-88,110,20,'#ffa83a',.5);R(m,x+6,G-80,178,54,'#2a1c30');for(let r=0;r<2;r++){R(m,x+12,G-62+r*17,166,2,'#8a5a3a');for(let i=0;i<20;i++){const c=['#38e8ff','#ffa83a','#2affc0','#ff3fb4','#e8ecff'][hsh(i,r,303)%5],h=5+hsh(i,r,304)%6;R(m,x+15+i*8,G-62+r*17-h,4,h,c);R(m,x+16+i*8,G-64+r*17-h,2,2,c)}}
R(m,x,G-26,190,26,'#6a3a4a');R(m,x-3,G-28,196,3,'#ffc88a');for(let i=0;i<12;i++)R(m,x+4+i*16,G-22,12,18,'#54303e');for(let i=0;i<5;i++){R(m,x+16+i*38,G-15,10,3,'#ff6ab0');R(m,x+20+i*38,G-12,2,12,'#aab4e6')}lamp(x+40,G-74,'#ffb060');lamp(x+150,G-74,'#ffb060')}
// security gate
airHall(X0,G,C,lamp);
{const x=X0+800;R(m,x,G-74,8,74,'#8a94ca');R(m,x+46,G-74,8,74,'#8a94ca');R(m,x,G-82,54,10,'#aab4e6');R(m,x+2,G-79,50,4,'#0a0b18');for(let i=0;i<6;i++)R(m,x+5+i*8,G-78,5,2,i<4?'#2affc0':'#1a3a3a');R(m,x+8,G-72,1,72,'#2affc0');R(m,x+45,G-72,1,72,'#2affc0');neonL(x+27,G-40,34,44,'#2affc0',.35);R(m,x+74,G-26,86,26,'#4a5288');R(m,x+70,G-28,94,4,'#14182e');for(let i=0;i<11;i++)R(m,x+72+i*8,G-28,5,1,'#6a74aa');R(m,x+92,G-58,46,31,'#39406c');R(m,x+92,G-58,46,2,'#8a94ca');R(m,x+98,G-50,34,14,'#0a0b18');R(m,x+101,G-47,12,8,'#38e8ff');R(m,x+116,G-45,10,6,'#ffa83a')}
// == hangar ==
R(m,AEH+8,AER,AED-AEH-8,G-AER,'#1c2140');for(let x=AEH+8;x<AED;x+=8){R(m,x,C,1,G-C,'#161a34');R(m,x+1,C,1,G-C,'#262c52')}for(const y of [C+44,G-58])R(m,AEH+8,y,AED-AEH-8,2,'#2f3764');
for(let i=0;i<6;i++)gl(AEH+22+i*56,C+16,50,22);
// roof trusses
R(m,AEH,AER,AED-AEH,8,'#39406c');R(m,AEH,AER,AED-AEH,1,'#8a94ca');R(m,AEH+8,C-2,AED-AEH-8,3,'#4a5288');for(let x=AEH+8;x<AED-12;x+=24){for(let k=0;k<12;k++){R(m,x+k,AER+8+k,2,1,'#5a64a0');R(m,x+12+k,AER+19-k,2,1,'#5a64a0')}}
// one wide bay: work lights, name board, the speed limit on the wall, tools, and the fuel tank outside
{const x=aeBay();for(const q of [-100,-34,34,100]){R(m,x+q-24,C+3,48,3,'#e8f8ff');lamp(x+q,C+7,'#b8e4ff')}lamp(x,G-34,'#9ab8ff');lamp(x+70,G-34,'#9ab8ff');
for(const q of [-140,150]){R(m,x+q,C+42,4,G-C-42,'#39406c');R(m,x+q,C+42,1,G-C-42,'#6a74aa')}
R(m,x-76,G-104,152,22,'#0a0b18');R(m,x-76,G-104,152,1,'#38e8ff');R(m,x-76,G-83,152,1,'#ff3fb4');ptxt(m,'HANGAR 1',x-(pfw('HANGAR 1',3)>>1),G-100,'#e8fbff',3);neonL(x,G-93,90,22,'#38e8ff',.45);
for(let i=0;i<30;i++)R(m,x-132+i*9,G-64,5,2,i%2?'#ffc83a':'#16161c');
for(const [q,r,c] of [[0,15,'#c8d0f0'],[0,14,'#d8303a'],[0,10,'#f4f6ff']])disc(m,x+118,G-62,r,c);ptxt(m,'50',x+118-(pfw('50',2)>>1),G-66,'#14182e',2);ptxt(m,'LIMIT',x+118-(pfw('LIMIT')>>1),G-43,'#e8ecff');
R(m,x-128,G-24,18,24,'#a83a3a');for(let k=0;k<4;k++)R(m,x-126,G-21+k*5,14,1,'#5a1c24');R(m,x-128,G-25,18,2,'#d8dcf0');R(m,x-106,G-15,12,15,'#ffa83a');R(m,x-106,G-10,12,1,'#7a4a1a');for(let k=0;k<9;k++)R(m,x+138+k,G-k*5-5,8,1,'#aab4e6');R(m,x+138,G-44,1,44,'#6a74aa');R(m,x+146,G-44,1,44,'#6a74aa')}
airHangar(aeBay(),G,C);{const x=AED+104;for(const k of [0,1]){const X=x+34+k*2;if(k)continue;R(m,X,G-14,6,14,'#4a5288');R(m,X+64,G-14,6,14,'#4a5288');for(let i=0;i<30;i++){const u=Math.abs(i-14.5)/15,e=Math.round(6*(1-Math.sqrt(1-u*u)));R(m,X-4+e,G-42+i,80-e*2,1,i<3?'#ffffff':i<10?'#d8def4':i<20?'#aab4dc':'#6a74aa')}R(m,X-4+2,G-30,76,5,'#ffc83a');for(let i=0;i<10;i++)R(m,X+i*8,G-30,4,5,'#16161c');0&&ptxt(m,'JET A1',X+36-pfw('JET A1'),G-23,'#23284a',2)}
R(m,x+8,G-6,26,3,'#8a94ca');R(m,x-26,G-76,4,76,'#8a94ca');R(m,x-26,G-76,1,76,'#d8def4');R(m,x-34,G-86,146,12,'#e4e9fb');R(m,x-34,G-76,146,2,'#ffc83a');ptxt(m,'JET FUEL '+AVP2+' GOLD/L',x-26,G-83,'#1a2a6a');R(m,x+106,G-76,4,76,'#8a94ca');for(const q of [-10,30,70])lamp(x+q,G-72,'#fff0c8');neonL(x+38,G-75,80,14,'#ffc83a',.5);pumpArt(x,G,1,1)}
{mTo(0);const x=1067*T;for(const q of [14,56])R(m,x+q,G-12,5,12,'#4a5288');for(let i=0;i<22;i++){const u=Math.abs(i-10.5)/11,e=Math.round(5*(1-Math.sqrt(1-u*u)));R(m,x+10+e,G-32+i,56-e*2,1,i<2?'#ffffff':i<7?'#d8def4':i<14?'#aab4dc':'#6a74aa')}R(m,x+12,G-23,52,3,'#ffc83a');ptxt(m,'JET A1',x+38-(pfw('JET A1')>>1),G-18,'#23284a');R(m,x-20,G-60,3,60,'#8a94ca');R(m,x-24,G-66,72,11,'#e4e9fb');R(m,x-24,G-57,72,2,'#ffc83a');ptxt(m,'JET FUEL',x-20,G-64,'#1a2a6a');ptxt(m,AVP2+' /L',x+24,G-64,'#c02a2a');R(m,x+44,G-55,3,23,'#8a94ca');lamp(x,G-54,'#fff0c8');pumpArt(x,G,1,1);mTo(2)}
// door end: thick frame, warning stripes, the sliding leaves pushed back
R(m,AED-10,AER,10,G-AER,'#4a5288');R(m,AED-10,AER,2,G-AER,'#8a94ca');for(let y=C;y<G;y+=12){R(m,AED-7,y,5,6,'#ffc83a');R(m,AED-7,y+6,5,6,'#16161c')}for(let k=0;k<3;k++){R(m,AED-34+k*8,C+4,7,G-C-4,['#2c3258','#343b68','#3c4478'][k]);R(m,AED-34+k*8,C+4,1,G-C-4,'#6a74aa')}
lamp(AED-6,AER-4,'#ff5a4a');
// == partition ==
R(m,AEH-6,C,14,G-C-66,'#4a5288');R(m,AEH-6,C,3,G-C-66,'#8a94ca');for(let y=C+6;y<G-70;y+=10)R(m,AEH-1,y,6,5,'#2c3258');R(m,AEH-46,G-88,94,17,'#0a0b18');R(m,AEH-46,G-88,94,1,'#2affc0');R(m,AEH-46,G-72,94,1,'#2affc0');ptxt(m,'HANGAR',AEH-38,G-85,'#b0ffe4',2);for(let k=0;k<6;k++)R(m,AEH+36-k,G-80-k,1,1+k*2,'#b0ffe4');R(m,AEH+22,G-81,9,3,'#b0ffe4');neonL(AEH,G-80,64,20,'#2affc0',.5);
// parapet and machines on the roof
R(m,X0,AER-3,AED-X0,4,'#5a64a0');R(m,X0,AER-3,AED-X0,1,'#aab4e6');for(const q of [90,300,520,1090,1240]){R(m,X0+q,AER-19,34,16,'#2c3258');R(m,X0+q,AER-19,34,1,'#6a74aa');for(let k=0;k<5;k++)R(m,X0+q+4+k*6,AER-14,3,8,'#161a34')}
// tower
{const x=X0+660,y0=AER-3;R(m,x,y0-150,34,150,'#2c3258');R(m,x,y0-150,5,150,'#4a5288');R(m,x+27,y0-150,7,150,'#1e2342');for(let y=y0-140;y<y0-8;y+=16)R(m,x+14,y,6,8,(y>>4)%2?'#38e8ff':'#16304a');for(let i=0;i<30;i++){const e=30+Math.round(i*.45);R(m,x+17-e,y0-156-i,e*2,1,i<4||i>26?'#4a5288':'#1c4a66')}for(let i=0;i<9;i++)R(m,x-18+i*9,y0-182,1,26,'#0e1c30');R(m,x-14,y0-178,44,3,'#5ad8ff');R(m,x-28,y0-192,90,7,'#39406c');R(m,x-28,y0-193,90,1,'#aab4e6');R(m,x+16,y0-232,2,40,'#5a64a0');neonL(x+17,y0-168,70,30,'#38e8ff',.5)}
// == floor, with depth, and what is underneath ==
for(let r=0,y=G;r<3;r++){const h=[5,6,8][r];for(let x=X0,i=0;x<AED;x+=20+r*3,i++){const hg=x>AEH,c=hg?(hsh(i,r,306)%5?'#4a5078':'#444a70'):(i+r)%2?'#7c86b8':'#6e78aa';R(m,x,y,Math.min(20+r*3,AED-x),h,c);if(!hg)R(m,x+3,y+1,6,1,'#a4aedc')}y+=h}
R(m,X0,G,AED-X0,1,'#3a4270');{const x=aeBay();for(const q of [-80,80])R(m,x+q,G+2,2,15,'#ffc83a');R(m,x-80,G+16,162,1,'#ffc83a');for(let k=x+90;k<AED-12;k+=22){R(m,k,G+9,12,2,'#ffc83a');for(let i=0;i<4;i++)R(m,k+12+i,G+6+i,1,8-i*2,'#ffc83a')}}
R(m,X0,G+19,AED-X0,5,'#8a94ca');R(m,X0,G+19,AED-X0,1,'#c8d0f8');R(m,X0,G+24,AED-X0,YB-G-24,'#141830');for(let x=X0;x<AED;x+=64){R(m,x,G+24,6,YB-G-24,'#262c50');R(m,x,G+24,1,YB-G-24,'#39406c')}
R(m,X0,G+58,AEH-X0,6,'#2c3258');R(m,X0,G+58,AEH-X0,2,'#0a0b18');for(let x=X0+8;x<AEH;x+=16)R(m,x,G+60,3,3,'#8a94ca');for(let x=X0+32;x<AEH;x+=128){R(m,x,G+28,18,2,'#e8f8ff');neonL(x+9,G+34,50,24,'#8ab8ff',.3);}
for(const [y,h,c] of [[G+30,5,'#7a4a8a'],[G+40,7,'#3a6a8a'],[G+54,4,'#8a6a3a']]){R(m,AEH,y,AED-AEH,h,c);R(m,AEH,y,AED-AEH,1,shade(c,40));for(let x=AEH+30;x<AED;x+=90)R(m,x,y-1,5,h+2,shade(c,-20))}
// == the field ==
R(m,AED,G-2,DE-AED,2,'#2f5a48');for(let x=AED;x<DE;x+=3)R(m,x,G-3-hsh(x,1,307)%3,1,3,hsh(x,2,307)%2?'#3f7a60':'#2f5a48');
airFar(AED,DE,G,lamp);
// fence and floodlights at the back of the apron
for(let x=AED+8;x<DE;x+=24){R(m,x,G-20,1,18,'#4a5288');for(let k=0;k<24;k+=4)R(m,x+k,G-19+(k%8?5:0),3,1,'#2f3764')}R(m,AED,G-20,DE-AED,1,'#5a64a0');
for(const q of [150,420,690]){const x=AED+q;R(m,x,G-112,3,112,'#39406c');R(m,x,G-112,1,112,'#6a74aa');R(m,x-13,G-117,29,6,'#2c3258');for(let k=0;k<4;k++)R(m,x-11+k*7,G-113,5,3,'#f4faff');for(const k of [-8,8])lamp(x+k,G-110,'#c8e4ff',{fy:G+6})}
// an airliner at its stand
{const x=AED+250,y=G-44,L=300,b='#d8def4',s='#9aa4cc';for(let i=0;i<L;i++){const nose=i>L-34?Math.pow((i-L+34)/34,2)*12:0,tail=i<80?(1-i/80)*17:0;R(m,x+i,Math.round(y-13+nose*.8),1,Math.round(28-nose*1.5-tail),b);R(m,x+i,Math.round(y+15-nose*.7-tail)-4,1,4,s)}for(let k=0;k<44;k++)R(m,x+4+Math.round(k*.62),y-13-k,Math.round(38-k*.5),1,k>16&&k<24?'#ffd040':'#c02a5a');R(m,x-6,y-10,40,4,'#9aa4cc');for(let i=0;i<24;i++)R(m,x+56+i*8,y-6,4,5,hsh(i,4,308)%4?'#ffdca0':'#2c3a5c');R(m,x+30,y+2,L-46,2,'#c02a5a');R(m,x+L-27,y-6,13,5,'#16304a');ptxt(m,'PUGET AIR',x+110,y-12,'#c02a5a');
for(let k=0;k<90;k++)R(m,x+112+Math.round(k*.2),y+9+Math.round(k*.06),70-Math.round(k*.3),1,k<2?'#eef2ff':'#7a84ba');R(m,x+140,y+15,46,14,'#5a64a0');R(m,x+182,y+13,6,18,'#c8d0f0');R(m,x+140,y+15,46,2,'#aab4e6');for(const q of [x+120,x+132,x+262]){R(m,q,y+15,3,20,'#4a5288');disc(m,q+1,G-6,5,'#14141c');disc(m,q+1,G-6,2,'#8a94ca')}lamp(x+14,y-58,'#ff5a4a')}
airStand(AED+250,G);
// radar hut, windsock and the runway board
{const x=AED+900;R(m,x,G-30,44,30,'#39406c');R(m,x,G-30,44,2,'#8a94ca');R(m,x+6,G-20,10,8,'#ffdca0');R(m,x+28,G-22,9,22,'#1c2140');R(m,x+20,G-58,4,28,'#5a64a0')}
{const x=AED+1130;R(m,x,G-54,2,54,'#aab4e6');for(let k=0;k<5;k++)R(m,x+2+k*6,G-53+k,6,10-k*1.4|0,k%2?'#f0f2ff':'#ff6a3a')}
{const x=AED+780;R(m,x,G-26,54,17,'#0a0b18');R(m,x+1,G-25,52,15,'#c02a3a');ptxt(m,'22 - 04',x+27-pfw('22 - 04'),G-23,'#ffffff',2);R(m,x+8,G-9,2,9,'#4a5288');R(m,x+44,G-9,2,9,'#4a5288');neonL(x+27,G-17,36,18,'#ff5a4a',.35)}
// tarmac: seen from slightly above like the roads
R(m,AED,G,DE-AED,62,'#2a2d44');for(let i=0;i<900;i++){const x=AED+hsh(i,1,309)%(DE-AED-8),y=G+2+hsh(i,2,309)%56;R(m,x,y,2+hsh(i,3,309)%6,1,i%2?'#33374f':'#23263a')}R(m,AED,G,DE-AED,1,'#4a5074');
const RW=AED+640;for(let x=AED;x<RW;x++)R(m,x,G+31+Math.round(5*Math.sin((x-AED)/90)*Math.max(0,1-(x-AED)/560)),1,2,'#ffc83a');for(const q of [0,5])for(let y=G+4;y<G+60;y+=q?4:1)R(m,RW-14+q*2-Math.round((y-G)*.2),y,2,q?2:1,'#ffc83a');
for(const y of [G+5,G+57])R(m,RW,y,DE-RW-8,2,'#dfe4fa');for(let i=0;i<7;i++)if(i!==3)for(const x of [RW+18,DE-94])R(m,x,G+11+i*6,60,3,'#dfe4fa');for(let x=RW+170;x<DE-190;x+=74)R(m,x,G+30,42,3,'#dfe4fa');ptxt(m,'04',RW+100,G+22,'#dfe4fa',4);ptxt(m,'22',DE-138,G+22,'#dfe4fa',4);
for(const x of [RW+260,DE-360]){R(m,x,G+16,60,6,'#dfe4fa');R(m,x,G+42,60,6,'#dfe4fa')}for(let i=0;i<26;i++){const x=DE-420+hsh(i,5,310)%200;R(m,x,G+12+hsh(i,6,310)%40,40+hsh(i,7,310)%60,1,'#1c1e2e')}
for(let x=RW;x<DE-10;x+=60)for(const y of [G+3,G+60]){R(m,x,y-1,3,3,'#fff4d0');neonL(x+1,y,11,7,'#ffe6a8',.6)}for(let x=AED+20;x<RW-20;x+=60)for(const y of [G+3,G+60]){R(m,x,y-1,3,3,'#5a8cff');neonL(x+1,y,10,6,'#3a6cff',.7)}
R(m,AED,G+62,DE-AED,2,'#4a5074');R(m,AED,G+64,DE-AED,YB-G-64,'#1d3a34');for(let i=0;i<1500;i++){const x=AED+hsh(i,1,311)%(DE-AED-3),y=G+64+hsh(i,2,311)%90;R(m,x,y,1,2,i%3?'#28503f':'#33664f')}
// the end of the runway: a sea wall and a jetty
R(m,DE-8,G,8,62,'#4a5074');for(let y=G;y<G+62;y+=12){R(m,DE-6,y,4,6,'#ff5a4a');R(m,DE-6,y+6,4,6,'#f0f2ff')}}
//@ AFA y57bxc
let AFA=0,AEF=null;
//@ AECL 105xr2r
const AECL=[0,1,2].map(i=>({civ:1,x:AE0*T+96+i*78+18,y:GY*T-12,oy:GY*T-12,face:1,walk:0,ang:0,kick:0,ground:true,climb:false,vx:0,vy:0,hp:30,dead:false,dt:0,hurt:0,ko:0,angry:0,keeper:1,sd:900+i,lk:{coat:1,top:'suit',tc:['#a02a6a','#1a6a8a','#a8641a'][i],in:'#ffffff',neon:['#ff3fb4','#38e8ff','#ffa83a'][i],hat:null}}));
//@ drawAirport amqlt1
function drawAirport(){if(curSec!==13||inside)return;const G=GY*T;
// suitcases on the belt under the hall
for(let i=0;i<15;i++){const x=AE0*T+((i*70+t*16)%(AEH-AE0*T-20))-camX;if(x<-20||x>VWz+20)continue;const c=['#c03a7a','#3a6a8a','#ffa83a','#8045ff','#4a9a78'][i%5],h=9+i%3*3,X=Math.round(x),Y=G+58-camY;R(g,X,Y-h,14,h,c);R(g,X,Y-h,14,1,shade(c,40));R(g,X+4,Y-h-2,6,2,'#14182e');R(g,X+3,Y-h,1,h,shade(c,-30));R(g,X+10,Y-h,1,h,shade(c,-30))}
// people behind the check-in desks
if(camX<AE0*T+400){g.save();g.beginPath();g.rect(0,G-90-camY,VWz+4,64);g.clip();for(const c of AECL){c.L=c.L||Object.assign(mkLook(c.sd),c.lk);c.face=pl.x<c.x?-1:1;drawCiv(c)}g.restore()}
// radar
{const x=Math.round(AED+922-camX),y=G-60-camY;if(x>-60&&x<VWz+60){const w=Math.round(Math.abs(Math.cos(t*1.4))*22)+2;R(g,x-w,y-8,w*2,9,'#8a94ca');R(g,x-w,y-8,w*2,1,'#e8ecff');R(g,x-1,y,3,5,'#5a64a0')}}
// lit rim on the bay whose plane is waiting
drawDeskSigns();if(inBay()){const x=aeBay(AESLOT[PTYPE]),X=Math.round(x-camX);R(g,X-80,G+17-camY,162,1,(t*2|0)%2?'#2affc0':'#1a8a6a')}}
//@ airFacade 1pxqo7l
function airFacade(){if(AEF)return AEF;const X0=AE0*T,W=AED-X0,H=GY*T-AEC,c0=document.createElement('canvas');c0.width=W;c0.height=H;const c=c0.getContext('2d');R(c,0,0,W,H,'#2a3058');R(c,0,0,W,4,'#5a64a0');for(let x=0;x<W;x+=16){R(c,x,4,1,H,'#232848');R(c,x+1,4,1,H,'#333a66')}
const hx=AEH-X0;for(let i=0;i*40<hx-20;i++){const v=hsh(i,2,312)%6,q=v<3?'#ffdca0':v<5?'#7ac8e8':'#2c5278';R(c,8+i*40,26,34,78,'#161a34');R(c,10+i*40,28,30,74,q);R(c,10+i*40,28,30,2,shade(q,30));R(c,10+i*40,64,30,2,'#161a34');for(let k=0;k<12;k++)R(c,14+i*40+k,56-k*2,3,2,shade(q,18))}
{const x=hx+40,w=290;R(c,x,46,w,H-46,'#343b68');for(let k=0;k<18;k++)R(c,x+k*17,46,1,H-46,'#232848');R(c,x,46,w,2,'#8a94ca');for(let k=0;k<13;k++){R(c,x+10+k*21,58,15,12,'#161a34');R(c,x+11+k*21,59,13,10,hsh(1,k,313)%3?'#ffdca0':'#2c5278')}ptxt(c,'HANGAR',x+((w-pfw('HANGAR',6))>>1),88,'#5a64a0',6)}
{const s='SEA-TAC AIRPORT',w=pfw(s,4),x=hx-w-80;R(c,x,8,w+40,30,'#0a0b18');R(c,x,8,w+40,1,'#38e8ff');R(c,x,37,w+40,1,'#ff3fb4');ptxt(c,s,x+20,12,'#e8fbff',4)}
R(c,0,H-8,W,8,'#1e2342');R(c,W-10,0,10,H,'#4a5288');R(c,W-10,0,2,H,'#8a94ca');return AEF=c0}
//@ drawAirFront jakz9s
function drawAirFront(){if(curSec!==13||inside)return;const p=pl.plane?plane:pl,y=pl.plane?plane.y:pl.y-16,In=p.x<AED+110&&y>AEC-6;AFA+=clamp((In?0:1)-AFA,-.07,.07);if(AFA>.01&&AE0*T-camX+AED-AE0*T>-10){g.globalAlpha=AFA;g.drawImage(airFacade(),AE0*T-camX,AEC-camY);g.globalAlpha=1}}
//@ DKX 10ze31u
const DKX=i=>AE0*T+127+i*78,airOut=()=>plane.x>OW*T&&!plane.dead&&!plane.sink,inBay=()=>airOut()&&plane.ground&&Math.abs(plane.x-aeBay(AESLOT[PTYPE]))<30,bayNo=k=>AESLOT[k]+1;
//@ drawDeskSigns 8vvh6i
function drawDeskSigns(){const X=Math.round(AE0*T+362-camX),y=AEC+32+20-camY,on=airOut(),b=on&&inBay()?'H'+bayNo(PTYPE):on?'PISTE':'--';if(X>-180&&X<VWz+4)for(let i=0;i<2;i++){ptxt(g,b,X+96,y+i*9,on?'#2affc0':'#e8ecff');if(on||(t*1.5|0)%2)ptxt(g,on?'VOTRE AVION':'AU GUICHET',X+118,y+i*9,on?'#2affc0':'#ffd040')}
if(!on&&pl.x<AEH)for(let i=0;i<3;i++){const x=Math.round(DKX(i)-camX),yy=Math.round(GY*T-103-camY+Math.sin(t*4)*2);for(let k=0;k<5;k++)R(g,x-4+k,yy+k,9-k*2,1,'#ffd040')}}
