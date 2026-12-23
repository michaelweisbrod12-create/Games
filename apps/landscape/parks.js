// Empty lots, tents, the art park, gardens, pools, fountains. Keep the "//@" lines as they are.
//@ lot 1ev2goh
function lot(a,z){const X0=a*T,X1=z*T,G=GY*T;for(let i=0;i<26;i++){const x=X0+hsh(i,a,90)%(X1-X0-20),w=8+hsh(i,a,91)%18,h=4+hsh(i,a,92)%14;R(m,x,G-h,w,h,['#2c2434','#3a2a34','#242030'][i%3]);R(m,x,G-h,w,1,'#4a3a48')}R(m,X0+6,G-70,5,70,'#2c2434');R(m,X0+11,G-46,14,46,'#33293a');for(let i=0;i<5;i++)R(m,X0+25+i*3,G-40+i*8,3,40-i*8,'#33293a');for(let x=X0;x<X1;x+=5){R(m,x,G-24,1,24,'#4a5070');for(let y=G-22;y<G-2;y+=5)R(m,x+((y/5|0)%2)*2,y,3,1,'#3a4060')}R(m,X0,G-25,X1-X0,1,'#6a7298');graffiti(X0+30,G-17,a,1)}
//@ drum 1wb0zu
const drum=x=>{if(inGas(x*T+6))return;const X=x*T,G=GY*T;R(m,X,G-14,12,14,'#5a3024');R(m,X,G-14,12,2,'#7a4632');R(m,X,G-8,12,1,'#3a1c14');for(const q of [3,8])R(m,X+q,G-11,1,2,'#ff9a3a');FIREB.push({x:X+6,y:G-14})};
//@ tent 1oamgb1
const tent=(x,c)=>{const X=x*T,G=GY*T;for(let r=0;r<17;r++)R(m,X+r,G-1-r,36-r*2,1,r%4?c:shade(c,-20));R(m,X+13,G-12,8,12,'#0c0a12');R(m,X+30,G-5,12,5,'#4a4038')};
//@ artPark kyazzs
function artPark(a){const G=GY*T,A=x=>(a+x)*T,plinth=(x,w,c='#7c82ac')=>{R(m,x-(w>>1),G-9,w,9,c);R(m,x-(w>>1)-2,G-11,w+4,2,shade(c,26));R(m,x-(w>>1)+3,G-5,w-6,1,shade(c,-22))},spot=(x,y,r,c)=>neonL(x,y,r,r,c,.45);
for(let x=A(0);x<A(58);x+=7){R(m,x,G-5-hsh(x,1,93)%3,7,6,'#2f6450');R(m,x+2,G-7,1,3,'#4a8a68')}for(const q of [1,9,17,30,41,52,56])tree(a+q);
// the broken chair: a giant seat on three and a half legs
{const x=A(5);const W1='#b06a3c',W2='#8a4e2a';R(m,x,G-96,7,96,W1);R(m,x,G-96,2,96,'#d08a54');R(m,x+38,G-56,7,56,W1);R(m,x+12,G-52,6,50,W2);R(m,x+28,G-52,6,26,W2);for(let i=0;i<5;i++)R(m,x+28+i,G-26,1,3+hsh(i,x)%6,W2);R(m,x-2,G-58,50,7,'#c07a48');R(m,x-2,G-58,50,2,'#e0a068');for(const y of [G-94,G-82,G-70])R(m,x,y,40,5,W1);R(m,x+36,G-96,6,40,W1);spot(x+22,G-54,62,'#ffb060');ptxt(m,'LA CHAISE',x+4,G-6,'#e8ecff')}
// neon rings, standing one inside the other
{const x=A(15);plinth(x,36);for(const [r,c] of [[26,'#38e8ff'],[19,'#ff3fb4'],[12,'#ffa83a']])for(let q=0;q<r*7;q++){const an=q/(r*7)*6.283;R(m,Math.round(x+Math.cos(an)*r),Math.round(G-38+Math.sin(an)*r),2,2,c)}neonL(x,G-38,44,44,'#ff3fb4',.55);neonL(x,G-38,30,30,'#38e8ff',.5)}
// stack of turning cubes
{const x=A(23);plinth(x,26);[[0,16,'#8f5cff'],[4,13,'#38e8ff'],[-3,10,'#2affc0'],[2,7,'#ffffff']].reduce((y,[ox,s,c])=>{R(m,x-(s>>1)+ox,y-s,s,s,dim(c,.55));R(m,x-(s>>1)+ox,y-s,s,2,c);R(m,x-(s>>1)+ox,y-s,2,s,c);for(let i=0;i<4;i++)R(m,x-(s>>1)+ox+s+i,y-s-i,1,s,dim(c,.35));neonL(x+ox,y-s/2,s,s,c,.5);return y-s-1},G-11)}
// pond with a chrome swan
{const x0=A(27),x1=A(36);R(m,x0-4,G-3,x1-x0+8,4,'#8088b2');R(m,x0,G-2,x1-x0,3,'#1f6a9a');R(m,x0+4,G-2,x1-x0-20,1,'#8ae0ff');neonL((x0+x1)/2,G-3,80,10,'#38c8ff',.5);const x=(x0+x1)/2|0;disc(m,x,G-9,8,'#c8d0ec');R(m,x-14,G-13,9,5,'#e8eeff');for(let i=0;i<18;i++)R(m,x+7+Math.round(Math.sin(i/5)*3),G-12-i,3,1,'#e8eeff');R(m,x+6,G-32,6,4,'#e8eeff');R(m,x+12,G-30,4,2,'#ffa83a');spot(x,G-16,30,'#c8e8ff')}
// a colossal sleeping head
{const x=A(41);for(let r=0;r<40;r++){const hw=Math.round(20*Math.sqrt(1-((r-20)/21)**2));R(m,x-hw,G-42+r,hw*2,1,'#9aa2c8');R(m,x-hw,G-42+r,4,1,'#c2c9e8');R(m,x+hw-6,G-42+r,6,1,'#747ca6')}R(m,x-12,G-26,8,1,'#3a4060');R(m,x+4,G-26,8,1,'#3a4060');R(m,x-2,G-25,4,10,'#b4bbdc');R(m,x-6,G-10,12,2,'#5a6088');for(let i=0;i<7;i++)R(m,x-18+i*6,G-46-hsh(i,3)%5,5,8,'#5a6088');spot(x,G-22,40,'#a8b8ff')}
// giant spray can and a framed neon window
{const x=A(49);plinth(x,24);R(m,x-9,G-54,18,43,'#ff3fb4');R(m,x-9,G-54,4,43,'#ff8ad4');R(m,x-9,G-40,18,14,'#f4f0ff');ptxt(m,'ART',x-5,G-36,'#ff3fb4');R(m,x-6,G-60,12,6,'#c8d0ec');R(m,x-3,G-65,6,5,'#38e8ff');neonL(x,G-34,28,38,'#ff3fb4',.5)}
const tw=pfw('PARC DES ARTS',2),gx=A(26)-(tw>>1);for(const q of [gx-10,gx+tw+6]){R(m,q,G-116,4,116,'#3a4060');R(m,q,G-116,1,116,'#8088b2')}R(m,gx-10,G-118,tw+20,18,'#0c0d18');R(m,gx-10,G-118,tw+20,1,'#ff9ae0');R(m,gx-10,G-101,tw+20,1,'#ff9ae0');signW('PARC DES ARTS',gx,G-114,'#ffb0e8',2);neonL(gx+tw/2,G-109,tw*.6,18,'#ff7ad0',.5);
for(const q of [10,20,38,46]){R(m,A(q),G-9,26,3,'#8a5a3c');R(m,A(q)+2,G-6,2,6,'#2a2c3c');R(m,A(q)+22,G-6,2,6,'#2a2c3c');R(m,A(q),G-15,26,2,'#8a5a3c')}}
//@ estate uswxpk
function estate(a,z){const X0=a*T,X1=z*T,G=GY*T;for(let x=X0+10;x<X1-20;x+=70+hsh(x,1,94)%60){const w=44+hsh(x,2,94)%40,h=74+hsh(x,3,94)%26;R(m,x,G-h,w,h-40,'#8f95bd');R(m,x-3,G-h-3,w+6,4,'#b8bee0');for(let q=x+6;q<x+w-10;q+=14){R(m,q,G-h+8,10,14,'#ffdca4');WINL.push({x:q+5,y:G-h+14,c:'#ffb860'})}}
for(let x=X0+4;x<X1;x+=26+hsh(x,4,94)%20){const h=66+hsh(x,5,94)%34;for(let r=0;r<h-34;r++){const hw=Math.max(1,Math.round(7*Math.sin(Math.min(1,(r+3)/(h-34))*Math.PI*.55)));R(m,x-hw,G-h+r,hw*2,1,r%5?'#1f4a3c':'#2c6450')}}
for(let x=X0;x<X1;x+=5)disc(m,x+2,G-50-hsh(x,6,94)%4,5,hsh(x,7,94)%3?'#2c6450':'#37785e');R(m,X0,G-48,X1-X0,48,'#9298c0');for(let yy=G-44,r=0;yy<G;yy+=8,r++){R(m,X0,yy,X1-X0,1,'#7a80a8');for(let x=X0+(r%2?10:0);x<X1;x+=20)R(m,x,yy,1,8,'#7a80a8')}R(m,X0,G-50,X1-X0,4,'#c4c9e8');
for(let x=X0+8;x<X1;x+=88){R(m,x,G-60,12,60,'#a8aed4');R(m,x,G-60,2,60,'#c4c9e8');R(m,x-2,G-63,16,4,'#dce0f8');R(m,x+3,G-70,6,7,'#ffe6b0');LAMPS.push({x:x+6,y:G-67,c:'#ffd090'});R(m,x+22,G-58,8,4,'#3a3f5c');R(m,x+30,G-57,2,2,'#ff3050');BLK.push({x:x+31,y:G-56})}
for(let x=X0+44;x<X1-60;x+=176){const s='PRIVATE PROPERTY';R(m,x-3,G-32,pfw(s)+6,11,'#f0f2ff');ptxt(m,s,x,G-29,'#a01c34')}}
//@ garden qt9mhn
const garden=(a,z)=>{const X0=a*T,X1=z*T,G=GY*T;R(m,X0,G-3,X1-X0,4,'#3d8462');for(let x=X0;x<X1;x+=3)R(m,x,G-4-hsh(x,1,95)%2,1,2,'#58a87e');const n=X1-X0>90;for(let x=X0+2;x<X1-6;x+=n?9:12){disc(m,x+4,G-7,5,hsh(x,2,95)%2?'#2f6e52':'#3a8262');if(hsh(x,3,95)%4===0)R(m,x+3,G-11,2,2,['#ff9ac8','#fff0c8','#c8a0ff'][hsh(x,4,95)%3])}};
//@ pool 17uxtx2
const pool=(a,z)=>{const X0=a*T,X1=z*T,G=GY*T;R(m,X0,G-4,X1-X0,5,'#dce0f8');R(m,X0+4,G-3,X1-X0-8,4,'#28b8e8');for(let x=X0+8;x<X1-10;x+=11)R(m,x,G-3,6,1,'#b0f4ff');neonL((X0+X1)/2,G-4,(X1-X0)*.6,16,'#38d8ff',.75);R(m,X1-10,G-18,2,16,'#e8ecff');R(m,X1-18,G-18,10,1,'#e8ecff');for(const q of [X0-22,X0-44]){R(m,q,G-6,17,2,'#ffffff');R(m,q,G-11,4,5,'#ffffff');R(m,q+2,G-4,1,4,'#a0a6c8');R(m,q+13,G-4,1,4,'#a0a6c8')}R(m,X0-30,G-26,1,26,'#c8cce4');for(let r=0;r<6;r++)R(m,X0-32-r*2,G-28+r,5+r*4,1,r%2?'#ff7ab0':'#ffffff')};
//@ fountain kyokc7
function fountain(x){const G=GY*T;R(m,x-34,G-8,68,8,'#c4c9e8');R(m,x-36,G-10,72,3,'#e6e9fc');R(m,x-31,G-9,62,2,'#5ad0f4');R(m,x-3,G-34,6,25,'#c4c9e8');R(m,x-15,G-26,30,3,'#e6e9fc');R(m,x-9,G-36,18,3,'#e6e9fc');neonL(x,G-20,48,34,'#7ae0ff',.5);STEAMV.push({x,y:G-37,w:1})}
