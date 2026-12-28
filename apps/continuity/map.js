// The map: where every scene lies on the grid, and the map that opens with M. Keep the "//@" lines as they are.
//@/
// scene: [row, [tile, column], [tile, column], ...]. Row 0 is north, column 0 is west; between two tiles it is measured out evenly.
// Rules, tested by gridCheck in world.js: a way off the end of a scene goes straight on in the same row, and an alley or a crossing
// runs straight north or south, so both of its spots have the same column.
//@ WMAP new
const WMAP={25:[3,[0,0],[260,1.2]],24:[3,[0,1.2],[4000,2.6]],23:[3,[0,2.6],[1420,3.7]],21:[3,[0,3.7],[130,4.7]],20:[3,[0,4.7],[260,5.8]],22:[3,[0,5.8],[3000,9.4]],19:[2,[0,6.3],[130,7.5]],18:[4,[0,7.2],[130,8.4]],17:[2,[0,8.05],[130,9.2]],
3:[3,[0,9.4],[33,9.8],[53,10.1],[100,10.8],[121,11.5],[260,13.6]],0:[3,[0,13.6],[300,15.4],[395,18.04],[413,18.45],[480,19.2]],1:[3,[0,19.2],[450,20.9]],2:[3,[0,20.9],[510,22.6]],
11:[2,[0,11.5],[150,13]],15:[2,[0,13],[150,14.7]],14:[2,[0,14.7],[62,15.4],[117,16.03],[150,16.4]],10:[2,[0,16.4],[150,18.04]],
8:[1,[0,9],[43,9.7],[81,10.1],[184,11.9]],7:[1,[0,12.2],[43,12.7],[213,15.6],[236,16.03],[340,17.9]],6:[0,[0,8.9],[34,9.7],[129,12.7],[180,13.6]],9:[0,[0,13.9],[129,15.6],[276,18]],
16:[4,[3,11.5],[147,18.04]],4:[4,[0,8.9],[100,9.8],[167,10.8],[186,10.95],[240,11.25]],5:[5,[0,8.9],[186,10.95],[240,12]],12:[5,[0,18.45],[99,19.9],[140,20.5]],13:[4,[0,19.85],[284,22.6]]};
//@ mapCol new
function mapCol(s,x){const p=WMAP[s];let i=1;while(i<p.length-2&&x>p[i+1][0])i++;const [a,u]=p[i],[b,v]=p[i+1];return u+(v-u)*clamp((x-a)/(b-a),0,1)}
//@/
// ---- the map on M. While it is open aptUI is 'map', so the game stands still as with the other windows ----
// n = name on the map, k = look of the street, c = its light, up = how high the houses are
//@ MPL new
const MPL={0:{n:'DOWNTOWN',k:'town',c:'#38e8ff',up:30},1:{n:'ELLIOTT BAY',k:'sea',c:'#5ad8ff'},2:{n:'FISHING VILLAGE',k:'hut',c:'#ffb060',up:9},3:{n:'GEORGETOWN',k:'slum',c:'#ff3fb4',up:17},4:{n:'AIRPORT WAY',k:'slum',c:'#ff3fb4',up:15},5:{n:'CORSON ALLEY',k:'slum',c:'#c03aff',up:13},6:{n:'CASINO SQUARE',k:'rich',c:'#ffcf5a',up:20},7:{n:'JACKSON STREET',k:'rich',c:'#ffcf5a',up:20},8:{n:'KING STREET STATION',k:'rich',c:'#ffcf5a',up:18},9:{n:'QUEEN ANNE VILLAS',k:'villa',c:'#ffd890',up:9},10:{n:'FIFTH AVENUE',k:'town',c:'#38e8ff',up:26},11:{n:'RAINIER AVENUE',k:'slum',c:'#ff3fb4',up:15},12:{n:'PARKING',k:'lot',c:'#8ab4ff'},13:{n:'SEA-TAC AIRPORT',k:'air',c:'#ffd23a'},14:{n:'PIKE STREET',k:'town',c:'#38e8ff',up:23},15:{n:'YESLER WAY',k:'slum',c:'#ffa83a',up:19},16:{n:'ALASKAN WAY',k:'slum',c:'#2affc0',up:12},17:{n:'SHELTON',k:'hut',c:'#ffd090',up:9},18:{n:'HOODSPORT',k:'hut',c:'#ffd090',up:9},19:{n:'SEQUIM',k:'hut',c:'#ffd090',up:9},20:{n:'PORT ANGELES',k:'hut',c:'#ffd090',up:14},21:{n:'OLD TOWN',k:'hut',c:'#ffd090',up:11},22:{n:'HIGHWAY 101',k:'hw',c:'#ffb03a'},23:{n:'HURRICANE RIDGE',k:'wild',c:'#8fa0c8'},24:{n:'REDWOOD FOREST',k:'wild',c:'#54c08c'},25:{n:'MOUNT OLYMPUS',k:'wild',c:'#a050ff'}};
//@/
// z = zoom, x and y = the corner of the view on the big picture, art = the big picture, made once for each size
//@ MAPV new
const MAPV={z:1,x:0,y:0,art:null,key:'',drag:null},MPC=22.6,MPR=6;
//@ mapGeo new
function mapGeo(){const W=HUDC.width,H=HUDC.height,z=MAPV.z,w=W*z,h=(H-52)*z,m=12*z,cw=(w-2*m)/MPC,rh=(h-14*z)/MPR;return{W,H,z,w,h,cw,rh,X:c=>Math.round(m+c*cw),Y:r=>Math.round((r+.62)*rh+8*z)}}
//@/
// is there water at this column and row
//@ mapSea new
function mapSea(c,r){const w=Math.sin(r*5.1)*.09+Math.sin(r*13+c*2)*.05,v=Math.sin(c*4.3)*.09+Math.sin(c*11)*.04;if(Math.abs(c-13.6+Math.sin(r*2.3)*.14)<.2&&r>3.35)return true;if(c<18.72+w)return false;if(r>3.42+v)return false;return !(c>20.78+w+(r<2.2?(2.2-r)*1.5:0)&&r>1.55+v)}
//@ mapArt new
function mapArt(){const G=mapGeo(),{w,h,z,cw,rh,X,Y}=G,key=w+'x'+h;if(MAPV.key===key)return MAPV.art;const cv=document.createElement('canvas');cv.width=w;cv.height=h;const c=cv.getContext('2d'),m=12*z,P=2*z;
// land and water in small squares
const col=y=>(y-8*z)/rh-.12;for(let y=0;y<h;y+=P)for(let x=0;x<w;x+=P){const q=(x-m)/cw,r=col(y),n=hsh(x/P,y/P,7)%100;let k;if(mapSea(q,r)){const near=!mapSea(q-.07,r)||!mapSea(q+.07,r)||!mapSea(q,r-.05)||!mapSea(q,r+.05);k=near?'#2a86a8':(hsh(x/P>>3,y/P,8)%23===0)?'#1c5878':n<50?'#0c2c48':'#0d304e'}
else{const west=q<8.6+Math.sin(r*4)*.3,wood=q>.9&&q<3+Math.sin(r*3)*.3;k=west?(wood?(n<40?'#10281f':'#122c22'):n<40?'#141f33':'#16233a'):q>18.6?(n<40?'#151a30':'#181e36'):n<12?'#1c1838':n<50?'#151230':'#171434'}R(c,x,y,P,P,k)}
// faint grid of the city
c.globalAlpha=.09;for(let q=9;q<19;q++)R(c,X(q),0,z,h,'#8f7cff');for(let y=8*z;y<h;y+=rh/2)R(c,X(8.8),Math.round(y),X(18.6)-X(8.8),z,'#8f7cff');c.globalAlpha=1;
const u=z*Math.max(1,Math.round(cw/z/33)),tri=(x,y,H,a,b,s)=>{for(let i=0;i<H;i++){const k=Math.round(i*.72)+(hsh(i>>1,x,3)%2),yy=y-H+i;R(c,x-k*u,yy*1,k*u,1,a);R(c,x,yy,k*u,1,b);if(i<H*.34+hsh(i,x,4)%3)R(c,x-k*u,yy,k*u*2-(hsh(i,x,5)%2)*u,1,i%2?s:'#ffffff'),R(c,x+u*(k>>1),yy,Math.max(0,k*u-u*(k>>1)),1,'#9aa6dc')}},
pine=(x,y,s,a)=>{R(c,x,y-s*.3|0,u,s*.3+1|0,'#4a2c28');for(let i=0;i<s;i+=1){const k=Math.max(0,Math.round((i%(s/3|0||1))*.42+i*.16));R(c,x-k,y-s-1+i|0,k*2+u,1,i%3?a:shade(a,22))}};
// mountains and trees, from north to south, never on a street
const T0=[],street=[];for(const s in WMAP){const p=WMAP[s];street.push([X(p[1][1]),X(p.at(-1)[1]),Y(p[0]),MPL[s].k])}
const free=(x,y,b)=>!street.some(q=>x>q[0]-b&&x<q[1]+b&&y>q[2]-b*.6&&y<q[2]+22*z+b*.3);
for(let i=0;i<46;i++){const q=.2+(hsh(i,1,11)%840)/100,r=-.3+(hsh(i,2,11)%250)/100,H=Math.round((13+hsh(i,3,11)%15)*z*(1.25-r*.16)),y=Math.round(8*z+(r+.75)*rh);if(y>Y(2)+4*z&&q>5.6||y>Y(3)-24*z)continue;T0.push([y,()=>tri(X(q),y,H,'#3c4a78','#26305a','#dfe6ff'),X(q)])}
for(let i=0;i<30;i++){const q=.1+(hsh(i,1,12)%700)/100,r=3.95+(hsh(i,2,12)%190)/100,H=Math.round((9+hsh(i,3,12)%10)*z),y=Math.round(8*z+(r+.6)*rh);if(y>h-2||!free(X(q),y,34*z))continue;T0.push([y,()=>tri(X(q),y,H,'#34406c','#222b52','#c8d2f4')])}
for(let i=0;i<620;i++){const q=(hsh(i,1,13)%2260)/100,r=(hsh(i,2,13)%600)/100,y=Math.round(8*z+r*rh),x=X(q),red=q>1.05&&q<2.75&&r>2.3&&r<4.7;if(mapSea(q,col(y))||mapSea(q,col(y)+.1)||q>8.6&&q<20.6||!free(x,y,7*z)||r<2.2&&q<8.4&&i%3)continue;const s=(red?15+hsh(i,3,13)%6:6+hsh(i,3,13)%4)*z;T0.push([y,()=>pine(x,y,s,red?'#2c6a4c':'#24523f')])}
T0.sort((a,b)=>a[0]-b[0]).forEach(q=>q[1]());
// the great mountain of the lab, and Mount Rainier in the south-east
tri(X(.62),Y(3)-3*z,Math.round(rh*.92),'#46528a','#2a3462','#eef2ff');{const x=X(.62),y=Y(3)-3*z,b=(dx,hh,ww)=>{R(c,x+dx*z,y-hh*z,ww*z,hh*z,'#191428');R(c,x+dx*z,y-hh*z,z,hh*z,'#4c4470')};b(-9,13,6);b(-3,21,6);b(3,10,8);R(c,x,y-19*z,z,15*z,'#c07aff');R(c,x-7*z,y-9*z,2*z,z,'#c07aff');R(c,x+5*z,y-7*z,4*z,z,'#c07aff')}
// ways between the rows: alleys dotted, crossings and roads as streets
const links=[],vis=(x,y0,y1,k,cl)=>{links.push([x,y0,y1]);if(k==='alley')for(let y=y0;y<y1;y+=4*z)R(c,x-z,y,2*z,2*z,cl);else{R(c,x-3*z,y0,6*z,y1-y0,'#0a0a18');R(c,x-3*z,y0,z,y1-y0,cl);R(c,x+2*z,y0,z,y1-y0,cl);for(let y=y0+3*z;y<y1-3*z;y+=6*z)R(c,x,y,z,3*z,'#5a5c8a')}};
const seen=new Set();for(const e of ALE){if(!e.to)continue;const a=e.s,b=e.to.s,x=X(mapCol(a,e.x/T-SEC[a].x0)),y=[Y(WMAP[a][0]),Y(WMAP[b][0])].sort((p,q)=>p-q),k=x+':'+y;if(seen.has(k))continue;seen.add(k);const al=!e.xc&&!e.xd&&a!==12;vis(x,y[0]+3*z,y[1]-3*z,al?'alley':'road',al?'#ff6ac8':'#54607e')}
// ramps of the highway
for(const e of HEX){const x=X(mapCol(22,e.cx/T-SEC[22].x0)),p=WMAP[e.s],y0=Y(p[0]),y1=Y(3);for(const q of [p[1][1],p.at(-1)[1]]){const X0=X(q),n=Math.max(Math.abs(X0-x),Math.abs(y1-y0));for(let i=0;i<=n;i+=z)R(c,Math.round(X0+(x-X0)*i/n)-z,Math.round(y0+(y1-y0)*i/n)-z,3*z,3*z,'#0a0a18');for(let i=0;i<=n;i+=z)if((i/z)%5<3)R(c,Math.round(X0+(x-X0)*i/n),Math.round(y0+(y1-y0)*i/n),z,z,'#ffb03a')}}
// streets and houses
const PAL={town:[['#28346a','#3c4c92'],['#222c5c','#34437e'],['#2e2a66','#463f94']],rich:[['#4a3a66','#685488'],['#3c3a6c','#565494'],['#54406a','#765c8e']],slum:[['#3a2838','#543a4c'],['#30263c','#4a3a56'],['#42302f','#604640']],hut:[['#4a3830','#6a5040'],['#3c3a48','#565468']],villa:[['#8088b0','#a8b0d6'],['#747ca6','#9aa2ca']]};
for(const s of Object.keys(WMAP).map(Number).sort((a,b)=>WMAP[a][0]-WMAP[b][0])){const p=WMAP[s],L=MPL[s],x0=X(p[1][1]),x1=X(p.at(-1)[1]),y=Y(p[0]),pal=PAL[L.k];
if(pal){let x=x0+2*z;for(let i=0;x<x1-6*z;i++){const v=hsh(i,s,21),w0=(L.k==='villa'?11:6+v%6)*z,H=Math.round(L.up*(.45+(v>>>4)%56/100)*z*Math.min(1.25,rh/z/60));if(s===0&&x+w0>X(15.02)&&x<X(15.24)){x=X(15.24);continue}if(links.some(q=>q[1]<y-8*z&&q[2]>=y-6*z&&x+w0>q[0]-4*z&&x<q[0]+4*z)){x+=2*z;continue}if(x+w0>x1-z)break;if(L.k!=='hut'||v%5<3){const [a,b]=pal[(v>>>9)%pal.length],yy=y-3*z-H;R(c,x,yy,w0,H,a);R(c,x,yy,z,H,b);R(c,x,yy,w0,z,b);
if(L.k==='hut'||L.k==='villa'){for(let k=0;k<4;k++)R(c,x-z+k*z,yy-k*z,Math.max(z,w0+2*z-2*k*z),z,L.k==='villa'?'#5a6aa8':'#7a4a3a')}else if(v%3===0){R(c,x+(w0>>1),yy-5*z,z,5*z,b);R(c,x+(w0>>1),yy-6*z,z,z,'#ff4a5a')}
for(let q=yy+3*z;q<y-6*z;q+=4*z)for(let j=x+2*z;j<x+w0-2*z;j+=3*z)if(hsh(j,q,22)%5<2)R(c,j,q,z,2*z,hsh(j,q,23)%3?'#ffd890':L.c);if((v>>>13)%4===0&&H>11*z)R(c,x+w0-2*z,yy+2*z,z,Math.min(9*z,H-4*z),L.c)}x+=w0+(L.k==='hut'||L.k==='villa'?4+v%4:v%3?0:1)*z}}
if(L.k==='sea')for(let x=x0+3*z;x<x1-2*z;x+=6*z)R(c,x,y,3*z,z,'#8fe8ff');
else if(L.k==='wild')for(let x=x0;x<x1;x+=z)R(c,x,y+Math.round(Math.sin(x/z*.21)*1.6)*z,z,(x/z)%4<3?2*z:0,L.c);
else if(L.k==='air'){R(c,x0,y-4*z,x1-x0,9*z,'#0a0a18');R(c,x0,y-4*z,x1-x0,z,L.c);R(c,x0,y+4*z,x1-x0,z,L.c);for(let x=x0+6*z;x<x1-4*z;x+=8*z)R(c,x,y,4*z,z,'#e8ecff');R(c,x0+2*z,y-13*z,15*z,8*z,'#3a4680');R(c,x0+2*z,y-13*z,15*z,z,'#8ab4ff');for(let i=0;i<4;i++)R(c,x0+(4+i*3)*z,y-10*z,2*z,3*z,'#ffd890');R(c,x0+21*z,y-20*z,2*z,15*z,'#56649c');R(c,x0+19*z,y-23*z,6*z,4*z,'#9ce8ff')}
else{const hw=L.k==='hw'?1:0,t2=(s===0||s===3||hw?4:3)*z;R(c,x0,y-t2+z,x1-x0,2*t2-z,'#0a0a18');R(c,x0,y-t2+z,x1-x0,z,L.c);R(c,x0,y+t2-z,x1-x0,z,L.c);for(let x=x0+3*z;x<x1-3*z;x+=6*z)R(c,x,y,3*z,z,hw?'#ffe0a0':'#5a5c8a');if(L.k==='lot')for(let x=x0+3*z;x<x1-3*z;x+=5*z)R(c,x,y+4*z,z,5*z,'#8ab4ff')}}
// landmarks: Space Needle, icebreaker, hunting camp, plane
{const x=X(15.13),y=Y(3)-3*z;for(let i=0;i<38;i++){const k=Math.round(Math.abs(i-24)/24*3);R(c,x-k*z,y-i*z,z,z,'#dfe6ff');R(c,x+k*z,y-i*z,z,z,'#a8b2dc');if(i%4===0)R(c,x,y-i*z,z,z,'#8f9ad0')}R(c,x-7*z,y-40*z,15*z,2*z,'#eef2ff');R(c,x-9*z,y-42*z,19*z,2*z,'#38e8ff');R(c,x-5*z,y-44*z,11*z,2*z,'#dfe6ff');R(c,x,y-52*z,z,8*z,'#dfe6ff');R(c,x,y-53*z,z,z,'#ff4a5a')}
{const x=X(19.35),y=Y(3)-12*z;R(c,x,y,24*z,4*z,'#2c3048');R(c,x+z,y+4*z,21*z,2*z,'#ff5a3a');R(c,x+24*z,y,3*z,2*z,'#2c3048');R(c,x+3*z,y-7*z,9*z,7*z,'#6c7294');R(c,x+5*z,y-11*z,4*z,4*z,'#8a90b4');for(let i=0;i<3;i++)R(c,x+(4+i*3)*z,y-5*z,2*z,z,'#9ce8ff');R(c,x+16*z,y-8*z,z,8*z,'#8a90b4')}
{const x=X(2.72),y=Y(3)-3*z;for(let i=0;i<7;i++)R(c,x-i*z+3*z,y-(7-i)*z,(2*i+1)*z,z,i%2?'#a8663a':'#8a4e2c');R(c,x+2*z,y-3*z,3*z,3*z,'#ffd070')}
{const x=X(21.4),y=Y(4)-12*z;R(c,x,y,13*z,2*z,'#dfe6ff');R(c,x+5*z,y-4*z,2*z,10*z,'#a8b2dc');R(c,x,y-3*z,2*z,3*z,'#ff5a3a')}
{const x=X(20.05),y=Y(1)-8*z;ptxt(c,'PUGET SOUND',x-pfw('PUGET SOUND',z)/2,y,'#4a9ac0',z)}
// names under the streets: large where there is room, else on two lines, a step lower, or small. No name lies on another or on the Needle
const put=[[X(15.13)-10*z,Y(3)-56*z,21*z,54*z]],hit=b=>b[0]<2*z||b[0]+b[2]>w-2*z||put.some(q=>b[0]<q[0]+q[2]+2*z&&b[0]+b[2]+2*z>q[0]&&b[1]<q[1]+q[3]+z&&b[1]+b[3]+z>q[1]),big=(cw/z>=30?2:1)*z,span=s=>X(WMAP[s].at(-1)[1])-X(WMAP[s][1][1]);
for(const s of Object.keys(WMAP).sort((a,b)=>span(b)-span(a))){const p=WMAP[s],L=MPL[s],x0=X(p[1][1]),x1=X(p.at(-1)[1]),y=Y(p[0])+(L.k==='lot'?12:8)*z,ws=L.n.split(' '),n=ws.length>2?2:1,one=[L.n],two=ws.length>1?[ws.slice(0,n).join(' '),ws.slice(n).join(' ')]:one,O=[];
for(const k of [big,z])for(const low of +s>19?[0,1]:[0])for(const ls of [one,two])for(const dx of [0,-6,6,-12,12,-20,20])O.push([k,low,ls,dx*z]);
for(const [k,low,ls,dx] of O){const W=Math.max(...ls.map(q=>pfw(q,k))),b=[Math.round(clamp((x0+x1-W)/2+dx,4*z,w-W-4*z))-2*z,y+low*(big*13+5*z)-z,W+4*z,ls.length*7*k-2*k+2*z];if(W>x1-x0+(+s>16&&+s!==22?cw*1.2:12*z)||hit(b))continue;put.push(b);if(low)R(c,Math.round((x0+x1)/2),y-3*z,z,b[1]-y+3*z,L.c);c.globalAlpha=.72;R(c,...b,'#07060f');c.globalAlpha=1;ls.forEach((q,i)=>ptxt(c,q,b[0]+2*z+(W-pfw(q,k))/2,b[1]+z+i*7*k,L.c,k));break}}
MAPV.key=key;return MAPV.art=cv}
//@/
// the scene nearest to a point of the view, for the mouse
//@ mapUnder new
function mapUnder(G,x,y){let b=null,bd=26*G.z;for(const s in WMAP){const p=WMAP[s],x0=G.X(p[1][1]),x1=G.X(p.at(-1)[1]),dx=Math.max(x0-x,0,x-x1),yy=G.Y(p[0]),d=dx*1.5+(y<yy?(yy-y)*.7:(y-yy));if(d<bd){bd=d;b=+s}}return b}
//@/
// where something stands: its scene and its spot in the world
//@ mapSpot new
function mapSpot(G,s,x){return[G.X(mapCol(s,x/T-SEC[s].x0))-Math.round(MAPV.x),G.Y(WMAP[s][0])-Math.round(MAPV.y)+26]}
//@ drawMap new
function drawMap(){UIB.length=0;g.save();g.setTransform(1,0,0,1,0,0);const G=mapGeo(),{W,H,z,w,h}=G,vh=H-52,A=mapArt(),k=W/VW;MAPV.x=clamp(MAPV.x,0,w-W);MAPV.y=clamp(MAPV.y,0,h-vh);
R(g,0,0,W,H,'#07060f');g.imageSmoothingEnabled=false;g.drawImage(A,Math.round(MAPV.x),Math.round(MAPV.y),W,vh,0,26,W,vh);
g.save();g.beginPath();g.rect(0,26,W,vh);g.clip();
const hv=my*k>26&&my*k<H-26&&mx>=0&&!MAPV.drag?mapUnder(G,mx*k+MAPV.x,my*k-26+MAPV.y):null,line=(s,c)=>{const p=WMAP[s],x0=G.X(p[1][1])-Math.round(MAPV.x),x1=G.X(p.at(-1)[1])-Math.round(MAPV.x),y=G.Y(p[0])-Math.round(MAPV.y)+26;R(g,x0-z,y-5*z,x1-x0+2*z,z,c);R(g,x0-z,y+5*z,x1-x0+2*z,z,c);R(g,x0-z,y-5*z,z,11*z,c);R(g,x1,y-5*z,z,11*z,c)};
if(hv!==null)line(hv,'#ffffff');g.globalAlpha=.55+.45*Math.sin(performance.now()/260);line(curSec,'#54f08c');g.globalAlpha=1;
// home, car, you
const pin=(x,y,c,rows)=>{const n=rows[0].length;for(let j=0;j<rows.length;j++)for(let i=0;i<n;i++)if(rows[j][i]!=='.')R(g,x-n*z+i*2*z>>0,y-(rows.length*2+7)*z+j*2*z,2*z,2*z,rows[j][i]==='#'?'#07060f':c);R(g,x-z,y-7*z,2*z,5*z,c)};
{const [x,y]=mapSpot(G,3,(HMX+5)*T);pin(x,y,'#ffd23a',['..###..','.##o##.','##ooo##','#ooooo#','##o#o##','.#o#o#.','.#####.'])}
if(!pl.car&&!CAR.gar&&!CAR.dead){const s=SEC.findIndex(q=>CAR.x>=q.x0*T&&CAR.x<q.x1*T);if(s>=0){const [x,y]=mapSpot(G,s,CAR.x);pin(x,y,'#ff8a3a',['..#####..','.##ooo##.','##ooooo##','#ooooooo#','##o###o##','.###.###.'])}}
{const b=Math.round((Math.sin(performance.now()/200)+1)*1.5)*z,[x,y]=mapSpot(G,curSec,pl.plane?plane.x:pl.car?CAR.x:pl.x);g.globalAlpha=.8;for(let i=0;i<9;i++){R(g,x-(9-i)*z,y-(18-i)*z-b,(19-2*i)*z,z,'#07060f')}g.globalAlpha=1;for(let i=0;i<7;i++)R(g,x-(6-i)*z,y-(16-i)*z-b,(13-2*i)*z,z,i<1?'#ffffff':'#54f08c');const s='YOU',q=pfw(s,2*z);R(g,x-q/2-2*z>>0,y-31*z-b,q+4*z,13*z,'#07060f');ptxt(g,s,x-q/2>>0,y-29*z-b,'#54f08c',2*z)}
g.restore();
// frame, title, line of help
R(g,0,0,W,25,'#0c0c1c');R(g,0,25,W,1,'#8045ff');R(g,0,H-26,W,26,'#0c0c1c');R(g,0,H-26,W,1,'#8045ff');R(g,0,25,40,1,'#38e8ff');R(g,W-40,H-26,40,1,'#ff3fb4');ptxt(g,'CYBER SEATTLE',11,6,'#ff3fb4',3);ptxt(g,'CYBER SEATTLE',10,5,'#8ff0ff',3);
const nm=(hv===null?curSec:hv),t1=(hv===null||hv===curSec?'YOU ARE HERE: ':'')+SEC[nm].n;ptxt(g,t1,W-10-pfw(t1,2),8,hv===null||hv===curSec?'#54f08c':'#ffffff',2);
const L=[['#ffd23a','HOME'],['#ff8a3a','YOUR CAR'],['#ff6ac8','ALLEY'],['#ffb03a','HIGHWAY EXIT']];let x=10;for(const [c,s] of L){R(g,x,H-16,6,6,c);ptxt(g,s,x+10,H-18,'#c8d0f8',2);x+=pfw(s,2)+24}
const s=aimMode==='pad'?'B  CLOSE':z>1?'WASD  MOVE    Z  SMALLER    M  CLOSE':'Z  LARGER    M  CLOSE',n=pfw(s,2);if(x+n<W-10)ptxt(g,s,W-10-n,H-18,'#8f96c8',2);else ptxt(g,s,W-10-pfw(s),H-15,'#8f96c8');
if(z>1){const dx=(K.KeyD||K.ArrowRight?1:0)-(K.KeyA||K.ArrowLeft?1:0),dy=(K.KeyS||K.ArrowDown?1:0)-(K.KeyW||K.ArrowUp?1:0);MAPV.x+=dx*W/90;MAPV.y+=dy*W/90}g.restore()}
//@/
// open and close. Not in the opening, on a loading screen, in another window, or when you are down
//@ mapOpen new
function mapOpen(){if(paused||OSC.on||LOAD||AT||JAM||aptUI||wsOpen||shopOpen||chestOpen||pl.dying>0||pl.ko>0||pl.detained)return;MAPV.z=1;MAPV.x=MAPV.y=0;MAPV.drag=null;mdown=rdown=false;for(const k in K)K[k]=0;aptUI='map'}
//@ mapClose new
function mapClose(){aptUI=null;prevUse=true;MAPV.drag=null;mdown=rdown=false;for(const k in K)K[k]=0}
//@/
// twice as large around the point px, py of the screen, or back to the whole map
//@ mapZoom new
function mapZoom(z,px,py){z=clamp(z,1,2);if(z===MAPV.z)return;const f=z/MAPV.z,y=py-26;MAPV.x=(MAPV.x+px)*f-px;MAPV.y=(MAPV.y+y)*f-y;MAPV.z=z}
//@ mapKeys new
addEventListener('keydown',e=>{if(aptUI!=='map'){if(e.code==='KeyM'&&!e.repeat&&!e.ctrlKey&&!e.metaKey)mapOpen();return}if(paused||e.code==='KeyF')return;e.stopImmediatePropagation();if(!e.ctrlKey&&!e.metaKey)e.preventDefault();K[e.code]=1;if(e.repeat)return;
if(e.code==='KeyM'||e.code==='Escape'||e.code==='KeyE')mapClose();else if(e.code==='KeyZ'){const G=mapGeo(),[x,y]=mapSpot(G,curSec,pl.plane?plane.x:pl.car?CAR.x:pl.x);mapZoom(3-MAPV.z,x,y);if(MAPV.z>1){MAPV.x+=x-G.W/2;MAPV.y+=y-G.H/2}}},true);
//@ mapKeys+1 new
cv.addEventListener('wheel',e=>{if(aptUI!=='map'||paused)return;e.stopImmediatePropagation();e.preventDefault();const k=HUDC.width/VW;mapZoom(e.deltaY<0?2:1,mx*k,my*k)},{capture:true,passive:false});
//@ mapKeys+2 new
cv.addEventListener('mousedown',e=>{if(aptUI!=='map'||paused)return;e.stopImmediatePropagation();e.preventDefault();MAPV.drag=[mx,my]},true);
//@ mapKeys+3 new
addEventListener('mousemove',()=>{const d=MAPV.drag;if(!d||aptUI!=='map')return;const k=HUDC.width/VW;MAPV.x-=(mx-d[0])*k;MAPV.y-=(my-d[1])*k;MAPV.drag=[mx,my]});
//@ mapKeys+4 new
addEventListener('mouseup',()=>{MAPV.drag=null});
