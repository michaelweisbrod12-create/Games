// Copies of code that other apps own. Do not read or edit: `node apps/sync.mjs pull` renews them.
//@ hsh 14vzugp
function hsh(x,y,i=0){let h=(Math.imul(x|0,374761393)+Math.imul(y|0,668265263)+Math.imul(i+1,1442695041))>>>0;h=Math.imul(h^(h>>>13),1274126177);return (h^(h>>>16))>>>0}
//@ R 1ql21ib
const R=(c,x,y,w,h,col)=>{c.fillStyle=col;c.fillRect(x,y,w,h)};
//@ shade 1f5hpn7
function shade(hex,a){const n=parseInt(hex.slice(1),16),cl=v=>Math.max(0,Math.min(255,v));return '#'+((1<<24)|(cl((n>>16)+a)<<16)|(cl(((n>>8)&255)+a)<<8)|cl((n&255)+a)).toString(16).slice(1)}
//@ disc aurls9
function disc(c,cx,cy,r,col){c.fillStyle=col;cx|=0;cy|=0;for(let dy=-r;dy<=r;dy++){const hw=Math.floor(Math.sqrt(r*r-dy*dy)+.5);c.fillRect(cx-hw,cy+dy,hw*2+1,1)}}
//@ clamp 7g6vva
const clamp=(v,a,b)=>v<a?a:v>b?b:v;
//@ PF jy1ys7
const PF={'%':'101001010100101',A:'010101111101101',B:'110101110101110',C:'011100100100011',D:'110101101101110',E:'111100110100111',F:'111100110100100',G:'011100101101011',H:'101101111101101',I:'111010010010111',J:'001001001101010',K:'101101110101101',L:'100100100100111',O:'010101101101010',P:'110101110100100',Q:'010101101110011',R:'110101110101101',S:'011100010001110',T:'111010010010010',U:'101101101101111',V:'101101101101010',X:'101101010101101',Y:'101101010010010',Z:'111001010100111',
0:'111101101101111',1:'010110010010111',2:'111001111100111',3:'111001011001111',4:'101101111001001',5:'111100111001111',6:'111100111101111',7:'111001010010010',8:'111101111101111',9:'111101111001111',
'&':'010101010101011',"'":'010010000000000','-':'000000111000000','.':'000000000000010',',':'000000000010100','+':'000010111010000','/':'001001010100100',':':'000010000010000','·':'000000010000000','!':'010010010000010'};
//@ PFW a6q92h
const PFW={M:['10001','11011','10101','10001','10001'],N:['1001','1101','1011','1001','1001'],W:['10001','10001','10101','11011','10001']};
//@ PACC 26rvex
const PACC={'É':['E',2],'È':['E',0],'Ê':['E',1],'À':['A',0],'Â':['A',1],'Ô':['O',1],'Ç':['C',-1],'Ü':['U',1]};
//@ pfw 1jzyacm
function pfw(s,sc=1){let w=0;for(const c0 of s.toUpperCase()){const ch=PACC[c0]?PACC[c0][0]:c0;w+=ch===' '?3:PFW[ch]?PFW[ch][0].length+1:4}return Math.max(0,w-1)*sc}
//@ ptxt 1s55yxl
function ptxt(c,s,x,y,col,sc=1){x=Math.round(x);y=Math.round(y);for(const c0 of s.toUpperCase()){const a=PACC[c0],ch=a?a[0]:c0;if(ch===' '){x+=3*sc;continue}const wd=PFW[ch];
if(wd){for(let r=0;r<5;r++)for(let i=0;i<wd[r].length;i++)if(wd[r][i]==='1')R(c,x+i*sc,y+r*sc,sc,sc,col);x+=(wd[0].length+1)*sc;continue}
const gl=PF[ch];if(gl)for(let r=0;r<5;r++)for(let i=0;i<3;i++)if(gl[r*3+i]==='1')R(c,x+i*sc,y+r*sc,sc,sc,col);if(a){if(a[1]<0)R(c,x+sc,y+5*sc,sc,sc,col);else R(c,x+a[1]*sc,y-2*sc,sc,sc,col)}x+=4*sc}}
//@ foot 15tabnf
const foot=(c,x,bw,h,d)=>{if(d<.55)c.clearRect(x,h-1,bw,1)};
//@ JAM 1be1arv
let JAM=null,JMO=1;
//@ resetCiv xnhvkc
function resetCiv(v){for(let i=STN.length-1;i>=0;i--)if(STN[i].o===v)STN.splice(i,1);Object.assign(v,{x:v.ox,y:v.oy,hp:30,dead:false,dt:0,hurt:0,ko:0,panic:0,thud:0,slow:0,angry:0,flee:0,fgt:0,sc:null,cow:0,atk:null,kb:0})}
//@ inCv 17rp069
const inCv=(c,x,y)=>x>=c.x0&&x<=c.x1&&y>=c.y0&&y<=c.y1,coverStops=(x,y)=>CVR.some(c=>inCv(c,x,y));
//@ spark otwovv
function spark(x,y,vx,vy,l){P.push({x,y,vx,vy,g:560,l,m:l,s0:1,s1:1,c:'#ff8a30',a:1,add:1,sk:1})}
//@ puff 1lgx0rq
function puff(x,y,n,col,sp){for(let i=0;i<n;i++)P.push({x,y,vx:(Math.random()-.5)*sp,vy:(Math.random()-.5)*sp-8,g:0,l:.5+Math.random()*.4,m:.9,s0:2,s1:4,c:col,a:.8})}
//@ GC iom9dw
const GC={};
//@ gspr 1idjy8x
function gspr(col){if(GC[col])return GC[col];const c=document.createElement('canvas');c.width=c.height=64;const x=c.getContext('2d'),gr=x.createRadialGradient(32,32,0,32,32,32);gr.addColorStop(0,col);gr.addColorStop(.3,col+'99');gr.addColorStop(.65,col+'2a');gr.addColorStop(1,col+'00');x.fillStyle=gr;x.fillRect(0,0,64,64);return GC[col]=c}
//@ BSP 16v1rt2
const BSP=1.7,TRC=['#ffffff','#ffe2c0','#ffb870','#ff9640','#ff7c24','#f46416','#d04c10','#9c380c'];
//@ glow 1pluhan
function glow(x,y,r,col,a){if(a<=0)return;g.globalAlpha=Math.min(1,a);g.drawImage(gspr(col),x-r,y-r,r*2,r*2);g.globalAlpha=1}
//@ txt npfkkw
function txt(s,x,y,col='#e6ecff',al='left'){g.font='8px "Press Start 2P", monospace';g.textAlign=al;g.textBaseline='top';g.fillStyle='#000';g.fillText(s,x+1,y+1);g.fillStyle=col;g.fillText(s,x,y)}
//@ MAXHP+1 1qzw445
COPS.forEach(c=>{if(c.sn)c.grid=WEAP.rifle.grid});
//@ HB 154agxl
let HB=[{id:'pistol',n:1},{id:'a9',n:36},{id:'rod',n:1},null,null,null,null,null,null],CS=[{id:'revolver',n:1},{id:'shotgun',n:1},{id:'tesla',n:1},{id:'rifle',n:1},{id:'pistol',n:1},{id:'a45',n:36},{id:'shell',n:24},{id:'cell',n:120},{id:'a75',n:20},{id:'a9',n:60},{id:'tonic',n:9},null,null,null,null],wantReload=false,held=null,sel=0,chestOpen=false,prevFire=false,prevLB=false,prevRB=false,prevPA=false,prevPB=false;
//@ HB+1 1atzu3f
Object.assign(WEAP,{sand:{name:'Sandwich',grid:[".......ppppp.","......ppppppp","......ggrggrg","......yyyyyyy","......ppppppp"],tonic:1,heal:40,stack:6},chips:{name:'Paprika Chips',grid:["......rrrrr","......ryyyr","......rrrrr","......ryryr","......rrrrr"],tonic:1,heal:15,stack:9},nrg:{name:'Volt Drink',grid:[".......mmm","......ttttt","......tyytt","......ttyyt","......ttttt",".......mmm"],tonic:1,heal:30,stack:6},cafe:{name:'Coffee',grid:["......uuuuu.","......uuuuuu","......ubbu.u","......uuuuu.",".......uuu.."],tonic:1,heal:15,stack:6},gcan:{name:'Gas Can',grid:[".......kkk..",".......k.kyy","......rrrrry","......rrkrr.","......rkrkr.","......rrkrr.","......rrrrr."],tonic:1,gcan:1,heal:0,stack:3}});
//@ BUBS b64enu
const BUBS=[],RIP=[];
//@ splash ywc35v
function splash(x,y,s){for(let i=0;i<Math.round(10*s+4);i++){const a=-Math.PI/2+(Math.random()-.5)*1.6,v=(60+Math.random()*120)*s;P.push({x:x+(Math.random()-.5)*8,y:y-1,vx:Math.cos(a)*v,vy:Math.sin(a)*v,g:520,l:.5+Math.random()*.4,m:.9,s0:1,s1:1,c:Math.random()<.5?'#e8f8ff':'#9ad8f0',a:1})}RIP.push({x,y,l:1.2,m:1.2,s:s});for(let i=0;i<6*s;i++)BUBS.push({x:x+(Math.random()-.5)*10,y:y+6+Math.random()*12,r:.8+Math.random()*1.8,vy:-20-Math.random()*20,ph:Math.random()*6,l:3})}
//@ WATERS+1 627bod
for(const w of WATERS){w.motes=[];const n=Math.round((w.x1-w.x0)*(w.y1-w.y0)/1800);for(let i=0;i<n;i++)w.motes.push({x:w.x0+hsh(i,w.x0,31)%(w.x1-w.x0),y:w.y0+6+hsh(i,w.y0,32)%Math.max(1,w.y1-w.y0-10),ph:hsh(i,5,33)%628/100,r:1+hsh(i,6,34)%3});
w.weeds=[];if(!w.canal)for(let x=w.x0+10;x<w.x1-6;x+=16+hsh(x,3,35)%18)w.weeds.push({x,k:hsh(x,9,40)%5<2?0:hsh(x,9,40)%5<4?1:2,h:14+hsh(x,4,36)%44,ph:hsh(x,5,37)%628/100,c:hsh(x,6,38)%3})}
//@ vis2 uljehj
const vis2=(x,y,mg=40)=>x>camX-mg&&x<camX+VWz+mg&&y>camY-mg&&y<camY+VHz+mg;
//@ boom 1cweu0
function boom(x,y,s=1){for(let i=0;i<60*s;i++){const a=Math.random()*6.283,v=40+Math.random()*200*s;P.push({x,y,vx:Math.cos(a)*v,vy:Math.sin(a)*v-40,g:160,l:.4+Math.random()*.8,m:1.2,s0:1,s1:1,c:['#ffd070','#ff8a30','#ff5020','#ffffff'][i%4],a:1,add:1,gr:i%6===0?3:0})}
for(let i=0;i<20*s;i++){const a=Math.random()*6.283,v=30+Math.random()*120*s;P.push({x,y,vx:Math.cos(a)*v,vy:Math.sin(a)*v,g:300,l:.8+Math.random()*.8,m:1.6,s0:1,s1:1,c:['#ffd070','#ff8a30','#fff0c0'][i%3],a:1,add:1,gr:5})}
puff(x,y,14*s,'#5a5048',90*s);puff(x,y,8*s,'#2a2420',60*s);LGT.push({x,y,r:140*s,c:'#ff9040',l:.6,m:.6});FL.push({x,y,a:0,l:.05,hit:1})}
//@ itp o9d171
const itp=(pts,x)=>{for(let i=0;i+1<pts.length;i++)if(x<=pts[i+1][0]){const [a,ya]=pts[i],[b,yb]=pts[i+1];return ya+(yb-ya)*(x-a)/((b-a)||1)}return pts[pts.length-1][1]};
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
//@ addTo 14s9omw
function addTo(A,it){for(let i=0;i<A.length&&it.n>0;i++){const q=A[i];if(q&&q.id===it.id&&q.n<MAXS(q.id)){const k=Math.min(it.n,MAXS(q.id)-q.n);q.n+=k;it.n-=k}}for(let i=0;i<A.length&&it.n>0;i++)if(!A[i]){A[i]={...it};it.n=0}return it.n<=0}
//@ RACK+1 ja793s
for(const id of ['rifle','shotgun']){const i=CS.findIndex(q=>q&&q.id===id);if(i>=0)CS[i]=null}
//@ aptLights+1 1m0z5t2
Object.assign(WEAP,{grill:{name:'Grilled Fish',grid:["........kkkk.","......kkppppk","......kpwpwpk","......kkppppk","........kkkk."],tonic:1,heal:45,stack:6},
soup:{name:'Fish Soup',grid:["......u.u.u.","......kkkkkk","......kqqqqk","......kkqqkk",".......kkkk."],tonic:1,heal:80,stack:4},
tart:{name:'Apple Tart',grid:["......kkkkkkk","......kryrryk","......kpppppk",".......kkkkk."],tonic:1,heal:60,stack:4}});
//@ ZO 1aqcq6z
let ZO=0;
//@ paveGap ife835
const paveGap=(x,y,d)=>{if(inside||inPal||!(curSec===0&&x<RD1*T||curSec>2))return 0;const o=y-gAt(x);return o>=0&&o<DZM-(d||0)?o+.5:0};
//@ shad 1az80to
const shad=(x,y,w)=>{g.globalAlpha=.34;R(g,x-w,y-1,w*2,2,'#000');R(g,x-w+2,y-2,w*2-4,4,'#000');g.globalAlpha=1};
//@ RDM 1ongxzy
const RDM=56;
//@ noGun 1cn95jo
const noGun=()=>pl.u>12||pl.dz>DZM+4&&!(roadAt(pl.x)&&pl.dz<=RDM+2);
//@ upShot 1gue1f5
const upShot=(vx,vy)=>vy<-.13*Math.abs(vx)?1:0;
//@ lands ms5n2y
function lands(x,y,vx,vy,d){const g0=gAt(x),o=y-g0,st=!inside&&!inPal&&(curSec===0&&x<RD1*T||curSec>2)&&pl.y<=gAt(pl.x)+20&&o>=0&&o<90;if(!st)return tAt(x,y)===1;const L=outLim(x)-(d||0);return !(vy<Math.abs(vx)*3&&o+vy*.004<L-1&&o<L)}
//@ LN 1kmf2wj
const LN=7;
//@ offLine 18ppkbh
const offLine=(d,c)=>!c.sn&&!c.cg&&!c.wk&&c.dz!==undefined&&Math.abs((d||0)-c.dz)>LN+(c.ko>0?2:0);
//@ OART s2y0qr
const OART={},OAX=6,OAH=58;
//@ GAME t2q72l
const GAME=[],BAGG=[],GMK={hare:{hp:18,v:18,n:'HARE',run:235,hw:6,h:8,hx:5,hy:7,hr:3},fox:{hp:45,v:70,n:'FOX',run:205,hw:10,h:11,hx:11,hy:10,hr:4},deer:{hp:90,v:55,n:'DEER',run:190,hw:12,h:21,hx:14,hy:26,hr:6},stag:{hp:150,v:110,n:'STAG',run:180,hw:14,h:25,hx:16,hy:32,hr:7},
boar:{hp:210,v:80,n:'BOAR',run:235,hw:13,h:16,hx:13,hy:9,hr:6,dmg:46,pass:1,eye:'#ff4030'},wolf:{hp:180,v:160,n:'WOLF',run:265,hw:15,h:18,hx:17,hy:18,hr:6,dmg:52,pass:1,eye:'#ffc040'},bear:{hp:420,v:320,n:'BEAR',run:220,hw:22,h:27,hx:22,hy:19,hr:8,dmg:88,pass:2,eye:'#ff9a30'},hollow:{hp:780,v:900,n:'THE HOLLOW',run:230,hw:11,h:52,hx:9,hy:53,hr:8,dmg:105,pass:2,eye:'#58f0ff'}};
//@ ATK q88lpq
const ATK={jab:{d:.17,h:.4,r:25},cross:{d:.27,h:.42,r:26},body:{d:.26,h:.42,r:25},upper:{d:.44,h:.42,r:24},kick:{d:.52,h:.45,r:30},stomp:{d:.46,h:.5,r:22},khi:{d:.32,h:.42,r:38,kn:1},kmid:{d:.32,h:.42,r:38,kn:1},klo:{d:.34,h:.44,r:36,kn:1},kst:{d:.5,h:.5,r:26,kn:1}};
//@ startAtk 1y1547k
function startAtk(o,k,w=.04){o.atk={k,t:0,w,d:ATK[k].d,done:0};o.guardT=1.4+w}
//@ meleeAt 11g8tel
function meleeAt(r,down){let best=null;const py=pl.y-(down?6:18);for(const c of [...COPS,...CG,...CIV]){if(c.dead||c.gone||c.wk||c.sec&&c.sec!==curSec)continue;if((c.ko>0)!==!!down)continue;const dx=c.x-pl.x,R0=r+(down?6:0);if(Math.abs(dx)>R0||!down&&Math.abs(dx)>5&&Math.sign(dx)!==pl.face)continue;const top=c.ko>0?c.y-14:c.y-33;if(py<top-6||py>c.y+3||!palVis(c)||Math.abs((c.dz||0)-(pl.dz||0))>10)continue;if(!best||Math.abs(dx)<Math.abs(best.x-pl.x))best=c}return best}
//@ atkTick 1m9c3fi
function atkTick(o,dt){const a=o.atk;if(!a)return;if(o.dead||o.ko>0||o===pl&&(pl.dying>0||pl.car||pl.ej||pl.plane)){o.atk=null;return}a.t+=dt;if(!a.done&&a.t>=a.w+a.d*ATK[a.k].h){a.done=1;ZO=dzOf(o);o===pl?landPl(a.k):landNpc(o,a.k);ZO=0}if(a.t>=a.w+a.d)o.atk=null}
//@ star 1whxyix
const star=(x,y,f)=>{for(let i=0;i<6;i++)P.push({x,y,vx:f*(30+Math.random()*60),vy:(Math.random()-.5)*80,g:0,l:.18,m:.18,s0:1,s1:1,c:'#fff0c0',a:1,add:1});puff(x,y,2,'#e8e0d0',25)};
//@ landPl 1wul9g4
function landPl(k){const A=ATK[k],dn=k==='stomp'||k==='kst',f=pl.face,hy=pl.y-(k==='kick'||k==='klo'?8:dn?3:pl.hiP&&(k==='jab'||k==='cross')||k==='upper'||k==='khi'?27:18)+(pl.duck&&k==='body'?4:0);if(k==='stomp')puff(pl.x+f*7,pl.y-1,4,'#a89c88',35);if(inside)return;
const c=meleeAt(A.r+3,dn);if(!c){const px=pl.x+f*(A.r-9),o=obsAt(px,hy)||obsAt(px,pl.y-4);if(o){hitObs(o,A.kn?20:10,px,Math.max(hy,GY*T-o.h+2));star(px,hy,-f)}else{const q=onWalk()&&carAt(px,hy+pl.dz,pl.dz);if(q){star(px,hy,-f);if(!q.lot&&q.hp>20)q.hp-=2}}return}
if(A.kn){stab(k,c);return}const hd=k==='upper'||pl.hiP&&(k==='jab'||k==='cross'),ct=pl.ctr>0?.3:0,hx=c.x-f*4;
// [damage, chance to knock down, push]
const [dm,ko,kb]=k==='upper'?[9,.5+ct,130]:k==='kick'?[16,.32+ct*.5,60]:k==='stomp'?[13,1,20]:hd?[4+(pl.cmb>1?1:0),.1+ct+(pl.cmb>1?.08:0),70]:[7,.04,60];
// an officer with his fists up catches some of the straight punches; kicks and uppercuts get through
if(!c.civ&&c.brw>t&&!c.atk&&!ct&&(k==='jab'||k==='cross'||k==='body')&&Math.random()<.34){star(hx,hy,-f);c.kb=f*30;c.cd=Math.min(c.cd||0,.25);TX.push({x:c.x,y:c.y-46,s:'BLOCKED',l:.7,c:'#9fb4ff'});crime(3,24);return}
star(hx,hy,f);const h0=c.hp;if(k==='stomp'){hitCop(c,{x:c.x,y:c.y-6,dmg:dm},0);if(!c.dead)c.ko=Math.max(c.ko,1.3);SHK=Math.max(SHK,.12)}else{hitCop(c,{x:hx,y:hd?c.y-28:k==='kick'?c.y-6:c.y-18,dmg:dm},0);if(!c.dead&&Math.random()<ko){c.ko=2;c.thud=0;TX.push({x:c.x,y:c.y-48,s:k==='kick'?'SWEPT!':k==='upper'?'UPPERCUT!':'KNOCKED DOWN!',l:1.2,c:'#ffd040'})}else if(!c.dead&&k==='kick')TX.push({x:c.x,y:c.y-48,s:'SLOWED',l:.9,c:'#c0b090'})}
c.kb=f*kb;c.cd=Math.max(c.cd||0,k==='upper'?.7:.26);if(k==='upper')SHK=Math.max(SHK,.12);pl.ctr=0;if(c.civ&&!c.dead)civStruck(c)}
//@ stab ia38v8
function stab(k,c){const f=pl.face,hy=k==='khi'?27:k==='klo'?8:k==='kst'?5:18;if(!c.cg&&!c.bandit&&(COPS.some(o=>o!==c&&canSee(o))||CIV.some(v=>v!==c&&!v.dead&&!v.gone&&Math.abs(v.x-c.x)<150)))crime(14,24);
const dm=Math.round((15+Math.random()*20)*(k==='khi'?1.3:k==='klo'?.55:k==='kst'?1.4:1));c.hp-=dm;c.hurt=.15;c.kb=f*(k==='kst'?10:50);pl.ctr=0;TX.push({x:c.x+6,y:c.y-39,s:'-'+dm,l:.8,c:k==='khi'?'#ff6040':'#ffe0a0'});for(let i=0;i<7;i++)P.push({x:c.x-f*3,y:c.y-hy,vx:f*(20+Math.random()*60),vy:-30-Math.random()*50,g:320,l:.5,m:.5,s0:2,s1:2,c:'#a01818',a:1});
if(k==='klo'&&c.hp>0){c.slow=6;if(Math.random()<.35){c.ko=2;c.thud=0;TX.push({x:c.x,y:c.y-48,s:'SWEPT!',l:1.2,c:'#ffd040'})}else TX.push({x:c.x,y:c.y-48,s:'SLOWED',l:.9,c:'#c0b090'})}
if(c.hp<=0){if(!c.cg&&!c.bandit){c.mur=1;c.found=0}c.dead=true;c.dt=0;c.thud=0;c.ko=0;dropDebris(c,null,c.civ?0:(c.hu?WEAP.hunt.grid:c.sn?WEAP.rifle.grid:WEAP.pistol.grid),29);c.hostile=false;c.ang=0}else if(!c.civ){if(!c.cg&&!c.bandit)crime(10,24);c.hostile=true;c.face=pl.x>=c.x?1:-1;c.cd=Math.max(c.cd||0,.6)}
if(c.civ){if(!c.dead)civStruck(c);scareNear(c.x,160,{p:5,f:1})}}
//@ landNpc xquojx
function landNpc(c,k){if(pl.dying>0||pl.ko>0||pl.ej||pl.car||inside||pl.plane)return;const dx=pl.x-c.x;if(Math.abs(dx)>ATK[k].r+3||Math.abs(pl.y-c.y)>16||Math.abs((c.dz||0)-(pl.dz||0))>12)return;const hy=k==='kick'?8:27;
if(k!=='kick'&&(pl.duck||pl.slide>0)){TX.push({x:pl.x,y:pl.y-34,s:'DUCKED',l:.8,c:'#8ff0ff'});pl.ctr=1.1;c.cd=Math.max(c.cd||0,1);return}
star(pl.x-c.face*4,pl.y-hy,c.face);pl.vx+=c.face*70;hurtPlayer('body',c.civ?15:20);if(k==='kick')pl.slow=Math.max(pl.slow||0,1.6)}
//@ wrestPose 1pepd52
function wrestPose(w){const s=t*8.6+(w.me?0:Math.PI),a=Math.sin(s),b=Math.sin(s*.53+1),tg=(pl.tug||0)*(w.me?1:-1);return[[Math.max(0,a)*.7,.22+a*.2+tg*.3,-.1+b*.1,.62+a*.26,.55+Math.max(0,-a)*.5,-.62+a*.2,.3+Math.max(0,a)*.45,1.35,.3,1.2,.4],26]}
//@ atkE 1gfdzb2
function atkE(a){const x=a.t-a.w,h=ATK[a.k].h*a.d;if(x<0)return -Math.sin(Math.min(1,a.t/a.w)*Math.PI/2);if(x<h){const k=x/h;return -1+2*k*k*(3-2*k)}const k=(x-h)/(a.d-h);return k<.3?1:1-(k-.3)/.7}
//@ mixP 7k8wri
const mixP=(p,o,k)=>{for(const i in o)p[i]+=(o[i]-p[i])*k;return p};
//@ atkPose 7h3ipd
function atkPose(o,p0){const a=o.atk,e=atkE(a),p=p0.slice(),u=Math.max(0,e),w=Math.max(0,-e),k=a.k;
if(k==='jab'||k==='body'){const g=k==='body'&&!(o===pl&&pl.hiP)?1.3:1.85;mixP(p,{7:.75,8:1.9,9:.8,10:1.9},1);p[1]+=.16*u-.08*w;p[7]+=(g-.75)*u-.5*w;p[8]-=1.85*u;if(!o.duck){p[3]+=.35*u;p[5]-=.3*u}}
else if(k==='cross'){const g=o===pl&&!pl.hiP?1.35:1.85;mixP(p,{7:.85,8:1.9,9:.7,10:1.9},1);p[1]+=.28*u-.16*w;p[9]+=(g-.6)*u-.7*w;p[10]-=1.85*u;if(!o.duck){p[3]+=.5*u;p[4]+=.2*u;p[5]-=.5*u}}
else if(k==='upper'){mixP(p,{7:.3,8:1.7,9:.8,10:1.9},1);p[1]+=.3*w-.18*u;p[2]-=.15*u;p[7]+=2.15*u-.7*w;p[8]-=1.1*u;mixP(p,{3:1.1,4:1.4,5:-.1,6:1.2},w*.9);if(u){mixP(p,{3:.12,4:.05,5:-.32,6:.1},u);p[0]+=2.4*u}}
else if(k==='kick'){mixP(p,{7:.4,8:1.7,9:-.4,10:1.2},1);p[1]+=-.3*u-.05*w;mixP(p,{3:.75,4:1.7,5:-.05,6:.15},w);mixP(p,{3:1.0,4:.02,5:-.12,6:.12},u)}
else if(k==='stomp'){mixP(p,{7:1.1,8:.9,9:-.9,10:.8},1);p[1]+=.05*w+.22*u;mixP(p,{3:1.55,4:1.75,5:-.05,6:.1},w);mixP(p,{3:.34,4:.1,5:-.2,6:.35},u)}
else if(k==='khi'){p[1]+=.22*u-.14*w;p[7]=1.3+1.5*w+.55*u;p[8]=.9*w+.05;p[9]=-.7*u+.5;p[10]=1.2;if(!o.duck){p[3]+=.45*u;p[5]-=.4*u}}
else if(k==='kmid'){p[1]+=.26*u-.12*w;p[7]=1.0-1.5*w+.6*u;p[8]=.9-.8*u;p[9]=-.8*u+.4;p[10]=1.1;if(!o.duck){p[3]+=.55*u;p[4]+=.3*u;p[5]-=.45*u}}
else if(k==='klo'){p[1]+=.42*u+.1*w;p[7]=.35+.75*u-1.1*w;p[8]=.15;p[9]=-.7;p[10]=.9;mixP(p,{3:1.05,4:1.4,5:-.25,6:1.0},Math.max(u,w*.6))}
else{p[1]+=.5*u+.1*w;p[7]=1.15*u+2.5*w+.1;p[8]=.25;p[9]=.7;p[10]=.9;mixP(p,{3:1.2,4:1.55,5:-.1,6:1.3},Math.max(u,.35*w))}
return p}
//@ bladeA 1a6kxg
const bladeA=o=>{const a=o.atk;if(!a||!ATK[a.k].kn)return .62;const e=atkE(a);return a.k==='kst'?1.45-.5*Math.max(0,-e):a.k==='khi'?-.9*Math.max(0,-e)-.05:a.k==='klo'?.55-.2*e:.3*Math.max(0,-e)};
//@ slashLights f5wpjp
function slashLights(){const a=pl.atk;if(!a||!ATK[a.k].kn||pl.car||pl.plane||a.k==='kst')return;const x=a.t-a.w,h=ATK[a.k].h*a.d;if(x<h*.45)return;const q=clamp((x-h*.45)/(a.d-h*.45),0,1),[s,z]=a.k==='khi'?[-2.0,.12]:a.k==='klo'?[-.1,1.2]:[-1.15,.45],f=pl.face,cx=pl.x-camX+f*3,cy=pl.y+dzOf(pl)-(a.k==='klo'?17:a.k==='khi'?25:21)+(pl.duck?6:0)-camY,a1=s+(z-s)*Math.min(1,q*1.8),a0=Math.max(s,a1-1.7),fd=q>.5?1-(q-.5)/.5:1,seen=new Set();
for(let v=a0;v<=a1;v+=.03){const k=(v-a0)/Math.max(.01,a1-a0),w=1+4.5*k;for(let r=0;r<w;r++){const X=Math.round(cx+f*Math.cos(v)*(25-r)),Y=Math.round(cy+Math.sin(v)*(25-r)),id=X*999+Y;if(seen.has(id))continue;seen.add(id);g.globalAlpha=(.15+.8*k)*fd*(r<1.5?1:.55);R(g,X,Y,1,1,r<1.5?'#ffffff':r<3?'#bcd8ff':'#6aa0ff')}}g.globalAlpha=1;glow(cx+f*Math.cos(a1)*23,cy+Math.sin(a1)*23,14,'#6ab0ff',.4*fd)}
//@ crowdTick+1 uo39yb
Object.assign(WEAP,{knife:{name:'Edge Knife',grid:["kkkkk.......","cccccswwkeee","cccccswwkmm.","kkkkk......."],knife:1,cd:.5}});
//@ crowdTick+3 4ltxh7
{const i=HB.indexOf(null);if(i>=0)HB[i]={id:'knife',n:1}}
//@ RW 1rtx8zh
const RW=128,RH2=96,ROX=64,ROY=74,RB=document.createElement('canvas');
//@ RW+1 17egzwe
RB.width=RW;
//@ RW+2 7kou8a
RB.height=RH2;
//@ rg 19ap777
const rg=RB.getContext('2d');
//@ rg+1 1siondx
rg.imageSmoothingEnabled=false;
//@ pxPart 1tnqu9s
const pxPart=(rows,pal)=>{const c=document.createElement('canvas');c.width=Math.max(...rows.map(r=>r.length));c.height=rows.length;const x=c.getContext('2d');rows.forEach((r,y)=>[...r].forEach((ch,i)=>{if(ch!=='.'&&pal[ch])R(x,i,y,1,1,pal[ch])}));return c};
//@ FACEG 1ui79n2
const FACEG=["","","","","...iiiiiii...","...iiiiiii...","...isswesin..","...iiiweiin..","....iiiiijn..","....npiijn...",".....nnnn...."].map(r=>r.padEnd(13,'.'));
//@ HAIRG n5zl7u
const HAIRG={messy:[".....oo.oooo.","..ooomlommllo","..omllllllmo.",".ommmllmlmllo",".ollllmmllolo",".omlmllmmo.o.","..olsm.......","..ol.........","..oo........."],
mohawk:["....llllll...","...llmmmmll..","....lmmmml...","....ooooo....","...osssssn...","..oss........","...s.........","...s........."],
long:["....oooooo...","..oommmmmmo..",".omlllllllmo.",".omlllllllmo.",".omlmmmmllmo.",".omlm...mmo..",".omlo....o...",".omlo........",".omlo........",".omlo........",".ommo........","..oo........."],
buzz:["","","...ooooooo...","..ommmmmmmo..","..ommmmmmmo..","..omm....o...","..om.........","...o........."],
bob:["","...ooooooo...","..olllllllo..",".olllllllllo.",".ollmllllmlo.",".ollm....lo..",".ollo....o...",".ollo........",".ommo........","..oo........."],
bun:["..ooo........",".olllo.......",".ollmoooooo..","..oolllllllo.","..olllllllmo.","..olmm...mo..","..olo........","..oo........."],
swept:["","....ooooooo..","..oollllllloo",".olllllmmmlo.",".ollmmmmmoo..","..olm........","..oo.........","..o.........."],
bald:["","","....ooooo....","...isssssi...","...iiiiiii..."]};
//@ HATG 1oeiiid
const HATG={visor:["","","","","","","..KVVVVVVV...","..KKVVVVVK..."],phones:["","","....KKKKK....","","","..GG.........","..GVG........","..GVG........","..GG........."],
hood:["...KKKKKKK...","..KAAAAAAAK..",".KAAABBBAAAK.",".KAABBAAAAAK.",".KABBAKKKKK..",".KABAK.......",".KABAK.......",".KABAK.......",".KAABK.......",".KKAABK......","..KAAAAK....."],
cap:["","...KKKKKK....","..KAAAABBK...",".KAAAAAABBK..",".KAAAAAAAAKKK",".KVVVVVVVVKKK"],
beanie:["","...KKKKKK....","..KABABABK...",".KABABABABK..",".KABABABABK..",".KBBBBBBBBK.."],
helm:["....KKKKKK...","..KKBBBBAAK..",".KBBAAAAAACK.",".KBAAAAAAACK.",".KAAAAAAAACCK",".KAAKKKKKKKKK",".KAAKVVVVVVVK",".KCAKKKKKKKK.","..KCA.....K..","...KK....K..."],
full:["...KKKKKKK...",".KKBBBBAAAK..",".KBBAAAAAACK.","KBBAAAAAAACCK","KBAAKKKKKKKKK","KAAKVVVVVVVVK","KAAKVVVVVVVK.","KCAAKKKKKKKK.",".KCAAGAGACK..","..KKCCCCCK...","....KKKK....."],
crest:["..GGGGGGG....",".GGKKKKKKK...",".GKBBBBAAAK..",".KBBAAAAAACK.",".KBAAAAAAACCK",".KAAKKKKKKKKK",".KAKVVVVVVVK.",".KAAKKKKKKK..","..KCAAGACK...","...KKCCCK...."],
crown:["....Y.Y.Y....","...YYYYYYY...","...YrYrYrY..."],
wraith:["aaaabbaaaaaaba...","...aaabbbbbbaba..","....ababbbbbbba..",".....abbaaaaaaaa.",".....babbcdeefaaa","....aabbaaagaaaaa",".....abaaaaaaaaa.","....aaaaaaaaaa...",".....aaaaaaaa...."],
// the fishing village: rain hat, and a head wrap with goggles
rain:["",".....KKK.....","....KBAAK....","..KKBBAAAKK..",".KBBBAAAACCK.","KBBAAAAAAACCK","KKKKKKKKKKKKK"],
wrap:["","...KKKKKKK...","..KBBBAAAAK..",".KBAABBBAAAK.",".KAABAAABBAK.",".KKKKKKKKKKK.",".KAKVVVKVVVK.",".KAAKKKKKKK..",".KBAK........",".KABAK.......","..KKKK......."],
// the hats of the airship and of the rebels
side:["","..KKKKKKKK...",".KAAAAABBBKK.",".KAAAAAAABBBK",".KVVVVVVVVVVK",".KKKKKKKKKKK."],
flyer:["","...KKKKKK....","..KABBBBAAK..",".KAABBBAAAAK.",".KAKKKKKKKKK.",".KKKVVKVVVVK.",".KAAKKKKKKK..",".KAA.........",".KCAA........",".KCA.........","..KK........."],
// ear protection of the gunners, goggles pushed up on the forehead
muffs:["","...KKKKKKK..","..KAAABBBBK.",".KAAAAAABBBK",".KVVVVVVVVVKK",".KKKKKKKKKKKK",".KBBK........",".KBVK........",".KBBK........","..KK........."],
goggs:["","","",".KKKKKKKKKKK.",".KAKVVKVVVVK.",".KKKKKKKKKKK."],
// from here on: hats on the full 20 by 14 field of headPart (see HATF)
wedge:["","...KKKKK","..KBBBBBKKK","..KMMMMMBBBKK","..KAMMMMMMMBBKK","..KAAAMMMMMMMMBKK","..KAAAAAAAAAAMMMBK","..KCAAKKKKKKKKKKKKK","..KCAAKVVVVVVVVWWK","..KCCAAKKKKKKKKKKK","...KCAAMMMMMMMK","...KCCAAAAAAAK","...KCCCCCCCCK","...KKKKKKKKK"],
needle:["","....KKKKKKKKKK","...KBBBBBBBBBBK","..KBBMMMMMMMMBBK","..KBMMMMMMMMMMMBK","..KMMMMKKKKKKKKKKK","..KMMMKVVVVVVVVVWK","..KMMMKVVVVVVVVWK","..KAMMMKVVVVVVVK","..KAMMMMKVVVVVK","..KAAMMMMKVVVK","..KAAAMMMMKVK","..KCCCNNCCKK","..KKKKKKKKK"],
high:["....KKK","...KNNBKKK","..KNNBBBBBKK","..KNKMMMMBBBKK","..KNKAMMMMMMBBK","..KNKAAMMMMMMMBK","..KNKAAKKKKKKKKKKK","..KKKAAKVVVVVVVVWK","..KCAAAAKKVVVVVWK","..KCAAAAAAKKKKKK","..KCCAAAAAMMMMK","...KCCAAAAAMMK","...KCCCCCAAAK","...KKKKKKKKK"],
crew:["","","","...KKKKKKKKK","..KBBBBBBBBBKK","..KMMMMMMMMMBBKK","..KAMMMMMMMMMMBBK","..KAAAAAAAAAAAAAKK","..KNNAKKKKKKKKKKKKK","..KNNAKVVVVVVVVWK","..KCAAKKKKKKKKKK","...KCCAAK","....KCCCK",".....KKKK"],
captain:[".............KKK","..........KKKBBK","......KKKKMMMBBK","..KKKKMMMMMMYMBK","..KAAAAAAAAYNYBK","...KAAAAAAAAYAAK","...KNNNNNNNNNNNK","...KKKKKKKKKKKKKKKK"]};
//@ HATF h2nqcm
const HATF={wedge:14,needle:14,high:14,crew:11,captain:8};
//@ WRPAL 630gpm
const WRPAL={a:'#000000',b:'#2b2b2b',c:'#787878',d:'#959595',e:'#a6a6a6',f:'#868686',g:'#24222e'};
//@ TORG 1pbzrc
const TORG={shirt:["..LLLLLL..",".LLLLLLLL.",".LLLLLLLL.","KLLLLLLLMK","KLMLLLLLMK","KLLLLLMLMK","KMLLLLLMDK","KMMLLLLMDK","KDMMLMMDDK","KYDYDYDDYK"],
jacket:["..LLWWLL..",".LLLWWLLL.",".LLLWWLLL.","KLLMWWMLLK","KLLMWWMLLK","KLLMWWMLMK","KMLMWWMLDK","KMLMWWMLDK","KDMDDDDMDK","KYDYDYDDYK"],
neon:["..LLLLLL..",".LLNLLNLL.",".LLNLLNLL.","KLLNLLNLMK","KLLLNNLLMK","KLLLLLMLMK","KMLLLLLMDK","KNNNNNNNNK","KDMMLMMDDK","KYDYDYDDYK"],
vest:["..DLLLLD..",".WDLLLLDW.",".WDLLLLDW.","KWDNLLNDWK","KWDLLLLDWK","KWDLLLLDMK","KMDNLLNDDK","KMDLLLLDDK","KDMMLMMDDK","KYDYDYDDYK"],
suit:["..LWWWWL..",".LLLWNLLL.",".LLLWNLLL.","KLLLLNLLMK","KLLMLLLLMK","KLLLLLMLMK","KMLLLLLMDK","KMMLLLLMDK","KDMMLMMDDK","KDDDDDDDDK"],
poncho:["..WWWWWW..",".LLWWWWLL.","KLLLWWLLLK","KLLLLLLLLK","KLMLLLLMLK","KNLNNLNNLK","KLNLLNLLNK","KMLLLLLLMK","KDMLLLLMDK",".KDDDDDDK."],
smock:["..LLLLLL..",".LWLLLLWL.",".LWWLLWWL.","KLWWWWWWMK","KLWNWWWWMK","KMWNWWWWMK","KMWWWWWWDK","KMWWWWYWDK","KDWWWWWWDK","KDDDDDDDDK"],
flight:["..WWWWWW..",".LWWWWWWL.",".LLLWWLLL.","KLDLLLLDLK","KLLDLLDLMK","KLLLDDLLMK","KMLDLLDLDK","KMDLLLLDDK","KDNNYYNNDK","KYDYDYDDYK"],
// the crew of the airship's gun deck, and the rebels who board it
flak:["..DNLLND..",".WWNLLNWW.",".WWDNNDWW.","KWLDNNDLWK","KLLDDDDLMK","KLWWDDWWMK","KMWWDDWWDK","KMLLDDLMDK","KDDDYYDDDK","KDDDDDDDDK"],
rig:["..LNLLNL..",".LLNLLNLL.",".LLLNNLLL.","KLLLNNLLMK","KLLNLLNLMK","KLNLLLLNMK","KMLLLLLMDK","KDDDYYDDDK","KDWWDDWWDK","KDWWDDWWDK"],
overall:["..LWLLWL..",".LLWLLWLL.",".LLWWWWLL.","KLLWNWWLMK","KLLWWWWLMK","KLMWWWWLMK","KMMWWWWMDK","KDDDYDDWDK","KDWWDDWWDK","KDWWDDWWDK"],
medic:["..LLWWLL..",".LLLWWLLL.",".LLLWWNLL.","KLLLWNNNMK","KLLLLLNLMK","KLLLLLLLMK","KMLLLLLMDK","KNNNNNNNNK","KMLLDLLMDK","KMLLDLLMDK"],
raid:["..WWLLWW..",".LWWLLWYL.",".LLLLLYNL.","KLDDDYNDLK","KLDWYNWDMK","KLDYNWWDMK","KMYNDDDDDK","KYNLLLLMDK","KDNNYYNNDK","KYDYDYDDYK"],
// from here on: on the full 20 by 14 field of torsoPart, in the colors of TIER (see TORF)
wedge:["","......KKKKKKK","....KKMMMMMMBKK","...KMMMMMMMMMBBK","...KAAMMMMMMMMBBK","...KAAAMMNNMMMMBK","....KAAAANNNAMMK","....KCAAAANNNAK",".....KCAAAANNK",".....KCCAAAAAK",".....KDDDDYYDK",".....KKKKKKKKK"],
needle:["","......KKKKKKK","...KKKBBBBBBKKK","..KBBMMMMMMMMBBK","..KMMMMMMMMMMMMK","...KAMMMNMMMMMK","....KAMMNMMMMK","....KAAMNNMMMK","....KKAAANMMKK","....KCKKKKKCK","....KDDDYYDDK","....KKKKKKKKK"],
high:["","......KKKKKKK","...KKKBBBBBBKKK","..KBBKMMMMMMKBBK","..KMMKMMNNMMKMMK","...KKAMNVVNMBKK","....KAAMNNMMK","....KCAAAAAAK","....KCKKKKKCK","....KCAAAAACK","....KDDDYYDDK","....KKKKKKKKK"],
// the player's own imperial uniform, and what the fall leaves of it (S, s = skin)
uniform:["......KKKKKK","......KMMMBK","....KKKMNNBKKK","...KMMMKNNKMMBK","...KAMMMKNKMMBK","...KAMYMMNYMMBK","...KKAMMMNMMMK","....KAYMMNYMMK","....KAAMMNMMK","....KKKKKKYYKK","....KAAAKNMMK","....KCAAKAAMK","....KKKKKKKKK"],
torn:["","......KK..KK","....KKKMSSKKK","...KMMMKSSSKMBK","...KAMMKKSSKMMK","...KASSKMNSKMBK","...KKSSsKMKMMMK","....KAKKMMsKMK","....KAAMMKSSKK","....KKKYKKKSKK","....KAAKK.KMK","....KCK....KK","....KK"],
captain:["....KK.....KKK","....KMKKKKKMBK","....KMMKNNKMBK","...KMMMMKNKMMBK","...KAMMMMKKMMBK","...KAAMMMKYMYMK","...KAAAMMKNMMK","....KAAAAKYAAK","....KCAAAKNAAK","....KKKKKKYYKK","....KCAAAKAAAK","....KCCAAKAAAK","....KKKKKKKKKK"],
crew:["","......KKKKKKK","....KKBBBBBBKK","...KBMMMMMMMBBK","...KMMMMMMMMMMK","...KKKKKMKKKKKK","....KAAKNKAAAK","....KAAKNKAAAK","....KCAKNKAAAK","....KCCAKAAAAK","....KDDDYDDDK","....KKKKKKKKK"]};
//@ TORF 19z4zzx
const TORF={wedge:1,uniform:1,torn:1,needle:1,high:1,captain:1,crew:1};
//@ PLG q5jb50
const PLG=["...j.........","..jlj......hj","..jjj......joj","...j.j.....jjj",".....tttttt",".....tvtwtvt",".....wwwtwwt",".....ttttttt",".....twwtwwt",".....ttwtwtt",".....tttttt"];
//@ PLG2 10q1llp
const PLG2=["..jjj......jjj",".jjljj....jjlj",".jjjjj....jjjj","..jjtttttttjj",".....tNNtNNt",".....ttttttt",".....wwwNwww",".....ttttttt",".....twwNwwt",".....ttNNNtt",".....ttttttt"];
//@ WTOR 1yek5tn
const WTOR=["..aaaadcaeacaada.","....aaaceabadeda.","..aaabbcebacbca..","...aacbdcbabbba..","....adcaaabaaaaa.","...aaddbbbabbbba.","...aacbaaaeaaaba.","....abbaeaaaeaba.","....abbaaaaaaaba.","....aabafcacfaba.",".....aaaaaaaaaa.."];
//@ WTPAL 17v3ez5
const WTPAL={a:'#000000',b:'#2b2b2b',c:'#232323',d:'#272727',e:'#adadad',f:'#4b4a4b'};
//@ HAIRC 1h0j3co
const HAIRC={brown:['#391e0b','#4c2d17','#613d24'],black:['#0c0a12','#1c1a26','#2c2a3a'],blond:['#7a5a20','#b8903a','#dcb860'],silver:['#4a5060','#8a92a4','#bcc4d4'],red:['#4a1408','#8a2c14','#b84a24'],
pink:['#5a0f3c','#c8267c','#ff5cae'],cyan:['#0a3c50','#148cb0','#3ce0f0'],violet:['#2a1058','#6a2cd0','#a064ff'],green:['#0c4028','#1c9c54','#54f08c']};
//@ SKINC c6edjj
const SKINC=[['#c99a7b','#e0ac89','#d18469','#bc775e','#443226'],['#dcb69a','#f0d0b0','#e09a80','#c88468','#5a4030'],['#a87850','#c8946a','#b87048','#985838','#3a2618'],['#845434','#a06a44','#8c5030','#6c3c24','#2c1a10'],['#50301c','#6a4228','#5c3420','#44241a','#1c100a']];
//@ lk 73mbvv
const lk=o=>Object.assign({hs:'messy',hc:'brown',sk:0,top:'shirt',tc:'#656565',in:'#c8ccd8',neon:'#8045ff',tr:'#2b2b2b',ol:'#00002e',shoe:'#a6a6a6',hat:null,hatc:'#3a3f52',vis:'#38e8ff',bare:0,coat:0,arm:{}},o);
//@ TIER iai89y
const TIER={scrap:{K:'#1c1410',C:'#3a2a20',A:'#5e4632',B:'#7a5e44',V:'#ffb040',G:'#8a8078',j:'#3a2e26',l:'#1c1612',t:'#6a5038',w:'#54402e',v:'#8a8078',N:'#ffb040'},
bronze:{K:'#2a120a',C:'#7a3a24',A:'#b86144',B:'#d88460',V:'#ffd070',G:'#a3340f',j:'#7a3a24',l:'#272527',t:'#b86144',w:'#ba4923',v:'#a3340f',N:'#ffd070'},
steel:{K:'#22242a',C:'#6a6e78',A:'#adadad',B:'#d4d6dc',V:'#9ae8ff',G:'#8b8b8b',j:'#7a3a24',l:'#272527',t:'#adadad',w:'#9b9b9b',v:'#8b8b8b',N:'#9ae8ff'},
carbon:{K:'#05070c',C:'#141a24',A:'#232c3a',B:'#3a4860',V:'#20e8ff',G:'#20e8ff',j:'#1a222e',l:'#20e8ff',t:'#28323f',w:'#1a222c',v:'#20e8ff',N:'#20e8ff'},
titan:{K:'#10081e',C:'#3a2c5c',A:'#5c4a8a',B:'#8c78c4',V:'#ff4cf0',G:'#c050ff',j:'#3e2e66',l:'#ff4cf0',t:'#64529a',w:'#4a3a78',v:'#c050ff',N:'#ff4cf0'},
// police officers and their special unit: colors of helmet, vest, shoulders, legs and boots
police:{K:'#05060e',C:'#1a2444',A:'#243868',B:'#6a7eae',M:'#3a4e7e',V:'#38a0ff',G:'#122656',j:'#1b2a50',l:'#6a7eae',t:'#243868',w:'#3a4e7e',v:'#122656',N:'#38a0ff'},
swat:{K:'#05060e',C:'#12141c',A:'#1e2230',B:'#646876',M:'#343846',V:'#ff3040',G:'#0c101e',j:'#14161e',l:'#646876',t:'#1e2230',w:'#343846',v:'#0c101e',N:'#ff3040'},
// the security of the Space Needle: pale armor over a dark suit, cyan lights
needle:{K:'#0e131b',C:'#2c3542',A:'#a4afbd',B:'#ffffff',M:'#d3dbe4',V:'#20d8ff',G:'#2c3542',j:'#e8eef4',l:'#20d8ff',t:'#a4afbd',w:'#d3dbe4',v:'#2c3542',N:'#20d8ff'},
// the Empire's airship: near-black violet with purple lights. high = high-level guards
high:{K:'#040308',C:'#14101e',A:'#241e34',B:'#8478a4',M:'#3a3150',V:'#a050ff',G:'#14101e',j:'#4a3e68',l:'#c090ff',t:'#241e34',w:'#3a3150',v:'#14101e',N:'#a050ff'},
uniform:{K:'#06050a',C:'#262034',A:'#2e2740',B:'#7a6e98',M:'#443a5c',V:'#a050ff',G:'#262034',j:'#8a80a8',l:'#d8d0ec',t:'#2e2740',w:'#443a5c',v:'#262034',N:'#a050ff'},
captain:{K:'#040308',C:'#15111d',A:'#1f1a2a',B:'#6a5f84',M:'#2c253a',V:'#a050ff',G:'#15111d',j:'#c8ccd8',l:'#ffffff',t:'#1f1a2a',w:'#2c253a',v:'#15111d',N:'#a050ff'},
crew:{K:'#06050a',C:'#24202e',A:'#332e40',B:'#7a7390',M:'#484258',V:'#a050ff',G:'#24202e',j:'#2a2636',l:'#7a7390',t:'#332e40',w:'#484258',v:'#24202e',N:'#a050ff'}};
//@ PCACHE nysj9u
const PCACHE=new Map(),memo=(k,f)=>{let v=PCACHE.get(k);if(!v){v=f();PCACHE.set(k,v)}return v};
//@ hatPal 3lmsao
const hatPal=(col,vis)=>({K:shade(col,-46),C:shade(col,-22),A:col,B:shade(col,26),V:vis,G:vis,Y:'#e8c050',r:'#ff3060'});
//@ headPart l7v0ph
function headPart(L){const a=L.arm.head,k='h'+[L.hs,L.hc,L.sk,L.hat,L.hatc,L.vis,L.eye||'',a||'',L.face||'',L.cut||''].join('|');return memo(k,()=>{const c=document.createElement('canvas');c.width=20;c.height=14;const x=c.getContext('2d'),S=SKINC[L.sk],H=HAIRC[L.hc]||HAIRC.brown;
const pal={s:S[0],i:S[1],j:S[2],p:S[3],n:S[4],w:'#e6ebd6',e:L.eye||'#24222e',o:H[0],m:H[1],l:H[2]};
if(a==='wraith'){x.drawImage(pxPart(FACEG,pal),3,2);x.drawImage(pxPart(HATG.wraith,WRPAL),0,2);return c}
x.drawImage(pxPart(FACEG,pal),3,3);const covered=L.hat==='hood'||L.hat==='helm'||L.hat==='full'||L.hat==='crest'||L.hat==='flyer'||L.hat==='wrap'||HATF[L.hat]>8||a;
if(L.face==='mask'){R(x,6,11,8,2,'#2e2a2c');R(x,7,11,6,1,'#443e40')}else if(L.face==='beard'){R(x,8,11,5,2,H[1]);R(x,10,11,2,1,S[3])}else if(L.face==='stache')R(x,9,11,4,1,H[1]);
if(!covered){const hr=HAIRG[L.hs];if(L.hat==='cap'||L.hat==='beanie'||L.hat==='side'||L.hat==='muffs'||L.hat==='rain'||HATF[L.hat]){if(hr.slice(5).join(''))x.drawImage(pxPart(hr.map((r,i)=>i<5?'':r),pal),3,3)}else x.drawImage(pxPart(hr,pal),3,3)}
if(L.cut){R(x,10,11,1,1,'#c03030');R(x,9,12,1,1,'#a02424');R(x,7,11,1,2,S[3])}
if(a){const T0=TIER[a],g2={scrap:'cap',bronze:'helm',steel:'helm',carbon:'full',titan:'crest'}[a];x.drawImage(pxPart(HATG[g2],T0),3,3)}
else if(HATF[L.hat]){x.clearRect(0,0,20,HATF[L.hat]);x.drawImage(pxPart(HATG[L.hat],{...TIER[L.hatc],V:L.vis,W:shade(L.vis,90),Y:'#e8c050'}),0,0)}
else if(L.hat)x.drawImage(pxPart(HATG[L.hat],hatPal(L.hatc,L.vis)),3,3);return c})}
//@ torsoPart 12mmooy
function torsoPart(L){const a=L.arm.chest,k='t'+[L.top,L.tc,L.in,L.neon,a||''].join('|');return memo(k,()=>{const c=document.createElement('canvas');c.width=20;c.height=14;const x=c.getContext('2d');
if(a==='wraith'){x.drawImage(pxPart(WTOR,WTPAL),0,2);return c}
if(TORF[L.top]){x.drawImage(pxPart(TORG[L.top],{...TIER[L.top==='torn'?a.replace('arm',''):a],D:'#0c0e18',Y:'#e8c050'}),0,0);return c}
const pal={L:L.tc,M:shade(L.tc,-9),D:shade(L.tc,-24),K:shade(L.tc,-44),W:L.in,N:L.neon,Y:'#6a6020'};x.drawImage(pxPart(TORG[L.top],pal),5,2);
if(a)x.drawImage(pxPart(a==='titan'||a==='carbon'?PLG2:PLG,TIER[a]),2,0);return c})}
//@ RCACHE 42qpvd
const RCACHE=new Map();
//@ rotPart 1k8t9ta
function rotPart(src,px,py,a){const st=Math.round(a/(Math.PI/40)),key=st;let m=RCACHE.get(src);if(!m){m=new Map();RCACHE.set(src,m)}let q=m.get(key);if(q)return q;
if(st===0){q={c:src,x:px,y:py};m.set(key,q);return q}const an=st*Math.PI/40,ca=Math.cos(an),sa=Math.sin(an),rad=Math.ceil(Math.hypot(Math.max(px,src.width-px),Math.max(py,src.height-py)))+1,D=rad*2+1,c=document.createElement('canvas');c.width=c.height=D;
const sd=src.getContext('2d').getImageData(0,0,src.width,src.height).data,x=c.getContext('2d'),id=x.createImageData(D,D);for(let dy=-rad;dy<=rad;dy++)for(let dx=-rad;dx<=rad;dx++){const sx=Math.round(dx*ca+dy*sa+px),sy=Math.round(-dx*sa+dy*ca+py);if(sx<0||sy<0||sx>=src.width||sy>=src.height)continue;const i=(sy*src.width+sx)*4,j=((dy+rad)*D+dx+rad)*4;if(!sd[i+3])continue;id.data[j]=sd[i];id.data[j+1]=sd[i+1];id.data[j+2]=sd[i+2];id.data[j+3]=sd[i+3]}
x.putImageData(id,0,0);q={c,x:rad,y:rad};m.set(key,q);return q}
//@ blitRot 19fo9po
const blitRot=(c,src,px,py,x,y,a)=>{const q=rotPart(src,px,py,a);c.drawImage(q.c,Math.round(x)-q.x,Math.round(y)-q.y)};
//@ seg k7aahp
function seg(c,x0,y0,x1,y1,w,col){c.fillStyle=col;const dx=x1-x0,dy=y1-y0;if(Math.abs(dy)>=Math.abs(dx)){const a=dy<0?-1:1,n=Math.max(1,Math.round(Math.abs(dy)));for(let i=0;i<=n;i++)c.fillRect(Math.round(x0+dx*i/n-w/2),Math.round(y0)+a*i,w,1)}
else{const a=dx<0?-1:1,n=Math.max(1,Math.round(Math.abs(dx)));for(let i=0;i<=n;i++)c.fillRect(Math.round(x0)+a*i,Math.round(y0+dy*i/n-w/2),1,w)}}
//@ POSE 1g8v010
const POSE={stand:[0,0,0,.02,.04,-.02,.04,-.06,.12,.06,.12],stand2:[0,.03,.02,.02,.1,-.02,.1,-.1,.2,.02,.2],
crouch:[0,.16,-.1,1.25,1.5,-.12,1.35,.3,.9,.5,.9],slide:[0,-.26,.2,1.5,.42,.42,2.1,1.1,.3,-1,-.5],
ko:[0,-.98,.62,2.3,1.75,1.9,.95,1.3,.2,.02,-.15],thrown:[5,-1.12,.5,1.75,.7,1.35,.9,2.4,.3,-1.7,-.2],
buckle:[0,.28,.35,1.1,1.9,.2,1.7,-.2,.4,.3,.4],dead:[0,-1.52,-.05,1.5,.08,1.62,.5,-2.6,-.3,2.4,.4],
climb:[0,.02,.12,.9,1.5,.1,.5,2.7,.5,2.2,.9],up:[0,.1,-.06,.75,1.3,-.35,.7,-.8,.7,1,.9],fall:[0,-.06,.1,.4,.6,-.4,.7,1.9,.5,-1.6,-.4],
land:[0,.3,-.1,.9,1.5,.2,1.3,-.5,.4,.5,.7],glide:[0,.55,-.35,-.25,.3,-.5,.45,-.5,.3,.3,.4],swim:[0,1.35,-.9,-.2,.2,.1,.3,1.6,.2,1.2,.3]};
//@ SQH xzgn2b
const SQH=5.4;
//@ legTo 17gp3s
function legTo(q,i,fx,fy){const d=clamp(Math.hypot(fx,fy),2,THI+SHI-.05),a=Math.atan2(fx,fy)+Math.acos(clamp((THI*THI+d*d-SHI*SHI)/(2*THI*d),-1,1));q[i]=a;q[i+1]=Math.PI-Math.acos(clamp((THI*THI+SHI*SHI-d*d)/(2*THI*SHI),-1,1))}
//@ squatPose qoq9dn
function squatPose(o,w,mv){const q=[0,.42,-.34,0,0,0,0,.3,.9,.5,.9];if(o.cover)q[1]=.06;
if(!mv){const b=Math.sin(t*2)*.15;legTo(q,3,4.2,SQH+b);legTo(q,5,1.8,SQH+b);q[1]+=b*.12;return[q,18]}
const c=w*1.95/(Math.PI*2),h=SQH+Math.abs(Math.sin(c*Math.PI*2))*.5;
for(const [i,ph,x] of [[3,0,1.7],[5,.5,3.6]]){const u=((c+ph)%1+1)%1;let fx,l=0;if(u<.6)fx=4.4-7.6*u/.6;else{const k=(u-.6)/.4;fx=-3.2+7.6*(k*k*(3-2*k));l=Math.sin(k*Math.PI)*2.2}legTo(q,i,fx+x,h-l)}
q[1]+=Math.sin(c*Math.PI*4)*.03;q[7]+=Math.sin(c*Math.PI*2)*.12;q[9]-=Math.sin(c*Math.PI*2)*.12;return[q,34]}
//@ poseFor wbcx7e
function poseFor(o){const w=o.walk||0;if(o.act)return actPose(o);if(o.ej&&!(o.dying>0))return ejPose(o);
if(o.dead||o.dying>0)return shotPose(o);
if(o.ko>0)return o.ko>1.72?[POSE.thrown,20]:[POSE.ko,14];
if(o.climb){const s=Math.sin(w*1.2),q=POSE.climb.slice();q[3]=.55+s*.5;q[4]=1.1+s*.6;q[5]=.55-s*.5;q[6]=1.1-s*.6;q[7]=2.5+s*.45;q[9]=2.5-s*.45;return[q,24]}
if(o.glide)return[POSE.glide.map((v,i)=>i===3||i===5?v+Math.sin(t*3+i)*.08:v),10];
if(!o.ground)return[(o.vy||0)<0?POSE.up:POSE.fall,14];
if(o.slide>0)return[POSE.slide,20];
{const w2=wrest(o);if(w2)return wrestPose(w2)}
const dv=o.wk||o.ej||o===pl&&!onWalk()?0:o.dv||0,mv=Math.abs(o.vx||0)>8||dv>8;
if(o.duck||o.cover)return squatPose(o,w,mv);
if(o.land>0)return[POSE.land,26];
// limping: the near leg is hurt and dragged along half bent, the far leg does the work, bent over the leg that a hand holds (limpArm in rig.js)
if(mv&&o.limp>0){const s=Math.sin(w),c=Math.cos(w),b=Math.max(0,-s);return[[0,.5+b*.14,-.36-b*.08,.34-.2*s,.42+Math.max(0,-c)*.3,.5*s,.16+Math.max(0,c)*.75,-.3*s,.5,-.5*s-.25,.5],30]}
if(mv){const sp=Math.max(Math.abs(o.vx||0),dv*1.25),r=clamp((sp-60)/70,0,1),A=.52+r*.34,s=Math.sin(w),c=Math.cos(w);
return[[0,.05+r*.2,-.04-r*.14,s*A,.16+Math.max(0,c)*(.8+r*.6),-s*A,.16+Math.max(0,-c)*(.8+r*.6),-s*A*.9,.3+r*.9,s*A*.9,.3+r*.9],30]}
const b=(Math.sin(t*2.1+(o.ox||0))+1)/2;return[POSE.stand.map((v,i)=>v+(POSE.stand2[i]-v)*b),12]}
//@ easePose 12txyny
function easePose(o){const[q,rate]=poseFor(o),dtp=o.rt===undefined?1:Math.min(.1,Math.max(0,t-o.rt));o.rt=t;{const h=o.limp>0&&o.ground&&Math.abs(o.vx||0)>8&&!(o.ko>0||o.dying>0||o.dead||o.slide>0||o.duck||o.cover||o.climb||o.ej)?1:0;o.lh=(o.lh||0)+(h-(o.lh||0))*(1-Math.exp(-dtp*9))}if(!o.rp||dtp>=.1&&o.far)o.rp=q.slice();else{const k=1-Math.exp(-dtp*rate);for(let i=0;i<q.length;i++)o.rp[i]+=(q[i]-o.rp[i])*k}return o.rp}
//@ THI 3hozgu
const THI=5.4,SHI=5.2,UAR=4.5,FAR=3.9;
//@ skel 17zzky7
function skel(p){const s={},la=p[1];const leg=(x,a,k)=>{const kx=x+Math.sin(a)*THI,ky=Math.cos(a)*THI,b=a-k;return{kx,ky,ax:kx+Math.sin(b)*SHI,ay:ky+Math.cos(b)*SHI,b}};
s.F=leg(1,p[3],p[4]);s.B=leg(-1.5,p[5],p[6]);const nx=Math.sin(la)*9.5,ny=-Math.cos(la)*9.5;
const foot=l=>l.ay+(Math.abs(l.b)<.5?2.6:2);const low=Math.max(foot(s.F),foot(s.B),3,ny+2.5,ny-Math.cos(la+p[2])*5+3.5);
s.hy=-low-p[0];s.nx=nx;s.ny=ny;const ca=Math.cos(la),sa=Math.sin(la);s.sh=(x,y)=>[x*ca-y*sa,x*sa+y*ca];return s}
//@ gunAt nbn0ey
function gunAt(o){const p=o.rp||POSE.stand,s=skel(p),q=s.sh(-1,-7.5);return[q[0],q[1]+s.hy-4*(o.ads||0)]}
//@ drawRig nrzner
function drawRig(o,L,opt={}){const f=o.face;let p=easePose(o);if(o.atk&&!o.dead&&!(o.ko>0))p=atkPose(o,p);const s=skel(p),c=rg,X=ROX,Y=ROY+s.hy;c.clearRect(0,0,RW,RH2);
const A=L.arm,la=p[1],S=SKINC[L.sk],chT=A.chest&&A.chest!=='wraith'?TIER[A.chest]:null;
const sleeve=L.bare&&!A.chest?S[1]:A.chest==='wraith'?'#232323':chT&&A.chest!=='bronze'&&A.chest!=='steel'?chT.C:L.tc,fore=chT?(A.chest==='bronze'||A.chest==='steel'?L.tc:chT.A):A.chest==='wraith'?'#141414':sleeve;
const swd=clamp((o.vx||0)*f*.05,-3,5);
const lying=Math.abs(la)>.8;
// coat tails / the dark cape
if((A.legs==='wraith'||A.chest==='wraith'||L.coat)&&!lying){const w=A.legs==='wraith'||A.chest==='wraith',n=Math.round(Math.min(12,-s.hy-2)),cc=w?'#141414':shade(L.tc,-18);for(let i=0;i<n;i++){const k=i/12,x=Math.round(X-5-k*(w?3.2:1)-swd*k-Math.sin(t*3+i*.4)*k),wd=Math.round((w?5:7)+k*2);R(c,x,Math.round(Y)+i,wd,1,'#000000');R(c,x+1,Math.round(Y)+i,wd-2,1,i%4===3&&w?'#232323':cc)}}
// arms: angle measured from straight down, forwards positive
const g0=!o.rest&&!opt.noArm&&!o.noArm&&opt.gun,aimA=(f>0?o.ang||0:Math.PI-(o.ang||0));let aim=Math.atan2(Math.sin(aimA),Math.cos(aimA));if(o.reloading>0)aim=.75+Math.sin(t*14)*.08;if(o.cover)aim=-1.25;
const lh=!lying&&!o.atk&&o.lh>.02?o.lh:0,
cw=o.ej&&o.ej.ph==='crawl'&&!(o.dying>0)?o.ej.cy:null,cs=cw===null?0:Math.sin(cw),cc2=cw===null?0:Math.cos(cw),kick=o.kick||0,shF=s.sh(cw===null?-3.5:-.6,-7.5),shB=s.sh(cw===null?2.6:1,-7.5),hnd=(sh,k,d)=>[X+sh[0]+1.2-3.4*k,ROY-1.2-1.9*Math.max(0,d)];
const arm=(sh,a1,a2,back,tgt)=>{let x0=X+sh[0],y0=Y+sh[1],ex,ey,hx,hy;if(tgt){let dx=tgt[0]-x0,dy=tgt[1]-y0,d=Math.hypot(dx,dy)||1;const z=o.hk?clamp(d/(UAR+FAR-.2),1,1.3):1,U=UAR*z,W=FAR*z,m=U+W-.2;if(d>m){dx*=m/d;dy*=m/d;d=m}const q=Math.acos(clamp((U*U+d*d-W*W)/(2*U*d),-1,1)),b=Math.atan2(dy,dx)+q;ex=x0+Math.cos(b)*U;ey=y0+Math.sin(b)*U;hx=x0+dx;hy=y0+dy}
else{const a=a1+la*.6;ex=x0+Math.sin(a)*UAR;ey=y0+Math.cos(a)*UAR;const b=a+a2;hx=ex+Math.sin(b)*FAR;hy=ey+Math.cos(b)*FAR}
if(o.dead||o.dying>0||o.act&&o.fly&&o.ground){ey=Math.min(ey,ROY-2);hy=Math.min(hy,ROY-2)}
const ol=A.chest==='wraith'?'#000000':shade(L.tc,-44),dk=back?-16:0,c1=dk?shade(sleeve,dk):sleeve,c2=dk?shade(fore,dk):fore;
seg(c,x0,y0,ex,ey,4,ol);seg(c,ex,ey,hx,hy,4,ol);R(c,Math.round(hx)-2,Math.round(hy)-1,4,4,L.glove?shade(L.glove,-26):S[4]);seg(c,x0,y0,ex,ey,2,c1);seg(c,ex,ey,hx,hy,2,c2);
R(c,Math.round(hx)-1,Math.round(hy),2,2,L.glove||(back?S[0]:S[1]));if(chT&&!back&&A.chest!=='steel'&&A.chest!=='bronze')R(c,Math.round((ex+hx)/2)-1,Math.round((ey+hy)/2),2,1,chT.N);
if(chT){R(c,Math.round(x0)-2,Math.round(y0)-1,4,3,chT.j);R(c,Math.round(x0)-1,Math.round(y0)-1,1,1,chT.l)}return[hx,hy]};
let gunT=null;if(g0){const G=opt.gun,lng=G.fx!==undefined,rd=lng?5:8.6,sx=X+shF[0]+2.5,sy=Y+shF[1]+.5-4*(o.ads||0),back=kick*2.2,ca=Math.cos(aim-kick*.2),sa=Math.sin(aim-kick*.2);const hx=sx+ca*(rd-back),hy=sy+sa*(rd-back);gunT={G,x:hx,y:hy,a:aim-kick*.2,hand:[hx,hy],fore:lng?[hx+ca*(G.fx-G.gx)-sa*(G.fy-G.gy),hy+sa*(G.fx-G.gx)+ca*(G.fy-G.gy)]:null}}
const guard=!g0&&!o.atk&&!lying&&!o.dead&&!(o.ko>0)&&!o.climb&&!opt.knife&&(o===pl?o.guardT>0&&!pl.detained:(o.fgt>0||o.brw>t)&&pl.detained!==o&&Math.abs(o.x-pl.x)<60);
// limping: the free hand holds the hurt leg above the knee. With a gun or a knife in the near hand it is the far one
const hT=k=>handAt(o,s,k,X,Y),nearFree=!gunT&&!opt.knife&&!guard,limpArm=(sh,a1,a2,back)=>{const a=a1+la*.6,x=X+sh[0]+Math.sin(a)*UAR+Math.sin(a+a2)*FAR,y=Y+sh[1]+Math.cos(a)*UAR+Math.cos(a+a2)*FAR,hx=X+1.8+(s.F.kx-1)*.72,hy=Y+s.F.ky*.62;return arm(sh,0,0,back,[x+(hx-x)*lh,y+(hy-y)*lh])};
if(hT('B'))arm(shB,0,0,1,hT('B'));else if(lh&&!nearFree&&cw===null);else if(gunT)arm(shB,0,0,1,gunT.fore||(lying?null:[gunT.hand[0]-1,gunT.hand[1]+1]));else if(cw!==null)arm(shB,0,0,1,hnd(shB,-cs,cc2));else if(guard)arm(shB,1.3,1.4,1);else arm(shB,p[9],p[10],1);
// legs
const wl=A.legs==='wraith',lt=!wl&&A.legs?TIER[A.legs]:null,bt=A.boots==='wraith'?{A:'#2b2b2b',B:'#3a3a3a',C:'#111111',K:'#000000',V:'#4b4a4b'}:A.boots?TIER[A.boots]:null,trF=wl?'#2b2b2b':L.tr,ol=wl?'#000000':L.ol;
const leg=(l,hx,back)=>{const x0=X+hx,y0=Y,kx=X+l.kx,ky=Y+l.ky,ax=X+l.ax,ay=Y+l.ay,b=l.b,col=back?shade(trF,-8):trF;
const flat=Math.abs(b)<.55||Math.abs(ay+2.6-ROY)<1.2&&b>-1&&b<1,sb=bt?bt.A:L.shoe,sh2=bt?bt.B:shade(L.shoe,26),shd=bt?bt.C:shade(L.shoe,-34),oc=bt?bt.K:ol;
seg(c,x0,y0,kx,ky,5,ol);seg(c,kx,ky,ax,ay,5,ol);
const fx=Math.round(ax),fy=Math.round(ay);if(flat){R(c,fx-3,fy-(bt?2:0),bt?7:7,bt?5:3,oc)}else{const u=Math.cos(b),v=-Math.sin(b);seg(c,ax-u,ay-v,ax+u*3.4,ay+v*3.4,4,oc)}
seg(c,x0,y0,kx,ky,3,col);seg(c,kx,ky,ax,ay,3,col);
if(wl){seg(c,x0+.6,y0+2,kx+.6,ky-1,1,'#656565');seg(c,kx+.6,ky+2,ax+.6,ay-1,1,'#656565')}
if(lt){seg(c,(x0+kx)/2,(y0+ky)/2-1,kx,ky-1,3,lt.A);seg(c,kx+(ax-kx)*.25,ky+(ay-ky)*.25,ax,ay-1,3,lt.A);seg(c,kx+(ax-kx)*.3+1,ky+(ay-ky)*.3,ax+1,ay-1,1,lt.B);R(c,Math.round(kx)-1,Math.round(ky)-1,3,2,lt.C);R(c,Math.round(kx),Math.round(ky)-1,2,1,lt.V)}
if(flat){if(bt){R(c,fx-2,fy-1,3,2,sb);R(c,fx,fy-1,1,1,bt.V)}R(c,fx-2,fy+(bt?1:0),bt?5:5,1,sb);R(c,fx,fy+(bt?1:0),2,1,sh2);R(c,fx-2,fy+(bt?1:1),5,bt?1:1,back?shd:sb);R(c,fx+1,fy+1,1,1,sh2)}else{const u=Math.cos(b),v=-Math.sin(b);seg(c,ax,ay,ax+u*3,ay+v*3,2,back?shd:sb)}};
leg(s.B,-1.5,1);leg(s.F,1,0);if(lh&&!nearFree&&cw===null)limpArm(shB,p[9],p[10],1);
// torso
const tp=torsoPart(L);if(Math.abs(la)<.34){const x0=Math.round(X)-10,y0=Math.round(Y)-12;for(let r=0;r<14;r++){const off=Math.round(Math.sin(la)*(12-r));c.drawImage(tp,0,r,20,1,x0+off,y0+r+Math.round((1-Math.cos(la))*4),20,1)}}
else{blitRot(c,tp,10,12,X,Y,la)}
if(o.pack)drawPack(c,s,X,Y,la,o);
// head
{const hp=headPart(L),ha=la*.55+p[2],hx=X+s.nx,hy=Y+s.ny;blitRot(c,hp,10,13,hx,hy,Math.abs(la)>.5||Math.abs(ha)>.42?la+p[2]:0)}
if(hT('F')){const h=arm(shF,0,0,0,hT('F'));if(o.bound)drawBonds(c,h,o)}else if(gunT){const G=gunT.G;blitRot(c,G.c,G.gx,G.gy,gunT.x,gunT.y,gunT.a);arm(shF,0,0,0,gunT.hand)}
else if(cw!==null)arm(shF,0,0,0,hnd(shF,cs,-cc2));else if(guard)arm(shF,0,0,0,[X+shF[0]+5,Y+shF[1]-1+Math.sin(t*7+(o.ox||0))*.7]);else if(lh&&nearFree)limpArm(shF,p[7],p[8],0);else{const h=arm(shF,p[7],p[8],0);if(opt.knife&&!lying){const K2=opt.knife;blitRot(c,K2.c,K2.gx,K2.gy,h[0],h[1]+1,bladeA(o));R(c,Math.round(h[0])-1,Math.round(h[1]),2,2,S[1])}}
// only the near arm: for a hand that lies on somebody who stands in front
if(opt.armOnly){c.clearRect(0,0,RW,RH2);if(hT('F')){const h=arm(shF,0,0,0,hT('F'));if(o.hk.F.at==='mouth'&&o.hk.F.k>.6){const G=L.glove||S[1];R(c,Math.round(h[0])-2,Math.round(h[1])-2,6,4,shade(G,-26));R(c,Math.round(h[0])-1,Math.round(h[1])-1,5,2,G)}}}
const sx=Math.round(o.x+(o.dead||o.dying>0?shotX(o):0)-camX),sy=Math.round(o.y-camY)-(opt.lift||0);
if(!opt.noShadow&&(o.ground||lying)&&!o.climb){g.globalAlpha=(opt.a??1)*.3;R(g,sx-(lying?15:7),sy-1,lying?30:14,2,'#000');}
g.globalAlpha=opt.a??1;g.save();g.translate(sx,sy);if(f<0)g.scale(-1,1);if(opt.rot){g.translate(0,-14);g.rotate(opt.rot);g.translate(0,14)}g.drawImage(RB,-ROX,-ROY);g.restore();g.globalAlpha=1;
if(gunT&&!opt.rot){const mz=[gunT.G.mx-gunT.G.gx,gunT.G.my-gunT.G.gy],lz=gunT.G.lx!==undefined?[gunT.G.lx-gunT.G.gx,gunT.G.ly-gunT.G.gy]:null,ca=Math.cos(gunT.a),sa=Math.sin(gunT.a),W=q=>({x:o.x+f*(gunT.x-ROX+q[0]*ca-q[1]*sa),y:o.y-(opt.lift||0)+gunT.y-ROY+q[0]*sa+q[1]*ca});o.mzp=W(mz);o.lzp=lz?W(lz):null}else{o.mzp=null;o.lzp=null}}
//@ TOPS 5a0hll
const TOPS=['shirt','jacket','neon','vest','suit'],TOPN=['SWEATER','JACKET','NEON SUIT','TECH VEST','SUIT'],TOPC=['#656565','#2a2e3a','#3a2a5a','#1e4a5a','#5a1e3a','#7a2a1e','#6a5a2a','#20382e','#a8acb8'];
//@ TRSC jvh80
const TRSC=['#2b2b2b','#1e2440','#3a2a44','#2a3a34','#4a3a2a','#5a5c68'],SHOEC=['#a6a6a6','#3a3a42','#ff3d7a','#38e8ff','#c8a030'],HATL=[null,'cap','beanie','hood','visor','phones'],HATLN=['NONE','CAP','BEANIE','HOOD','VISOR','HEADSET'];
//@ HAIRL 1k34050
const HAIRL=Object.keys(HAIRG),HAIRCL=Object.keys(HAIRC),NEONC=['#8045ff','#38e8ff','#ff3d9a','#54f08c','#ffb040','#ff3040'],FACEL=['NONE','STUBBLE','BEARD'];
//@ LOOK cpeluu
let LOOK={top:0,tc:0,coat:0,tr:0,shoe:0,hat:0,neon:0,sk:0,hs:0,hc:0,eye:0,face:0};
//@ LOOK+1 56e68t
try{const q=JSON.parse(localStorage.getItem('geneva_look2')||'null');if(q)LOOK={...LOOK,...q}}catch(e){}
//@ MYL 1w5echp
let MYL=null;
//@ buildLook zunubc
function buildLook(){const L=LOOK;MYL=lk({top:TOPS[L.top],tc:TOPC[L.tc],coat:L.coat,tr:TRSC[L.tr],ol:L.tr?shade(TRSC[L.tr],-34):'#00002e',shoe:SHOEC[L.shoe],hat:HATL[L.hat],hatc:shade(TOPC[L.tc],L.tc===8?-90:10),vis:NEONC[L.neon],neon:NEONC[L.neon],sk:L.sk,hs:HAIRL[L.hs],hc:HAIRCL[L.hc],eye:['#24222e','#2a5ab0','#2a7a4a','#c02040','#20e8ff'][L.eye],face:[null,'stache','beard'][L.face],arm:GEAR})}
//@ saveLook+1 1lpv7fy
buildLook();
//@ mkLook 9mghx6
function mkLook(i){const h=k=>hsh(i,k,91),hat=[null,null,null,null,'cap','beanie','hood','visor','phones',null][h(1)%10],nc=NEONC[h(2)%6];return lk({top:TOPS[h(3)%5],tc:TOPC[1+h(4)%8],coat:h(5)%5===0?1:0,tr:TRSC[h(6)%6],ol:'#0c0a1c',shoe:SHOEC[h(7)%5],hat,hatc:TOPC[1+h(8)%7],vis:nc,neon:nc,sk:h(9)%5,hs:HAIRL[h(10)%HAIRL.length],hc:HAIRCL[h(11)%HAIRCL.length],face:h(12)%6===0?'beard':h(12)%6===1?'stache':null,bare:h(13)%6===0?1:0,in:['#c8ccd8','#1a1c26',nc][h(14)%3]})}
//@ LKCOP+2 18zoykt
KEEP.forEach((v,i)=>{v.L=Object.assign(mkLook(i+200),{coat:0,top:['vest','suit','neon'][i%3]});v.hat=null});
//@ LKCAPT 1kzwiqf
const LKCAPT=lk({top:'captain',tc:'#1f1a2a',in:'#c8ccd8',neon:'#a050ff',tr:'#14111c',ol:'#040308',shoe:'#2c253a',hat:'captain',hatc:'captain',vis:'#a050ff',hs:'swept',hc:'silver',face:'beard',eye:'#7a30e0',coat:1,arm:{chest:'captain',boots:'captain'}}),
LKHIGH=lk({top:'high',tc:'#241e34',neon:'#a050ff',tr:'#100c18',ol:'#040308',hat:'high',hatc:'high',vis:'#a050ff',coat:1,arm:{chest:'high',legs:'high',boots:'high'}}),
LKCREW=lk({top:'crew',tc:'#2c2838',neon:'#a050ff',tr:'#1c1826',ol:'#06050a',hat:'crew',hatc:'crew',vis:'#a050ff',arm:{chest:'crew',boots:'crew'}}),
LKDECK=lk({top:'jacket',tc:'#3a3446',in:'#8a52d8',neon:'#a050ff',tr:'#262230',ol:'#06050a',shoe:'#4a4456',hat:'side',hatc:'#3a3446',vis:'#a050ff',hs:'buzz',hc:'black',sk:1});
//@ bloodPool 1i2oyo0
function bloodPool(o,tt,a){const S=shotOf(o),t0=S.q.thud+.15;if(tt<=t0)return;const sx=Math.round(o.x+shotX(o)-camX),sy=Math.round(o.y-camY),r=Math.min(20,4+(tt-t0)*2.4)|0;g.globalAlpha=.8*a;for(let dy=-1;dy<=1;dy++){const hw=Math.round(r*Math.sqrt(1-(dy/1.7)**2));R(g,sx+o.face*S.q.lie*S.q.pool-hw,sy-1+dy,hw*2+1,1,dy<0?'#7a1010':'#5a0808')}g.globalAlpha=1}
//@ thudCheck sbfi9f
function thudCheck(o,tt,at){const S=o.dead||o.dying>0?shotOf(o):null;if(tt>=(S?S.q.thud:at)&&!o.thud){o.thud=1;puff(o.x+(S?shotX(o)+o.face*S.q.lie*8:-o.face*8),o.y-2,9,'#8a88a0',55)}}
//@ stars 1url9sk
function stars(o){for(let i=0;i<3;i++){const a=t*4+i*2.1;R(g,Math.round(o.x-camX-o.face*9+Math.cos(a)*7),Math.round(o.y-camY-22+Math.sin(a)*2),2,2,i?'#38e8ff':'#ff4cc0')}}
//@ SHOT 12la0b5
const SHOT={
headF:{thud:.4,dx:-7,lie:-1,pool:11,k:[[.06,[0,-.3,-.95,.12,.2,-.1,.25,.5,.3,-.3,.3]],[.2,[1,-.8,-.7,.75,.35,.45,.7,1.9,.3,1.5,.4]],[.38,[0,-1.5,-.12,1.75,.25,1.5,.3,.2,-.2,-.9,-.2]],[.48,[1.5,-1.44,.18,1.6,.3,1.52,.35,-.3,-.2,-1.2,-.1]],[.62,[0,-1.55,-.04,1.55,.06,1.62,.3,-.75,-.1,2.45,.1]]]},
headB:{thud:.44,dx:7,lie:1,pool:11,k:[[.06,[0,.22,.85,.05,.1,-.1,.15,-.5,.1,-.6,.1]],[.24,[0,.75,.35,-.45,.15,-.7,.25,-1.3,.1,-1.5,.1]],[.43,[0,1.5,-.05,-1.4,.3,-1.55,.5,-2.3,-.1,-2.5,-.1]],[.52,[1,1.42,-.25,-1.45,.4,-1.5,.6,-2.3,-.1,-2.5,-.1]],[.66,[0,1.54,.02,-1.52,.05,-1.62,.12,-2.42,-.05,-2.55,0]]]},
headU:{thud:.5,dx:-2,lie:-1,pool:10,k:[[.07,[0,.12,.8,.5,.9,-.1,.8,.1,.1,-.1,.1]],[.26,[0,.35,.75,1.5,2.2,.7,2.1,.2,.1,-.1,.1]],[.4,[0,-.35,.6,1.9,2.2,1.6,1.9,.3,.2,-.3,.1]],[.58,[0,-1.45,.2,2.2,2.1,1.55,.3,.9,.3,-.5,.1]],[.8,[0,-1.52,0,2.1,1.95,1.58,.1,1.5,.3,-.8,0]]]},
chestF:{thud:.66,dx:-13,lie:-1,pool:7,k:[[.07,[0,-.35,.5,.35,.3,-.15,.3,1.3,.2,1,.2]],[.24,[0,-.28,.3,.55,.35,-.65,.35,.9,1.6,-.7,.4]],[.42,[0,-.5,.25,.95,.9,.1,1.15,.8,1.9,-1.1,.2]],[.64,[0,-1.45,.15,1.95,.7,1.7,.8,1.9,1.1,-.9,-.1]],[.74,[1.2,-1.42,.3,1.7,.5,1.6,.6,1.6,1.3,-1,-.1]],[.92,[0,-1.53,-.03,1.52,.1,1.95,1.25,1.25,1.75,-.75,-.1]]]},
chestB:{thud:.8,dx:12,lie:1,pool:7,k:[[.07,[0,-.28,-.65,.2,.4,-.4,.5,-1.3,.3,-1.6,.3]],[.24,[0,-.05,-.5,.7,.5,-.5,.6,-.9,.4,-1.2,.5]],[.46,[0,.15,-.3,.35,1.75,-.05,1.65,-.4,.3,-.6,.4]],[.62,[0,.55,-.2,.05,1.6,-.15,1.7,.9,.5,-.4,.4]],[.8,[0,1.45,-.2,-1.2,.5,-1.45,.8,.9,.4,-1.5,.2]],[.98,[0,1.53,.02,-1.5,.06,-1.6,.55,.75,.1,-2.3,.1]]]},
chestU:{thud:.92,dx:3,lie:1,pool:7,k:[[.08,[0,.35,.3,.7,1.2,.1,1.1,.6,1.9,.2,.4]],[.26,[0,.2,.5,.3,1.85,0,1.75,.4,2.2,-.2,.3]],[.56,[0,.38,.6,.3,1.9,0,1.8,.3,2.2,-.1,.3]],[.9,[0,1.4,.1,-.75,1,-1.35,.5,-.4,1.8,.6,.3]],[1.08,[0,1.52,0,-1.2,.75,-1.6,.1,.4,1.5,.7,.1]]]},
bellyF:{thud:1.1,dx:-5,lie:1,pool:3,k:[[.08,[0,.75,-.35,-.05,.15,-.3,.1,.9,.9,.8,1]],[.3,[0,.95,-.2,.45,.75,-.1,.7,-.5,1.7,-.4,1.8]],[.52,[0,.8,.1,.4,1.85,.1,1.75,-.5,1.8,-.4,1.8]],[.8,[0,.9,.3,.4,1.9,.1,1.8,-.5,1.8,-.4,1.8]],[1.08,[0,1.62,.35,.45,2,.2,1.95,-1,1.7,-.9,1.7]],[1.25,[0,1.72,.3,.5,2.05,.25,2,-1.1,1.7,-1,1.7]]]},
bellyB:{thud:.98,dx:8,lie:1,pool:2,k:[[.08,[0,-.42,-.3,-.25,.35,-.5,.4,-.6,-.2,-.5,-.6]],[.3,[0,-.35,-.45,.15,1,-.35,.9,-.9,-.9,.6,.5]],[.52,[0,-.3,-.35,.15,1.7,-.15,1.6,-.9,-.9,.3,.4]],[.74,[0,.35,-.1,.1,1.65,-.15,1.7,-1,-.8,1,.4]],[.96,[0,1.42,-.35,-1,.9,-1.4,.6,-1.6,-.5,.9,.2]],[1.15,[0,1.52,0,-1.55,1.2,-1.55,.05,-1.9,-.6,.7,.05]]]},
bellyU:{thud:.42,dx:-3,lie:-1,pool:3,k:[[.08,[0,.5,.2,.6,1,.1,1,.2,1.8,.1,1.6]],[.4,[0,.12,.35,1.5,.55,1.35,.7,.4,1.9,.2,1.8]],[.52,[1,.3,.5,1.5,.6,1.35,.75,.3,1.9,.2,1.8]],[.95,[0,-.15,.7,1.5,.4,1.4,.6,.5,1.8,-.5,.1]],[1.25,[0,-1.3,.4,1.7,.9,1.6,.7,1,1.8,-.6,.1]],[1.42,[0,-1.52,.02,2.05,1.35,1.58,.15,1.3,1.8,-.8,0]]]},
legsF:{thud:.42,dx:6,lie:1,pool:-7,k:[[.09,[0,.4,-.35,-.75,.7,.15,.4,1.3,.4,.9,.5]],[.26,[0,.95,-.6,-1.1,.6,-.2,.9,1,.3,.7,.4]],[.42,[0,1.32,-.7,-1.3,.5,-1.1,.7,-.3,.9,-.1,.9]],[.8,[0,1.2,-.75,-1.35,.3,-1.1,.9,-.6,.3,.5,.3]],[1.1,[0,1.28,-.5,-1.4,.2,-1.3,.5,.4,.3,-.4,.6]],[1.35,[0,1.53,.02,-1.5,.05,-1.35,.75,.75,.05,-.2,1.3]]]},
legsB:{thud:.36,dx:-4,lie:-1,pool:-7,k:[[.08,[0,-.25,.2,.85,1.5,-.1,.4,.7,.3,.9,.4]],[.34,[0,-.4,.3,1.9,1.2,1.35,.5,-.7,.2,-1,.1]],[.46,[1,-.1,.4,2,1.5,1.4,.4,.9,.5,.8,.6]],[.95,[0,-.2,-.45,2.05,1.6,1.45,.3,1.15,.4,1,.5]],[1.25,[0,-1.3,.2,1.9,1.1,1.55,.2,1.2,.3,-.6,.1]],[1.42,[0,-1.53,0,1.6,.3,1.58,.05,1.9,.2,-.9,0]]]},
legsU:{thud:1.1,dx:4,lie:1,pool:-5,k:[[.09,[0,.45,.1,.9,1.7,-.1,1,.4,.4,-.5,.3]],[.28,[0,.6,-.3,1.35,1.5,-.15,1.55,.2,.4,-.3,.3]],[.72,[0,.72,-.45,1.35,1.5,-.15,1.55,0,.5,-.3,.3]],[1.08,[0,1.42,-.2,-.6,1.2,-1.2,.6,.8,.5,-.6,.8]],[1.28,[0,1.52,.02,-1.1,1.05,-1.58,.08,.6,.4,-.7,1]]]}};
//@ shotOf 1r55w1d
function shotOf(o){const tt=o.dead?o.dt||0:2.2-o.dying;if(o.sf&&tt>=o.sf.tt-.01){o.sf.tt=tt;return o.sf}
const b=o.hb&&Math.abs(t-tt-o.hb.t)<.2?o.hb:null,m=o!==pl&&pl.atk?pl.atk.k:'';let a='chest',d='F';
if(b){const h=b.h+(o.slide>0?11:o.duck||o.cover?8:0);a=h>23?'head':h>17.5?'chest':h>13?'belly':'legs';d=b.vy>Math.abs(b.vx)*.9?'U':b.vx*o.face>0?'B':'F'}
else if(o!==pl){a=m==='khi'||m==='upper'?'head':m==='klo'||m==='kick'?'legs':m?'belly':'chest';d=(pl.x-o.x)*o.face<0?'B':'F'}
const la=o.rp?o.rp[1]:0,q=SHOT[a+d];if(Math.abs(la)>1)return o.sf={tt,q:{...q,thud:0,dx:0,lie:la>0?1:-1},p:la>0?SHOT.chestB:SHOT.chestF};return o.sf={tt,q}}
//@ shotPose gf9nyy
function shotPose(o){const S=shotOf(o),K=(S.p||S.q).k,n=K.length;if(S.p||S.tt>=K[n-1][0])return[K[n-1][1],S.p?12:26];
let i=0;while(S.tt>K[i][0])i++;if(!i)return[K[0][1],34];const u=(S.tt-K[i-1][0])/(K[i][0]-K[i-1][0]),e=u*u*(3-2*u),a=K[i-1][1];return[a.map((v,j)=>v+(K[i][1][j]-v)*e),34]}
//@ shotX ch0qib
function shotX(o){const S=shotOf(o),u=clamp(S.tt/Math.max(.3,S.q.thud),0,1);return o.face*S.q.dx*(1-(1-u)*(1-u))}
//@ ACTP stkg7e
const ACTP={attention:[0,-.04,-.05,.02,.02,-.03,.02,.02,.04,.02,.04],listen:[0,.3,-.2,.42,.6,-.3,.35,1.5,1.9,.5,.9],creep:[0,.3,-.2,.6,.8,-.45,.6,.9,1,.7,1],
reach:[0,.32,-.2,.6,.6,-.6,.35,1.6,.2,1.5,.3],hold:[0,.1,-.05,.42,.5,-.42,.3,1.4,1.2,1.3,1.2],holdB:[0,.02,.02,.55,.6,-.5,.35,1.4,1.2,1.3,1.2],
yank:[1,-.3,-.2,.6,.5,-.1,.3,1.6,1.9,1.4,1.9],kickA:[2.5,-.34,-.2,1.25,.5,-.1,.5,1.6,1.9,1.4,1.9],kickB:[1.5,-.24,0,.1,.6,1.05,.7,1.6,1.9,1.4,1.9],
wind:[0,-.1,.1,.4,.4,-.42,.3,2.9,1.1,1.2,1],strike:[0,.34,.12,.6,.6,-.5,.3,1.5,.5,1,.8],jolt:[0,.35,.75,.3,.6,-.2,.5,.2,.2,-.2,.3],sag:[0,.3,.8,.65,1.8,.1,1.7,.1,.2,-.1,.2],
down:[0,1.5,-.05,-1.45,.35,-1.55,.4,.7,.2,-2.3,-.1],flat:[0,1.54,.02,-1.52,.06,-1.6,.3,.75,.1,-2.4,0],
slump:[1.6,.42,.75,.42,2.02,.2,1.95,-.5,.2,-.5,.2],wake:[1.6,.16,-.1,.42,2.02,.2,1.95,-.5,.2,-.5,.2],turn:[1.6,.05,-.35,.42,2.02,.2,1.95,-.5,.2,-.5,.2],
kneel:[0,.34,-.05,1.3,1.6,-.1,1.6,1,.8,.8,.9],rise:[0,.16,.1,.7,1,-.3,.8,.6,.8,.4,.8],
proud:[0,-.1,-.12,.1,.05,-.14,.05,-.55,.5,-.6,.5],point:[0,.1,-.08,.3,.15,-.25,.1,1.62,.02,-.55,.5],chamber:[1,-.12,.1,1.75,2.05,-.08,.15,-.4,1,.8,1],
boot:[.5,-.42,.35,1.62,.05,-.2,.12,-.9,.5,1.1,.7],bootEnd:[0,.12,0,.55,.5,-.35,.2,-.2,.6,.4,.6],bow:[0,.18,.3,.1,.1,-.06,.1,-.5,.2,-.5,.2],stiff:[0,-.02,-.2,.12,.1,-.08,.1,-.5,.2,-.5,.2],
fold:[1.5,.55,.45,.95,.25,.6,.4,-.5,.2,-.5,.2],over:[2,-.9,.1,1.5,.5,1.1,.7,-.5,.2,-.5,.2],tumble:[0,-.5,.2,1.4,1.2,.7,1,-.5,.2,-.5,.2]};
//@ actPose 1kzkpky
function actPose(o){const a=o.act;if(!a.a){const s=Math.sin(o.walk),c=Math.cos(o.walk);return[[0,.22,-.2,s*.55,.3+Math.max(0,c)*.9,-s*.55,.3+Math.max(0,-c)*.9,.5-s*.3,1,.5+s*.3,1],30]}
const p=typeof a.a==='string'?ACTP[a.a]:a.a,q=typeof a.b==='string'?ACTP[a.b]:a.b;return[p.map((v,i)=>v+(q[i]-v)*a.u),40]}
//@ handAt 4gpudy
function handAt(o,s,k,X,Y){if(o.bound){const q=s.sh(-6.5,k==='F'?-.6:-1.4);return[X+q[0],Y+q[1]]}const h=o.hk&&o.hk[k];if(!h||h.k<.02)return null;
const S=o.act.S,y=S.bodies.you,me=o===y,p=y.rp||POSE.stand,z=skel(p),la=p[1];let q;
if(h.at==='mouth'||h.at==='wrist')q=[z.nx+Math.sin(la+p[2])*3+4.2,z.ny-Math.cos(la+p[2])*3+.5+(h.at==='wrist'?k==='F'?3:1.5:0)];else if(h.at==='chest')q=z.sh(3.5,-5);else if(h.at==='pack')q=z.sh(-6,k==='F'?-4:-7.5);else q=z.sh(-7,k==='F'?-.4:-1.6);
const wx=y.x+y.face*q[0],wy=y.y+q[1]+z.hy,tx=me?X+q[0]:ROX+(wx-o.x)*o.face,ty=me?Y+q[1]:ROY+wy-o.y,b=k==='F'?s.sh(-.6,-7.5):s.sh(1,-7.5),fx=X+b[0]+4,fy=Y+b[1]+6;return[fx+(tx-fx)*h.k,fy+(ty-fy)*h.k]}
//@ drawPack nlas8o
function drawPack(c,s,X,Y,la,o){const k=clamp(o.pack,0,1);if(k<.02)return;const im=drawPack.c||(drawPack.c=pxPart(PACKG,PACKP())),q=s.sh(-7-3*(1-k),-5.5);blitRot(c,im,2,5,X+q[0],Y+q[1],la)}
//@ drawBonds 1dky1gx
function drawBonds(c,h,o){const x=Math.round(h[0]),y=Math.round(h[1]);R(c,x-2,y-2,5,4,'#05050c');R(c,x-1,y-1,3,2,'#1a1626');R(c,x,y-1,1,2,'#a050ff');
for(let i=0;i<(o.det||0);i++){const dx=x-4+i*5,on=(t*3+i*.5)%1<.5;R(c,dx,y,3,3,'#05050c');R(c,dx+1,y+1,1,1,on?'#ff8a2a':'#6a3410')}}
//@ drawCiv 1h2v7dk
function drawCiv(v){if(v.dead){const a=v.dt>26?Math.max(0,(30-v.dt)/4):1;bloodPool(v,v.dt,a);drawRig(v,v.L,{noArm:1,a});thudCheck(v,v.dt,.4);return}if(v.hurt>0&&(t*24|0)%2){easePose(v);return}drawRig(v,v.L);if(v.ko>0)stars(v)}
//@ drawJet 1p8uha6
function drawJet(x,y,a,L,w,pw){if(pw<=.02)return;const c=Math.cos(a),s=Math.sin(a),fk=.9+.1*Math.sin(t*61+x*.1)+Math.random()*.08;L*=fk*(.35+.65*pw);
glow(x+c*L*.35,y+s*L*.35,w*16,'#3a78ff',.2*pw*fk);glow(x+c*L*.7,y+s*L*.7,w*10,'#9a3cff',.18*pw);
for(let i=0;i<=11;i++){const k=i/11;glow(x+c*L*k,y+s*L*k,(w*(1.7-k*.9)+2)*1.25,k<.3?'#7ae0ff':k<.65?'#4a80ff':'#a040ff',(.17*(1-k)+.05)*pw)}
for(let d=0;d<L;d++){const k=d/L,hw=w*.5*Math.sqrt(1-k)*(1+.22*Math.sin(d*.8-t*80));g.globalAlpha=pw*(1-k*.75);const col=k<.22?'#ffffff':k<.48?'#b8f0ff':k<.74?'#58a8ff':'#a05cff';for(let q=-Math.round(hw);q<=Math.round(hw);q++)R(g,Math.round(x+c*d-s*q),Math.round(y+s*d+c*q),1,1,col)}g.globalAlpha=1;
for(let j=1;j<4;j++)glow(x+c*L*j*.19,y+s*L*j*.19,w*(1-j*.14),'#ffffff',.7*(1-j*.2)*pw);glow(x,y,w*1.3,'#ffffff',.6*pw)}
