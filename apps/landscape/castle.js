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
{const PX=x=>x*T,PY=y=>y*T;
const FLR=[[26,29,215,249,'#777eae','#6a72a1'],[21,24,215,249,'#362858','#261c3e'],[16,19,219,245,'#2a3a5a','#1e2a44'],[11,14,223,241,'#2d214a','#1f1732']];
for(const [r0,r1,a,b,wc1,wc2] of FLR){const X0=PX(a),X1=PX(b+1),Y0=PY(r0),Y1=PY(r1+1);R(m,X0,Y0,X1-X0,Y1-Y0,wc1);
for(let xx=X0;xx<X1;xx+=6)for(let yy=Y0+4;yy<Y1-14;yy+=6)R(m,xx+((yy/6|0)%2?3:0),yy,1,1,shade(wc1,r0===26?-10:22));
R(m,X0,Y1-14,X1-X0,14,'#2b2046');R(m,X0,Y1-14,X1-X0,1,'#7a5cff');R(m,X0,Y1-9,X1-X0,1,'#1b132b');
for(let x=a+1;x<b;x+=4){const cx=PX(x)+8;R(m,cx-3,Y0,7,Y1-Y0-14,wc2);R(m,cx-3,Y0,1,Y1-Y0-14,shade(wc2,24));R(m,cx-4,Y0,9,3,'#7a5cff');R(m,cx-4,Y1-17,9,3,'#7a5cff')}
for(let x=a+3;x<b-1;x+=4){const wx=PX(x)-4;if(r0===26){win(m,wx+4,Y0+8,30,hsh(x,r0)%3>0,1)}else if((x+r0)%8<4){R(m,wx+2,Y0+10,16,20,'#7a5cff');R(m,wx+3,Y0+11,14,18,['#3a2a4a','#25283c','#29403b'][hsh(x,r0)%3]);disc(m,wx+10,Y0+18,4,'#86e4fc');R(m,wx+6,Y0+22,8,7,['#362858','#2a3a6a','#1c1a3c'][hsh(x,r0,1)%3])}else{R(m,wx+6,Y0+6,8,30,r0===11?'#7a5cff':'#42306b');R(m,wx+6,Y0+6,8,2,'#38e8ff');for(let i=0;i<4;i++)R(m,wx+6+i*2,Y0+36,1,2,'#38e8ff');disc(m,wx+10,Y0+18,2,'#38e8ff')}}
for(let x=a+4;x<b-2;x+=8){const cx=PX(x)+8,cy=Y0+10;R(m,cx,Y0,1,8,'#21222e');R(m,cx-8,cy,17,2,'#7a5cff');R(m,cx-6,cy+2,13,2,'#3a4275');for(let i=-8;i<=8;i+=4){R(m,cx+i,cy-3,1,3,'#d6f6fe');R(m,cx+i,cy-4,1,1,'#a2ebfd')}LAMPS.push({x:cx,y:cy-3,fy:Y1})}}
// carpet through the grand hall, gates
R(m,PX(214),GY*T,PX(37),3,'#42306b');R(m,PX(214),GY*T,PX(37),1,'#7a5cff');R(m,PX(214),GY*T+3,PX(37),1,'#251b3c');
// slabs and walls
for(let y=8;y<GY;y++)for(let x=212;x<=252;x++){if(O(x,y)!==PAL)continue;const X=PX(x),Y=PY(y),slab=O(x-1,y)===PAL||O(x+1,y)===PAL;
if(slab&&!(O(x,y-1)===PAL||O(x,y+1)===PAL)){R(m,X,Y,T,T,'#646a92');R(m,X,Y,T,4,'#7e87be');R(m,X,Y,T,1,'#dcdeff');R(m,X,Y+4,T,1,'#7a5cff');for(let i=0;i<T;i+=4)R(m,X+i,Y+12,2,3,'#565b79');R(m,X,Y+15,T,1,'#51536f')}
else{R(m,X,Y,T,T,'#797fa5');R(m,X,Y+7,T,1,'#606582');R(m,X+(y%2?4:11),Y,1,7,'#606582');R(m,X+(y%2?10:2),Y+8,1,8,'#606582');R(m,X,Y,1,T,'#868ebd');R(m,X+T-1,Y,1,T,'#5c5f80')}}
for(const gx of [214,250]){const X=PX(gx),Y=PY(28);R(m,X-3,Y-2,T+6,3,'#7a5cff');for(let i=0;i<T;i+=3)R(m,X+i,Y-8,1,6,'#2e2f3f');R(m,X,Y-8,T,1,'#21222e');disc(m,X+8,PY(26)+8,5,'#7a5cff');disc(m,X+8,PY(26)+8,3,'#42306b');R(m,X+7,PY(26)+5,2,6,'#38e8ff');
for(const lx of [X-14,X+T+10]){R(m,lx,GY*T-30,2,30,'#21222e');R(m,lx-2,GY*T-36,6,6,'#141014');R(m,lx-1,GY*T-35,4,4,'#68e4f7');LAMPS.push({x:lx+1,y:GY*T-33})}}
// balustrades on the terraces
const balu=(x0,x1,fy)=>{const Y=PY(fy);R(m,PX(x0),Y-11,PX(x1-x0+1),2,'#7e87be');for(let xx=PX(x0)+2;xx<PX(x1+1);xx+=5){R(m,xx,Y-9,2,9,'#777eae');R(m,xx,Y-6,2,1,'#646a92')}};
balu(214,217,20);balu(247,250,20);balu(218,221,15);balu(243,246,15);
// stakeout towers: turret shaft, lookout and cone roof
for(const tx of [214,250]){const X=PX(tx),cx=X+8;R(m,X-6,PY(12),T+12,PY(8),'#646a92');for(let yy=PY(12);yy<PY(20);yy+=8)R(m,X-6,yy,T+12,1,'#67698e');for(let i=0;i<3;i++){R(m,X-4,PY(14)+i*40,4,8,'#1b1b24');R(m,X+T,PY(14)+i*40,4,8,'#1b1b24')}
R(m,X-24,PY(12),T+48,4,'#343861');R(m,X-24,PY(12),T+48,1,'#44497a');for(let xx=X-24;xx<X+T+24;xx+=6)R(m,xx,PY(12)-12,2,12,'#232646');R(m,X-24,PY(12)-13,T+48,2,'#343861');
for(let r=0;r<22;r++){const hw=Math.round(26-r*1.1);R(m,cx-hw,PY(12)-40-r,hw*2,1,r%3?'#2a3a6a':'#1e2a50')}R(m,cx-27,PY(12)-40,54,2,'#7a5cff');for(const px of [cx-22,cx+20])R(m,px,PY(12)-40,2,26,'#303243');
R(m,cx,PY(12)-76,1,14,'#21222e');R(m,cx+1,PY(12)-76,9,6,'#1dd7f3');R(m,cx+1,PY(12)-73,9,3,'#d4147a');LAMPS.push({x:cx,y:PY(12)-22,fy:PY(12)})}
// palace ladders (above the street)
for(let y=9;y<GY;y++)for(let x=212;x<=252;x++)if(O(x,y)===LADDER){const X=PX(x),Y=PY(y);R(m,X+3,Y,2,T,'#323760');R(m,X+11,Y,2,T,'#323760');for(let i=0;i<4;i++)R(m,X+3,Y+2+i*4,10,1,'#454b7e')}
// throne
{const cx=PX(232)+8,by=PY(15);R(m,cx-30,by-3,60,3,'#42306b');R(m,cx-30,by-3,60,1,'#38e8ff');R(m,cx-14,by-36,28,33,'#141014');R(m,cx-13,by-35,26,32,'#7a5cff');R(m,cx-9,by-30,18,18,'#42306b');R(m,cx-11,by-14,22,5,'#bb196f');R(m,cx-13,by-35,26,2,'#b8a4ff');for(const o of [-12,-5,2,9])R(m,cx+o,by-40,3,5,'#38e8ff');disc(m,cx,by-24,3,'#38e8ff');R(m,cx-15,by-12,4,9,'#3a4275');R(m,cx+11,by-12,4,9,'#3a4275')}
// roof: parapet merlons, cupola and the blimp dock
{const Y=PY(10);for(let xx=PX(222);xx<PX(243);xx+=10){R(m,xx,Y-6,6,6,'#797fa5');R(m,xx,Y-6,6,1,'#868ebd')}
const cx=PX(232)+8;R(m,cx-28,Y-20,56,20,'#7e87be');for(let xx=cx-24;xx<cx+24;xx+=8)R(m,xx,Y-18,3,18,'#6a72a1');for(let r=0;r<22;r++){const hw=Math.round(30*Math.sqrt(1-(r/22)**2));R(m,cx-hw,Y-21-r,hw*2,1,r%4?'#7a5cff':'#3a4275')}R(m,cx-1,Y-52,2,10,'#38e8ff');disc(m,cx,Y-54,2,'#38e8ff');
for(let x=243;x<=247;x++){const X=PX(x);R(m,X,Y,T,5,'#343861');R(m,X,Y,T,1,'#44497a');R(m,X+(x%2)*8,Y+1,1,4,'#232647')}for(let xx=PX(243);xx<PX(248);xx+=8)R(m,xx,Y-10,2,10,'#303243');R(m,PX(243),Y-11,PX(5),2,'#484a63');
const mx2=PX(247)+12;R(m,mx2,Y-70,3,70,'#303243');R(m,mx2-3,Y-72,9,3,'#7a5cff');disc(m,mx2+1,Y-60,3,'#7a5cff');LAMPS.push({x:mx2+1,y:Y-74,fy:Y});
for(const [cx2,k] of [[PX(244)+2,'#393f6c'],[PX(244)+18,'#272a4f']]){R(m,cx2,Y-12,14,12,'#141014');R(m,cx2+1,Y-11,12,11,k);R(m,cx2+1,Y-11,12,1,'#4a5285');R(m,cx2+5,Y-8,4,4,'#7a5cff')}}}
//@ PAL0 1ytehuy
const PAL0=214,PAL1=250,PWL=[];
//@ FAC 8qtvww
const FAC=document.createElement('canvas');
//@ FAC+1 1qjv0na
FAC.width=(PAL1-PAL0+1)*T;
//@ FAC+2 49p17u
FAC.height=20*T;
//@ FAC+3 1wzv09z
{const f=FAC.getContext('2d'),FX0=PAL0*T,FY0=10*T;
const box=(tx0,tx1,r0,r1,floors)=>{const X=tx0*T-FX0,Y=r0*T-FY0,W=(tx1-tx0+1)*T,H=(r1-r0+1)*T;
R(f,X,Y,W,H,'#6d77ad');
for(let yy=Y;yy<Y+H;yy+=6){R(f,X,yy,W,1,'#5f689b');const off=((yy-Y)/6|0)%2?0:9;for(let xx=X+off;xx<X+W;xx+=18)R(f,xx,yy,1,6,'#5f689b')}
R(f,X,Y,W,3,'#7e87be');R(f,X,Y+3,W,1,'#7a5cff');R(f,X,Y+H-2,W,2,'#575c80');
R(f,X,Y,4,H,'#5f6798');R(f,X+W-4,Y,4,H,'#5f6798');
for(const [fr0,fr1] of floors){const fy0=(fr0-r0)*T+Y,fh=(fr1-fr0+1)*T;
if(fr0>r0){R(f,X,fy0-T+4,W,6,'#7e87be');R(f,X,fy0-T+4,W,1,'#dcdeff');R(f,X,fy0-T+9,W,1,'#7a5cff');for(let i=X+2;i<X+W;i+=5)R(f,i,fy0-T+10,2,3,'#5d6490')}
for(let tx=tx0+1;tx<tx1;tx+=3){const px=(tx-tx0)*T+X;
R(f,px-3,fy0+2,4,fh-4,'#7983bb');R(f,px-3,fy0+2,1,fh-4,'#caf3fe');R(f,px-4,fy0+2,6,2,'#7a5cff');R(f,px-4,fy0+fh-4,6,2,'#575c80')}
for(let tx=tx0+2;tx<tx1-1;tx+=3){const wx=(tx-tx0)*T+X+2,ground=fr1===29;
if(ground&&(tx>=228&&tx<=235))continue;if(ground&&(tx<=216||tx>=248))continue;
const wy=fy0+(fh-44)/2+6|0,ww=22,wh=32;
R(f,wx-2,wy-2,ww+4,wh+4,'#7a5cff');R(f,wx,wy,ww,wh,'#9c74fb');R(f,wx,wy,ww,4,'#a2ebfd');
R(f,wx+(ww>>1)-1,wy,2,wh,'#323760');R(f,wx,wy+(wh>>1),ww,2,'#323760');
R(f,wx+2,wy-4,ww-4,2,'#7a5cff');R(f,wx+5,wy-6,ww-10,2,'#7a5cff');
R(f,wx-3,wy+wh+2,ww+6,3,'#7e87be');R(f,wx-3,wy+wh+4,ww+6,1,'#575c80');
R(f,wx+2,wy+2,3,wh-6,'#c2f1fd');
PWL.push({x:FX0+wx+ww/2,y:FY0+wy+wh/2})}}};
box(PAL0,PAL1,21,29,[[21,24],[26,29]]);box(218,246,16,19,[[16,19]]);box(222,242,11,14,[[11,14]]);
// stone string courses over the floor slabs, so no ladder holes or rooms show through the front
for(const [a,b2,row] of [[218,246,20],[222,242,15]]){const X=a*T-FX0,Y=row*T-FY0,W=(b2-a+1)*T;R(f,X,Y,W,T,'#6d77ad');for(let xx=X+4;xx<X+W;xx+=18)R(f,xx,Y+5,1,6,'#5f689b');R(f,X,Y,W,2,'#7e87be');R(f,X,Y+2,W,1,'#7a5cff');R(f,X,Y+T-4,W,4,'#5f6798');R(f,X,Y+T-4,W,1,'#7e87be');for(let xx=X+2;xx<X+W;xx+=6)R(f,xx,Y+T-3,3,2,'#575c80');R(f,X,Y,3,T,'#5f6798');R(f,X+W-3,Y,3,T,'#5f6798')}
// grand central door
{const dx=230*T-FX0,dw=5*T,dy=26*T-FY0,dh=4*T;R(f,dx-4,dy-6,dw+8,dh+6,'#7a5cff');R(f,dx-2,dy-4,dw+4,dh+4,'#7e87be');
R(f,dx,dy,dw,dh,'#2a1f44');R(f,dx+2,dy+2,dw/2-3,dh-2,'#3d2d64');R(f,dx+dw/2+1,dy+2,dw/2-3,dh-2,'#3d2d64');
for(let i=0;i<4;i++){R(f,dx+6,dy+8+i*14,dw/2-12,8,'#483575');R(f,dx+dw/2+6,dy+8+i*14,dw/2-12,8,'#483575')}
R(f,dx+dw/2-1,dy,2,dh,'#191229');disc(f,dx+dw/2-6,dy+dh/2+4,2,'#68e4f7');disc(f,dx+dw/2+5,dy+dh/2+4,2,'#68e4f7');
R(f,dx+10,dy-14,dw-20,8,'#7a5cff');R(f,dx+14,dy-12,dw-28,4,'#68e4f7');
R(f,dx-12,dy-30,dw+24,10,'#7e87be');R(f,dx-12,dy-30,dw+24,2,'#dcdeff');R(f,dx-12,dy-21,dw+24,1,'#7a5cff');
for(let i=0;i<5;i++)R(f,dx-12+i*((dw+20)/4),dy-34,4,4,'#7e87be');
R(f,dx-10,dh+dy-3,dw+20,3,'#42306b')}
// side gates (iron grilles)
for(const gx of [PAL0,PAL1-1]){const X=gx*T-FX0,Y=28*T-FY0,W=2*T,H=2*T;R(f,X,Y-4,W,H+4,'#1b1b24');R(f,X+2,Y-2,W-4,H+2,'#24273c');
for(let i=X+3;i<X+W-2;i+=4)R(f,i,Y-2,1,H+2,'#7a5cff');R(f,X+2,Y+8,W-4,1,'#7a5cff');R(f,X+2,Y+18,W-4,1,'#7a5cff')}
// balcony over the door
{const bx=227*T-FX0,by=25*T-FY0;R(f,bx,by,11*T,4,'#7e87be');R(f,bx,by+4,11*T,2,'#575c80');for(let i=bx+2;i<bx+11*T;i+=5){R(f,i,by-10,2,10,'#7e87be')}R(f,bx,by-12,11*T,2,'#7a5cff')}
// banners on the facade
for(const X0 of [218*T,245*T]){const X=X0-FX0,Y=21*T-FY0+4;R(f,X-1,Y-1,12,2,'#323760');R(f,X,Y,10,40,'#42306b');R(f,X+8,Y,2,40,'#322451');R(f,X,Y,10,2,'#7a5cff');R(f,X+3,Y+12,4,10,'#7a5cff');R(f,X+4,Y+14,2,6,'#68e4f7');R(f,X,Y+40,4,4,'#42306b');R(f,X+6,Y+40,4,4,'#42306b');R(f,X+1,Y+43,2,1,'#7a5cff');R(f,X+7,Y+43,2,1,'#7a5cff')}
}
//@ palIn 1s6gtwa
function palIn(x,y){const tx=x/T,ty=y/T;return (tx>=PAL0&&tx<PAL1+1&&ty>=20&&ty<30)||(tx>=218&&tx<247&&ty>=15&&ty<20)||(tx>=222&&tx<243&&ty>=10&&ty<15)}
//@ palIn+1 1ohwt0u
for(let i=0;i<PWL.length;i++)PWL[i].c=['#38a8ff','#8f5cff','#ff4fb4'][i%3];
//@ palIn+2 1xw3uv2
for(const [tx,ty,rx,c] of [[232,20.5,300,'#8f5cff'],[232,15.4,230,'#ff3fb4'],[232,10.2,170,'#38e8ff']])NL.push({x:tx*T+8,y:ty*T,rx,ry:16,c,a:.45,pal:1});
//@ drawPalFacade pv3j7s
function drawPalFacade(VW){if(inPal||inside)return;const X=PAL0*T-camX,Y=10*T-camY;if(X>VW+20||X+FAC.width<-20)return;g.drawImage(FAC,Math.round(X),Math.round(Y))}
//@ drawPalFacade+1 107693d
for(const l of LAMPS)if(palIn(l.x,(l.fy||l.y)-4))l.pal=1;
//@ drawPalaceFX 180hn1w
function drawPalaceFX(){if(!vis2(RSHX+250,RSHY+66,270))return;ln(RSHX+255-camX,RSHY+128-camY,247*T+13-camX,10*T-72-camY,'#5a5b7e');ln(RSHX+185-camX,RSHY+128-camY,221*T-camX,15*T-camY,'#3c3d56');drawAirship('big',RSHX+250-camX,RSHY+74-camY,-1,0)}
