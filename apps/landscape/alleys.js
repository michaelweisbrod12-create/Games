// Alleys between the streets. Keep the "//@" lines as they are.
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
//@ drawDnAlleys 1r88p9e
function drawDnAlleys(){dnEach((e,X,Y)=>g.drawImage(dnArt(e),X-DNW,Y-DNT))}
//@ drawDnFX 1cnjj30
function drawDnFX(){dnEach((e,X,Y)=>{if(e.closed){for(let i=-24;i<24;i+=4)R(g,X+i,Y-15,1,26,'#5a607e');for(let y=-14;y<12;y+=5)R(g,X-24,Y+y,48,1,'#474c68');R(g,X-24,Y-16,48,2,'#8a90b0');R(g,X-15,Y-9,30,11,'#ffb03a');R(g,X-14,Y-8,28,9,'#16161c');ptxt(g,'CLOSED',X-10,Y-6,'#ffd080');return}
for(let sx=-22;sx<23;sx+=2){const h1=hsh(sx+60,e.x,7),b=5+(h1%4)+Math.sin(t*1.7+h1%7)*2+Math.sin(t*3.1+sx);g.globalAlpha=.3;R(g,X+sx,Math.round(Y-b+3),2,Math.round(b),'#1fa8e8');const u=((t*.4+(h1>>3)%97/97)%1);if((h1>>5)%3){g.globalAlpha=(1-u)*.6;R(g,X+sx,Math.round(Y-b-u*13),2,2,u<.5?'#7fd0f4':'#d8f2fc')}}
for(let i=0;i<6;i++){const u=(t*.2+i/6)%1;g.globalAlpha=.13*(1-u);disc(g,Math.round(X-3+Math.sin(t*.6+i*2)*6*u),Math.round(Y+44-u*42),Math.round(2+u*7),'#c8d4f0')}g.globalAlpha=1;if(!AT&&!(pl.dz>DZM))atArrow(X,Y-13+Math.round(Math.sin(t*3)*1.6),0,1)})}
