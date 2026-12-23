// The mountains behind the mountain towns. Keep the "//@" lines as they are.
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
//@ mkAlps 1q7u4fw
function mkAlps(){if(ALP)return;const P=(n,W,h0,h1,s,sd)=>Array.from({length:n},(_,i)=>[(i+.2+(hsh(i,sd,611)%60)/100)*W/n,h0+hsh(i,sd,612)%(h1-h0),s*(.8+(hsh(i,sd,613)%50)/100)]);
const lights=(c,W,H,n,sd,y0,y1)=>{for(let i=0;i<n;i++){const x=hsh(i,sd,621)%(W-30),y=H-y0-hsh(i,sd,622)%(y1-y0);for(let k=0;k<4+hsh(i,sd,623)%6;k++){const px=x+hsh(i,k,624)%26,py=y+hsh(i,k,625)%7;R(c,px,py,2,2,'#1a1830');R(c,px,py+1,1,1,['#ffd890','#ffb860','#38e8ff','#ff9ad0'][hsh(i,k,626)%4])}}};
ALP={A:mkAlp(1500,190,{sd:31,r:16,sn:92,sw:46,pk:[...P(9,1500,92,176,1.05,3),[700,186,1.2],[742,176,1.5],[664,172,1.4]],c:['#e6ecff','#cdd8fa','#8f9ed6','#7b8ac6','#6d6fa8','#5f6199','#55588e','#4c4f84','#474a80','#3e4175','#8a86c0']}),
B:mkAlp(1300,150,{sd:52,r:14,sn:104,sw:34,tr:52,pk:P(9,1300,66,142,.92,5),lo:20,c:['#c4d0f4','#aab8e6','#7482c0','#6474b2','#4e507e','#444672','#2f4660','#28405a','#333660','#2b2e56','#5c5c98'],fn:(c,W,H)=>lights(c,W,H,16,7,8,44)}),
C:mkAlp(1100,96,{sd:77,r:7,tr:140,pk:P(8,1100,40,86,.42,9),lo:26,c:['#fff','#fff','#fff','#fff','#2c3a56','#2c3a56','#24405a','#1d3550','#22304c','#1c2944','#343a66'],fn:(c,W,H)=>{const d=c.getImageData(0,0,W,H).data;for(let x=0;x<W;x+=4){let y=0;while(y<H&&!d[(y*W+x)*4+3])y++;const h=6+hsh(x,1,631)%8;pine(c,x,y+h*.5,h,'#1f3852','#182c46')}lights(c,W,H,12,8,14,40)}}),
D:layer(1300,92,(c,W,H)=>{for(let k=0;k<2;k++)for(let i=0;i<78;i++){const x=(i*W/78+hsh(i,k,641)%14)%W,h=(k?34:46)+hsh(i,k,642)%(k?30:40);if(!k&&hsh(i,5,643)%5===0)continue;for(const q of [x,x-W,x+W])if(q>-30&&q<W+30)pine(c,q,H-2,h,k?'#1b3044':'#22394e',k?'#142436':'#1a2c42',!k&&h>62)}R(c,0,H-6,W,6,'#152434')}),
S:layer(620,168,(c,W,H)=>{// two hills with the harbor antennas
for(const [cx,h,w,sd] of [[170,96,150,1],[430,84,170,2]]){for(let x=Math.max(0,cx-w);x<Math.min(W,cx+w);x++){const u=Math.abs(x-cx)/w,t0=u<.24?h-u*14:h*(1-Math.pow((u-.24)/.76,1.25))-3.4,y0=Math.round(H-Math.max(0,t0)-(pn1(x,W,90,sd+70)-.5)*7);for(let y=y0;y<H;y++){const v=pn2(x/7,y/5,sd+80);R(c,x,y,1,1,(H-y)<h*.5+v*18-8?(v>.5?'#2b4a52':'#24404c'):x<cx+(v-.5)*30?(v>.6?'#6c6286':'#665c80'):(v>.6?'#484266':'#433d60'))}}}
const WNS=[],dish=(x,y,r)=>{R(c,x-1,y,3,r+8,'#5a5a80');for(let a=-r;a<=r;a++)for(let i=0;i<Math.sqrt(r*r-a*a);i++)R(c,Math.round(x-4+i*.55+a*.25),Math.round(y+a-i*.25),1,1,i<r*.4?'#c8cce6':'#8a8cb0');WNS.push([x-r*.6|0,y-r*.3|0])},mst=(x,y,h)=>{for(let i=0;i<h;i++){const w=1+(h-i)*.06;R(c,x-w,y-i,1,1,'#a39ab8');R(c,x+w,y-i,1,1,'#7c7498');if(i%8<1)R(c,x-w,y-i,w*2,1,'#8a82a6')}WNS.push([x,y-h])};
R(c,142,H-108,58,16,'#7c7ca2');R(c,140,H-111,62,3,'#b0b0d0');for(let i=0;i<5;i++){R(c,147+i*11,H-104,7,5,'#ffd890');WNS.push([150+i*11,H-102])}dish(154,H-126,13);mst(188,H-110,52);
dish(404,H-112,16);dish(446,H-108,11);mst(430,H-98,64);R(c,456,H-98,24,12,'#7c7ca2');R(c,454,H-100,28,2,'#b0b0d0');R(c,460,H-95,14,4,'#ffd890');WNS.push([466,H-93]);c.WNS=WNS})}}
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
