// The highway and its signs. Keep the "//@" lines as they are.
//@ HWZ 1tmc1li
const HWZ=[[-900,1900,'city'],[1900,7600,'lake'],[13800,17000,'tunnel'],[24600,27800,'viaduct'],[28900,30900,'tunnel'],[36800,41000,'vine'],[42200,44400,'tunnel']];
//@ hwZone k76fz4
const hwZone=d=>{for(const [a,b,n] of HWZ)if(d>=a&&d<b)return n;return'forest'};
//@ goreX 6eyn5l
const goreX=(e,dir)=>e.cx-dir*420,joinX=(e,dir)=>e.cx+dir*420,rampBase=dir=>dir<0?0:50;
//@ rampPos 15sq5bz
function rampPos(e,dir,k,u){const w=k==='x'?u:1-u,H=dir<0?-RPH[0]:RPH[1],x=k==='x'?goreX(e,dir)+dir*RPL*u:joinX(e,dir)-dir*RPL*(1-u),ly=rampBase(dir)+H*Math.pow(w,1.9),dl=H*1.9*Math.pow(w,.9)*(k==='x'?1:-1);return{x,ly,yaw:Math.atan2(-dl/XIN,dir*RPL)*180/Math.PI,k:dir<0?1-.12*w:1+.06*w}}
//@ exLane 1pfbe0n
function exLane(x,dir){for(const e of HEX){const a=(x-goreX(e,dir))*dir;if(a<=0&&a>-EXL)return{e,k:'x',left:-a,on:EXL+a};const b=(x-joinX(e,dir))*dir;if(b>=0&&b<MGL)return{e,k:'m',left:MGL-b,on:b}}return null}
//@ hwTap 1jq6kwi
const hwTap=(x,dir)=>{const q=exLane(x,dir);if(q)return q.k==='x'?clamp(q.on/240,0,1):clamp(q.left/240,0,1);for(const e of HEX){const a=(x-goreX(e,dir))*dir,b=(x-joinX(e,dir))*dir;if(a>0&&b<0)return 1}return 0};
//@ HCY geff55
const HCY=GY*T-170,HCH=340,HCHK=new Map(),HCW=512;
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
//@ hwSigns a780fl
function hwSigns(){const L=[],d=hwDir();for(const e of HEX){const gx=goreX(e,d),n=SEC[e.s].n;for(const [m,q] of [[1000,8000],[500,4000]])L.push({x:gx-d*q,k:'big',a:n,b:m+' M',d});L.push({x:gx-d*(EXL-160),k:'big',a:n,b:'EXIT',ar:1,d});L.push({x:gx+d*30,k:'gore',a:'EXIT',d});for(const [n2,q] of [[3,1500],[2,1000],[1,500]])L.push({x:gx-d*q,k:'bar',n:n2,d});L.push({x:joinX(e,d)+d*(MGL+500),k:'lim'})}
L.push({x:d<0?HX1-700:HX0+700,k:'lim'},{x:HX1-26000,k:'lim'},{x:d<0?HX0+4000:HX1-4000,k:'big',a:d<0?'Port Angeles':'Seattle',b:'500 M',d},{x:d<0?HX0+900:HX1-900,k:'big',a:d<0?'Port Angeles':'Seattle',b:'END OF HIGHWAY',d});L.push({x:d<0?HX1-1500:HX0+1500,k:'list',d});return L}
//@ drawSign 1jt9cvj
function drawSign(s){const X=Math.round(s.x-camX),G=GY*T-camY;let q;
const face=(c,x,y,w,h)=>{R(c,x,y,w,h,'#dfe8ff');R(c,x+1,y+1,w-2,h-2,'#0d6a44');R(c,x+2,y+2,w-4,h-4,'#0f7a4e')};
if(s.k==='big'){const w=Math.max(pfw(s.a,2),pfw(s.b,2))+(s.ar?34:16),h=36;q=signCv('b'+s.a+s.b+s.d+(s.ar||0),w,h,c=>{face(c,0,0,w,h);const o=s.ar&&s.d<0?26:8;ptxt(c,s.a,o,6,'#ffffff',2);ptxt(c,s.b,o,21,'#d8ffe8',2);if(s.ar){const x=s.d<0?6:w-22,v=s.d<0?1:-1;for(let i=0;i<13;i++){R(c,x+(v>0?i:15-i),(s.d<0?9:24)+(s.d<0?i:-i),3,3,'#ffffff')}R(c,x+(v>0?0:7),s.d<0?8:25,10,3,'#ffffff');R(c,x+(v>0?0:14),s.d<0?8:18,3,10,'#ffffff')}});
R(g,X-1,G-54,4,60,'#5a6088');R(g,X-1,G-54,1,60,'#8a92bc');R(g,X-(w>>1),G-92,w,2,'#5a6088');g.drawImage(q,X-(w>>1),G-90);R(g,X-(w>>1),G-54,w,1,'#2affa0')}
else if(s.k==='gore'){const w=pfw('EXIT',2)+22;q=signCv('g'+s.d,w,20,c=>{face(c,0,0,w,20);ptxt(c,'EXIT',s.d<0?18:5,6,'#ffffff',2);const x=s.d<0?4:w-13;for(let i=0;i<8;i++)R(c,s.d<0?x+i:x+8-i,s.d<0?5+i:13-i,2,2,'#ffffff')});const y=s.d<0?G-22:G-22;R(g,X-1,y+18,3,16,'#5a6088');g.drawImage(q,X-(w>>1),y)}
else if(s.k==='bar'){R(g,X-4,G-26,9,30,'#dfe8ff');R(g,X-3,G-25,7,28,'#0f7a4e');for(let i=0;i<s.n;i++)for(let k=0;k<5;k++)R(g,X-2+(s.d<0?k:4-k),G-21+i*7+k,1,2,'#ffffff')}
else if(s.k==='lim'){R(g,X-1,G-36,2,42,'#8a92bc');disc(g,X,G-46,13,'#e02a3a');disc(g,X,G-46,10,'#ffffff');ptxt(g,'120',X-(pfw('120')>>1),G-48,'#14141e')}
else if(s.k==='list'){const N=(s.d<0?HEX:[...HEX].reverse()).map(e=>[SEC[e.s].n,s.d<0?e.d:HWL-e.d]).concat([[s.d<0?'Port Angeles':'Seattle',HWL]]);q=signCv('l'+s.d,150,62,c=>{face(c,0,0,150,62);R(c,6,5,18,9,'#d02a3a');ptxt(c,'101',9,7,'#ffffff');N.forEach(([n,d],i)=>{ptxt(c,n,30,7+i*13,'#ffffff');const k=(d/8000).toFixed(1)+' KM';ptxt(c,k,144-pfw(k),7+i*13,'#d8ffe8')})});R(g,X-50,G-40,3,46,'#5a6088');R(g,X+48,G-40,3,46,'#5a6088');g.drawImage(q,X-75,G-100)}}
//@ hwFront 1kduh66
function hwFront(){if(curSec!==HWS2||inside)return;for(const e of HEX){const X=Math.round(e.cx-camX);if(X<-90||X>VWz+90)continue;const cv=signCv('ov',112,190,c=>{const w=84,x=14;R(c,x-4,150,10,40,'#4a4868');R(c,x+w-6,150,10,40,'#3c3a58');R(c,x-4,150,2,40,'#6a6888');
for(let y=20;y<142;y++)R(c,x,y,w,1,'#1f2038');for(let y=24;y<138;y+=20)R(c,x+(w>>1)-1,y,2,10,'#ffcc30');R(c,x+4,20,1,122,'#c8cef0');R(c,x+w-5,20,1,122,'#c8cef0');for(const q of [x-5,x+w-2]){R(c,q,14,7,130,'#5c5a7c');R(c,q,14,2,130,'#8a88aa');R(c,q+6,14,1,130,'#34324e');for(let y=20;y<140;y+=16)R(c,q+2,y,3,3,'#38e8ff')}
R(c,x-5,142,w+10,12,'#6a688a');R(c,x-5,142,w+10,2,'#a8a6c8');R(c,x-5,152,w+10,2,'#34324e');R(c,x+4,146,w-8,1,'#ff3fb4')});g.drawImage(cv,X-56,GY*T-camY-92);const n=SEC[e.s].n;ptxt(g,n,X-(pfw(n)>>1),GY*T-camY+56,'#ffffff')}}
