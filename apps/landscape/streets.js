// Building the streets, the road, the pavement, stairs, crossings. Keep the "//@" lines as they are.
//@ buildStreets 1wrxws3
function buildStreets(){const G=GY*T;
// the old town side: the road runs out over the gorge, and one alley leads up past the garden
R(m,0,(GY+3)*T,11*T,9,'#2a2e48');R(m,0,(GY+3)*T,11*T,1,'#5a6690');for(let x=0;x<176;x+=22){for(let i=0;i<11;i++){R(m,x+i,(GY+3)*T+9+i,2,1,'#3a4060');R(m,x+21-i,(GY+3)*T+9+i,2,1,'#3a4060')}}R(m,0,(GY+3)*T+20,176,3,'#2a2e48');R(m,0,G-13,160,2,'#38406a');for(let x=2;x<160;x+=8)R(m,x,G-12,1,12,'#2c3252');R(m,0,G-13,160,1,'#8f5cff');neonL(80,G-12,90,10,'#8f5cff',.4);
alleyUp(300,150,'town','PIKE STREET','#ffb860',{w:76,x0:293.6,x1:304.8});
mTo(1);for(let y=GY;y<GY+9;y++)for(let x=OW;x<HWT0;x++)if(SEC.some(q=>x>=q.x0&&x<q.x1)){wTo(x);tileArt(x,y)}
for(let i=3;i<22;i++){wTo(SEC[i].x0);groundFill(SEC[i].x0,SEC[i].x1,GY+1,GY+10)}mTo(1);
for(const [i,k] of [[4,'slum'],[5,'slum'],[6,'town'],[7,'town'],[8,'town'],[9,'villa']]){const q=QUAYS.find(z=>z[0]===i);pave(SEC[i].x0,q?SEC[i].x0+q[1]:SEC[i].x1,k);southRoofs(SEC[i].x0,q?SEC[i].x0+q[1]-1:SEC[i].x1,GY*T+24,k)}southRoofs(SEC[3].x0,PIT0-1,GY*T+48+SWK,'slum');
// jetties: planks, posts and a last lamp
for(const [s,a,b] of QUAYS){wTo(SEC[s].x0);const X0=(SEC[s].x0+a)*T,X1=(SEC[s].x0+b)*T;for(let x=X0;x<X1;x+=44){R(m,x+8,G+8,5,72,'#2c2438');R(m,x+8,G+8,1,72,'#4a4058');R(m,x+7,G-9,7,9,'#3a3048');R(m,x+7,G-10,7,1,'#6a5c80')}for(let x=X0;x<X1;x+=6)R(m,x,G+1,1,4,'#1c1a2c');lampAt(SEC[s].x0+b-3,'#38e8ff')}
mTo(1);
// ----- Les Pâquis
let p=SEC[3].x0;endWall(p,p+6,150);{const x=p*T+4,y=G-96;R(m,x,y,86,46,'#dfe8ff');R(m,x+1,y+1,84,44,'#0f7a4e');R(m,x+5,y+5,18,9,'#d02a3a');ptxt(m,'101',x+8,y+7,'#ffffff');ptxt(m,'PORT ANGELES',x+31,y+7,'#ffffff');ptxt(m,'SHELTON  SEQUIM',x+6,y+22,'#d8ffe8');for(let i=0;i<9;i++)R(m,x+8+i,y+36-(i<5?i:8-i)*0-Math.min(i,4),1,1+Math.min(i,4)*2,'#ffffff');R(m,x+16,y+35,26,3,'#ffffff');LAMPS.push({x:x+43,y:y-3,c:'#b8ffd8'})}for(let i=0;i<9;i++){const x=(p+5)*T+i*9,h=26-i*2.6|0;R(m,x,G-h,12,h,['#3a3040','#2c2434','#443444'][i%3]);R(m,x,G-h,12,1,'#5a4a5c')}graffiti((p+1)*T,G-28,9,1);
alleyUp(p+53,120,'slum','KING STREET','#38e8ff');drum(p+28.3);
for(let x=p+9;x<p+206;x+=13){const v=hsh(x,1,96)%5;if(Math.abs(x-p-53)<4||Math.abs(x-p-120)<5)continue;if(v<3)lampAt(x,PAQC[hsh(x,2,96)%6]);else{const X=x*T+7;R(m,X,G-46,2,46,'#2a2430');R(m,X+2,G-46,2,1,'#2a2430');for(let i=0;i<6;i++)R(m,X+3+i,G-45+i,1,2,'#2a2430')}}
// the bridge: railing, lit pylons with cables, arches down to the water
{const X0=PIT0*T,X1=1700*T,Y=(GY+3)*T+SWK;R(m,X0,Y,X1-X0,7,'#2e3352');R(m,X0,Y,X1-X0,1,'#6a78a8');R(m,X0,Y+4,X1-X0,1,'#ff3fb4');for(let x=X0;x<X1;x+=160)neonL(x+80,Y+5,90,12,'#ff3fb4',.45);
for(let x=X0+80;x<X1;x+=200){R(m,x-9,Y+7,18,100,'#3a4060');R(m,x-9,Y+7,3,100,'#5a6690');R(m,x-14,Y+7,28,5,'#4a527a')}for(let x=X0;x<X1;x++){const u=((x-X0+120)%200)/200,h=Math.round(9*(1-Math.sin(u*Math.PI)));if(h>0)R(m,x,Y+7,1,h,'#2e3352')}
R(m,X0,G-14,X1-X0,2,'#38406a');R(m,X0,G-14,X1-X0,1,'#ff3fb4');for(let x=X0+2;x<X1;x+=8)R(m,x,G-12,1,12,'#2c3252');
for(const q of [X0+190,X0+610]){for(const o of [0,1]){R(m,q-7+o*16,G-150,6,150,o?'#363c5e':'#4a527a');R(m,q-7+o*16,G-150,1,150,'#7a86b8')}for(const y of [G-146,G-108,G-60])R(m,q-7,y,22,5,'#4a527a');BLK.push({x:q+4,y:G-153});for(let j=1;j<=5;j++)for(const d of [-1,1])for(let i=0;i<=j*30;i++)R(m,q+4+d*i,Math.round(G-148+i*(134/(j*30))),1,1,i%3?'#5a6690':'#8f9ad0');R(m,q-6,G-140,2,120,'#ff3fb4');neonL(q+4,G-80,24,84,'#ff3fb4',.45);LAMPS.push({x:q+4,y:G-104,c:'#ff8ad0'})}
const s='DUWAMISH BRIDGE',tw=pfw(s);R(m,X0+190-tw/2,G-130,tw+8,11,'#16469a');ptxt(m,s,X0+194-tw/2,G-127,'#ffffff')}
// ----- Rue de Berne and the Ruelle du Fond
p=SEC[4].x0;endWall(p,p+4,140);alleyUp(p+100,116,'slum','GEORGETOWN','#ff3fb4');alleyUp(p+167,108,'slum','GEORGETOWN','#ffa83a');drum(p+48.2);drum(p+163);tent(p+161,'#5a3a3a');
for(let x=p+12;x<p+208;x+=17)if(Math.abs(x-p-100)>3&&Math.abs(x-p-167)>3)lampAt(x,PAQC[hsh(x,2,97)%6],40);
p=SEC[5].x0;endWall(p,p+4,120);alleyUp(p+186,112,'slum','AIRPORT WAY','#c03aff');lot(p+95,p+104);drum(p+37);drum(p+98);drum(p+127);tent(p+101,'#3a5a4c');tent(p+177,'#4a3a5c');drum(p+180.5);for(let x=p+24;x<p+208;x+=25)if(Math.abs(x-p-186)>3)lampAt(x,PAQC[hsh(x,3,97)%6],38);
// ----- the casino, Rue de Lausanne and the station
p=SEC[6].x0;endWall(p,p+2,130);endWall(p+177,p+180,130);for(let x=p+18;x<p+176;x+=11)if(Math.abs(x-p-82)>19)oldLamp(x,'#ffcf80');fountain((p+59)*T);fountain((p+103)*T);garden(p+31,p+38);garden(p+121,p+135);for(const q of [33,125,131])tree(p+q);
p=SEC[7].x0;endWall(p,p+3,130);alleyUp(p+43,118,'town','CASINO SQUARE','#ffcf5a');estate(p+82,p+120);estate(p+170,p+210);estate(p+217,p+250);alleyUp(p+213,96,'gate','QUEEN ANNE VILLAS','#ffd890',{w:112});for(const q of [208.6,217]){const X=(p+q)*T;R(m,X,G-84,20,84,'#b4badc');R(m,X,G-84,3,84,'#d4d9f4');R(m,X-3,G-89,26,6,'#e6e9fc');disc(m,X+10,G-95,6,GOLD);LAMPS.push({x:X+10,y:G-95,c:'#ffd890'})}
{const X=(p+219)*T;R(m,X,G-40,34,40,'#d4d9f4');R(m,X-3,G-43,40,4,'#5a6088');R(m,X+4,G-32,26,14,'#8ae0ff');WINL.push({x:X+17,y:G-25,c:'#8ae0ff'});ptxt(m,'SECURITY',X+3,G-12,'#16469a')}
for(const q of [304,309,314,320])tree(p+q);for(let x=p+301;x<p+326;x+=9){const X=x*T;R(m,X,G-9,26,3,'#8a5a3c');R(m,X+2,G-6,2,6,'#2a2c3c');R(m,X+22,G-6,2,6,'#2a2c3c');R(m,X,G-15,26,2,'#8a5a3c')}for(let x=p+7;x<p+326;x+=14)if(Math.abs(x-p-42)>7&&Math.abs(x-p-213)>9)oldLamp(x,'#ffcf80');
p=SEC[8].x0;endWall(p,p+3,130);endWall(p+180,p+184,130);alleyUp(p+43,118,'town','CASINO SQUARE','#ffcf5a');artPark(p+48);for(let x=p+8;x<p+180;x+=13)if(Math.abs(x-p-42)>7&&!(x>p+108&&x<p+152))oldLamp(x,'#ffcf80');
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
{let p=SEC[14].x0;alleyUp(p+117,130,'town','JACKSON STREET','#ffb860');for(let x=p+6;x<p+146;x+=11)if(Math.abs(x-p-117)>3)oldLamp(x,'#ffcf80');p=SEC[15].x0;for(let x=p+6;x<p+146;x+=12)oldLamp(x,'#ffe0b0');graffiti((p+91)*T+4,GY*T-40,9,2);p=SEC[16].x0;for(let x=p+6;x<p+146;x+=13)if(noDoor(x))lampAt(x,PAQC[hsh(x,2,98)%6]);for(const q of [14,51.2,124.2])drum(p+q);graffiti((p+53)*T+4,GY*T-40,9,3)}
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
//@ alley+1 jr6uuj
{const sb=B.filter(b=>b.x<480).sort((a,b)=>a.x-b.x);for(let i=0;i+1<sb.length;i++){const a=sb[i],b=sb[i+1],x0=a.x+a.w,x1=b.x;if(x1-x0<1||x1-x0>12||a.gy!==b.gy)continue;const H=clamp(Math.min(a.gy-a.top,b.gy-b.top)*T-12,40,150);alley(x0,x1,a.gy,H)}}
//@ alley+2 19tfcuc
B.forEach(b=>{wTo(b.x);(b.fx2||facade)(b)});
//@ alley+3 bj4w0p
mTo(0);
//@ alley+4 ct6mzf
buildStreets();
//@ alley+5 1xvsd17
for(let x=13;x<299;x+=9){if(B.some(b=>Math.abs(b.x+b.d-x)<=1)||(x>=263&&x<=266)||(x>=211&&x<=253))continue;const X=x*T+7,Y=GY*T,lc=['#8f7bff','#38e8ff','#ff5ac0'][(x/9|0)%3];R(m,X,Y-46,2,46,'#2a3048');R(m,X,Y-46,1,46,'#5a6690');R(m,X-2,Y-5,6,5,'#1c2036');R(m,X,Y-14,2,6,lc);R(m,X,Y-47,13,2,'#2a3048');R(m,X+3,Y-45,10,2,lc);R(m,X+4,Y-45,8,1,'#ffffff');LAMPS.push({x:X+8,y:Y-43,c:lc})}
//@ alley+6 lasvvn
for(let x=14;x<298;x+=11)if(O(x,GY+2)===AIR&&!isGorge(x)){const X=x*T+6,Y=(GY+2)*T+2;R(m,X,Y,4,5,'#2e2f3f');R(m,X+1,Y+1,2,3,'#65e3f7');LAMPS.push({x:X+2,y:Y+3,u:1})}
//@ alley+7 1lwbcvj
for(let x=16;x<90;x+=13){const X=x*T+6,Y=(GY+7)*T+2;R(m,X,Y,4,5,'#2e2f3f');R(m,X+1,Y+1,2,3,'#86cec1');LAMPS.push({x:X+2,y:Y+3,u:2})}
//@ alley+8 tfd7o2
for(const [a,b] of [[12,90],[113,298]])for(let x=a;x<b;x+=6){if(O(x,GY+2)!==AIR||under(x))continue;const c=NEO[(x/40|0)%4];R(m,x*T,(GY+2)*T+1,40,1,c);neonL(x*T+20,(GY+2)*T+6,46,26,c,.6,x%5===0,{ug:1})}
//@ alley+9 b7l2hv
for(let x=13;x<90;x+=7){R(m,x*T,(GY+7)*T+1,30,1,'#2affc0');neonL(x*T+15,(GY+7)*T+8,40,24,'#2affc0',.5,x%4===0,{ug:1})}
//@ STW 1iknref
const STW=32,STX=.6,STD=15;
//@ stSeen 1ufsord
const stSeen=s=>s.x1>camX-30&&s.x0<camX+VWz+30;
//@ stRail 1ocl7h2
function stRail(s,d){const k=s.up?1:-1,X=u=>Math.round((s.up?s.x0+u+STX*d:s.x1-u-STX*d)-camX),lo=Math.max(s.y0,s.y1)+d-camY,F=u=>lo-16*clamp((u+3)/STW,0,1);
for(let u=-3;u<=STW+4;u++){const x=X(u),y=Math.round(F(u)-15);R(g,x,y,1,2,'#23263e');R(g,x,y-1,1,1,d>8?'#8f7cff':'#5a4cb0');if((u+3)%9===5)R(g,x,y+2,1,Math.round(F(u))-y-2,'#2b2e48')}
for(const u of [-3,STW+4]){const x=X(u),y=Math.round(F(u));R(g,x-1,y-18,3,18,'#171929');R(g,x-1,y-18,1,18,'#454a70');R(g,x-1,y-19,3,2,'#b8a8ff')}}
//@ drawStairs xd2mgc
function drawStairs(){for(const s of STAIRS){if(!stSeen(s))continue;g.drawImage(s.up?START.up:START.dn,s.up?s.x0-camX:s.x1-START.W-camX,Math.min(s.y0,s.y1)-camY);stRail(s,0)}}
//@ RDS 1sxmbrm
const RDS=[{x0:0,x1:419,lw:1,sec:0},{x0:1440,x1:1700,lw:1,le:1,sec:3},{x0:3192,x1:3342,lw:1,le:1,sec:10,two:1},{x0:3346,x1:3496,lw:1,le:1,sec:11,two:1},{x0:3500,x1:3640,lw:1,sec:12,two:1},{x0:3944,x1:4094,lw:1,le:1,sec:14,two:1},{x0:4098,x1:4248,lw:1,le:1,sec:15,two:1},{x0:4252,x1:4402,lw:1,le:1,sec:16,two:1},{x0:4410,x1:4540,lw:1,le:1,sec:17,two:1},{x0:4544,x1:4674,lw:1,le:1,sec:18,two:1},{x0:4678,x1:4808,lw:1,le:1,sec:19,two:1},{x0:4812,x1:5072,lw:1,le:1,sec:20,two:1},{x0:5076,x1:5206,lw:1,le:1,sec:21,two:1},{x0:5212,x1:8212,lw:1,le:1,sec:22},{x0:8226,x1:9640,le:1,sec:23,two:1}],rdI=x=>x<OW*T?0:x<1704*T?1:x<3344*T?2:x<3498*T?3:x<3900*T?4:x<4096*T?5:x<4250*T?6:x<4406*T?7:x<4542*T?8:x<4676*T?9:x<4810*T?10:x<5074*T?11:x<5209*T?12:x<8216*T?13:14,RD0=0,RD1=419,RH=44,ROAD=document.createElement('canvas');
//@ RDS+1 p9xacg
ROAD.width=(RD1-RD0)*T;
//@ RDS+2 zqg9kg
ROAD.height=RH;
//@ RDS+3 1e0u9gg
{const c=ROAD.getContext('2d'),W=ROAD.width;
// four lanes: the two far ones run left, the two near ones run right, a double line between them
R(c,0,0,W,RH,'#15162a');for(let i=0;i<W*RH/26;i++){const x=hsh(i,1,91)%W,y=1+hsh(i,2,91)%(RH-2);R(c,x,y,2+hsh(i,3,91)%4,1,hsh(i,4,91)%3?'#1b1c34':'#101122')}
for(let i=0;i<W/22;i++){const x=i*22+hsh(i,7,91)%18,w=10+hsh(i,8,91)%16,y=4+hsh(i,9,91)%36;R(c,x,y,w,1,'#232a50');if(i%3===0)R(c,x+3,y+1,w-5,1,'#2c3866')}
for(const y of [12,32])for(let x=0;x<W;x+=28){R(c,x,y,14,1,'#eef2ff');R(c,x,y+1,14,1,'#5c6284')}
R(c,0,21,W,1,'#ffcc30');R(c,0,22,W,1,'#3c300e');R(c,0,23,W,1,'#ffcc30');
for(const [y,d] of [[7,-1],[17,-1],[27,1],[37,1]])for(let x=120;x<W;x+=430)for(let i=0;i<4;i++){R(c,x+d*i,y-3+i,2,1,'#39406e');R(c,x+d*i,y+3-i,2,1,'#39406e')}
R(c,0,0,W,1,'#8f5cff');R(c,0,1,W,1,'#2a2050');R(c,0,RH-2,W,1,'#8f5cff');R(c,0,RH-1,W,1,'#07070f')}
//@ ROAD2 rj5yv2
const ROAD2=document.createElement('canvas');
//@ ROAD2+1 1ecmtex
ROAD2.width=262*T;
//@ ROAD2+2 36jp42
ROAD2.height=RH;
//@ ROAD2+3 1b2215q
{const c=ROAD2.getContext('2d'),W=ROAD2.width;R(c,0,0,W,RH,'#15162a');for(let i=0;i<W*RH/26;i++)R(c,hsh(i,1,93)%W,1+hsh(i,2,93)%(RH-2),2+hsh(i,3,93)%4,1,hsh(i,4,93)%3?'#1b1c34':'#101122');for(let i=0;i<W/22;i++)R(c,i*22+hsh(i,7,93)%18,4+hsh(i,9,93)%36,10+hsh(i,8,93)%16,1,'#232a50');
for(const y of [2,33]){R(c,0,y,W,10,'#1b1a34');for(let x=20;x<W;x+=70){R(c,x,y,1,10,'#aab0d0');R(c,x-3,y===2?11:33,7,1,'#aab0d0')}}for(let x=0;x<W;x+=26){R(c,x,22,13,1,'#ffcc30');R(c,x,23,13,1,'#6a5416')}R(c,0,0,W,1,'#8f5cff');R(c,0,1,W,1,'#2a2050');R(c,0,RH-2,W,1,'#8f5cff');R(c,0,RH-1,W,1,'#07070f')}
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
//@ atArrow 7rplpr
function atArrow(x,y,up,a){g.globalAlpha=a;const s=[5,5,5,5,5,8,7,6,5,4,3,2,1,0],n=s.length;for(const [gr,col] of [[1,'#16161c'],[0,'#ffffff']])for(let i=0;i<n;i++){const w=s[i],yy=up?y-i:y+i;if(gr){R(g,x-w-1,yy-1,w*2+3,3,col)}else if(w>0)R(g,x-w+(i>4?1:0),yy,w*2+1-(i>4?2:0),1,col)}g.globalAlpha=1}
//@ dnEach 1vbayaq
function dnEach(f){if(inside)return;for(const e of ALE){if(e.s!==curSec||e.d!=='dn'||e.xd||e.x<camX-190||e.x>camX+VWz+190)continue;f(e,Math.round(e.x-camX),GY*T+nearEdge(e.s)-camY)}}
//@ XPT sioei4
const XPT=XC.map((q,i)=>{const W=150,Hh=164+SWK,cv=document.createElement('canvas');cv.width=W;cv.height=Hh;const c=cv.getContext('2d'),X=75;
for(let y=0;y<4+SWK;y++){const w=35+Math.max(0,y-10)*.6|0;R(c,X-w,y,w*2,1,'#15162a');R(c,X-w-1,y,2,1,'#8088b2');R(c,X+w-1,y,2,1,'#8088b2')}for(let x=-32;x<32;x+=9)R(c,X+x,2,5,13,'#aab2d0');c.translate(0,SWK);
for(let y=4;y<Hh-SWK;y++){const o=Math.max(0,y-48),hw=y<48?43:35+o*.13;R(c,Math.round(X-hw),y,Math.round(hw)*2,1,'#15162a');if(y>=48){const e=Math.round(hw);R(c,X-e-9,y,9,1,'#4a4e6e');R(c,X+e,y,9,1,'#4a4e6e');R(c,X-e,y,1,1,'#8088b2');R(c,X+e-1,y,1,1,'#8088b2');if(y>64){R(c,X-3,y,2,1,'#ffcc30');R(c,X+1,y,2,1,'#ffcc30')}}}
for(let j=0;j<150;j++){const x=X-40+hsh(j,i,131)%80,y=4+hsh(j,i,132)%156;if(Math.abs(x-X)<34)R(c,x,y,2+j%4,1,j%3?'#1b1c34':'#101122')}
for(const s of [-1,1])for(let y=6;y<46;y+=5)R(c,s<0?X-56:X+45,y,11,3,'#d6dcf0');
for(let x=-34;x<34;x+=9)R(c,X+x,51,5,7,'#d6dcf0');R(c,X+2,62,33,2,'#eef2ff');
for(let j=0;j<5;j++){R(c,X+17,82-j,1,1,'#39406e');R(c,X+17-j,78+j,1,1,'#39406e');R(c,X+17+j,78+j,1,1,'#39406e')}return cv});
//@ drawCrossRoad ham1fu
function drawCrossRoad(){const q=xHere();if(!q||q.cx<camX-170||q.cx>camX+VWz+170)return;const X=Math.round(q.cx-camX),Y=GY*T-camY;g.drawImage(XPT[XC.indexOf(q)],X-75,Y);const c=XCOL[xMain(q)],b=XCOL[xSide(q)];
// the stop lines are strips of light in the road, in the colour of the signal
for(const [x,y] of [[X-XSL-3,Y+27+SWK],[X+XSL,Y+5+SWK]]){R(g,x-1,y,5,20,'#07070f');R(g,x,y+1,3,18,c);R(g,x+1,y+1,1,18,'#ffffff')}R(g,X+2,Y+61+SWK,33,4,'#07070f');R(g,X+3,Y+62+SWK,31,2,b)}
//@ xHead 1yhh3rv
function xHead(x,y,l,sm){const w=sm?5:9,h=sm?4:7,o=['r','y','g'];R(g,x-1,y-1,w+2,h*3+3,'#07070f');R(g,x,y,w,h*3+1,'#1c2036');o.forEach((k,i)=>{const on=k===l,yy=y+1+i*h;R(g,x+1,yy,w-2,h-1,on?XCOL[k]:XDIM[k]);if(on)R(g,x+2,yy+1,w-4,h-3,'#ffffff')})}
//@ drawSignals 1o6sskt
function drawSignals(){const q=xHere();if(!q||inside||q.cx<camX-120||q.cx>camX+VWz+120)return;const X=Math.round(q.cx-camX),Y=GY*T-camY,l=xMain(q),b=xSide(q);for(const s of [-1,1]){const x=X+s*50;R(g,x-1,Y-74,3,75,'#0a0b14');R(g,x,Y-73,1,74,'#5a6690');R(g,x-3,Y-3,7,4,'#1c2036');R(g,x-2,Y-26,5,7,'#ffcc30');R(g,x-1,Y-24,3,3,'#1c2036');const ax=s<0?x-15:x+1;R(g,ax,Y-74,15,2,'#2a3048');xHead(s<0?x-18:x+10,Y-73,l);xHead(s<0?x+3:x-7,Y-50,b,1)}}
