// Background of the city: mountains, far shore, four rows of city, lake forest. Keep the "//@" lines as they are.
//@ layer fnyezb
function layer(w,h,fn){const c=document.createElement('canvas');c.width=w;c.height=h;fn(c.getContext('2d'),w,h);return c}
//@ mtVol new
// a snow volcano: centre x, height, half width, width of the flat top. Ridges run down from the top; snow lies deeper in the gullies
function mtVol(c,cx,hh,hw,tw,sd,C){const H=c.canvas.height,nz=(a,k)=>(hsh(Math.floor(a),k,sd)%1000)/1000,nl=(a,k)=>{const f=Math.floor(a),u=a-f;return nz(f,k)*(1-u)+nz(f+1,k)*u};
for(let x=Math.floor(cx-hw);x<=cx+hw;x++){const d=Math.abs(x-cx),u=clamp((d-tw)/(hw-tw),0,1),top=hh*Math.pow(1-u,1.28)*(1-.05*u)+(d<tw?Math.sin((x-cx)*.42)*1.5+(x<cx?0:-2.5):0)+(nl(x/7,1)-.5)*7*Math.min(1,u*5)*(1-u);if(top<1)continue;
for(let y=0;y<top;y++){const dn=top-y,ab=hh-y,di=OPX(x,y)-.5,a=(x-cx)/(ab*.62+tw*1.3),rg=a*3.1+(nl(ab/13+a*2,2)-.5)*1.1+(nl(ab/5+x/9,3)-.5)*.34+7,f=((rg%1)+1)%1,id=Math.floor(rg),nr=nz(id,6),lit=f<.42+.22*nr-(a>.5?.2:0),
rock=f>.38&&f<.38+(.10+.3*nr)*clamp((ab-hh*.16)/(hh*.34),0,1)*(nl(ab/6+x/15,8)>.32?1:.2),sl=hh*(.40+.2*nz(id,4)+.12*(.5-Math.abs(f-.5))+.1*nl(x/4,5));
let k;if(ab<sl+di*6&&!rock)k=lit?0:1;else if(ab<sl*1.45&&nl(rg*6+ab/11,9)>.66&&!rock)k=lit?0:1;else k=lit?2:3;if(dn<2&&ab<sl)k=0;const q=clamp((ab/hh-.62)/.38,0,1);if(q>0&&OPX(x+1,y+2)<q*.85)k=4;R(c,x,H-1-y,1,1,C[k])}}}
//@ OPX new
const OPX=(x,y)=>[0,8,2,10,12,4,14,6,3,11,1,9,15,7,13,5][(x&3)+(y&3)*4]/16;
//@ mtRow new
// a jagged range: peaks between lo and hi high, snow above the line sn
function mtRow(c,lo,hi,step,sd,C,sn){const H=c.canvas.height,W=c.canvas.width,r=mkR(sd),P=[];let x=-30;while(x<W+60){P.push([x,lo+(hi-lo)*Math.pow(r(),1.3)]);x+=step*(.5+r());P.push([x,lo*(.55+r()*.4)]);x+=step*(.35+r()*.6)}
for(let i=0;i+1<P.length;i++){const [x0,h0]=P[i],[x1,h1]=P[i+1],up=h1>h0;for(let X=Math.round(x0);X<Math.round(x1);X++){if(X<0||X>=W)continue;const u=(X-x0)/(x1-x0),j=(hsh(X>>1,sd,911)%5)-2,top=h0+(h1-h0)*u+j*.7;for(let y=0;y<top;y++){const dn=top-y,m1=((X*(up?1:-1)+y*1.4+hsh(X>>3,y>>3,912)%5)%13+13)%13;let k=up?(m1<4?2:3):(m1<5?3:2);if(sn&&y>sn+((X*3+hsh(X>>2,sd,913)%9)%11)-4&&(m1<7||dn<4))k=up?1:0;const q=clamp(1-y/(lo*1.1),0,1);if(OPX(X,y)<q*.8)k=4;R(c,X,H-1-y,1,1,C[k])}}}}
//@ PANO bpxrms
const PANO=document.createElement('canvas');
//@ PANO+1 1gm40zg
PANO.width=1700;
//@ PANO+2 wxqnzv
PANO.height=150;
//@ PANO+3 12te2k4
// Seattle: the Cascades, with Mount Rainier over the city, Glacier Peak, Mount Baker and the cut top of Mount St. Helens; dark fir hills in front
{const c=PANO.getContext('2d'),far=['#c9cfec','#959ccb','#7c80ae','#6a6e9e','#7a76a8'];mtRow(c,30,62,34,611,far,38);
mtVol(c,790,70,120,5,41,far);mtVol(c,1160,96,170,6,42,['#dfe4f8','#a3add8','#7478a6','#5f6394','#77729f']);mtVol(c,1500,74,150,30,43,far);
mtRow(c,18,40,26,612,['#aab2da','#8088ba','#666b9a','#565b8a','#6b6896'],34);
mtVol(c,345,146,262,19,44,['#eef1ff','#a7b1de','#6a6e9c','#53578a','#726d9c']);
const H=PANO.height,r=mkR(613);let h=16;for(let x=0;x<PANO.width;x++){h=clamp(h+(r()-.5)*1.6,10,24);const w=h+5*Math.sin(x*.013)+3*Math.sin(x*.041);R(c,x,H-w|0,1,40,'#474c72');if(x%3===0){const q=3+hsh(x,1,914)%5;for(let i=0;i<q;i++)R(c,x-(i>>1),(H-w|0)-q+i,1+(i>>1)*2,1,'#474c72')}}
for(let x=0;x<PANO.width;x++){const w=9+3*Math.sin(x*.021+1)+2*Math.sin(x*.07);R(c,x,H-w|0,1,20,'#363a5e');if(x%4===0){const q=3+hsh(x,2,914)%5;for(let i=0;i<q;i++)R(c,x-(i>>1),(H-w|0)-q+i,1+(i>>1)*2,1,'#363a5e')}}}
//@ WDOT 57bfhy
const WDOT=['#ffc874','#7ae0ff','#ff8ad8','#b49cff'];
//@ dzc x9nnod
const dzc=(f,a,b,lo)=>lx=>{const tx=((lx-250)/f+250)/T;return tx<a?1:tx>b?lo:1-(1-lo)*(tx-a)/(b-a)};
//@ D2 pm8wdk
const D2=dzc(.3,405,478,.22),D1=dzc(.45,395,472,.12),D3=dzc(.62,385,440,0),D4=dzc(.88,376,402,0);
//@ foot 15tabnf
const foot=(c,x,bw,h,d)=>{if(d<.55)c.clearRect(x,h-1,bw,1)};
//@ seaTower new
// the towers one knows Seattle by: 0 three black curved slabs, 1 slim white tower with a pyramid, 2 tower on a narrow foot, 3 stepped round top, 4 slanted glass
function seaTower(c,x,h,k,r){const w=(X,Y,W,H,p,q)=>{for(let yy=Y+3;yy<h-2;yy+=3)for(let xx=X+2;xx<X+W-1;xx+=3)if(yy<Y+H&&r()<p)R(c,xx,yy,1,1,r()<.8?q:'#ffffff')};
if(k===0){for(const [o,bw,bh,col] of [[22,13,112,'#1d1b38'],[0,14,130,'#211f40'],[11,15,150,'#191732']]){for(let y=0;y<bh;y++){const b=Math.round(2.5*Math.sin(y/bh*Math.PI));R(c,x+o+b,h-1-y,bw-b,1,col);R(c,x+o+b,h-1-y,1,1,'#4a4884')}R(c,x+o,h-bh-1,bw,1,'#6a68a8');w(x+o,h-bh,bw,bh,.2,'#9ae0ff')}NE2.push({x:x+18,y:h-153,c:'#ff3050',blink:1,r:5});R(c,x+18,h-158,1,8,'#4a4884')}
if(k===1){R(c,x,h-84,15,84,'#6a6c98');R(c,x,h-84,2,84,'#8c8ebc');R(c,x+3,h-98,9,14,'#62648e');for(let i=0;i<16;i++)R(c,x+3+(i*4.5/16|0),h-99-i,Math.max(1,9-(i*9/16|0)),1,'#8c8ebc');R(c,x+7,h-122,1,8,'#c8ccec');NE2.push({x:x+7,y:h-118,c:'#8ae8ff',r:9});w(x,h-84,15,84,.3,'#ffd890')}
if(k===2){for(let y=0;y<26;y++){const b=Math.round(9*Math.pow(1-y/26,1.8));R(c,x+b,h-1-26+26-y,26-2*b,1,'#5a5c88')}R(c,x,h-112,26,87,'#3a3c68');for(let i=0;i<26;i+=3)R(c,x+i,h-112,1,87,'#565a8c');w(x,h-112,26,85,.22,'#ffe0b0');R(c,x,h-112,26,1,'#a0a4d4')}
if(k===3){R(c,x,h-104,28,104,'#34366a');R(c,x+3,h-116,22,12,'#3c3e74');for(let i=0;i<10;i++){const q=Math.sqrt(100-i*i)|0;R(c,x+14-q,h-117-i,q*2,1,i%3?'#46498a':'#7a7ec4')}R(c,x,h-104,1,104,'#6a6eb4');R(c,x+13,h-104,2,104,'#4a4e90');w(x,h-104,28,104,.3,'#8ae8ff');NE2.push({x:x+14,y:h-120,c:'#8ae8ff',r:14})}
if(k===4){for(let i=0;i<20;i++)R(c,x+i,h-96-i*1.4,1,96+i*1.4,i<2?'#5a6cae':'#2a3566');for(let i=0;i<20;i++)R(c,x+i,(h-96-i*1.4)|0,1,1,'#8ae8ff');for(let y=h-90;y<h;y+=7)for(let i=0;i<20;i++)R(c,x+i,(y-i*.5)|0,1,1,'#3f4f90');w(x,h-96,20,96,.2,'#8ae8ff');NE2.push({x:x+19,y:h-123,c:'#8ae8ff',r:10})}}
//@ CITY2 o9s90e
const CITY2=layer(3400,160,(c,w,h)=>{let x=0;const r=mkR(311);while(x<w){const dd=D2(x);if(dd<1&&r()>dd){x+=10+(r()*40|0);continue}const x00=x,k=r(),col=['#2c2650','#282a54','#332650'][r()*3|0],hi=shade(col,16),wc2=WDOT[r()*4|0];
const wins=(X,Y,W,H,p)=>{for(let yy=Y+3;yy<h-2;yy+=4)for(let xx=X+2;xx<X+W-2;xx+=3)if(r()<p)R(c,xx,yy,1,2,r()<.75?wc2:WDOT[r()*4|0])};
if(k<.2){const bw=34+(r()*26|0),bh=60+(r()*30|0),st=3;for(let i=0;i<st;i++){const ins=i*(bw/8|0),hh=bh*(.5+.25*i)|0;R(c,x+ins,h-hh,bw-2*ins,hh,shade(col,i*5));R(c,x+ins,h-hh,bw-2*ins,1,wc2)}wins(x+2,h-bh*.5,bw-4,bh,.3);R(c,x+(bw>>1),h-bh-16,1,16,hi);NE2.push({x:x+(bw>>1),y:h-bh-17,c:'#ff3050',blink:1,r:4});x+=bw}
else if(k<.32){const bw=13+(r()*8|0),bh=95+(r()*40|0);R(c,x,h-bh,bw,bh,col);R(c,x,h-bh,1,bh,hi);const nc=NEON[r()*4|0];R(c,x+(bw>>1),h-bh+4,1,bh-10,nc);wins(x,h-bh,bw,bh,.22);for(let i=0;i<6;i++)R(c,x+2+i*.5,h-bh-i-1,Math.max(1,bw-4-i),1,col);R(c,x+(bw>>1),h-bh-18,1,12,hi);NE2.push({x:x+(bw>>1),y:h-bh+bh*.35,c:nc,r:18},{x:x+(bw>>1),y:h-bh-19,c:'#ff3050',blink:1,r:4});x+=bw+3}
else if(k<.42){const bw=26+(r()*12|0),bh=70+(r()*35|0),nc=NEON[r()*4|0];R(c,x,h-bh,bw,bh,col);wins(x,h-bh+20,bw,bh,.28);R(c,x+3,h-bh+4,bw-6,14,'#140e2a');for(let yy=0;yy<12;yy+=2)R(c,x+4,h-bh+5+yy,3+(r()*(bw-12)|0),1,nc);NE2.push({x:x+bw/2,y:h-bh+11,c:nc,r:20});x+=bw+1}
else{const bw=11+(r()*22|0),bh=45+(r()*65|0);R(c,x,h-bh,bw,bh,col);R(c,x,h-bh,1,bh,hi);R(c,x,h-bh,bw,1,hi);if(r()<.35)for(let i=0;i<bw;i++)R(c,x+i,h-bh-(i*.5|0),1,(i*.5|0)+1,col);wins(x,h-bh,bw,bh,.24);if(r()<.4){R(c,x+bw-4,h-bh-14,1,14,hi)}x+=bw+(r()*2|0)}foot(c,x00,x-x00,h,dd)}
for(const [x2,k] of [[330,0],[560,3],[705,1],[930,2],[1130,4],[1290,0],[1480,1],[1660,3],[1890,2],[2080,4],[2560,0],[2790,2],[3020,1]])if(D2(x2)>.8)seaTower(c,x2,h,k,r)});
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
//@ DF 195d0b6
const DF=(f,a,b)=>lx=>{const tx=930+((lx-250)/f+250)/T;return clamp((tx-a)/(b-a),0,1)},DF1=DF(.28,948,992),DF2=DF(.55,952,996);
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
//@ miniNeedle new
// the Space Needle from far away: x = middle, y = foot, h = height
function miniNeedle(c,x,y,h){const a='#c4cbe8',b='#8088b4';for(let i=0;i<h*.72;i++){const u=i/(h*.72),w=u<.62?1+h*.07*Math.pow(1-u/.62,1.7):1+h*.045*Math.pow((u-.62)/.38,2);R(c,Math.round(x-w),y-i,1,1,a);R(c,Math.round(x+w),y-i,1,1,b);if(i%2)R(c,x,y-i,1,1,b)}const t0=y-h*.72|0,W=h*.17;R(c,Math.round(x-W*.6),t0,Math.round(W*1.2),1,b);R(c,Math.round(x-W),t0-2,Math.round(W*2),2,a);R(c,Math.round(x-W*.8),t0-3,Math.round(W*1.6),1,'#8ae8ff');R(c,Math.round(x-W*.7),t0-5,Math.round(W*1.4),2,a);R(c,Math.round(x-W*.25),t0-7,Math.round(W*.5)+1,2,b);R(c,x,y-h,1,h*.22|0,a);R(c,x,y-h-1,1,1,'#ff5a6a')}
//@ LAKEW 1gut935
const LAKEW=(()=>{const S=SEC[1],f=.45,w=Math.ceil((S.x1-S.x0)*T*f+900),h=90;return layer(w,h,(c)=>{const r=mkR(417);let x=0;while(x<w){const tx=S.x0+((x-250)/f+250)/T,dc=tx<560?clamp((560-tx)/70,0,1):0,df=tx>872?clamp((tx-872)/50,0,1):0;
if(dc>0&&r()<dc){const bw=12+(r()*26|0),bh=Math.round((16+r()*46)*(.4+.6*dc)),col=['#3e3a4c','#3a3648','#343648'][r()*3|0],top=h-3-bh,rs=r();R(c,x,top,bw,bh,col);R(c,x,top,1,bh,shade(col,10));R(c,x+bw-1,top,1,bh,shade(col,-8));
if(rs<.4)for(let i=0;i<bw;i++)R(c,x+i,top-(i*.45|0),1,(i*.45|0)+1,i%5?col:shade(col,14));
else if(rs<.65){R(c,x+3,top-5,bw-6,5,shade(col,8));R(c,x+3,top-5,bw-6,1,'#8ae8ff');R(c,x+(bw>>1),top-17,1,12,'#5a5c80')}
else{R(c,x,top-2,bw,2,shade(col,-14));R(c,x+2,top-1,bw-4,1,['#38e8ff','#ff3fb4','#ffa83a'][x%3])}
for(let yy=top+4;yy<h-6;yy+=6)for(let xx=x+2;xx<x+bw-3;xx+=4){const q=r();if(q<.24){R(c,xx,yy,2,3,WDOT[q*1e3&3])}else if(q<.5)R(c,xx,yy,2,3,shade(col,-12))}
R(c,x-1,h-3,bw+2,3,'#2c2a3a');if(r()<.3){R(c,x+2,h-6,1,3,'#21212d');R(c,x+1,h-7,3,1,'#5ae1f6')}x+=bw+(r()*3|0)}
else if(df>0&&r()<df){pine(c,x,h-2,Math.round((14+r()*26)*(.5+.5*df)),'#3a4c50','#46585c');R(c,x-3,h-3,9,3,'#2d3836');x+=4+(r()*5|0)}else x+=6+(r()*10|0)}
miniNeedle(c,330,h-3,82);{const cx=408,cy=h-26;for(let a=0;a<48;a++){const q=a/48*Math.PI*2;R(c,Math.round(cx+Math.cos(q)*20),Math.round(cy+Math.sin(q)*20),1,1,a%2?'#8ae8ff':'#ffffff');if(a%4===0)for(let k=3;k<20;k+=2)R(c,Math.round(cx+Math.cos(q)*k),Math.round(cy+Math.sin(q)*k),1,1,'#5a6494')}for(let i=0;i<24;i++){R(c,cx-(i/3|0),cy+i,1,1,'#a0a8d4');R(c,cx+(i/3|0),cy+i,1,1,'#a0a8d4')}R(c,cx-16,h-3,34,3,'#2c2a3a')}})})();
//@ SHORE 8l8jsz
const SHORE=[
shoreLayer(0,401,tx=>({city:.92,forest:.05})),
shoreLayer(1,402,Object.assign(tx=>({city:tx<600?clamp((600-tx)/120,0,1)*.95:0,forest:tx>820?clamp((tx-820)/80,0,1):tx<640?.15:0}),{extra:[(c,w,h,f,S)=>{
 const at=tx=>Math.round(250+((tx-S.x0)*T-250)*f);
 for(const tx of [660,705,748,790]){const x=at(tx);R(c,x,h-4,9,2,'#2e3046');for(let i=0;i<7;i++)R(c,x+3-((i/2)|0),h-5-i,1+((i/2)|0),1,'#d8d4c8');R(c,x+4,h-12,1,8,'#2e3046')}
 {const x=at(725);R(c,x,h-5,22,3,'#2a2c40');R(c,x+4,h-8,12,3,'#3a3c52');R(c,x+7,h-11,8,3,'#d8dcf0');R(c,x-2,h-5,26,1,'#d8dcf0');for(let i=0;i<4;i++)R(c,x+6+i*4,h-7,1,1,'#e8c880')}
 {const x=at(918);R(c,x,h-4,18,3,'#3a3c54');for(let i=0;i<13;i++)R(c,x+6+(i>8?1:0),h-5-i,i>8?3:5,1,i%5<2?'#c4543a':'#d8dcf0');R(c,x+7,h-20,3,2,'#ffe8a0');R(c,x+6,h-21,5,1,'#3a3c54');R(c,x+12,h-8,6,5,'#5a5c78')}}]})),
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
