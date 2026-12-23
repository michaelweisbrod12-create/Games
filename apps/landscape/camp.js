// The hunting camp. Keep the "//@" lines as they are.
//@ CMPC gaveig
let CMPC=null;
//@ CMPL eosumq
const CMPL=[];
//@ mkCamp myvhw4
function mkCamp(){if(CMPC)return;CMPC=layer(CMW,270,c=>{const G=250,LG=(x,y,w,h,a='#5c3c2c')=>{for(let yy=y;yy<y+h;yy+=7){R(c,x,yy,w,6,a);R(c,x,yy,w,2,shade(a,16));R(c,x,yy+6,w,1,shade(a,-26));for(let i=0;i<w/24;i++)R(c,x+hsh(yy,i,891)%w,yy+3,7,1,shade(a,-12))}for(const q of [x-3,x+w-3])for(let yy=y;yy<y+h;yy+=7){R(c,q,yy,6,6,shade(a,-10));R(c,q+1,yy+1,4,4,'#b08058');R(c,q+2,yy+2,2,2,'#7a5238')}},
roof=(x,y,w,h,s=1)=>{for(let r=0;r<h;r++){const q=Math.round((w/2+16)*(1-r/h*.92));R(c,x+w/2-q,y-r,q*2,1,r%5===4?'#1c2028':r%2?'#38404c':'#323a46')}if(s)for(let r=0;r<h;r+=1){const q=Math.round((w/2+16)*(1-r/h*.92));if(hsh(r,x,892)%3)R(c,x+w/2-q,y-r-2,7,3,'#dfe8ff');if(hsh(r,x,893)%3)R(c,x+w/2+q-7,y-r-2,7,3,'#c4d0f0')}},
win=(x,y,w=16,h=14)=>{R(c,x-2,y-2,w+4,h+4,'#241814');R(c,x,y,w,h,'#ffb860');R(c,x,y,w,2,'#ffe0a0');R(c,x+(w>>1)-1,y,1,h,'#3a261c');R(c,x,y+(h>>1),w,1,'#3a261c');CMPL.push({x:x+w/2,y:y+h/2-G,r:26,c:'#ff9a3a',a:.5})},
neon=(s,x,y,col,z=2)=>{const w=pfw(s,z);R(c,x-5,y-4,w+10,z*5+8,'#0c0a14');R(c,x-5,y-4,w+10,1,'#3a3444');ptxt(c,s,x,y,col,z);CMPL.push({x:x+w/2,y:y+4-G,r:w*.6+10,c:col,a:.4,e:1})},skull=(x,y,cy)=>{R(c,x-4,y,8,7,'#d8ceb4');R(c,x-2,y+7,4,4,'#c4b898');R(c,x-3,y+2,2,2,cy||'#ff3030');R(c,x+1,y+2,2,2,cy||'#ff3030');for(const s of [-1,1]){seg(c,x+s*3,y,x+s*11,y-7,2,'#cdbb98');seg(c,x+s*11,y-7,x+s*10,y-15,1,'#cdbb98');seg(c,x+s*7,y-4,x+s*6,y-12,1,'#cdbb98')}},
lamp=(x,h=44,col='#ffb050')=>{R(c,x,G-h,2,h,'#4a3a34');R(c,x-3,G-h-2,8,2,'#2c2220');R(c,x-2,G-h,6,8,col);R(c,x-1,G-h+1,3,5,'#fff0c0');CMPL.push({x:x+1,y:-h+4,r:42,c:col,a:.62,p:1})},
crate=(x,w,h,a='#5a4a34')=>{R(c,x,G-h,w,h,a);R(c,x,G-h,w,2,shade(a,22));R(c,x+w-2,G-h,2,h,shade(a,-20));seg(c,x+2,G-h+3,x+w-3,G-2,2,shade(a,-14))};
// posts at the way into the forest
for(const x of [46,64]){R(c,x,G-74,7,74,'#4e3428');R(c,x,G-74,2,74,'#7a5440')}neon('REDWOODS',18,G-96,'#54f08c',2);skull(57,G-118,'#54f08c');for(let i=0;i<5;i++)R(c,22+i,G-76-Math.min(i,4),1,1+Math.min(i,4)*2,'#54f08c');R(c,27,G-77,14,3,'#54f08c');
// lookout: a ladder, a platform, a lamp and a dish
for(const x of [128,190]){R(c,x,G-150,6,150,'#4e3428');R(c,x,G-150,2,150,'#7a5440')}for(let y=G-140;y<G-6;y+=34){seg(c,131,y,192,y+30,2,'#3e2a22');seg(c,192,y,131,y+30,2,'#3e2a22')}R(c,116,G-154,92,6,'#6a4a36');R(c,116,G-154,92,2,'#94684a');for(let x=118;x<208;x+=11)R(c,x,G-170,2,16,'#4e3428');R(c,116,G-172,92,2,'#7a5440');for(const x of [120,200])R(c,x,G-204,3,34,'#4e3428');roof(116,G-202,92,22);for(let y=G-148;y<G;y+=6)R(c,160,y,11,1,'#8a6248');R(c,159,G-148,1,148,'#5c3e2e');R(c,171,G-148,1,148,'#5c3e2e');disc(c,204,G-176,7,'#8a92b0');disc(c,206,G-177,5,'#3a4058');R(c,206,G-178,5,1,'#c4cae8');CMPL.push({x:163,y:-186,r:44,c:'#ffb050',a:.55});R(c,161,G-190,5,7,'#ffd080');
// a patched tent
const tent=(x,w,h,a,b)=>{for(let r=0;r<h;r++){const q=Math.round(w/2*(1-r/h));R(c,x+w/2-q,G-r,q*2,1,r%9===8?shade(a,-16):a);R(c,x+w/2+Math.round(q*.35),G-r,Math.round(q*.65),1,shade(a,-14))}for(let r=0;r<h*.62;r++){const q=Math.round(w*.11*(1-r/(h*.62)));R(c,x+w/2-6-q,G-r,q*2,1,'#1a1214')}R(c,x+w*.2,G-14,12,9,b);R(c,x+w*.66,G-20,10,8,shade(b,-20));R(c,x+w/2-1,G-h-6,2,8,'#4e3428');seg(c,x,G,x-12,G-1,1,'#8a7a68');CMPL.push({x:x+w/2-6,y:-10,r:22,c:'#ff8a3a',a:.45})};tent(258,88,58,'#4c5240','#7a4a34');
// the trader's cabin
{const x=370,w=176;LG(x,G-66,w,66);roof(x,G-66,w,40);R(c,x+w-34,G-124,14,34,'#5a5464');R(c,x+w-36,G-126,18,4,'#77718a');win(x+16,G-46);win(x+128,G-46,22);R(c,x+56,G-46,28,46,'#1a1214');R(c,x+58,G-44,24,44,'#6a4632');R(c,x+76,G-24,3,3,'#e8b830');R(c,x+92,G-34,30,4,'#7a5440');R(c,x+92,G-30,30,30,'#4e3428');for(let i=0;i<4;i++){R(c,x+95+i*7,G-52+i%2,2,18,'#2a2c34');R(c,x+94+i*7,G-40+i%2,4,6,'#6a4632')}neon('RIFLES · AMMO',x+36,G-86,'#ff5a3a',2);skull(x+88,G-108,'#ff3030');lamp(x+w+10,48)}
crate(562,18,14);crate(566,12,24,'#46503c');
// logs round the fire
{const x=600;for(const [q,w] of [[-44,26],[22,28]]){R(c,x+q,G-9,w,9,'#5c3c2c');R(c,x+q,G-9,w,3,'#7e573f');disc(c,x+q+w,G-5,4,'#b08058');disc(c,x+q+w,G-5,2,'#7a5238')}for(let i=0;i<9;i++)disc(c,x-16+i*4,G-1-(i%2),3,i%2?'#5a5866':'#706e7c');seg(c,x-20,G,x-6,G-34,2,'#3a2a24');seg(c,x+20,G,x+6,G-34,2,'#3a2a24');R(c,x-8,G-35,16,2,'#3a2a24');R(c,x-1,G-33,1,8,'#8a8aa0');R(c,x-5,G-26,10,6,'#2a2a34');R(c,x-5,G-26,10,1,'#5a5a6c')}
// hides on a frame, meat rack and the butcher's table
{const x=690;for(const q of [0,44]){R(c,x+q,G-50,3,50,'#4e3428')}R(c,x-3,G-51,53,3,'#6a4a36');for(let r=0;r<30;r++){const w=13+Math.round(3*Math.sin(r*.5));R(c,x+24-w,G-44+r,w*2,1,r%7===6?'#7a5a44':'#94704e')}R(c,x+14,G-38,10,8,'#a88460');const y=x+66;R(c,y,G-22,64,4,'#8a6248');R(c,y+3,G-18,4,18,'#4e3428');R(c,y+57,G-18,4,18,'#4e3428');R(c,y+10,G-26,14,4,'#a83a3a');R(c,y+12,G-27,8,1,'#e08a80');R(c,y+34,G-25,9,3,'#c44a44');R(c,y+48,G-28,2,6,'#c4cae8');R(c,y-2,G-66,3,66,'#4e3428');R(c,y+63,G-66,3,66,'#4e3428');for(let i=0;i<5;i++){R(c,y+4+i*12,G-62,1,5,'#8a8aa0');R(c,y+2+i*12,G-57,6,15,i%2?'#8a3434':'#a04440');R(c,y+3+i*12,G-57,2,12,'#c8706a')}R(c,y-4,G-68,72,5,'#5a4034');neon('GAME BOUGHT',y-6,G-86,'#ffb040',2)}
lamp(846,42);
// bunkhouse
{const x=884,w=158;LG(x,G-60,w,60,'#54382c');roof(x,G-60,w,36);win(x+14,G-42);win(x+118,G-42);R(c,x+62,G-44,28,44,'#1a1214');R(c,x+64,G-42,24,42,'#5a3c2c');R(c,x+84,G-22,3,3,'#e8b830');R(c,x+18,G-112,12,30,'#5a5464');skull(x+76,G-62,'#38e8ff');for(let i=0;i<14;i++)R(c,x+w+4,G-3-i*3,20-(i%2)*2,3,i%2?'#8a5e42':'#a87a54')}
// the trophy pole: antlers and old machine parts with lit eyes
{const x=1126;R(c,x-4,G-120,8,120,'#4e3428');R(c,x-4,G-120,3,120,'#7a5440');skull(x,G-116,'#38e8ff');skull(x,G-84,'#ff3030');skull(x,G-52,'#ff3030');R(c,x-14,G-128,28,4,'#8a92b0');CMPL.push({x,y:-110,r:12,c:'#38e8ff',a:.5},{x,y:-79,r:10,c:'#ff3030',a:.5},{x,y:-47,r:10,c:'#ff3030',a:.5})}
tent(1168,96,62,'#5a4a3a','#4a5a64');lamp(1282,42);
// generator, cables and a snow bike
R(c,1312,G-26,40,26,'#3a4454');R(c,1312,G-26,40,2,'#6a7890');for(let i=0;i<4;i++)R(c,1318+i*7,G-20,4,12,'#1c2230');R(c,1342,G-22,6,4,'#54f08c');R(c,1330,G-36,4,10,'#5a5464');CMPL.push({x:1345,y:-20,r:10,c:'#54f08c',a:.7});for(let i=0;i<30;i++)R(c,1282+i,G-38+Math.round(Math.sin(i/30*Math.PI)*9),1,1,'#14121c');
{const x=1386;R(c,x,G-12,50,5,'#20222e');R(c,x+4,G-20,34,9,'#8a2a22');R(c,x+4,G-20,34,2,'#d05a40');R(c,x+34,G-27,3,9,'#5a6080');R(c,x+12,G-24,16,4,'#1c1a24');R(c,x-4,G-6,60,3,'#c4cae8');R(c,x+54,G-9,4,4,'#c4cae8')}
lamp(1470,46);R(c,1500,G-20,120,3,'#6a4a36');R(c,1500,G-11,120,3,'#5a3e2e');for(let x=1500;x<=1620;x+=24){R(c,x,G-25,5,25,'#4e3428');R(c,x,G-25,2,25,'#7a5440')}
// the sign at the way in
for(const x of [1668,1800]){R(c,x,G-104,9,104,'#4e3428');R(c,x,G-104,3,104,'#7a5440')}R(c,1658,G-108,162,7,'#6a4a36');R(c,1658,G-108,162,2,'#94684a');neon('HUNTING CAMP',1692,G-92,'#ff8a3a',2);ptxt(c,'NO POLICE · NO TOURISTS · NO REFUNDS',1739-(pfw('NO POLICE · NO TOURISTS · NO REFUNDS')>>1),G-74,'#ffd8a0');skull(1739,G-128,'#ff3030')})}
//@ mkCamp+1 1vt5dq5
FIREB.push({x:CMX+600,y:GY*T-GH(CMX+600)-3},{x:CMX+604,y:GY*T-GH(CMX+604)-7});
