// The empire's big airship of the opening scene, seen from outside. It is Michael's airship (airship.js) redrawn three times finer, with purple lights. Keep the "//@" lines as they are.
// All points are pixels on the picture, which faces right. WSP lists them: deck, tower, guns, lamps, jets, smoke.
//@ WSC 1kkyt9z
const WSC=['#0a0a13','#12121d','#171724','#1e1f2e','#262737','#343549','#444560','#535472','#757698'],WSL=['#5a2fb0','#9a62ff','#d9c4ff'];
//@ WSP 1hgkygk
const WSP={w:1600,h:440,cx:800,cy:235,hp:6000,deck:[622,980,74],guns:[[1300,184,-1],[404,176,-1],[700,412,1],[900,412,1],[1230,324,1],[384,316,1]],
lamps:[[1562,245],[1476,300],[752,20],[634,52],[476,78],[1238,107],[62,150],[46,350],[550,385],[1022,400]],
jets:[[36,252,13],[434,321,13],[1030,326,13]],smoke:[[560,190],[880,300],[1240,206]]};
//@ WST 8c95ld
const WST=[[268,198],[400,172],[510,152],[1200,156],[1330,180],[1460,212],[1500,226]],WSB=[[268,204],[320,302],[440,318],[560,328],[970,330],[1140,324],[1310,308],[1420,288],[1500,262]],WSU=[[268,200],[400,184],[560,172],[960,168],[1160,178],[1330,200],[1500,234]],WSD=[[268,202],[440,262],[560,270],[1240,268],[1400,256],[1500,250]];
//@ paintWarship vkmnrh
function paintWarship(){const W=WSP.w,H=WSP.h,c=document.createElement('canvas');c.width=W;c.height=H;const k=c.getContext('2d'),im=k.createImageData(W,H),px=new Uint32Array(im.data.buffer),hx=h=>{const n=parseInt(h.slice(1),16);return(255<<24|(n&255)<<16|(n&65280)|n>>16)>>>0},C=WSC.map(hx),A=WSL.map(hx),BY=[0,8,2,10,12,4,14,6,3,11,1,9,15,7,13,5];
const S=(x,y,q)=>{x=Math.round(x);y=Math.round(y);if(x>=0&&y>=0&&x<W&&y<H)px[y*W+x]=q},B=(x,y,w,h,q)=>{for(let j=0;j<h;j++)for(let i=0;i<w;i++)S(x+i,y+j,q)},L=(x0,y0,x1,y1,q)=>{const n=Math.max(Math.abs(x1-x0),Math.abs(y1-y0),1);for(let i=0;i<=n;i++)S(x0+(x1-x0)*i/n,y0+(y1-y0)*i/n,q)},path=(p,q,dy=0)=>{for(let i=0;i+1<p.length;i++)L(p[i][0],p[i][1]+dy,p[i+1][0],p[i+1][1]+dy,q)};
const lv=(v,x,y)=>C[clamp(Math.floor(v+BY[(y&3)*4+(x&3)]/16),0,8)];
// one flat face of armour between a top and a bottom line: shaded from v0 to v1, cut into slanted plates with seams, bolts, vents and hatches
const face=(top,bot,v0,v1,o={})=>{const pw=o.pw||46,rows=o.rows||2,sl=o.sl??.5,id=o.id||1,x0=top[0][0],x1=top[top.length-1][0];for(let x=x0;x<=x1;x++){const a=Math.round(itp(top,x)),b=Math.round(itp(bot,x)),h=Math.max(1,b-a);for(let y=a;y<=b;y++){const u=(y-a)/h,r=Math.min(rows-1,Math.floor(u*rows)),s=x+(y-a)*sl+r*pw*.37,i=Math.floor(s/pw),e=s-i*pw,f=u*rows-r,q=hsh(i,r,id),fy=f*h/rows;let v=v0+(v1-v0)*u+((q%100)/100-.5)*.9;
if(h>14){if(e<1||fy<1&&r>0)v-=1.5;else if(e<2||fy<2&&r>0)v+=.7;const w=q>>7;if(h/rows>16){if(w%9===0&&e>12&&e<30&&fy>5&&fy<14)v+=(Math.floor(fy)%3===0?-2:.4);else if(w%9===1&&e>14&&e<27&&fy>4&&fy<15)v+=(e<15||e>=26||fy<5||fy>=14)?-1.6:.5;else if((Math.floor(e)===5||Math.floor(e)===pw-5)&&Math.floor(fy)===4)v+=1.8}}
S(x,y,lv(v,x,y))}S(x,a-1,C[0]);S(x,b+1,C[0])}if(o.rim!=null){path(top,C[o.rim]);if(o.rim>6)path(top,C[o.rim-2],1)}};
const slits=(x,y,n,gap,w=6,h=2,id=3)=>{for(let i=0;i<n;i++){const X=x+i*gap,q=hsh(X,y,id)%10;B(X-1,y-1,w+2,h+2,C[0]);B(X,y,w,h,q<2?C[3]:q<5?A[0]:A[1]);if(q>7)B(X+1,y,w-2,1,A[2])}},seam=(p,dy=0)=>{path(p,A[0],dy+1);path(p,A[1],dy);for(let i=0;i+1<p.length;i++)for(let j=0;j<=8;j++)B(p[i][0]+(p[i+1][0]-p[i][0])*j/8-1,p[i][1]+(p[i+1][1]-p[i][1])*j/8+dy,3,1,A[2])};
const fin=(pts,v,id)=>{const xs=pts.map(p=>p[0]),a=Math.min(...xs),b=Math.max(...xs),ys=pts.map(p=>p[1]),y0=Math.min(...ys),y1=Math.max(...ys);for(let y=y0;y<=y1;y++){const X=[];pts.forEach(([ax,ay],i)=>{const [bx,by]=pts[(i+1)%pts.length];if(ay<=y&&by>y||by<=y&&ay>y)X.push(ax+(bx-ax)*(y-ay)/(by-ay))});X.sort((m,n)=>m-n);for(let i=0;i+1<X.length;i+=2)for(let x=Math.round(X[i]);x<=X[i+1];x++){const w=x+(y-y0)*.45,e=((w%76)+76)%76,r=((y-y0)%34),q=hsh(Math.floor(w/76),Math.floor((y-y0)/34),id);S(x,y,lv(v+(x-a)/(b-a)*1.1+(q%10)/11-(e<1||r<1?1.5:0)+(e>=1&&e<2||r===1?.8:0)+(e>5&&e<7&&r>5&&r<7?1.6:0),x,y))}}};
// main hull: three faces, light, middle and dark
face(WST,WSU,7.2,5.8,{pw:52,rows:1,sl:-.5,id:1,rim:8});face(WSU,WSD,5.9,3.6,{pw:78,rows:3,sl:-.28,id:2});face(WSD,WSB,2.5,.8,{pw:78,rows:2,sl:.4,id:3});
path(WSU,C[0],-1);path(WSU,C[0]);path(WSD,C[0],-1);path(WSD,C[6]);path(WSB,A[1]);path(WSB,A[0],1);seam([[480,166],[700,160],[1100,163],[1340,186],[1490,226]]);
for(let i=0;i<16;i++){const x=568+i*46.5|0;B(x-3,220,10,10,C[0]);B(x-2,221,8,8,C[6]);B(x-1,222,6,6,A[0]);B(x,223,5,4,A[1]);B(x+1,223,3,1,A[2])}slits(620,288,42,14,5,2,8);
// tail: two crossed fins with a purple edge, and the long rail with the main engine between them
fin([[300,296],[480,256],[190,258],[44,266],[46,350]],1.3,22);path([[190,266],[44,270],[46,350],[300,297],[480,257]],A[1]);path([[190,267],[46,271],[48,348],[300,295],[480,255]],A[0]);path([[190,268],[300,298]],A[1]);L(70,330,270,286,C[5]);
fin([[62,150],[285,197],[490,243],[100,247],[44,202]],2.2,21);path([[285,197],[62,150],[44,202],[100,238]],A[1]);path([[285,199],[64,152],[46,202],[102,236]],A[0]);L(90,166,280,206,C[6]);for(const [x,y] of [[84,176],[96,300]])for(let i=0;i<3;i++){L(x+i*14,y,x+8+i*14,y+18,A[0])}
// rail and main engine
face([[44,243],[490,245]],[[44,261],[410,258],[490,252]],5.6,1.8,{pw:40,rows:1,sl:0,id:9,rim:8});B(60,241,130,2,C[8]);B(60,262,128,2,C[7]);B(180,250,230,2,A[1]);B(180,252,230,1,A[0]);face([[42,234],[86,238]],[[42,270],[86,265]],5.6,1.4,{pw:11,rows:1,sl:0,id:31,rim:8});B(38,235,4,35,C[8]);B(36,238,2,29,A[2]);
// bow: a split beak, the lower tooth hangs free, light in the gap
face([[1440,206],[1476,212],[1566,243]],[[1440,250],[1500,250],[1566,246]],6.2,2.6,{pw:30,rows:2,sl:-.7,id:11,rim:8});face([[1440,272],[1480,264],[1530,254]],[[1440,286],[1480,280],[1530,256]],3,1.4,{pw:30,rows:1,sl:.7,id:12,rim:6});
for(let x=1440;x<1548;x++){const h=clamp((1548-x)/14,1,7);for(let y=0;y<h;y++)S(x,251+y+(x<1480?(1480-x)*.12:0),y<1?A[2]:y<h*.6?A[1]:A[0])}fin([[1476,268],[1530,258],[1498,280],[1474,300],[1484,280]],3.4,13);path([[1530,258],[1498,280],[1474,300]],C[8]);path([[1474,300],[1484,280],[1476,268]],A[1]);path([[1474,300],[1498,280],[1530,258]],C[8],1);path([[1500,226],[1484,216],[1462,210]],A[1]);path([[1503,234],[1506,244],[1500,252]],A[1]);
// top house: leaning ends, two bands of windows, a long roof with a swept tail, a level deck on it with a railing
face([[500,112],[1200,112]],[[512,156],[1198,160]],3.6,2,{pw:44,rows:1,sl:-.25,id:13});for(const y of [125,140])B(516,y-1,668,y===125?9:6,C[0]);
for(const [y,h,id] of [[126,7,4],[141,4,5]])for(let x=520;x<1176;x+=16){const q=hsh(x,y,id)%12;B(x,y,13,h,q<3?C[3]:q<5?A[0]:A[1]);if(q>4){B(x,y,13,1,q>8?A[2]:A[1]);if(q>9)B(x+1,y,11,h-1,A[2])}if(h>5)B(x+6,y,1,h,C[1])}
face([[484,118],[512,100],[522,112]],[[484,120],[512,154],[522,154]],4.6,2.4,{pw:20,rows:1,id:15,rim:8});
face([[498,96],[540,92],[622,74],[980,74],[1195,102],[1238,106]],[[498,104],[540,114],[900,116],[1130,113],[1238,108]],7.6,4.8,{pw:62,rows:2,sl:-.35,id:14,rim:8});fin([[474,76],[530,92],[560,108],[520,106]],4.4,16);path([[474,76],[530,92],[600,79]],C[8]);path([[474,76],[520,106],[560,109]],A[1]);seam([[530,117],[900,119],[1190,116]]);
B(622,72,359,3,C[1]);B(622,71,359,1,C[8]);for(let x=622;x<=980;x+=11)B(x,60,1,11,C[6]);B(622,60,359,1,C[7]);B(622,65,359,1,C[4]);for(let x=634;x<970;x+=44)B(x,73,14,1,A[1]);
for(const [x,y,h] of [[752,71,50],[634,71,18]]){B(x-1,y-h,3,h,C[4]);B(x-1,y-h,1,h,C[7]);B(x-5,y-h+Math.round(h*.45),11,2,C[6])}for(const [x,w,h] of [[1010,34,9],[1070,22,6],[560,26,8]]){const y=Math.round(itp([[540,92],[622,74],[980,74],[1195,102]],x+w/2));B(x,y-h,w,h+2,C[0]);B(x+1,y-h+1,w-2,h,C[5]);B(x+1,y-h+1,w-2,1,C[7]);B(x+4,y-h+3,w-8,1,A[1])}
// gondola: a lit room in a purple frame, held by dark struts, on the long black keel
face([[512,326],[1040,330]],[[622,369],[968,369]],1.8,.7,{pw:36,rows:1,id:5});for(let j=0;j<44;j++){const e=110*j/43,m=72*j/43;B(510,326+j,Math.round(e),1,0);B(1042-Math.round(m),326+j,Math.round(m)+2,1,0)}B(505,370,117,2,0);B(969,370,75,2,0);path([[512,328],[622,369]],C[5]);path([[1040,330],[968,369]],C[5]);
B(620,331,350,40,C[0]);B(620,331,350,2,A[1]);B(620,369,350,2,A[1]);B(620,331,2,40,A[1]);B(968,331,2,40,A[1]);B(622,333,346,1,A[0]);B(622,368,346,1,A[0]);for(const [y,h,id] of [[341,6,6],[353,5,7]])for(let x=630;x<956;x+=16){const q=hsh(x,y,id)%12;B(x,y,12,h,q<3?C[2]:q<5?A[0]:A[1]);if(q>8)B(x+1,y,10,h-1,A[2])}
face([[550,384],[616,371],[972,371],[1024,398]],[[550,387],[600,413],[972,413],[1024,401]],2.4,.5,{pw:34,rows:2,sl:0,id:7,rim:7});L(604,413,970,413,A[0]);for(let i=0;i<8;i++)B(640+i*42,398,18,2,A[0]);path([[550,385],[600,413]],C[5]);
// side engines
const eng=(x,y,h)=>{B(x+48,y-24,6,28,C[4]);B(x+48,y-24,1,28,C[7]);face([[x,y],[x+68,y],[x+90,y+7],[x+108,y+16]],[[x,y+h],[x+68,y+h],[x+90,y+h-6],[x+108,y+20]],6.4,1.4,{pw:26,rows:2,sl:-.3,id:x,rim:8});B(x-2,y-1,3,h+3,C[8]);B(x-4,y+2,2,h-3,A[2]);B(x+20,y+16,60,3,A[1]);B(x+20,y+16,60,1,A[2]);for(let i=0;i<3;i++)B(x+6+i*4,y+5,2,h-10,C[0])};eng(438,303,35);eng(1034,308,36);
// gun posts: the turning barrels are drawn live, see drawWarship
for(const [x,y,d] of WSP.guns)for(let j=0;j<9;j++)B(x-15+j,y+(d<0?-j+6:j-6),30-j*2,1,j===8?C[0]:lv(d<0?5+j*.3:2.4-j*.1,x,j));
k.putImageData(im,0,0);return c}
//@ WSI 16lfre0
let WSI=null;
//@ warPic 1h2aurm
const warPic=()=>WSI=WSI||paintWarship();
//@ newWarship 18vlo9a
const newWarship=(x,y,f=1)=>({x,y,vx:0,vy:0,f,hp:WSP.hp,t:0,pw:.6,burn:[],guns:WSP.guns.map(q=>({a:q[2]*Math.PI/2,cd:1+Math.random()*2,n:0,k:0}))});
//@ warAt xf6eg0
const warAt=(s,q)=>({x:s.x+(q[0]-WSP.cx)*s.f,y:s.y+q[1]-WSP.cy});
//@ warDeck 19hnuwv
function warDeck(s,x){const l=(x-s.x)*s.f+WSP.cx,[a,b,y]=WSP.deck;return l>=a&&l<=b?s.y+y-WSP.cy:null}
//@ inWarship c59qfg
function inWarship(s,x,y){const l=(x-s.x)*s.f+WSP.cx,m=y-s.y+WSP.cy;return l>268&&l<1560&&m>=itp(WST,l)&&m<=itp(WSB,l)||l>505&&l<1200&&m>76+Math.max(0,l-980)*.13&&m<160||l>560&&l<1010&&m>325&&m<412}
//@ updWarship 4e5u0q
function updWarship(s,dt,foes,shoot){s.t+=dt;s.x+=s.vx*dt;s.y+=s.vy*dt;const V=780;
s.guns.forEach((q,i)=>{const w=WSP.guns[i],o=warAt(s,w);q.cd-=dt;q.k=Math.max(0,q.k-dt*6);let b=null,bd=620;for(const a of foes){const d=Math.hypot(a.x-o.x,a.y-o.y);if(a.dead||d>bd||(a.y-o.y)*w[2]<-20)continue;bd=d;b=a}
let to=w[2]*Math.PI/2+(s.f>0?-.9:.9)*w[2];if(b){const e=bd/V;to=Math.atan2(b.y+(b.vy-s.vy)*e-o.y,b.x+(b.vx-s.vx)*e-o.x);to=w[2]<0?(to>Math.PI/2?-Math.PI:clamp(to,-Math.PI,0)):(to<-Math.PI/2?Math.PI:clamp(to,0,Math.PI))}
q.a+=clamp(to-q.a,-2.2*dt,2.2*dt);if(b&&q.cd<=0&&Math.abs(to-q.a)<.15){q.n++;q.cd=q.n%5?.13:1.5+Math.random();q.k=1;const a=q.a+(Math.random()-.5)*.07;shoot({x:o.x+Math.cos(a)*26,y:o.y+Math.sin(a)*26,vx:Math.cos(a)*V+s.vx,vy:Math.sin(a)*V+s.vy,l:1,dmg:12,c:'#9a62ff',c2:'#d9c4ff',z:b.z,ship:1})}});
for(const b of s.burn){b.l-=dt;const o=warAt(s,b.q);if(Math.random()<dt*16)P.push({x:o.x+(Math.random()-.5)*12,y:o.y,vx:s.vx*.55+(Math.random()-.5)*14,vy:-16-Math.random()*16,g:-4,l:2.2,m:2.2,s0:3,s1:15,c:Math.random()<.5?'#2a2632':'#3a3444',a:.6});if(Math.random()<dt*22)P.push({x:o.x+(Math.random()-.5)*12,y:o.y,vx:s.vx+(Math.random()-.5)*20,vy:-20-Math.random()*30,g:0,l:.4,m:.4,s0:2,s1:1,c:Math.random()<.5?'#ff8a30':'#ffd070',a:1,add:1})}s.burn=s.burn.filter(b=>b.l>0)}
//@ hitWarship 5znoho
function hitWarship(s,x,y,d){s.hp=Math.max(0,s.hp-d);const l=(x-s.x)*s.f+WSP.cx,m=y-s.y+WSP.cy;if(Math.random()<.05&&s.burn.length<4)s.burn.push({q:[l,m],l:5+Math.random()*5})}
//@ drawWarship 1cajc1t
function drawWarship(s){const X=Math.round(s.x-camX),Y=Math.round(s.y-camY),f=s.f;if(X<-900||X>VWz+900||Y<-300||Y>VHz+300)return;
for(const j of WSP.jets){const o=warAt(s,j);if(vis2(o.x,o.y,100))drawJet(o.x-camX-6*f,o.y-camY,f>0?Math.PI:0,j[2]*5,j[2],s.pw)}
g.save();g.translate(X,Y);g.scale(f,1);g.drawImage(warPic(),-WSP.cx,-WSP.cy);g.restore();
s.guns.forEach((q,i)=>{const w=WSP.guns[i],o=warAt(s,w),x=Math.round(o.x-camX),y=Math.round(o.y-camY),c=Math.cos(q.a),n=Math.sin(q.a);if(!vis2(o.x,o.y,40))return;for(const d of [-3,3])for(let e=0;e<26;e++){const r=e-q.k*5;R(g,Math.round(x+c*r-n*d)-1,Math.round(y+n*r+c*d)-1,3,3,e>22?'#0a0a13':d*(c<0?-1:1)<0?'#535472':'#262737')}disc(g,x,y,8,'#0a0a13');disc(g,x,y,7,'#343549');disc(g,x-1,y-1,4,'#535472');R(g,x-1,y-1,3,3,'#9a62ff')});
WSP.lamps.forEach((q,i)=>{const o=warAt(s,q),on=(s.t*.8+i*.31)%1<.6;R(g,Math.round(o.x-camX)-1,Math.round(o.y-camY)-1,3,3,on?'#d9c4ff':'#5a2fb0')})}
