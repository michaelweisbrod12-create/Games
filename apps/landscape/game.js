// The landscape code of the game, taken out of geneva/index.html by apps/sync.mjs. Edit the pieces here; keep the "//@" lines as they are.
//@ HILL 1lm838p
const HILL=[[306,313,1],[314,321,2],[322,331,3],[332,345,4],[346,357,5],[358,367,4],[368,377,3],[378,385,2],[386,387,1]],WILDH=new Int8Array(MW);
//@ brick 17cxtnj
function brick(X,Y,x,y,base){R(m,X,Y,T,T,base);for(let r=0;r<4;r++){R(m,X,Y+r*4+3,T,1,shade(base,-12));const o=(y*4+r)%2?0:8;R(m,X+o,Y+r*4,1,3,shade(base,-12));if(hsh(x,y,r)%4===0)R(m,X+((o+4)%16),Y+r*4,4,3,shade(base,8))}}
//@ rockBg 1bwhklz
function rockBg(X,Y,x,y){const d=clamp(y-GY,0,16);R(m,X,Y,T,T,shade('#313243',-d*2));for(let i=0;i<4;i++)R(m,X+hsh(x,y,i)%14,Y+hsh(x,y,i+5)%14,3,2,shade('#313243',-d*2-10))}
//@ isGorge 19alx40
const isGorge=x=>x<=10||(x>=PIT0-1&&x<1700)||QUAYS.some(([s,a])=>x>=SEC[s].x0+a-1&&x<SEC[s].x1)||(x>=LK0&&x<=LK1+1);
//@ ugBg yoqp0h
function ugBg(X,Y,x,y){if(isGorge(x))rockBg(X,Y,x,y);else brick(X,Y,x,y,y>GY+6?'#1f202b':'#1c1d27')}
//@ tileArt o6pwsz
function tileArt(x,y){const X=x*T,Y=y*T,t=O(x,y);
switch(t){
case AIR:if(y>GY&&!(x>=LK0&&x<=LK1))ugBg(X,Y,x,y);break;
case EARTH:{if(y<GY&&x>=300&&x<400){brick(X,Y,x,y,'#454760');if(O(x,y-1)===STREET)R(m,X,Y,T,2,'#585a79');break}if(y<=GY&&x>=1100&&x<OW&&O(x,y-1)!==AIR){R(m,X,Y,T,T,'#1f2032');for(let i=0;i<4;i++)R(m,X+hsh(x,y,i)%14,Y+hsh(x,y,i+5)%14,2,2,'#27293f');break}const base=y===GY+1?'#23253b':y>GY+11?'#1f2032':'#2c2e49';R(m,X,Y,T,T,base);for(let i=0;i<5;i++)R(m,X+hsh(x,y,i)%14,Y+hsh(x,y,i+5)%14,2,2,i%2?shade(base,14):shade(base,-14));
if(O(x,y+1)===AIR&&!isGorge(x)){R(m,X,Y+12,T,4,'#343656');R(m,X,Y+12,T,1,'#3f4166');if(y===GY+1||y===GY+6){R(m,X,Y+8,T,3,'#434a87');R(m,X,Y+8,T,1,'#7238fa');if(x%5===0)R(m,X+6,Y+7,3,5,'#2d335c')}}
if((O(x,y-1)===AIR||O(x,y-1)===WATER)&&y>GY&&!isGorge(x)){R(m,X,Y,T,3,'#4b4e67');R(m,X,Y,T,1,'#53566f')}break}
case STREET:if(x>=1100&&x<OW){R(m,X,Y,T,T,'#1f2032');R(m,X,Y,T,4,'#2d4d45');R(m,X,Y,T,1,'#3f6d62');for(let i=0;i<5;i++)R(m,X+hsh(x,i,9)%15,Y-1-hsh(x,i,8)%3,1,2+hsh(x,i,7)%3,i%2?'#376056':'#477b6e');R(m,X,Y+4,T,1,'#1f322d');if(O(x-1,y)===AIR)R(m,X,Y,1,T,'#1f322d');if(O(x+1,y)===AIR)R(m,X+T-1,Y,1,T,'#1f322d');break}if(x>=961){R(m,X,Y,T,T,'#23253b');R(m,X,Y,T,5,'#3a3f62');R(m,X,Y,T,1,'#4a507c');for(let i=0;i<4;i++)R(m,X+hsh(x,i,9)%14,Y+1+hsh(x,i,8)%3,2,1,i%2?'#2c2e48':'#474b70');R(m,X,Y+5,T,1,'#1d1e2f');break}R(m,X,Y,T,T,'#23253b');for(let c=0;c<3;c++){const col=['#4e506b','#474963','#555876'][hsh(x,c)%3];R(m,X+c*6-(x%2)*3,Y,5,4,col);R(m,X+c*6-(x%2)*3,Y,5,1,shade(col,18))}R(m,X,Y+4,T,2,'#1d1e2f');break;
case DECK:R(m,X,Y,T,5,'#343861');R(m,X,Y,T,1,'#44497a');R(m,X+(x%2)*8,Y+1,1,4,'#232647');R(m,X,Y+5,T,7,'#303243');R(m,X,Y+5,T,1,'#484a63');R(m,X+4,Y+8,1,1,'#20d7f3');R(m,X+12,Y+8,1,1,'#20d7f3');break;
case SAND:{const top=O(x,y-1)===WATER;R(m,X,Y,T,T,top?'#4b5174':'#404463');for(let i=0;i<6;i++)R(m,X+hsh(x,y,i)%14,Y+2+hsh(x,y,i+7)%12,2,1,i%3?'#484d71':'#555d8d');if(top){R(m,X,Y,T,2,'#565f98');if(hsh(x,y,3)%3===0)disc(m,X+4+hsh(x,y,4)%8,Y+3,2,'#4b4d67')}break}
case QUAY:R(m,X,Y,T,T,'#5f6284');R(m,X,Y+7,T,1,'#4c4e69');R(m,X+(y%2?4:11),Y,1,7,'#4c4e69');R(m,X+(y%2?10:2),Y+8,1,8,'#4c4e69');break;
case ROCK:if(x>=954&&x<=962){const top=O(x,y-1)===WATER||O(x,y-1)===AIR,d=clamp(y-GY,0,14);R(m,X,Y,T,T,shade('#353749',-d*3));for(let i=0;i<3;i++){const bx=X+hsh(x,y,i)%12,by=Y+hsh(x,y,i+3)%11,r=2+hsh(x,y,i+6)%3;disc(m,bx+2,by+2,r,shade('#494b65',-d*3));R(m,bx+1,by,2,1,shade('#606385',-d*3))}if(top){R(m,X,Y,T,2,'#545674');R(m,X,Y,T,1,'#6c6f95')}}else R(m,X,Y,T,T,'#14151c');break;
case WATER:{const canal=y===GY+10&&x<=90;const base=canal?'#2f5552':'#1f4c74';if(!canal&&O(x,y-1)===AIR){if(y-1>GY)ugBg(X,Y,x,y);else{R(m,X,Y,T,WTOP,'#2e5374');R(m,X,Y,T,1,'#44698a')}R(m,X,Y+WTOP,T,T-WTOP,base);break}R(m,X,Y,T,T,base);if(O(x,y-1)!==WATER){R(m,X,Y,T,2,canal?'#557872':'#5a9ac8');}break}
case LADDER:{if(y===GY){tileArtStreet(X,Y,x);R(m,X+2,Y,12,T,'#0a0b0f')}else if(O(x,y)===LADDER&&x===314){R(m,X,Y,T,T,'#2b5f8e')}else ugBg(X,Y,x,y);
R(m,X+3,Y,2,T,'#323760');R(m,X+11,Y,2,T,'#323760');for(let i=0;i<4;i++)R(m,X+3,Y+2+i*4,10,1,'#454b7e');if(y===GY){R(m,X+1,Y,14,1,'#303243');R(m,X+1,Y+5,14,1,'#303243')}break}
case TANK:R(m,X,Y,T,T,'#2b6a9a');R(m,X,Y,T,1,'#3a7aaa');if(x===263)R(m,X,Y,3,T,'#7a5cff');if(x===266)R(m,X+13,Y,3,T,'#7a5cff');if(y===GY+1)R(m,X,Y,T,3,'#7a5cff');if(y===GY+6)R(m,X,Y+13,T,3,'#7a5cff');
if(hsh(x,y)%3===0)R(m,X+5,Y+6,2,2,'#7ab4da');break}}
//@ tileArtStreet j96qo7
function tileArtStreet(X,Y,x){R(m,X,Y,T,T,'#23253b');R(m,X,Y,T,4,'#4e506b')}
//@ LEAK 5gpohn
const LEAK=[],DRIP=[];
//@ tree 1t1jsca
function tree(x){const X=x*T+8,Y=GY*T;R(m,X-2,Y-26,5,26,'#222546');R(m,X-1,Y-26,1,26,'#31355f');const r=11+hsh(x,3)%6;disc(m,X,Y-28-r/2,r,'#284840');disc(m,X-2,Y-30-r/2,r-3,'#335f55');disc(m,X-5,Y-33-r/2,3,'#457c6f')}
//@ WLC h2tet9
const WLC=[['#ffc874','#ff9a3a'],['#7ae0ff','#2ab0ff'],['#ff8ad8','#ff3fa0'],['#b49cff','#7a50ff'],['#ffdca0','#ffb050']];
//@ win 3os4vd
function win(c,x,y,h,lit,arch){const v=hsh(x,y,3),q=WLC[v%5];if(c===m&&lit)WINL.push({x:x+5,y:y+(h>>1),c:q[1]});
R(c,x-1,y-1,12,h+2,'#0c0d18');R(c,x,y,10,h,lit?q[0]:'#1a2236');
if(lit){R(c,x,y,10,2,shade(q[0],40));const k=(v>>>4)%4;if(k===0)for(let yy=y+3;yy<y+h;yy+=3)R(c,x,yy,10,1,dim(q[0],.62));else if(k===1){R(c,x,y+(h*.45|0),4,h-(h*.45|0),dim(q[0],.4));R(c,x+1,y+(h*.45|0)-3,2,3,dim(q[0],.4))}else if(k===2){R(c,x+6,y,4,h,dim(q[0],.55))}R(c,x,y+h-2,10,2,dim(q[0],.7))}
else{for(let i=0;i<4;i++)R(c,x+1+i,y+5-i,1,3,'#2c3a58');R(c,x,y+h-1,10,1,'#101626')}
R(c,x+5,y,1,h,'#0c0d18');R(c,x-2,y+h+1,14,1,'#4c5474');
if(!arch&&(v>>>7)%4===0){R(c,x,y+h+2,10,6,'#10121e');R(c,x+1,y+h+3,8,4,'#3c4460');for(let i=0;i<3;i++)R(c,x+2+i*2,y+h+3,1,4,'#232940');R(c,x+8,y+h+3,1,1,'#2affc0')}}
//@ face cm2s5i
function face(c,x,y,r){disc(c,x,y,r+2,'#0c0d18');disc(c,x,y,r+1,'#38e8ff');disc(c,x,y,r,'#0e1428');for(let a=0;a<12;a++){const an=a/12*Math.PI*2;R(c,Math.round(x+Math.cos(an)*(r-1)),Math.round(y+Math.sin(an)*(r-1)),1,1,a%3?'#3a4a80':'#ff3fb4')}CLOCKS.push({x,y,r});neonL(x,y,r+12,r+12,'#38e8ff',.5)}
//@ VSG 1wohzyo
const VSG=['HOTEL','BAR','NOIR','SYNTH','CAFE','CLUB','24H','LUX','CYBER','ARCADE','TECH','SOLDE','BIO','RADIO'];
//@ vsign 1ys49io
function vsign(c,x,y,s,col,fl){const h=s.length*7+5;R(c,x-1,y-1,10,h+2,'#07070f');R(c,x,y,8,h,'#12122a');R(c,x,y,8,1,col);R(c,x,y+h-1,8,1,col);R(c,x,y,1,h,dim(col,.55));R(c,x+7,y,1,h,dim(col,.55));
for(let i=0;i<s.length;i++){const lx=x+(pfw(s[i])>3?2:3),ly=y+3+i*7;ptxt(c,s[i],lx,ly,shade(col,60));SGN.push({s:s[i],x:lx,y:ly,c:shade(col,50),sc:1,w:4,fl,sx:x})}neonL(x+4,y+h/2,20,h*.8,col,.6,fl,{rf:1})}
//@ storeFront eu2ki3
function storeFront(c,b,X,Wp,G0,Y){const nc=b.nc,W=Math.min(Wp-6,b.k==='workshop'?120:190),X0=X+((Wp-W)>>1),y=G0-54;
R(c,X0-2,y-2,W+4,17,'#07070f');R(c,X0-1,y-1,W+2,15,nc);R(c,X0,y,W,13,'#101022');R(c,X0,y,W,1,dim(nc,.35));for(let i=4;i<W;i+=9)R(c,X0+i,y+1,1,11,'#171734');
const tw=pfw(b.sign);ptxt(c,b.sign,X0+((W-tw)>>1)+1,y+5,dim(nc,.4));ptxt(c,b.sign,X0+((W-tw)>>1),y+4,shade(nc,90));SGN.push({s:b.sign,x:X0+((W-tw)>>1),y:y+4,c:shade(nc,60),sc:1,w:tw});
R(c,X0-2,y+15,W+4,3,'#1c2036');R(c,X0-2,y+18,W+4,1,dim(nc,.7));for(let i=6;i<W-4;i+=14)R(c,X0+i,y+18,6,1,shade(nc,60));
for(let i=0;i<W;i+=60)neonL(X0+i+30-(i+60>W?(i+60-W)/2:0),y+8,42,20,nc,.55,0,{rf:1});neonL(X0+W/2,y+24,W*.5,16,nc,.3);
if(b.k==='store'){const bw=128,bx=X+((Wp-bw)>>1),by=Y-54;for(const px of [bx+12,bx+bw-14]){R(c,px,by+24,3,30,'#2a3048');R(c,px,by+24,1,30,'#4c5678')}R(c,bx+10,by+38,bw-20,2,'#2a3048');for(let i=bx+14;i<bx+bw-14;i+=10)for(let q=0;q<10;q++)R(c,i+q,by+28+((((i-bx-14)/10)&1)?q:9-q),1,1,'#232a42');
R(c,bx-2,by-2,bw+4,28,'#07070f');R(c,bx-1,by-1,bw+2,26,'#ff3fb4');R(c,bx,by,bw,24,'#160a24');for(let yy=by+1;yy<by+24;yy+=2)R(c,bx,yy,bw,1,'#1e0e30');const t2='GRAND MAGASIN',w2=pfw(t2,2);ptxt(c,t2,bx+((bw-w2)>>1)+1,by+5,'#7a1c58',2);ptxt(c,t2,bx+((bw-w2)>>1),by+4,'#ffd0f0',2);SGN.push({s:t2,x:bx+((bw-w2)>>1),y:by+4,c:'#ff9ae0',sc:2,w:w2});
const t3='OUVERT 24/24 · NIVEAUX 1-4',w3=pfw(t3);ptxt(c,t3,bx+((bw-w3)>>1),by+17,'#38e8ff');for(const q of [bx+20,bx+bw/2,bx+bw-20])neonL(q,by+12,44,30,'#ff3fb4',.5)}}
//@ HKIND 1cpwl9v
const HKIND={food:'pear',choco:'choc',pharm:'cross',guns:'aim',ammo:'aim',eng:'cog',tavern:'cup',fishsell:'fish'};
//@ facade fmogdl
function facade(b){
const c=m,X=b.x*T,Y=b.top*T,Wp=b.w*T,G0=b.gy*T,k=b.k,cxp=X+(Wp>>1),h5=hsh(b.x,5),nc=b.nc=b.sign?({'PHARMACY':'#2affc0','CHOCOLAT':'#ffa83a','TAVERN':'#ff3fb4','GUNSMITH':'#ff4a5a','FISH MARKET':'#38e8ff'})[b.sign]||NEO[h5%4]:NEO[h5%5];
// panelled walls, seams, grime streaks and cable runs
R(c,X,Y,Wp,G0-Y,b.wall);for(let yy=Y,r=0;yy<G0;yy+=16,r++){for(let xx=X+(r%2?-12:0);xx<X+Wp;xx+=24){const v=hsh(xx,yy,2)%7,x0=Math.max(X,xx),x1=Math.min(X+Wp,xx+24);if(x1<=x0)continue;if(v<2)R(c,x0,yy,x1-x0,16,shade(b.wall,v?-6:7));R(c,x0,yy,1,16,shade(b.wall,-14));if(v===3){R(c,x0+3,yy+3,Math.max(1,x1-x0-8),1,shade(b.wall,14));R(c,x0+3,yy+12,1,1,shade(b.wall,20))}}R(c,X,yy,Wp,1,shade(b.wall,-16));R(c,X,yy+1,Wp,1,shade(b.wall,6))}
for(let i=0;i<Wp/9;i++){const gx=X+4+hsh(b.x,i,8)%(Wp-8),gy=Y+hsh(b.x,i,9)%Math.max(8,G0-Y-30);R(c,gx,gy,1,8+hsh(b.x,i,10)%18,shade(b.wall,-11))}
R(c,X,Y,3,G0-Y,shade(b.wall,-20));R(c,X+Wp-3,Y,3,G0-Y,shade(b.wall,-20));
if(k==='church')for(let bx=X+3*T;bx<X+Wp-2*T;bx+=3*T){R(c,bx,Y+T,6,G0-Y-T,shade(b.wall,-16));R(c,bx,Y+T,1,G0-Y-T,shade(b.wall,16))}
// corner light strips
if(k!=='bwork'&&(h5>>>4)%3){const sx=(h5>>>6)%2?[X+1]:[X+1,X+Wp-2];for(const q of sx){R(c,q-1,Y+6,3,G0-Y-12,'#0c0d18');R(c,q,Y+6,1,G0-Y-12,nc);for(let yy=Y+30;yy<G0;yy+=60)neonL(q,yy,13,40,nc,.42)}}
for(let i=1;i<b.sr.length;i++){const sy=(b.top+b.sr[i])*T;R(c,X-2,sy+T-5,Wp+4,5,'#12131f');R(c,X-2,sy+T-5,Wp+4,1,'#4c5474');if(i<b.sr.length-1&&(h5>>>(8+i))%2){R(c,X+4,sy+T-2,Wp-8,1,dim(nc,.75));neonL(cxp,sy+T,Wp*.55,9,nc,.3)}}
for(let k2=0;k2<b.fl.length;k2++){const y0=(b.top+b.sr[k2+1]+1)*T,y1=(b.top+b.sr[k2])*T,hh=y1-y0-16;
for(const wx of b.win[k2]){if(k==='church'&&k2===0){R(c,X+wx-1,y0+6,12,hh+4,'#0c0d18');for(let i=0;i<hh/4;i++)R(c,X+wx+1+(i%2)*4,y0+8+i*4,4,4,['#ff3fb4','#3a7aff','#8f5cff','#2affc0'][(i+wx)%4]);R(c,X+wx+3,y0+3,4,3,'#0c0d18');neonL(X+wx+5,y0+6+hh/2,18,hh*.7,(wx&8)?'#ff3fb4':'#5a7aff',.4)}
else win(c,X+wx,y0+6,hh,hsh(wx,y0)%5<3,k==='hall'||k==='bank')}}
if(k==='bank'||k==='hall')for(let px=X+6;px<X+Wp-8;px+=14){const y0=(b.top+b.sr[1]+1)*T;if(px+6>X+b.d*T-4&&px<X+b.d*T+20)continue;R(c,px,y0,5,G0-y0,'#5a6488');R(c,px,y0,1,G0-y0,'#8a96be');R(c,px+4,y0,1,G0-y0,'#363e5c');R(c,px+2,y0+4,1,G0-y0-10,nc)}
// a conduit up the wall and a fuse box
if(k!=='church'&&Wp>110){const px=X+Wp-9;R(c,px,Y+8,2,G0-Y-8,'#20243a');R(c,px,Y+8,1,G0-Y-8,'#444c6c');for(let yy=Y+20;yy<G0;yy+=26)R(c,px-1,yy,4,2,'#2e3450');R(c,px-3,G0-26,7,9,'#0c0d18');R(c,px-2,G0-25,5,7,'#3a4260');R(c,px-1,G0-24,1,1,'#ff3f5a')}
// sliding door in a neon frame
const dX=X+b.d*T+1;R(c,dX-4,G0-34,22,34,'#0c0d18');R(c,dX-3,G0-33,20,33,nc);R(c,dX-2,G0-32,18,32,'#0c0d18');R(c,dX,G0-29,14,29,'#2a3250');R(c,dX,G0-29,14,1,'#5a6690');R(c,dX+7,G0-29,1,29,'#0c0d18');for(const q of [2,9]){R(c,dX+q,G0-24,3,9,'#9af0ff');R(c,dX+q,G0-24,3,2,'#ffffff')}R(c,dX,G0-8,14,1,'#1a2038');R(c,dX+15,G0-17,2,4,'#2affc0');R(c,dX-4,G0-2,22,2,'#4c5474');neonL(dX+7,G0-18,22,26,nc,.5,0,{rf:1});
if(k==='church'){R(c,dX-6,G0-42,26,42,'#0c0d18');R(c,dX-5,G0-41,24,41,'#8f5cff');R(c,dX-3,G0-39,20,39,'#0c0d18');R(c,dX-2,G0-38,18,38,'#2a2444');R(c,dX+7,G0-38,1,38,'#8f5cff');for(let i=0;i<4;i++)R(c,dX+1,G0-32+i*8,4,4,'#4a3a7a'),R(c,dX+10,G0-32+i*8,4,4,'#4a3a7a')}
if(k==='bwork'){const gx=X+b.d*T+8;R(c,gx-26,G0-60,52,14,'#07070f');R(c,gx-25,G0-59,50,12,'#8f5cff');R(c,gx-24,G0-58,48,10,'#12122a');GEARS.push({x:gx-12,y:G0-53});GEARS.push({x:gx+12,y:G0-53});neonL(gx,G0-53,40,18,'#8f5cff',.5)}
if(b.sign)storeFront(c,b,X,Wp,G0,Y);if(!b.sign&&!b.rs&&(k==='tavern'||k==='shop')){R(c,dX-8,G0-46,30,10,'#07070f');R(c,dX-7,G0-45,28,8,nc);R(c,dX-6,G0-44,26,6,'#12122a');const s=b.club?'CLUB':k==='tavern'?'BAR':'SHOP';ptxt(c,s,dX+7-(pfw(s)>>1),G0-43,shade(nc,80));SGN.push({s,x:dX+7-(pfw(s)>>1),y:G0-43,c:shade(nc,60),sc:1,w:16});neonL(dX+7,G0-41,30,14,nc,.55,h5%4===0,{rf:1})}
if(k==='workshop'){R(c,X+6,Y+T,4,G0-Y-T,'#3a4468');R(c,X+6,Y+T,1,G0-Y-T,'#6a78a8');R(c,X+5,Y+T*3,6,2,'#20243a');GEARS.push({x:X+Wp-22,y:b.sign?G0-72:G0-46})}
if(k==='boiler'){R(c,X+Wp-14,Y-60,10,60,'#2a3048');R(c,X+Wp-14,Y-60,2,60,'#4c5678');for(let yy=Y-54;yy<Y;yy+=12)R(c,X+Wp-14,yy,10,2,yy===Y-54?'#ff3f5a':'#1c2036');R(c,X+Wp-16,Y-62,14,3,'#12131f');CH.push({x:X+Wp-9,y:Y-62,big:1});neonL(X+Wp-9,Y-53,18,12,'#ff3f5a',.6)}
if(k==='clock'&&b.fl.length>=2){const y0=(b.top+b.sr[b.fl.length]+1)*T;face(c,cxp,y0+20,8)}
// tall blade sign over the alley
if(k!=='church'&&k!=='bwork'&&!b.sign&&b.gy===GY&&(b.x<300||b.x>=OW)&&(h5>>>12)%5<4){const s=VSG[(h5>>>14)%VSG.length],hh=s.length*7+5,sy=Y+14;if(sy+hh<G0-40){const col=NEO[(h5>>>9)%5],sx=(h5>>>17)%2?X-10:X+Wp+2;R(c,sx<X?sx+8:sx-3,sy+3,4,2,'#2a3048');R(c,sx<X?sx+8:sx-3,sy+hh-5,4,2,'#2a3048');vsign(c,sx,sy,s,col,(h5>>>19)%4===0)}}
// roofs: dark cladding with neon along the edges
const st=b.style;
if(st==='pitch'||st==='spire'){const h=st==='spire'?70:Math.min(46,Wp*.35|0);for(let r=0;r<h;r++){const ins=((Wp/2+5)*r/h)|0,xl=X-5+ins,w=Wp+10-2*ins;R(c,xl,Y-1-r,w,1,r%6===5?shade(b.roof,-14):r%6===0?shade(b.roof,16):b.roof);if(st==='pitch')for(let q=xl+6-((r/6|0)%2)*6;q<xl+w-2;q+=12)if(q>xl)R(c,q,Y-1-r,1,1,shade(b.roof,-14));const e=Math.max(1,Math.ceil((Wp/2+5)/h));R(c,xl,Y-1-r,e,1,nc);R(c,xl+w-e,Y-1-r,e,1,nc)}R(c,X-6,Y-1,Wp+12,2,'#0c0d18');
neonL(cxp,Y-h*.5,Wp*.55,h*.7,nc,.26);
if(st==='spire'){R(c,cxp,Y-h-12,1,12,'#8a96be');BLK.push({x:cxp,y:Y-h-13});face(c,cxp,Y+20,7)}
else{const n=1+(hsh(b.x,2)%2);for(let i=0;i<n;i++){const chx=X+8+hsh(b.x,i)%(Wp-24),rh=h*(1-Math.abs(chx+3-cxp)/(Wp/2+5));R(c,chx,Y-rh-8,8,rh>12?14:10,'#1c2036');R(c,chx,Y-rh-8,8,1,'#5a6690');R(c,chx+1,Y-rh-5,6,3,'#0c0d18');for(let q=0;q<3;q++)R(c,chx+1+q*2,Y-rh-5,1,3,'#3a4260');CH.push({x:chx+4,y:Y-rh-8})}
if(h5%3===0){R(c,cxp,Y-h-20,1,20,'#6a78a8');R(c,cxp-3,Y-h-14,7,1,'#6a78a8');R(c,cxp-2,Y-h-10,5,1,'#6a78a8');BLK.push({x:cxp,y:Y-h-21})}}}
if(st==='mansard'){for(let r=0;r<20;r++){const ins=r*.5|0;R(c,X-3+ins,Y-1-r,Wp+6-2*ins,1,r%4?b.roof:shade(b.roof,-14))}R(c,X+7,Y-21,Wp-14,1,nc);neonL(cxp,Y-20,Wp*.5,10,nc,.35);for(let dx=X+10;dx<X+Wp-14;dx+=26){const q=WLC[hsh(dx,Y)%5];R(c,dx,Y-16,12,13,'#0c0d18');R(c,dx+1,Y-15,10,1,'#4c5474');R(c,dx+2,Y-13,8,9,q[0]);R(c,dx+6,Y-13,1,9,'#0c0d18');WINL.push({x:dx+6,y:Y-9,c:q[1]})}
const chx=X+Wp-16;R(c,chx,Y-30,8,12,'#1c2036');R(c,chx,Y-30,8,1,'#5a6690');CH.push({x:chx+4,y:Y-30});R(c,X+12,Y-46,1,25,'#6a78a8');disc(c,X+15,Y-36,4,'#4c5678');disc(c,X+16,Y-37,3,'#1c2036');R(c,X+12,Y-38,5,1,'#8a96be');BLK.push({x:X+12,y:Y-47})}
if(st==='flat'){R(c,X-2,Y-6,Wp+4,6,'#1c2036');R(c,X-2,Y-7,Wp+4,1,'#5a6690');R(c,X+2,Y-3,Wp-4,1,nc);neonL(cxp,Y-3,Wp*.55,10,nc,.35);const tx=X+Wp-32;R(c,tx,Y-24,24,17,'#0c0d18');R(c,tx+1,Y-23,22,16,'#323a58');R(c,tx+1,Y-23,22,1,'#5a6690');for(const q of [7,17]){disc(c,tx+q,Y-14,4,'#12131f');disc(c,tx+q,Y-14,3,'#232a42');R(c,tx+q-3,Y-14,7,1,'#4c5678');R(c,tx+q,Y-17,1,7,'#4c5678')}
R(c,X+10,Y-15,8,8,'#1c2036');R(c,X+10,Y-15,8,1,'#5a6690');CH.push({x:X+14,y:Y-15});R(c,X+26,Y-34,1,28,'#6a78a8');for(let i=0;i<3;i++)R(c,X+23+i,Y-31+i*5,7-i*2,1,'#6a78a8');BLK.push({x:X+26,y:Y-35})}
if(st==='church'){R(c,X-2,Y-6,Wp+4,6,shade(b.roof,-10));R(c,X+4*T,Y-3,Wp-8*T,1,'#8f5cff');for(const tx of[X,X+Wp-4*T]){R(c,tx,Y-5*T,4*T,5*T,'#363c58');for(let yy=Y-5*T+8;yy<Y;yy+=8)R(c,tx,yy,4*T,1,'#2a3048');R(c,tx,Y-5*T,1,5*T,'#5a6690');R(c,tx,Y-5*T,4*T,5,'#1c2036');for(let i=0;i<3;i++){R(c,tx+10+i*16,Y-4*T+6,6,22,'#0c0d18');R(c,tx+12+i*16,Y-4*T+8,2,18,i%2?'#ff3fb4':'#8f5cff');neonL(tx+13+i*16,Y-4*T+17,12,20,i%2?'#ff3fb4':'#8f5cff',.5)}R(c,tx-2,Y-5*T-2,4*T+4,3,'#5a6690')}
for(let r=0;r<120;r++){const hw=Math.max(1,(r/5)|0);R(c,cxp-hw,Y-128+r,hw*2+1,1,r%5?'#28304e':'#1c2238');R(c,cxp-hw,Y-128+r,1,1,'#8f5cff');R(c,cxp+hw,Y-128+r,1,1,'#8f5cff');if(r>20)R(c,cxp-(hw>>1),Y-128+r,1,1,'#38405f')}R(c,cxp,Y-142,1,14,'#c0b0ff');R(c,cxp-3,Y-136,7,1,'#c0b0ff');neonL(cxp,Y-70,34,80,'#8f5cff',.4);BLK.push({x:cxp,y:Y-143});
const ry=(b.top+b.sr[2]+1)*T+22;disc(c,cxp,ry,15,'#8f5cff');disc(c,cxp,ry,14,'#0c0d18');disc(c,cxp,ry,12,'#2a3a9a');for(let a=0;a<8;a++){const an=a*Math.PI/4;disc(c,cxp+Math.cos(an)*7,ry+Math.sin(an)*7,3,['#ff3fb4','#38e8ff'][a%2])}disc(c,cxp,ry,3,'#ffffff');neonL(cxp,ry,34,34,'#c04aff',.6)}
R(c,X-2,Y-1,Wp+4,1,'#07070f');
// a hologram over the shops
if(b.store&&b.k!=='bwork'){const rt=st==='pitch'?Math.min(46,Wp*.35|0):st==='mansard'?20:8,d0=(b.store.find(Boolean)||{d:['food']}).d[0];HOLO.push({x:cxp,y:Y-rt-(b.k==='store'?66:24),k:b.k==='store'?'swiss':HKIND[d0]||'swiss',c:nc})}else if(k==='tavern'||(k==='clock'&&h5%2))HOLO.push({x:cxp,y:Y-(st==='pitch'?Math.min(46,Wp*.35|0):20)-26,k:k==='tavern'?'cup':'cog',c:nc});
// cellar seen from the street side
if(!b.noBase){const by=(GY+1)*T;R(c,X,by,Wp,5*T,'#20202e');for(let yy=by;yy<by+5*T;yy+=8)R(c,X,yy,Wp,1,'#181824');R(c,X+T,by+T,(b.w-2)*T,3*T,'#101018');
for(const d of b.doors)if(d.cel){const ax=(b.x+(d.lx===1?0:b.w-2))*T;for(let yy=GY+2;yy<=GY+4;yy++)for(let xx=0;xx<2;xx++)brick(ax+xx*T,yy*T,b.x+xx,yy,'#22222e');const dx2=(b.x+d.lx)*T+1;R(c,dx2-1,(GY+5)*T-29,16,29,'#2affc0');R(c,dx2,(GY+5)*T-28,14,28,'#0c0d18');R(c,dx2+1,(GY+5)*T-27,12,27,'#2a3250');R(c,dx2+9,(GY+5)*T-14,2,2,'#2affc0');neonL(dx2+6,(GY+5)*T-18,30,28,'#2affc0',.55,0,{ug:1})}}}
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
{const s='GENEVA AIRPORT',w=pfw(s,3),x=cx-(w>>1);R(m,x-34,G-H-33,w+44,27,'#0a0b18');R(m,x-34,G-H-33,w+44,1,'#38e8ff');R(m,x-34,G-H-7,w+44,1,'#ff3fb4');ptxt(m,s,x+1,G-H-26,'#123c5a',3);ptxt(m,s,x,G-H-27,'#e8fbff',3);const px=x-22,py=G-H-19;R(m,px-7,py,16,3,'#ff3fb4');R(m,px-1,py-7,3,16,'#ff3fb4');R(m,px-7,py-3,2,8,'#ff3fb4');R(m,px+1,py-4,2,10,'#ff3fb4');neonL(cx-8,G-H-23,w*.6,30,'#38e8ff',.5)}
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
for(let i=0;i<3;i++){const x=X0+96+i*78,c=['#ff3fb4','#38e8ff','#ffa83a'][i],n=['LÉMANAIR','ALPINA','AERO SHOP'][i];R(m,x,G-92,62,14,'#0a0b18');R(m,x,G-92,62,1,c);R(m,x,G-79,62,1,c);ptxt(m,n,x+31-(pfw(n)>>1),G-88,c);neonL(x+31,G-85,42,16,c,.45);R(m,x+4,G-78,2,56,'#2c3258');R(m,x+56,G-78,2,56,'#2c3258');
R(m,x,G-24,62,24,'#5a64a0');R(m,x-2,G-26,66,3,'#aab4e6');R(m,x,G-20,62,1,c);R(m,x+4,G-16,24,14,'#4a5288');R(m,x+34,G-16,24,14,'#4a5288');R(m,x+38,G-37,13,10,'#14182e');R(m,x+39,G-36,11,7,'#7ae8ff');R(m,x+43,G-27,3,2,'#14182e');
}
// departures board
{const x=X0+362,y=C+32;R(m,x+20,C,2,32,'#4a5288');R(m,x+150,C,2,32,'#4a5288');R(m,x,y,172,66,'#07080f');R(m,x,y,172,1,'#ffd040');R(m,x,y+65,172,1,'#38e8ff');ptxt(m,'DEPARTURES',x+6,y+5,'#ffd040',2);ptxt(m,'GATE',x+92,y+10,'#7a84ba');[['CHILLON','','','#2affc0'],['LAC LÉMAN','','','#2affc0'],['ZURICH','A3','CANCELLED','#ff5a6a'],['NEO TOKYO','A7','DELAYED','#ffa83a'],['LUGANO','B2','CANCELLED','#ff5a6a']].forEach((q,i)=>{const yy=y+20+i*9;ptxt(m,q[0],x+6,yy,'#ffb03a');ptxt(m,q[1],x+96,yy,'#e8ecff');ptxt(m,q[2],x+118,yy,q[3])});neonL(x+86,y+34,100,44,'#ffb03a',.3)}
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
{const x=AED+250,y=G-44,L=300,b='#d8def4',s='#9aa4cc';for(let i=0;i<L;i++){const nose=i>L-34?Math.pow((i-L+34)/34,2)*12:0,tail=i<80?(1-i/80)*17:0;R(m,x+i,Math.round(y-13+nose*.8),1,Math.round(28-nose*1.5-tail),b);R(m,x+i,Math.round(y+15-nose*.7-tail)-4,1,4,s)}for(let k=0;k<44;k++)R(m,x+4+Math.round(k*.62),y-13-k,Math.round(38-k*.5),1,k>16&&k<24?'#ffd040':'#c02a5a');R(m,x-6,y-10,40,4,'#9aa4cc');for(let i=0;i<24;i++)R(m,x+56+i*8,y-6,4,5,hsh(i,4,308)%4?'#ffdca0':'#2c3a5c');R(m,x+30,y+2,L-46,2,'#c02a5a');R(m,x+L-27,y-6,13,5,'#16304a');ptxt(m,'LÉMANAIR',x+110,y-12,'#c02a5a');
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
//@ ICONS 4ljjto
const ICONS={skull:['..#####..','.#######.','#########','#..###..#','#..###..#','####.####','.#######.','..#.#.#..','..#.#.#..'],glass:['#########','.#.....#.','..#####..','...###...','....#....','....#....','....#....','..#####..'],lips:['..##.##..','.#######.','###...###','#.#####.#','.#######.','..#####..'],eye:['...###...','.##...##.','#..###..#','#..###..#','.##...##.','...###...'],bolt:['....###.','...###..','..###...','.######.','...###..','..###...','.##.....','.#......'],card:['...#...','..###..','.#####.','#######','#######','.#.#.#.','...#...','..###..'],flame:['...#....','...##...','..###.#.','.####.##','.#######','###..###','##....##','.##..##.','..####..'],note:['...#####','...#...#','...#...#','...#...#','.###.###','####.###','.##...#.']};
//@ icon 1qwt1ca
function icon(k,cx,cy,sc,col){const G=ICONS[k],w=G[0].length;for(let r=0;r<G.length;r++)for(let i=0;i<w;i++)if(G[r][i]==='#'){const x=Math.round(cx+(i-w/2)*sc),y=Math.round(cy+(r-G.length/2)*sc);R(m,x,y,sc,sc,col);if(sc>1)R(m,x,y,sc,1,shade(col,60))}neonL(cx,cy,w*sc*.9,G.length*sc*.9,col,.6,0)}
//@ unwin aa9fun
const unwin=(x0,y0,x1,y1)=>{for(let i=WINL.length-1;i>=0;i--){const w=WINL[i];if(w.x>=x0&&w.x<x1&&w.y>=y0&&w.y<y1)WINL.splice(i,1)}};
//@ TAGS 68uit7
const TAGS=['KAOS','ZONE 7','RATS','PÂQUIS','NO GODS','VOID','1984','BRUIT','LOBO','XR-9','MERDE','NEON EST MORT'];
//@ graffiti 5wu3oc
function graffiti(x,y,sd,big){const col=PAQC[hsh(sd,1,71)%6],c2=PAQC[hsh(sd,2,71)%6],s=TAGS[hsh(sd,3,71)%TAGS.length],sc=big?2:1,w=pfw(s,sc);m.globalAlpha=.3;for(let i=0;i<7;i++)disc(m,x+hsh(sd,i,72)%Math.max(4,w),y+2+hsh(sd,i,73)%(6*sc),3*sc,c2);m.globalAlpha=.85;ptxt(m,s,x+1,y+1,'#0a0a14',sc);ptxt(m,s,x,y,col,sc);for(let i=0;i<4;i++){const dx=x+hsh(sd,i,74)%Math.max(4,w);R(m,dx,y+5*sc,1,3+hsh(sd,i,75)%7,col)}m.globalAlpha=1}
//@ slum tjs0s1
function slum(b,soft){facade(b);const X=b.x*T,Y=b.top*T,Wp=b.w*T,G0=b.gy*T,q=(i,k)=>hsh(b.x+i,k,81);
m.globalAlpha=soft?.14:.3;R(m,X,Y,Wp,G0-Y,'#0c0a12');m.globalAlpha=1;for(let i=0;i<Wp;i+=3){const h=10+q(i,1)%38;m.globalAlpha=.32;R(m,X+i,G0-h,3,h,'#07060c');m.globalAlpha=.22;R(m,X+i,Y,3,6+q(i,2)%30,'#07060c')}m.globalAlpha=1;
for(let i=0;i<(soft?2:5);i++){const w=12+q(i,3)%18,h=8+(q(i,4)%3)*4,px=X+6+q(i,5)%Math.max(1,Wp-w-12),py=Y+20+q(i,6)%Math.max(1,G0-Y-90);let hit=0;for(let k=0;k<b.fl.length;k++)for(const wx of b.win[k])if(px<X+wx+14&&px+w>X+wx-3)hit=1;if(hit)continue;for(let r=0;r<h;r+=4){const o=(r*7+i*3)%5;R(m,px+o,py+r,w-o,4,'#5a3440');R(m,px+o,py+r+3,w-o,1,'#2c1a24');for(let xx=px+o+(r%8?0:4);xx<px+w;xx+=8)R(m,xx,py+r,1,3,'#2c1a24')}}
for(let k=0;k<b.fl.length;k++){const y0=(b.top+b.sr[k+1]+1)*T,hh=(b.top+b.sr[k])*T-y0-16;for(const wx of b.win[k]){const v=hsh(X+wx,k,82)%10,x=X+wx;if(v<(soft?2:4)){unwin(x-2,y0,x+14,y0+hh+12);R(m,x-1,y0+5,12,hh+2,'#08080f');for(let i=0;i<3;i++){const yy=y0+8+i*(hh/3|0);R(m,x-3,yy+(i%2),16,4,i%2?'#5a4638':'#4a3a30');R(m,x-3,yy+(i%2),16,1,'#7a6250');R(m,x-2,yy+1+(i%2),1,1,'#1a1410');R(m,x+11,yy+1+(i%2),1,1,'#1a1410')}}else if(v<6){R(m,x+2,y0+8,3,4,'#08080f');R(m,x+4,y0+11,4,5,'#08080f');R(m,x+1,y0+10,1,7,'#9ab0c8');R(m,x+7,y0+9,1,5,'#9ab0c8')}}}
if(!b.sign&&!b.club||q(0,9)%2)graffiti(X+8+q(1,8)%Math.max(1,Wp-60),G0-20-q(2,8)%10,b.x,q(3,8)%3===0);if(Wp>150)graffiti(X+Wp-56,G0-16-q(4,8)%14,b.x+5,0);
for(let i=0;i<2;i++){let y=Y+10+q(i,11)%30;const sg=8+q(i,12)%10;for(let xx=0;xx<Wp;xx++)R(m,X+xx,Math.round(y+Math.sin(xx/Wp*Math.PI)*sg),1,1,'#07070d')}
for(let i=0;i<3;i++){const px=X+10+q(i,13)%(Wp-24);if(Math.abs(px-(X+b.d*T))<26)continue;if(i<2){disc(m,px,G0-4,4,'#14141e');disc(m,px+6,G0-3,3,'#1c1c2a');R(m,px-1,G0-9,2,2,'#2c2c40')}else{for(let r=0;r<12;r++)R(m,px,G0-34+r,9,1,r%4===1?'#c8c0a8':'#8a8470');R(m,px+2,G0-30,5,3,PAQC[q(i,14)%6])}}}
//@ club 1py8ml7
function club(b){const C=b.club;slum(b,1);const X=b.x*T,Wp=b.w*T,G0=b.gy*T,cx=X+(Wp>>1),dX=X+b.d*T+8,nc=C.c,n2=C.c2,y0=G0-88;
unwin(X,y0,X+Wp,G0);R(m,X,y0,Wp,88,'#0d0a18');for(let yy=y0+4;yy<G0;yy+=9)R(m,X,yy,Wp,1,'#171128');for(let xx=X+4;xx<X+Wp;xx+=22)R(m,xx,y0,1,88,'#171128');R(m,X,y0,Wp,2,nc);R(m,X,y0+3,Wp,1,dim(nc,.5));
const sc=pfw(b.sg,3)<Wp-14?3:2,tw=pfw(b.sg,sc),sx=cx-(tw>>1),sy=y0+13;R(m,sx-7,sy-6,tw+14,sc*5+12,'#07070f');for(const [i,c] of [[6,nc],[4,n2]]){R(m,sx-i,sy-i+1,tw+i*2,1,c);R(m,sx-i,sy+sc*5+i-2,tw+i*2,1,c);R(m,sx-i,sy-i+1,1,sc*5+i*2-2,c);R(m,sx+tw+i-1,sy-i+1,1,sc*5+i*2-2,c)}signW(b.sg,sx,sy,nc,sc,C.fl);neonL(cx,sy+8,tw*.75+20,34,nc,.75,C.fl);
for(let i=0;i<=tw+14;i+=7){BULB.push({x:sx-7+i,y:sy-8,c:'#ffe0a0',p:i/7,g:3},{x:sx-7+i,y:sy+sc*5+7,c:'#ffe0a0',p:i/7+1,g:3})}
for(const wx of [X+10,X+Wp-34]){if(Math.abs(wx+12-dX)<26)continue;R(m,wx-2,G0-42,28,32,'#07070f');R(m,wx-1,G0-41,26,30,n2);R(m,wx,G0-40,24,28,dim(n2,.45));for(let i=0;i<28;i+=3)R(m,wx,G0-40+i,24,1,dim(n2,.62));DANCE.push({x:wx+12,y:G0-13,c:'#0a0612',p:wx});neonL(wx+12,G0-26,26,26,n2,.6)}
R(m,dX-15,G0-44,30,44,'#07070f');R(m,dX-13,G0-42,26,42,nc);R(m,dX-11,G0-40,22,40,'#12081e');R(m,dX-10,G0-39,20,39,dim(nc,.4));for(let i=0;i<18;i++)R(m,dX-10,G0-39+i*2,20,1,dim(nc,.25+i*.02));R(m,dX-1,G0-39,2,39,'#0a0612');neonL(dX,G0-16,34,32,nc,.8);
for(const q of [-22,20]){R(m,dX+q,G0-15,2,15,'#c8a040');R(m,dX+q-1,G0-17,4,3,'#ffe08a')}for(let i=0;i<9;i++)R(m,dX-31+i,G0-13+Math.round(Math.sin(i/8*Math.PI)*3),1,2,'#a0203a');R(m,dX-13,G0-1,26,1,n2);
const iy=b.top*T+30;R(m,cx-23,iy-22,46,44,'#08080f');R(m,cx-22,iy-21,44,42,'#120c1e');icon(C.i,cx,iy,4,n2)}
//@ GOLD 1p7tqa7
const GOLD='#e8b84a',GOLDH='#ffe6a0';
//@ casino dwpzpm
function casino(b){const X=b.x*T,Y=b.top*T,Wp=b.w*T,G0=b.gy*T,cx=X+(Wp>>1);b.nc=GOLD;const wl='#3a2454',wd='#2c1a42';R(m,X,Y,Wp,G0-Y,wl);for(let yy=Y;yy<G0;yy+=10)R(m,X,yy,Wp,1,wd);
R(m,X-4,Y-7,Wp+8,8,'#4c3270');R(m,X-4,Y-7,Wp+8,1,GOLDH);R(m,X-4,Y,Wp+8,2,GOLD);for(let xx=X;xx<X+Wp;xx+=16){R(m,xx+4,Y-13,8,6,'#4c3270');R(m,xx+4,Y-13,8,1,GOLD)}
const f1=(b.top+b.sr[1])*T;R(m,X-3,f1,Wp+6,8,'#4c3270');R(m,X-3,f1,Wp+6,1,GOLDH);R(m,X-3,f1+7,Wp+6,1,GOLD);
for(let i=0;i<=10;i++){const px=X+4+Math.round(i*(Wp-16)/10);if(Math.abs(px+4-cx)<62)continue;for(const [a,z] of [[Y+4,f1],[f1+9,G0]]){R(m,px,a,9,z-a,'#5c4286');R(m,px,a,2,z-a,'#7a5cac');R(m,px+7,a,2,z-a,'#3c2860');R(m,px-2,a,13,4,GOLD);R(m,px-2,z-5,13,5,GOLD);R(m,px-2,a,13,1,GOLDH)}}
for(let i=0;i<10;i++){const wx=X+4+Math.round((i+.5)*(Wp-16)/10)-6;if(Math.abs(wx+10-cx)<66)continue;for(const [a,h] of [[Y+16,48],[f1+20,62]]){for(let r=0;r<h;r++){const hw=r<10?Math.round(Math.sqrt(100-(10-r)**2)):10;R(m,wx+10-hw-2,a+r-2,hw*2+4,1,GOLD);R(m,wx+10-hw,a+r,hw*2,1,r%12===11?'#6a4a20':r<h*.55?'#ffd890':'#ffbc62')}R(m,wx+9,a,2,h,'#6a4a20');WINL.push({x:wx+10,y:a+h*.35,c:'#ffb040'},{x:wx+10,y:a+h*.75,c:'#ffb040'})}}
// the entrance bay with the great sign and a gilded dome
R(m,cx-66,Y-24,132,G0-Y+24,'#4a2e6e');R(m,cx-66,Y-24,3,G0-Y+24,GOLD);R(m,cx+63,Y-24,3,G0-Y+24,GOLD);R(m,cx-70,Y-28,140,5,GOLD);R(m,cx-70,Y-28,140,1,GOLDH);
for(let r=0;r<34;r++){const hw=Math.round(46*Math.sqrt(1-(r/34)**2));R(m,cx-hw,Y-29-r,hw*2,1,r%5?'#b8862e':GOLD);for(let q=-3;q<=3;q++)R(m,Math.round(cx+hw*q/3.4),Y-29-r,1,1,'#8a6020')}R(m,cx-1,Y-78,3,16,GOLDH);disc(m,cx,Y-80,4,GOLDH);BLK.push({x:cx,y:Y-86});neonL(cx,Y-44,60,34,'#ffb040',.5);
const SY=G0-104;R(m,cx-61,SY-14,122,46,'#07060c');R(m,cx-60,SY-13,120,44,'#1a0e24');const tw=pfw('CASINO',4);signW('CASINO',cx-(tw>>1),SY-6,'#ffcf5a',4);const t2='DU LAC';signW(t2,cx-(pfw(t2,2)>>1),SY+18,'#ff4a6a',2);neonL(cx,SY+8,86,40,'#ffb040',.85);
for(let i=0;i<=30;i++)BULB.push({x:cx-60+i*4,y:SY-13,c:'#ffe9b0',p:i,g:4},{x:cx-60+i*4,y:SY+30,c:'#ffe9b0',p:i+1,g:4});for(let i=1;i<11;i++)BULB.push({x:cx-60,y:SY-13+i*4,c:'#ffe9b0',p:i,g:4},{x:cx+60,y:SY-13+i*4,c:'#ffe9b0',p:i+1,g:4});
{const ry=Y+30;disc(m,cx,ry,19,GOLD);disc(m,cx,ry,17,'#12080c');for(let a=0;a<24;a++){const an=a/24*6.283;for(let q=11;q<16;q++)R(m,Math.round(cx+Math.cos(an)*q),Math.round(ry+Math.sin(an)*q),2,2,a%2?'#c01a34':'#1a1a22')}disc(m,cx,ry,10,'#1e7a4a');disc(m,cx,ry,4,GOLD);neonL(cx,ry,26,26,'#ff5a4a',.4)}
// canopy, doors, steps and the red carpet
for(let r=0;r<9;r++)R(m,cx-50-r,G0-62+r,100+r*2,1,r===8?GOLDH:r%3?'#8a1430':'#a81c3c');for(let i=0;i<=18;i++)BULB.push({x:cx-57+Math.round(i*6.4),y:G0-52,c:'#fff0c0',p:i,g:5});
R(m,cx-44,G0-50,88,50,'#120a1a');for(const dx of [-30,-10,10,30]){R(m,cx+dx-9,G0-46,18,42,GOLD);R(m,cx+dx-8,G0-45,16,41,'#ffce7a');R(m,cx+dx-8,G0-45,16,12,'#fff0c4');R(m,cx+dx,G0-45,1,41,'#8a6020');R(m,cx+dx-3,G0-24,2,6,'#7a5418')}neonL(cx,G0-24,74,42,'#ffc060',.75);
for(let i=0;i<3;i++)R(m,cx-48-i*4,G0-4+i,96+i*8,2,['#8a82a8','#7a7298','#6a6288'][i]);R(m,cx-15,G0-6,30,6,'#b01c38');R(m,cx-15,G0-6,2,6,GOLD);R(m,cx+13,G0-6,2,6,GOLD);
for(const q of [-64,58]){R(m,cx+q,G0-14,8,14,GOLD);disc(m,cx+q+4,G0-20,7,'#2c6a4c');disc(m,cx+q+3,G0-24,5,'#3d8a60')}BEAM.push({x:cx-54,y:Y-28,p:0},{x:cx+54,y:Y-28,p:2})}
//@ resto 1h06d8c
function resto(b){const S=b.rs;b.wall=S.w;facade(b);const X=b.x*T,Wp=b.w*T,G0=b.gy*T,cx=X+(Wp>>1),dX=X+b.d*T+8,y0=G0-58,tw=pfw(b.sg,S.sc||1),nc=S.c;unwin(X,y0,X+Wp,G0);
R(m,X+2,y0,Wp-4,58,'#2a1c22');R(m,X+2,y0,Wp-4,1,GOLD);R(m,X+3,y0+2,Wp-6,14,'#140d14');R(m,X+3,y0+15,Wp-6,1,GOLD);signW(b.sg,cx-(tw>>1),y0+(S.sc>1?4:6),nc,S.sc||1);neonL(cx,y0+9,Wp*.42,18,nc,.45);
for(let xx=X+4;xx<X+Wp-4;xx++){const st=((xx-X)>>3)%2;R(m,xx,y0+16,1,10,st?S.a:'#f0e6d8');R(m,xx,y0+26,1,((xx-X)%8)<6?2:0,st?dim(S.a,.8):'#c8bcae')}
for(const [a,z] of [[X+8,dX-15],[dX+15,X+Wp-8]]){if(z-a<16)continue;R(m,a-1,G0-29,z-a+2,20,GOLD);R(m,a,G0-28,z-a,18,'#ffcf8a');R(m,a,G0-28,z-a,5,'#ffe9c0');for(let xx=a+12;xx<z-4;xx+=14)R(m,xx,G0-28,1,18,'#7a5a2a');for(let xx=a+5;xx<z-8;xx+=17){R(m,xx,G0-15,9,2,'#fff8ec');R(m,xx+4,G0-13,1,4,'#4a3018');R(m,xx+4,G0-18,1,3,'#fffbe0')}for(let xx=a+10;xx<z;xx+=26)WINL.push({x:xx,y:G0-19,c:'#ffb050'})}
R(m,dX-11,G0-33,22,33,'#1a1014');R(m,dX-9,G0-31,18,31,GOLD);R(m,dX-8,G0-30,16,30,'#5a2c2c');R(m,dX-5,G0-27,10,16,'#ffd89a');R(m,dX+4,G0-12,2,3,GOLDH);
for(const q of [X+3,X+Wp-13]){if(Math.abs(q+5-dX)<18)continue;R(m,q,G0-7,10,7,'#5a3a5a');disc(m,q+5,G0-11,5,'#2f6a4c');disc(m,q+3,G0-13,3,'#46906a');R(m,q+6,G0-13,1,1,'#ff8ab0')}neonL(dX,G0-20,40,34,'#ffb860',.3)}
//@ hotel z9es9b
function hotel(b){facade(b);const S=b.hs,X=b.x*T,Y=b.top*T,Wp=b.w*T,G0=b.gy*T,cx=X+(Wp>>1),dX=X+b.d*T+8,nc=S.c;for(let k=1;k<b.fl.length;k++){const y=(b.top+b.sr[k])*T;for(const wx of b.win[k]){R(m,X+wx-4,y-13,18,1,S.r);for(let i=0;i<18;i+=3)R(m,X+wx-4+i,y-12,1,8,S.r);R(m,X+wx-5,y-5,20,2,'#14141f')}}
const tw=pfw(b.sg,2);R(m,cx-(tw>>1)-5,Y-26,tw+10,18,'#08080f');signW(b.sg,cx-(tw>>1),Y-22,nc,2,S.fl);neonL(cx,Y-17,tw*.6,18,nc,.6,S.fl);R(m,cx-(tw>>1),Y-8,2,8,'#3a3f58');R(m,cx+(tw>>1)-2,Y-8,2,8,'#3a3f58');
for(let r=0;r<6;r++)R(m,dX-24-r,G0-46+r,48+r*2,1,r===5?GOLDH:S.a);R(m,dX-26,G0-39,2,39,S.r);R(m,dX+24,G0-39,2,39,S.r);LAMPS.push({x:dX-16,y:G0-38,c:'#ffc070'},{x:dX+16,y:G0-38,c:'#ffc070'})}
//@ gare 56ice6
function gare(b){const X=b.x*T,Y=b.top*T,Wp=b.w*T,G0=b.gy*T,cx=X+(Wp>>1);b.nc='#38e8ff';for(let r=0;r<56;r++){const hw=Math.round((Wp/2-20)*Math.sqrt(1-(r/56)**2));R(m,cx-hw,Y-7-r,hw*2,1,r%14===13?'#5a7a9a':'#2a4a66');}for(let q=-6;q<=6;q++)for(let r=0;r<56;r++){const hw=(Wp/2-20)*Math.sqrt(1-(r/56)**2);R(m,Math.round(cx+hw*q/6.05),Y-7-r,1,1,'#6a8cae')}neonL(cx,Y-26,Wp*.42,40,'#4ac8ff',.4);
R(m,X,Y,Wp,G0-Y,'#666c92');for(let yy=Y,r=0;yy<G0;yy+=8,r++){R(m,X,yy,Wp,1,'#575c80');for(let xx=X+(r%2?8:0);xx<X+Wp;xx+=16)R(m,xx,yy,1,8,'#575c80')}R(m,X-4,Y-7,Wp+8,8,'#7e85ae');R(m,X-4,Y-7,Wp+8,1,'#a2a9d0');R(m,X-2,Y+1,Wp+4,2,'#474b6a');
for(let i=0;i<7;i++){const wx=X+22+i*Math.round((Wp-44)/7)+8,ww=54,a=Y+26,mid=i===3;if(mid)continue;const h=G0-a-(i===3?0:14);for(let r=0;r<h;r++){const hw=r<27?Math.round(Math.sqrt(729-(27-r)**2)):27;R(m,wx+27-hw-3,a+r-3,hw*2+6,1,'#8088b2');R(m,wx+27-hw,a+r,hw*2,1,r%22===21?'#2a3a56':r<h*.5?'#a8dcf4':'#6ab0d8')}for(const q of [9,18,27,36,45])R(m,wx+q,a+8,1,h-8,'#2a3a56');for(let q=0;q<3;q++)WINL.push({x:wx+14+q*13,y:a+30+q*22,c:'#5ac0ff'})}
// centre bay: clock over the doors
R(m,cx-46,Y-26,92,G0-Y+26,'#727aa2');R(m,cx-46,Y-26,2,G0-Y+26,'#8e96c0');R(m,cx+44,Y-26,2,G0-Y+26,'#565c80');R(m,cx-50,Y-31,100,6,'#8e96c0');for(let r=0;r<12;r++)R(m,cx-44+r*3,Y-32-r,88-r*6,1,'#7e85ae');
face(m,cx,Y+2,19);CLOCKS.push({x:cx,y:Y+2,r:18});neonL(cx,Y+2,40,40,'#ffffff',.35);
const s1='GARE CORNAVIN',tw=pfw(s1,2);R(m,cx-(tw>>1)-7,Y+30,tw+14,20,'#0a0e18');R(m,cx-(tw>>1)-7,Y+30,tw+14,1,'#38e8ff');R(m,cx-(tw>>1)-7,Y+49,tw+14,1,'#38e8ff');signW(s1,cx-(tw>>1),Y+35,'#8feaff',2);neonL(cx,Y+40,tw*.62,22,'#38e8ff',.6);
R(m,cx-40,G0-50,80,50,'#141826');for(const dx of [-26,0,26]){R(m,cx+dx-11,G0-46,22,46,'#8e96c0');R(m,cx+dx-10,G0-45,20,45,'#bfeaff');R(m,cx+dx-10,G0-45,20,14,'#e8faff');R(m,cx+dx,G0-45,1,45,'#2a3a56')}neonL(cx,G0-22,62,36,'#9ae4ff',.6);
R(m,cx-60,G0-56,120,5,'#2a3048');R(m,cx-60,G0-56,120,1,'#38e8ff');for(const q of [-58,55]){R(m,cx+q,G0-51,3,51,'#3a4260')}
for(const q of [X+10,X+Wp-20]){R(m,q,Y-40,1,33,'#aab2d8');R(m,q+1,Y-40,12,9,'#d8203a');R(m,q+5,Y-38,3,5,'#ffffff');R(m,q+4,Y-37,5,3,'#ffffff')}}
//@ villa 1mfprdn
function villa(b){const X=b.x*T,Y=b.top*T,Wp=b.w*T,G0=b.gy*T,V=b.vl,dX=X+b.d*T+8,n=b.fl.length;b.nc=V.c;const W1='#c4c8e6',W2='#a6abd0',W3='#8c91ba';
for(let k=0;k<n;k++){const y0=(b.top+b.sr[k+1])*T,y1=(b.top+b.sr[k])*T,sh=k?(V.sh||0)*T:0,x0=X+(k%2?sh:0),x1=X+Wp-(k%2?0:sh);R(m,x0,y0,x1-x0,y1-y0,W1);R(m,x0,y0,x1-x0,5,'#dde0f6');R(m,x0,y0+5,x1-x0,1,W3);R(m,x1-5,y0+6,5,y1-y0-6,W2);
if(sh){const a=k%2?X:X+Wp-sh;R(m,a,y1-12,sh,1,'#e8ecff');for(let i=0;i<sh;i+=5)R(m,a+i,y1-11,1,11,'#9ad8f0');for(let i=4;i<sh-6;i+=14){disc(m,a+i+3,y1-6,4,'#3a7a58');disc(m,a+i+1,y1-8,2,'#58a07a')}}
const wd=V.wd&&k===n-1?1:0;if(wd)for(let xx=x0+8;xx<x0+44;xx+=4){R(m,xx,y0+8,3,y1-y0-10,'#8a5a3c');R(m,xx,y0+8,1,y1-y0-10,'#a8744e')}
let a=x0+(wd?52:10);while(a+30<x1-8){const w=Math.min(46,x1-10-a);if(k===0&&a<dX+16&&a+w>dX-16){if(a<dX-18){const w2=dX-18-a;if(w2>14)glass(a,y0+12,w2,y1-y0-16)}a=dX+18;continue}glass(a,y0+12,w,y1-y0-(k?22:16));a+=w+8}}
function glass(x,y,w,h){R(m,x-1,y-1,w+2,h+2,'#3a3f5c');R(m,x,y,w,h,'#ffdca4');R(m,x,y,w,h*.35|0,'#fff0cc');const v=hsh(x,y,83)%4;if(v===0){R(m,x+4,y+h-9,14,9,'#a87a5a');R(m,x+4,y+h-13,4,5,'#a87a5a')}else if(v===1){R(m,x+w-12,y+h-18,3,18,'#6a5040');disc(m,x+w-11,y+h-20,5,'#4a8a64')}else if(v===2){R(m,x+(w>>1)-7,y+6,14,10,'#7a5cc0');R(m,x+(w>>1)-5,y+8,10,6,'#ff8ab8')}else{R(m,x+(w>>1),y,1,8,'#7a5a3a');R(m,x+(w>>1)-4,y+8,9,3,'#fffbe4')}for(let q=x+15;q<x+w-4;q+=16)R(m,q,y,1,h,'#3a3f5c');for(let q=0;q<5;q++)R(m,x+3+q,y+h*.7-q*3|0,1,3,'#fffaf0');WINL.push({x:x+w/2,y:y+h/2,c:'#ffb860'});neonL(x+w/2,y+h/2,w*.7,h*.6,'#ffb860',.28)}
const kT=n-1,tx0=X+(kT%2?(V.sh||0)*T:0),tx1=X+Wp-(kT%2?0:(V.sh||0)*T);R(m,tx0-6,Y-5,tx1-tx0+12,6,'#e2e5fa');R(m,tx0-6,Y,tx1-tx0+12,1,V.c);neonL((tx0+tx1)/2,Y+1,(tx1-tx0)*.5,9,V.c,.45);for(let i=tx0+8;i<tx1-10;i+=11){disc(m,i+3,Y-8,4,'#3a7a58');R(m,i+2,Y-11,1,1,'#ff9ac0')}
for(let i=0;i<3;i++){const px=tx1-46+i*13;R(m,px,Y-14,11,2,'#2a4a8a');R(m,px+1,Y-12,9,1,'#5a8ae0');R(m,px+5,Y-11,1,5,'#5a5f80')}
R(m,dX-13,G0-40,26,40,'#e2e5fa');R(m,dX-10,G0-36,20,36,'#5a3a2c');for(let i=0;i<4;i++)R(m,dX-10,G0-34+i*9,20,1,'#7a5440');R(m,dX+6,G0-20,2,8,'#e8ecff');R(m,dX-20,G0-44,40,4,'#dde0f6');R(m,dX-20,G0-41,40,1,V.c);LAMPS.push({x:dX-16,y:G0-32,c:'#ffd090'},{x:dX+16,y:G0-32,c:'#ffd090'});R(m,dX-16,G0-2,32,2,'#d0d4ee')}
//@ chalet y9d1t5
function chalet(b){const wood=['#5c3a30','#6a4434','#4e322e','#644038'][hsh(b.x,1,690)%4],st=['#6e6a86','#7a7690','#646080'][hsh(b.x,2,690)%3];b.wall=st;b.roof=['#3a3148','#40303c','#2f3350'][hsh(b.x,3,690)%3];facade(b);const X=b.x*T,Y=b.top*T,Wp=b.w*T,y1=(b.top+b.sr[1])*T,sh=['#2f7a5a','#8a2f3a','#2f5a8a'][hsh(b.x,4,690)%3];
m.save();m.beginPath();m.rect(X,Y,Wp,y1-Y);for(let k=1;k<b.fl.length;k++){const y0=(b.top+b.sr[k+1]+1)*T,hh=(b.top+b.sr[k])*T-y0-16;for(const wx of b.win[k])m.rect(X+wx-2,y0+4,14,hh+4)}m.clip('evenodd');for(let y=Y;y<y1;y+=5){const v=hsh(y,b.x,691)%5;R(m,X,y,Wp,5,shade(wood,v*4-8));R(m,X,y+4,Wp,1,shade(wood,-22));for(let i=0;i<3;i++)R(m,X+hsh(y,i,692)%Wp,y+1,8,1,shade(wood,10))}for(const q of [X,X+Wp-5]){R(m,q,Y,5,y1-Y,shade(wood,-14));for(let y=Y+2;y<y1;y+=10)R(m,q-1,y,7,4,shade(wood,14))}m.restore();
for(let k=1;k<b.fl.length;k++){const y0=(b.top+b.sr[k+1]+1)*T,yb=(b.top+b.sr[k])*T,hh=yb-y0-16;for(const wx of b.win[k]){for(const q of [-6,12]){R(m,X+wx+q,y0+5,4,hh+2,sh);R(m,X+wx+q,y0+5,1,hh+2,shade(sh,24));for(let y=y0+8;y<y0+hh+4;y+=3)R(m,X+wx+q+1,y,3,1,shade(sh,-20))}}
if(k===1||k===2&&b.x%2){R(m,X-3,yb-3,Wp+6,3,shade(wood,-24));R(m,X-3,yb-15,Wp+6,2,shade(wood,20));for(let x=X;x<X+Wp;x+=6){R(m,x,yb-13,3,10,shade(wood,x%12?6:-4));R(m,x+1,yb-9,1,2,'#1c1420')}for(let x=X+2;x<X+Wp-6;x+=9){const f=hsh(x,k,693);if(f%5===0)continue;R(m,x,yb-17,7,3,'#2f6e4a');R(m,x+1,yb-19,2,2,['#ff5a6a','#ff9ac8','#ffd070'][f%3]);R(m,x+4,yb-18,2,2,['#ff3a5a','#ffb0d8','#fff0c8'][f%3])}}}
// deep eaves with snow
const h=Math.min(46,Wp*.35|0),W2=Wp/2+13;for(let r=-3;r<h+3;r++){const ins=(W2*(r+3)/(h+5))|0;for(const s of [0,1]){const x=s?X+Wp+13-ins-5:X-13+ins;R(m,x,Y-1-r-3,5,3,hsh(r>>1,b.x+s,694)%6?'#e4eaff':'#c4d0f4');R(m,x,Y-1-r,5,2,shade(wood,-26))}}R(m,X+Wp/2-4,Y-h-7,8,4,'#f0f4ff');for(let i=0;i<9;i++){const x=X-11+hsh(i,b.x,695)%(Wp+20);if(x<X-2||x>X+Wp+2)R(m,x,Y+1,1,3+hsh(i,2,696)%4,'#cfe0ff')}
// firewood by the wall
if(hsh(b.x,7,690)%2&&!b.sign){const x=X+5,G=GY*T;for(let r=0;r<3;r++)for(let i=0;i<5;i++){disc(m,x+3+i*5,G-3-r*5,2,'#8a5a3c');R(m,x+3+i*5,G-3-r*5,1,1,'#c08a5a')}}}
//@ steeple 15463t0
function steeple(x,h,wn){const G=GY*T;R(m,x,G-h,38,h,'#8f8cac');R(m,x+28,G-h,10,h,'#77749a');R(m,x,G-h,2,h,'#b4b0cc');for(let y=G-h+8;y<G;y+=11)R(m,x+hsh(y,1,697)%20,y,12,1,'#7c799c');for(const y of [G-h+12,G-h+44]){R(m,x+10,y,7,16,'#1c1a2c');R(m,x+21,y,7,16,'#1c1a2c');R(m,x+11,y+2,5,13,'#ffc070');R(m,x+22,y+2,5,13,'#ffc070');WINL.push({x:x+13,y:y+8,c:'#ffb050'},{x:x+25,y:y+8,c:'#ffb050'})}face(m,x+19,G-h+76,9);for(let r=0;r<72;r++){const w=Math.max(1,(1-r/72)*23);R(m,x+19-w,G-h-r,w*2,1,r%5?'#3c4a6a':'#2c3854');if(r%2)R(m,x+19-w,G-h-r,2,1,'#dfe6ff')}R(m,x+18,G-h-84,2,14,'#ffd080');R(m,x+15,G-h-80,8,2,'#ffd080');R(m,x+13,G-30,13,30,'#2a2036');R(m,x+14,G-29,11,29,'#5a3a34');R(m,x+19,G-29,1,29,'#2a2036');if(wn){R(m,x+38,G-70,wn,70,'#827fa0');for(let r=0;r<34;r++)R(m,x+38,G-70-r,Math.max(2,wn-r*1.1),1,r%5?'#3c4a6a':'#2c3854');R(m,x+38,G-104,6,2,'#dfe6ff');for(let q=x+52;q<x+36+wn;q+=24){R(m,q-1,G-54,12,34,'#1c1a2c');for(let i=0;i<7;i++)R(m,q+1+(i%2)*4,G-52+i*4,4,4,['#ff8a5a','#38a0ff','#ffd070','#8f5cff'][(i+q)%4]);neonL(q+5,G-38,16,26,'#8f7aff',.35)}}LAMPS.push({x:x+19,y:G-40,c:'#ffd090'})}
//@ keep 1oeubyy
function keep(x,k){const G=GY*T,W=(px,py,w,h)=>{R(m,px,py,w,h,'#7f7a98');for(let y=py;y<py+h;y+=8)for(let q=px-(y%16?6:0);q<px+w;q+=12){const a=Math.max(px,q),b=Math.min(px+w,q+11);if(b>a)R(m,a,y,b-a,7,hsh(q,y,698)%4?'#7f7a98':'#8e89a8')}R(m,px+w-5,py,5,h,'#65607e');for(let q=px;q<px+w-3;q+=8)R(m,q,py-5,5,5,'#8e89a8')};
if(k){W(x,G-34,300,34);W(x+110,G-150,44,150);R(m,x+128,G-120,5,14,'#ffc070');R(m,x+128,G-80,5,14,'#ffc070');WINL.push({x:x+130,y:G-113},{x:x+130,y:G-73});for(const q of [x+20,x+240]){W(q,G-62,30,62);R(m,q+13,G-46,4,10,'#ffc070')}}
else{W(x+10,G-58,270,58);for(const q of [x,x+92,x+196,x+260]){W(q,G-104,34,104);for(let r=0;r<34;r++){const w=(1-r/34)*21;R(m,q+17-w,G-109-r,w*2,1,r%5?'#7a3440':'#5e2832');if(r%3===0)R(m,q+17-w,G-109-r,4,1,'#e4eaff')}R(m,q+15,G-84,4,10,'#ffc070');WINL.push({x:q+17,y:G-79})}R(m,x+146,G-34,26,34,'#1c1426');R(m,x+148,G-32,22,32,'#4a3038')}
for(let q=x+6;q<x+290;q+=22)disc(m,q,G-3,5,'#2f6e52')}
//@ benchBus 1jx7k9b
const benchBus=(sec)=>{const x=(SEC[sec].x0+BUSX[sec])*T+8,G=GY*T;R(m,x-26,G-42,52,3,'#8a90b8');R(m,x-26,G-39,2,39,'#5a6088');R(m,x+24,G-39,2,39,'#5a6088');m.globalAlpha=.4;R(m,x-24,G-39,48,34,'#5ab8e8');m.globalAlpha=1;R(m,x-18,G-12,36,3,'#8a5a3c');R(m,x-15,G-9,2,9,'#3a2c30');R(m,x+13,G-9,2,9,'#3a2c30');R(m,x+30,G-46,2,46,'#8a90b8');R(m,x+25,G-52,13,11,'#ffcc30');ptxt(m,'BUS',x+32-(pfw('BUS')>>1),G-49,'#14141e');LAMPS.push({x,y:G-38,c:'#c8e8ff'})};
//@ groundFill fb7xt7
function groundFill(a,z,y0,y1){for(let x=a;x<z;x++)for(let y=y0;y<y1;y++){if(isGorge(x)||O(x,y)===QUAY)continue;const X=x*T,Y=y*T,base=y===GY+1?'#23253b':'#1f2032';R(m,X,Y,T,T,base);for(let i=0;i<5;i++)R(m,X+hsh(x,y,i+30)%14,Y+hsh(x,y,i+35)%14,2,2,i%2?shade(base,12):shade(base,-12))}}
//@ lampAt 7vryda
const lampAt=(x,c,h=46)=>{if(inGas(x*T+8))return;const X=x*T+7,Y=GY*T;R(m,X,Y-h,2,h,'#2a3048');R(m,X,Y-h,1,h,'#5a6690');R(m,X-2,Y-5,6,5,'#1c2036');R(m,X,Y-14,2,6,c);R(m,X,Y-h-1,13,2,'#2a3048');R(m,X+3,Y-h+1,10,2,c);R(m,X+4,Y-h+1,8,1,'#ffffff');LAMPS.push({x:X+8,y:Y-h+3,c})};
//@ noDoor xst1s9
const noDoor=x=>!B.some(b=>b.x>=OW&&Math.abs((b.x+b.d)*T+8-x*T-8)<30);
//@ oldLamp 1tmg7n4
const oldLamp=(x,c)=>{if(inGas(x*T+8))return;if(!noDoor(x)){if(noDoor(x+3))x+=3;else return}const X=x*T+8,Y=GY*T;R(m,X,Y-44,2,44,'#3a2c30');R(m,X-3,Y-4,8,4,'#2a2026');R(m,X-4,Y-52,10,9,'#1c161c');R(m,X-3,Y-51,8,7,c);R(m,X-5,Y-53,12,2,GOLD);R(m,X-1,Y-56,4,3,GOLD);LAMPS.push({x:X+1,y:Y-47,c})};
//@ pave 1mbsb5s
function pave(a,z,k){const X0=a*T,X1=z*T,Y=GY*T+4,P0=k==='slum'?['#1c1a28','#262334','#14121e']:k==='villa'?['#3c4058','#4a4f6c','#2e3146']:['#2a2a40','#363751','#1f1f31'];R(m,X0,Y,X1-X0,18,P0[0]);for(let r=0;r<3;r++)for(let x=X0-(r%2?6:0);x<X1;x+=13){const v=hsh(x,r,85)%7;R(m,Math.max(X0,x),Y+1+r*6,Math.min(12,X1-x),5,v<2?P0[1]:P0[0]);R(m,Math.max(X0,x),Y+6+r*6,13,1,P0[2])}
if(k==='slum')for(let i=0;i<(z-a)/3;i++){const x=X0+hsh(i,a,86)%(X1-X0-30),y=Y+3+hsh(i,a,87)%11,w=10+hsh(i,a,88)%22;R(m,x+2,y-1,w-4,1,'#31406a');R(m,x,y,w,2,'#2a3358');R(m,x+3,y,5,1,PAQC[hsh(i,a,89)%6]);if(i%3===0){R(m,x+w+4,y,3,2,'#6a6472');R(m,x+w+9,y+1,2,1,'#8a7a50')}}
R(m,X0,Y,X1-X0,1,k==='slum'?'#3a2c4c':'#5a5f86');R(m,X0,Y+17,X1-X0,1,k==='slum'?'#241c30':'#6a6f98');R(m,X0,Y+18,X1-X0,2,'#0d0e16')}
//@ ALK 1usqujy
const ALK={slum:{b:[100,62,66],mo:.55,wn:.42,f:[46,42,58]},town:{b:[92,90,130],mo:.7,wn:.6,f:[62,64,92]},gate:{b:[158,164,200],mo:.86,wn:0,f:[112,118,150]}};
//@ rgbS 11p0vwb
const rgbS=(r,g2,b)=>'#'+((1<<24)|(clamp(r|0,0,255)<<16)|(clamp(g2|0,0,255)<<8)|clamp(b|0,0,255)).toString(16).slice(1),hexA=h=>{const n=parseInt(h.slice(1),16);return[n>>16,(n>>8)&255,n&255]};
//@ alleyWall 18ut5l3
function alleyWall(k,u,v,sd,sz,lamp){const K=ALK[k],row=Math.floor(v/7),bu=u+(row&1?7:0),n=hsh(Math.floor(bu/14)+sd*40,row,sz);let q=1+((n%7)-3)*.035,[r,g2,b]=K.b;if(k==='gate'){const iv=hsh(Math.floor(u/5),Math.floor(v/5),sz+3)%10;if(v>52+hsh(Math.floor(u/6),2,sz)%16||iv<2&&v>24){r=44;g2=108;b=80;q=.8+(n%5)*.09}else if(v%14<1.3||(u+(Math.floor(v/14)&1?14:0))%28<1.3)q*=K.mo}
else{if(v%7<1.4||bu%14<1.4)q*=K.mo;if(k==='slum'&&n%23===0){r+=16;g2+=6}}
// windows with frames, a side door, a drainpipe
if(K.wn){const wu=(u+(sd>0?18:0))%62,wv=(v-34)%58,wi=Math.floor((u+(sd>0?18:0))/62),fl=Math.floor((v-34)/58);if(v>50&&wu>22&&wu<46&&wv>10&&wv<44){const h=hsh(wi*3+sd,fl,sz+9),on=h%100<K.wn*100;if(wu<24||wu>44||wv<13||wv>42||Math.abs(wu-34)<1)return[24,25,40];if(k==='slum'&&h%5===0)return Math.floor(wv/8)%2?[92,70,54]:[14,14,24];return on?[[255,204,120],[140,226,255],[255,150,210]][h%3].map(c=>c*(wv>32?.8:1)):[26,34,54]}
const du=u-(sd>0?96:58);if(du>0&&du<24&&v<40){if(du<2||du>22||v>37)return[30,30,48];return du>18&&v>18&&v<21?[220,190,120]:k==='slum'?[70,44,40]:[52,58,96]}
if(u>9&&u<13)return u<10.5?[96,102,138]:[52,56,82]}
if(v<9)q*=.62;else if(v<20)q*=.84;if(k==='slum'&&hsh(Math.floor(u/4),3,sz)%5===0)q*=.86;
const d=Math.hypot(u-lamp,(v-58)*1.1),L=Math.max(0,1-d/62)*.75;q*=.98-Math.min(.42,u/420);return[r*q+L*92,g2*q+L*62,b*q+L*26]}
//@ alleyFloor 17xcdd0
function alleyFloor(k,x,u,c,sz,lamp){const K=ALK[k],row=Math.floor(u/8),bx=x+(row&1?5:0),n=hsh(Math.floor(bx/10)+90,row,sz);let q=.86+(n%6)*.055;if(u%8<1.6||((bx%10)+10)%10<1.5)q*=.62;const e=Math.min(1,Math.abs(x)/5);if(e<1)q*=.6;let [r,g2,b]=K.f;const C=hexA(c),pd=((x-13)/15)**2+((u-34)/15)**2,p2=((x+16)/11)**2+((u-92)/18)**2,w=k!=='gate'&&(pd<1||p2<1)?.55:e<1?.3:.06+u/900;
const L=Math.max(0,1-Math.hypot(x*.8,u-lamp)/60)*.55;return[r*q*(1-w)+C[0]*w*.75+L*80,g2*q*(1-w)+C[1]*w*.75+L*54,b*q*(1-w)+C[2]*w*.75+L*22]}
//@ alleyFlank vzyee1
function alleyFlank(x0,x1,H,k,sz){const G=GY*T,W=x1-x0;if(W<3)return;const K=ALK[k];for(let y=0;y<H;y+=7){const row=y/7;R(m,x0,G-y-7,W,7,rgbS(...K.b.map(c=>c*.62)));R(m,x0,G-y-1,W,1,rgbS(...K.b.map(c=>c*.42)));for(let x=x0-(row%2?7:0);x<x1;x+=14){const xx=Math.max(x0,x),n=hsh(x,row,sz)%7;if(n<2)R(m,xx,G-y-7,Math.min(13,x1-xx),6,rgbS(...K.b.map(c=>c*(n?.55:.7))));if(x>=x0)R(m,x,G-y-7,1,6,rgbS(...K.b.map(c=>c*.42)))}}
if(W>=30)for(let y=74;y<H-34;y+=58)for(let x=x0+9;x+12<x1-6;x+=28)win(m,x,G-y-34,30,hsh(x,y,sz)%10<6?1:0);m.globalAlpha=.35;R(m,x0,G-12,W,12,'#07060c');m.globalAlpha=1;R(m,x0-2,G-H-5,W+4,6,'#262a44');R(m,x0-2,G-H-5,W+4,1,'#5a6690')}
//@ alleyUp zm46dh
function alleyUp(tx,H,k,name,c,o={}){const cx=tx*T+8,G=GY*T,hw=(o.w||84)/2,s=.42,vy=G-30,sz=tx%97+5,lamp=70,D=150,X0=cx-hw,X1=cx+hw,kU=u=>1/(1+u/D),Kd=ALK[k];
// close the row up to the neighbours
let L=-1e9,Rr=1e9,hl=0,hr=0;for(const b of B){const a=b.x*T,z=a+b.w*T;if(z<=X0+4&&z>L){L=z;hl=b.S*T}if(a>=X1-4&&a<Rr){Rr=a;hr=b.S*T}}if(k!=='gate'){const fl=X0-L<13*T?X0-Math.min(L,X0)>5*T+8?X0-5*T:L:X0-4*T,fr2=Rr-X1<13*T?Rr:X1+(o.fr||4)*T;H=clamp(Math.min(hl||176,hr||176)-14,150,216);alleyFlank(o.x0?o.x0*T:fl,X0,H+10,k,sz);alleyFlank(X1,o.x1?o.x1*T:fr2,H-4,k,sz+1)}
// far end: the next street
const fw=hw*s,ft=Math.round(vy-(H-30)*s),fb=Math.round(vy+30*s),fx=Math.round(cx-fw),fW=Math.round(fw*2);{const top=k==='gate'?fb-34:ft+10,wl=k==='slum'?'#3a2f4c':k==='gate'?'#ccd1ee':'#4c5080';if(k==='gate'){for(const [q,h] of [[3,40],[fW-6,44],[fW-13,36]])for(let i=0;i<h;i++){const w=Math.max(1,Math.round(3.4*Math.sin(Math.min(1,(i+2)/h)*2)));R(m,fx+q-w,fb-h+i,w*2,1,i%4?'#24543f':'#33694f')}}R(m,fx,top,fW,fb-top,wl);R(m,fx,top,fW,2,shade(wl,34));
for(let y=top+6;y<fb-20;y+=11)for(let x=fx+3;x<fx+fW-4;x+=8){const h=hsh(x,y,sz),on=k==='gate'||h%10<7;R(m,x,y,5,7,'#14162a');R(m,x+1,y+1,3,5,on?['#ffd890','#9ce8ff','#ffb0dc'][k==='gate'?0:h%3]:'#222c48')}
if(k!=='gate'){R(m,fx,fb-19,fW,5,'#0a0a14');R(m,fx+2,fb-18,fW-4,3,c);R(m,fx+3,fb-13,9,10,'#ffd9a0');R(m,fx+4,fb-12,7,4,'#fff2d0');R(m,fx+fW-11,fb-13,7,13,'#14162a');R(m,fx+fW-10,fb-12,5,12,dim(c,.6))}else{R(m,cx-4,fb-13,8,13,'#6a4634');R(m,cx-5,fb-15,10,2,'#eef0ff')}
R(m,fx,fb-3,fW,2,'#8088b2');R(m,fx,fb-1,fW,1,'#20233a');const px=fx+Math.round(fW*.62);R(m,px,fb-10,3,4,'#14121e');R(m,px,fb-6,3,3,'#2a2438');R(m,px+1,fb-12,2,2,'#c8987c');const lx=fx+Math.round(fW*.42);R(m,lx,fb-27,1,25,'#1a1e34');R(m,lx,fb-28,5,1,'#1a1e34');R(m,lx+3,fb-27,2,1,'#fff4d0');neonL(cx,fb-14,fW*.8,26,k==='gate'?'#ffd890':c,.42);neonL(lx+4,fb-24,8,8,'#ffe0a0',.6)}
// side walls and ground
for(let dx=Math.floor(fw);dx<hw;dx++){const kk=(dx+.5)/hw,u=(1/kk-1)*D,y0=Math.round(vy-(H-30)*kk),y1=Math.round(vy+30*kk);for(const sd of [-1,1]){const x=Math.round(sd<0?cx-dx-1:cx+dx);for(let y=y0;y<y1;y++)R(m,x,y,1,1,rgbS(...alleyWall(k,u,(y1-y)/kk,sd,sz,lamp)));R(m,x,y0-1,1,2,'#6a72a0')}}
for(let y=fb;y<G;y++){const kk=(y+.5-vy)/30,u=(1/kk-1)*D,w=Math.round(hw*kk);for(let x=-w;x<w;x++)R(m,cx+x,y,1,1,rgbS(...alleyFloor(k,x/kk,u,c,sz,lamp)))}
// a box standing against, or fixed to, one wall
const Y=(v,kk)=>Math.round(vy+(30-v)*kk),box=(sd,u0,u1,p,v0,v1,f,si,tp,o0=0)=>{const a=kU(u0),z=kU(u1),wi=hw-p-o0,wo=hw-o0;if(v1<30)for(let y=Y(v1,z);y<Y(v1,a);y++){const kk=(y-vy)/(30-v1);const xa=Math.round(cx+sd*wi*kk),xb=Math.round(cx+sd*wo*kk);R(m,Math.min(xa,xb),y,Math.abs(xb-xa),1,tp)}
for(let d=Math.round(wi*z);d<Math.round(wi*a);d++){const kk=(d+.5)/wi;R(m,Math.round(sd<0?cx-d-1:cx+d),Y(v1,kk),1,Math.max(1,Y(v0,kk)-Y(v1,kk)),si)}const xa=Math.round(cx+sd*wi*a),xb=Math.round(cx+sd*wo*a);R(m,Math.min(xa,xb),Y(v1,a),Math.abs(xb-xa),Math.max(1,Y(v0,a)-Y(v1,a)),f);return[Math.min(xa,xb),Y(v1,a),Math.abs(xb-xa),Y(v0,a)-Y(v1,a)]};
const line=(xa,ya,xb,yb,col)=>{const n=Math.max(Math.abs(xb-xa),Math.abs(yb-ya),1);for(let i=0;i<=n;i++)R(m,Math.round(xa+(xb-xa)*i/n),Math.round(ya+(yb-ya)*i/n),1,1,col)};
if(k!=='gate'){
// fire escape down the left wall: landings, rails and ladders
{const sd=-1,u0=44,u1=112,a=kU(u0),z=kU(u1),p=13;for(const v of [84,142].filter(v=>v<H-18)){for(let d=Math.round(hw*z);d<=Math.round(hw*a);d++){const kk=d/hw;const xi=Math.round(cx-(hw-p)*kk),xo=Math.round(cx-d);if(d%2===0)R(m,xo,Y(v,kk),Math.round(p*kk),1,'#11131f')}
const xa=cx-(hw-p)*a,xz=cx-(hw-p)*z;line(xa,Y(v,a),xz,Y(v,z),'#0c0d18');line(xa,Y(v,a)+1,xz,Y(v,z)+1,'#0c0d18');line(xa,Y(v+18,a),xz,Y(v+18,z),'#8088b8');line(xa,Y(v+10,a),xz,Y(v+10,z),'#2a2f4a');for(let i=0;i<=6;i++){const kk=a+(z-a)*i/6,x=cx-(hw-p)*kk;line(x,Y(v,kk),x,Y(v+18,kk),'#5a628c')}R(m,Math.round(cx-hw*a),Y(v,a),Math.round(p*a),2,'#0c0d18');R(m,Math.round(cx-hw*a),Y(v+18,a),Math.round(p*a),1,'#8088b8');for(let i=0;i<4;i++)R(m,Math.round(cx-hw*a+i*p*a/3),Y(v+18,a),1,Y(v,a)-Y(v+18,a),'#3a4060');
const kl=kU(92),lx=Math.round(cx-(hw-p+1)*kl);const vb=v===84?34:84;for(const q of [0,4])R(m,lx+q,Y(v+4,kl),1,Y(vb,kl)-Y(v+4,kl),'#6e78a8');for(let y=Y(v+4,kl);y<Y(vb,kl);y+=4)R(m,lx,y,5,1,'#6e78a8')}}
// air-con boxes, wall lamp and a small neon sign on the right wall
for(const [u,v] of [[30,92],[104,120],[70,150]])if(v<H-24){const q=box(1,u,u+12,9,v,v+13,'#7a82a6','#4a5074','#9aa2c8');R(m,q[0]+2,q[1]+2,Math.max(1,q[2]-4),Math.max(1,q[3]-4),'#2a2f4a')}
{const q=box(1,8,12,15,64,98,'#0a0a14','#14142a','#14142a');for(let i=0;i<4;i++)R(m,q[0]+3,q[1]+4+i*8,q[2]-6,5,i%2?shade(c,40):c);R(m,q[0],q[1],q[2],1,c);R(m,q[0],q[1]+q[3]-1,q[2],1,c);neonL(q[0]+q[2]/2,q[1]+q[3]/2,20,26,c,.65)}
for(const sd of [-1,1]){const u=sd<0?26:lamp,q=box(sd,u,u+6,7,58,62,'#20243a','#20243a','#20243a');R(m,q[0]+1,q[1]+q[3],Math.max(2,q[2]-2),2,'#fff0c0');neonL(q[0]+q[2]/2,q[1]+q[3]+6,sd<0?20:15,sd<0?24:18,'#ffb860',.5)}
// skip, bins, bags, crates
{const q=box(1,24,62,19,2,21,k==='slum'?'#2c6a58':'#2e5a86',k==='slum'?'#1f4c42':'#214264','#17202c');R(m,q[0]-1,q[1]-1,q[2]+1,2,'#0e141c');R(m,q[0]+2,q[1]+5,q[2]-4,1,'#4a8a78');R(m,q[0]+2,q[1]+10,q[2]-4,1,'#17382f');disc(m,q[0]+4,q[1]-3,3,'#14141e');disc(m,q[0]+10,q[1]-4,3,'#1e1e2c');R(m,q[0]+7,q[1]-7,2,1,'#3a3a50');for(const w of [2,q[2]-4])R(m,q[0]+w,q[1]+q[3],2,2,'#0c0c14')}
{for(const [u,h,cl] of k==='slum'?[[34,15,'#5a5f78'],[56,14,'#6a4632']]:[[40,15,'#5a5f78']]){const q=box(-1,u,u+10,11,0,h,cl,shade(cl,-24),'#8a90ac',2);R(m,q[0],q[1]+3,q[2],1,shade(cl,-30));R(m,q[0],q[1]+7,q[2],1,shade(cl,-30))}if(k==='slum'){for(const [x,r,cc] of [[-30,4,'#15151f'],[-25,3,'#1f1f2e'],[-34,3,'#101018']])disc(m,cx+x,G-2-r+1,r,cc);R(m,cx-31,G-10,2,2,'#33334a');R(m,cx-6,G-3,6,2,'#a89a7c');R(m,cx+3,G-5,3,1,'#6a6e84')}else{const q=box(-1,8,18,12,0,11,'#7a5236','#5a3a28','#946a48',1);R(m,q[0],q[1]+4,q[2],1,'#4a3020');R(m,q[0],q[1]+8,q[2],1,'#4a3020');disc(m,q[0]+4,q[1]-2,3,'#3a7a58');disc(m,q[0]+8,q[1]-2,2,'#58a07a')}}
// washing and cables strung across
[[18,128],[60,108],[110,136]].forEach(([u,v],j)=>{if(v>H-14)return;const kk=kU(u),xa=cx-hw*kk,W=hw*2*kk,sg=6*kk;for(let i=0;i<W;i++){const y=Y(v,kk)+Math.sin(i/W*Math.PI)*sg;R(m,Math.round(xa+i),Math.round(y),1,1,'#0a0b14')}if(j<2&&(k==='slum'||j))for(let i=0;i<4;i++){const f=.18+i*.2,x=Math.round(xa+W*f),y=Math.round(Y(v,kk)+Math.sin(f*Math.PI)*sg)+1,w=Math.round((7+hsh(i,j,sz)%4)*kk),h=Math.round((10+hsh(i,j,sz+1)%6)*kk),cc=['#8a8fb0','#7a3a52','#3a6a7a','#a08a60','#5a4a8a'][hsh(i,j,sz+2)%5];R(m,x,y,w,h,cc);R(m,x,y,w,1,shade(cc,26));R(m,x+w-1,y,1,h,shade(cc,-24))}});
if(k==='slum'){const kk=kU(20);ptxt(m,['KAOS','VOID','RATS','LOBO'][sz%4],Math.round(cx-hw*kk)+1,Y(44,kk),PAQC[sz%6])}
STEAMA.push({x:cx+4,y:G-8,s:tx>=OW?1:0})}
else{// the gate itself: two iron leaves standing open against the garden walls, lamps along the drive
for(const sd of [-1,1]){const a=1,z=kU(46);for(let d=Math.round((hw-3)*z);d<hw-3;d+=3){const kk=d/(hw-3),x=Math.round(cx+sd*d);R(m,x,Y(58+6*Math.sin((kk-z)/(1-z)*Math.PI),kk),1,Y(1,kk)-Y(58,kk),'#12131f')}for(const v of [4,30,56])line(cx+sd*(hw-3),Y(v,a),cx+sd*(hw-3)*z,Y(v,z),v===30?GOLD:'#12131f');for(const u of [70,130]){const q=box(sd,u,u+7,7,0,30,'#c4c9e8','#8c92b8','#e6e9fc');R(m,q[0],q[1]-4,q[2],4,'#ffe6b0');neonL(q[0]+q[2]/2,q[1]-2,14,14,'#ffd890',.6)}}
R(m,X0,G-H+2,hw*2,3,'#12131f');R(m,X0,G-H+1,hw*2,1,GOLD);for(let x=X0+3;x<X1;x+=6)R(m,x,G-H-4+Math.round(4*Math.cos((x-cx)/hw*1.5)),1,6,GOLD)}
// corner stones and the street plate on the corner house
for(const x of [X0-2,X1-1]){R(m,x,G-H,3,H,shade(rgbS(...Kd.b),10));for(let y=0;y<H;y+=14)R(m,x,G-y-7,3,1,rgbS(...Kd.b.map(q=>q*.5)))}
const wd=name.split(' '),l2=wd.length>1?[wd.length>2?wd.slice(0,-1).join(' '):wd[0],wd[wd.length-1]]:[name],pw=Math.max(...l2.map(q=>pfw(q)))+7,ph=l2.length*7+5,px=k==='gate'?Math.round(cx-pw/2):Math.round(X0-pw-4),py=k==='gate'?G-H-17:G-70;R(m,px-1,py-1,pw+2,ph+2,'#e8ecff');R(m,px,py,pw,ph,'#16469a');l2.forEach((q,i)=>ptxt(m,q,px+Math.round((pw-pfw(q))/2),py+3+i*7,'#ffffff'));neonL(px+pw/2,py+ph/2,pw*.6,14,'#a8c8ff',.35)}
//@ STEAMA 1g3opan
const STEAMA=[];
//@ southRoofs 1fm1vmo
function southRoofs(a,z,y0,k){const X0=a*T,X1=z*T,yb=(GY+10)*T;let x=X0,i=0;while(x<X1){const w=Math.min(X1-x,(9+hsh(i,a,120)%7)*T),v=hsh(i,a,121),bs=k==='slum'?['#1b1826','#1f1a2a','#181a28'][v%3]:k==='villa'?['#2e3148','#33374f','#2a2d44'][v%3]:['#1e2034','#222439','#1b1e30'][v%3];R(m,x,y0,w,yb-y0,bs);R(m,x,y0,w,4,shade(bs,26));R(m,x,y0,w,1,shade(bs,52));R(m,x,y0+4,w,2,shade(bs,-12));R(m,x,y0,3,yb-y0,shade(bs,18));R(m,x+w-2,y0,2,yb-y0,'#0a0b12');
for(let y=y0+18;y<yb;y+=16)R(m,x+3,y,w-5,1,shade(bs,-7));for(let q=x+26;q<x+w-8;q+=34)R(m,q,y0+6,1,yb-y0-6,shade(bs,-7));
for(let q=x+16,j=0;q<x+w-34;q+=40+hsh(j,i,122)%26,j++){const t2=hsh(j,i+a,123)%5,y=y0+13+hsh(j,i,124)%12;if(t2===0){R(m,q,y,24,14,shade(bs,34));R(m,q+2,y+2,20,10,'#8a7a50');R(m,q+2,y+2,20,4,'#b09a62');R(m,q+11,y+2,1,10,shade(bs,34))}else if(t2===1){R(m,q,y,20,15,shade(bs,30));R(m,q,y+11,20,4,shade(bs,10));disc(m,q+10,y+6,4,'#0c0d16');R(m,q+7,y+6,7,1,shade(bs,44));R(m,q+10,y+3,1,7,shade(bs,44))}else if(t2===2){for(const d of [0,7])R(m,q+d,y-2,4,14,shade(bs,24)),R(m,q+d-1,y-3,6,2,shade(bs,44))}else if(t2===3){R(m,q,y+3,34,3,shade(bs,20));R(m,q,y+3,34,1,shade(bs,40));R(m,q+10,y+6,2,5,shade(bs,8));R(m,q+24,y+6,2,5,shade(bs,8))}}x+=w;i++}}
//@ DNC 1r2p9m0
const DNC=new Map(),DNW=88,DNT=40,DNH=122,DNHW=25;
//@ dnTop 1wg4o52
const dnTop=(x,sd)=>{const i=x-DNHW,[top,f]=sd<0?[31,5.4]:[26,6.6];return i<4?top:Math.round(top*.8*Math.exp(-(i-4)/f)+5*Math.exp(-(i-4)/26))};
//@ dnArt 1pmr99h
function dnArt(e){const id=e.s+'_'+e.x;let c=DNC.get(id);if(c)return c;c=document.createElement('canvas');c.width=DNW*2;c.height=DNT+DNH;const x0=c.getContext('2d'),k=e.s>2&&e.s<6?'slum':'town',C=e.closed?'#6a6e90':'#38b0f0',sz=Math.round(e.x/T)%89+3,lamp=96,K=ALK[k],px=(x,y,w,h,col)=>R(x0,DNW+x,DNT+y,w,h,col),B0=70;
for(let y=0;y<DNH;y++){const kk=(y+B0)/B0,w=Math.round(DNHW*kk);for(let x=-w;x<w;x++){const q=alleyFloor(k,x/kk*1.35,(kk-1)*105,C,sz,lamp),b=Math.max(0,1-y/34)*.42,f=1-Math.min(.45,y/230);px(x,y,1,1,rgbS(q[0]*f*(1-b)+30*b,q[1]*f*(1-b)+150*b,q[2]*f*(1-b)+225*b))}}
for(const sd of [-1,1])for(let d=DNHW;d<DNW;d++){const kk=(d+.5)/DNHW,fl=Math.min(DNH,Math.round(B0*(kk-1))),tp=-dnTop(d,sd),x=sd<0?-d-1:d;x0.globalAlpha=clamp((DNW-d)/26,0,1);const u=(kk-1)*62;
for(let y=tp;y<fl;y++){const v=(B0*(kk-1)-y)/kk;let r,g2,b;const row=Math.floor(v/5),bu=u+(row&1?6:0),n=hsh(Math.floor(bu/12)+sd*30,row,sz);let q=1.02+((n%7)-3)*.04;if(((v%5)+5)%5<1||bu%12<1.1)q*=.62;[r,g2,b]=K.b;if(v<4)q*=.6;const L=Math.max(0,1-Math.hypot((u-46)*.9,v-17)/30)*.8,m2=Math.max(0,1-u/26)*.3;q*=.98-Math.min(.4,u/190);if(sd>0&&u>34&&u<37.5){r=100;g2=106;b=142;q=1}if(sd<0&&u>66&&u<84&&v<18){r=60;g2=52;b=70;q=u<68||u>82||v>16.5?.4:1}px(x,y,1,1,rgbS(r*q+L*95+m2*20,g2*q+L*64+m2*90,b*q+L*28+m2*130))}
px(x,tp-2,1,3,d<DNHW+4?'#8a92bc':'#6a7098');px(x,tp+1,1,1,'#15162a')}x0.globalAlpha=1;
// corner posts, as in the user's sketch
for(const sd of [-1,1]){const h=sd<0?31:26,x=sd<0?-DNHW-3:DNHW;px(x,-h,3,h+3,'#34364c');px(x,-h,1,h+3,'#7a80a6');for(let y=6;y<h;y+=6)px(x,-y,3,1,'#1a1b2a');px(x-1,-h-2,5,2,'#9aa2c8')}
// skip on the right, bags and boxes on the left, a drain in the middle, wall lamps
{const x=23,y=31;px(x-9,y-13,23,5,'#101820');px(x-9,y-14,23,1,'#5aa08c');px(x-9,y-8,23,14,k==='slum'?'#2c6a58':'#2e5a86');px(x-9,y-8,2,14,'#4a8a78');px(x-9,y-3,23,1,'#17382f');px(x-7,y+6,3,2,'#08080e');px(x+9,y+6,3,2,'#08080e');for(const [a,b,r,cc] of [[-4,-12,3,'#191924'],[2,-13,3,'#232334'],[7,-12,3,'#14141e']])disc(x0,DNW+x+a,DNT+y+b,r,cc)}
{for(const [a,b,r,cc] of [[-28,22,4,'#15151f'],[-22,24,3,'#20202e'],[-31,27,4,'#101018']])disc(x0,DNW+a,DNT+b,r,cc);px(-27,18,2,2,'#3a3a52');px(-36,37,12,9,'#7a5236');px(-36,37,12,2,'#946a48');px(-36,41,12,1,'#4a3020');px(-31,37,2,9,'#5a3a28')}
disc(x0,DNW-3,DNT+44,6,'#171822');for(let i=-4;i<=4;i+=2)px(-3+i,40,1,9,'#4a4f6c');
for(const sd of [-1,1]){const x=sd<0?-46:43;px(x,20,4,3,'#20243a');px(x,23,4,2,'#fff0c0')}
DNC.set(id,c);return c}
//@ lerpC2 1j401ym
function lerpC2(a,b,k){const A=parseInt(a.slice(1),16),B2=parseInt(b.slice(1),16),f=s=>Math.round(((A>>s)&255)+((((B2>>s)&255)-((A>>s)&255))*k));return '#'+((1<<24)|(f(16)<<16)|(f(8)<<8)|f(0)).toString(16).slice(1)}
//@ stub 1anpssy
const stub=(x0,x1,H,c)=>{const X=x0*T,W=(x1-x0)*T,Y=GY*T-H;R(m,X,Y,W,H,c);for(let yy=Y+6;yy<GY*T;yy+=8){R(m,X,yy,W,1,shade(c,-14));for(let xx=X+((yy>>3)%2?6:0);xx<X+W;xx+=12)R(m,xx,yy-7,1,7,shade(c,-14))}R(m,X-2,Y-4,W+4,5,'#1c2036');R(m,X-2,Y-4,W+4,1,'#5a6690')};
//@ endWall w0z6t4
const endWall=(x0,x1,H)=>{stub(x0,x1,H,'#2a2a40');for(let y=GY*T-H+14;y<GY*T-30;y+=30)win(m,x0*T+6,y,16,hsh(x0,y)%2,0)};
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
//@ buildStreets 4y2u32
function buildStreets(){const G=GY*T;
// the old town side: the road runs out over the gorge, and one alley leads up past the garden
R(m,0,(GY+3)*T,11*T,9,'#2a2e48');R(m,0,(GY+3)*T,11*T,1,'#5a6690');for(let x=0;x<176;x+=22){for(let i=0;i<11;i++){R(m,x+i,(GY+3)*T+9+i,2,1,'#3a4060');R(m,x+21-i,(GY+3)*T+9+i,2,1,'#3a4060')}}R(m,0,(GY+3)*T+20,176,3,'#2a2e48');R(m,0,G-13,160,2,'#38406a');for(let x=2;x<160;x+=8)R(m,x,G-12,1,12,'#2c3252');R(m,0,G-13,160,1,'#8f5cff');neonL(80,G-12,90,10,'#8f5cff',.4);
alleyUp(300,150,'town','RUE DE LAUSANNE','#ffb860',{w:76,x0:293.6,x1:304.8});
mTo(1);for(let y=GY;y<GY+9;y++)for(let x=OW;x<HWT0;x++)if(SEC.some(q=>x>=q.x0&&x<q.x1)){wTo(x);tileArt(x,y)}
for(let i=3;i<22;i++){wTo(SEC[i].x0);groundFill(SEC[i].x0,SEC[i].x1,GY+1,GY+10)}mTo(1);
for(const [i,k] of [[4,'slum'],[5,'slum'],[6,'town'],[7,'town'],[8,'town'],[9,'villa']]){const q=QUAYS.find(z=>z[0]===i);pave(SEC[i].x0,q?SEC[i].x0+q[1]:SEC[i].x1,k);southRoofs(SEC[i].x0,q?SEC[i].x0+q[1]-1:SEC[i].x1,GY*T+24,k)}southRoofs(SEC[3].x0,PIT0-1,GY*T+48+SWK,'slum');
// jetties: planks, posts and a last lamp
for(const [s,a,b] of QUAYS){wTo(SEC[s].x0);const X0=(SEC[s].x0+a)*T,X1=(SEC[s].x0+b)*T;for(let x=X0;x<X1;x+=44){R(m,x+8,G+8,5,72,'#2c2438');R(m,x+8,G+8,1,72,'#4a4058');R(m,x+7,G-9,7,9,'#3a3048');R(m,x+7,G-10,7,1,'#6a5c80')}for(let x=X0;x<X1;x+=6)R(m,x,G+1,1,4,'#1c1a2c');lampAt(SEC[s].x0+b-3,'#38e8ff')}
mTo(1);
// ----- Les Pâquis
let p=SEC[3].x0;endWall(p,p+6,150);{const x=p*T+4,y=G-96;R(m,x,y,86,46,'#dfe8ff');R(m,x+1,y+1,84,44,'#0f7a4e');R(m,x+5,y+5,18,9,'#d02a3a');ptxt(m,'A9',x+9,y+7,'#ffffff');ptxt(m,'SION',x+28,y+5,'#ffffff',2);ptxt(m,'AIGLE  SAILLON',x+6,y+22,'#d8ffe8');for(let i=0;i<9;i++)R(m,x+8+i,y+36-(i<5?i:8-i)*0-Math.min(i,4),1,1+Math.min(i,4)*2,'#ffffff');R(m,x+16,y+35,26,3,'#ffffff');LAMPS.push({x:x+43,y:y-3,c:'#b8ffd8'})}for(let i=0;i<9;i++){const x=(p+5)*T+i*9,h=26-i*2.6|0;R(m,x,G-h,12,h,['#3a3040','#2c2434','#443444'][i%3]);R(m,x,G-h,12,1,'#5a4a5c')}graffiti((p+1)*T,G-28,9,1);
alleyUp(p+53,120,'slum','PLACE CORNAVIN','#38e8ff');drum(p+28.3);
for(let x=p+9;x<p+206;x+=13){const v=hsh(x,1,96)%5;if(Math.abs(x-p-53)<4||Math.abs(x-p-120)<5)continue;if(v<3)lampAt(x,PAQC[hsh(x,2,96)%6]);else{const X=x*T+7;R(m,X,G-46,2,46,'#2a2430');R(m,X+2,G-46,2,1,'#2a2430');for(let i=0;i<6;i++)R(m,X+3+i,G-45+i,1,2,'#2a2430')}}
// the bridge: railing, lit pylons with cables, arches down to the water
{const X0=PIT0*T,X1=1700*T,Y=(GY+3)*T+SWK;R(m,X0,Y,X1-X0,7,'#2e3352');R(m,X0,Y,X1-X0,1,'#6a78a8');R(m,X0,Y+4,X1-X0,1,'#ff3fb4');for(let x=X0;x<X1;x+=160)neonL(x+80,Y+5,90,12,'#ff3fb4',.45);
for(let x=X0+80;x<X1;x+=200){R(m,x-9,Y+7,18,100,'#3a4060');R(m,x-9,Y+7,3,100,'#5a6690');R(m,x-14,Y+7,28,5,'#4a527a')}for(let x=X0;x<X1;x++){const u=((x-X0+120)%200)/200,h=Math.round(9*(1-Math.sin(u*Math.PI)));if(h>0)R(m,x,Y+7,1,h,'#2e3352')}
R(m,X0,G-14,X1-X0,2,'#38406a');R(m,X0,G-14,X1-X0,1,'#ff3fb4');for(let x=X0+2;x<X1;x+=8)R(m,x,G-12,1,12,'#2c3252');
for(const q of [X0+190,X0+610]){for(const o of [0,1]){R(m,q-7+o*16,G-150,6,150,o?'#363c5e':'#4a527a');R(m,q-7+o*16,G-150,1,150,'#7a86b8')}for(const y of [G-146,G-108,G-60])R(m,q-7,y,22,5,'#4a527a');BLK.push({x:q+4,y:G-153});for(let j=1;j<=5;j++)for(const d of [-1,1])for(let i=0;i<=j*30;i++)R(m,q+4+d*i,Math.round(G-148+i*(134/(j*30))),1,1,i%3?'#5a6690':'#8f9ad0');R(m,q-6,G-140,2,120,'#ff3fb4');neonL(q+4,G-80,24,84,'#ff3fb4',.45);LAMPS.push({x:q+4,y:G-104,c:'#ff8ad0'})}
const s='PONT DES PÂQUIS',tw=pfw(s);R(m,X0+190-tw/2,G-130,tw+8,11,'#16469a');ptxt(m,s,X0+194-tw/2,G-127,'#ffffff')}
// ----- Rue de Berne and the Ruelle du Fond
p=SEC[4].x0;endWall(p,p+4,140);alleyUp(p+100,116,'slum','LES PÂQUIS','#ff3fb4');alleyUp(p+167,108,'slum','LES PÂQUIS','#ffa83a');drum(p+48.2);drum(p+163);tent(p+161,'#5a3a3a');
for(let x=p+12;x<p+208;x+=17)if(Math.abs(x-p-100)>3&&Math.abs(x-p-167)>3)lampAt(x,PAQC[hsh(x,2,97)%6],40);
p=SEC[5].x0;endWall(p,p+4,120);alleyUp(p+186,112,'slum','RUE DE BERNE','#c03aff');lot(p+95,p+104);drum(p+37);drum(p+98);drum(p+127);tent(p+101,'#3a5a4c');tent(p+177,'#4a3a5c');drum(p+180.5);for(let x=p+24;x<p+208;x+=25)if(Math.abs(x-p-186)>3)lampAt(x,PAQC[hsh(x,3,97)%6],38);
// ----- the casino, Rue de Lausanne and the station
p=SEC[6].x0;endWall(p,p+2,130);endWall(p+177,p+180,130);for(let x=p+18;x<p+176;x+=11)if(Math.abs(x-p-82)>19)oldLamp(x,'#ffcf80');fountain((p+59)*T);fountain((p+103)*T);garden(p+31,p+38);garden(p+121,p+135);for(const q of [33,125,131])tree(p+q);
p=SEC[7].x0;endWall(p,p+3,130);alleyUp(p+43,118,'town','PLACE DU CASINO','#ffcf5a');estate(p+82,p+120);estate(p+170,p+210);estate(p+217,p+250);alleyUp(p+213,96,'gate','DOMAINE DE COLOGNY','#ffd890',{w:112});for(const q of [208.6,217]){const X=(p+q)*T;R(m,X,G-84,20,84,'#b4badc');R(m,X,G-84,3,84,'#d4d9f4');R(m,X-3,G-89,26,6,'#e6e9fc');disc(m,X+10,G-95,6,GOLD);LAMPS.push({x:X+10,y:G-95,c:'#ffd890'})}
{const X=(p+219)*T;R(m,X,G-40,34,40,'#d4d9f4');R(m,X-3,G-43,40,4,'#5a6088');R(m,X+4,G-32,26,14,'#8ae0ff');WINL.push({x:X+17,y:G-25,c:'#8ae0ff'});ptxt(m,'SECURITY',X+3,G-12,'#16469a')}
for(const q of [304,309,314,320])tree(p+q);for(let x=p+301;x<p+326;x+=9){const X=x*T;R(m,X,G-9,26,3,'#8a5a3c');R(m,X+2,G-6,2,6,'#2a2c3c');R(m,X+22,G-6,2,6,'#2a2c3c');R(m,X,G-15,26,2,'#8a5a3c')}for(let x=p+7;x<p+326;x+=14)if(Math.abs(x-p-42)>7&&Math.abs(x-p-213)>9)oldLamp(x,'#ffcf80');
p=SEC[8].x0;endWall(p,p+3,130);endWall(p+180,p+184,130);alleyUp(p+43,118,'town','PLACE DU CASINO','#ffcf5a');artPark(p+48);for(let x=p+8;x<p+180;x+=13)if(Math.abs(x-p-42)>7&&!(x>p+108&&x<p+152))oldLamp(x,'#ffcf80');
// ----- Cologny
p=SEC[9].x0;estate(p,p+7);estate(p+256,p+276);for(const [a,z] of [[7,8],[26,28],[34,36],[56,58],[64,66],[83,84],[90,92],[112,120],[138,146],[166,168],[174,176],[194,196],[202,204],[222,224],[230,232],[254,256]])garden(p+a,p+z);pool(p+29,p+33.4);pool(p+59.5,p+63.5);pool(p+86,p+90);pool(p+170,p+174);pool(p+198,p+202);pool(p+226,p+230);fountain((p+124)*T);for(const q of [114,118,135,139,143,27,57,113])tree(p+q);for(let x=p+10;x<p+270;x+=15)oldLamp(x,'#ffe0b0');
// ----- the crossings: a real street running up into the picture
function crossUp(q){const cx=q.cx,G=GY*T,hw=XHW,k=q.k,vy=G-30,D=150,s=.11,sz=cx%89+7,X0=cx-hw,X1=cx+hw,kU=u=>1/(1+u/D),Kd=ALK[k],H=172,N=(a,b)=>hsh(a,b,sz);
let L=-1e9,Rr=1e9;for(const b of B){const a=b.x*T,z=a+b.w*T;if(z<=X0+4&&z>L)L=z;if(a>=X1-4&&a<Rr)Rr=a}alleyFlank(q.x0?q.x0*T:Math.max(L,X0-4*T),X0,H+10,k,sz);if(Rr>X1)alleyFlank(X1,Math.min(Rr,X1+4*T),H-4,k,sz+1);
const fw=hw*s,fb=Math.round(vy+30*s),ft=Math.round(vy-(H-30)*s);R(m,cx-Math.ceil(fw),ft-3,Math.ceil(fw)*2,fb-ft+3,'#3a3c6a');for(let i=0;i<9;i++)R(m,cx-4+(i%3)*3,ft+i*2,1,1,i%2?'#ffd890':'#9ce8ff');neonL(cx,vy-6,26,18,q.c,.5);
for(let dx=Math.floor(fw);dx<hw;dx++){const kk=(dx+.5)/hw,u=(1/kk-1)*D,y0=Math.round(vy-(H-30)*kk),y1=Math.round(vy+30*kk),lamp=70+130*Math.max(0,Math.round((u-70)/130)),dk=Math.min(1,u/1300);for(const sd of [-1,1]){const x=Math.round(sd<0?cx-dx-1:cx+dx);for(let y=y0;y<y1;y++){const w=alleyWall(k,u,(y1-y)/kk,sd,sz,lamp);R(m,x,y,1,1,rgbS(w[0]+(58-w[0])*dk,w[1]+(60-w[1])*dk,w[2]+(106-w[2])*dk))}R(m,x,y0-1,1,2,'#6a72a0')}}
const C=hexA(q.c);for(let y=fb;y<G;y++){const kk=(y+.5-vy)/30,u=(1/kk-1)*D,w=Math.round(hw*kk);for(let x=-w;x<w;x++){const lx=x/kk,al=Math.abs(lx);let c;if(al>35)c=al<36.6?[128,134,176]:(u%14<1.6?[48,50,74]:[74,78,110]);else{const n=N(Math.floor(lx/3),Math.floor(u/3))%9;c=n<2?[27,28,52]:[21,22,42];if(u>3&&u<12&&((lx+35)%10)<5.5)c=[214,220,240];else if(u>15.5&&u<19&&lx<-1.5)c=[238,242,255];else if(u>=13&&(al>.7&&al<2.1))c=[255,204,48];
const gl=.1*Math.max(0,1-al/30)+u/5200;c=[c[0]+C[0]*gl*.6,c[1]+C[1]*gl*.6,c[2]+C[2]*gl*.6]}R(m,cx+x,y,1,1,rgbS(...c))}}
// lamps down both sides, signs on the walls, wires across
for(const [u,sd] of [[620,1],[420,-1],[290,1],[180,-1],[104,1],[46,-1]]){const kk=kU(u),x=Math.round(cx+sd*37.5*kk),y=Math.round(vy+30*kk),h=Math.round(58*kk),a=Math.max(1,Math.round(12*kk));R(m,x,y-h,Math.max(1,Math.round(2*kk)),h,'#1a1e34');R(m,sd>0?x-a:x,y-h,a+1,1,'#1a1e34');const lx=sd>0?x-a:x+a-1;R(m,lx,y-h+1,Math.max(1,Math.round(4*kk)),1,'#fff4d0');neonL(lx+1,y-h+3,12*kk+3,12*kk+3,k==='slum'?'#ffa850':'#ffe0a0',.7);neonL(cx+sd*24*kk,y,18*kk,5*kk+1,k==='slum'?'#ffa850':'#ffe0a0',.4)}
for(const [u,sd,v0,v1,c] of [[330,-1,60,110,'#ffcf5a'],[210,1,64,120,q.c],[128,-1,70,118,k==='slum'?'#ff4a3a':'#ff9ad0'],[60,1,76,122,k==='slum'?'#2affc0':'#ffcf5a']]){const kk=kU(u),w=Math.max(2,Math.round(13*kk)),x=Math.round(sd<0?cx-hw*kk:cx+hw*kk-w),y=Math.round(vy+(30-v1)*kk),h=Math.round((v1-v0)*kk);R(m,x,y,w,h,'#0a0a14');R(m,x,y,w,1,c);R(m,x,y+h-1,w,1,c);for(let i=0;i<4;i++)R(m,x+2,Math.round(y+3+i*(h-4)/4),Math.max(1,w-4),Math.max(1,Math.round(h/4-3)),i%2?shade(c,40):c);neonL(x+w/2,y+h/2,w+8,h*.6+4,c,.55)}
for(const [u,v] of [[90,132],[160,140],[260,120]]){const kk=kU(u),W=Math.round(hw*2*kk);for(let i=0;i<W;i++)R(m,Math.round(cx-W/2+i),Math.round(vy+(30-v)*kk+Math.sin(i/W*Math.PI)*7*kk),1,1,'#0a0b14')}
for(const x of [X0-2,X1-1]){R(m,x,G-H,3,H,shade(rgbS(...Kd.b),10));for(let y=0;y<H;y+=14)R(m,x,G-y-7,3,1,rgbS(...Kd.b.map(v=>v*.5)))}
const pw=pfw(q.n)+7,px=X1+4,py=G-84;R(m,px-1,py-1,pw+2,13,'#e8ecff');R(m,px,py,pw,11,'#16469a');ptxt(m,q.n,px+4,py+3,'#ffffff');neonL(px+pw/2,py+5,pw*.6,12,'#a8c8ff',.35)}
mTo(0);crossUp(XC[0]);{const G=GY*T,x0=386*T,x1=XC[0].cx-XHW,dx=x1-32;R(m,x0,G-67,x1-x0,4,'#141628');R(m,x0,G-68,x1-x0,1,'#5a6690');R(m,x0,G-128,x1-x0,2,'#1a1d34');R(m,x0+5,G-172,2,106,'#1d2138');R(m,x0+5,G-172,1,106,'#4a5280');
R(m,dx-1,G-31,18,31,'#0b0c18');R(m,dx,G-30,16,30,'#ff9a4a');R(m,dx+1,G-29,14,29,'#231c34');R(m,dx+2,G-27,5,15,'#ffd9a0');R(m,dx+9,G-27,5,15,'#ffd9a0');R(m,dx+2,G-10,12,8,'#2f2744');R(m,dx+13,G-13,1,3,'#ffcf5a');neonL(dx+8,G-18,20,18,'#ffb060',.45);
const s='CAFE',w=pfw(s)+6,sx=Math.round(dx+8-w/2);R(m,sx,G-46,w,11,'#0a0a14');R(m,sx,G-46,w,1,'#ff9a4a');R(m,sx,G-36,w,1,'#ff9a4a');ptxt(m,s,sx+3,G-43,'#ffcf9a');neonL(dx+8,G-41,w*.7,12,'#ff9a4a',.5)}mTo(1);crossUp(XC[1]);
// ----- the two streets the crossings lead to
mTo(2);for(const [i,k] of [[10,'town'],[11,'slum']]){const p=SEC[i].x0;southRoofs(p,SEC[i].x1,GY*T+48+SWK,k);endWall(p,p+3,150);endWall(p+147,p+150,150)}
// ----- the newer streets: Rhône (smart), Carouge (mixed) and the quay below the main road
mTo(3);for(const [i,k] of [[14,'town'],[15,'town'],[16,'slum']]){const p=SEC[i].x0;southRoofs(p,SEC[i].x1,GY*T+48+SWK,k);endWall(p,p+3,150);endWall(p+147,p+150,150)}
{let p=SEC[14].x0;for(let x=p+6;x<p+146;x+=11)oldLamp(x,'#ffcf80');p=SEC[15].x0;for(let x=p+6;x<p+146;x+=12)oldLamp(x,'#ffe0b0');graffiti((p+91)*T+4,GY*T-40,9,2);p=SEC[16].x0;for(let x=p+6;x<p+146;x+=13)if(noDoor(x))lampAt(x,PAQC[hsh(x,2,98)%6]);for(const q of [14,51.2,124.2])drum(p+q);graffiti((p+53)*T+4,GY*T-40,9,3)}
mTo(4);for(let i=17;i<22;i++){const p=SEC[i].x0,z=SEC[i].x1;southRoofs(p,z,GY*T+48+SWK,'villa');for(const [a,s] of [[p,1],[z,-1]])for(let k=0;k<5;k++)pine(m,a*T+s*(6+k*11),GY*T+2,70-k*9+hsh(k,i,699)%14,'#22394e','#1a2c42',k<3)}
{const X=(SEC[21].x0+13)*T,G=GY*T;R(m,X-34,G-30,3,30,'#4a3a34');R(m,X+32,G-30,3,30,'#4a3a34');R(m,X-44,G-58,88,30,'#241a18');R(m,X-43,G-57,86,28,'#6a4a38');for(let y=G-52;y<G-31;y+=6)R(m,X-43,y,86,1,'#573b2d');ptxt(m,'HUNTING CAMP',X-26,G-52,'#fff0d0');ptxt(m,'MOUNTAIN ROAD',X-26,G-42,'#ffb060');for(let i=0;i<5;i++)R(m,X-39+i,G-44-i,1,1+i*2,'#ffb060');R(m,X-34,G-45,5,3,'#ffb060');LAMPS.push({x:X,y:G-60,c:'#ffd090'})}{let p=SEC[17].x0;keep((p+45)*T,0);p=SEC[18].x0;steeple((p+44)*T,170,120);p=SEC[19].x0;keep((p+45)*T,1);p=SEC[21].x0;steeple((p+52)*T,140,150);}
for(let i=17;i<22;i++){benchBus(i);for(let x=SEC[i].x0+8;x<SEC[i].x1-8;x+=13)if(noDoor(x)&&Math.abs(x-SEC[i].x0-BUSX[i])>4)oldLamp(x,'#ffd090')}

mTo(2);{let p=SEC[10].x0;for(let x=p+6;x<p+146;x+=12)if(x!==p+102)oldLamp(x,'#ffcf80');p=SEC[11].x0;for(let x=p+6;x<p+146;x+=13)if(noDoor(x)&&x!==p+45)lampAt(x,PAQC[hsh(x,2,98)%6]);for(const q of [18.2,63,98.2,133])drum(p+q);graffiti((p+41)*T+4,GY*T-40,9,1);lotStreet()}
mTo(0)}
//@ drawDistrictFX l5uzeg
function drawDistrictFX(){for(const q of STEAMA)if(vis2(q.x,q.y,60))for(let i=0;i<7;i++){const u=(t*.22+i/7)%1;g.globalAlpha=.16*(1-u);disc(g,Math.round(q.x-camX+Math.sin(t*.7+i*2)*5*u),Math.round(q.y-camY-u*46),Math.round(2+u*6),'#c8d4f0');g.globalAlpha=1}if(curSec<3)return;for(const q of DANCE)if(vis2(q.x,q.y,30)){const x=Math.round(q.x-camX),y=Math.round(q.y-camY),b=Math.abs(Math.sin(t*5+q.p))*2|0,s=Math.sin(t*2.5+q.p)*3;for(const d of [-6,5]){const X=x+d+Math.round(s*(d<0?1:-1)*.5),Y=y-b;R(g,X-1,Y-19,4,4,q.c);R(g,X-2,Y-15,6,8,q.c);R(g,X-2,Y-7,2,7+b,q.c);R(g,X+2,Y-7,2,7+b,q.c);R(g,X+(Math.sin(t*5+q.p+d)>0?4:-4),Y-20,2,7,q.c)}}
for(const q of FIREB)if(vis2(q.x,q.y,30)){const x=Math.round(q.x-camX),y=Math.round(q.y-camY);for(let i=0;i<7;i++){const h=3+Math.random()*10|0;R(g,x-5+(Math.random()*10|0),y-h,2,h,['#ff8a30','#ffb050','#e04a18','#fff0c0'][i%4])}if(Math.random()<.12)P.push({x:q.x+(Math.random()-.5)*8,y:q.y-8,vx:(Math.random()-.5)*10,vy:-24-Math.random()*20,g:0,l:.9,m:.9,s0:1,s1:1,c:'#ff9a40',a:1,add:1})}
for(const q of STEAMV)if(vis2(q.x,q.y,60))for(const d of [-1,0,1])for(let i=0;i<14;i++){const u=((t*1.1+i/14)%1),x=q.x+d*u*20,y=q.y-Math.sin(u*Math.PI)*(d?16:24)+u*u*(d?22:12);R(g,Math.round(x-camX),Math.round(y-camY),1,2,i%3?'#a8e8ff':'#ffffff')}}
//@ alley 139k4gg
function alley(x0t,x1t,gy,H){const X0=x0t*T,X1=x1t*T,W=X1-X0,G=gy*T,r=mkR(x0t*131+7),sw=Math.min(12,Math.round(W*.2)),top=G-H;
R(m,X0,top,W,H,'#1b132b');
const bt=top+Math.round(sw*.9),bb=G-Math.round(sw*.5),bx0=X0+sw,bx1=X1-sw;
R(m,bx0,bt,bx1-bx0,bb-bt,'#251b3c');for(let yy=bt;yy<bb;yy+=4){R(m,bx0,yy+3,bx1-bx0,1,'#20212c');for(let xx=bx0+(((yy-bt)>>2)%2?0:5);xx<bx1;xx+=10){R(m,xx,yy,1,3,'#20212c');if(r()<.12)R(m,xx+1,yy,8,3,r()<.5?'#272838':'#211836')}}
for(let i=0;i<sw;i++){const k=i/sw,yt=top+Math.round(i*.9),yb=G-Math.round(i*.5);R(m,X0+i,yt,1,yb-yt,shade('#1d1e28',Math.round(-k*10)));R(m,X1-1-i,yt,1,yb-yt,shade('#1b132b',Math.round(-k*12)));if(i%3===0){R(m,X0+i,yt+Math.round((yb-yt)*.3),1,2,'#251b3c');R(m,X1-1-i,yt+Math.round((yb-yt)*.55),1,2,'#251b3c')}}
for(let yy=bb;yy<G;yy++){const k=(yy-bb)/Math.max(1,G-bb),ins=Math.round(sw*(1-k));R(m,X0+ins,yy,W-2*ins,1,k<.5?'#1b1b24':'#1e1f2b');for(let xx=X0+ins+((yy*3)%5);xx<X1-ins;xx+=6)if(r()<.3)R(m,xx,yy,2,1,'#292a38')}
if(r()<.7)R(m,bx0+4+(r()*Math.max(1,bx1-bx0-16)|0),G-2,8+(r()*6|0),1,'#4a5a6a');
const dx=Math.round((bx0+bx1)/2)-5;if(bx1-bx0>=16){R(m,dx-1,bb-17,12,17,'#101018');R(m,dx,bb-16,10,16,'#16182d');R(m,dx+5,bb-16,1,16,'#101121');R(m,dx+7,bb-9,1,1,'#7a5cff');R(m,dx+3,bb-22,4,3,'#21222e');R(m,dx+4,bb-21,2,2,'#83e4fc');LAMPS.push({x:dx+5,y:bb-20})}
if(bx1-bx0>=30){const fx0=bx0+3,fx1=bx1-3;for(let ly=bb-30;ly>bt+10;ly-=28){R(m,fx0,ly,fx1-fx0,2,'#121218');for(let xx=fx0;xx<fx1;xx+=3)R(m,xx,ly-6,1,6,'#121218');R(m,fx0,ly-7,fx1-fx0,1,'#121218');const up=((bb-ly)/28|0)%2;for(let i=0;i<24;i++){const xx=up?fx0+2+i:fx1-3-i;R(m,xx,ly+2+Math.round(i*26/24)-26,2,1,'#15151d')}}}
if(r()<.6){const ly=top+10+(r()*Math.max(1,H*.35)|0);for(let xx=X0;xx<X1;xx++){const k=(xx-X0)/W,yy=Math.round(ly+Math.sin(k*Math.PI)*5);R(m,xx,yy,1,1,'#0d0e12');if(xx>X0+4&&xx<X1-6&&(xx-X0)%7===0&&r()<.7){const col=['#777d9f','#473473','#4a6a8a','#5c69af','#557870'][r()*5|0];R(m,xx,yy+1,4,5+(r()*3|0),col);R(m,xx,yy+1,4,1,shade(col,-30))}}}
if(r()<.7){const px=bx1-6;R(m,px,bt,3,bb-bt,'#2c2f59');R(m,px,bt,1,bb-bt,'#3c417a');for(let yy=bt+12;yy<bb;yy+=20)R(m,px-1,yy,5,2,'#212444');if(r()<.5){R(m,px-4,bb-30,4,2,'#2c2f59');CH.push({x:px-5,y:bb-30})}}
{let xx=X0+sw+2;while(xx<X1-sw-12){const q=r();if(q<.3){R(m,xx,G-10,8,10,'#2c2d3d');R(m,xx-1,G-11,10,2,'#383a4e');R(m,xx+1,G-8,1,6,'#21222e');xx+=11}else if(q<.5){R(m,xx,G-9,10,9,'#262a47');R(m,xx,G-9,10,1,'#353a60');for(let i=0;i<9;i++)R(m,xx+i,G-9+i,1,1,'#181a2d');xx+=12}else if(q<.62){R(m,xx,G-11,8,11,'#222546');R(m,xx,G-8,8,1,'#242532');R(m,xx,G-3,8,1,'#242532');xx+=10}else xx+=6+(r()*10|0)}}
if(r()<.55&&bx1-bx0>=16){const nc=NEO[r()*5|0],ty=bt+14+(r()*20|0);R(m,bx0+3,ty,bx1-bx0-6,1,nc);neonL((bx0+bx1)/2,ty,(bx1-bx0)*.8,22,nc,.5,r()<.25)}
if(r()<.35){const cx=X0+sw+4+(r()*Math.max(1,W-2*sw-10)|0);R(m,cx,G-5,4,3,'#0d0e12');R(m,cx+3,G-7,2,2,'#0d0e12');R(m,cx+3,G-8,1,1,'#0d0e12');R(m,cx-2,G-6,2,1,'#0d0e12');R(m,cx+4,G-7,1,1,'#1dd7f3')}
R(m,X0,top-2,W,2,'#2b2c3d');m.globalAlpha=.35;for(let i=0;i<10;i++){m.globalAlpha=.35*(1-i/10);R(m,X0,top+i*3,W,3,'#0e0a0c')}m.globalAlpha=1}
//@ layer fnyezb
function layer(w,h,fn){const c=document.createElement('canvas');c.width=w;c.height=h;fn(c.getContext('2d'),w,h);return c}
//@ PANO bpxrms
const PANO=document.createElement('canvas');
//@ WDOT 57bfhy
const WDOT=['#ffc874','#7ae0ff','#ff8ad8','#b49cff'];
//@ dzc x9nnod
const dzc=(f,a,b,lo)=>lx=>{const tx=((lx-250)/f+250)/T;return tx<a?1:tx>b?lo:1-(1-lo)*(tx-a)/(b-a)};
//@ D2 pm8wdk
const D2=dzc(.3,405,478,.22),D1=dzc(.45,395,472,.12),D3=dzc(.62,385,440,0),D4=dzc(.88,376,402,0);
//@ foot 15tabnf
const foot=(c,x,bw,h,d)=>{if(d<.55)c.clearRect(x,h-1,bw,1)};
//@ CITY2 o9s90e
const CITY2=layer(3400,160,(c,w,h)=>{let x=0;const r=mkR(311);while(x<w){const dd=D2(x);if(dd<1&&r()>dd){x+=10+(r()*40|0);continue}const x00=x,k=r(),col=['#2c2650','#282a54','#332650'][r()*3|0],hi=shade(col,16),wc2=WDOT[r()*4|0];
const wins=(X,Y,W,H,p)=>{for(let yy=Y+3;yy<h-2;yy+=4)for(let xx=X+2;xx<X+W-2;xx+=3)if(r()<p)R(c,xx,yy,1,2,r()<.75?wc2:WDOT[r()*4|0])};
if(k<.2){const bw=34+(r()*26|0),bh=60+(r()*30|0),st=3;for(let i=0;i<st;i++){const ins=i*(bw/8|0),hh=bh*(.5+.25*i)|0;R(c,x+ins,h-hh,bw-2*ins,hh,shade(col,i*5));R(c,x+ins,h-hh,bw-2*ins,1,wc2)}wins(x+2,h-bh*.5,bw-4,bh,.3);R(c,x+(bw>>1),h-bh-16,1,16,hi);NE2.push({x:x+(bw>>1),y:h-bh-17,c:'#ff3050',blink:1,r:4});x+=bw}
else if(k<.32){const bw=13+(r()*8|0),bh=95+(r()*40|0);R(c,x,h-bh,bw,bh,col);R(c,x,h-bh,1,bh,hi);const nc=NEON[r()*4|0];R(c,x+(bw>>1),h-bh+4,1,bh-10,nc);wins(x,h-bh,bw,bh,.22);for(let i=0;i<6;i++)R(c,x+2+i*.5,h-bh-i-1,Math.max(1,bw-4-i),1,col);R(c,x+(bw>>1),h-bh-18,1,12,hi);NE2.push({x:x+(bw>>1),y:h-bh+bh*.35,c:nc,r:18},{x:x+(bw>>1),y:h-bh-19,c:'#ff3050',blink:1,r:4});x+=bw+3}
else if(k<.42){const bw=26+(r()*12|0),bh=70+(r()*35|0),nc=NEON[r()*4|0];R(c,x,h-bh,bw,bh,col);wins(x,h-bh+20,bw,bh,.28);R(c,x+3,h-bh+4,bw-6,14,'#140e2a');for(let yy=0;yy<12;yy+=2)R(c,x+4,h-bh+5+yy,3+(r()*(bw-12)|0),1,nc);NE2.push({x:x+bw/2,y:h-bh+11,c:nc,r:20});x+=bw+1}
else{const bw=11+(r()*22|0),bh=45+(r()*65|0);R(c,x,h-bh,bw,bh,col);R(c,x,h-bh,1,bh,hi);R(c,x,h-bh,bw,1,hi);if(r()<.35)for(let i=0;i<bw;i++)R(c,x+i,h-bh-(i*.5|0),1,(i*.5|0)+1,col);wins(x,h-bh,bw,bh,.24);if(r()<.4){R(c,x+bw-4,h-bh-14,1,14,hi)}x+=bw+(r()*2|0)}foot(c,x00,x-x00,h,dd)}});
//@ CITY 1cwczid
const CITY=layer(4400,110,(c,w,h)=>{let x=0;const r=mkR(77);while(x<w){const dd=D1(x);if(dd<1&&r()>dd){x+=8+(r()*30|0);continue}const bw=14+(r()*34|0),bh=Math.round((24+(r()*60|0))*(.5+.5*dd)),col=r()<.5?'#231e42':'#201f3e',top=h-bh,wc2=WDOT[r()*4|0];R(c,x,top,bw,bh,col);R(c,x,top,bw,1,shade(col,22));R(c,x,top,1,bh,shade(col,10));
if(r()<.3)R(c,x+3,top-12,1,12,'#38345c');if(r()<.3){R(c,x+bw-9,top-5,7,5,'#1a1834')}
for(let yy=top+5;yy<h-4;yy+=6)for(let xx=x+3;xx<x+bw-3;xx+=5)if(r()<.36)R(c,xx,yy,3,2,r()<.7?wc2:WDOT[r()*4|0]);
if(r()<.22){const nc=NEON[r()*4|0],hh=Math.min(bh-10,14+(r()*16|0));R(c,x+bw-5,top+4,4,hh,'#120e26');for(let q=2;q<hh-2;q+=4)R(c,x+bw-4,top+4+q,2,2,nc)}
foot(c,x,bw,h,dd);x+=bw+(r()*3|0)}});
//@ glyph egpxdh
function glyph(c,x,y,s,r,col){for(let a=0;a<3;a++){R(c,x,y+a*(s>>1),s,1,r()<.8?col:'#00000000');if(r()<.6)R(c,x+(r()*s|0),y,1,s,col)}}
//@ CITY3 ajsjbx
const CITY3=layer(5700,140,(c,w,h)=>{let x=0;const r=mkR(523);let prev=null;while(x<w){const dd=D3(x);if(dd<1&&r()>dd){x+=14+(r()*40|0);prev=null;continue}const bw=24+(r()*42|0),bh=Math.round((42+(r()*72|0))*(.55+.45*dd)),col=['#1b1832','#1d1a38','#191b34'][r()*3|0],top=h-bh,nc=NEON[r()*5|0];R(c,x,top,bw,bh,col);R(c,x,top,bw,1,'#3c3866');R(c,x,top+1,1,bh,'#28244a');
for(let yy=top+12;yy<h;yy+=18)R(c,x,yy,bw,1,'#131126');
if(r()<.35){R(c,x+4,top-7,10,7,'#15132a');R(c,x+4,top-7,10,1,'#3c3866');STK.push({l:3,x:x+9,y:top-8,s:.9})}
if(r()<.4){const ax=x+bw-6-(r()*8|0),ah=12+(r()*16|0);R(c,ax,top-ah,1,ah,'#3c3866');R(c,ax-2,top-ah+4,5,1,'#3c3866');NE3.push({x:ax,y:top-ah-1,c:'#ff3050',blink:1,r:4})}
if(r()<.35)for(let i=2;i<bh-4;i++)R(c,x+2,top+i,1,1,nc);
const wc2=WDOT[r()*4|0];for(let yy=top+5;yy<h-6;yy+=9)for(let xx=x+5;xx<x+bw-6;xx+=7){const q=r();if(q<.36){const cc=q<.26?wc2:WDOT[r()*4|0];R(c,xx,yy,4,5,cc);R(c,xx,yy+3,4,2,dim(cc,.65))}else if(q<.6)R(c,xx,yy,4,5,'#0f0e20');else if(q<.66){R(c,xx,yy+1,5,4,'#2c2a4c');R(c,xx+1,yy+2,3,2,'#121024')}}
if(r()<.3&&bh>50){const sw=Math.min(bw-6,20+(r()*14|0)),sh=16+(r()*8|0),sx=x+((bw-sw)>>1),sy=top+8;R(c,sx-1,sy-1,sw+2,sh+2,nc);R(c,sx,sy,sw,sh,'#120c24');const kk=r()*3|0;if(kk===0){for(let i=0;i<sh-4;i+=2)R(c,sx+2,sy+2+i,4+(r()*(sw-8)|0),1,i%4?nc:'#ffffff')}else if(kk===1){disc(c,sx+(sw>>1),sy+(sh>>1),5,nc);disc(c,sx+(sw>>1),sy+(sh>>1),3,'#120c24');R(c,sx+(sw>>1)-7,sy+(sh>>1),15,1,'#ffffff')}else{for(let i=0;i<3;i++)glyph(c,sx+3+i*8,sy+5,6,r,i===1?'#ffffff':nc)}NE3.push({x:sx+sw/2,y:sy+sh/2,c:nc,r:26,fl:r()<.15})}
else if(r()<.6){const n=3+(r()*3|0),sx=x+bw-7,sy=top+6;R(c,sx-1,sy-1,8,n*7+3,'#0c0a1a');for(let i=0;i<n;i++)glyph(c,sx,sy+1+i*7,5,r,nc);NE3.push({x:sx+3,y:sy+n*3.5,c:nc,r:10+n*3,fl:r()<.2})}
if(prev&&r()<.6)for(let v=0;v<2;v++){const x0=prev.x,y0=prev.y+v*5,x1=x+2,y1=top+4+(r()*20|0);for(let i=0;i<=x1-x0;i++){const k=i/Math.max(1,x1-x0);R(c,x0+i,Math.round(y0+(y1-y0)*k+Math.sin(k*Math.PI)*6),1,1,'#100e20')}}
foot(c,x,bw,h,dd);prev={x:x+bw-2,y:top+4+(r()*20|0)};x+=bw+(r()*3|0)}});
//@ CITY4 1ogcaj3
const CITY4=layer(7700,190,(c,w,h)=>{let x=0;const r=mkR(733);while(x<w){const dd=D4(x);if(dd<1&&r()>dd){x+=20+(r()*50|0);continue}const bw=50+(r()*70|0),bh=Math.round((80+(r()*90|0))*(.5+.5*dd)),top=h-bh,col=r()<.5?'#141326':'#16152a',nc=NEON[r()*5|0];R(c,x,top,bw,bh,col);
for(let yy=top+8;yy<h;yy+=14){R(c,x,yy,bw,1,'#0f0e1e');for(let xx=x+((yy/14|0)%2?0:12);xx<x+bw;xx+=24)R(c,xx,yy,1,14,'#0f0e1e')}R(c,x,top,bw,2,'#2e2c50');R(c,x,top,1,bh,'#201e3a');
for(let yy=top+14;yy<h-16;yy+=22)for(let xx=x+8;xx<x+bw-12;xx+=18){const q=r();if(q<.5){R(c,xx-1,yy-1,10,12,'#0a0914');if(q<.26){const cc=WDOT[r()*4|0];R(c,xx,yy,8,10,dim(cc,.75));R(c,xx,yy,8,2,cc);R(c,xx+4,yy,1,10,'#0a0914');if(r()<.3)R(c,xx+1,yy+4,2,6,dim(cc,.3))}else R(c,xx,yy,8,10,'#191a30');if(r()<.3){R(c,xx,yy+12,8,5,'#2a2a48');R(c,xx+1,yy+13,6,1,'#141428');R(c,xx+1,yy+15,6,1,'#141428')}}}
if(r()<.5){const cx=x+6+(r()*(bw-20)|0);R(c,cx,top-9,12,9,'#121124');R(c,cx,top-9,12,1,'#2e2c50');STK.push({l:4,x:cx+6,y:top-10,s:1.2})}
if(r()<.5){const ly=top+20+(r()*Math.max(1,bh-50)|0);R(c,x,ly,bw,2,'#0a0914');for(let xx=x;xx<x+bw;xx+=5)R(c,xx,ly-6,1,6,'#0a0914');R(c,x,ly-6,bw,1,'#2e2c50');if(r()<.6){R(c,x,ly+2,bw,1,nc);for(let q=x+15;q<x+bw;q+=30)NE4.push({x:q,y:ly+3,c:nc,r:18})}}
if(r()<.6&&bh>90){const n=3+(r()*4|0),sx=x+8+(r()*(bw-24)|0),sy=top+12,nc2=NEON[r()*5|0];R(c,sx-2,sy-2,14,n*11+4,'#07070f');R(c,sx-1,sy-1,12,1,nc2);R(c,sx-1,sy+n*11,12,1,nc2);for(let i=0;i<n;i++)glyph(c,sx+1,sy+2+i*11,8,r,nc2);NE4.push({x:sx+5,y:sy+n*5.5,c:nc2,r:16+n*5,fl:r()<.2})}
foot(c,x,bw,h,dd);x+=bw+(r()<.3?8+(r()*14|0):0)}
const r2=mkR(745);for(let x2=0;x2<w;x2+=200+(r2()*260|0)){if(D4(x2)<.9)continue;const py=h-30-(r2()*80|0),len=120+(r2()*200|0);R(c,x2,py,len,7,'#232344');R(c,x2,py,len,1,'#4a4a7a');R(c,x2,py+6,len,1,'#100f20');for(let xx=x2+20;xx<x2+len;xx+=40){R(c,xx,py-1,4,9,'#2e2e54');R(c,xx+1,py+2,1,2,'#38e8ff')}if(r2()<.5){const vx=x2+len-6;R(c,vx,py+7,7,h-py-7,'#232344');R(c,vx,py+7,1,h-py-7,'#4a4a7a')}}});
//@ pine 1hjutnz
function pine(c,x,base,h,col,hl){R(c,x,base-4,2,4,'#1a1410');const tiers=4+(h>60?1:0),th=h/tiers;for(let y=3;y<h;y++){const ti=(y-3)%th/th,w=Math.max(0,(h-y)*.36*(.55+.45*(1-ti)));R(c,Math.round(x+1-w),base-y,Math.round(w*2)+1,1,col);if(w>1)R(c,Math.round(x+1-w),base-y,1,1,hl)}R(c,x,base-h,2,2,col)}
//@ FOR1 pp18jp
const FOR1=layer(3300,120,(c,w,h)=>{const r=mkR(87);for(let x=0;x<w;x+=5+(r()*6|0)){const d=DF1(x);if(r()<d)pine(c,x,h,Math.round((18+(r()*30|0))*(.5+.5*d)),'#44585c','#52686a');if(d>.55)R(c,x,h-6,11,6,'#44585c')}});
//@ FOR2 lepv4k
const FOR2=layer(5400,120,(c,w,h)=>{const r=mkR(91);for(let x=0;x<w;x+=8+(r()*12|0)){const d=DF2(x);if(r()<d)pine(c,x,h,Math.round((30+(r()*44|0))*(.5+.5*d)),r()<.5?'#2c3e3a':'#30443c','#3e5448');if(d>.55)R(c,x,h-4,20,4,'#2c3e3a')}});
//@ shoreLayer dyrake
function shoreLayer(sec,seed,prof){const S=SEC[sec],f=.14,w=Math.ceil((S.x1-S.x0)*T*f+900),h=44;return layer(w,h,(c)=>{const r=mkR(seed);let x=0;
while(x<w){const tx=S.x0+((x-250)/f+250)/T,q=prof(tx);
if(r()<q.city){const bw=4+(r()*9|0),bh=Math.round((5+r()*15)*(.45+.55*q.city)),col=r()<.5?'#3e4058':'#434560';R(c,x,h-bh,bw,bh,col);R(c,x,h-bh,1,bh,'#4c4e68');if(r()<.18*q.city){R(c,x+(bw>>1),h-bh-7,1,7,col);R(c,x+(bw>>1)-1,h-bh-3,3,3,col)}for(let yy=h-bh+2;yy<h-2;yy+=3)for(let xx=x+1;xx<x+bw-1;xx+=2)if(r()<.16)R(c,xx,yy,1,1,r()<.7?WDOT[x&3]:'#ffffff');R(c,x,h-2,bw+1,2,'#33354a');x+=bw}
else if(r()<q.forest){const th=Math.round((5+r()*10)*(.5+.5*q.forest));for(let yy=0;yy<th;yy++){const hw=Math.round((th-yy)*.38);R(c,x+2-hw,h-2-yy,hw*2+1,1,r()<.5?'#3a4a52':'#36464e')}R(c,x-2,h-2,8,2,'#30404a');x+=3+(r()*3|0)}
else x+=3+(r()*5|0)}
for(const b of (prof.extra||[]))b(c,w,h,f,S)})}
//@ LAKEW 1gut935
const LAKEW=(()=>{const S=SEC[1],f=.45,w=Math.ceil((S.x1-S.x0)*T*f+900),h=90;return layer(w,h,(c)=>{const r=mkR(417);let x=0;while(x<w){const tx=S.x0+((x-250)/f+250)/T,dc=tx<560?clamp((560-tx)/70,0,1):0,df=tx>872?clamp((tx-872)/50,0,1):0;
if(dc>0&&r()<dc){const bw=12+(r()*26|0),bh=Math.round((16+r()*46)*(.4+.6*dc)),col=['#3e3a4c','#3a3648','#343648'][r()*3|0],top=h-3-bh,rs=r();R(c,x,top,bw,bh,col);R(c,x,top,1,bh,shade(col,10));R(c,x+bw-1,top,1,bh,shade(col,-8));
if(rs<.35){const rh=Math.min(14,bw*.45|0);for(let i=0;i<rh;i++){const ins=Math.round(i*(bw/2)/rh);R(c,x+ins,top-1-i,bw-2*ins,1,i%3?'#323445':'#393a4f')}}
else if(rs<.5){for(let i=0;i<6;i++)R(c,x+1+i,top-6+i,bw-2-2*i,1,'#3a3e52');R(c,x+3,top-4,bw-6,1,'#4a4e62')}
else if(rs<.6){const cx=x+(bw>>1);for(let i=0;i<7;i++){const hw=Math.round(Math.sqrt(49-i*i)*.8);R(c,cx-hw,top-i,hw*2+1,1,'#3e4056')}R(c,cx,top-12,1,5,'#20d7f3')}
else if(rs<.7){const cx=x+(bw>>1);R(c,cx-2,top-18,5,18,col);for(let i=0;i<10;i++)R(c,cx-((10-i)/4|0),top-28+i,((10-i)/4|0)*2+1,1,'#3a3648');R(c,cx,top-30,1,2,'#20d7f3')}
else{R(c,x,top-2,bw,2,shade(col,-14));if(r()<.6){const cx=x+3+(r()*(bw-8)|0);R(c,cx,top-7,3,5,'#241a3b');R(c,cx-1,top-8,5,1,'#2b2c3d')}}
for(let yy=top+4;yy<h-6;yy+=6)for(let xx=x+2;xx<x+bw-3;xx+=4){const q=r();if(q<.24){R(c,xx,yy,2,3,WDOT[q*1e3&3])}else if(q<.5)R(c,xx,yy,2,3,shade(col,-12))}
R(c,x-1,h-3,bw+2,3,'#2c2a3a');if(r()<.3){R(c,x+2,h-6,1,3,'#21212d');R(c,x+1,h-7,3,1,'#5ae1f6')}x+=bw+(r()*3|0)}
else if(df>0&&r()<df){pine(c,x,h-2,Math.round((14+r()*26)*(.5+.5*df)),'#3a4c50','#46585c');R(c,x-3,h-3,9,3,'#2d3836');x+=4+(r()*5|0)}else x+=6+(r()*10|0)}})})();
//@ SHORE 8l8jsz
const SHORE=[
shoreLayer(0,401,tx=>({city:.92,forest:.05})),
shoreLayer(1,402,Object.assign(tx=>({city:tx<600?clamp((600-tx)/120,0,1)*.95:0,forest:tx>820?clamp((tx-820)/80,0,1):tx<640?.15:0}),{extra:[(c,w,h,f,S)=>{
 const at=tx=>Math.round(250+((tx-S.x0)*T-250)*f);
 for(const tx of [660,705,748,790]){const x=at(tx);R(c,x,h-4,9,2,'#2e3046');for(let i=0;i<7;i++)R(c,x+3-((i/2)|0),h-5-i,1+((i/2)|0),1,'#d8d4c8');R(c,x+4,h-12,1,8,'#2e3046')}
 {const x=at(725);R(c,x,h-5,22,3,'#2a2c40');R(c,x+4,h-8,12,3,'#3a3c52');R(c,x+9,h-14,3,6,'#7a2a22');for(let i=0;i<4;i++)R(c,x+6+i*4,h-7,1,1,'#e8c880')}
 {const x=at(918);R(c,x,h-14,10,12,'#4a4c64');R(c,x+10,h-9,16,7,'#46485e');R(c,x+26,h-12,6,10,'#4a4c64');for(let i=0;i<3;i++)R(c,x+1+i*3,h-16,2,2,'#4a4c64');R(c,x+3,h-10,1,2,'#e8c880');R(c,x+16,h-6,1,1,'#e8c880')}}]})),
shoreLayer(2,403,tx=>({city:tx>1330?.25:0,forest:.95}))];
//@ bgStretch 178cq1a
function bgStretch(cv,sx,b,VW,to){const gap=Math.min(to,cv.height+2000)-b;if(gap<=0)return;const x0=Math.max(0,sx),lx=x0-sx,w=Math.min(cv.width-lx,VW-x0);if(w>0)g.drawImage(cv,lx,cv.height-1,w,1,x0,b,w,gap)}
//@ haze qo88p4
function haze(yb,hh,rgb,a,VW,to){const gr=g.createLinearGradient(0,yb-hh,0,yb);gr.addColorStop(0,'rgba('+rgb+',0)');gr.addColorStop(1,'rgba('+rgb+','+a+')');g.fillStyle=gr;g.fillRect(0,yb-hh,VW,hh);if(to>yb){g.fillStyle='rgba('+rgb+','+a+')';g.fillRect(0,yb,VW,to-yb)}}
//@ horizonWater 3ep5z0
function horizonWater(VW,VH,y0){const y=Math.max(-2,y0);if(y>=VH)return;const gr=g.createLinearGradient(0,y,0,Math.min(VH,y+90));gr.addColorStop(0,'#6a5a9a');gr.addColorStop(.18,'#38346a');gr.addColorStop(1,'#1c1c40');g.fillStyle=gr;g.fillRect(0,y,VW,VH-y);
for(let i=0;i<70;i++){const d=Math.pow(hsh(i,7,91)%1000/1000,1.7),yy=Math.round(y+2+d*Math.min(120,VH-y)),len=3+Math.round(d*14)+(hsh(i,8,91)%6),xx=((hsh(i,9,91)%1600-camX*(.08+d*.3)+t*(3+d*6))%(VW+60)+VW+60)%(VW+60)-30,a=(.08+.14*(1-d))*(.6+.4*Math.sin(t*1.7+i));g.globalAlpha=a;R(g,Math.round(xx),yy,len,1,['#ff8ad8','#9ae0ff','#c0b0ff'][i%3])}g.globalAlpha=1}
//@ BGO 1jhnje8
const BGO={17:0,18:0,19:0,20:0,21:0,22:0,14:140,15:52,16:100,13:60,12:24,10:110,11:84,3:20,4:95,5:130,6:150,7:62,8:175,9:40};
//@ drawObs it8zbi
function drawObs(o){const x=Math.round(o.x0-camX),b=GY*T+(o.dz||0)-camY,dmg=1-o.hp/o.max,sd=o.sd;
if(o.k==='can'){drawCan(o,x,b);return}
if(o.k==='crate'){R(g,x,b-16,16,16,'#141014');R(g,x+1,b-15,14,14,'#393f6c');R(g,x+1,b-15,14,1,'#4a5285');R(g,x+1,b-10,14,1,'#272b4f');R(g,x+1,b-5,14,1,'#272b4f');for(let i=0;i<13;i++)R(g,x+1+i,b-14+i,1,1,'#222645');for(const [cx,cy] of [[1,-15],[13,-15],[1,-3],[13,-3]])R(g,x+cx,b+cy,2,2,'#7a5cff')}
else if(o.k==='barrels'){for(const bx of [x,x+13]){R(g,bx,b-18,13,18,'#141014');R(g,bx+1,b-17,11,17,'#2c2f59');R(g,bx+2,b-17,2,17,'#3b4177');R(g,bx+1,b-14,11,1,'#2e2f3f');R(g,bx+1,b-5,11,1,'#2e2f3f');R(g,bx+1,b-18,11,1,'#202341')}}
else if(o.k==='cart'){for(let i=0;i<11;i++)R(g,x+3+i*3,b-24+(i%2),2,2,['#cc1e7b','#3d8271','#5007f9','#cc1e7b'][(i+sd)%4]);R(g,x,b-21,40,11,'#141014');R(g,x+1,b-20,38,9,'#343869');R(g,x+1,b-20,38,1,'#464c85');R(g,x+1,b-15,38,1,'#26294e');
R(g,x+38,b-17,9,2,'#202341');R(g,x+32,b-11,2,11,'#202341');disc(g,x+11,b-6,6,'#141014');disc(g,x+11,b-6,5,'#202341');disc(g,x+11,b-6,3,'#141014');R(g,x+5,b-6,13,1,'#202341');R(g,x+11,b-12,1,13,'#202341');disc(g,x+11,b-6,1,'#7a5cff')}
else if(o.k==='crates2'){for(const [ox,oy,w] of [[0,0,20],[3,15,14]]){const X=x+ox,Y=b-oy;R(g,X,Y-15,w,15,'#141014');R(g,X+1,Y-14,w-2,13,oy?'#414879':'#393f6c');R(g,X+1,Y-14,w-2,1,'#474e7e');for(let i=0;i<w-3;i++)R(g,X+1+i,Y-13+Math.floor(i*12/(w-3)),1,1,'#222645');R(g,X+1,Y-8,w-2,1,'#272b4f')}ptxt(g,'FRAGILE'.slice(0,3),x+5,b-10,'#cc1e7b')}
else if(o.k==='sandbag'){for(let r=0;r<3;r++)for(let i=0;i<4-(r>1?1:0);i++){const X=x+i*8+(r%2)*4-(r>1?-4:0),Y=b-5-r*4;if(X+8>x+30)continue;R(g,X,Y,8,5,'#141014');R(g,X+1,Y+1,6,3,r%2?'#505782':'#4d5582');R(g,X+1,Y+1,6,1,'#54609e');R(g,X+3,Y+1,1,3,'#3d4263')}}
else if(o.k==='kiosk'){R(g,x+2,b-30,20,30,'#141014');R(g,x+3,b-29,18,29,'#2d4d47');R(g,x+3,b-29,2,29,'#3d685f');R(g,x+5,b-25,14,12,'#828bbe');for(let i=0;i<4;i++)R(g,x+6,b-23+i*3,12,1,'#43445c');R(g,x+5,b-11,14,1,'#7a5cff');R(g,x,b-34,24,4,'#141014');R(g,x+1,b-33,22,2,'#3d685f');R(g,x+7,b-36,10,2,'#2d4d47');disc(g,x+12,b-37,1,'#7a5cff');for(let yy=b-24;yy<b-14;yy+=2)R(g,x+6,yy,3+((t*9+yy*5)%9|0),1,'#38e8ff');ptxt(g,'INFO',x+1,b-8,'#8ff0ff')}
else if(o.k==='column'){R(g,x+1,b-38,12,38,'#141014');R(g,x+2,b-37,10,37,'#464a65');for(let i=0;i<3;i++){const c2=['#cc1e7b','#38e8ff','#3a6a9a','#828bbe'][(i+sd)%4];R(g,x+2,b-33+i*10,10,8,c2);R(g,x+3,b-31+i*10,6,1,'#141014');R(g,x+3,b-28+i*10,4,1,'#141014')}R(g,x+4,b-37,2,37,'rgba(255,255,255,.12)');R(g,x,b-40,14,3,'#3d3e54');R(g,x+3,b-42,8,2,'#3d3e54');R(g,x+6,b-44,2,2,'#7a5cff');R(g,x,b-2,14,2,'#3d3e54')}
else if(o.k==='boiler'){R(g,x+3,b-6,2,6,'#2e2f3f');R(g,x+23,b-6,2,6,'#2e2f3f');R(g,x,b-26,28,20,'#141014');R(g,x+1,b-25,26,18,'#4906e5');R(g,x+1,b-25,26,3,'#7238fa');R(g,x+1,b-10,26,2,'#303462');for(let rx=x+3;rx<x+26;rx+=4){R(g,rx,b-22,1,1,'#242749');R(g,rx,b-12,1,1,'#242749')}disc(g,x+20,b-17,3,'#151622');disc(g,x+20,b-17,2,'#bef1fd');R(g,x+20,b-19,1,2,'#d4147a');R(g,x+6,b-30,3,5,'#515370');if((t*2+sd)%3<1.4)R(g,x+6,b-33-((t*8|0)%3),3,2,'rgba(230,230,230,.6)')}
else if(o.k==='pipes'){R(g,x,b-14,34,14,'#141014');for(const [px,py,r] of [[6,-5,5],[17,-5,5],[28,-5,5],[11,-11,4],[22,-11,4]]){disc(g,x+px,b+py,r,'#141014');disc(g,x+px,b+py,r-1,'#5e6082');disc(g,x+px,b+py,r-2,'#21222e');R(g,x+px-1,b+py-r+1,2,1,'#898ba9')}}
else if(o.k==='bench'){R(g,x,b-12,30,2,'#141014');R(g,x+1,b-11,28,1,'#30345f');R(g,x,b-7,30,3,'#141014');R(g,x+1,b-6,28,1,'#3f4478');R(g,x+2,b-10,2,10,'#21222e');R(g,x+26,b-10,2,10,'#21222e');R(g,x+1,b-1,4,1,'#21222e');R(g,x+25,b-1,4,1,'#21222e')}
else if(o.k==='planter'){R(g,x,b-10,26,10,'#141014');R(g,x+1,b-9,24,9,'#5f6284');R(g,x+1,b-9,24,1,'#76799c');R(g,x+1,b-4,24,1,'#484a63');for(let i=0;i<6;i++){const fx=x+2+i*4;R(g,fx+1,b-13,1,4,'#2c5a4f');disc(g,fx+1,b-14,1,['#cc1e7b','#38e8ff','#e8e0f0','#c84a9a'][(i+sd)%4]);R(g,fx,b-11,3,2,'#33675b')}}
else if(o.k==='mailbox'){R(g,x+5,b-6,2,6,'#2e2f3f');R(g,x,b-22,12,16,'#141014');R(g,x+1,b-21,10,14,'#24d8f4');R(g,x+1,b-21,10,2,'#61e3f7');R(g,x+3,b-17,6,1,'#141014');R(g,x+4,b-13,4,3,'#21222e');R(g,x+5,b-12,2,1,'#8a91bc')}
else if(o.k==='trunks'){R(g,x,b-12,24,12,'#141014');R(g,x+1,b-11,22,11,'#222546');R(g,x+1,b-11,22,1,'#363a61');R(g,x+6,b-11,1,11,'#7a5cff');R(g,x+17,b-11,1,11,'#7a5cff');R(g,x+4,b-20,15,8,'#141014');R(g,x+5,b-19,13,7,'#2a4a5a');R(g,x+5,b-19,13,1,'#3a6a7a');R(g,x+10,b-22,4,2,'#2e2f3f');R(g,x+11,b-16,2,2,'#7a5cff')}
else if(o.k==='barricade'){for(const [a1,a2] of [[0,1],[1,0]])for(let i=0;i<32;i++){const yy=Math.round(b-2-(a1?i:31-i)*16/31);R(g,x+i,yy-2,1,4,'#141014');R(g,x+i,yy-1,1,2,'#3b4177')}R(g,x,b-12,32,4,'#141014');R(g,x+1,b-11,30,2,'#0ed4f2');for(let i=0;i<5;i++)R(g,x+3+i*6,b-11,3,2,'#141014');R(g,x+2,b-20,2,20,'#202341');R(g,x+28,b-20,2,20,'#202341')}
else if(o.k==='hay'){for(const [ox,oy,w] of [[0,0,28],[5,9,18]]){R(g,x+ox,b-oy-9,w,9,'#141014');R(g,x+ox+1,b-oy-8,w-2,8,'#24d8f4');for(let i=1;i<w-2;i+=3)R(g,x+ox+i,b-oy-8+(i%2),1,6,'#3e487e');R(g,x+ox+1,b-oy-8,w-2,1,'#5ae1f6');R(g,x+ox+Math.round(w*.3),b-oy-8,1,8,'#2c2f59');R(g,x+ox+Math.round(w*.7),b-oy-8,1,8,'#2c2f59')}}
else if(o.k==='coalcart'){R(g,x,b-20,36,13,'#141014');R(g,x+1,b-19,34,11,'#3a3b50');R(g,x+1,b-19,34,1,'#515370');for(let i=0;i<8;i++)R(g,x+3+i*4,b-21-(i%3),4,3,'#181821');R(g,x+4,b-16,28,1,'#2e2f3f');for(const wx of [8,28]){disc(g,x+wx,b-5,4,'#141014');disc(g,x+wx,b-5,3,'#464861');disc(g,x+wx,b-5,1,'#7a5cff')}}
else if(o.k==='booth'){R(g,x,b-38,16,38,'#141014');R(g,x+1,b-37,14,37,'#38295b');R(g,x+1,b-37,14,2,'#473473');R(g,x+3,b-32,10,16,'#9cc4dc');R(g,x+3,b-32,10,4,'#c8e0ee');R(g,x+7,b-32,1,16,'#38295b');R(g,x+3,b-14,10,1,'#7a5cff');ptxt(g,'TEL',x+3,b-36,'#8ff0ff');R(g,x+12,b-10,2,2,'#7a5cff')}
else if(o.k==='gears'){const cx=x+15,cy=b-15;disc(g,cx,cy,14,'#141014');for(let a=0;a<10;a++){const an=a*Math.PI/5+sd;R(g,Math.round(cx+Math.cos(an)*13)-2,Math.round(cy+Math.sin(an)*13)-2,4,4,'#4a3aa0')}disc(g,cx,cy,12,'#3f4880');disc(g,cx,cy,10,'#4a3aa0');disc(g,cx,cy,4,'#141014');disc(g,cx,cy,2,'#7a5cff');for(let a=0;a<4;a++){const an=a*Math.PI/2+.4;for(let r2=5;r2<10;r2++)R(g,Math.round(cx+Math.cos(an)*r2),Math.round(cy+Math.sin(an)*r2),1,1,'#272b4f')}}
else if(o.k==='fountain'){R(g,x,b-12,22,12,'#141014');R(g,x+1,b-11,20,11,'#5f6284');R(g,x+1,b-11,20,1,'#76799c');R(g,x+8,b-24,6,12,'#141014');R(g,x+9,b-23,4,11,'#6c6f95');R(g,x+6,b-25,10,2,'#484a63');R(g,x+13,b-20,3,1,'#7a5cff');R(g,x+3,b-9,16,2,'#3a7aaa');const d=(t*30+sd)%6|0;R(g,x+15,b-19+d,1,1,'#9ad0f0')}
else if(o.k==='automaton'){R(g,x+2,b-6,18,6,'#141014');R(g,x+3,b-5,16,4,'#484a63');R(g,x+5,b-20,12,14,'#141014');R(g,x+6,b-19,10,12,'#6a6c92');R(g,x+6,b-19,10,2,'#898ba9');disc(g,x+11,b-13,2,'#4906e5');R(g,x+7,b-26,8,6,'#141014');R(g,x+8,b-25,6,4,'#5e6082');R(g,x+9,b-24,1,1,(t*2+sd)%5<.3?'#f54aa5':'#1e1630');R(g,x+12,b-24,1,1,'#1e1630');R(g,x+1,b-16,4,10,'#484a63');R(g,x+17,b-12,4,6,'#484a63');R(g,x+16,b-7,6,1,'#141014');R(g,x+10,b-28,1,2,'#7a5cff')}
else{R(g,x+2,b-48,2,30,'#202341');R(g,x+44,b-48,2,30,'#202341');for(let i=0;i<9;i++){const sx2=x-3+i*6;R(g,sx2,b-52,6,8,i%2?'#abedfd':'#bb1f72');R(g,sx2+1,b-44,4,2,i%2?'#abedfd':'#bb1f72')}R(g,x-3,b-53,54,1,'#141014');
for(let i=0;i<4;i++){const gx=x+4+i*11,kd=(i+sd)%3;if(kd===0){disc(g,gx+4,b-22,4,'#38e8ff');R(g,gx,b-22,9,1,'#0cceec')}else if(kd===1){R(g,gx,b-24,9,5,'#4e06f4');R(g,gx+1,b-24,7,1,'#7c46fa')}else for(let j=0;j<4;j++)R(g,gx+j*2,b-22-(j%2),2,2,j%2?'#3d8271':'#cc1e7b')}
R(g,x,b-19,48,19,'#141014');R(g,x+1,b-18,46,17,'#2c305a');R(g,x,b-19,48,2,'#3b4177');R(g,x+12,b-13,24,7,'#abedfd');R(g,x+13,b-12,22,1,'#bb1f72')}
if(dmg>.35){const n=dmg>.7?7:3;for(let i=0;i<n;i++){const h=hsh(i,sd),cx=x+2+h%(o.x1-o.x0-4),cy=b-6-((h>>6)%(o.h-8));R(g,cx,cy,1,2+(h>>12)%3,'#101120');R(g,cx+1,cy+1,1,1,'#101120')}}}
//@ CLOUDS 8oitze
const CLOUDS=Array.from({length:9},(_,i)=>({x:i*260+hsh(i,4)%120,y:20+hsh(i,5)%70,w:30+hsh(i,6)%40}));
//@ ORDER atljzp
const ORDER=['pistol','revolver','shotgun','tesla','tonic'],CHX=128*T+116,CHY=(GY+14)*T,CU={x:52,y:36,w:280,h:136};
//@ mkCaustic 12sqxcz
function mkCaustic(seed){const N=256,c=document.createElement('canvas');c.width=c.height=N;const x=c.getContext('2d'),id=x.createImageData(N,N),G=7,pts=[];
for(let j=0;j<G;j++)for(let i=0;i<G;i++)pts.push([(i+(hsh(i,j,seed)%1000)/1000)/G,(j+(hsh(i,j,seed+1)%1000)/1000)/G]);
for(let py=0;py<N;py++)for(let px=0;px<N;px++){const u=px/N,v=py/N,ci=Math.floor(u*G),cj=Math.floor(v*G);let f1=9,f2=9;
for(let dj=-1;dj<=1;dj++)for(let di=-1;di<=1;di++){const ii=(ci+di+G)%G,jj=(cj+dj+G)%G,p=pts[jj*G+ii];let dx=p[0]+((ci+di)<0?-1:(ci+di)>=G?1:0)-u,dy=p[1]+((cj+dj)<0?-1:(cj+dj)>=G?1:0)-v;const d=Math.hypot(dx,dy);if(d<f1){f2=f1;f1=d}else if(d<f2)f2=d}
const e=Math.max(0,1-(f2-f1)*G*2.1),b=e*e*(.55+.45*e),k=(py*N+px)*4;id.data[k]=190;id.data[k+1]=250;id.data[k+2]=255;id.data[k+3]=Math.round(b*255)}
x.putImageData(id,0,0);const c2=document.createElement('canvas');c2.width=c2.height=N;const x2=c2.getContext('2d');x2.filter='blur(2.5px)';for(const ox of [-N,0,N])for(const oy of [-N,0,N])x2.drawImage(c,ox,oy);return c2}
//@ CBF stt7m4
const CBF=document.createElement('canvas'),cbx=CBF.getContext('2d');
//@ CAU1 1cwcloz
const CAU1=mkCaustic(41),CAU2=mkCaustic(57),CP1=wq.createPattern(CAU1,'repeat'),CP2=wq.createPattern(CAU2,'repeat');
//@ RAY 1babbhr
const RAY=(()=>{const c=document.createElement('canvas');c.width=64;c.height=256;const x=c.getContext('2d'),id=x.createImageData(64,256);for(let py=0;py<256;py++){const v=py/255,fv=Math.pow(1-v,1.6)*Math.min(1,v*14);for(let px=0;px<64;px++){const h=(px-31.5)/31.5,fh=Math.exp(-h*h*4.5),k=(py*64+px)*4;id.data[k]=205;id.data[k+1]=245;id.data[k+2]=255;id.data[k+3]=Math.round(255*fh*fv)}}x.putImageData(id,0,0);return c})();
//@ MOTE 1g09qj5
const MOTE=(()=>{const c=document.createElement('canvas');c.width=c.height=32;const x=c.getContext('2d'),gr=x.createRadialGradient(16,16,0,16,16,16);gr.addColorStop(0,'rgba(220,255,255,1)');gr.addColorStop(.25,'rgba(140,230,255,.55)');gr.addColorStop(1,'rgba(80,200,255,0)');x.fillStyle=gr;x.fillRect(0,0,32,32);return c})();
//@ WTX 6kpi35
const WTX=(()=>{const mk=(fn)=>{const c=document.createElement('canvas');c.width=512;c.height=48;fn(c.getContext('2d'));return c},mix=(a,b,k)=>'#'+a.map((v,i)=>Math.round(v+(b[i]-v)*k).toString(16).padStart(2,'0')).join('');
// rows from the far edge to the near edge: darker and flatter far off, wider and lighter ripples close by
const dash=(c,n,sd,cols)=>{for(let i=0;i<n;i++){const u=Math.sqrt((hsh(i,1,sd)%1000)/1000),y=Math.min(46,u*47|0),w=2+Math.round(u*(5+hsh(i,2,sd)%12)),x=hsh(i,3,sd)%512;c.fillStyle=cols[hsh(i,4,sd)%cols.length];for(const o of [0,-512]){c.fillRect(x+o,y,w,1);if(u>.55&&w>6)c.fillRect(x+o+3,y+1,w-5,1)}}};
return[mk(c=>{for(let y=0;y<48;y+=2){R(c,0,y,512,2,mix([19,54,92],[38,118,156],Math.pow(y/47,1.25)))}dash(c,300,151,['#1c4f7c','#23648e','#184570'])}),mk(c=>dash(c,120,152,['#3f93b8','#54acc8','#357fa8'])),mk(c=>dash(c,46,153,['#9fe0ee','#7fcfe4']))]})();
//@ wOpen 3gjiip
const wOpen=w=>!w.canal&&w.y0-w.bh-camY<VHz+4&&w.y0-camY>-6&&w.x1>camX-4&&w.x0<camX+VWz+4;
//@ drawWaterTop 1klb9us
function drawWaterTop(w){const cx=Math.floor(camX),a=Math.max(w.x0,cx),b=Math.min(w.x1,cx+VWz+2),n=b-a,h=w.bh,Y=w.y0-h-Math.round(camY);if(n<=0)return;const sy=48-h;
// behind it: the harbour mole by the city, open water further out
if(w.lake){const G=GY*T-Math.round(camY),H=Y-G,mole=Math.min(b,470*T);R(g,a-cx,G,n,H+1,'#142c50');for(let i=0;i<14;i++){const x=((hsh(i,7,154)%900+t*2)%900+900)%900-60;R(g,x|0,G+3+hsh(i,8,154)%Math.max(1,H-5),10+hsh(i,9,154)%22,1,'#1f4470')}
if(mole>a){R(g,a-cx,G+4,mole-a,H-4,'#23263c');R(g,a-cx,G+4,mole-a,2,'#4c5278');for(let x=Math.floor(a/22)*22;x<mole;x+=22)if(x>=a)R(g,x-cx,G+6,1,H-6,'#191b2c');for(let x=Math.ceil(a/88)*88;x<mole;x+=88){R(g,x-cx,G-5,2,9,'#2f3454');R(g,x-cx-1,G-7,4,2,'#8ff0ff')}}
}
for(const [i,v,s] of [[0,0,0],[1,5,.5],[2,-8,.8]]){let x=a;const off=Math.round(v*t+(s?Math.sin(t*.5+i)*3:0));while(x<b){const o=(((x+off)%512)+512)%512,q=Math.min(512-o,b-x);g.globalAlpha=i===2?.55+.25*Math.sin(t*.9):1;g.drawImage(WTX[i],o,sy,q,h,x-cx,Y,q,h);x+=q}}g.globalAlpha=1;
R(g,a-cx,Y,n,1,'#0e2744');R(g,a-cx,Y+1,n,1,'#4f8fb4');
// posts and piers that stand in it, with a little foam round their feet
for(const p of w.pil||[]){if(p.x+p.w<a||p.x>b)continue;const y=w.y0-Math.round(h*.45)-Math.round(camY),x=p.x-cx;R(g,x,Y-2,p.w,y-Y+2,p.c);R(g,x,Y-2,Math.max(1,p.w>>3),y-Y+2,p.h);R(g,x-2,y,p.w+4,1,'#9fe0ee');R(g,x-1,y+1,p.w+2,1,'#54acc8')}
if(w.pier){const [p0,p1]=w.pier,G=GY*T-Math.round(camY);if(p1>a&&p0<b){for(let x=p0+22;x<p1;x+=48){const y=w.y0-Math.round(h*.3)-Math.round(camY);R(g,x-cx,G+6,6,y-G-6,'#23263c');R(g,x-cx,G+6,1,y-G-6,'#565c86');R(g,x-cx-2,y,10,1,'#9fe0ee');R(g,x-cx-1,y+1,8,1,'#54acc8')}
R(g,p0-cx,G,p1-p0,8,'#0e0f1a');R(g,p0-cx,G,p1-p0,6,'#4a4058');R(g,p0-cx,G,p1-p0,1,'#7a6c90');for(let x=p0;x<p1;x+=7)R(g,x-cx,G+1,1,5,'#2c2438');R(g,p1-cx-2,G,2,8,'#2c2438')}}
if(w.lad!==undefined&&w.lad>=a&&w.lad<b){const x=w.lad-cx,y0=w.ly0-Math.round(camY),y1=w.y0-Math.round(camY);R(g,x+3,y0,2,y1-y0,'#4a5290');R(g,x+11,y0,2,y1-y0,'#4a5290');for(let y=y0+2;y<y1;y+=4)R(g,x+3,y,10,1,'#6a74b8')}}
//@ drawWaterSurf vfj2vx
function drawWaterSurf(VW,VH){for(const w of WATERS){if(!wOpen(w))continue;drawWaterTop(w.lake?{...w,x1:930*T}:w);
// the near edge, where the surface folds down into the cut
const cx=Math.floor(camX),a=Math.max(w.x0,cx),b=Math.min(w.x1,cx+VW+2);for(let px=a;px<b;px+=2){const sy=Math.round(w.y0+wvOff(px)),X=px-cx,Y=sy-Math.round(camY);if(sy>w.y0)R(g,X,Y-(sy-w.y0),2,sy-w.y0,'#26769c');R(g,X,Y,2,w.y0+WTOP-sy,'#1f4c74');R(g,X,Y,2,1,'#bdf0fa');R(g,X,Y+1,2,1,'#5a9ac8')}}}
//@ WEEDC 9mr9wa
const WEEDC=[['#0f4a3c','#1f7a58','#46b27a'],['#1b4a2c','#3a7a3c','#7ab84e'],['#3a2a4e','#6a3f7c','#a765a8']];
//@ drawWeeds ry8h2t
function drawWeeds(w,k,X0,X1,YB){const cx=Math.floor(camX),cy=Math.round(camY),px=(x,y,wd,h,c)=>{wq.fillStyle=c;wq.fillRect(Math.round((x-cx)*k),Math.round((y-cy)*k),Math.ceil(wd*k),Math.ceil(h*k))};
for(const s of w.weeds){if(s.x<camX-24||s.x>camX+VWz+24)continue;const by=w.lake?LBED(Math.floor(s.x/T))*T:w.y1,C=WEEDC[s.c],H=Math.min(s.h,by-w.y0-10);if(H<6)continue;const sw=i=>Math.round((Math.sin(t*.8+s.ph+i*.09)*2.2)*Math.min(1,i/16));
if(s.k===0){for(let i=0;i<H;i++){const x=s.x+sw(i);px(x,by-i-1,2,1,C[1]);if(i%5===2&&i>3){const d=(i/5|0)%2?1:-1;px(d>0?x+2:x-3,by-i-1,3,1,C[2]);px(d>0?x+3:x-3,by-i-2,2,1,C[1]);px(d>0?x+2:x-1,by-i,1,1,C[0])}}px(s.x+sw(H),by-H-2,1,2,C[2])}
else if(s.k===1){for(let j=0;j<5;j++){const h=Math.round(H*(.35+(hsh(s.x,j,155)%50)/100)),x0=s.x+j*3-6;for(let i=0;i<h;i++)px(x0+sw(i+j*3)+(i>h*.7?(j<2?-1:j>2?1:0):0),by-i-1,1,1,i<h*.3?C[0]:i>h*.8?C[2]:C[1])}}
else{const r=4+(s.x%4);for(let y=0;y<r+2;y++)for(let x=-r-1;x<=r+1;x++){const q=hsh(x+s.x,y,156)%5;if(x*x/((r+1)*(r+1))+y*y/((r+2)*(r+2))<1&&q)px(s.x+x+(y>r-2?sw(12):0),by-y-1,1,1,q===1?C[2]:q===2?C[0]:C[1])}}}}
//@ fq mm1ms2
let fq=null;
//@ LSPR wkr1q2
const LSPR=new Map();
//@ lifeSprite ron0mb
function lifeSprite(key,w,h,thr,al,fn){let c=LSPR.get(key);if(c)return c;c=document.createElement('canvas');c.width=w;c.height=h;const x=c.getContext('2d');fq=x;fn();fq=wq;
const id=x.getImageData(0,0,w,h),d=id.data;for(let i=0;i<d.length;i+=4){if(d[i+3]<thr)d[i+3]=0;else{d[i+3]=al;}}x.putImageData(id,0,0);c.ox=w>>1;c.oy=h>>1;LSPR.set(key,c);return c}
//@ blitLife xsr6e7
function blitLife(c,wx,wy,dir,k,SX,SY){wq.save();wq.imageSmoothingEnabled=false;wq.translate(SX(Math.round(wx)),SY(Math.round(wy)));wq.scale(dir*k,k);wq.drawImage(c,-c.ox,-c.oy);wq.restore()}
//@ drawWaterFX b2fecw
function drawWaterFX(){const W=WFX.width,H=WFX.height;wq.setTransform(1,0,0,1,0,0);wq.clearRect(0,0,W,H);if(inside)return;
const vw=Math.abs(zoom-1)>.001?VWz:VW,k=W/vw,SX=x=>(x-camX)*k,SY=y=>(y-camY)*k;
for(const w of WATERS){if(w.canal&&covA>.5)continue;const X0=Math.max(0,SX(w.x0)),X1=Math.min(W,SX(w.x1)),Y0=SY(w.y0),YB=SY(w.y1),Y1=Math.min(H,YB);if(X1<=X0||Y1<=0||Y0>=H)continue;
const depth=w.y1-w.y0,surf=x=>SY(w.y0+wvOff(x/k+camX)),open=!w.canal;wq.save();wq.beginPath();if(w.lake){wq.moveTo(SX(w.x0),surf(SX(w.x0)));for(let x=Math.max(SX(w.x0),-8);x<Math.min(SX(w.x1),W+8);x+=2)wq.lineTo(x,surf(x));wq.lineTo(SX(w.x1),surf(SX(w.x1)));for(let tx=Math.min(LK1,Math.ceil((camX+W/k)/T));tx>=Math.max(LK0,Math.floor(camX/T)-1);tx--){const by=SY(Math.max(LKS,LBED(tx))*T);wq.lineTo(SX((tx+1)*T),by);wq.lineTo(SX(tx*T),by)}wq.closePath()}else if(open){wq.moveTo(X0,surf(X0));for(let x=X0;x<X1;x+=2)wq.lineTo(x,surf(x));wq.lineTo(X1,surf(X1));wq.lineTo(X1,Y1);wq.lineTo(X0,Y1);wq.closePath()}else wq.rect(X0,Math.max(0,Y0-4*k),X1-X0,Y1-Math.max(0,Y0-4*k));wq.clip();wq.globalCompositeOperation='source-over';wq.globalAlpha=1;if(!w.canal)drawWeeds(w,k);if(w.lake)drawLakeLife(k,SX,SY);
const gr=wq.createLinearGradient(0,Y0,0,YB);gr.addColorStop(0,'rgba(60,190,215,.38)');gr.addColorStop(Math.min(.5,30/depth),'rgba(24,120,165,.5)');gr.addColorStop(.6,'rgba(10,62,112,.64)');gr.addColorStop(1,'rgba(5,22,54,.8)');wq.fillStyle=gr;wq.fillRect(X0,Y0,X1-X0,Y1-Y0);
// clear halo so the swimmer stays readable
if(pl.swim&&pl.x>w.x0-20&&pl.x<w.x1+20&&pl.y>w.y0-10&&pl.y<w.y1+30){const px=SX(pl.x),py=SY(pl.y-11),hr=wq.createRadialGradient(px,py,0,px,py,34*k);hr.addColorStop(0,'rgba(0,0,0,.72)');hr.addColorStop(.5,'rgba(0,0,0,.4)');hr.addColorStop(1,'rgba(0,0,0,0)');wq.globalCompositeOperation='destination-out';wq.fillStyle=hr;wq.fillRect(px-34*k,py-34*k,68*k,68*k)}
wq.globalCompositeOperation='lighter';
// surface glow
const sg=wq.createLinearGradient(0,Y0,0,Y0+48*k);sg.addColorStop(0,'rgba(140,235,255,.34)');sg.addColorStop(1,'rgba(140,235,255,0)');wq.fillStyle=sg;wq.fillRect(X0,Y0,X1-X0,48*k);
// god rays: soft cones of light slanting down from the surface, drifting and breathing
if(depth>40){const n=Math.ceil((w.x1-w.x0)/30);for(let i=0;i<n;i++){const h1=hsh(i,w.x0,11),base=w.x0+(i+.5)*(w.x1-w.x0)/n+((h1&63)-32)*.5,drift=Math.sin(t*.21+i*1.7)*14+Math.sin(t*.53+i*.9)*6,
inten=Math.max(0,.55+.45*Math.sin(t*.7+i*2.3)*Math.sin(t*.31+i*1.1)+.2*Math.sin(t*1.9+i*4.1));if(inten<.04)continue;
const len=Math.min(depth*1.15,120+((h1>>6)&127)),wid=9+((h1>>13)&15),ang=.3+Math.sin(t*.17+i)*.05,x=SX(base+drift);if(x<X0-80*k||x>X1+40*k)continue;
wq.save();wq.translate(x,Y0);wq.rotate(-ang);wq.globalAlpha=.2*inten;wq.drawImage(RAY,-wid*1.6*k,0,wid*3.2*k,len*k);wq.globalAlpha=.14*inten;wq.drawImage(RAY,-wid*.5*k,0,wid*k,len*.8*k);wq.restore()}}
// caustics, strongest near the surface and again on the bed
for(const [P2,ox,oy,sc,al] of [[CP1,t*9,t*4,.5,1],[CP2,-t*7,t*5,.62,.8]]){P2.setTransform(new DOMMatrix().translateSelf(SX(ox),SY(oy)).scaleSelf(k*sc,k*sc));wq.fillStyle=P2;
{const ch=Math.ceil(64*k);if(CBF.width!==W||CBF.height!==ch){CBF.width=W;CBF.height=ch}cbx.globalCompositeOperation='source-over';cbx.clearRect(0,0,W,ch);P2.setTransform(new DOMMatrix().translateSelf(SX(ox),SY(oy)-Y0).scaleSelf(k*sc,k*sc));cbx.fillStyle=P2;cbx.fillRect(X0,0,X1-X0,ch);cbx.globalCompositeOperation='destination-in';const mg=cbx.createLinearGradient(0,0,0,ch);mg.addColorStop(0,'rgba(0,0,0,1)');mg.addColorStop(.35,'rgba(0,0,0,.55)');mg.addColorStop(1,'rgba(0,0,0,0)');cbx.fillStyle=mg;cbx.fillRect(0,0,W,ch);wq.globalAlpha=al*.3;wq.drawImage(CBF,0,Y0);P2.setTransform(new DOMMatrix().translateSelf(SX(ox),SY(oy)).scaleSelf(k*sc,k*sc));wq.fillStyle=P2}
if(depth>40){wq.globalAlpha=al*.14;if(w.lake){wq.save();wq.beginPath();const a0=Math.max(LK0,Math.floor(camX/T)-1),a1=Math.min(LK1,Math.ceil((camX+W/k)/T));wq.moveTo(SX(a0*T),SY(Math.max(LKS,LBED(a0))*T)-24*k);for(let tx=a0;tx<=a1;tx++)wq.lineTo(SX(tx*T+8),SY(Math.max(LKS,LBED(tx))*T)-24*k);wq.lineTo(SX((a1+1)*T),SY(Math.max(LKS,LBED(a1))*T)-24*k);for(let tx=a1;tx>=a0;tx--){const by=SY(Math.max(LKS,LBED(tx))*T);wq.lineTo(SX((tx+1)*T),by);wq.lineTo(SX(tx*T),by)}wq.closePath();wq.clip();wq.fillRect(X0,0,X1-X0,H);wq.restore()}else wq.fillRect(X0,YB-22*k,X1-X0,22*k)}}wq.globalAlpha=1;if(w.lake)drawJellies(k,SX,SY);
// glowing motes drifting in the water
for(const q of w.motes){const x=SX(q.x+Math.sin(t*.3+q.ph)*10+((t*3)%20)),y=SY(q.y+Math.sin(t*.5+q.ph*1.3)*6);if(x<X0||x>X1||y<Y0||y>Y1)continue;const f=.35+.35*Math.sin(t*1.3+q.ph*3);wq.globalAlpha=f*(1-Math.min(.6,(q.y-w.y0)/depth*.6));const r=q.r*2.6*k;wq.drawImage(MOTE,x-r,y-r,r*2,r*2)}wq.globalAlpha=1;

// bubbles
wq.lineWidth=Math.max(1,.7*k);for(const b of BUBS){if(b.x<w.x0||b.x>w.x1||b.y<w.y0||b.y>w.y1)continue;const x=SX(b.x),y=SY(b.y),r=b.r*k;wq.strokeStyle='rgba(210,250,255,.75)';wq.beginPath();wq.arc(x,y,r,0,6.283);wq.stroke();wq.fillStyle='rgba(255,255,255,.8)';wq.fillRect(x-r*.45,y-r*.55,Math.max(1,r*.35),Math.max(1,r*.35))}
// the surface: a glowing rippling line, sparkles and splash rings
wq.globalCompositeOperation='lighter';const ns=Math.ceil((w.x1-w.x0)/12);for(let i=0;i<ns;i++){const s=Math.pow(Math.max(0,Math.sin(t*2.6+i*7.13)),10);if(s<.05)continue;const x=SX(w.x0+(hsh(i,w.x0,39)%(w.x1-w.x0))),y=surf(x);wq.globalAlpha=s;wq.drawImage(MOTE,x-5*k,y-5*k,10*k,10*k)}wq.globalAlpha=1;
for(const r of RIP){if(r.x<w.x0||r.x>w.x1||Math.abs(r.y-w.y0)>4)continue;const e=1-r.l/r.m,rr=(6+40*r.s*e)*k;wq.strokeStyle='rgba(210,250,255,'+(.7*(1-e))+')';wq.lineWidth=1.2*k;wq.beginPath();wq.ellipse(SX(r.x),surf(SX(r.x)),rr,rr*.22,0,0,6.283);wq.stroke()}
wq.restore();
// the glowing surface line rides exactly on the pixel wave
if(open){wq.save();wq.beginPath();wq.rect(X0,0,X1-X0,H);wq.clip();wq.globalCompositeOperation='lighter';wq.shadowColor='rgba(120,230,255,.9)';wq.shadowBlur=7*k;wq.strokeStyle='rgba(150,225,255,.55)';wq.lineWidth=1*k;wq.beginPath();for(let x=X0;x<=X1+2;x+=2){const y=surf(x)+.5*k;x===X0?wq.moveTo(x,y):wq.lineTo(x,y)}wq.stroke();wq.restore()}}}
//@ shipArt 1c4pgqj
function shipArt(W,H,o){const c=document.createElement('canvas');c.width=W;c.height=H;const x=c.getContext('2d'),wl=H-16,dk=wl-o.fb,L=[],S=[];
for(let y=dk;y<H;y++){const u=(y-dk)/(H-dk),xl=Math.round(4+u*u*22),xr=Math.round(W-3-Math.pow(u,1.4)*o.rake);R(x,xl,y,xr-xl,1,y<wl-1?o.hull:y<wl+1?'#8a91bc':'#322552')}
R(x,6,dk-2,W-12,2,'#7a5cff');for(let px=10;px<W-10;px+=6)R(x,px,dk-6,1,4,'#393f6c');R(x,8,dk-6,W-16,1,'#7a5cff');
for(let px=12;px<W-o.rake;px+=7)R(x,px,dk+3,1,1,'#44465e');
for(let px=24;px<W-o.rake-10;px+=16){disc(x,px,dk+10,2,'#141014');const lit=((px*7)%5)<3;if(lit){R(x,px-1,dk+9,2,2,'#9c74fb');L.push({x:px,y:dk+10,r:6})}}
const hx0=Math.round(W*o.h0),hx1=Math.round(W*o.h1);R(x,hx0,dk-o.hh,hx1-hx0,o.hh,'#2e3154');R(x,hx0-3,dk-o.hh-3,hx1-hx0+6,3,'#1b132b');for(let px=hx0+4;px<hx1-6;px+=9){R(x,px,dk-o.hh+5,5,6,'#101121');if((px*3)%4<3){R(x,px+1,dk-o.hh+6,3,4,'#9c74fb');L.push({x:px+2,y:dk-o.hh+8,r:7})}}
if(o.wh){const w0=Math.round(W*o.wh),wy=dk-o.hh-3;R(x,w0,wy-14,30,14,'#363a61');R(x,w0-2,wy-17,34,3,'#1b132b');R(x,w0+3,wy-11,24,6,'#93e7fc');L.push({x:w0+15,y:wy-8,r:10});for(let i=0;i<4;i++)R(x,w0+8+i*6,wy-11,1,6,'#242646')}
for(const sx0 of o.stacks){const sx=Math.round(W*sx0),top=dk-o.hh-o.sh;R(x,sx,top,10,o.sh,'#3d2d64');R(x,sx,top,2,o.sh,'#b3216f');R(x,sx,top,10,3,'#110c1b');R(x,sx-1,top+5,12,2,'#7a5cff');R(x,sx-1,top+o.sh*.5|0,12,2,'#7a5cff');S.push({x:sx+5,y:top})}
if(o.paddle){const px=Math.round(W*o.paddle),r=o.pr;for(let a=Math.PI;a<=2*Math.PI;a+=.02)for(let k=0;k<r;k++)R(x,Math.round(px+Math.cos(a)*k),Math.round(dk+6+Math.sin(a)*k),1,1,k>r-3?'#7a5cff':'#1f213a');for(let a=Math.PI;a<=2*Math.PI;a+=Math.PI/8)for(let k=4;k<r-3;k++)R(x,Math.round(px+Math.cos(a)*k),Math.round(dk+6+Math.sin(a)*k),1,1,'#393f6c');disc(x,px,dk+6,3,'#7a5cff')}
for(const m0 of o.masts||[]){const mx2=Math.round(W*m0),top=dk-o.mh;R(x,mx2,top,2,o.mh,'#232050');R(x,mx2-14,top+12,30,2,'#232050');for(let i=0;i<8;i++)R(x,mx2+2+i,top+i%2,1,1,'#cc1e7b');
const ln=(x0,y0,x1,y1)=>{const n=Math.max(Math.abs(x1-x0),Math.abs(y1-y0));for(let i=0;i<=n;i++)R(x,Math.round(x0+(x1-x0)*i/n),Math.round(y0+(y1-y0)*i/n),1,1,'#1b132b')};ln(mx2,top,10,dk-2);ln(mx2+1,top,W-o.rake*.3,dk-2)}
if(o.sprit){for(let i=0;i<34;i++)R(x,W-8+i*.0,dk-2-i*.4,1,1,'#232050');R(x,W-10,dk-6,10,3,'#232050')}
R(x,W-o.rake-24,dk+4,16,4,'#7a5cff');R(x,W-o.rake-23,dk+5,14,2,'#393f6c');return{c,L,S,wl}}
//@ SHIPS 1715sjp
const SHIPS=[{x:430*T,ph:0,a:shipArt(300,150,{fb:30,rake:46,hull:'#21222e',h0:.22,h1:.74,hh:22,wh:.55,stacks:[.38,.5],sh:54,paddle:.45,pr:34,masts:[.16,.84],mh:96})},
{x:449*T+4,ph:2,a:shipArt(120,90,{fb:20,rake:22,hull:'#222330',h0:.25,h1:.62,hh:16,wh:.36,stacks:[.5],sh:30,masts:[],mh:0})},
{x:458*T+8,ph:4,a:shipArt(300,170,{fb:28,rake:40,hull:'#24303a',h0:.3,h1:.66,hh:18,wh:.62,stacks:[.42],sh:42,masts:[.2,.5,.8],mh:120,sprit:1})}];
//@ shipY tkw73t
function shipY(s){return LKS*T-26-s.a.wl+Math.round(Math.sin(t*.8+s.ph)*1.2)}
//@ drawShips 1yq9l8q
function drawShips(){for(const s of SHIPS){const x=Math.round(s.x-camX);if(x>VWz+20||x+s.a.c.width<-20)continue;g.drawImage(s.a.c,x,Math.round(shipY(s)-camY))}}
//@ GHT 18iglec
const GHT=(()=>{const n=((MW*T-NX0)>>1)+4,A=new Float32Array(n),cv=(P,u)=>{for(let i=0;i+1<P.length;i++){const [a,p]=P[i],[b,q]=P[i+1];if(u<=b){const k=clamp((u-a)/(b-a),0,1),e=(1-Math.cos(k*Math.PI))/2;return p+(q-p)*(e*.8+k*.2)}}return P[P.length-1][1]};
const PM=[[0,0],[40,0],[100,46],[150,22],[215,96],[262,64],[330,150],[380,112],[440,118],[500,196],[548,150],[610,214],[660,168],[710,168],[775,262],[825,214],[890,290],[945,236],[1010,318],[1065,262],[1130,330],[1190,288],[1250,304],[1285,300],[1420,300]],
PF=[[0,150],[26,150],[84,14],[96,14],[165,236],[205,180],[232,126],[242,126],[318,326],[350,300],[427,8],[453,8],[540,262],[566,230],[598,168],[606,168],[672,326],[748,84],[760,84],[788,140],[815,190],[862,300],[912,236],[978,22],[992,22],[1062,262],[1112,196],[1186,6],[1206,6],[1290,318],[1352,262],[1428,120],[1436,120],[1520,336],[1592,250],[1694,14],[1710,14],[1790,226],[1846,300],[1890,212],[1968,4],[1992,4],[2076,290],[2150,206],[2232,96],[2240,96],[2322,330],[2390,262],[2483,10],[2501,10],[2590,280],[2660,196],[2798,60],[2806,60],[2880,344],[2952,270],[3052,18],[3068,18],[3160,300],[3240,222],[3319,6],[3341,6],[3430,322],[3540,240],[3636,100],[3644,100],[3730,280],[3860,220],[4000,340]];
for(let i=0;i<n;i++){const x=NX0+i*2;if(x<(MT1+2)*T)A[i]=cv(PM,(MT1*T-x)/T);else{let h=cv(PF,(FO1*T-x)/T),k=1;for(const c of CRK){const d=Math.abs(x-c.x);if(d<c.h+60){k=Math.min(k,clamp((d-c.h)/60,0,1));if(d<c.h)h-=5*Math.min(1,(c.h-d)/16)}}A[i]=Math.max(0,h+k*(3*Math.sin(x/41)+1.6*Math.sin(x/17+1)))}}
return A})();
//@ GH 9x2ipt
const GH=x=>{const u=clamp((x-NX0)/2,0,GHT.length-2),i=u|0;return GHT[i]+(GHT[i+1]-GHT[i])*(u-i)};
//@ GHs umfhs6
const GHs=x=>{let s=0;for(let i=-4;i<=4;i++)s+=GH(x+i*90);return s/9};
//@ crkAt nf73ev
const crkAt=(x,d=20)=>curSec===24?CRK.find(c=>x>c.x-ckHW(c,d,1)&&x<c.x+ckHW(c,d,2)):null;
//@ skyDark 2r5mru
function skyDark(VW,VH){if(camY>-SKYUP)return;for(let y=0;y<VH;y+=6){const a=clamp((-(y+camY)-SKYUP)/9000,0,1);if(a<=0)break;g.globalAlpha=Math.min(.93,a*1.15);R(g,0,y,VW,6,'#04040f')}g.globalAlpha=1;const n=clamp((-camY-4200)/4000,0,1);if(n>0)for(let i=0;i<120;i++){const x=((hsh(i,5,77)%1700-camX*.01)%VW+VW)%VW|0,y=hsh(i,6,77)%(VH*.7|0);g.globalAlpha=n*(Math.sin(t*1.9+i*2.1)>-.3?.95:.4);R(g,x,y,1,1,i%4?'#ffffff':'#ffe8c0')}g.globalAlpha=1}
//@ CLW 1ox3sjr
const CLW=430,CLH=250,CLB=[[470,.0],[700,.16],[1060,0],[1750,.5],[2400,.2],[3300,.42],[4700,.14],[7000,.3],[1e9,0]],clD=a=>{for(const b of CLB)if(a<b[0])return b[1];return 0};
//@ CSP2 oswvzm
const CSP2=[];
//@ cloudShape 1744n3i
function cloudShape(i){const r=mkR(9100+i*77),ci=i>7,fl=i>4,w=ci?250+r()*110:fl?210+r()*90:130+r()*150,h=ci?22:fl?38+r()*16:60+r()*36,D=[];const n=ci?26:fl?13:15;for(let k=0;k<n;k++){const u=(k+.5)/n,e=Math.sin(Math.PI*u)**.6,rr=ci?3+r()*5:(fl?9+r()*9:11+r()*17)*(.5+.6*e);D.push([w*u,h-rr*(ci?1:.72)-r()*(h-rr*1.5)*e*(ci?.9:.75),rr])}return{w:Math.ceil(w)+16,h:Math.ceil(h)+16,D,b:h,ci}}
//@ inPuff gymf3g
const inPuff=(S,x,y)=>y<=S.b+8&&S.D.some(d=>(x-8-d[0])**2/(S.ci?9:1)+(y-8-d[1])**2<d[2]*d[2]);
//@ cloudCol 1lghwe6
function cloudCol(){const n=1-DAYK,d=DUSK*.8,f=(day,ngt,dsk)=>lerpC(lerpC(lerpC(day,ngt,n),dsk,d),'#6a7086',STM.k*.7);return[f('#ffffff','#a8acdc','#ffe2c8'),f('#eef1ff','#8088c0','#ffc0a8'),f('#cdd6f6','#5f669e','#e89ab0'),f('#a6b2e0','#474c82','#b078b0'),f('#8a96cc','#363a6a','#8a62a4')]}
//@ cloudImg y1x8jr
function cloudImg(i){const key=Math.round(TOD*5)+'|'+Math.round(STM.k*6);let q=CSP2[i]=CSP2[i]||{S:cloudShape(i)};if(q.key===key)return q;if(q.key&&CSP2.bu===t)return q;CSP2.bu=t;q.key=key;const S=q.S,c=q.c||document.createElement('canvas');if(!q.c){c.width=S.w;c.height=S.h;q.c=c;const N=q.N=new Int8Array(S.w*S.h).fill(-1);
for(let y=0;y<S.h;y++)for(let x=0;x<S.w;x++){let best=-1,z=-1;for(const d of S.D){const dx=(x-8-d[0])/(S.ci?3:1),dy=y-8-d[1],rr=d[2]*d[2]-dx*dx-dy*dy;if(rr>0&&y<=S.b+8){const zz=Math.sqrt(rr);if(zz>z){z=zz;best=.5+dy/d[2]*.42-dx/d[2]*.12}}}if(z<0)continue;const v=best*2.7+(y-8)/S.b*2.1-.35+((x+y)&1?.2:-.2);N[y*S.w+x]=clamp(Math.floor(v),0,4)}}
const k=c.getContext('2d'),im=k.createImageData(S.w,S.h),C=cloudCol().map(h=>{const n=parseInt(h.slice(1),16);return[n>>16,n>>8&255,n&255]});for(let j=0;j<q.N.length;j++){const v=q.N[j];if(v<0)continue;const p=C[v];im.data[j*4]=p[0];im.data[j*4+1]=p[1];im.data[j*4+2]=p[2];im.data[j*4+3]=S.ci?150:255}k.putImageData(im,0,0);return q}
//@ skyHigh 1l8qu6j
const skyHigh=()=>!inside&&(curSec<3||curSec===13||curSec===22);
//@ eachCloud 1v7drgl
function eachCloud(x0,y0,x1,y1,f){const dr=t*5;for(let cy=Math.floor((GY*T-y1)/CLH)-1;cy<=Math.floor((GY*T-y0)/CLH)+1;cy++){if(cy<2)continue;const a=cy*CLH,p=clD(a);if(!p)continue;for(let cx=Math.floor((x0-dr-380)/CLW);cx<=Math.floor((x1-dr)/CLW);cx++){const h=hsh(cx,cy,401);if(h%1000>=p*1000)continue;const v=h>>>10,i=a>4700?8+v%3:a>2350?5+v%3:v%5,x=cx*CLW+dr+(v>>4)%150,y=GY*T-a-(v>>9)%130;f(i,x,y,(v>>3)%4!==0)}}}
//@ skyClouds 5laxyj
function skyClouds(front,VW,VH){if(!skyHigh()||camY>GY*T-560)return;eachCloud(camX,camY,camX+VW,camY+VH,(i,x,y,thru)=>{if(front&&!thru)return;const q=cloudImg(i),X=Math.round(x-camX),Y=Math.round(y-camY);if(X>VW||X+q.S.w<0||Y>VH||Y+q.S.h<0)return;g.globalAlpha=front?.5:q.S.ci?.75:.93;g.drawImage(q.c,X,Y)});g.globalAlpha=1}
//@ farClouds 1yfofzl
function farClouds(VW,VH){if(!skyHigh())return;const A=GY*T-(camY+VH*.5);if(A<DKB+60)return;for(const [f,sc,al] of [[.22,.42,.5],[.45,.66,.68]]){const gx=330,gy=150,ox=camX*f+t*3*f,oy=A*f,fade=al*clamp((A-DKB-60)/200,0,1);for(let cy=Math.floor((oy-VH*.62)/gy);cy<=Math.floor((oy+VH*.6)/gy);cy++){const a=cy*gy/f;if(a<1130)continue;const p=Math.min(.62,clD(clamp(a,1130,6900))*1.15)*(a>7600?0:1);for(let cx=Math.floor((ox-200)/gx);cx<=Math.floor((ox+VW)/gx);cx++){const h=hsh(cx,cy,411+f*100|0);if(h%1000>=p*1000)continue;const v=h>>>10,q=cloudImg(a>4700?8+v%3:a>2350?5+v%3:v%5),x=cx*gx+(v>>4)%140-ox,y=VH*.5-(cy*gy+(v>>8)%90-oy);if(y>VH+4||y+q.S.h*sc<0)continue;g.globalAlpha=fade;g.drawImage(q.c,Math.round(x),Math.round(y),Math.round(q.S.w*sc),Math.round(q.S.h*sc))}}}g.globalAlpha=1}
//@ DKB 55v6n7
const DKB=800,DKT=930,SEA=[];
//@ geoX 14whexk
const geoX=x=>curSec===13?x+480*T-SEC[13].x1*T:curSec===0?x+(AE0-SEC[13].x1)*T:curSec===22?x-SEC[22].x1*T+(AE0-SEC[13].x1)*T:x;
//@ GCITY 1mdp9dq
const GCITY=-3000,SCITY=.018,seaD=d=>d<=0?d:340*Math.log(1+d/340),seaZ=s=>s>.4?s:.4*(s/.4)**.45;
//@ seaShape 1yrdd28
function seaShape(q){const s=seaZ(q.s),r=mkR(7000+q.i*131),W=q.W=q.s>.4?1536:1024,slab=q.s>.4,H=q.H=Math.ceil((slab?DKT-DKB+40:235)*s)+4,cr=Math.max(2,20*s),N=q.N=new Int8Array(W*H).fill(-1);
const puff=(cx,cy,rr,dk)=>{for(let y=Math.max(0,Math.floor(cy-rr));y<=Math.min(H-1,cy+rr);y++){const dy=(y-cy)/rr,w=Math.sqrt(Math.max(0,1-dy*dy))*rr;for(let x=Math.ceil(cx-w);x<=cx+w;x++){const dx=(x-cx)/rr,v=1.15+dy*1.75-dx*.35+dk+((x+y)&1?.22:-.22);N[y*W+((x%W)+W)%W]=clamp(Math.floor(v),0,4)}}};
// long swells: high where the clouds pile up, low and darker in between
const ph=r()*6.28,ph2=r()*6.28,F=Math.max(3,Math.round(W/(300*s))),F2=Math.round(F*2.3),swell=x=>{const a=x/W*Math.PI*2;return .5+.32*Math.sin(a*F+ph)+.18*Math.sin(a*F2+ph2)};
const step=Math.max(1.6,17*s),top=(slab?34:30)*s,end=slab?H-Math.max(4,46*s):H+20*s;let row=0;
for(let y=top+cr*.9;y<end;y+=step,row++){const n=Math.ceil(W/Math.max(2.4,27*s));for(let i=0;i<n;i++){const x=(i+r())*W/n,b=swell(x+row*9*s),rr=Math.max(1.5,(9+r()*r()*20+b*15)*s);puff(x,y+(row?r()*step:0)+(.5-b)*(row?1:1.5)*top*(slab?1.15:1),rr,(1-b)*(slab?1.15:1.9)-(slab?.35:.6)+Math.min(1.5,y/H*(slab?1.1:1.5))+r()*.3)}}
if(slab){const n=Math.ceil(W/(23*s));for(let j=0;j<2;j++)for(let i=0;i<n;i++){const x=(i+r())*W/n,b=swell(x*1+W*.31),rr=(9+r()*r()*18+b*9)*s;puff(x,H-rr-2-(1-b)*30*s-(1-j)*14*s,rr,1.55+(1-b)*.5)}}}
//@ seaImg 104ulgh
function seaImg(q,must){const key=Math.round(TOD*5)+'|'+Math.round(STM.k*6);if(q.key===key)return q;if(q.key&&SEA.bu===t)return q;if(!q.key&&!must&&SEA.bu===t)return null;SEA.bu=t;if(!q.N)seaShape(q);q.key=key;
if(!q.c){q.c=document.createElement('canvas');q.c.width=q.W;q.c.height=q.H}const C0=cloudCol(),hz=lerpC(SKCV.s[6],'#b8c8ee',DAYK*.55),far=clamp(1-Math.sqrt(q.s/.3),0,1)*.6,nt=1-DAYK,C=C0.map((h,i)=>lerpC(i>2?lerpC(h,'#8a3f9c',nt*.16*(i-2)):h,hz,far)).map(h=>{const n=parseInt(h.slice(1),16);return[n>>16,n>>8&255,n&255]});q.f=lerpC(lerpC(C0[1],C0[2],.5),hz,far);
const k=q.c.getContext('2d'),im=k.createImageData(q.W,q.H),d=im.data,N=q.N;for(let j=0,o=0;j<N.length;j++,o+=4){const v=N[j];if(v<0)continue;const p=C[v];d[o]=p[0];d[o+1]=p[1];d[o+2]=p[2];d[o+3]=255}k.putImageData(im,0,0);return q}
//@ seaPrep inv6q2
function seaPrep(){if(!pl.plane||!skyHigh()||altOf(plane.y)<120)return;for(let i=SEA.length-1;i>=0;i--)if(!SEA[i].key){SKCV&&seaImg(SEA[i]);return}}
//@ CTY gidc23
let CTY=null;
//@ cityFar 1003ihe
function cityFar(){if(CTY)return CTY;const c=document.createElement('canvas');c.width=250;c.height=74;const k=c.getContext('2d'),r=mkR(1602);for(let L=0;L<3;L++){const col=['#4a3f86','#352c68','#231d4a'][L];for(let x=2+L*4;x<196;){const w=4+r()*8|0,e=Math.sin(Math.PI*clamp(x/200,0,1)),h=(8+r()*16+(r()<.24?20:0))*(.35+.75*e)*(1-L*.17)|0;R(k,x,72-h,w,h,col);if(r()<.35)R(k,x+(w>>1),72-h-3-r()*4,1,7,col);R(k,x,72-h,w,1,['#ff4fd8','#38e8ff','#8f5cff','#5a50a0','#5a50a0'][r()*5|0]);for(let y=72-h+2;y<71;y+=2)for(let i=x+1;i<x+w-1;i+=2)if(r()<.36)R(k,i,y,1,1,['#ffd98a','#ffd98a','#8ff0ff','#ff8ad0'][r()*4|0]);x+=w+(r()<.3?1:0)}}
// Saint-Pierre with its green spire
R(k,92,34,5,38,'#6a6296');R(k,101,34,5,38,'#6a6296');R(k,90,46,18,26,'#5a5286');for(let i=0;i<15;i++)R(k,98-(i>>2),20+i,1+(i>>1),1,'#5ac0a0');R(k,98,14,1,7,'#8ff0d0');R(k,98,52,2,4,'#ffd98a');return CTY=c}
//@ JETD oa1ce7
const JETD=[];
//@ farLake 1oihbmm
function farLake(VW,VH,yh,D,cx){const X=VW/2+(GCITY-cx)*SCITY+cityIn(VW,cx),Dw=seaD(D+DKT),n=1-DAYK,yb=Math.min(VH,yh+Dw*.14+30),x1=Math.min(VW,X+330);if(x1<0)return;const top=lerpC(lerpC('#7fb4e8','#3a4a94',n),'#e890a8',DUSK*.6),bot=lerpC(lerpC('#2f6fb0','#141c4c',n),'#6a4a90',DUSK*.5);
for(let y=yh;y<yb;y+=2)R(g,0,y,x1,2,lerpC(top,bot,clamp((y-yh)/(Dw*.075+6),0,1)));
// waves glitter; each has its own place on the water
for(let i=0;i<170;i++){const s=.006+(hsh(i,3,511)%1000)/1000*.075,P0=1100,x=(((hsh(i,4,511)%P0)-cx*s)%P0+P0)%P0,y=yh+Dw*s;if(x>x1||y>yb)continue;if(Math.sin(t*1.7+i*2.3)<-.2)continue;g.globalAlpha=.55;R(g,Math.round(x),Math.round(y),Math.max(2,Math.round(s*190)),1,i%5?lerpC('#cfe8ff','#8a9ae0',n):lerpC('#ffffff','#ffb0e0',n))}g.globalAlpha=1;
// far shore, the city, its light on the water
const yc=Math.round(yh+Dw*.0105),xc=Math.round(X);R(g,0,yc-2,Math.max(0,Math.min(VW,xc+30)),3,lerpC('#4a6a5a','#1c2240',n));const c=cityFar();g.drawImage(c,xc-196,yc-73);for(let i=0;i<34;i++){const x=xc-190+i*5.6,l=5+hsh(i,2,512)%14;g.globalAlpha=(.2+.25*n)*(.7+.3*Math.sin(t*2+i*1.9));R(g,Math.round(x),yc+1,2,l,['#ff4fd8','#38e8ff','#ffd98a','#8f5cff'][hsh(i,1,512)%4])}g.globalAlpha=1;
g.globalAlpha=1}
//@ cityIn aibnpd
const cityIn=(VW,cx)=>Math.max(0,212-VW/2-(GCITY-cx)*SCITY);
//@ seaEdge nhxq0s
const seaEdge=(q,VW,cx)=>VW/2+(GCITY-cx)*q.s+200+Math.sin(q.i*1.1)*13-q.s*500+cityIn(VW,cx);
//@ cloudSea 1u5ncod
function cloudSea(VW,VH){if(!skyHigh())return;const c0=GY*T-camY,up=smooth01((c0-VH*.6-DKT)/3000),yh=Math.round(VH*(.6+.07*up)),A=c0-yh,D=A-DKT,cx=geoX(camX)+VW/2;if(yh-(DKB-A)*.42<0)return;
const hz=lerpC(SKCV.s[6],'#b8c8ee',DAYK*.55),above=A>DKB+30,Dt=seaD(D),Db=seaD(A-DKB);
if(above){const al=clamp((A-DKB-30)/90,0,1);const px=Math.round(-50-cx*.004),w=PANO.width*.8,h=PANO.height*.8;g.globalAlpha=al;for(let i=0;i<14;i++){g.globalAlpha=al*.34*(1-i/14);R(g,0,yh-4-i*4,VW,4,hz)}g.globalAlpha=al;g.drawImage(PANO,px,yh-h+6,w,h);g.globalAlpha=1;if(D>0){R(g,0,yh,VW,Math.min(VH-yh,Dt*.012+4),hz);farLake(VW,VH,yh,D,cx)}}
const thin=q=>{const gap=Dt*q.s*(q.s<.05?.16:.1);return(q.i%2&&gap<1.6)||(q.i%4&&gap<.8)};for(const q of SEA){const s=q.s;if(!above&&s<.42)continue;const yt=yh+Dt*s,yb=yh+Db*s;if(D>0?yt>VH:yt>VH||yb<0)continue;if(D>0&&s<.4&&thin(q))continue;const im=seaImg(q,1),Y=Math.round(yt)-Math.round(26*seaZ(s)),W=q.W;let x=-Math.round(((cx*s)%W+W)%W)+((q.i*397)%W)-W;
const ed=D>0&&s<.4?Math.round(seaEdge(q,VW,cx)):-1;if(ed>VW)continue;if(ed>0){g.save();g.beginPath();g.rect(ed,0,VW-ed,VH);g.clip()}
for(;x<VW;x+=W)if(x+W>0)g.drawImage(im.c,x,Y);if(D>0&&s<.4){const y2=Y+q.H-1;if(y2<VH&&s<.4)R(g,0,y2,VW,Math.min(VH-y2,Math.ceil(Dt*s*.17)+2),q.f)}if(ed>0){g.restore();
const r0=Math.max(2,20*seaZ(s));for(let i=0;i<5;i++){const h=hsh(q.i,i,513),rr=r0*(.7+(h%60)/100),px=ed+((h>>6)%100/100-.35)*r0*1.6,py=Y+r0*.9+i*r0*.75;disc(g,Math.round(px),Math.round(py),Math.round(rr),q.f);disc(g,Math.round(px+rr*.15),Math.round(py-rr*.25),Math.max(1,Math.round(rr*.7)),lerpC(q.f,'#ffffff',.22*DAYK+.06))}}}
}
//@ smooth01 18d4j14
const smooth01=u=>{u=clamp(u,0,1);return u*u*(3-2*u)};
//@ seaVeil 1hwdr47
function seaVeil(VW,VH){if(!skyHigh()||!pl.plane)return;const y=GY*T-DKT-camY;if(y>VH||y+DKT-DKB<0)return;const q=SEA[SEA.length-1],W=q.W,cx=geoX(camX)+VW/2;if(!q.c)return;g.globalAlpha=.5;for(let x=-Math.round(((cx*1.0+700)%W+W)%W);x<VW;x+=W)g.drawImage(q.c,x,Math.round(y)-26);g.globalAlpha=1}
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
//@ drawStairs xd2mgc
function drawStairs(){for(const s of STAIRS){if(!stSeen(s))continue;g.drawImage(s.up?START.up:START.dn,s.up?s.x0-camX:s.x1-START.W-camX,Math.min(s.y0,s.y1)-camY);stRail(s,0)}}
//@ drawRoad paj400
function drawRoad(){if(curSec>22){if(covA>=.05)wildGround();return}if(covA<.05||!hasRoad(curSec))return;if(curSec===HWS2){hwGround();return}if(curSec>2){drawWalk();const q=RDS[roadSec()],a=Math.max(q.x0*T,camX),b=Math.min(q.x1*T,camX+VWz);if(b>a)g.drawImage(q.two?ROAD2:ROAD,a-q.x0*T,0,b-a,RH,Math.round(a-camX),RT0-camY,b-a,RH);drawCrossRoad();drawApron();return}g.globalAlpha=covA;drawWalk();const a=Math.max(RD0*T,camX),b=Math.min(RD1*T,camX+VWz);if(b<=a){g.globalAlpha=1;return}
const H0=305*T,H1=393*T;
for(const [p,q] of [[a,Math.min(b,H0)],[Math.max(a,H1),b]])if(q>p)g.drawImage(ROAD,p-RD0*T,0,q-p,RH,Math.round(p-camX),RT0-camY,q-p,RH);
const ha=Math.max(a,H0),hb=Math.min(b,H1),base=RT0+RH-camY;
for(let wx=ha-(ha%2);wx<hb;wx+=2){const sx=Math.round(wx-camX),y=Math.round(roadTop(wx)-camY);g.drawImage(ROAD,wx-RD0*T,0,2,RH,sx,y,2,RH);const e0=y+RH;if(base>e0){R(g,sx,e0,2,base-e0,'#3d3e54');for(let yy=e0+((GY*T-camY-e0)%6+6)%6;yy<base;yy+=6)R(g,sx,yy,2,1,'#292a39');if(((wx>>3)+((e0+camY)>>3))%2===0)R(g,sx,e0,1,Math.min(5,base-e0),'#484a64');R(g,sx,e0,2,1,'#121319')}}
drawCrossRoad();drawApron();
g.globalAlpha=1}
//@ WKC 11rj4v3
const WKC={};
//@ walkArt 1tlyaom
function walkArt(k){if(WKC[k])return WKC[k];const W=512,H=22,cv=document.createElement('canvas');cv.width=W;cv.height=H;const c=cv.getContext('2d'),[b0,b1,ln,kb]=k==='slum'?['#242132','#2e293c','#171420','#3c3650']:['#2f314a','#3a3d5a','#20213a','#565b84'];R(c,0,0,W,H,b0);const rows=[[0,4],[4,5],[9,6],[15,7]];rows.forEach(([y,h],r)=>{for(let x=-(r%2)*8-r*3,i=0;x<W;x+=16+r*2,i++){const v=hsh(i,r,k==='slum'?141:142)%9;R(c,x,y,15+r*2,h,v<3?b1:v===3?shade(b0,-6):b0);R(c,x+15+r*2,y,1,h,ln);if(v===5)R(c,x+4,y+2,3,1,ln);if(k==='slum'&&v===7){R(c,x+3,y+1,1,h-2,ln);R(c,x+4,y+(h>>1),4,1,ln)}}R(c,0,y+h-1,W,1,ln)});R(c,0,0,W,2,'rgba(5,5,14,.55)');for(let x=0;x<W;x+=32){R(c,x,17,31,1,shade(kb,30));R(c,x,18,31,H-18,kb)}return WKC[k]=cv}
//@ drawWalk pmdtiq
function drawWalk(){const q=RDS[roadSec()],k=curSec===3||curSec===11?'slum':'town',A=walkArt(k),a=Math.max(q.x0*T,camX),b=Math.min((curSec>2?SEC[curSec].x1:q.x1)*T,camX+VWz),Y=GY*T-camY;const span=(p,z)=>{for(let x=p;x<z;){const o=((x%512)+512)%512,w=Math.min(512-o,z-x);g.drawImage(A,o,0,w,DZM,Math.round(x-camX),Y,w,DZM);x+=w}};
if(curSec!==0){span(a,b);return}const H0=305*T,H1=393*T;span(a,Math.min(b,H0));span(Math.max(a,H1),b);
for(let x=Math.max(a,H0);x<Math.min(b,H1);x+=2){const y0=gAt(x),y1=roadTop(x),h=y1-y0,sx=Math.round(x-camX);if(h<=0)continue;const o=x%512;g.drawImage(A,o,0,2,15,sx,y0-camY,2,Math.min(15,h));if(h>18){R(g,sx,y0+15-camY,2,h-18,'#2a2c46');if((x>>1)%9===0)R(g,sx,y0+15-camY,1,h-18,'#20213a')}g.drawImage(A,o,15,2,3,sx,Math.round(y1)-3-camY,2,3)}}
//@ KTALL 1urdoo5
const KTALL={crate:[22,22],sandbag:[30,22],planter:[26,24],pipes:[34,22],hay:[28,26],barrels:[26,22]};
//@ drawObsN 1phypa4
function drawObsN(o){const f=KTALL[o.k];if(!f){drawObs(o);return}const x=Math.round(o.x0-camX),b=GY*T+(o.dz||0)-camY,sd=o.sd,BK='#141014';
if(o.k==='crate'){R(g,x,b-22,22,22,BK);R(g,x+1,b-21,20,20,'#393f6c');R(g,x+1,b-21,20,1,'#4a5285');R(g,x+1,b-15,20,1,'#272b4f');R(g,x+1,b-8,20,1,'#272b4f');for(let i=0;i<18;i++)R(g,x+2+i,b-20+i,2,1,'#222645');for(const [cx,cy] of [[1,-21],[18,-21],[1,-4],[18,-4]])R(g,x+cx,b+cy,3,3,'#7a5cff')}
else if(o.k==='barrels'){for(const bx of [x,x+13]){R(g,bx,b-22,13,22,BK);R(g,bx+1,b-21,11,20,'#2c2f59');R(g,bx+2,b-21,2,20,'#3b4177');R(g,bx+9,b-21,2,20,'#23254a');for(const y of [21,14,6])R(g,bx+1,b-y,11,1,'#4a5090');R(g,bx+5,b-12,4,4,(bx>x)===(sd%2>0)?'#ffb03a':'#38e8ff')}}
else if(o.k==='sandbag'){for(let r=0;r<5;r++)for(let i=0;i<4;i++){const X=x+i*8-(r%2?4:0)+(r%2?0:-1),Y=b-6-r*4,l=Math.max(x,X),e=Math.min(x+30,X+8);if(e-l<3)continue;R(g,l,Y,e-l,6,BK);R(g,l+1,Y+1,e-l-2,4,r%2?'#505782':'#4d5582');R(g,l+1,Y+1,e-l-2,1,'#6a73a8');if(e-l>6)R(g,l+3,Y+2,1,3,'#3d4263')}}
else if(o.k==='pipes'){R(g,x,b-22,34,22,BK);R(g,x+1,b-21,32,20,'#1b1c2a');for(const [px,py] of [[6,-5],[17,-5],[28,-5],[11,-12],[22,-12],[6,-18],[17,-18],[28,-18]]){const r=py===-18?4:5;disc(g,x+px,b+py,r,BK);disc(g,x+px,b+py,r-1,'#5e6082');disc(g,x+px,b+py,r-2,'#21222e');R(g,x+px-1,b+py-r+1,2,1,'#898ba9')}}
else if(o.k==='planter'){R(g,x,b-10,26,10,BK);R(g,x+1,b-9,24,9,'#5f6284');R(g,x+1,b-9,24,1,'#76799c');R(g,x+1,b-4,24,1,'#484a63');R(g,x+1,b-23,24,13,'#16302c');for(let i=0;i<34;i++){const q=hsh(i,sd,151),fx=x+1+q%22,fy=b-23+(q>>6)%12;R(g,fx,fy,3,2,i%3?'#2c5a4f':'#3a7466')}for(let i=0;i<7;i++){const q=hsh(i,sd,152);R(g,x+3+q%20,b-22+(q>>5)%10,2,2,['#cc1e7b','#38e8ff','#e8e0f0','#c84a9a'][(i+sd)%4])}}
else{for(const [ox,oy,w] of [[0,0,28],[0,9,28],[5,18,18]]){const h=oy===18?8:9;R(g,x+ox,b-oy-h,w,h,BK);R(g,x+ox+1,b-oy-h+1,w-2,h-1,'#1b8fae');for(let i=2;i<w-3;i+=4)R(g,x+ox+i,b-oy-h+3,2,4,'#24d8f4');R(g,x+ox+1,b-oy-h+1,w-2,1,'#5ae1f6');R(g,x+ox+Math.round(w*.3),b-oy-h+1,1,h-1,'#2c2f59');R(g,x+ox+Math.round(w*.7),b-oy-h+1,1,h-1,'#2c2f59')}}}
//@ OART s2y0qr
const OART={},OAX=6,OAH=58;
//@ obsArt 1vrp3m8
function obsArt(o){const key=o.k==='gears'?o.k+o.sd:o.k;if(OART[key])return OART[key];const [th,,top]=KD[o.k],W=(o.x1-o.x0)+OAX*2+8,mk=()=>{const c=document.createElement('canvas');c.width=W;c.height=OAH+4;return c},f=mk(),fc=f.getContext('2d',{willReadFrequently:true}),G0=g,cx=camX,cy=camY;
g=fc;camX=o.x0-OAX;camY=GY*T+(o.dz||0)-OAH;const hp=o.hp;o.hp=o.max;drawObsN(o);o.hp=hp;g=G0;camX=cx;camY=cy;
const D=fc.getImageData(0,0,W,OAH+4).data,op=(x,y)=>x>=0&&y>=0&&x<W&&y<OAH+4&&D[(y*W+x)*4+3]>40,cv=mk(),c=cv.getContext('2d'),tp=[],hh=[];
for(let x=0;x<W;x++){let y=0;while(y<OAH&&!op(x,y))y++;tp[x]=y<OAH?y:-1;let k=th;for(const [a,w] of KRND[o.k]||[]){const u=(x-OAX-a+.5-w/2)/(w/2);if(Math.abs(u)<1)k=Math.max(1,Math.round(th*Math.sqrt(1-u*u)))}hh[x]=k}
const m=new Uint8Array(W*(OAH+4));for(let y=0;y<OAH+4;y++)for(let x=0;x<W;x++)if(op(x,y))m[y*W+x]=1;
for(let x=0;x<W;x++){const y=tp[x];if(y<0||y>OAH-5)continue;for(let i=1;i<=hh[x];i++){const yy=y-i;if(yy<0)break;const side=[x-1,x+1].some(q=>tp[q]===undefined||tp[q]<0||yy<tp[q]-hh[q]||yy>tp[q]+3);R(c,x,yy,1,1,i===hh[x]||side?'#141014':shade(top,i===1?18:-Math.round(i*4)));m[yy*W+x]=1}}
let h=0;for(let y=0;y<OAH&&!h;y++)for(let x=0;x<W;x++)if(m[y*W+x]){h=OAH-y;break}
return OART[key]={cv,m,W,h}}
//@ obsBack 12d7x94
const obsBack=o=>o.dz-KD[o.k][0];
//@ drawObsD 5zspxd
function drawObsD(o){const a=obsArt(o);g.drawImage(a.cv,Math.round(o.x0-camX)-OAX,GY*T+o.dz-camY-OAH);drawObsN(o)}
//@ drawDnAlleys 1r88p9e
function drawDnAlleys(){dnEach((e,X,Y)=>g.drawImage(dnArt(e),X-DNW,Y-DNT))}
//@ drawDnFX 1cnjj30
function drawDnFX(){dnEach((e,X,Y)=>{if(e.closed){for(let i=-24;i<24;i+=4)R(g,X+i,Y-15,1,26,'#5a607e');for(let y=-14;y<12;y+=5)R(g,X-24,Y+y,48,1,'#474c68');R(g,X-24,Y-16,48,2,'#8a90b0');R(g,X-15,Y-9,30,11,'#ffb03a');R(g,X-14,Y-8,28,9,'#16161c');ptxt(g,'CLOSED',X-10,Y-6,'#ffd080');return}
for(let sx=-22;sx<23;sx+=2){const h1=hsh(sx+60,e.x,7),b=5+(h1%4)+Math.sin(t*1.7+h1%7)*2+Math.sin(t*3.1+sx);g.globalAlpha=.3;R(g,X+sx,Math.round(Y-b+3),2,Math.round(b),'#1fa8e8');const u=((t*.4+(h1>>3)%97/97)%1);if((h1>>5)%3){g.globalAlpha=(1-u)*.6;R(g,X+sx,Math.round(Y-b-u*13),2,2,u<.5?'#7fd0f4':'#d8f2fc')}}
for(let i=0;i<6;i++){const u=(t*.2+i/6)%1;g.globalAlpha=.13*(1-u);disc(g,Math.round(X-3+Math.sin(t*.6+i*2)*6*u),Math.round(Y+44-u*42),Math.round(2+u*7),'#c8d4f0')}g.globalAlpha=1;if(!AT&&!(pl.dz>DZM))atArrow(X,Y-13+Math.round(Math.sin(t*3)*1.6),0,1)})}
//@ cdsArt ozhah1
function cdsArt(){if(CDP)return CDP;const X0=CDS.cx-130,W=419*T-X0,H=164,c0=document.createElement('canvas');c0.width=W;c0.height=H;const c=c0.getContext('2d'),cx=CDS.cx-X0,cy=CDS.y,PV=['#2a2a40','#363751','#1f1f31'];
const el=(y,rx,ry)=>{const k=1-((y+.5-cy)/ry)**2;return k>0?Math.round(rx*Math.sqrt(k)):-1},slab=(x,y,w)=>{for(let i=0;i<w;i++){const u=(x+i+((y/5|0)%2)*6)%13;c.fillStyle=y%5===4||u===12?PV[2]:hsh((x+i+((y/5|0)%2)*6)/13|0,y/5|0,85)%7<2?PV[1]:PV[0];c.fillRect(x+i,y,1,1)}};
// pavement round the circle, with a kerb wall under its near edge
for(let y=0;y<70;y++){const w=el(y,112,40);if(w<0)continue;const a=y<RH?cx:cx-w,b=Math.min(W,cx+w);if(b>a)slab(a,y,b-a)}for(let y=0;y<RH;y++)slab(cx+20,y,W-cx-20);
for(let x=0;x<W;x++){const q=1-((x-cx)/112)**2;if(q<=0)continue;const y=Math.round(cy+40*Math.sqrt(q));if(y>=RH){R(c,x,y,1,7,'#191a28');R(c,x,y,1,1,'#8088b2');if((x&7)===0)R(c,x,y+1,1,6,'#10111b')}}
for(let y=0;y<62;y++){const w=el(y,CDS.rx,CDS.ry);if(w<0)continue;R(c,cx-w,y,Math.min(W,cx+w)-cx+w,1,'#15162a');if(y>=RH-2)R(c,cx-w,y,2,1,'#8f5cff');R(c,cx+w-2,y,2,1,'#8f5cff')}
for(let x=cx-94;x<Math.min(W,cx+102);x++){const q=1-((x-cx)/CDS.rx)**2;if(q<=0)continue;const y=Math.round(CDS.ry*Math.sqrt(q));if(cy+y>=RH)R(c,x,cy+y-1,1,2,'#8f5cff');if(x>cx)R(c,x,cy-y,1,1,'#8f5cff')}
for(let j=0;j<120;j++){const a=hsh(j,1,173)/10%6.28,k=.35+hsh(j,2,173)%60/100,x=Math.round(cx+Math.cos(a)*CDS.rx*k),y=Math.round(cy+Math.sin(a)*CDS.ry*k);R(c,x,y,3+j%4,1,j%3?'#1b1c34':'#101122')}
// the road to the car park
for(let y=46;y<H;y++){const o=Math.max(0,y-52),hw=Math.round(35+o*.13);if(y>=60){R(c,cx-hw-9,y,9,1,'#4a4e6e');R(c,cx+hw,y,9,1,'#4a4e6e');R(c,cx-hw-10,y,1,1,'#191a28');R(c,cx+hw+9,y,1,1,'#191a28')}R(c,cx-hw,y,hw*2,1,'#15162a');if(y>=58){R(c,cx-hw,y,1,1,'#8088b2');R(c,cx+hw-1,y,1,1,'#8088b2')}if(y>70){R(c,cx-3,y,2,1,'#ffcc30');R(c,cx+1,y,2,1,'#ffcc30')}}
for(let i=0;i<40;i++)R(c,cx-30+hsh(i,1,174)%60,58+hsh(i,2,174)%100,3+i%4,1,'#1b1c34');R(c,cx+3,62,30,2,'#eef2ff');
for(const [x,y] of [[-20,84],[-20,118]]){R(c,cx+x-6,y,13,17,'#2a5ad8');R(c,cx+x-5,y+1,11,15,'#3a74ff');ptxt(c,'P',cx+x-3,y+4,'#ffffff',2)}
// painted arrows round the circle
for(let i=0;i<9;i++){const a=i/9*6.28+.35,x=Math.round(cx+Math.cos(a)*66),y=Math.round(cy+Math.sin(a)*19);if(a>1&&a<2.2)continue;R(c,x-5,y,10,1,'#6a72b0');const d=Math.sin(a)>0?1:-1;R(c,x+d*3,y-1,2,1,'#6a72b0');R(c,x+d*3,y+1,2,1,'#6a72b0')}
// island: kerb, grass, a ring of light
for(let y=-9;y<=11;y++){const w=y<3?el(cy+y,31,9):Math.round(31*Math.sqrt(Math.max(0,1-(y-2)**2/81)));if(w>0)R(c,cx-w,cy+y,w*2,1,'#07070f')}for(let y=-8;y<=10;y++){const w=Math.round(30*Math.sqrt(Math.max(0,1-(y-2)**2/64)));if(w>0)R(c,cx-w,cy+y,w*2,1,'#5a6088')}
for(let y=-8;y<8;y++){const w=Math.round(30*Math.sqrt(Math.max(0,1-((y+.5)/8)**2)));R(c,cx-w,cy+y,w*2,1,'#38e8ff');if(w>3)R(c,cx-w+2,cy+y,w*2-4,1,'#1c3a34')}for(let y=-7;y<7;y++){const w=Math.round(27*Math.sqrt(Math.max(0,1-((y+.5)/7)**2)));R(c,cx-w,cy+y,w*2,1,'#234a40');for(let i=-w;i<w;i+=3)if(hsh(i+40,y,175)%3===0)R(c,cx+i,cy+y,2,1,hsh(i,y,176)%5?'#2f6450':'#ff7ad0')}
return CDP=c0}
//@ drawCds 1fsjh8v
function drawCds(){const X=CDS.cx-130-camX;if(curSec!==0||X>VWz+10||X+250<0)return;g.drawImage(cdsArt(),Math.round(X),RT0-camY);
// blue sign on the far pavement
const x=Math.round(CDS.cx-84-camX),y=GY*T-camY;R(g,x-1,y-52,3,56,'#07070f');R(g,x,y-51,1,55,'#5a6690');R(g,x-15,y-66,72,17,'#07070f');R(g,x-14,y-65,70,15,'#16307a');R(g,x-14,y-65,70,1,'#7aa8ff');R(g,x-12,y-63,11,11,'#e8f0ff');ptxt(g,'P',x-10,y-62,'#16307a',2);ptxt(g,'DU LAC',x+3,y-61,'#ffffff');const k=(t*2|0)%2;for(let i=0;i<5;i++)R(g,x+43-i+4,y-57+(4-i)+k-3,i*2+1,1,'#8ff0ff')}
//@ drawIsl 5le9ki
function drawIsl(){const X=Math.round(CDS.cx-camX),Y=RT0+CDS.y-camY;if(X<-50||X>VWz+50)return;R(g,X-4,Y-2,9,3,'#07070f');R(g,X-2,Y-34,4,34,'#07070f');R(g,X-1,Y-34,2,33,'#6a72a8');R(g,X-1,Y-34,1,33,'#a8b4e8');
for(let i=0;i<7;i++){const s=i%2?1:-1,h=16+i*3.4,l=15-Math.abs(i-3)*1.5+Math.sin(t*1.1+i)*.8,c=['#ff5ac0','#8f7bff','#38e8ff'][i%3];for(let j=0;j<l;j++){const px=X+s*(1+j),py=Math.round(Y-h-Math.sin(j/l*2.2)*7);R(g,px,py,1,2,'#3a3f68');if(j>3&&j%3===i%3)R(g,px-1,py+2,2,2,(hsh(i,j,177)+(t*1.5|0))%5?c:'#ffffff')}}}
//@ lotArt cimctv
function lotArt(){if(LOTP)return LOTP;const W=SEC[12].x1*T-LT0*T,H=122,mk=()=>{const q=document.createElement('canvas');q.width=W;q.height=H;return q},a=mk(),b=mk(),n=mk(),c=a.getContext('2d'),cb=b.getContext('2d'),cn=n.getContext('2d'),O=30;
// a: ground, b: cars in the far row, n: cars in the near row and the railing (drawn in front of you)
R(c,0,O,W,76,'#171829');for(let i=0;i<W/3;i++)R(c,hsh(i,1,178)%W,O+hsh(i,2,178)%76,2+i%5,1,i%3?'#1e1f36':'#101120');R(c,0,O,W,1,'#8f5cff');
const line=(x,y0,y1)=>{for(let y=y0;y<y1;y++)R(c,x,O+y,1,1,'#aab4e0')};
for(let i=0;i<=LTN;i++){const x=LTX-LT0*T+i*LTB;line(x,1,15);line(x,50,67)}for(let i=0;i<LTN;i++)if(i%14===13)for(const [y0,h] of [[2,12],[51,15]]){const x=LTX-LT0*T+i*LTB;R(c,x+4,O+y0,22,h,'#5a6088');R(c,x+5,O+y0+1,20,h-2,'#234a40');for(let k=0;k<8;k++)R(c,x+6+hsh(i,k,179)%18,O+y0+2+hsh(k,i,180)%(h-4),2,1,'#3f8a66')}
for(let x=60;x<W-60;x+=150)for(const [y,d] of [[20,-1],[30,1]])for(let i=0;i<4;i++){R(c,x+d*i,O+y-3+i,2,1,'#39406e');R(c,x+d*i,O+y+3-i,2,1,'#39406e')}for(let x=0;x<W;x+=26)R(c,x,O+25,13,1,'#ffcc30');
R(c,0,O+70,W,1,'#8088b2');R(c,0,O+71,W,5,'#2c2e46');R(c,0,O+76,W,H-O-76,'#10182c');
const car=(k,i,r)=>{const st={...CSTY[hsh(i,r,181)%8],taxi:0},yaw=(hsh(i,r,182)%5<4)===(r===0)?90:270,x=bayX(i)-LT0*T,y=O+LTY[r];k.globalAlpha=.4;for(let q=-8;q<=8;q++){const w=Math.round(12*Math.sqrt(1-(q/9)**2*.7));R(k,x-w,y+q,w*2,1,'#000')}k.globalAlpha=1;k.drawImage(car3d(st,yaw,false,0),x-C3X,y-C3Y)};
for(let i=0;i<LTN;i++){if(i%14!==13&&bayBusy(i,0))car(cb,i,0);if(i%14!==13&&bayBusy(i,1))car(cn,i,1)}
// railing over the lake
R(cn,0,O+70,W,1,'#8a90b8');R(cn,0,O+75,W,1,'#5a6088');for(let x=4;x<W;x+=12)R(cn,x,O+69,2,9,'#6a70a0');
return LOTP={a,b,n}}
//@ drawLot fwtb1j
function drawLot(k){if(curSec!==12||inside)return;const x0=LT0*T,X=Math.round(x0-camX),Y=RT0-30-camY;if(X>VWz)return;const A=lotArt()[k];g.drawImage(A,X,Y);
if(k==='a'){drawWaterTop({x0,x1:SEC[12].x1*T,y0:RT0+76+44,bh:44,pil:[],lot:1})}}
//@ lotStreet 3zr8a4
function lotStreet(){const p=SEC[12].x0,G=GY*T;southRoofs(p,p+53,G+48+SWK,'town');endWall(p,p+3,150);for(const x of [p+4,p+15,p+30,p+43])oldLamp(x,'#ffcf80');
R(m,(p+54)*T,G-9,86*T,9,'#2c2e46');R(m,(p+54)*T,G-10,86*T,2,'#5a6088');for(let x=(p+54)*T;x<(p+140)*T;x+=18)R(m,x,G-8,1,8,'#191a2c');
for(let x=p+58,i=0;x<p+138;x+=7,i++)if(x<p+66||x>p+131)i%2?lampAt(x,i%4===1?'#9ab8ff':'#38e8ff',52):tree(x);
const X=(p+48)*T,H=86;R(m,X+18,G-H,8,H,'#0a0b14');R(m,X+19,G-H,6,H,'#3a4470');R(m,X-2,G-H-30,48,50,'#07070f');R(m,X,G-H-28,44,46,'#16307a');R(m,X,G-H-28,44,1,'#7aa8ff');ptxt(m,'P',X+13,G-H-24,'#ffffff',5);ptxt(m,'DU LAC',X+9,G-H+10,'#8ff0ff');neonL(X+22,G-H-5,40,40,'#5a8cff',.55);
endWall(p+138,p+140,60);airFront();airWorld()}
//@ ALP 14n2ac8
let ALP=null;
//@ pn1 1i4e9vo
const pn1=(x,W,n,sd)=>{const u=x/W*n,i=Math.floor(u),f=u-i,e=f*f*(3-2*f),a=hsh(((i%n)+n)%n,sd,601)%1000/1000,b=hsh((((i+1)%n)+n)%n,sd,601)%1000/1000;return a+(b-a)*e};
//@ pn2 1ftwkxg
const pn2=(x,y,sd)=>{const i=Math.floor(x),j=Math.floor(y),f=x-i,h=y-j,q=(a,b)=>hsh(a,b,sd)%1000/1000,u=f*f*(3-2*f),v=h*h*(3-2*h);return(q(i,j)*(1-u)+q(i+1,j)*u)*(1-v)+(q(i,j+1)*(1-u)+q(i+1,j+1)*u)*v};
//@ mkAlp ifxewy
function mkAlp(W,H,o){return layer(W,H,c=>{const im=c.createImageData(W,H),D=im.data,C=o.c.map(hexA),pk=o.pk,near=(x,p)=>{let d=x-p;if(d>W/2)d-=W;if(d<-W/2)d+=W;return d};
for(let x=0;x<W;x++){const rg=(pn1(x,W,W/9|0,o.sd)-.5)*o.r+(pn1(x,W,W/3|0,o.sd+1)-.5)*o.r*.45;let L=[];for(const [px,ph,ps] of pk){const d=near(x,px),h=ph-Math.pow(Math.abs(d),.92)*ps;if(h>-20)L.push([h,d,ph,px])}let top=Math.max(o.lo||8,...L.map(q=>q[0]))+rg;const y0=clamp(Math.round(H-top),0,H-1);
for(let y=y0;y<H;y++){const e=H-y,ny=pn2(x/11,y/7,o.sd+7),x2=x+(ny-.5)*22;let b=null,bh=-1e9;for(let j=0;j<pk.length;j++){const q=pk[j],d=near(x2+(y-y0)*(j%2?.55:-.55),q[0]),v=q[1]-Math.pow(Math.abs(d),.92)*q[2];if(v>bh){bh=v;b=[0,near(x2,q[0])+(y-y0)*((j*7%5)-2)*.12,0,q[0]]}}const lit=b[1]+Math.sin(y*.21+b[3])*4<0,gu=lit?pn2((x-y*.8)/7,(x+y)/26,o.sd+9):pn2((x+y*.8)/7,(x-y+4000)/26,o.sd+9),sn=o.sn&&e>o.sn+(gu-.5)*o.sw+(lit?0:6);let k;
if(o.tr&&e<o.tr+ny*16)k=(gu>.56?7:6);else if(sn)k=lit?(gu>.7?1:0):(gu>.62?3:2);else k=lit?(gu>.6?5:4):(gu>.5?9:8);const q=C[k],i=(y*W+x)*4,f=clamp((e/H-.02)*2.2,0,1),hz=C[10];for(let z=0;z<3;z++)D[i+z]=hz[z]+(q[z]-hz[z])*(.35+.65*f);D[i+3]=255}}
c.putImageData(im,0,0);if(o.fn)o.fn(c,W,H)})}
//@ pine#2 19xprk0
function pine(c,x,y,h,a,b,sn){const n=Math.max(3,Math.round(h/8));for(let r=0;r<h;r++){const seg=h/n,u=(r%seg)/seg,w=Math.max(.5,(r/h*.62+.12+u*.3)*h*.24);const X=Math.round(x-w),z=Math.max(1,Math.round(w*2));R(c,X,Math.round(y-h+r),z,1,a);R(c,X+Math.round(z*.55),Math.round(y-h+r),Math.max(1,Math.round(z*.42)),1,b);if(sn&&r<h*.62&&(u>.8||r<4))R(c,X,Math.round(y-h+r),Math.max(1,Math.round(z*.45)),1,'#8fa2cc')}R(c,Math.round(x)-1,Math.round(y),2,3,'#241c28')}
//@ mkAlps 1q7u4fw
function mkAlps(){if(ALP)return;const P=(n,W,h0,h1,s,sd)=>Array.from({length:n},(_,i)=>[(i+.2+(hsh(i,sd,611)%60)/100)*W/n,h0+hsh(i,sd,612)%(h1-h0),s*(.8+(hsh(i,sd,613)%50)/100)]);
const lights=(c,W,H,n,sd,y0,y1)=>{for(let i=0;i<n;i++){const x=hsh(i,sd,621)%(W-30),y=H-y0-hsh(i,sd,622)%(y1-y0);for(let k=0;k<4+hsh(i,sd,623)%6;k++){const px=x+hsh(i,k,624)%26,py=y+hsh(i,k,625)%7;R(c,px,py,2,2,'#1a1830');R(c,px,py+1,1,1,['#ffd890','#ffb860','#38e8ff','#ff9ad0'][hsh(i,k,626)%4])}}};
ALP={A:mkAlp(1500,190,{sd:31,r:16,sn:92,sw:46,pk:[...P(9,1500,92,176,1.05,3),[700,186,1.2],[742,176,1.5],[664,172,1.4]],c:['#e6ecff','#cdd8fa','#8f9ed6','#7b8ac6','#6d6fa8','#5f6199','#55588e','#4c4f84','#474a80','#3e4175','#8a86c0']}),
B:mkAlp(1300,150,{sd:52,r:14,sn:104,sw:34,tr:52,pk:P(9,1300,66,142,.92,5),lo:20,c:['#c4d0f4','#aab8e6','#7482c0','#6474b2','#4e507e','#444672','#2f4660','#28405a','#333660','#2b2e56','#5c5c98'],fn:(c,W,H)=>lights(c,W,H,16,7,8,44)}),
C:mkAlp(1100,96,{sd:77,r:7,tr:140,pk:P(8,1100,40,86,.42,9),lo:26,c:['#fff','#fff','#fff','#fff','#2c3a56','#2c3a56','#24405a','#1d3550','#22304c','#1c2944','#343a66'],fn:(c,W,H)=>{const d=c.getImageData(0,0,W,H).data;for(let x=0;x<W;x+=4){let y=0;while(y<H&&!d[(y*W+x)*4+3])y++;const h=6+hsh(x,1,631)%8;pine(c,x,y+h*.5,h,'#1f3852','#182c46')}lights(c,W,H,12,8,14,40)}}),
D:layer(1300,92,(c,W,H)=>{for(let k=0;k<2;k++)for(let i=0;i<78;i++){const x=(i*W/78+hsh(i,k,641)%14)%W,h=(k?34:46)+hsh(i,k,642)%(k?30:40);if(!k&&hsh(i,5,643)%5===0)continue;for(const q of [x,x-W,x+W])if(q>-30&&q<W+30)pine(c,q,H-2,h,k?'#1b3044':'#22394e',k?'#142436':'#1a2c42',!k&&h>62)}R(c,0,H-6,W,6,'#152434')}),
S:layer(620,168,(c,W,H)=>{// the two castle hills of Sion
for(const [cx,h,w,sd] of [[170,96,150,1],[430,84,170,2]]){for(let x=Math.max(0,cx-w);x<Math.min(W,cx+w);x++){const u=Math.abs(x-cx)/w,t0=u<.24?h-u*14:h*(1-Math.pow((u-.24)/.76,1.25))-3.4,y0=Math.round(H-Math.max(0,t0)-(pn1(x,W,90,sd+70)-.5)*7);for(let y=y0;y<H;y++){const v=pn2(x/7,y/5,sd+80);R(c,x,y,1,1,(H-y)<h*.5+v*18-8?(v>.5?'#2b4a52':'#24404c'):x<cx+(v-.5)*30?(v>.6?'#6c6286':'#665c80'):(v>.6?'#484266':'#433d60'))}}}
const wl=(x,y,w,h,a='#a39ab8',b='#7c7498')=>{R(c,x,y,w,h,a);R(c,x+Math.round(w*.62),y,Math.ceil(w*.38),h,b);for(let i=0;i<w;i+=5)R(c,x+i,y-2,3,2,a)},sl=(x,y)=>{R(c,x,y,2,4,'#ffd080');WNS.push([x+1,y+2])},WNS=[];
wl(140,H-114,62,20);wl(134,H-128,13,34);wl(196,H-122,12,28);wl(164,H-124,20,12);for(const x of [150,160,186,200])sl(x,H-108);
wl(392,H-104,76,22);wl(384,H-122,15,40);wl(436,H-128,30,26);R(c,448,H-152,8,26,'#a39ab8');for(let i=0;i<14;i++)R(c,452-(i*.32|0),H-166+i,1+(i*.64|0),1,'#5a5486');wl(462,H-112,14,32);for(const x of [400,414,428,444,456,466])sl(x,H-98);sl(451,H-146);c.WNS=WNS})}}
//@ wrapLay snyufg
const wrapLay=(cv,f,bottom,ox,VW)=>{const W=cv.width;let sx=-Math.round((((camX-ox)*f)%W+W)%W);for(;sx<VW;sx+=W)g.drawImage(cv,sx,bottom-cv.height)};
//@ hwK 1mungf5
const hwK=(d,k,e=700)=>{let v=0;for(const [a,b,n] of HWZ)if(n===k)v=Math.max(v,clamp(Math.min(d-a,b-d)/e+1,0,1));return v};
//@ alps 1jtswx
function alps(VW,VH,groundS,S0){mkAlps();const yb=(fy,b)=>Math.round(150+(groundS-150)*fy)-b,hw=curSec===HWS2,d=hw?HX1-camX-VW/2:0,lk=hw?hwK(d,'lake'):0,vi=hw?hwK(d,'viaduct'):0,to=Math.min(VH,groundS+16),dn=lk+vi;
let b=yb(.3,8);wrapLay(ALP.A,.012,b,S0-900,VW);haze(b,40,'150,130,200',.3+.12*DAYK,VW,to);
b=yb(.46,2);const wy=b;wrapLay(ALP.B,.045,b,S0-300,VW);haze(b,34,'96,92,160',.34,VW,to);
if(lk>0){const y=wy-2,h=to-y;R(g,0,y,VW,h,lerpC('#22336e','#4a86c8',DAYK));for(let r=0;r<h;r+=3){const u=r/h;g.globalAlpha=.16+.2*u;for(let i=0;i<9;i++){const x=(((hsh(i,r,651)%1700)-camX*(.05+.2*u)+Math.sin(t*.7+i+r)*5)%(VW+90)+VW+90)%(VW+90)-60;R(g,Math.round(x),y+r,14+36*u|0,1,i%3?lerpC('#5d74c4','#cfe6ff',DAYK):'#b48cff')}}g.globalAlpha=1}
if(vi>0){const y=wy;haze(y+26,70,'58,62,116',vi,VW,to);haze(to,(to-y)*.7,'120,126,190',.5*vi,VW,to);const ry=y+(to-y)*.55|0;R(g,0,ry,VW,5,lerpC('#3a5aa8','#7ab4e8',DAYK));for(let i=0;i<12;i++)R(g,(((hsh(i,3,652)%1500)-camX*.2+t*14)%(VW+60)+VW+60)%(VW+60)-30|0,ry+1+i%3,16,1,'#a8c8ff')}
b=yb(.7,0)+Math.round(dn*70);wrapLay(ALP.C,.13,b,S0,VW);if(dn<1){R(g,0,b,VW,Math.max(0,to-b),'#1d3550');haze(b,20,'50,60,110',.3,VW,to)}
if(curSec===20||curSec===21){const x=Math.round(VW*.5-310-(camX-S0-1500)*.16);g.drawImage(ALP.S,x,yb(.78,0)-ALP.S.height);R(g,0,yb(.78,0),VW,Math.max(0,to-yb(.78,0)),'#24404c')}
if(hw){b=yb(.9,0)+Math.round(dn*110);wrapLay(ALP.D,.42,b,S0,VW);if(dn<1&&b<to)R(g,0,b,VW,to-b,'#152434')}}
//@ rockTile uryxwl
function rockTile(){return rockTile.c||(rockTile.c=layer(256,256,c=>{for(let y=0;y<256;y+=2)for(let x=0;x<256;x+=2){const v=pn2((x%256)/13,(y%256)/9,91),w=pn2(((x+y)%256)/21,((x-y+512)%256)/7,92);R(c,x,y,2,2,w>.62?'#2c2a48':v>.55?'#24223c':v>.3?'#1e1c34':'#181629')}}))}
//@ hwChunk 1nyg83n
function hwChunk(i){let q=HCHK.get(i);if(q){HCHK.delete(i);HCHK.set(i,q);return q}
q=layer(HCW,HCH,c=>{const X0=HX0+i*HCW,X1=X0+HCW,G=GY*T;c.translate(-X0,-HCY);const zn=x=>hwZone(HX1-x),near=(x,a)=>Math.abs(x-a);
for(let x=X0;x<X1;x+=2){const d=HX1-x,z=zn(x);let hb=0;for(const e of HEX)hb=Math.max(hb,1-near(x,e.cx)/620);hb=Math.max(0,hb);const top=G-10-Math.round(ss3(hb)*38)-(hsh(x>>2,1,661)%3);
if(z==='tunnel'){const s=(x-X0)%256;c.drawImage(rockTile(),((x%256)+256)%256,0,2,84,x,HCY,2,84);R(c,x,G-86,2,86+20,'#3b3a52');R(c,x,G-86,2,3,'#6a6888');R(c,x,G-60,2,1,'#2c2b40');R(c,x,G-22,2,30,'#5a5874');R(c,x,G-22,2,1,'#8a88a8');if(((x/2)|0)%32===0)R(c,x,G-83,1,100,'#2c2b40')}
else if(z==='viaduct'){R(c,x,G+2,2,16,'#3c3e5e');R(c,x,G-9,2,2,'#c4cae8');R(c,x,G-4,2,1,'#8a90b4');R(c,x,G+2,2,1,'#8a90b4');if(((x%24)+24)%24===0)R(c,x,G-9,2,12,'#8a90b4')}
else{R(c,x,top,2,G+20-top,z==='lake'?'#28414a':'#22384a');R(c,x,top,2,2,z==='lake'?'#4a7a68':'#3f6a66');for(let k=0;k<3;k++){const y=top+4+hsh(x>>1,k,662)%Math.max(6,G+10-top);R(c,x,y,2,1,k?'#2c4a55':'#1b2e3e')}}
// tarmac with its edges
const ef=-8-10*hwTap(x,-1),en=58+10*hwTap(x,1),y0=RT0+Math.round(ef),y1=RT0+Math.round(en);R(c,x,y1,2,HCY+HCH-y1,z==='viaduct'?'#181a30':z==='tunnel'?'#1c1b2a':'#1d3040');R(c,x,y0,2,y1-y0,'#191a30');R(c,x,y0,2,1,'#3a3e5e');R(c,x,y1,2,2,'#0d0e1a');{const a=RT0+Math.round(4-10*hwTap(x,-1)),b=RT0+Math.round(46+10*hwTap(x,1));R(c,x,y0+1,2,a-y0-1,'#30334e');R(c,x,b,2,y1-b,'#30334e');if(hsh(x>>1,1,663)%3===0){R(c,x,y0+2+hsh(x>>1,2,663)%9,2,1,'#3b3f5c');R(c,x,b+2+hsh(x>>1,3,663)%9,2,1,'#3b3f5c')}if(((x%8)+8)%8<4){R(c,x,a-1,2,1,'#9aa2c8');R(c,x,b+1,2,1,'#9aa2c8')}}
if(z!=='tunnel'&&z!=='viaduct')for(let k=0;k<3;k++)R(c,x,y1+4+hsh(x>>1,k,664)%60,2,1,k?'#28424e':'#16252f')}
// the bridge from its near side: the edge of the deck, piers, and the valley far below
for(let x=X0;x<X1;x+=2)if(zn(x)==='viaduct'){const y=RT0+58,q=((x%260)+260)%260;R(c,x,y+12,2,90,'#3a4078');for(let k=0;k<4;k++)R(c,x,y+34+k*14+hsh(x>>4,k,668)%8,2,2,k%2?'#4a5290':'#333a6e');if(q<34)R(c,x,y+12,2,90,q<6?'#8f8cb0':q>26?'#4c4a6c':'#6a688c');else{const a=(q-147)/113;R(c,x,y+12,2,Math.round(3+20*a*a),'#5a587c')}R(c,x,y+2,2,10,'#7a789c');R(c,x,y+2,2,2,'#b4b2d0');R(c,x,y+11,2,1,'#3c3a58')}
// ramps
for(const e of HEX)for(const dir of [-1,1])for(const k of ['x','m']){for(let u=0;u<=1.001;u+=.004){const p=rampPos(e,dir,k,u);if(p.x<X0-8||p.x>X1+8)continue;const y=RT0+Math.round(p.ly),w=dir<0?6:7;R(c,Math.round(p.x)-1,y-w,3,w*2+1,'#1b1c33');R(c,Math.round(p.x)-1,y-w,3,1,'#8a90b8');R(c,Math.round(p.x)-1,y+w,3,1,'#8a90b8')}
// painted wedge between the road and the ramp
const gx=k==='x'?goreX(e,dir):joinX(e,dir),s=k==='x'?dir:-dir;for(let q=10;q<150;q+=2){const x=gx+s*q,u=q/RPL,ly=rampBase(dir)+(dir<0?-RPH[0]:RPH[1])*Math.pow(u,1.9),a=dir<0?ly+6:46,b=dir<0?4:ly-6;if(b>a&&x>=X0-2&&x<X1)for(let y=Math.ceil(a);y<b;y++)R(c,x,RT0+y,2,1,((q+(y*3|0))%16)<6?'#c8cef0':'#23253f')}}
// worn patches, then paint: edge lines, lane dashes, thick short dashes beside an extra lane
for(let k=0;k<26;k++){const x=X0+hsh(i,k,665)%HCW,w=20+hsh(i,k,666)%60;R(c,x,RT0+4+hsh(i,k,667)%42,w,1,k%2?'#20223c':'#13142a')}
for(let x=X0-(X0%4);x<X1;x+=4){const a=exLane(x,-1),b=exLane(x,1),dsh=(((x%36)+36)%36)<18;{const A=hwTap(x,-1),B=hwTap(x,1),gp=dir=>HEX.some(e=>(x-goreX(e,dir))*dir>-6&&(x-joinX(e,dir))*dir<6);if(!gp(-1))R(c,x,RT0+Math.round(5-10*A),4,1,'#eef2ff');if(!gp(1))R(c,x,RT0+Math.round(45+10*B),4,1,'#eef2ff')}if(!a||a.on<200&&a.k==='x');else if(dsh)R(c,x,RT0+4,4,2,'#eef2ff');if(!b||b.on<200&&b.k==='x');else if(dsh)R(c,x,RT0+44,4,2,'#eef2ff');
if((((x%88)+88)%88)<32){R(c,x,RT0+15,4,1,'#e6eaff');R(c,x,RT0+35,4,1,'#e6eaff')}R(c,x,RT0+22,4,1,'#c9cfee');R(c,x,RT0+28,4,1,'#c9cfee')}
R(c,X0,RT0+23,HCW,5,'#22253c');
for(const e of HEX)for(const dir of [-1,1])for(const back of [260,520]){const x=goreX(e,dir)-dir*(back+240),y=RT0+(dir<0?0:50);if(x<X0+14||x>X1-14)continue;R(c,x-9,y,18,1,'#e6eaff');for(let q=0;q<4;q++)R(c,x+dir*(9-q),y+(dir<0?-q:q),2,1,'#e6eaff'),R(c,x+dir*(5+0)-dir*q,y+(dir<0?-1:1)*Math.max(0,3-q),2,1,'#e6eaff')}
// what stands beside the road, far side only: nothing ever hides the cars
for(let x=X0-60;x<X1+60;x++){const d=HX1-x,z=zn(x);let nr=1e9;for(const e of HEX)nr=Math.min(nr,Math.abs(x-e.cx));
if(z==='city'){if(((x%64)+64)%64===0){R(c,x,G-46,62,50,'#2a3354');R(c,x+2,G-44,58,34,'#3c5a88');R(c,x+2,G-44,58,2,'#8fd8ff');for(let k=0;k<6;k++)R(c,x+6+k*9,G-40+(k%3)*6,6,1,'#5a86b8');R(c,x,G-46,2,50,'#7a86b8')}}
else if(z==='lake'){if(((x%30)+30)%30===0){R(c,x,G-8,3,14,'#8a90b0');R(c,x,G-7,30,2,'#b4bada');R(c,x,G-2,30,2,'#7a80a4')}if(((x%410)+410)%410===0)pine(c,x+30,G+2,34,'#2c5a58','#214648')}
else if(z==='vine'){if(((x%8)+8)%8===0)for(let r=0;r<6;r++){const y=G-6-r*11-hsh(x,r,671)%2;if((x>>3)%14===0)continue;R(c,x+r*2,y-6,1,7,'#4a3a40');R(c,x-2+r*2,y-8,6,4,r%2?'#3f7a52':'#357048');R(c,x-1+r*2,y-8,3,1,'#5fa06a');if(hsh(x,r,672)%5===0)R(c,x+r*2,y-4,2,2,'#8a4aa0')}if(((x%340)+340)%340===0){R(c,x,G-74,3,66,'#6a6480');R(c,x-60,G-10,120,5,'#7a7490')}}
else if(z==='forest'&&nr>640){const s=((x%26)+26)%26;if(s===0){const h=44+hsh(x,1,673)%46;if(hsh(x,2,673)%7&&hwZone(d+50)!=='tunnel'&&hwZone(d-50)!=='tunnel')pine(c,x+hsh(x,3,673)%12,G+2-hsh(x,4,673)%8,h,'#29485a','#1e3648',h>70)}if(((x%233)+233)%233===0){const w=26+hsh(x,5,673)%30;for(let r=0;r<16;r++)R(c,x+r*.7,G+4-r,Math.max(4,w-r*1.6),1,r>11?'#8a88ae':r%3?'#5a587c':'#4c4a6c')}}
else if(nr<=640&&z!=='tunnel'&&((x%41)+41)%41===0&&nr>90){let hb=ss3(1-nr/620);const y=G-8-Math.round(Math.max(0,hb)*38);disc(c,x,y-3,5,'#2f5a58');disc(c,x+3,y-5,3,'#3f7a6c');if(hsh(x,7,674)%3===0)pine(c,x+14,y+2,24+hsh(x,8,674)%18,'#29485a','#1e3648')}
if(z==='tunnel'&&((x%92)+92)%92===0){R(c,x-14,G-84,28,4,'#ffc070');R(c,x-14,G-84,28,1,'#fff0d0')}
if(z==='tunnel'&&((x%736)+736)%736===200){R(c,x-10,G-34,20,38,'#12281e');R(c,x-9,G-33,18,37,'#1f7a4a');R(c,x-7,G-20,14,24,'#2aa060');R(c,x-9,G-46,18,9,'#2affa0');R(c,x-7,G-44,6,5,'#0a3a24');R(c,x+1,G-42,6,1,'#0a3a24')}
if(d%4000===2000){R(c,x-5,G-30,10,32,'#ff8a2a');R(c,x-5,G-30,3,32,'#ffb060');R(c,x-8,G-27,16,9,'#ffffff');ptxt(c,'SOS',x-(pfw('SOS')>>1),G-25,'#c02a1a');R(c,x-2,G-15,4,6,'#1c1c2a');R(c,x-1,G-36,2,6,'#8a90b0');R(c,x-2,G-39,4,3,'#ffd080')}}
// tunnel mouths
for(const [a,b,n] of HWZ)if(n==='tunnel')for(const [e,s] of [[HX1-a,1],[HX1-b,-1]]){if(e<X0-60||e>X1+60)continue;const x=s>0?e:e-22;R(c,x,G-112,22,130,'#6a6888');R(c,x,G-112,22,3,'#a8a6c8');R(c,x+(s>0?18:0),G-112,4,130,'#8a88aa');for(let y=G-104;y<G+16;y+=12)R(c,x,y,22,1,'#4c4a68');R(c,x+2,G-70,18,2,'#ffb03a')}
// near guard rail, below the tyres
for(let x=X0-(X0%4);x<X1;x+=4){const e2=hwTap(x,1);let ramp=0;for(const e of HEX)for(const [a,b] of [[goreX(e,1),e.cx],[e.cx,joinX(e,1)]])if(x>a-10&&x<b+10)ramp=1;if(ramp)continue;const y=RT0+64+Math.round(10*e2);R(c,x,y,4,1,'#c4cae8');R(c,x,y+1,4,1,'#7a80a4');R(c,x,y+2,4,1,'#a0a6c8');if(((x%24)+24)%24===0)R(c,x,y+3,2,5,'#565c80')}});
HCHK.set(i,q);if(HCHK.size>9)HCHK.delete(HCHK.keys().next().value);return q}
//@ MTP 3fl6ga
const MTP=[[[11300,0],[12050,130],[12650,460],[13150,1080],[13620,1760],[13980,2060],[14300,2900],[14620,3230],[14920,3860],[15180,4010],[15460,4260],[15800,3960],[16220,3880],[16540,3260],[16940,2820],[17300,1940],[17760,1260],[18250,560],[18850,180],[19600,0]],
[[27300,0],[27900,180],[28400,560],[28900,1050],[29350,1450],[29760,1960],[30100,1720],[30560,1080],[31000,620],[31500,180],[32100,0]],[[40600,0],[41250,180],[41800,520],[42350,1080],[42850,1560],[43300,2280],[43700,1960],[44150,1240],[44650,560],[45200,170],[45800,0]]];
//@ MTT 1pjdimr
const MTT=(()=>MTP.map((P,m)=>{const a=P[0][0],n=(P[P.length-1][0]-a>>1)+1,A=new Float32Array(n);for(let i=0;i<n;i++){const d=a+i*2;let j=0;while(j<P.length-2&&d>P[j+1][0])j++;const [x0,h0]=P[j],[x1,h1]=P[j+1],h=h0+(h1-h0)*(d-x0)/(x1-x0),r=clamp(h/420,0,1);A[i]=Math.max(0,h+r*((pn2(d/210,m*7+3,951)-.5)*300+(pn2(d/62,m*7+5,952)-.5)*130+(pn2(d/17,m*7+6,953)-.5)*34))}return{a,b:a+(n-1)*2,A,top:Math.max(...A)}}))();
//@ mtH 1mfv4wk
const mtH=x=>{const d=HX1-x;for(const m of MTT)if(d>m.a&&d<m.b)return m.A[(d-m.a)>>1];return 0};
//@ pgAt od7bv1
const pgAt=x=>curSec===HWS2?gAt(x)-mtH(x):gAt(x);
//@ MKC ab3vae
const MKC=new Map(),MKS=512,MKP=['#1b1a30','#25243f','#312f50','#403e66','#54527f','#6c6b9b','#8987b8'].map(hexA),MKW=['#7f8fc4','#a9b8e4','#ccd8f6','#eef3ff'].map(hexA);
//@ mtChunk 7w0zdk
function mtChunk(i,j){const key=i*64+j;let q=MKC.get(key);if(q){MKC.delete(key);MKC.set(key,q);return q}const X0=HX0+i*MKS,B=(j+1)*MKS,N=MKS/2;
q=layer(MKS,MKS,c=>{const im=c.createImageData(N,N),D=im.data;for(let x=0;x<N;x++){const wx=X0+x*2,h=mtH(wx);if(h<B-MKS)continue;const sl=(mtH(wx+14)-mtH(wx-14))/28;
for(let y=0;y<N;y++){const e=B-y*2;if(e>h)continue;const dp=h-e;
// big faces lit from the left, cracks and ledges on top
const rg=q=>1-Math.abs(q*2-1),hf=(X,E)=>rg(pn2(X/170+E/300,E/260,954))*1.5+rg(pn2(X/64-E/150,E/110,961))*.8+rg(pn2(X/24+E/80,E/46,962))*.34,n1=hf(wx,e),n2=hf(wx-8,e+7),f=pn2(wx/23,e/11+wx/60,955),g2=pn2(wx/7,e/5,956);let v=.45+clamp((n1-n2)*1.7,-.42,.42)+(f-.5)*.12+(g2-.5)*.1+(dp<8?.2:0)+clamp(sl,-1.5,1.5)*.05;if(f<.2)v-=.1;
const sn=clamp((e-1150)/1500,0,1),C=sn>0&&(n1-n2)*2.2+(f-.5)*.5+(dp<30?.4:0)+sn*.98+(g2-.5)*.3>.76?MKW[clamp(Math.floor((v-.1)*4.6),0,3)]:MKP[clamp(Math.floor(v*7+((x+y)&1?.1:-.1)),0,6)];const k=(y*N+x)*4;D[k]=C[0];D[k+1]=C[1];D[k+2]=C[2];D[k+3]=255}}
const s=layer(N,N,q2=>q2.putImageData(im,0,0));c.imageSmoothingEnabled=false;c.drawImage(s,0,0,MKS,MKS);
// pines up to the tree line
for(let x=X0-40-((X0-40-HX0)%13);x<X0+MKS+40;x+=13){const u=x-HX0,h=mtH(x);if(h<14)continue;for(let k=0;k<4;k++){if(hsh(u,k,957)%5>2)continue;const e=k?hsh(u,k,958)%Math.max(8,Math.min(h,900)|0):h-3;if(e>1000||e>h-(k?6:0)||e<30&&k||hsh(u,k,959)%900<e-120)continue;const y=B-e;if(y<-10||y>MKS+70)continue;pine(c,x-X0,Math.round(y)+4,18+hsh(u,k,960)%22,e>520?'#2a4456':'#29485a','#1e3648',e>620)}}});
MKC.set(key,q);if(MKC.size>14)MKC.delete(MKC.keys().next().value);return q}
//@ drawMts s6mavg
function drawMts(lo=0){const G=GY*T,V=VWz;if(lo){const y=G-lo-camY;if(y<0)return;g.save();g.beginPath();g.rect(0,0,V,y);g.clip()}for(const m of MTT){const x0=HX1-m.b,x1=HX1-m.a;if(x1<camX||x0>camX+V)continue;const e0=Math.max(lo,G-camY-VHz),e1=Math.min(m.top+20,G-camY);if(e1<0)continue;
for(let i=Math.floor((Math.max(camX,x0)-HX0)/MKS);i*MKS+HX0<Math.min(camX+V,x1);i++)for(let j=Math.floor(e0/MKS);j*MKS<e1;j++){let hi=0;for(let q=0;q<=MKS;q+=32)hi=Math.max(hi,mtH(HX0+i*MKS+q));if(hi<j*MKS-30)continue;g.drawImage(mtChunk(i,j),Math.round(HX0+i*MKS-camX),G+10-(j+1)*MKS-camY)}}if(lo)g.restore()}
//@ hwGround 1urf6qd
function hwGround(){const G=GY*T,V=VWz,sy=HCY-camY;R(g,0,G+18-camY,V,VHz,'#151a2c');
drawMts();
for(let i=Math.max(0,Math.floor((camX-HX0)/HCW));i*HCW+HX0<camX+V&&i*HCW<HWL;i++)g.drawImage(hwChunk(i),Math.round(HX0+i*HCW-camX),sy);
for(const s of hwSigns())if(vis2(s.x,G-60,140))drawSign(s)}
//@ drawRail xoarr0
function drawRail(){const cv=drawRail.c||(drawRail.c=layer(480,12,c=>{for(let x=0;x<480;x+=24){R(c,x+10,4,3,8,'#4a5074')}R(c,0,1,480,2,'#d4daf4');R(c,0,3,480,1,'#6a7096');R(c,0,4,480,2,'#aab0d0');R(c,0,6,480,1,'#4a5074');for(let x=0;x<480;x+=48){R(c,x+11,2,2,2,'#ffb03a')}})),y=RT0+25-11-camY;for(let x=Math.floor(camX/480)*480;x<camX+VWz;x+=480)g.drawImage(cv,x-camX,y)}
//@ SGC 1r8432o
const SGC=new Map();
//@ signCv y08t8o
function signCv(key,w,h,fn){let q=SGC.get(key);if(!q){q=layer(w,h,fn);SGC.set(key,q)}return q}
//@ hwDir 1vtk2p7
const hwDir=()=>pl.trn&&pl.trn.rp?pl.trn.rp.dir:CAR.dir;
//@ hwSigns 17nohch
function hwSigns(){const L=[],d=hwDir();for(const e of HEX){const gx=goreX(e,d),n=SEC[e.s].n;for(const [m,q] of [[1000,8000],[500,4000]])L.push({x:gx-d*q,k:'big',a:n,b:m+' M',d});L.push({x:gx-d*(EXL-160),k:'big',a:n,b:'EXIT',ar:1,d});L.push({x:gx+d*30,k:'gore',a:'EXIT',d});for(const [n2,q] of [[3,1500],[2,1000],[1,500]])L.push({x:gx-d*q,k:'bar',n:n2,d});L.push({x:joinX(e,d)+d*(MGL+500),k:'lim'})}
L.push({x:d<0?HX1-700:HX0+700,k:'lim'},{x:HX1-26000,k:'lim'},{x:d<0?HX0+4000:HX1-4000,k:'big',a:d<0?'Sion':'Genève',b:'500 M',d},{x:d<0?HX0+900:HX1-900,k:'big',a:d<0?'Sion':'Genève',b:'END OF HIGHWAY',d});L.push({x:d<0?HX1-1500:HX0+1500,k:'list',d});return L}
//@ drawSign 9wt7z7
function drawSign(s){const X=Math.round(s.x-camX),G=GY*T-camY;let q;
const face=(c,x,y,w,h)=>{R(c,x,y,w,h,'#dfe8ff');R(c,x+1,y+1,w-2,h-2,'#0d6a44');R(c,x+2,y+2,w-4,h-4,'#0f7a4e')};
if(s.k==='big'){const w=Math.max(pfw(s.a,2),pfw(s.b,2))+(s.ar?34:16),h=36;q=signCv('b'+s.a+s.b+s.d+(s.ar||0),w,h,c=>{face(c,0,0,w,h);const o=s.ar&&s.d<0?26:8;ptxt(c,s.a,o,6,'#ffffff',2);ptxt(c,s.b,o,21,'#d8ffe8',2);if(s.ar){const x=s.d<0?6:w-22,v=s.d<0?1:-1;for(let i=0;i<13;i++){R(c,x+(v>0?i:15-i),(s.d<0?9:24)+(s.d<0?i:-i),3,3,'#ffffff')}R(c,x+(v>0?0:7),s.d<0?8:25,10,3,'#ffffff');R(c,x+(v>0?0:14),s.d<0?8:18,3,10,'#ffffff')}});
R(g,X-1,G-54,4,60,'#5a6088');R(g,X-1,G-54,1,60,'#8a92bc');R(g,X-(w>>1),G-92,w,2,'#5a6088');g.drawImage(q,X-(w>>1),G-90);R(g,X-(w>>1),G-54,w,1,'#2affa0')}
else if(s.k==='gore'){const w=pfw('EXIT',2)+22;q=signCv('g'+s.d,w,20,c=>{face(c,0,0,w,20);ptxt(c,'EXIT',s.d<0?18:5,6,'#ffffff',2);const x=s.d<0?4:w-13;for(let i=0;i<8;i++)R(c,s.d<0?x+i:x+8-i,s.d<0?5+i:13-i,2,2,'#ffffff')});const y=s.d<0?G-22:G-22;R(g,X-1,y+18,3,16,'#5a6088');g.drawImage(q,X-(w>>1),y)}
else if(s.k==='bar'){R(g,X-4,G-26,9,30,'#dfe8ff');R(g,X-3,G-25,7,28,'#0f7a4e');for(let i=0;i<s.n;i++)for(let k=0;k<5;k++)R(g,X-2+(s.d<0?k:4-k),G-21+i*7+k,1,2,'#ffffff')}
else if(s.k==='lim'){R(g,X-1,G-36,2,42,'#8a92bc');disc(g,X,G-46,13,'#e02a3a');disc(g,X,G-46,10,'#ffffff');ptxt(g,'120',X-(pfw('120')>>1),G-48,'#14141e')}
else if(s.k==='list'){const N=(s.d<0?HEX:[...HEX].reverse()).map(e=>[SEC[e.s].n,s.d<0?e.d:HWL-e.d]).concat([[s.d<0?'Sion':'Genève',HWL]]);q=signCv('l'+s.d,150,62,c=>{face(c,0,0,150,62);R(c,6,5,18,9,'#d02a3a');ptxt(c,'A9',10,7,'#ffffff');N.forEach(([n,d],i)=>{ptxt(c,n,30,7+i*13,'#ffffff');const k=(d/8000).toFixed(1)+' KM';ptxt(c,k,144-pfw(k),7+i*13,'#d8ffe8')})});R(g,X-50,G-40,3,46,'#5a6088');R(g,X+48,G-40,3,46,'#5a6088');g.drawImage(q,X-75,G-100)}}
//@ hwFront 1kduh66
function hwFront(){if(curSec!==HWS2||inside)return;for(const e of HEX){const X=Math.round(e.cx-camX);if(X<-90||X>VWz+90)continue;const cv=signCv('ov',112,190,c=>{const w=84,x=14;R(c,x-4,150,10,40,'#4a4868');R(c,x+w-6,150,10,40,'#3c3a58');R(c,x-4,150,2,40,'#6a6888');
for(let y=20;y<142;y++)R(c,x,y,w,1,'#1f2038');for(let y=24;y<138;y+=20)R(c,x+(w>>1)-1,y,2,10,'#ffcc30');R(c,x+4,20,1,122,'#c8cef0');R(c,x+w-5,20,1,122,'#c8cef0');for(const q of [x-5,x+w-2]){R(c,q,14,7,130,'#5c5a7c');R(c,q,14,2,130,'#8a88aa');R(c,q+6,14,1,130,'#34324e');for(let y=20;y<140;y+=16)R(c,q+2,y,3,3,'#38e8ff')}
R(c,x-5,142,w+10,12,'#6a688a');R(c,x-5,142,w+10,2,'#a8a6c8');R(c,x-5,152,w+10,2,'#34324e');R(c,x+4,146,w-8,1,'#ff3fb4')});g.drawImage(cv,X-56,GY*T-camY-92);const n=SEC[e.s].n;ptxt(g,n,X-(pfw(n)>>1),GY*T-camY+56,'#ffffff')}}
//@ FALLS zezopg
const FALLS=[182,492,786].map(u=>MT1*T-u*T),WCH=new Map(),WCW=512;
//@ RWC 5z16mr
const RWC=['#24161c','#36212a','#4b2c30','#643a35','#7f4a3c','#9a5c46','#b87656','#d69a70'];
//@ bigTree 1dzsjms
function bigTree(w,h,sd,o={}){const W=Math.round(w*2.3)+70,cx=W>>1,pal=(o.pal||RWC).map(hexA);return layer(W,h,(c)=>{const im=c.createImageData(W,h),D=im.data,hollow=o.hollow;
for(let y=0;y<h;y++){const e=h-y,hw=w/2*(1-.34*e/h)+w*.34*Math.exp(-e/20)+w*.13*Math.exp(-e/85),lean=(pn2(e/160,sd,sd+3)-.5)*w*.12*Math.min(1,e/140);
for(let x=Math.max(0,Math.floor(cx+lean-hw));x<=Math.min(W-1,cx+lean+hw);x++){const u=(x-cx-lean)/hw,th=Math.asin(clamp(u,-1,1)),q=th*w/9+(pn2(y/38,th*2+9,sd)-.5)*1.6,fr=q-Math.floor(q),rid=Math.abs(fr-.5)*2,n=pn2(q*.7+40,y/30,sd+1),br=pn2(x/2,y/13,sd+2);
let v=.60-.44*u-(u>.62?(u-.62)*.7:0)+(u<-.9?-.16:0)-(rid>.72?.24*(1+n*.5):0)+(n-.5)*.26+(br-.5)*.13;if(e<26)v-=(26-e)/26*.2;
if(hollow){const dx=(x-cx-hollow*w*.12)/(w*.2),dy=e/74;if(dx*dx+dy*dy<1)v=dx*dx+dy*dy<.72?-.1:v-.3}
let k=clamp(Math.floor(v*7.2+((x+y)&1?.22:-.22)),0,7),C=pal[k];const i=(y*W+x)*4;let r=C[0],gg=C[1],b=C[2];if(e<120&&u>.05&&pn2(x/9,y/9,sd+5)>.42+e/260){const m2=[[38,56,42],[56,82,50],[78,110,60]][clamp(k>>1,0,2)];r=m2[0];gg=m2[1];b=m2[2]}
D[i]=r;D[i+1]=gg;D[i+2]=b;D[i+3]=255}}c.putImageData(im,0,0);
// branches and needle sprays, only high up
const lf=o.leaf||['#1f3a34','#2c5040','#3f6a48','#5f8a56'];for(let i=0;i<46;i++){const e=h-(hsh(i,sd,821)%Math.round(h*.36))-6,y=h-e,s=hsh(i,sd,822)%2?1:-1,l=26+hsh(i,sd,823)%(Math.round(w*.55)+20),x0=cx+s*w*.3;for(let q=0;q<l;q+=2){const yy=y+q*q/(l*2.4);R(c,Math.round(x0+s*q),Math.round(yy),2,2,'#2c1c20');const r=3+hsh(i,q,824)%6;R(c,Math.round(x0+s*q-r),Math.round(yy)-2,r*2,3,lf[hsh(i,q,825)%3]);if(q%6===0)R(c,Math.round(x0+s*q-r+1),Math.round(yy)-3,r,1,lf[3])}}})}
//@ rowTree 17g5k6p
function rowTree(c,x,yb,w,P,sd,W){for(const X of [x,x-W,x+W]){if(X<-w*2||X>W+w*2)continue;for(let y=0;y<yb;y+=2){const e=yb-y,hw=w/2*(1-.3*e/yb)+w*.3*Math.exp(-e/(w*.35))+w*.08*Math.exp(-e/70),l=Math.round(X-hw),z=Math.max(2,Math.round(hw*2));R(c,l,y,z,2,P[1]);R(c,l+Math.round(z*.12),y,Math.max(1,Math.round(z*.26)),2,P[2]);R(c,l+Math.round(z*.6),y,Math.round(z*.4),2,P[0]);if(w>24){for(let k=0;k<w/8;k++){const u=clamp((k+.5)/(w/8|0||1)+(pn2(y/44,k*3.1,sd)-.5)*.13,.05,.93);if(pn2(y/26,k*2.3+7,sd+1)>.4)R(c,Math.round(l+z*u),y,w>50?2:1,2,k%2?P[0]:P[3])}}}
for(let i=0;i<(w>24?9:4);i++){const y=hsh(i,sd,831)%Math.round(yb*.34),s=i%2?1:-1,l=12+hsh(i,sd,832)%Math.round(w*.6+16);for(let q=0;q<l;q+=3){const r=2+hsh(i,q,833)%5;R(c,Math.round(X+s*(w*.32+q)-r),Math.round(y+q*q/(l*2.2)),r*2,2,P[4])}}}}
//@ fern 8g3w62
function fern(c,x,y,h,a,b){for(let k=-3;k<=3;k++){const n=Math.round(h*(1-Math.abs(k)*.1));for(let i=0;i<n;i++){const u=i/n,X=x+k*u*h*.36,Y=y-Math.sin(u*2.1)*h*.78+Math.abs(k)*u*u*h*.2;R(c,Math.round(X),Math.round(Y),1,1,u>.55?b:a);if(i%2)R(c,Math.round(X+(k<0?-1:1)),Math.round(Y+1),1,1,a)}}}
//@ WLA 1frajq7
let WLA=null;
//@ mkWild 1danbg2
function mkWild(){if(WLA)return;const W1=1100,W2=1300,W3=1500,H=560,gl=(x,W,n,a,sd)=>H-84-a*pn1(((x%W)+W)%W,W,n,sd);
const mk=(W,sd,ws,P,gc,n,a,fe)=>layer(W,H,(c)=>{const L=ws.map((w,i)=>[(i+.15+(hsh(i,sd,841)%70)/100)*W/ws.length,w]);for(const [x,w] of L)rowTree(c,Math.round(x),Math.round(gl(x,W,n,a,sd))+6,w,P,sd*31+(x|0),W);
for(let x=0;x<W;x+=2){const y=Math.round(gl(x,W,n,a,sd));R(c,x,y,2,H-y,gc[0]);R(c,x,y,2,2+hsh(x,sd,842)%3,gc[1]);for(let k=0;k<4;k++)R(c,x,y+5+hsh(x,k,843)%74,2,1,k%2?gc[1]:gc[2])}
for(let i=0;i<fe;i++){const x=hsh(i,sd,844)%W,y=gl(x,W,n,a,sd)+hsh(i,sd,845)%46;fern(c,x,Math.round(y)+3,7+hsh(i,sd,846)%Math.round(5+w3(sd)),gc[2],gc[1])}}),w3=sd=>sd===3?9:4;
WLA={L1:mk(W1,1,[16,22,13,26,17,20,14,28,18,15,24,19,13,21],['#8d9c8c','#9aa996','#a8b6a0','#8f9d8c','#8fa890'],['#93aa92','#a3b89c','#869e8a'],6,30,0),
L2:mk(W2,2,[38,52,30,60,42,34,56,46,36],['#5f6460','#76746a','#8c8576','#605f5b','#6a8a72'],['#6a8670','#7f9c7a','#5b7664'],5,34,46),
L3:mk(W3,3,[84,62,102,74,92,66],['#3f3438','#5c4540','#7a5a4a','#46363a','#476850'],['#46604e','#5f7f58','#3a5044'],4,30,80),
T:[bigTree(104,640,11),bigTree(138,660,12,{hollow:1}),bigTree(86,620,13),bigTree(122,650,14),bigTree(158,660,15),bigTree(112,640,16,{hollow:-1})],
// a shaft of light: soft across, bright at the top, gone near the ground
S:['255,226,160','255,170,130','150,180,255'].map(q=>layer(64,128,c=>{for(let x=0;x<64;x++){const a=Math.pow(Math.sin((x+.5)/64*Math.PI),1.6)*(.8+.2*Math.sin(x*.9));for(let y=0;y<128;y++){const v=a*(y<70?1:1-(y-70)/58*.72);c.fillStyle='rgba('+q+','+v.toFixed(3)+')';c.fillRect(x,y,1,1)}}}))}}
//@ WTR od0rch
const WTR=[];
//@ WSH mdtt8s
const WSH=[];
//@ shCol gp1ajn
const shCol=()=>DAYK<.35?2:DUSK>.35?1:0,shA=()=>(.24+.76*clamp(DAYK*1.25,0,1))*(1-STM.k*.6)*(curSec===24?1-.9*FDL(camX+VWz/2):1);
//@ wildF 1jmdc26
function wildF(W,H){mkWild();const h=GHs(camX+W/2),B=(f,up)=>Math.round(GY*T-(h*f+165*(1-f))-up-camY),b1=B(.55,46),top=b1-470,x0=FO0*T;
{const y0=Math.max(0,top),gr=g.createLinearGradient(0,top,0,b1+20);gr.addColorStop(0,'rgba(120,150,120,0)');gr.addColorStop(.16,'rgba(150,180,140,.9)');gr.addColorStop(.5,'#dfe6b4');gr.addColorStop(.8,'#c3d6ae');gr.addColorStop(1,'#9fbfa4');g.fillStyle=gr;g.fillRect(0,y0,W,Math.max(0,H-y0))}
const row=(cv,f,b,c,hz,a)=>{wrapLay(cv,f,b+84,x0,W);if(b+84<H)R(g,0,b+84,W,H-b-84,c);haze(b+30,150,hz,a,W,H)};
row(WLA.L1,.16,b1,'#8aa28e','214,226,176',.5);shafts(W,H,.3,.5,1.6);row(WLA.L2,.36,B(.72,30),'#5f7a68','176,200,160',.42);shafts(W,H,.55,.42,1.25);row(WLA.L3,.62,B(.87,16),'#3d5447','110,140,120',.3)}
//@ shafts 1k5qjtu
function shafts(W,H,f,al,sc){const c=WLA.S[shCol()],A=shA()*al;g.globalCompositeOperation='screen';const n=5,sp=210*sc;let i0=Math.floor(camX*f/sp)-2;for(let i=i0;i<i0+W/sp+5;i++){const x=i*sp+hsh(i,f*100|0,853)%90-camX*f,w=(26+hsh(i,f*100|0,854)%50)*sc;g.globalAlpha=A*(.55+.3*Math.sin(t*.35+i*1.7));g.save();g.transform(1,0,-.42,1,x+H*.42,0);g.drawImage(c,0,-10,w,H*.95);g.restore()}g.globalAlpha=1;g.globalCompositeOperation='source-over'}
//@ wildM 184b7mx
function wildM(W,H){mkAlps();const h=GHs(camX+W/2),gs=GY*T-h-camY,S0=MT0*T,yb=(f,b,d)=>Math.round(150+(gs-150)*f+h*d)-b;let b=yb(.3,8,.05);wrapLay(ALP.A,.014,b,S0-900,W);haze(b,46,'150,130,200',.3+.12*DAYK,W,H);b=yb(.46,2,.12);wrapLay(ALP.B,.05,b,S0-300,W);haze(b,40,'104,100,172',.42,W,H);
b=yb(.7,0,.2);wrapLay(ALP.C,.14,b,S0,W);R(g,0,b,W,Math.max(0,H-b),'#1d3550');haze(b+10,44,'120,126,190',.34,W,H);b=yb(.92,-8,.2);wrapLay(ALP.D,.42,b,S0,W);if(b<H)R(g,0,b,W,H-b,'#152434')}
//@ wChunk wsjupq
function wChunk(i){let q=WCH.get(i);if(q){WCH.delete(i);WCH.set(i,q);return q}const X0=NX0+i*WCW,X1=X0+WCW,F=X0>=FO0*T-WCW+64;let lo=1e9,hi=-1e9;for(let x=X0-40;x<=X1+40;x+=8){const y=GY*T-GH(x);lo=Math.min(lo,y);hi=Math.max(hi,y)}lo=Math.floor(lo)-(F?70:170);hi=Math.ceil(hi)+(F?210:300);
const c=layer(WCW,hi-lo,c=>{c.translate(-X0,-lo);(F?forCols:mtnCols)(c,X0,X1,hi)});q={c,y:lo};WCH.set(i,q);if(WCH.size>9)WCH.delete(WCH.keys().next().value);return q}
//@ LFP dmjd9o
const LFP=[['#16291f','#234232','#33603c','#4d8449','#79ab5a'],['#14272a','#1d3f3c','#2b5c4c','#43805c','#74a870'],['#1e2a1a','#374a22','#56692c','#7a8c3a','#a6b052']];
//@ GSP 10z638h
let GSP=null;
//@ mkGreen b53i3q
function mkGreen(){if(GSP)return;const leafy=(c,x,y,rx,ry,P,sd,n)=>{for(let i=0;i<n;i++){const a=hsh(i,sd,971)%628/100,q=Math.sqrt((hsh(i,sd,972)%100)/100),X=x+Math.cos(a)*rx*q,Y=y+Math.sin(a)*ry*q,l=clamp(.5-(Y-y)/ry*.38-(X-x)/rx*.24+(hsh(i,sd,973)%40-20)/100,0,.99),k=l*5|0;const w=2+hsh(i,sd,974)%3;R(c,Math.round(X),Math.round(Y),w,2,P[k]);if(k>2&&i%3===0)R(c,Math.round(X),Math.round(Y)-1,w-1,1,P[Math.min(4,k+1)])}};
const bush=(k)=>{const W=[46,62,54,78,58,70][k],H=[26,30,34,38,28,33][k],P=LFP[k%3];return layer(W,H,c=>{for(let i=0;i<7;i++)seg(c,W/2+(i-3)*2,H,W/2+(i-3)*W*.13,H*.35,1,'#2a1e20');const n=5+k%3;for(let i=0;i<n;i++){const u=(i+.5)/n,x=5+u*(W-10),h=H*(.5+.42*Math.sin(u*Math.PI))*(.8+(hsh(i,k,975)%40)/100);disc(c,Math.round(x),Math.round(H-h*.5),Math.round(h*.42),P[0]);leafy(c,x,H-h*.52,W/n*.95,h*.5,P,k*20+i,58)}
for(let i=0;i<14;i++){const x=hsh(i,k,976)%W;R(c,x,H-2-hsh(i,k,977)%5,1,5,P[1+i%3])}if(k===2||k===5)for(let i=0;i<9;i++)R(c,5+hsh(i,k,978)%(W-10),8+hsh(i,k,979)%(H-14),2,2,i%3?'#c0344a':'#ff7a6a');if(k===3)for(let i=0;i<7;i++){const x=6+hsh(i,k,978)%(W-12),y=6+hsh(i,k,979)%(H-16);R(c,x-1,y,3,1,'#e8e0f4');R(c,x,y-1,1,3,'#e8e0f4')}})};
// a sword fern: long arched fronds
const swf=(k)=>{const W=70,H=36,P=LFP[k%2];return layer(W,H,c=>{for(let q=-5;q<=5;q++){const l=34-Math.abs(q)*1.2,dx=q*6.4,top=H-30+Math.abs(q)*3.2;for(let i=0;i<l;i++){const u=i/l,X=W/2+dx*u*1.05,Y=H-1-(H-top)*Math.sin(u*2.1)/.96;const w=Math.max(1,Math.round(4*(1-u)*(u<.12?.3:1)));R(c,Math.round(X-w),Math.round(Y),w*2,1,P[(i%2?1:2)+(q<0?1:0)]);R(c,Math.round(X),Math.round(Y),1,1,P[4])}}})};
// young trees and vine maples under the giants
const sap=(k)=>{const H=[92,130,168,112,196,146][k],W=[64,84,110,96,124,104][k],P=LFP[[0,1,0,2,1,0][k]],con=k===1||k===4;return layer(W,H,c=>{const lean=(k%2?1:-1)*(con?3:10),bx=W/2-lean/2;for(let y=0;y<H;y++){const u=1-y/H,x=bx+lean*u*u+Math.sin(u*5+k)*(con?0:2),w=Math.max(1,Math.round((1-u*.75)*(con?5:4)));R(c,Math.round(x-w/2),y,w,1,'#33242a');R(c,Math.round(x-w/2),y,1,1,'#5a4040')}
if(con){for(let i=0,y=5;y<H*.84;i++){const u=y/H;for(const s of [-1,1]){const z=hsh(i,s+2,980);if(z%6===0&&u>.2)continue;const l=(7+W*.4*u)*(.55+(z>>3)%50/100),x0=bx+lean*(1-u)*(1-u),dr=.22+(z>>8)%20/100;for(let q=0;q<l;q+=1){const x=x0+s*q,Y=y+q*dr+q*q*.004,w=Math.max(1,Math.round((1-q/l)*5*Math.min(1,q/4+.3)));R(c,Math.round(x),Math.round(Y),1,1,'#33242a');if(hsh(q,i,977)%5)R(c,Math.round(x),Math.round(Y)-(q%3?0:1),2,w,P[(hsh(q,i,978)%3)+(s<0&&q%2?1:0)]);if(q%4===1)R(c,Math.round(x),Math.round(Y)-1,2,1,P[s<0?4:3])}}y+=6+hsh(i,k,979)%6}}
else for(let i=0;i<9;i++){const u=.42+.56*i/8,s=i%2?1:-1,l=W*(.16+.2*Math.sin(i*1.7+k)**2),x0=bx+lean*u*u,y0=H*(1-u),x1=clamp(x0+s*l,14,W-16),y1=Math.max(10,y0-8);seg(c,x0,y0,x1,y1,1,'#3a2a2e');leafy(c,x1,y1,15,8,P,k*31+i,52);leafy(c,(x0+x1)/2,(y0+y1)/2-3,11,6,P,k*31+i+15,26)}})};
GSP={b:[0,1,2,3,4,5].map(bush),f:[0,1].map(swf),s:[0,1,2,3,4,5].map(sap)};GSP.b.push(...GSP.f);
// the same shapes, darker, for the plants closest to the eye
GSP.d=[1,3,6,7,5].map(k=>{const s=GSP.b[k];return layer(s.width,s.height,c=>{c.drawImage(s,0,0);c.globalCompositeOperation='source-atop';c.fillStyle='rgba(8,18,20,.55)';c.fillRect(0,0,s.width,s.height)})})}
//@ nearCrk ri60ku
const nearCrk=(x,m)=>CRK.some(c=>Math.abs(x-c.x)<c.h+m);
//@ BSH 1w8rpeb
const BSH=[],USL=[],FFR=[],VIN=[],LOGS=[],MUSH=[];
//@ sprAt 1nuownb
function sprAt(s,x,y,f){if(f){g.save();g.translate(x,0);g.scale(-1,1);g.drawImage(s,-(s.width>>1),y);g.restore()}else g.drawImage(s,x-(s.width>>1),y)}
//@ underTrees htfr2l
function underTrees(){mkGreen();for(const q of USL){const s=GSP.s[q.k];if(q.x<camX-70||q.x>camX+VWz+70)continue;sprAt(s,Math.round(q.x-camX),Math.round(GY*T-GH(q.x)+5-q.d-camY)-s.height,q.f)}
for(const q of VIN){if(q.x<camX-10||q.x>camX+VWz+10)continue;const y0=Math.round(GY*T-GH(q.x)-camY)-250;for(let i=0;i<250-q.l;i+=3){const w=Math.sin(t*.7+q.p+i*.012)*i*.018,X=Math.round(q.x-camX+w);R(g,X,y0+i,1,3,'#24382a');if(i%9===q.k*3)R(g,X-2+(i%2)*2,y0+i,3,2,i%4?'#3f6a40':'#5a8a4a')}}}
//@ drawBush 5g90re
function drawBush(q){const s=GSP.b[q.k],rs=q.s>0?Math.round(Math.sin(t*34)*Math.min(2,q.s*3)):0,y=Math.round(GY*T-GH(q.x)+q.dz-camY),x=Math.round(q.x-camX);g.globalAlpha=.3;R(g,x-(s.width>>1)+4,y-2,s.width-8,3,'#000');g.globalAlpha=1;sprAt(s,x+rs,y-s.height+2,q.f)}
//@ frontGreen 1u4fy0s
function frontGreen(){mkGreen();for(const q of FFR){const s=GSP.d[q.k];if(q.x<camX-50||q.x>camX+VWz+50)continue;sprAt(s,Math.round(q.x-camX),Math.round(GY*T-GH(q.x)+q.d-camY)-s.height,q.f)}}
//@ mush 2mfki7
function mush(c,q){const y=gyA(q.x)+q.dz;for(let i=0;i<q.n;i++){const x=q.x-8+hsh(q.i,i,988)%17,h=3+hsh(q.i,i,989)%5;R(c,x,y-h,1,h,'#c8d4d0');R(c,x-2,y-h-1,5,2,shade(q.c,-50));R(c,x-1,y-h-2,3,1,q.c);R(c,x-2,y-h,5,1,q.c)}}
//@ logArt gflnsk
function logArt(c,q){for(let i=0;i<q.w;i+=2){const x=q.x-q.w/2+i,y=gyA(x)+3,r=Math.round(q.r*(1-.18*i/q.w)+(hsh(i>>2,q.i,990)%3));for(let k=0;k<r*2;k+=2){const v=k/(r*2);R(c,x,y-r*2+k,2,2,v<.16?(hsh(i,k,991)%3?'#4d7044':'#6a9450'):v<.3?'#57704a':v<.55?(((i>>1)+k)%7<2?'#4a2f30':'#6d4740'):v<.8?'#4f3334':'#2e1f26')}}
const e=q.x+q.w/2,y=gyA(e)+3-q.r;disc(c,Math.round(e),Math.round(y),q.r,'#3a2529');disc(c,Math.round(e),Math.round(y),q.r-2,'#8a5c46');disc(c,Math.round(e),Math.round(y),q.r-5,'#a87656');disc(c,Math.round(e),Math.round(y),Math.max(1,q.r-8),'#6d4438');for(let i=0;i<5;i++)fern(c,q.x-q.w/2+14+hsh(q.i,i,992)%(q.w-30),gyA(q.x)+4-q.r*2,8+hsh(q.i,i,993)%7,'#33563a','#6a9a52')}
//@ forCols 1h4v2gf
function forCols(c,X0,X1,hi){const out=x=>x>FO1*T||x<FO0*T-32||!dryX(x);for(let x=X0;x<X1;x+=2){const y=gyA(x),h=k=>hsh(x>>1,k,861);if(x<FO0*T-32||x>FO1*T+40)continue;const u=FU(x),gr=GRN(x),pk=clamp((800-u)/110,0,1);
// the floor: moss and needles, green taking over the further in, a worn path that fades out where nobody walks any more
R(c,x,y,2,hi-y,'#26332a');R(c,x,y-1-h(1)%3,2,5,h(2)%3?'#4d6a40':'#6a8a4c');for(let k=0;k<50;k+=2){const pt=k>12+3*Math.sin(x/33)&&k<33+4*Math.sin(x/47+1)&&hsh(x>>1,k,963)%100<pk*100,v=hsh(x>>1,k>>1,862)%9,m2=pn2(x/41,k/9+x/130,964)+(h(k+60)%30-15)/100<.16+gr*.66;let q=pt?(v<2?'#8d6750':v<6?'#7d5843':'#6f4d3c'):m2?(v<2?'#5c7f48':v<5?'#46683e':v<7?'#3a5836':'#2f4a32'):(v<2?'#6a4438':v<6?'#573830':'#4a302b');if(k<5&&v>4)q='#4d6a40';if(k>42&&v>3)q='#33402f';R(c,x,y+3+k,2,2,q)}
for(let k=0;k<14;k++){const yy=y+50+h(k+30)%150,w=(yy-y-50)/150;R(c,x,yy,2,2+k%2,w<.12?(k%2&&gr<.5?'#573830':'#4a5a38'):w<.35?(k%2?'#4a6440':'#3a5036'):w<.7?(k%2?'#32452f':'#2c3d30'):'#223028')}
// blades of grass
if(h(11)%100<gr*70){const d=h(12)%48,l=3+h(13)%6;if(!(d>12&&d<34&&pk>.5))for(let i=0;i<l;i++)R(c,x+(i>l/2?(h(14)%3-1):0),y+4+d-i,1,1,i>l*.6?'#86b05a':'#4c7440')}}
for(const q of LOGS)if(q.x>X0-160&&q.x<X1+160)logArt(c,q);
const gm=GRN((X0+X1)/2),rnd=(n,a,f)=>{for(let i=0;i<n;i++)f(i,X0+8+hsh(X0,i,a)%(WCW-16))};
rnd(150,863,(i,x)=>{if(out(x))return;const y=gyA(x)+6+hsh(X0,i,864)%42;R(c,x,y,2+i%3,1,i%4?'#94694c':'#b08a5c');if(i%11===0){R(c,x,y-1,3,2,'#6f6c6c');R(c,x,y-1,2,1,'#96928e')}});
// twigs, clover, ferns on the back edge, small ones between, big ones on the slope below
rnd(9,994,(i,x)=>{if(out(x))return;const y=gyA(x)+8+hsh(X0,i,995)%38;seg(c,x,y,x+8+i%7,y-2+i%4,1,'#3e2a26')});
rnd(26*gm+4|0,996,(i,x)=>{if(out(x))return;const y=gyA(x)+4+hsh(X0,i,997)%46;for(let k=0;k<5;k++){const a=hsh(i,k,998);R(c,x+a%9,y+(a>>5)%4,2,1,k%2?'#7ab05c':'#58904c')}});
rnd(22+46*gm|0,865,(i,x)=>{if(!out(x))fern(c,x,gyA(x)+2,9+hsh(X0,i,866)%(10+8*gm|0),'#3a5c3c','#6a9450')});
rnd(20*gm|0,999,(i,x)=>{if(out(x)||FU(x)<810&&i%2)return;fern(c,x,gyA(x)+12+hsh(X0,i,1001)%30,7+hsh(X0,i,1002)%7,'#31533a','#5f8c4e')});
rnd(20+26*gm|0,867,(i,x)=>{if(!out(x))fern(c,x,gyA(x)+66+hsh(X0,i,868)%50,18+hsh(X0,i,869)%16,'#2f4a36','#527a4a')});
for(const q of MUSH)if(q.x>X0-20&&q.x<X1+20)mush(c,q);
for(const q of CRK)if(q.x+q.h*1.3>X0-60&&q.x-q.h*1.3<X1+60)creekBed(c,q)}
//@ ckHW u3ppeq
const ckHW=(q,r,s)=>q.h*(.66+.4*clamp(r/150,-.05,1.3))+(pn2(r/19+40,s*3+q.h,900)-.5)*(12+r*.08);
//@ ckStep 1hqqlp0
const ckStep=(q,i)=>26+i*46+hsh(i,q.h,1003)%14,ckLine=(q,i,x)=>ckStep(q,i)+Math.round(7*Math.cos((x-q.x)/q.h*1.5)+2.5*Math.sin(x/9+i));
//@ ckStones 1ci1nak
function ckStones(q){if(q.st)return q.st;const L=[];for(let r=3,i=0;r<206;i++){for(const s of [1,2]){const k=hsh(r,s,1004);if(k%5)L.push({x:q.x+(s===1?-1:1)*(ckHW(q,r,s)+(k>>3)%9-3),r:r+(k>>5)%5,w:3+(k>>7)%5+r*.02,m:(k>>9)%3})}r+=8+hsh(r,q.h,1005)%8}
for(let i=0;i<4;i++)for(let k=0;k<q.h/13;k++){const h=hsh(i*40+k,q.h,1006);if(h%7<2)continue;const x=q.x+((h>>4)%200/100-1)*q.h*.92;L.push({x,r:ckLine(q,i,x)-1,w:2.5+(h>>9)%4+i*.4,m:(h>>12)%4,b:1})}
return q.st=L.sort((a,b)=>a.r-b.r)}
//@ rockAt 18liqmp
function rockAt(c,x,y,w,m,sd){const h=Math.max(2,Math.round(w*.72));for(let j=-h;j<=Math.round(h*.45);j++){const e=j<0?j/h:j/(h*.5),l=w*Math.sqrt(Math.max(0,1-e*e));for(let i=-Math.round(l);i<=l;i++){const v=.55-i/w*.34-e*.4+(hsh(x+i|0,j+sd,1007)%20-10)/90,k=v>.92?'#aeb0a8':v>.68?'#8a8d88':v>.44?'#676b6c':v>.2?'#484c52':'#2c3036';R(c,Math.round(x+i),Math.round(y+j),1,1,m&&e<-.25+(hsh(x+i|0,3,1008)%4)*.1&&m!==3?(i<0?'#7ba352':'#4f7a40'):k)}}}
//@ creekBed 1a5z2ot
function creekBed(c,q){const Y=gyA(q.x),n=q.h;for(let r=-3;r<215;r+=2){const a=q.x-ckHW(q,r,1),b=q.x+ckHW(q,r,2);let st=0;while(st<4&&r>ckStep(q,st)+4)st++;
for(let x=Math.round((a-20)/2)*2;x<b+20;x+=2){const e=Math.min(x-a,b-x),j=hsh(x>>1,r>>1,902),y=Y+r;
if(e<0){const w=7+7*pn2(x/15,r/17,1009);if(e<-w)continue;const p=hsh(x>>2,r>>2,1010)%9;R(c,x,y,2,2,e>-3?(j%3?'#3f3c36':'#524d42'):p<2?'#9a927e':p<4?'#7a7466':p<7?'#615b4f':'#4c483f');if(e<=-3&&j%19===0)R(c,x,y,2,1,'#c4bca4');continue}
// how far down the pool it is: deep in the middle, shallow just above a step
const s0=st<4?ckLine(q,st,x)-r:60,sp=st>0?r-ckLine(q,st-1,x):60,dp=clamp((e-3)/(n*.42),0,1)*clamp(s0/16,.15,1),v=pn2(x/13,r/5,901);
let k;if(sp>=0&&sp<3)k=j%4?'#dff6f0':'#a8d8d4';else if(sp>=3&&sp<9)k=(j%(sp|0)<2)?'#b8e4dc':'#5f9a9c';else if(s0>0&&s0<3)k=j%3?'#8fc4c0':'#74aaa8';
else if(dp<.3){const p=hsh(x>>2,(r+(x>>3)%2)>>2,1011)%8;k=p<2?'#8a8a6c':p<4?'#6f7a66':p<6?'#5d7468':'#4e6a64'}
else if(dp<.55)k=v>.58?'#4f8580':v<.34?'#39686a':'#437674';
else{const m=pn2(x/11,r/70+4,1012);k=m>.62?(v>.5?'#3a5a62':'#33505c'):m<.36?(v>.5?'#5a949c':'#4b828e'):v>.6?'#2f6a78':v<.3?'#1f4a5a':'#285a6a'}
if(e<3)k=j%3?'#6e8f86':'#9cc0b4';R(c,x,y,2,2,k);if(dp<.3&&j%17===0)R(c,x,y,2,1,'#b0ae8a')}}
for(const s of ckStones(q))rockAt(c,s.x,Y+s.r,s.w,s.m,s.r|0);
// boulders at the back, where the water comes through, then roots, reeds and ferns over the banks
for(let x=q.x-ckHW(q,0,1)-8,i=0;x<q.x+ckHW(q,0,2)+10;i++){const r=6+hsh(i,q.h,906)%8;if(i%3!==1)rockAt(c,Math.round(x),Y-2,r+1,1,i);x+=r*1.5+3}
for(let i=0;i<22;i++){const s=i%2,r=4+hsh(i,q.h,1013)%180,x=q.x+(s?1:-1)*(ckHW(q,r,s?2:1)+4+hsh(i,q.h,1014)%10),y=Y+r;if(i%5===0)for(let k=0;k<4;k++)seg(c,x+(s?6:-6),y-4,x-(s?1:-1)*(6+k*4),y+3+k*2,1,k%2?'#4a322e':'#6a4840');else if(i%3===0)for(let k=0;k<7;k++){const l=9+hsh(i,k,1015)%9;for(let j=0;j<l;j++)R(c,Math.round(x+k*1.6-5+(k-3)*j*j*.012),y-j,1,1,j>l*.7?'#a6bc68':'#55783f')}else fern(c,x,y,10+hsh(i,q.h,1016)%10,'#2f5238','#6a9a52')}
if(q.h>60&&q.h%4<2){const r0=62,L=q.h*1.15;for(let i=-L;i<L;i+=2){const x=q.x+i,y=Y+r0+i*.16,w=(8+Math.sin(i*.05)+(i>L-14?(i-L+14)*.12:0))*(i<-L+12?.72+.28*(i+L)/12:1);for(let k=0;k<w*2;k+=2){const v=k/(w*2);R(c,Math.round(x),Math.round(y-w*2+k),2,2,v<.22?(hsh(i|0,k,1017)%3?'#5a8248':'#7aa656'):v<.6?(((i|0)+k*3)%9<2?'#4a3230':'#735044'):v<.85?'#4a3232':'#2a1e24')}R(c,Math.round(x),Math.round(y),2,2,'#1c3c48')}
for(const [u,l] of [[-.5,9],[.1,13],[.55,7]]){const x=q.x+L*u,y=Y+r0+L*u*.16-14;seg(c,x,y,x+4,y-l,2,'#5a3e36');seg(c,x+4,y-l,x+8,y-l-3,1,'#7a5a4a')}{const x=q.x+L,y=Y+r0+L*.16-9;for(const [r,k] of [[10,'#33222a'],[8,'#8a5c46'],[6,'#a87656'],[4,'#8a5c46'],[2,'#5f3c34']])for(let j=-r;j<=r;j++)R(c,Math.round(x-Math.sqrt(r*r-j*j)*.55),Math.round(y+j),Math.max(1,Math.round(Math.sqrt(r*r-j*j)*1.1)),1,k)}
for(let i=0;i<5;i++)fern(c,q.x+(hsh(i,q.h,1021)%200/100-1)*L*.9,Y+r0-13+((hsh(i,q.h,1021)%200)/100-1)*L*.144,6+i%3*2,'#33563a','#6a9a52')}}
//@ creek e2bn6b
function creek(q){const Y=gyA(q.x)-camY,n=q.h,day=.45+.55*DAYK;
for(let i=0;i<n*1.1;i++){const h=hsh(i,n,1018),s=((h%200)/100-1)*.94,sp=15+(h>>8)%16,r=((h>>4)%210+t*sp)%210,x=q.x+s*ckHW(q,r,s<0?1:2)+Math.sin(r/13+i)*2,y=Math.round(Y+r);if(y<0||y>VHz)continue;const l=2+(h>>6)%4;g.globalAlpha=(.16+.24*((h>>10)%3)/2)*day;R(g,Math.round(x-camX),y,(h>>12)%3?1:2,l,(h>>7)%3?'#9ad4d8':'#e4fbf8')}
for(let i=0;i<4;i++){const r=ckStep(q,i),a=q.x-ckHW(q,r,1)+4,b=q.x+ckHW(q,r,2)-4;for(let k=0;k<(b-a)/4;k++){const h=hsh(k+(t*11|0)*7,i+n,1019),x=a+(h%1000)/1000*(b-a),y=Y+ckLine(q,i,x)+(h>>10)%7;if(y<0||y>VHz)continue;g.globalAlpha=.75*day;R(g,Math.round(x-camX),Math.round(y),1+(h>>5)%3,1,'#f4fffc')}
if(i<3&&Math.random()<.02)P.push({x:a+Math.random()*(b-a),y:Y+camY+r+4,vx:(Math.random()-.5)*6,vy:-8,g:0,l:1.1,m:1.1,s0:2,s1:6,c:'#d8f0ec',a:.12})}
for(const s of ckStones(q))if(s.b||s.w>6){const f=(t*.8+s.x*.13)%1,y=Y+s.r+2+f*5;if(y<0||y>VHz)continue;g.globalAlpha=(1-f)*.5*day;const w=s.w+f*4;R(g,Math.round(s.x-camX-w),Math.round(y),Math.round(w*.7),1,'#dff8f2');R(g,Math.round(s.x-camX+w*.3),Math.round(y),Math.round(w*.7),1,'#dff8f2')}
for(let i=0;i<n/7;i++){const h=hsh(i,n,1020),f=Math.sin(t*(1.6+(h%5)*.3)+h%63);if(f<.8)continue;const r=8+(h>>6)%180,x=q.x+((h>>3)%180/100-.9)*ckHW(q,r,1);g.globalAlpha=(f-.8)*4*day;R(g,Math.round(x-camX)-1,Math.round(Y+r),3,1,'#ffffff')}
for(let i=0;i<3;i++){const r=(t*13+i*77)%230-10,x=q.x+Math.sin(r/21+i*2)*n*.34;if(r<0||r>205)continue;g.globalAlpha=1;R(g,Math.round(x-camX),Math.round(Y+r),3,1,i%2?'#c87a3a':'#9ab04a');R(g,Math.round(x-camX)+1,Math.round(Y+r)-1,1,1,'#e0a050')}g.globalAlpha=1;
for(let x=q.x-ckHW(q,0,1)-8,i=0;x<q.x+ckHW(q,0,2)+10;i++){const r=6+hsh(i,n,906)%8;if(i%3===1)for(let k=-r+1;k<r;k++){const X=Math.round(x+k-camX),h=13-((k*k)>>4);R(g,X,Y-h+4,1,h,k%3?'#6fb4c2':'#a4dce0');const u=(t*(1.6+(k&3)*.15)+hsh(k+20,i,907)%100/100)%1;R(g,X,Math.round(Y-h+4+u*(h-2)),1,3,'#f0fffc');if((k+(t*9|0))%4===0)R(g,X,Y+4,1,1,'#ffffff')}x+=r*1.5+3}}
//@ wall qk5jww
const wall=x=>{const z=mzAt(x);if(z[2]!=='rock')return 0;const u=mU(x),e=Math.min(u-z[0],z[1]-u)*T;return (58+70*pn2(x/170,3,871)+16*pn2(x/21,5,872))*ss3(clamp(e/190,0,1))};
//@ mtnCols 1r7s09k
function mtnCols(c,X0,X1,hi){const sn=x=>clamp((GH(x)-120)/210,0,1),rk=rockTile();
// pines and boulders behind the edge of the road
for(let x=X0-40-((X0-40-NX0)%2);x<X1+40;x+=2){const u=x-NX0,z=mzAt(x)[2],y=gyA(x);if(u<0||z==='gorge')continue;if(z==='rock'&&u%44===0&&hsh(u,1,873)%4){const w=wall(x);if(w>20)pine(c,x,y-w+4,30+hsh(u,2,873)%34,'#29485a','#1e3648',hsh(u,3,873)%100<sn(x)*100)}
if((z==='forest'||z==='camp'&&x>CMX+1740)&&u%22===0&&hsh(u,1,874)%6)pine(c,x+hsh(u,4,874)%9,y+1-hsh(u,5,874)%12,50+hsh(u,2,874)%62,'#29485a','#1e3648',hsh(u,3,874)%100<sn(x)*100);if(z==='open'&&u%150===0)pine(c,x+30,y+4,20+hsh(u,2,875)%18,'#29485a','#1e3648',sn(x)>.4)}
for(let x=X0;x<X1;x+=2){const y=gyA(x),z=mzAt(x)[2],h=k=>hsh(x>>1,k,876),S=sn(x),snow=pn2(x/26,8,877)+(hsh(x>>1,4,878)%100-50)*.003<S*.8,snw=k=>pn2(x/24,k/6+3,877)+(hsh(x>>1,k,878)%100-50)*.0045<S*.8,gr=snow?'#c9d6f4':'#2f4c48',g2=snow?'#e8eeff':'#46685a';if(x>=MT1*T+32||x<MT0*T)continue;
if(z==='rock'){const w=Math.round(wall(x));for(let yy=y-w;yy<y;){const o=((yy%256)+256)%256,n=Math.min(256-o,y-yy);c.drawImage(rk,((x%256)+256)%256,o,2,n,x,yy,2,n);yy+=n}if(w>4){c.globalAlpha=.32;for(let k=0;k<w*.5;k+=3)if(pn2(x/14+k*.05,k/9,909)>.42+k/w*.5)R(c,x,y-w+k,2,3,'#6e6c9c');c.globalAlpha=1;R(c,x,y-w,2,2,'#5a5884');if(S>.25)R(c,x,y-w-1,2,2+h(2)%4,'#dfe8ff');for(let k=1;k<4;k++)if(pn2(x/18,k*3,878)>.62)R(c,x,y-w+Math.round(w*k/4),2,1,S>.4?'#b8c6ee':'#4c4a72')}R(c,x,y-4,2,4,'#1c1a30')}
else if(z==='forest'||z==='camp'){const w=z==='camp'?1+Math.round(7*Math.max(0,pn2(x/34,2,879)-.35))+h(9)%2:8+Math.round(10*pn2(x/60,2,879)),cd=z==='camp'&&pn2(x/20,5,879)+(h(10)%50-25)*.006<.5;R(c,x,y-w,2,w+2,cd?'#4c3d35':gr);R(c,x,y-w,2,2,cd?'#5f6a4a':g2);for(let k=0;k<2;k++)R(c,x,y-h(k+3)%Math.max(2,w),2,1,g2)}
else if(z==='open'){R(c,x,y-3-h(1)%2,2,5,g2)}
if(z==='gorge'){R(c,x,y-1,2,20,'#5a587c');R(c,x,y-12,2,12,'#7a789c');R(c,x,y-13,2,2,'#b4b2d0');if(((x%18)+18)%18<2)R(c,x,y-11,2,11,'#5a587c')}
else for(let k=0;k<19;k+=2){const v=hsh(x>>1,k,880)%8;R(c,x,y+k,2,2,z==='camp'?(v<2?'#6e5a4a':v<6?'#5c4a3e':'#4c3d35'):k<14&&snw(k)?(v<5?'#c4d0f0':'#dfe8ff'):v<3?'#4a4c58':v<6?'#3e404c':'#52505c')}
// asphalt with gravel shoulders; the last bit in the camp is dirt
const dirt=x<CMX+1840+((hsh(x>>4,7,908)%9)*12),Y=y+18;for(let k=0;k<44;k+=2){const v=hsh(x>>1,k,881)%14;let q;if(dirt)q=v<3?'#6a5646':v<10?'#584739':'#4b3c32';else if(k<6||k>=40)q=v<4?'#50525e':'#3f414e';else q=v===0?'#25273c':v===1?'#15162a':'#1b1c32';R(c,x,Y+k,2,2,q)}
if(!dirt){const s=((x%72)+72)%72;if(s<34)R(c,x,Y+23,2,1,'#e8c860');R(c,x,Y+7,2,1,'#c8cef0');R(c,x,Y+39,2,1,'#c8cef0');if(S>.4){if(snw(20)&&h(6)%3)R(c,x,Y+h(6)%4,2,2,'#b8c6ea');if(snw(42)&&h(7)%3)R(c,x,Y+41+h(7)%3,2,2,'#b8c6ea')}}
// the near side: a shoulder, then the slope falls away below the road
const N=Y+44;if(z==='gorge'){R(c,x,N,2,12,'#7a789c');R(c,x,N,2,2,'#b4b2d0');R(c,x,N+11,2,1,'#3c3a58');const q=(((x-NX0)%200)+200)%200;R(c,x,N+12,2,hi-N,'#2a3160');if(q<30)R(c,x,N+12,2,hi-N,q<6?'#8f8cb0':q>23?'#4c4a6c':'#6a688c');else{const a=(q-115)/85;R(c,x,N+12,2,Math.round(4+26*a*a),'#5a587c')}for(let k=0;k<5;k++)if(q>=30)R(c,x,N+44+k*18+h(k+9)%10,2,2,k%2?'#3a4478':'#232a56')}
else{for(let k=0;k<8;k+=2)R(c,x,N+k,2,2,snw(k+44)?(h(k+50)%4?'#b8c6ea':'#a3b2da'):z==='camp'?(h(k+51)%3?'#4b3c32':'#584739'):'#3a3c4a');R(c,x,N+8,2,hi-N-8,'#17242f');R(c,x,N+8,2,3,g2);for(let k=0;k<8;k++){const d=10+h(k+40)%150;R(c,x,N+d,2,1+k%2,snow&&d<60?'#8fa2cc':d<50?'#2c4650':'#1e303c')}}}
// tree tops on the slope below, low enough to leave the road free
for(let x=X0-40-((X0-40-NX0)%2);x<X1+40;x+=2){const u=x-NX0,z=mzAt(x)[2];if(u<0||z==='gorge')continue;if(u%34===0){const h=24+hsh(u,6,882)%20;pine(c,x+hsh(u,7,882)%14,gyA(x)+62+22+h+hsh(u,8,882)%16,h,'#1c3140','#142533',sn(x)>.5&&u%3===0)}}
// rails, posts, kilometre stones and signs
for(let x=X0-((X0-NX0)%4);x<X1;x+=4){const z=mzAt(x)[2],y=gyA(x);if(z!=='camp'&&z!=='gorge'){R(c,x,y+65,4,1,'#c4cae8');R(c,x,y+66,4,1,'#7a80a4');R(c,x,y+67,4,1,'#a0a6c8');if((x-NX0)%24===0)R(c,x,y+68,2,6,'#565c80')}if(z==='open'){R(c,x,y-9,4,1,'#c4cae8');R(c,x,y-8,4,1,'#7a80a4');R(c,x,y-7,4,1,'#a0a6c8');if((x-NX0)%24===0)R(c,x,y-6,2,8,'#565c80')}}
for(const q of wSigns())if(q.x>X0-60&&q.x<X1+60)wSign(c,q)}
//@ wSigns 1pr80na
const wSigns=()=>wSigns.L||(wSigns.L=[{u:14,k:'txt',a:'HUNTING CAMP',b:'2.6 KM',ar:1},{u:26,k:'lim',a:'80'},{u:196,k:'tri',a:'12%'},{u:292,k:'chev'},{u:318,k:'chev'},{u:452,k:'tri',a:'ROCKS'},{u:560,k:'txt',a:'HUNTING CAMP',b:'1.5 KM',ar:1},{u:640,k:'lim',a:'50'},{u:740,k:'lim',a:'80'},{u:806,k:'tri',a:'14%'},{u:878,k:'txt',a:'COL DU CORBEAU',b:'ALT 2310 M'},{u:1000,k:'tri',a:'BOARS'},{u:1104,k:'chev'},{u:1220,k:'txt',a:'HUNTING CAMP',b:'NO TOURISTS',ar:1}].map(q=>({...q,x:MT1*T-q.u*T})));
//@ wSign 1bv0ugt
function wSign(c,s){const X=Math.round(s.x),G=gyA(s.x);if(s.k==='txt'){const w=Math.max(pfw(s.a),pfw(s.b))+(s.ar?28:14);R(c,X-(w>>1)+6,G-26,3,28,'#4a3a34');R(c,X+(w>>1)-9,G-26,3,28,'#4a3a34');R(c,X-(w>>1),G-50,w,26,'#241a18');R(c,X-(w>>1)+1,G-49,w-2,24,'#6a4a38');for(let y=G-46;y<G-26;y+=6)R(c,X-(w>>1)+1,y,w-2,1,'#573b2d');const o=X-(w>>1)+(s.ar?20:7);ptxt(c,s.a,o,G-45,'#fff0d0');ptxt(c,s.b,o,G-35,'#ffb060');if(s.ar){const x=X-(w>>1)+6;for(let i=0;i<5;i++)R(c,x+i,G-38-i,1,1+i*2,'#ffb060');R(c,x+5,G-39,7,3,'#ffb060')}}
else if(s.k==='lim'){R(c,X-1,G-32,2,34,'#8a92bc');disc(c,X,G-40,11,'#e02a3a');disc(c,X,G-40,8,'#ffffff');ptxt(c,s.a,X-(pfw(s.a)>>1),G-42,'#14141e')}
else if(s.k==='tri'){R(c,X-1,G-28,2,30,'#8a92bc');for(let i=0;i<20;i++){const w=i*.62;R(c,Math.round(X-w-2),G-48+i,Math.round(w*2+4),1,'#e02a3a');if(i>4&&i<17)R(c,Math.round(X-w+2),G-48+i,Math.max(1,Math.round(w*2-4)),1,'#ffffff')}R(c,X-1,G-41,2,6,'#14141e');R(c,X-1,G-34,2,2,'#14141e');const w=pfw(s.a)+6;R(c,X-(w>>1),G-26,w,10,'#ffffff');ptxt(c,s.a,X-(w>>1)+3,G-24,'#14141e')}
else{for(const k of [-1,0,1]){const x=X+k*22,y=gyA(x);R(c,x-1,y-10,2,12,'#8a92bc');R(c,x-8,y-26,16,17,'#14141e');for(let i=0;i<13;i++)R(c,x+2-(i<7?i:12-i),y-24+i,4,1,'#ffcc30')}}}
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
//@ wildGround 1rnpxpp
function wildGround(){const V=VWz;if(curSec===24){mkWild();for(const q of WTR)treeAt(q);underTrees();frontShafts(.34)}else{mkWild();mkCamp();if(camX<CMX+CMW)for(const q of WTR)if(q.x<CMX+400)treeAt(q)}
R(g,0,Math.round(GY*T-GH(camX+V/2)+200-camY),V,VHz,curSec===24?'#223028':'#17242f');for(let i=Math.floor((camX-NX0)/WCW);NX0+i*WCW<camX+V;i++){if(i<0||NX0+i*WCW>MW*T)continue;const q=wChunk(i);g.drawImage(q.c,Math.round(NX0+i*WCW-camX),q.y-camY);const b=q.y+q.c.height-camY;if(b<VHz)R(g,Math.round(NX0+i*WCW-camX),b,WCW,VHz-b,curSec===24?'#223028':'#17242f')}
if(curSec===23){const y=gyA(CMX+600)-camY;if(camX<CMX+CMW)g.drawImage(CMPC,Math.round(CMX-camX),y-250+3);for(const x of FALLS)if(vis2(x,GY*T-GH(x),120))waterfall(x);if(camX<CMX+700&&Math.random()<.25)P.push({x:CMX+519,y:gyA(CMX+600)-126,vx:6+Math.random()*8,vy:-14,g:0,l:2.4,m:2.4,s0:3,s1:9,c:'#8a8898',a:.3})}
else for(const c of CRK)if(c.x+c.h>camX&&c.x-c.h<camX+V)creek(c)}
//@ treeAt iharkt
function treeAt(q){const s=WLA.T[q.k],w=s.width*.36;if(q.x+s.width<camX||q.x-s.width>camX+VWz)return;const y=Math.round(Math.max(GY*T-GH(q.x-w),GY*T-GH(q.x+w),GY*T-GH(q.x))+6-camY-s.height),x=Math.round(q.x-camX);if(q.f){g.save();g.translate(x,0);g.scale(-1,1);g.drawImage(s,-(s.width>>1),y);g.restore()}else g.drawImage(s,x-(s.width>>1),y)}
//@ waterfall 1gcwgir
function waterfall(x){const X=Math.round(x-camX),y=gyA(x)-camY,h=Math.round(wall(x))+3;for(let i=-7;i<8;i++){R(g,X+i,y-h+Math.abs(i>>1),1,h-Math.abs(i>>1),i%3?'#7ab0e0':'#a8d0f4');for(let k=0;k<4;k++){const u=((t*(1.3+(i&3)*.12)+k*.27+hsh(i+9,k,894)%100/100)%1);R(g,X+i,Math.round(y-h+u*(h-6)),1,6,'#eaf6ff')}}for(let i=0;i<7;i++)R(g,X-13+hsh(i+(t*9|0),1,895)%26,y-3-hsh(i+(t*9|0),2,895)%6,2,1,'#eaf6ff')}
//@ frontShafts 8ba0vp
function frontShafts(al){if(curSec!==24)return;const c=WLA.S[shCol()],A=shA()*al;g.globalCompositeOperation='screen';for(const q of WSH){const gy=GY*T-GH(q.x)+26-camY,L=Math.min(gy+30,460),x=q.x-camX;if(x<-60||x-L*.42>VWz+240||x+L*.42+q.w<0)continue;g.globalAlpha=Math.max(0,A*q.a*(.7+.3*Math.sin(t*.4+q.p)));g.save();g.transform(1,0,-.42,1,x-q.w/2+L*.42,gy-L);g.drawImage(c,0,0,q.w,L);g.restore()}g.globalAlpha=1;g.globalCompositeOperation='source-over'}
//@ wildFront 16a1wu9
function wildFront(){if(curSec!==24||inside)return;const wet=(x,d,w)=>{const c=crkAt(x,d);if(!c)return;const X=Math.round(x-camX),Y=Math.round(GY*T-GH(x)+d-camY);g.globalAlpha=.75;R(g,X-w,Y-3,w*2,4,'#2f6070');g.globalAlpha=1;R(g,X-w-2,Y-4+Math.round(Math.sin(t*7)*.6),w*2+4,1,'#bfeaf0')};if(onWalk()&&Math.abs(pl.y-gAt(pl.x))<4)wet(pl.x,pl.dz,6);for(const a of GAME)if(!a.gone&&vis2(a.x,a.y,20))wet(a.x,a.dz,9);frontGreen()}
//@ drawCrossRoad ham1fu
function drawCrossRoad(){const q=xHere();if(!q||q.cx<camX-170||q.cx>camX+VWz+170)return;const X=Math.round(q.cx-camX),Y=GY*T-camY;g.drawImage(XPT[XC.indexOf(q)],X-75,Y);const c=XCOL[xMain(q)],b=XCOL[xSide(q)];
// the stop lines are strips of light in the road, in the colour of the signal
for(const [x,y] of [[X-XSL-3,Y+27+SWK],[X+XSL,Y+5+SWK]]){R(g,x-1,y,5,20,'#07070f');R(g,x,y+1,3,18,c);R(g,x+1,y+1,1,18,'#ffffff')}R(g,X+2,Y+61+SWK,33,4,'#07070f');R(g,X+3,Y+62+SWK,31,2,b)}
