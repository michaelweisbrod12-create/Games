// The harbour with its ship and cranes, the hangar hideout, the wooden towers, the inside of the old town houses. Keep the "//@" lines as they are.
//@ WID 17nl8m0
const WID={jars:18,cheese:22,basket:20,chocs:24,bottles:18,rack:30,manikin:14,gunrack:30,ammo:20,prop:22,engine:22,bed:30,table:30,shelf:18,fire:24,bar:44,counter:32,barrel:12,crate:14,boiler:22,clock:10,bench:30,case:24,pew:30,altar:26,organ:30,desk:22,gears:20,plant:10,safe:20,painting:14,flags:12,bell:16,coal:20,pipes:12};
//@ BOOK ie7iei
const BOOK=['#412f6a','#2a5a8a','#2c5a50','#323965','#5a2a6a'];
//@ F vg1pub
function F(c,it,x,by,b,fx){const cx=x+(WID[it]>>1);switch(it){
case 'bed':R(c,x,by-16,3,16,'#1b1d37');R(c,x+27,by-11,3,11,'#1b1d37');R(c,x,by-8,30,4,'#212442');R(c,x+3,by-11,24,3,'#878eb8');R(c,x+10,by-12,17,4,'#3b2b60');R(c,x+3,by-13,7,3,'#f0f1fb');R(c,x+2,by-4,2,4,'#16172c');R(c,x+26,by-4,2,4,'#16172c');break;
case 'table':R(c,x,by-16,2,16,'#1b1d37');R(c,x,by-8,7,2,'#212442');R(c,x+6,by-8,1,8,'#16172c');R(c,x+8,by-12,14,2,'#343869');R(c,x+9,by-10,1,10,'#212442');R(c,x+20,by-10,1,10,'#212442');R(c,x+14,by-16,2,4,'#828bbe');R(c,x+14,by-18,2,2,'#43ddf5');R(c,x+23,by-8,7,2,'#212442');R(c,x+28,by-16,2,16,'#1b1d37');R(c,x+23,by-8,1,8,'#16172c');break;
case 'shelf':R(c,x,by-40,18,40,'#1b1d37');for(let s=0;s<4;s++){const sy=by-38+s*9;R(c,x+1,sy+8,16,1,'#101121');for(let bx=x+2;bx<x+16;bx+=3){const v=hsh(bx,sy)%3;R(c,bx,sy+2+v,2,6-v,BOOK[hsh(bx,sy,1)%5])}}break;
case 'fire':R(c,x,by-30,24,30,'#565977');R(c,x-2,by-32,28,3,'#6e7196');R(c,x+5,by-18,14,18,'#0f0b19');R(c,x+9,by-46,6,14,'#4b4d67');fx.push({t:'fire',x:x+12,y:by});break;
case 'bar':R(c,x,by-42,44,3,'#16172c');for(let bx=x+2;bx<x+42;bx+=4)R(c,bx,by-49+(hsh(bx,1)%2),2,7,['#3a685e','#412f6a','#15d5f3','#5a8aaa'][hsh(bx,2)%4]);R(c,x,by-18,44,18,'#272a4f');R(c,x,by-18,44,2,'#7a5cff');R(c,x,by-6,44,1,'#7a5cff');for(let i=x+6;i<x+40;i+=10)R(c,i,by-22,3,4,'#8ce6fc');break;
case 'counter':R(c,x,by-16,32,16,'#272a4f');R(c,x,by-16,32,2,'#3b4177');R(c,x+22,by-22,8,6,'#7a5cff');R(c,x+23,by-21,6,2,'#151622');break;
case 'barrel':R(c,x,by-14,12,14,'#272b50');R(c,x+1,by-14,3,14,'#34396a');R(c,x,by-11,12,1,'#242532');R(c,x,by-4,12,1,'#242532');break;
case 'crate':R(c,x,by-14,14,14,'#393f6c');R(c,x,by-14,14,1,'#4a5285');for(let i=0;i<13;i++)R(c,x+i,by-14+i,1,1,'#222645');R(c,x,by-14,1,14,'#222645');R(c,x+13,by-14,1,14,'#222645');break;
case 'boiler':R(c,x,by-34,22,34,'#303462');R(c,x+2,by-34,18,34,'#4906e5');R(c,x+3,by-34,3,34,'#7238fa');for(let ry=by-30;ry<by-2;ry+=7)for(let rx=x+3;rx<x+20;rx+=4)R(c,rx,ry,1,1,'#242749');disc(c,cx,by-20,4,'#151622');disc(c,cx,by-20,3,'#bef1fd');R(c,cx,by-22,1,3,'#d4147a');R(c,x+15,by-44,4,10,'#515370');fx.push({t:'steam',x:x+17,y:by-44});break;
case 'clock':R(c,x,by-40,10,40,'#1b1d37');R(c,x+1,by-39,8,1,'#7a5cff');disc(c,x+5,by-33,4,'#bef1fd');R(c,x+5,by-36,1,3,'#151622');R(c,x+3,by-26,4,20,'#0f0b19');fx.push({t:'pend',x:x+5,y:by-25});break;
case 'bench':R(c,x,by-14,30,4,'#30345f');R(c,x,by-14,30,1,'#3f4478');R(c,x+2,by-10,2,10,'#1b1d37');R(c,x+26,by-10,2,10,'#1b1d37');R(c,x+5,by-18,10,4,'#5e6082');R(c,x+20,by-20,3,6,'#7a5cff');break;
case 'case':R(c,x,by-20,24,20,'#1b1d37');R(c,x+2,by-18,20,10,'#9ec4cc');for(let px=x+5;px<x+21;px+=6)disc(c,px,by-12,2,'#38e8ff');R(c,x+3,by-17,1,6,'#d8eef2');break;
case 'pew':R(c,x,by-16,3,16,'#16182d');R(c,x,by-9,30,3,'#212342');R(c,x+27,by-9,3,9,'#16182d');R(c,x+2,by-6,1,6,'#16182d');break;
case 'altar':R(c,x,by-16,26,16,'#868ebd');R(c,x,by-16,26,2,'#7a5cff');R(c,cx-1,by-34,2,18,'#7a5cff');R(c,cx-5,by-29,10,2,'#7a5cff');R(c,x+3,by-22,2,6,'#d6f6fe');R(c,x+21,by-22,2,6,'#d6f6fe');break;
case 'organ':for(let i=0;i<7;i++){const h=18+Math.abs(3-i)*-3+14;R(c,x+i*4,by-h,3,h,'#20d7f3');R(c,x+i*4,by-h,1,h,'#61e3f7')}R(c,x,by-10,30,10,'#1b1d37');break;
case 'desk':R(c,x,by-12,22,3,'#272a4f');R(c,x+1,by-9,2,9,'#1b1d37');R(c,x+14,by-9,7,9,'#212442');R(c,x+3,by-14,8,2,'#ccf4fe');R(c,x+16,by-20,2,8,'#303243');R(c,x+14,by-22,6,3,'#2f5a52');break;
case 'gears':{const gy=by-30;for(const [ox,r] of[[6,6],[15,4]]){disc(c,x+ox,gy+(r===4?5:0),r,'#4a3aa0');for(let a=0;a<8;a++){const an=a*Math.PI/4;R(c,Math.round(x+ox+Math.cos(an)*(r+1))-1,Math.round(gy+(r===4?5:0)+Math.sin(an)*(r+1))-1,2,2,'#3f4880')}disc(c,x+ox,gy+(r===4?5:0),1,'#151622')}break}
case 'plant':R(c,x+2,by-8,7,8,'#393c73');R(c,x+2,by-8,7,1,'#5007f9');disc(c,cx,by-13,5,'#2c5a4f');disc(c,cx-2,by-15,2,'#3d8272');break;
case 'safe':R(c,x,by-22,20,22,'#3a3c51');R(c,x+1,by-21,18,20,'#535572');disc(c,x+10,by-12,5,'#2e2f3f');disc(c,x+10,by-12,2,'#7a5cff');break;
case 'painting':R(c,x,by-36,14,12,'#7a5cff');R(c,x+1,by-35,12,10,['#5a7a9a','#363a61','#395b54'][hsh(x,by)%3]);R(c,x+3,by-30,8,3,'#8ce6fc');break;
case 'flags':R(c,x+5,by-38,1,38,'#21222e');R(c,x+6,by-38,5,8,'#1dd7f3');R(c,x+11,by-38,5,8,'#d4147a');break;
case 'bell':R(c,cx,by-46,1,6,'#303243');for(let r=0;r<12;r++){const hw=3+(r/2|0);R(c,cx-hw,by-40+r,hw*2+1,1,r%3?'#7a5cff':'#3a4275')}break;
case 'coal':for(let r=0;r<8;r++)R(c,x+r,by-8+r,20-2*r,1,'#181821');R(c,x+6,by-6,2,1,'#2e2f3f');break;
case 'jars':R(c,x,by-40,18,40,'#1b1d37');for(let s2=0;s2<4;s2++){const sy=by-38+s2*9;R(c,x+1,sy+8,16,1,'#101121');for(let j=0;j<3;j++){const jx=x+2+j*5,v=hsh(x+j,sy)%4;if(v===3){disc(c,jx+2,sy+5,2,'#24d8f4');R(c,jx+1,sy+4,1,1,'#61e3f7')}else{R(c,jx,sy+2,4,6,['#5109f9','#412f6a','#43ddf5'][v]);R(c,jx,sy+1,4,1,'#7a5cff');R(c,jx+1,sy+3,1,3,'#b3eefd')}}}break;
case 'cheese':R(c,x,by-12,22,2,'#30345f');R(c,x+1,by-10,2,10,'#1b1d37');R(c,x+19,by-10,2,10,'#1b1d37');for(let i=0;i<3;i++){const cy=by-17-i*5,cx2=x+2+(i%2);R(c,cx2,cy,18,5,i===2?'#cc1e7b':'#24d8f4');R(c,cx2,cy,18,1,i===2?'#ea469d':'#70e5f8');R(c,cx2,cy+4,18,1,i===2?'#372859':'#3c457a')}break;
case 'basket':R(c,x+2,by-10,16,10,'#3f457d');for(let i=x+3;i<x+18;i+=3)R(c,i,by-10,1,10,'#2d315b');R(c,x+2,by-10,16,1,'#484e8e');for(let i=0;i<4;i++){const bx=x+4+i*3;for(let j=0;j<12;j++)R(c,bx+(j>>2),by-10-j,2,1,j%3?'#763efa':'#454c8c')}break;
case 'chocs':R(c,x,by-20,24,20,'#1b1d37');R(c,x+2,by-18,20,10,'#cfe4e8');for(let i=0;i<3;i++){R(c,x+3+i*6,by-14,5,5,'#202240');R(c,x+3+i*6,by-14,5,1,'#343869');R(c,x+3+i*6,by-11,5,1,['#cc1e7b','#38e8ff','#2a5a8a'][i])}R(c,x+3,by-17,1,6,'#e8e9f8');break;
case 'bottles':R(c,x,by-40,18,40,'#191b31');for(let s2=0;s2<4;s2++){const sy=by-38+s2*9;R(c,x+1,sy+8,16,1,'#101121');for(let j=0;j<4;j++){const bx=x+2+j*4,col=['#3d8274','#3a6aaa','#323765','#d43e8e'][hsh(bx,sy)%4];R(c,bx,sy+3,3,5,col);R(c,bx+1,sy+1,1,2,col);R(c,bx,sy+4,1,2,'#e8e9f4')}}break;
case 'rack':R(c,x,by-32,30,2,'#6a6c92');R(c,x+1,by-32,2,32,'#464861');R(c,x+27,by-32,2,32,'#464861');R(c,x-1,by-2,6,2,'#2e2f3f');R(c,x+25,by-2,6,2,'#2e2f3f');for(let i=0;i<3;i++){const cx2=x+6+i*7,col=['#27294f','#2a3a5a','#313243','#352757'][hsh(x,i)%4];R(c,cx2+2,by-31,1,3,'#7a5cff');R(c,cx2,by-28,6,18,col);R(c,cx2+2,by-28,2,6,shade(col,-30));R(c,cx2,by-28,6,1,shade(col,30))}break;
case 'manikin':R(c,x+6,by-4,2,4,'#2e2f3f');R(c,x+3,by-2,8,2,'#2e2f3f');R(c,x+6,by-14,2,10,'#4b4e67');R(c,x+2,by-30,10,16,'#7a5cff');R(c,x+3,by-29,8,1,'#b8a4ff');R(c,x+4,by-24,6,1,'#3a4275');R(c,x+4,by-20,6,1,'#3a4275');disc(c,x+7,by-34,3,'#737baf');R(c,x,by-30,2,7,'#3a4275');R(c,x+12,by-30,2,7,'#3a4275');break;
case 'gunrack':R(c,x,by-40,30,22,'#212444');R(c,x,by-40,30,1,'#343869');R(c,x+1,by-19,28,1,'#15162a');for(let i=0;i<3;i++){const gy=by-36+i*7;R(c,x+3,gy,24,2,'#2e2f3f');R(c,x+3,gy+1,8,3,'#2c305a');R(c,x+25,gy-1,2,1,'#2e2f3f');R(c,x+12,gy+2,1,2,'#2e2f3f')}break;
case 'ammo':R(c,x,by-12,20,12,'#32374a');R(c,x,by-12,20,1,'#414964');R(c,x+3,by-9,14,4,'#1f2330');R(c,x+2,by-22,16,10,'#3b4157');R(c,x+2,by-22,16,1,'#4a5271');for(let i=0;i<4;i++){R(c,x+4+i*3,by-27,2,5,'#2edaf4');R(c,x+4+i*3,by-28,2,1,'#61e3f7')}break;
case 'prop':{const px=x+11,py=by-30;R(c,px-1,py-14,3,28,'#323765');R(c,px,py-14,1,28,'#434987');R(c,px-11,py-1,22,3,'#2b2f58');R(c,px-11,py,22,1,'#404681');disc(c,px,py,2,'#7a5cff');R(c,px-1,py-15,3,1,'#7a5cff');R(c,px-1,py+14,3,1,'#7a5cff');break}
case 'engine':{const ex=x+11,ey=by-20;R(c,ex-2,by-12,4,12,'#2e2f3f');R(c,ex-7,by-2,14,2,'#2e2f3f');disc(c,ex,ey,9,'#484a63');for(let a=0;a<7;a++){const an=a*.8976;R(c,Math.round(ex+Math.cos(an)*8)-2,Math.round(ey+Math.sin(an)*8)-2,4,4,'#6a6c92')}disc(c,ex,ey,4,'#4906e5');disc(c,ex,ey,1,'#151622');break}
case 'pipes':R(c,x+2,by-46,4,46,'#4906e5');R(c,x+7,by-46,3,46,'#6a6c92');disc(c,x+4,by-24,3,'#d4147a');break;
}}
//@ SHIPL 1advhm6
const SHIPL=[],FFL=[],CABIN={x:1292*T,y:0};
//@ SHIPL+1 1hvgbeb
{const G0=GY*T;for(let x=420;x<=428;x++)so(x,GY,DECK);
for(let x=420;x<=428;x++){const X=x*T;R(m,X,G0,T,5,'#343861');R(m,X,G0,T,1,'#44497a');R(m,X+(x%2)*8,G0+1,1,4,'#232647');if(x%3===0){R(m,X+6,G0+5,4,9*T,'#232050');R(m,X+7,G0+5,1,9*T,'#2e3154')}}
for(let x=398;x<=419;x+=3){const X=x*T+6;R(m,X,G0-7,5,7,'#21222e');R(m,X-1,G0-8,7,2,'#2e2f3f');R(m,X+1,G0-6,1,5,'#3a3b50')}
for(const cx of [411,417]){const X=cx*T,top=G0-118;for(const px of [X,X+12]){R(m,px,top,2,118,'#2e2f3f');R(m,px,top,1,118,'#484a63')}for(let yy=top;yy<G0;yy+=12){for(let i=0;i<12;i++)R(m,X+i,yy+i,1,1,'#2e2f3f');R(m,X,yy,14,1,'#2e2f3f')}
R(m,X-8,top-6,96,4,'#3a3b50');R(m,X-8,top-6,96,1,'#545673');for(let px=X;px<X+86;px+=8)for(let i=0;i<4;i++)R(m,px+i*2,top-2+i,1,1,'#2e2f3f');R(m,X-14,top-10,14,14,'#2e3254');R(m,X-14,top-10,14,2,'#3c426d');
disc(m,X+84,top,3,'#7a5cff');R(m,X+84,top,1,60+(cx%2)*20,'#1b132b');R(m,X+81,top+60+(cx%2)*20,7,5,'#21222e');R(m,X+82,top+64+(cx%2)*20,2,3,'#7a5cff');R(m,X+2,top-24,10,18,'#242646');R(m,X+3,top-22,3,3,'#9c74fb');SHIPL.push({x:X+4,y:top-20,r:8})}
for(const [k,x] of [['crate',399*T],['crate',400*T+2],['barrel',402*T+4],['crate',414*T],['barrel',415*T+6],['crate',418*T-4]])F(m,k,x,G0,null,[]);
// ---------- Forêt de Chillon: big pines, boulders, ferns and a hunter's cabin ----------
const gy=x=>(GY-WILDH[x])*T;
for(let x=1104;x<OW-2;x+=3+hsh(x,41)%5){const b=gy(x),h=60+hsh(x,42)%80,X=x*T+(hsh(x,43)%10);pine(m,X,b+2,h,hsh(x,44)%2?'#233733':'#29403b','#3b5751')}
for(let x=1106;x<OW-2;x+=2+hsh(x,45)%4){const b=gy(x),X=x*T+(hsh(x,46)%12);const k=hsh(x,47)%5;
if(k===0){disc(m,X,b-4,5+hsh(x,48)%4,'#44465e');disc(m,X-2,b-6,3,'#5c5e7f')}else if(k<3){disc(m,X,b-3,4,'#284840');disc(m,X+4,b-2,3,'#30554d');R(m,X-2,b-6,1,1,'#47766b')}else{for(let i=-3;i<=3;i++)R(m,X+i,b-2-Math.abs(4-Math.abs(i)),1,2+Math.abs(4-Math.abs(i)),'#345b52')}}
{const x0=CABIN.x,b=gy(1292);CABIN.y=b;R(m,x0,b-34,64,34,'#222546');for(let yy=b-34;yy<b;yy+=5){R(m,x0,yy,64,1,'#1b1d37');disc(m,x0,yy+2,2,'#3c34a0');disc(m,x0+63,yy+2,2,'#3c34a0')}
for(let r=0;r<18;r++)R(m,x0-6+r*2,b-34-r,76-r*4,1,r%3?'#1d1e2f':'#24263c');R(m,x0+48,b-60,8,18,'#333446');R(m,x0+26,b-20,12,20,'#101121');R(m,x0+8,b-26,12,10,'#9c74fb');R(m,x0+13,b-26,1,10,'#1b1d37');R(m,x0+8,b-21,12,1,'#1b1d37');SHIPL.push({x:x0+14,y:b-21,r:14})}
for(let i=0;i<60;i++){const x=1110+hsh(i,51)%325;FFL.push({x:x*T+hsh(i,52)%16,y:gy(x)-8-hsh(i,53)%60,ph:hsh(i,54)%628/100})}}
//@ FIRE caibn0
const FIRE={x:1001*T+8,y:GY*T-16},RWL=[];
//@ FIRE+1 vzlbxl
{const G0=GY*T;
// hangar
{const X0=1014*T,X1=1034*T,w=X1-X0,cx=(X0+X1)/2,top=G0-84;R(m,X0,top,w,84,'#1c1d27');for(let xx=X0;xx<X1;xx+=8)R(m,xx,top,1,84,'#171720');for(let yy=top+20;yy<G0;yy+=21)R(m,X0,yy,w,1,'#232430');
for(let px=X0-6;px<=X1+6;px++){const k=(px-cx)/(w/2+8),ry=Math.round(top-26*Math.sqrt(Math.max(0,1-k*k)));R(m,px,ry,1,top-ry+5,((px-X0)>>3)%2?'#484a63':'#3f4057');R(m,px,ry,1,1,'#6b6e94')}
for(const px of [X0-5,X1+1]){R(m,px,top-4,5,88,'#141014');R(m,px+1,top-4,3,88,'#303243');R(m,px+1,top-4,1,88,'#484a63')}
for(let px=X0+20;px<X1-20;px+=34){R(m,px,top+40,24,2,'#1b1e37');R(m,px+2,top+30,4,10,'#bb1f72');R(m,px+8,top+33,6,7,'#515370');R(m,px+16,top+31,5,9,'#7a5cff')}
for(const px of [X0+60,cx,X1-60]){R(m,px,top-6,1,22,'#21222e');R(m,px-4,top+16,9,4,'#2e2f3f');R(m,px-3,top+20,7,2,'#65e3f7');LAMPS.push({x:px+1,y:top+21})}
{const ex=cx,ey=top-40;disc(m,ex,ey,9,'#141014');disc(m,ex,ey,8,'#7a5cff');disc(m,ex,ey,6,'#212444');R(m,ex-1,ey-7,3,14,'#38e8ff');R(m,ex-7,ey-1,14,3,'#38e8ff');disc(m,ex,ey,2,'#141014')}
for(let i=0;i<3;i++){const bx=X1-18-i*13;R(m,bx,G0-14,12,14,'#141014');R(m,bx+1,G0-13,10,13,'#453371');R(m,bx+1,G0-10,10,1,'#38e8ff');R(m,bx+1,G0-4,10,1,'#38e8ff')}}
// Château de Chillon on the east shore of the lake
{const ST='#797fa5',SM='#686e92',SD='#676a8f',SK='#515370',RF='#3a2c6a',RD='#2a2050',RH='#5a40a8';
const wall=(x0,x1,y0)=>{R(m,x0,y0,x1-x0,G0-y0,ST);for(let yy=y0+2,row=0;yy<G0;yy+=6,row++){R(m,x0,yy,x1-x0,1,SM);for(let xx=x0+(row%2?7:0);xx<x1;xx+=14)R(m,xx,yy,1,6,SM)}
for(let i=0;i<(x1-x0)*(G0-y0)/260;i++){const h=hsh(x0+i,y0,21),bx=x0+(h%Math.max(1,x1-x0-12)),by=y0+4+((h>>>8)%Math.max(1,G0-y0-10));R(m,bx,by-(by-y0-2)%6,13,5,(h>>>16)%3?'#71779c':'#8287ac')}
R(m,x0,y0,2,G0-y0,SD);R(m,x1-2,y0,2,G0-y0,SD);R(m,x0,G0-8,x1-x0,8,SD);R(m,x0,G0-8,x1-x0,1,SM)};
const crenel=(x0,x1,y0)=>{for(let x=x0;x<x1-3;x+=10){R(m,x,y0-7,6,7,ST);R(m,x,y0-7,6,1,'#868cb4');R(m,x+5,y0-7,1,7,SD)}R(m,x0,y0-1,x1-x0,2,SK)};
const roof=(x0,x1,y0,h,cone)=>{const w=x1-x0,cx=(x0+x1)/2;for(let r=0;r<h;r++){const hw=Math.max(1,(w/2+5)*(1-r/h)),c=cone?((r>>1)%2?RF:RD):((r>>2)%2?RF:RH);R(m,Math.round(cx-hw),y0-1-r,Math.round(hw*2),1,c);R(m,Math.round(cx-hw),y0-1-r,2,1,RD)}
R(m,x0-6,y0-1,w+12,2,'#1c152e');R(m,Math.round(cx),y0-h-9,1,9,'#38e8ff');disc(m,Math.round(cx),y0-h-9,1,'#83e4fc')};
const flag=(x,y)=>{R(m,x,y-22,1,22,'#21222e');for(let i=0;i<10;i++){R(m,x+1+i,y-22+Math.round(Math.sin(i*.6)),1,4,'#2e7465');R(m,x+1+i,y-18+Math.round(Math.sin(i*.6)),1,4,'#959cc5')}};
const slit=(x,y,h)=>{R(m,x-1,y-1,4,h+2,SK);R(m,x,y,2,h,'#0e0e15')};
const winA=(x,y,lit)=>{R(m,x-1,y-1,12,16,SK);R(m,x,y,10,14,lit?'#9c74fb':'#1b1b24');R(m,x+1,y-2,8,1,SK);R(m,x+2,y-3,6,1,SK);R(m,x+4,y,2,14,SK);if(lit){R(m,x+1,y+1,2,10,'#c2f1fd');WINL.push({x:x+5,y:y+7,c:'#c04aff'})}};
const torch=(x,y)=>{R(m,x,y,3,6,'#21222e');R(m,x-1,y-2,5,3,'#212444');R(m,x,y-5,3,3,'#8654fb');R(m,x+1,y-6,1,1,'#a2ebfd');LAMPS.push({x:x+1,y:y-4})};
// castle rock and footings in the shallows
for(let x=961*T;x<967*T;x+=4){const hgt=10+hsh(x,7)%14;R(m,x,G0+T,4,hgt+60,hsh(x,8)%2?'#4b4d67':'#3f4057')}
// the shore below the castle: boulders on the step, reeds in the shallows, mooring posts
for(let x=944*T;x<958*T;x+=3){if(hsh(x,11)%3)continue;const tx=Math.floor(x/T),bed=LBED(tx)*T,top=(tx<955?LKS*T-13:bed-19)-hsh(x,12)%11;for(let y=top;y<bed;y++)R(m,x+((y>>3)&1),y,1,1,y<LKS*T-9?'#3a685c':'#374e49');if(hsh(x,13)%2){R(m,x,top-4,2,5,'#3c34a0');R(m,x,top-4,1,1,'#393f6c')}}
for(const [bx,r] of [[956*T+6,7],[958*T+2,9],[959*T+10,6],[953*T+8,5]]){const by=LBED(Math.floor(bx/T))*T;disc(m,bx,by,r,'#3d3f55');disc(m,bx-2,by-2,r-3,'#4b4d68');R(m,bx-r+3,by-r+2,3,1,'#606385')}
for(const px of [957*T+4,958*T+12]){R(m,px,G0-6,4,(GY+3)*T-G0+6,'#222546');R(m,px+1,G0-6,1,(GY+3)*T-G0+6,'#31355f');R(m,px-1,G0-7,6,2,'#16172c');R(m,px,G0+4,4,1,'#101121')}
R(m,957*T+6,G0+1,24,1,'#4e5372');
// west tower rising from the water's edge (open crenellated top with a lookout)
{const x0=961*T,x1=966*T,y0=G0-12*T;wall(x0,x1,y0);crenel(x0,x1,y0);for(let y=y0+18;y<G0-30;y+=34)slit(x0+38,y,10);winA(x0+12,y0+60,1);winA(x0+56,y0+60,0);torch(x0+34,G0-40);
R(m,x0-2,y0,x1-x0+4,3,SK);flag(x0+40,y0-7)}
// curtain wall with the roofed wooden wall-walk (hoarding)
{const x0=966*T,x1=976*T,y0=G0-7*T;wall(x0,x1,y0);for(let x=x0+10;x<x1-10;x+=26)slit(x,y0+20,12);
R(m,x0,y0-14,x1-x0,14,'#212444');for(let x=x0;x<x1;x+=4)R(m,x,y0-14,1,14,'#1b1d36');R(m,x0,y0-3,x1-x0,3,'#16172c');for(let r=0;r<10;r++)R(m,x0-3+r,y0-15-r,x1-x0+6-2*r,1,r%2?RF:RD);
for(let x=x0+6;x<x1;x+=16)R(m,x,y0-11,6,5,'#111321');torch(x0+60,G0-42)}
// great hall roof trim (the hall itself is the workshop building)
// donjon: the tall central keep with its hipped roof and flag
{const x0=990*T,x1=996*T,y0=G0-17*T;wall(x0,x1,y0);for(let y=y0+16;y<G0-60;y+=40){winA(x0+20,y,y%80<40);winA(x0+64,y,y%80>=40)}slit(x0+46,G0-70,14);
R(m,x0-3,y0-4,x1-x0+6,4,SK);roof(x0,x1,y0-4,58,0);flag((x0+x1)/2+8,y0-62)}
// east curtain wall with round corner turrets (bartizans)
{const x0=996*T,x1=1007*T,y0=G0-7*T;wall(x0,x1,y0);crenel(x0+30,x1-30,y0);for(let x=x0+40;x<x1-40;x+=30)slit(x,y0+22,12);
for(const tx of [x0+2,x1-30]){R(m,tx,y0-40,28,40,ST);for(let yy=y0-38;yy<y0;yy+=6)R(m,tx,yy,28,1,SM);R(m,tx,y0-40,3,40,SD);R(m,tx+25,y0-40,3,40,SD);slit(tx+13,y0-30,9);R(m,tx+4,y0+1,20,4,SD);R(m,tx+8,y0+5,12,4,SK);roof(tx,tx+28,y0-40,34,1)}
torch(x0+90,G0-40)}
// gate tower with the arched entrance and raised portcullis
{const x0=1007*T,x1=1012*T,y0=G0-10*T;wall(x0,x1,y0);crenel(x0,x1,y0);const gx=x0+20,gw=40,gh=46;R(m,gx-4,G0-gh-6,gw+8,gh+6,SK);R(m,gx,G0-gh,gw,gh,'#0e0e15');for(let i=0;i<8;i++){const hw=Math.round(Math.sqrt(64-(i-8)**2)*2.4);R(m,gx+gw/2-hw,G0-gh-8+i,hw*2,1,'#0e0e15')}
for(let x=gx+3;x<gx+gw;x+=6)R(m,x,G0-gh-4,2,14,'#2e2f3f');R(m,gx,G0-gh+8,gw,2,'#2e2f3f');winA(x0+30,y0+24,1);slit(x0+12,y0+30,10);slit(x0+66,y0+30,10);torch(gx-10,G0-36);torch(gx+gw+7,G0-36);flag(x0+40,y0-7)}
// covered wooden bridge from the gate onto the land
{const x0=1012*T,x1=1014*T;for(const px of [x0+2,x0+16,x1-4])R(m,px,G0-34,3,34,'#1b1d36');R(m,x0,G0-36,x1-x0,3,'#212444');for(let r=0;r<8;r++)R(m,x0-2+r,G0-37-r,x1-x0+4-2*r,1,r%2?RF:RD)}
// courtyard brazier
{const x=FIRE.x;R(m,x-1,G0-14,3,14,'#21222e');R(m,x-5,G0-2,11,2,'#21222e');R(m,x-7,G0-17,15,4,'#2e2f3f');R(m,x-6,G0-18,13,1,'#484a63')}}

for(const [a,b,h,c] of [[961,966,12,'#38e8ff'],[966,976,7,'#8f5cff'],[990,996,17,'#ff3fb4'],[996,1007,7,'#8f5cff'],[1007,1012,10,'#38e8ff']]){const y=GY*T-h*T+6,x0=a*T,x1=b*T;R(m,x0,y-1,x1-x0,3,'#0c0d18');R(m,x0,y,x1-x0,1,c);for(let x=x0+30;x<x1;x+=60)neonL(x,y,44,16,c,.5);for(const q of [x0+3,x1-4]){R(m,q-1,y,3,GY*T-y,'#0c0d18');R(m,q,y,1,GY*T-y-8,c);for(let yy=y+30;yy<GY*T;yy+=60)neonL(q,yy,13,38,c,.38)}}
// runway lights and windsock
for(let x=1040;x<=1094;x+=3){const X=x*T+7;R(m,X,G0-3,3,3,'#21222e');R(m,X+1,G0-3,1,1,'#77e7f8');RWL.push({x:X+1,y:G0-3})}
{const X=1097*T+4;R(m,X,G0-50,2,50,'#484a63');for(let i=0;i<5;i++)R(m,X+2+i*4,G0-50+(i>>1),4,7-(i>>1)*2,i%2?'#8a91bc':'#5007f9')}
// crates and barrels around camp
for(const [k,x] of [['crate',997*T+2],['barrel',998*T+4],['crate',1005*T+2],['barrel',1035*T+2],['crate',1063*T],['crate',1064*T-2],['barrel',1066*T]])F(m,k,x,G0,null,[]);}
//@ TOW 22r1is
const TOW=[],PLAT=[{x0:AE0*T,x1:AED,y:AER-3}];
//@ TOW+1 179m6x9
{const ok=tx=>{for(let x=tx-1;x<=tx+3;x++){if(O(x,GY)!==STREET||B.some(b=>x>=b.x&&x<b.x+b.w)||(x>=155&&x<=161)||(x>=263&&x<=266))return false;if(B.some(b=>Math.abs(b.x+b.d-x)<=1))return false}return true};
for(const tg of [181,273]){for(let d=0;d<12;d++){const c=[tg+d,tg-d].find(ok);if(c!==undefined){TOW.push(c);break}}}}
//@ TOW+2 1ob941
for(const tx of TOW){const X=tx*T,Y=(GY-5)*T;for(let y=GY-5;y<GY;y++)so(tx,y,LADDER);PLAT.push({x0:X-4,x1:X+52,y:Y});
R(m,X+2,Y,4,GY*T-Y,'#232050');R(m,X+42,Y,4,GY*T-Y,'#232050');for(let yy=Y+8;yy<GY*T-4;yy+=18){for(let i=0;i<40;i++){R(m,X+4+i,yy+Math.round(i*16/40),1,1,'#212444');R(m,X+44-i,yy+Math.round(i*16/40),1,1,'#212444')}R(m,X+2,yy,44,2,'#16172c')}
R(m,X+3,Y,10,GY*T-Y,'rgba(0,0,0,0)');for(let yy=Y;yy<GY*T;yy+=4)R(m,X+3,yy+1,10,1,'#454b7e');R(m,X+3,Y,2,GY*T-Y,'#323760');R(m,X+11,Y,2,GY*T-Y,'#323760');
R(m,X-4,Y,56,5,'#343861');R(m,X-4,Y,56,1,'#44497a');R(m,X-4,Y+5,56,2,'#303243');for(let px=X-4;px<X+52;px+=8)R(m,px,Y-14,2,14,'#303243');R(m,X-4,Y-15,56,2,'#484a63');R(m,X-4,Y-8,56,1,'#484a63');
R(m,X-2,Y-44,2,30,'#303243');R(m,X+48,Y-44,2,30,'#303243');for(let r=0;r<12;r++){const ins=r*2;R(m,X-8+ins,Y-44-r,64-ins*2,1,r%3?'#3b2b60':'#2b2046')}R(m,X+23,Y-70,1,14,'#21222e');R(m,X+24,Y-70,9,7,'#dc147f');R(m,X+27,Y-69,3,5,'#ffffff');R(m,X+26,Y-67,7,1,'#ffffff')}
//@ drawHideoutFX zsz3g8
function drawHideoutFX(){if(!vis2(FIRE.x,FIRE.y,60))return;const x=FIRE.x-camX,y=FIRE.y-camY;for(let i=0;i<9;i++){const fh=4+Math.random()*11|0;R(g,x-6+(Math.random()*12|0),y-4-fh,2,fh,['#f8a030','#f8d060','#e05020','#fff0b0'][i%4])}}
