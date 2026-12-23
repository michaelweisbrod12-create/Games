// The ground of the old town: rock, bricks, street, trees, what is under it. Keep the "//@" lines as they are.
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
//@ tileArtStreet+1 qqpaf9
for(let y=GY-7;y<GY;y++)for(let x=0;x<OW;x++){const o=O(x,y);if(o===EARTH||o===STREET)tileArt(x,y)}
//@ tileArtStreet+2 vquldf
for(let y=GY;y<MH;y++)for(let x=0;x<OW;x++)tileArt(x,y);
//@ LEAK 5gpohn
const LEAK=[],DRIP=[];
//@ LEAK+1 73pwif
{const isT=(x,y)=>{const o=O(x,y);return(o===AIR||o===LADDER)&&!isGorge(x)&&y>GY};
const pipeH=(x,y,oy,th,col,hi,lo)=>{if(O(x,y)===LADDER)return;const X=x*T,Y=y*T+oy;R(m,X,Y,T,th,col);R(m,X,Y,T,1,hi);R(m,X,Y+th-1,T,1,lo);if(x%3===0){R(m,X+6,Y-1,3,th+2,lo);R(m,X+7,Y-1,1,th+2,hi);R(m,X+5,Y+(th>>1),1,1,'#38e8ff');R(m,X+9,Y+(th>>1),1,1,'#38e8ff')}};
for(let x=0;x<OW;x++){if(isT(x,GY+2))pipeH(x,GY+2,3,4,'#4906e5','#7c46fa','#2b2f57');if(isT(x,GY+4))pipeH(x,GY+4,8,3,'#525471','#7a7c9e','#2e2f3f');if(isT(x,GY+8))pipeH(x,GY+8,2,6,'#48766e','#6daea2','#2a4d46');
if(O(x,GY+3)===AIR&&isT(x,GY+2)&&isT(x,GY+4)&&hsh(x,77)%9===0){const X=x*T+5,top=(GY+2)*T+3;R(m,X,top,5,3*T-4,'#6a6c92');R(m,X+1,top,1,3*T-4,'#9092af');R(m,X+4,top,1,3*T-4,'#464861');const vy=(GY+3)*T;R(m,X-3,vy,11,10,'#1b1d2c');R(m,X-2,vy+1,9,8,'#3a3f5c');R(m,X-2,vy+1,9,1,'#6a72a0');for(let i=0;i<3;i++)R(m,X-1+i*3,vy+4,1,2,['#2affa0','#38e8ff','#ffb03a'][(x+i)%3])}
if(x>12&&x<90&&O(x,GY+5)===EARTH&&O(x,GY+6)===EARTH&&isT(x,GY+4)&&isT(x,GY+7)&&hsh(x,79)%11===0){const X=x*T+6;for(let y=GY+5;y<=GY+6;y++){R(m,X,y*T,4,T,'#4906e5');R(m,X+1,y*T,1,T,'#7c46fa');R(m,X+3,y*T,1,T,'#2b2f57')}R(m,X-1,(GY+5)*T,6,2,'#2b2f57');R(m,X-1,(GY+7)*T-2,6,2,'#2b2f57')}
if(isT(x,GY+8)&&hsh(x,80)%13===0){const X=x*T+6,Y=(GY+8)*T+8;R(m,X,Y,4,8,'#48766e');R(m,X,Y+8,4,2,'#2a4d46');DRIP.push({x:X+2,y:Y+10})}}}
//@ LEAK+2 avbv4d
// a wall of light: salmon going up river, four benches
{const Y=GY*T,X=180*T,W=22*T;R(m,X,Y-52,W,52,'#4a5078');R(m,X,Y-52,W,2,'#a8b0d6');R(m,X+3,Y-48,W-6,42,'#10142a');for(let i=0;i<W-8;i+=2)for(let k=0;k<4;k++){const y=Y-40+k*9+Math.sin(i*.05+k*1.7)*4;R(m,X+4+i,Math.round(y),2,1,['#1c4a78','#24689a','#1c4a78','#2a7aa8'][k])}
for(let i=0;i<11;i++){const x=X+18+i*30,y=Math.round(Y-28+Math.sin(i*1.3)*10),c=i%3?'#ff7a5a':'#ffb08a';for(let q=0;q<17;q++){const h=Math.round(3.2*Math.sin((q+1)/18*Math.PI));R(m,x+q,y-h,1,h*2+1,q<4?shade(c,-30):c)}R(m,x-4,y-3,4,2,c);R(m,x-4,y+2,4,2,c);R(m,x-2,y-1,3,3,c);R(m,x+14,y-1,1,1,'#ffffff');neonL(x+8,y,24,14,c,.35)}
for(let i=0;i<4;i++){const x=X+28+i*84;R(m,x,Y-7,30,3,'#8a94c0');R(m,x,Y-7,30,1,'#d2d8f4');R(m,x+3,Y-4,3,4,'#4a5078');R(m,x+24,Y-4,3,4,'#4a5078')}}
//@ tree 1t1jsca
function tree(x){const X=x*T+8,Y=GY*T;R(m,X-2,Y-26,5,26,'#222546');R(m,X-1,Y-26,1,26,'#31355f');const r=11+hsh(x,3)%6;disc(m,X,Y-28-r/2,r,'#284840');disc(m,X-2,Y-30-r/2,r-3,'#335f55');disc(m,X-5,Y-33-r/2,3,'#457c6f')}
//@ tree+1 1f7qz07
for(let x=177;x<205;x+=3+hsh(x,1)%2)tree(x);
//@ tree+2 149rh9y
for(let x=268;x<298;x+=4+hsh(x,2)%3)if(x<276||x>288)tree(x);
//@ tree+3 ppf7yf
// rings of light standing in the grass
{const cx=282*T,cy=GY*T-7;for(let dy=-8;dy<=8;dy++){const hw=Math.round(34*Math.sqrt(1-(dy/8.5)**2));R(m,cx-hw,cy+dy,hw*2,1,dy<-5?'#3b7568':'#30675a')}for(const [o,r,c] of [[-13,20,'#38e8ff'],[9,27,'#b48cff'],[22,14,'#8af0d8']]){for(let a=0;a<r*7;a++){const an=a/(r*7)*6.283,x=Math.round(cx+o+Math.cos(an)*r*.7),y=Math.round(cy-r+2+Math.sin(an)*r);R(m,x,y,2,2,c);if(a%3===0)R(m,x,y,1,1,'#ffffff')}neonL(cx+o,cy-r,r*1.7,r*2,c,.4)}}
//@ tree+4 mcsiiw
for(const bx of[272,293]){const X=bx*T,Y=GY*T;R(m,X,Y-8,20,2,'#30345f');R(m,X,Y-12,20,2,'#30345f');R(m,X+2,Y-6,2,6,'#303243');R(m,X+16,Y-6,2,6,'#303243')}
//@ tree+5 1qkar1c
// a small house of glass, full of glass flowers
{const X=263*T,Y=GY*T,w=4*T+8;for(let i=0;i<w;i++){const u=Math.abs(i-w/2)/(w/2),h=Math.round(48-u*u*18);R(m,X-4+i,Y-h,1,h,i%12===0?'#c3cae8':'#1c3350');if(i%12&&i%3===0)R(m,X-4+i,Y-h+6,1,h-8,'#28486c');R(m,X-4+i,Y-h,1,2,'#eef1ff')}R(m,X-4,Y-20,w,1,'#8a94c0');for(let i=0;i<7;i++){const x=X+4+i*9,h=12+hsh(i,2,930)%16,c=['#ff7ab0','#ffb03a','#8af0d8','#b48cff','#ff5a4a'][i%5];R(m,x,Y-h,1,h,'#3d8a68');for(let a=0;a<7;a++)R(m,Math.round(x+Math.cos(a*.9)*3),Math.round(Y-h+Math.sin(a*.9)*3),2,2,c);R(m,x,Y-h,1,1,'#ffffff');neonL(x,Y-h,13,13,c,.4)}WINL.push({x:X+32,y:Y-20,c:'#8ae8ff'})}
//@ pine#2 19xprk0
function pine(c,x,y,h,a,b,sn){const n=Math.max(3,Math.round(h/8));for(let r=0;r<h;r++){const seg=h/n,u=(r%seg)/seg,w=Math.max(.5,(r/h*.62+.12+u*.3)*h*.24);const X=Math.round(x-w),z=Math.max(1,Math.round(w*2));R(c,X,Math.round(y-h+r),z,1,a);R(c,X+Math.round(z*.55),Math.round(y-h+r),Math.max(1,Math.round(z*.42)),1,b);if(sn&&r<h*.62&&(u>.8||r<4))R(c,X,Math.round(y-h+r),Math.max(1,Math.round(z*.45)),1,'#8fa2cc')}R(c,Math.round(x)-1,Math.round(y),2,3,'#241c28')}
