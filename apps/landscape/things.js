// Crates, stalls, benches, trash cans, the turning circle, the parking lot. Keep the "//@" lines as they are.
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
//@ ORDER atljzp
const ORDER=['pistol','revolver','shotgun','tesla','tonic'],CHX=128*T+116,CHY=(GY+14)*T,CU={x:52,y:36,w:280,h:136};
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
