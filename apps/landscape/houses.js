// House fronts, shop windows, signs, graffiti. Keep the "//@" lines as they are.
//@ NEO jnpm9d
const NEO=['#38e8ff','#ff3fb4','#8f5cff','#2affc0','#ffa83a'];
//@ dim bl2g9
const dim=(h,k)=>{const n=parseInt(h.slice(1),16);return '#'+((1<<24)|(((n>>16)*k|0)<<16)|((((n>>8)&255)*k|0)<<8)|((n&255)*k|0)).toString(16).slice(1)};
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
//@ BULB i9790t
const BULB=[],BEAM=[],FIREB=[],STEAMV=[],DANCE=[],ALX={0:[300,395],3:[1493,1560],4:[1804,1871],5:[2134],7:[2419,2589],8:[2763],12:[3598]},DNX={3:[1540,1607],4:[1890],5:[2048],6:[2226,2321],7:[2612],8:[2801],9:[3037]};
//@ PAQC 135dh7d
const PAQC=['#ff2f8a','#c03aff','#ff4a3a','#2affc0','#ffa83a','#38e8ff'];
//@ signW qxxk74
const signW=(s,x,y,col,sc=1,fl)=>{{const o=Math.min(sc,2);ptxt(m,s,x+o,y+o,dim(col,.35),sc)};ptxt(m,s,x,y,shade(col,50),sc);SGN.push({s,x,y,c:shade(col,40),sc,w:pfw(s,sc),fl,sx:x})};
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
//@ GOLD 1p7tqa7
const GOLD='#e8b84a',GOLDH='#ffe6a0';
