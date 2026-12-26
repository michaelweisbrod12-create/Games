// Copies of code that other apps own. Do not read or edit: `node apps/sync.mjs pull` renews them.
//@ mkR 1c7pvgo
const mkR=s=>()=>{s=(Math.imul(s,1664525)+1013904223)>>>0;return s/4294967296};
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
//@ OBS hcdkcb
const OBS=[],OK={crate:[16,16,60],barrels:[26,18,80],cart:[40,20,100],stall:[48,18,120],crates2:[20,30,90],sandbag:[30,14,140],kiosk:[24,36,150],column:[14,44,200],boiler:[28,30,180],pipes:[34,14,160],bench:[30,12,60],planter:[26,14,90],mailbox:[12,22,120],trunks:[24,22,70],barricade:[32,20,90],hay:[28,18,70],coalcart:[36,22,140],booth:[16,38,160],gears:[30,30,220],fountain:[22,25,200],automaton:[22,28,160],can:[14,23,400]};
//@ drawCan 164fuf9
function drawCan(o,x,b){const up=o.op>0?Math.min(1,o.op*5):0,l=Math.round(5*up);R(g,x+1,b-18,12,18,'#141014');R(g,x+2,b-17,10,16,'#343a66');R(g,x+2,b-17,3,16,'#4c5488');R(g,x+10,b-17,2,16,'#262a4c');for(let i=0;i<4;i++)R(g,x+3+i*2+(i>1?1:0),b-15,1,12,i<2?'#5c659c':'#2a2f55');R(g,x+2,b-4,10,1,'#20233f');
R(g,x+4,b-13,6,6,'#0c1a24');R(g,x+5,b-12,1,3,'#2affc0');R(g,x+8,b-12,1,3,'#2affc0');R(g,x+6,b-12,2,1,'#2affc0');R(g,x+6,b-9,2,1,'#2affc0');
R(g,x+2,b-19,10,2,'#0a0a14');if(l){for(let i=0;i<12;i++)R(g,x+1+i,b-21-Math.round(l*i/11),1,3,i<2?'#141014':'#5c659c')}else{R(g,x,b-22,14,4,'#141014');R(g,x+1,b-21,12,2,'#5c659c');R(g,x+1,b-21,12,1,'#7a84bc')}R(g,x+5,b-23-l,4,1,'#38e8ff')}
//@ drawObs pbf6zo
function drawObs(o){const x=Math.round(o.x0-camX),b=GY*T+(o.dz||0)-camY,dmg=1-o.hp/o.max,sd=o.sd;
if(o.k==='can'){drawCan(o,x,b);return}
if(o.k==='crate'){R(g,x,b-16,16,16,'#141014');R(g,x+1,b-15,14,14,'#393f6c');R(g,x+1,b-15,14,1,'#4a5285');R(g,x+1,b-10,14,1,'#272b4f');R(g,x+1,b-5,14,1,'#272b4f');for(let i=0;i<13;i++)R(g,x+1+i,b-14+i,1,1,'#222645');for(const [cx,cy] of [[1,-15],[13,-15],[1,-3],[13,-3]])R(g,x+cx,b+cy,2,2,'#7a5cff')}
else if(o.k==='barrels'){for(const bx of [x,x+13]){R(g,bx,b-18,13,18,'#141014');R(g,bx+1,b-17,11,17,'#2c2f59');R(g,bx+2,b-17,2,17,'#3b4177');R(g,bx+1,b-14,11,1,'#2e2f3f');R(g,bx+1,b-5,11,1,'#2e2f3f');R(g,bx+1,b-18,11,1,'#202341')}}
else if(o.k==='cart'){for(let i=0;i<11;i++)R(g,x+3+i*3,b-24+(i%2),2,2,['#cc1e7b','#3d8271','#5007f9','#cc1e7b'][(i+sd)%4]);R(g,x,b-21,40,11,'#141014');R(g,x+1,b-20,38,9,'#343869');R(g,x+1,b-20,38,1,'#464c85');R(g,x+1,b-15,38,1,'#26294e');
R(g,x+3,b-9,34,3,'#141014');R(g,x+5,b-8,30,1,'#38e8ff');for(const q of [6,29]){disc(g,x+q+2,b-3,3,'#141014');disc(g,x+q+2,b-3,1,'#6a74a8')}}
else if(o.k==='crates2'){for(const [ox,oy,w] of [[0,0,20],[3,15,14]]){const X=x+ox,Y=b-oy;R(g,X,Y-15,w,15,'#141014');R(g,X+1,Y-14,w-2,13,oy?'#414879':'#393f6c');R(g,X+1,Y-14,w-2,1,'#474e7e');for(let i=0;i<w-3;i++)R(g,X+1+i,Y-13+Math.floor(i*12/(w-3)),1,1,'#222645');R(g,X+1,Y-8,w-2,1,'#272b4f')}ptxt(g,'FRAGILE'.slice(0,3),x+5,b-10,'#cc1e7b')}
else if(o.k==='sandbag'){for(let r=0;r<3;r++)for(let i=0;i<4-(r>1?1:0);i++){const X=x+i*8+(r%2)*4-(r>1?-4:0),Y=b-5-r*4;if(X+8>x+30)continue;R(g,X,Y,8,5,'#141014');R(g,X+1,Y+1,6,3,r%2?'#505782':'#4d5582');R(g,X+1,Y+1,6,1,'#54609e');R(g,X+3,Y+1,1,3,'#3d4263')}}
else if(o.k==='kiosk'){R(g,x+2,b-30,20,30,'#141014');R(g,x+3,b-29,18,29,'#2d4d47');R(g,x+3,b-29,2,29,'#3d685f');R(g,x+5,b-25,14,12,'#828bbe');for(let i=0;i<4;i++)R(g,x+6,b-23+i*3,12,1,'#43445c');R(g,x+5,b-11,14,1,'#7a5cff');R(g,x,b-34,24,4,'#141014');R(g,x+1,b-33,22,2,'#3d685f');R(g,x+7,b-36,10,2,'#2d4d47');disc(g,x+12,b-37,1,'#7a5cff');for(let yy=b-24;yy<b-14;yy+=2)R(g,x+6,yy,3+((t*9+yy*5)%9|0),1,'#38e8ff');ptxt(g,'INFO',x+1,b-8,'#8ff0ff')}
else if(o.k==='column'){R(g,x+1,b-38,12,38,'#141014');R(g,x+2,b-37,10,37,'#464a65');for(let i=0;i<3;i++){const c2=['#cc1e7b','#38e8ff','#3a6a9a','#828bbe'][(i+sd)%4];R(g,x+2,b-33+i*10,10,8,c2);R(g,x+3,b-31+i*10,6,1,'#141014');R(g,x+3,b-28+i*10,4,1,'#141014')}R(g,x+4,b-37,2,37,'rgba(255,255,255,.12)');R(g,x,b-40,14,3,'#3d3e54');R(g,x+3,b-42,8,2,'#3d3e54');R(g,x+6,b-44,2,2,'#7a5cff');R(g,x,b-2,14,2,'#3d3e54')}
else if(o.k==='boiler'){R(g,x,b-30,28,30,'#141014');R(g,x+1,b-29,26,28,'#2c3152');R(g,x+1,b-29,26,2,'#6a74a8');R(g,x+3,b-25,10,20,'#14182a');for(let i=0;i<6;i++)R(g,x+4,b-8-i*3,8,2,i<3+((t+sd)%3|0)?'#2affa0':'#24304a');for(let i=0;i<5;i++)R(g,x+16,b-24+i*3,9,1,'#171a2e');R(g,x+16,b-8,9,3,'#ffb03a');R(g,x+18,b-8,2,3,'#141014');R(g,x+22,b-8,2,3,'#141014')}
else if(o.k==='pipes'){R(g,x,b-14,34,14,'#141014');for(const [px,py,r] of [[6,-5,5],[17,-5,5],[28,-5,5],[11,-11,4],[22,-11,4]]){disc(g,x+px,b+py,r,'#141014');disc(g,x+px,b+py,r-1,'#5e6082');disc(g,x+px,b+py,r-2,'#21222e');R(g,x+px-1,b+py-r+1,2,1,'#898ba9')}}
else if(o.k==='bench'){R(g,x,b-12,30,2,'#141014');R(g,x+1,b-11,28,1,'#30345f');R(g,x,b-7,30,3,'#141014');R(g,x+1,b-6,28,1,'#3f4478');R(g,x+2,b-10,2,10,'#21222e');R(g,x+26,b-10,2,10,'#21222e');R(g,x+1,b-1,4,1,'#21222e');R(g,x+25,b-1,4,1,'#21222e')}
else if(o.k==='planter'){R(g,x,b-10,26,10,'#141014');R(g,x+1,b-9,24,9,'#5f6284');R(g,x+1,b-9,24,1,'#76799c');R(g,x+1,b-4,24,1,'#484a63');for(let i=0;i<6;i++){const fx=x+2+i*4;R(g,fx+1,b-13,1,4,'#2c5a4f');disc(g,fx+1,b-14,1,['#cc1e7b','#38e8ff','#e8e0f0','#c84a9a'][(i+sd)%4]);R(g,fx,b-11,3,2,'#33675b')}}
else if(o.k==='mailbox'){R(g,x+5,b-6,2,6,'#2e2f3f');R(g,x,b-22,12,16,'#141014');R(g,x+1,b-21,10,14,'#24d8f4');R(g,x+1,b-21,10,2,'#61e3f7');R(g,x+3,b-17,6,1,'#141014');R(g,x+4,b-13,4,3,'#21222e');R(g,x+5,b-12,2,1,'#8a91bc')}
else if(o.k==='trunks'){R(g,x,b-12,24,12,'#141014');R(g,x+1,b-11,22,11,'#222546');R(g,x+1,b-11,22,1,'#363a61');R(g,x+6,b-11,1,11,'#7a5cff');R(g,x+17,b-11,1,11,'#7a5cff');R(g,x+4,b-20,15,8,'#141014');R(g,x+5,b-19,13,7,'#2a4a5a');R(g,x+5,b-19,13,1,'#3a6a7a');R(g,x+10,b-22,4,2,'#2e2f3f');R(g,x+11,b-16,2,2,'#7a5cff')}
else if(o.k==='barricade'){for(const [a1,a2] of [[0,1],[1,0]])for(let i=0;i<32;i++){const yy=Math.round(b-2-(a1?i:31-i)*16/31);R(g,x+i,yy-2,1,4,'#141014');R(g,x+i,yy-1,1,2,'#3b4177')}R(g,x,b-12,32,4,'#141014');R(g,x+1,b-11,30,2,'#0ed4f2');for(let i=0;i<5;i++)R(g,x+3+i*6,b-11,3,2,'#141014');R(g,x+2,b-20,2,20,'#202341');R(g,x+28,b-20,2,20,'#202341')}
else if(o.k==='hay'){for(const [ox,oy,w] of [[0,0,28],[5,9,18]]){R(g,x+ox,b-oy-9,w,9,'#141014');R(g,x+ox+1,b-oy-8,w-2,8,'#24d8f4');for(let i=1;i<w-2;i+=3)R(g,x+ox+i,b-oy-8+(i%2),1,6,'#3e487e');R(g,x+ox+1,b-oy-8,w-2,1,'#5ae1f6');R(g,x+ox+Math.round(w*.3),b-oy-8,1,8,'#2c2f59');R(g,x+ox+Math.round(w*.7),b-oy-8,1,8,'#2c2f59')}}
else if(o.k==='coalcart'){for(const wx of [6,17,28]){disc(g,x+wx,b-3,3,'#141014');disc(g,x+wx,b-3,1,'#6a74a8')}R(g,x+1,b-18,34,14,'#141014');R(g,x+2,b-17,32,12,'#d2d8f0');R(g,x+2,b-17,32,3,'#ffffff');R(g,x+2,b-8,32,3,'#8a92b8');R(g,x+26,b-14,7,5,'#141a2c');R(g,x+28,b-13,2,2,(t+sd)%4<.2?'#141a2c':'#38e8ff');R(g,x+31,b-13,1,2,'#38e8ff');R(g,x+4,b-13,14,3,'#ff7a4a');R(g,x+4,b-28,1,11,'#8a92b8');R(g,x+5,b-28,5,3,'#ff7a4a')}
else if(o.k==='booth'){R(g,x,b-38,16,38,'#141014');R(g,x+1,b-37,14,37,'#38295b');R(g,x+1,b-37,14,2,'#473473');R(g,x+3,b-32,10,16,'#9cc4dc');R(g,x+3,b-32,10,4,'#c8e0ee');R(g,x+7,b-32,1,16,'#38295b');R(g,x+3,b-14,10,1,'#7a5cff');ptxt(g,'TEL',x+3,b-36,'#8ff0ff');R(g,x+12,b-10,2,2,'#7a5cff')}
else if(o.k==='gears'){R(g,x+1,b-11,28,11,'#141014');R(g,x+2,b-10,26,9,'#2c3152');R(g,x+2,b-10,26,1,'#6a74a8');R(g,x+5,b-6,8,2,'#38e8ff');const y=b-20+Math.round(Math.sin(t*2+sd)*1);R(g,x+9,y-3,12,6,'#141014');R(g,x+10,y-2,10,4,'#c8cee8');R(g,x+13,y+3,4,3,'#ffb03a');for(const q of [1,20]){R(g,x+q,y-5,9,1,'#a8b2de');R(g,x+q+4,y-4,1,3,'#4a5078')}R(g,x+14,y-1,2,1,'#ff3f5a')}
else if(o.k==='fountain'){R(g,x,b-12,22,12,'#141014');R(g,x+1,b-11,20,11,'#5f6284');R(g,x+1,b-11,20,1,'#76799c');R(g,x+8,b-24,6,12,'#141014');R(g,x+9,b-23,4,11,'#6c6f95');R(g,x+6,b-25,10,2,'#484a63');R(g,x+13,b-20,3,1,'#7a5cff');R(g,x+3,b-9,16,2,'#3a7aaa');const d=(t*30+sd)%6|0;R(g,x+15,b-19+d,1,1,'#9ad0f0')}
else if(o.k==='automaton'){R(g,x+4,b-5,14,5,'#141014');R(g,x+5,b-4,12,3,'#4a5078');R(g,x+5,b-19,12,14,'#141014');R(g,x+6,b-18,10,13,'#d2d8f0');R(g,x+6,b-18,3,13,'#ffffff');R(g,x+8,b-14,6,4,'#141a2c');R(g,x+9,b-13,4,1,'#2affa0');R(g,x+5,b-28,12,8,'#141014');R(g,x+6,b-27,10,6,'#e8ecff');R(g,x+7,b-25,8,3,'#141a2c');R(g,x+((t*.8+sd)%2<1?8:12),b-24,2,1,'#38e8ff');R(g,x+2,b-17,3,8,'#8a92b8');R(g,x+17,b-17,3,8,'#8a92b8')}
else{R(g,x+2,b-48,2,30,'#202341');R(g,x+44,b-48,2,30,'#202341');for(let i=0;i<9;i++){const sx2=x-3+i*6;R(g,sx2,b-52,6,8,i%2?'#abedfd':'#bb1f72');R(g,sx2+1,b-44,4,2,i%2?'#abedfd':'#bb1f72')}R(g,x-3,b-53,54,1,'#141014');
for(let i=0;i<4;i++){const gx=x+4+i*11,kd=(i+sd)%3;if(kd===0){disc(g,gx+4,b-22,4,'#38e8ff');R(g,gx,b-22,9,1,'#0cceec')}else if(kd===1){R(g,gx,b-24,9,5,'#4e06f4');R(g,gx+1,b-24,7,1,'#7c46fa')}else for(let j=0;j<4;j++)R(g,gx+j*2,b-22-(j%2),2,2,j%2?'#3d8271':'#cc1e7b')}
R(g,x,b-19,48,19,'#141014');R(g,x+1,b-18,46,17,'#2c305a');R(g,x,b-19,48,2,'#3b4177');R(g,x+12,b-13,24,7,'#abedfd');R(g,x+13,b-12,22,1,'#bb1f72')}
if(dmg>.35){const n=dmg>.7?7:3;for(let i=0;i<n;i++){const h=hsh(i,sd),cx=x+2+h%(o.x1-o.x0-4),cy=b-6-((h>>6)%(o.h-8));R(g,cx,cy,1,2+(h>>12)%3,'#101120');R(g,cx+1,cy+1,1,1,'#101120')}}}
//@ spark otwovv
function spark(x,y,vx,vy,l){P.push({x,y,vx,vy,g:560,l,m:l,s0:1,s1:1,c:'#ff8a30',a:1,add:1,sk:1})}
//@ puff 1lgx0rq
function puff(x,y,n,col,sp){for(let i=0;i<n;i++)P.push({x,y,vx:(Math.random()-.5)*sp,vy:(Math.random()-.5)*sp-8,g:0,l:.5+Math.random()*.4,m:.9,s0:2,s1:4,c:col,a:.8})}
//@ txt npfkkw
function txt(s,x,y,col='#e6ecff',al='left'){g.font='8px "Press Start 2P", monospace';g.textAlign=al;g.textBaseline='top';g.fillStyle='#000';g.fillText(s,x+1,y+1);g.fillStyle=col;g.fillText(s,x,y)}
//@ panel ncrws3
function panel(x,y,w,h){g.globalAlpha*=.92;R(g,x,y,w,h,'#0c0c1c');g.globalAlpha/=.92;if(h>40)for(let yy=y+2;yy<y+h;yy+=3)R(g,x+1,yy,w-2,1,'#101026');R(g,x-1,y-1,4,1,'#38e8ff');R(g,x-1,y-1,1,4,'#38e8ff');R(g,x+w-3,y+h,4,1,'#ff3fb4');R(g,x+w,y+h-3,1,4,'#ff3fb4');R(g,x,y,w,1,'#8045ff');R(g,x,y+h-1,w,1,'#8045ff');R(g,x,y,1,h,'#8045ff');R(g,x+w-1,y,1,h,'#8045ff')}
//@ vis2 uljehj
const vis2=(x,y,mg=40)=>x>camX-mg&&x<camX+VWz+mg&&y>camY-mg&&y<camY+VHz+mg;
//@ BUFS gtr95t
const BUFS=[448,640,900,1732],bufCv=(L,w,h)=>{w=Math.max(w,(h-4)/.5626);let i=0;while(i<3&&BUFS[i]<w)i++;let c=L[i];if(!c){c=L[i]=document.createElement('canvas');c.width=BUFS[i];c.height=Math.ceil(BUFS[i]*.5626)+4;c.k=c.getContext('2d')}return c};
//@ CINB 1klndgj
let CINB=null;
//@ cinBuf 10c3ynd
function cinBuf(W,H){if(!CINB)CINB=document.createElement('canvas');if(CINB.width!==W||CINB.height!==H){CINB.width=W;CINB.height=H}const c=CINB.getContext('2d');c.globalAlpha=1;c.clearRect(0,0,W,H);return c}
//@ cinPut rxzn7v
function cinPut(W,H){g.save();g.imageSmoothingEnabled=false;g.drawImage(CINB,0,0,W,H);g.restore()}
//@ CUT 1a9cjvr
let CUT=null;
//@ cutTo teusc
function cutTo(mid,o={}){CUT={t:0,shut:Math.max(.001,o.shut??(o.hit?.45:.6)),hold:o.hold??3,open:o.hit?1.7:.8,hit:!!o.hit,mid}}
//@ cutTick v1sho7
function cutTick(dt){if(!CUT)return false;const c=CUT;c.t+=dt;if(c.mid&&c.t>=c.shut){const f=c.mid;c.mid=null;f()}if(c.t>=c.shut+c.hold+c.open){if(CUT===c)CUT=null}return!!CUT}
//@ cutDark u4fhzx
function cutDark(c){const a=c.t/c.shut,b=(c.t-c.shut-c.hold)/c.open;if(a<1)return a*a;if(b<=0)return 1;if(!c.hit)return 1-b;return b<.3?1-.3*Math.sin(b/.3*Math.PI):b<.42?1:Math.pow(1-(b-.42)/.58,1.6)}
//@ drawCut 19yl0dv
function drawCut(W0,H0){if(!CUT)return;const k=clamp(cutDark(CUT),0,1),S=H0/216,H=216,W=Math.ceil(W0/S);if(k<=0)return;const c=cinBuf(W,H);
if(!CUT.hit||k===1){c.globalAlpha=k;R(c,0,0,W,H,'#040308')}
// eyelids: two curved edges in steps, soft towards the middle
else{if(CUT.t<.09){c.globalAlpha=.7;R(c,0,0,W,H,'#ffffff')}c.globalAlpha=.55*k;R(c,0,0,W,H,'#040308');
for(const[off,a]of[[16,.3],[8,.5],[0,1]]){c.globalAlpha=a;for(let x=0;x<W;x+=4){const v=(x+2)/W*2-1,h=Math.round(k*108+(v*v*34+off)*Math.min(1,k*3));R(c,x,0,4,h,'#040308');R(c,x,H-h,4,h,'#040308')}}}
cinPut(W*S,H0)}
//@ shad 1az80to
const shad=(x,y,w)=>{g.globalAlpha=.34;R(g,x-w,y-1,w*2,2,'#000');R(g,x-w+2,y-2,w*2-4,4,'#000');g.globalAlpha=1};
//@ KD 16l65to
const KD={crate:[7,'k','#565f96'],barrels:[6,'k','#3f4680'],cart:[6,'k','#4a5088'],stall:[6,'w','#4a5088'],crates2:[7,'k','#5c659c'],sandbag:[6,'k','#6a73a8'],kiosk:[6,'w','#4d7d73'],column:[6,'k','#6a6f92'],boiler:[6,'w','#8a5cff'],pipes:[6,'k','#6a6c92'],bench:[5,'w','#434980'],planter:[6,'k','#3a7466'],mailbox:[5,'w','#7be8f8'],trunks:[6,'k','#3a4070'],barricade:[4,'k','#2a93ac'],hay:[7,'k','#68dff4'],coalcart:[6,'k','#30313f'],booth:[6,'w','#54408a'],gears:[4,'w','#5a55a8'],fountain:[6,'w','#7d82aa'],automaton:[6,'w','#7c80a6'],can:[4,'k','#4c5488']},KRND={barrels:[[0,13],[13,13]],column:[[0,14]],fountain:[[0,22]]};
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
//@ AMBF 1gj1qn8
let AMBF='',AMBFK='';
//@ lerp1 16zsvxu
const lerp1=(a,b,k)=>a+(b-a)*k;
//@ bsR lvoh58
const bsR=(n,i,k)=>(hsh(n*7+k*131,i*13+k,901)>>>3)%10007/10007;
//@ bsX 1gs5cl6
function bsX(n,i,p,VW){const W=Math.max(1500,VW+360),u=(n*.618034+i*.381966+bsR(n,i,1)*.17)%1;return((u*W-camX*p)%W+W)%W-180}
//@ bsEv 1m5keqd
function bsEv(i,T0,skip,f){const P=T0*(.8+.37*((i*.618034)%1)),v=t/P+i*.4142,n0=Math.floor(v);for(const n of [n0-1,n0]){const age=(v-n)*P-bsR(n,i,2)*P*.7;if(age>=0&&age<P&&bsR(n,i,3)>=skip)f(n,age)}}
//@ bsBoom 1oav5ue
function bsBoom(x,y,a,s,n,i,far=0){if(a<0||a>4.2)return;x=Math.round(x+a*3);y=Math.round(y-a*2);if(a<.1){disc(g,x,y,Math.round(s*1.1),'#ffb060');disc(g,x,y,Math.round(s*.7),'#fff0c8');if(s>6){R(g,x-s*2,y,s*4,1,'#ffd9a0');R(g,x,y-s*1.6|0,1,s*3.2|0,'#ffd9a0')}return}
const k=Math.min(1,.55+a*.8),A=Math.min(1,(4.2-a)/3)*(far?.6:.85),hot=a<.45;g.globalAlpha=A;for(let j=0;j<5;j++){const q=j*1.257+bsR(n,i,20)*6,d=s*k*.75*(j?1:0),r=s*k*(.5+.4*bsR(n,i,21+j));disc(g,Math.round(x+Math.cos(q)*d),Math.round(y+Math.sin(q)*d*.8),Math.round(r),far?'#2c2438':'#17131f');disc(g,Math.round(x+Math.cos(q)*d-r*.25),Math.round(y+Math.sin(q)*d*.8-r*.3),Math.round(r*.6),hot?(a<.24?'#ff9a50':'#8a4a3c'):far?'#40344e':'#332a40')}
if(s>7&&a<1.6)for(let j=0;j<6;j++){const q=bsR(n,i,30+j)*6.28,v=s*(1.5+bsR(n,i,40+j)*2.5);R(g,Math.round(x+Math.cos(q)*v*a),Math.round(y+Math.sin(q)*v*a+a*a*16),a<.6?2:1,1,a<.8?'#ffb060':'#5a3a40')}g.globalAlpha=1}
//@ bsGlow 1ykoogz
function bsGlow(x,y,r,a,col){const q=r<34?26:r<56?44:72;g.globalAlpha=Math.min(1,a);g.drawImage(opK('gl'+q+col,()=>{const c=mkCv(q*2,q*2),k=c.getContext('2d');for(let y1=0;y1<q*2;y1++)for(let x1=0;x1<q*2;x1++){const v=Math.pow(Math.max(0,1-Math.hypot(x1-q,(y1-q)*1.3)/q),1.6)*9+OPB[(x1&3)+(y1&3)*4]/16;if(v>=1){k.globalAlpha=Math.min(.8,Math.floor(v)*.1);R(k,x1,y1,1,1,col)}}return c}),Math.round(x)-q,Math.round(y)-q);g.globalAlpha=1}
//@ BSF a5a5uf
const BSF=[];
//@ bsFlash j0j20r
function bsFlash(x,y,s=1,col='#ff9a60'){BSF.push({x,y,s,col,t});if(BSF.length>8)BSF.shift()}
//@ bsLit 1acu8cu
function bsLit(VW){for(const f of BSF){const a=t-f.t;if(a<0||a>.9)continue;const x=f.x-camX;if(x<-80||x>VW+80)continue;bsGlow(x,f.y-camY,40*f.s,(a<.08?1:a<.14?.5:.85*(1-(a-.14)/.76)),f.col)}}
//@ bsTrace 1x4ajas
function bsTrace(x,y,n,i,a,s,pt){const N=6+Math.floor(bsR(n,i,5)*16),gap=.05+bsR(n,i,6)*.09,a0=-Math.PI*(.14+.72*bsR(n,i,7)),sw=(bsR(n,i,8)-.5)*.8,v=(210+bsR(n,i,9)*170)*s,life=.8+bsR(n,i,10)*.8,C=pt?['#d9c4ff','#9a62ff']:['#ffd9a0','#ff9a50'];for(let j=0;j<N;j++){const b=a-j*gap-(j>N/2?bsR(n,i,11)*.5:0);if(b<0||b>life)continue;const q=a0+sw*j/N,vx=Math.cos(q)*v,vy=Math.sin(q)*v+b*34,X=x+vx*b,Y=y+Math.sin(q)*v*b+17*b*b,h=Math.hypot(vx,vy),l=(3+5*s)*(b<life*.7?1:.5);if(Y>y+8)continue;opLine(g,X,Y,X-vx/h*l,Y-vy/h*l,C[(j+n)&1]);if(b<.05){disc(g,Math.round(x),Math.round(y),Math.round(2+s*2),'#fff0c8')}}}
//@ bsPlane 175mpl2
function bsPlane(x,y,dx,dy,s,col,lit){const h=Math.hypot(dx,dy)||1,u=dx/h,v=dy/h;opLine(g,x-u*4*s,y-v*4*s,x+u*4*s,y+v*4*s,col);opLine(g,x-u*s-v*2*s,y-v*s+Math.abs(u)*2*s,x+u*s,y+v*s,col);opLine(g,x-u*4*s,y-v*4*s,x-u*5*s+v*u*s,y-v*5*s-Math.abs(u)*2*s,col);if(lit)R(g,Math.round(x-u*5*s),Math.round(y-v*5*s),1,1,lit)}
//@ bsFight v59q7d
function bsFight(n,i,a,P,VW,p,s,y0){const X=bsX(n,i,p,VW),k=bsR(n,i,4)<.5?-1:1,sp=(26+bsR(n,i,5)*30)*s,A1=20+bsR(n,i,6)*46,w1=.5+bsR(n,i,7)*.8,A2=14+bsR(n,i,8)*34,w2=.7+bsR(n,i,9)*.9,f=bsR(n,i,10)*6,Y=y0+bsR(n,i,11)*90,at=b=>[X+k*(b*sp-P*sp*.5)+Math.sin(b*w1+f)*A1*s,Y+Math.sin(b*w2+f*2)*A2*s-camY],hit=n%3===0?P*.5:1e9,col=s>.8?'#1d1730':'#3a2c48';
const one=(b,c,l)=>{const [x,y]=at(b),[x2,y2]=at(b+.05);bsPlane(x,y,x2-x,y2-y,s,c,l)};
if(a<hit)one(a,s>.8?'#5a3430':'#54384a','#ffb060');else{const b=a-hit,[hx,hy]=at(hit),x=hx+k*b*sp*.9,y=hy+b*b*26*s;for(let j=1;j<16;j++){const c=b-j*.11;if(c<0)break;g.globalAlpha=.62*(1-j/16);disc(g,Math.round(hx+k*c*sp*.9),Math.round(hy+c*c*26*s-j*.8),Math.round((1.5+j*.32)*s),j<3?'#ff9a50':'#241c2e')}g.globalAlpha=1;if(y+camY<300)bsPlane(x,y,k,b*.9,s,'#2a1c28','#ffd9a0');bsBoom(hx,hy,b,5*s+2,n,i,s<.8)}
const c=a-.55;if(c>0){one(c,col,'#9a62ff');if(a<hit)for(let j=0;j<4;j++){const fire=(c*1.3+bsR(n,i,12))%1.7;if(fire>.7)break;const u=(c*5+j*.25)%1,[x,y]=at(c),[x2,y2]=at(a+.08),h=Math.hypot(x2-x,y2-y)||1,d=(6+u*46)*s;opLine(g,x+(x2-x)/h*d,y+(y2-y)/h*d,x+(x2-x)/h*(d+4*s),y+(y2-y)/h*(d+4*s),'#d9c4ff')}}}
//@ bsShip avj5j1
function bsShip(l,f){return opK('sh'+l,()=>{const s=l/160,c=mkCv(l,Math.round(46*s)),k=c.getContext('2d'),E=EMP,P=(p,a,b,h)=>opPoly(k,p.map(([x,y])=>[x*s,y*s]),a,b,h);P([[4,16],[30,20],[48,25],[30,29],[4,35]],E.b,E.a);P([[2,24],[48,24],[48,26],[2,27]],E.d,E.b);P([[28,20],[52,16],[118,16],[142,20],[157,25],[142,29],[112,33],[50,33],[30,29]],E.e,E.a,E.g);P([[50,11],[64,7],[98,7],[124,11],[120,16],[50,16]],E.f,E.c,E.h);P([[52,33],[104,33],[98,37],[62,37]],E.c,E.a);P([[55,37],[98,37],[103,40],[97,42],[60,42]],E.d,E.a);R(k,75*s|0,2*s|0,1,Math.ceil(5*s),E.g);P([[43,31],[52,31],[55,33],[52,35],[43,35]],E.d,E.b);P([[103,31],[112,31],[115,33],[112,35],[103,35]],E.d,E.b);
for(let x=54;x<118;x+=Math.max(2.4,2/s))if(hsh(x*9|0,l,902)%4)R(k,x*s|0,13*s|0,Math.max(1,s|0),1,hsh(x|0,3,903)%3?E.p2:E.p3);for(let x=62;x<96;x+=Math.max(3,2/s))R(k,x*s|0,35*s|0,Math.max(1,s|0),1,E.p2);opLine(k,48*s,17*s,138*s,20*s,E.p1);k.globalCompositeOperation='source-atop';k.globalAlpha=f;R(k,0,0,c.width,c.height,'#6a3c5a');k.globalAlpha=1;return c})}
//@ bsFleet 1r64kcr
function bsFleet(VW){for(const [i,l,f,p,y,v,burn] of [[0,92,.62,.03,148,-1.6,0],[1,64,.7,.025,176,1.1,0],[2,168,.45,.06,52,2.3,0],[3,120,.55,.045,158,-.8,1],[4,56,.74,.02,96,-.9,0],[5,76,.66,.03,-20,1.7,0]]){const im=bsShip(l,f),W=Math.max(1700,VW+500),x=Math.round(((i*.618034*W+260+v*t-camX*p)%W+W)%W-240),Y=Math.round(y+Math.sin(t*.21+i*2)*2-camY);if(x>VW||x<-l)continue;const s=l/160,dir=v>0?1:-1;
if(burn)for(let j=0;j<22;j++){const u=(j+t*1.6%1)/22;g.globalAlpha=.5*(1-u);disc(g,Math.round(x+l*.45-dir*u*70+Math.sin(j*1.7+Math.floor(t*1.6))*2),Math.round(Y+13*s-u*74),Math.round(2+u*11),u<.08?'#ff8a40':u<.16?'#7a3a3c':'#241c2e')}g.globalAlpha=1;
g.save();g.translate(x+(dir<0?l:0),Y);g.scale(dir,1);if(burn)g.rotate(.09);g.drawImage(im,0,0);g.restore();if(burn&&hsh(t*9|0,1,904)%3)disc(g,Math.round(x+l*.46),Math.round(Y+15*s),2,'#ffd9a0');
// guns along the side, one after the other, each ship in its own time
bsEv(60+i,5.5,.25,(n,a)=>{const k=bsR(n,60+i,4)<.5?-1:1,N=3+n%5,up=bsR(n,60+i,5)*.9-.35;for(let j=0;j<N;j++){const b=a-j*.13-(j>2?.3:0);if(b<0||b>1.3)continue;const gx=x+l*(.3+.45*j/N),gy=Y+31*s,q=b*190;if(b<.07)disc(g,Math.round(gx),Math.round(gy),Math.max(1,Math.round(3*s)),'#f0e6ff');const X=gx+k*q,Z=gy-up*q*.6+b*b*20;opLine(g,X,Z,X-k*5,Z+up*3,'#b48cff')}})}}
//@ bsFar pk2d7z
function bsFar(VW,VH){for(let i=0;i<4;i++)bsEv(i,9,.1,(n,a)=>bsFight(n,i,a,9*(.8+.37*((i*.618034)%1)),VW,.08,.55,i%2?120:30));
for(let i=10;i<19;i++)bsEv(i,5.6,.15,(n,a)=>{const x=bsX(n,i,.1,VW),y=(i%3?120+bsR(n,i,4)*110:-30+bsR(n,i,4)*160)-camY,N=1+Math.floor(bsR(n,i,5)*6),dx=(bsR(n,i,6)-.5)*34,dy=(bsR(n,i,7)-.5)*16;for(let j=0;j<N;j++)bsBoom(x+dx*j+(bsR(n,i,50+j)-.5)*14,y+dy*j+(bsR(n,i,60+j)-.5)*14,a-j*(.12+bsR(n,i,8)*.3),2+bsR(n,i,70+j)*3.4,n+j,i,1)});
for(let i=20;i<27;i++)bsEv(i,3.8,.2,(n,a)=>bsTrace(bsX(n,i,.1,VW),226-camY,n,i,a,.6,bsR(n,i,12)<.35))}
//@ bsNear 9tzuu9
function bsNear(VW,VH){
// light deep in the clouds, from fights nobody sees
for(let i=30;i<36;i++)bsEv(i,3.4,.15,(n,a)=>{const u=a<.08?1:a<.16?.35:a<.24?.8:Math.max(0,1-(a-.24)*1.7);if(u>0)bsGlow(bsX(n,i,.13,VW),205+bsR(n,i,4)*80-camY,22+bsR(n,i,5)*46,u*.7,bsR(n,i,6)<.3?'#a070ff':'#ff9a60')});
for(let i=40;i<43;i++)bsEv(i,11,.15,(n,a)=>bsFight(n,i,a,11*(.8+.37*((i*.618034)%1)),VW,.2,1.15,i%2?130:50));
for(let i=44;i<50;i++)bsEv(i,6.4,.25,(n,a)=>{const x=bsX(n,i,.2,VW),y=(i%3?130+bsR(n,i,4)*120:-10+bsR(n,i,4)*150)-camY;if(bsR(n,i,5)<.45)bsBoom(x,y,a,8+bsR(n,i,6)*7,n,i);else{const N=2+Math.floor(bsR(n,i,7)*4);for(let j=0;j<N;j++)bsBoom(x+(bsR(n,i,50+j)-.5)*110,y+(bsR(n,i,60+j)-.5)*60,a-j*(.18+bsR(n,i,70+j)*.4),4+bsR(n,i,80+j)*4,n+j,i)}});
for(let i=50;i<55;i++)bsEv(i,4.6,.25,(n,a)=>bsTrace(bsX(n,i,.2,VW),285-camY,n,i,a,1.15,bsR(n,i,12)<.4));
// a rocket with a tail of smoke that bends on its way
for(let i=55;i<57;i++)bsEv(i,10,.3,(n,a)=>{const x=bsX(n,i,.2,VW),k=bsR(n,i,4)<.5?-1:1,L=2.6,c=bsR(n,i,5)*60-20,at=b=>[x+k*(b*b*34+b*20),270-b*74+Math.sin(b*2.4)*c*.4-camY];for(let j=0;j<26;j++){const b=j*.1;if(b>Math.min(a,L))break;const z=a-b;if(z>2.6)continue;const [X,Y]=at(b);g.globalAlpha=.5*(1-z/2.6);disc(g,Math.round(X+z*2),Math.round(Y),Math.round(1+z*1.7),z<.15?'#ffd9a0':'#4a3c54')}g.globalAlpha=1;if(a<L){const [X,Y]=at(a);R(g,Math.round(X)-1,Math.round(Y)-1,3,2,'#fff0c8')}else bsBoom(...at(L),a-L,9,n,i)})}
//@ bsSky 192kotu
function bsSky(VW,VH){const X=Math.round(VW*.3+90-camX*.02),Y=Math.round(196-camY);g.drawImage(opK('sun',()=>{const c=mkCv(480,480),k=c.getContext('2d');for(let y=0;y<480;y+=2)for(let x=0;x<480;x+=2){const d=Math.hypot(x-240,(y-240)*1.25)/240,v=Math.pow(Math.max(0,1-d),2.2)*13+OPB[(x>>1&3)+(y>>1&3)*4]/16;if(v>=1){k.globalAlpha=Math.min(.62,Math.floor(v)*.055);R(k,x,y,2,2,'#ff9a5a')}}return c}),X-240,Y-240);g.globalAlpha=.85;disc(g,X,Y,21,'#ffb070');g.globalAlpha=1;disc(g,X,Y,18,'#ffd09a');for(let i=0;i<5;i++)R(g,X-24,Y-10+i*7,48,1+i%3,'#b0604e');
for(let i=0;i<46;i++){const x=((hsh(i,5,905)%1600-camX*.01)%1600+1600)%1600,y=-260+hsh(i,6,905)%250-camY;if(x<VW&&y>0&&y<VH){g.globalAlpha=.25+.3*(hsh(i,(t*2|0)+i,906)%3)/2;R(g,x|0,y,1,1,'#cbb8e8')}}g.globalAlpha=1;
// columns of smoke from below, bent by the wind
for(let i=0;i<4;i++){const x0=((i*.618034*1500+120-camX*.04)%1500+1500)%1500-120;if(x0>VW+120)continue;for(let j=0;j<20;j++){const u=(j+(t*.35+i*.3)%1)/20;g.globalAlpha=.34*(1-u);const h=hsh(j-Math.floor(t*.35+i*.3),i,908);disc(g,Math.round(x0+u*u*(60+i*24)+Math.sin(u*7+i)*6+(h%11-5)*(.5+u)),Math.round(230-u*(150+i*22)-camY),Math.round(4+u*(15+i*3)+(h>>4)%5),(h>>7)%3?'#241a30':'#33233e')}}g.globalAlpha=1}
//@ bsRoof 1x7718h
function bsRoof(VW,VH){const im=opK('w8',()=>{const w=x=>50+22*Math.sin(x/1024*Math.PI*4+1)+15*Math.sin(x/1024*Math.PI*10),s=opBank(1024,170,47,['#584a6c','#3f3558','#2d2648','#201b38','#17142a'],w,17),c=mkCv(1024,170),k=c.getContext('2d');k.translate(0,170);k.scale(1,-1);k.drawImage(s,0,0);return c}),y=-128-camY;if(y+170<0)return;opTile(im,camX*.16+t*5,y,VW);if(y>0)R(g,0,0,VW,Math.round(y),'#17142a');
for(let i=70;i<73;i++)bsEv(i,6,.3,(n,a)=>{const u=a<.07?1:a<.14?.2:Math.max(0,.8-(a-.14)*2);if(u>0)bsGlow(bsX(n,i,.16,VW),y+60+bsR(n,i,4)*50,24+bsR(n,i,5)*40,u*.55,bsR(n,i,6)<.5?'#c8a8ff':'#ffa070')})}
//@ bsAsh eoqdk8
function bsAsh(VW,VH){for(let i=0;i<Math.round(VW/22);i++){const v=60+hsh(i,1,907)%120,W=VW+60,x=((hsh(i,2,907)%W-t*v-camX*1.1)%W+W)%W-30,y=((hsh(i,3,907)%(VH+40)+t*(6+v*.1)+Math.sin(t*1.3+i)*9-camY)%(VH+40)+VH+40)%(VH+40)-20,q=hsh(i,4,907)%5;g.globalAlpha=q?.4:.9;R(g,x|0,y|0,q>2?2:1,1,q?'#8a7a94':'#ffb060')}g.globalAlpha=1}
//@ GAME t2q72l
const GAME=[],BAGG=[],GMK={hare:{hp:18,v:18,n:'HARE',run:235,hw:6,h:8,hx:5,hy:7,hr:3},fox:{hp:45,v:70,n:'FOX',run:205,hw:10,h:11,hx:11,hy:10,hr:4},deer:{hp:90,v:55,n:'DEER',run:190,hw:12,h:21,hx:14,hy:26,hr:6},stag:{hp:150,v:110,n:'STAG',run:180,hw:14,h:25,hx:16,hy:32,hr:7},
boar:{hp:210,v:80,n:'BOAR',run:235,hw:13,h:16,hx:13,hy:9,hr:6,dmg:46,pass:1,eye:'#ff4030'},wolf:{hp:180,v:160,n:'WOLF',run:265,hw:15,h:18,hx:17,hy:18,hr:6,dmg:52,pass:1,eye:'#ffc040'},bear:{hp:420,v:320,n:'BEAR',run:220,hw:22,h:27,hx:22,hy:19,hr:8,dmg:88,pass:2,eye:'#ff9a30'},hollow:{hp:780,v:900,n:'THE HOLLOW',run:230,hw:11,h:52,hx:9,hy:53,hr:8,dmg:105,pass:2,eye:'#58f0ff'}};
//@ xHead 1yhh3rv
function xHead(x,y,l,sm){const w=sm?5:9,h=sm?4:7,o=['r','y','g'];R(g,x-1,y-1,w+2,h*3+3,'#07070f');R(g,x,y,w,h*3+1,'#1c2036');o.forEach((k,i)=>{const on=k===l,yy=y+1+i*h;R(g,x+1,yy,w-2,h-1,on?XCOL[k]:XDIM[k]);if(on)R(g,x+2,yy+1,w-4,h-3,'#ffffff')})}
//@ drawSignals 1o6sskt
function drawSignals(){const q=xHere();if(!q||inside||q.cx<camX-120||q.cx>camX+VWz+120)return;const X=Math.round(q.cx-camX),Y=GY*T-camY,l=xMain(q),b=xSide(q);for(const s of [-1,1]){const x=X+s*50;R(g,x-1,Y-74,3,75,'#0a0b14');R(g,x,Y-73,1,74,'#5a6690');R(g,x-3,Y-3,7,4,'#1c2036');R(g,x-2,Y-26,5,7,'#ffcc30');R(g,x-1,Y-24,3,3,'#1c2036');const ax=s<0?x-15:x+1;R(g,ax,Y-74,15,2,'#2a3048');xHead(s<0?x-18:x+10,Y-73,l);xHead(s<0?x+3:x-7,Y-50,b,1)}}
//@ HGR 1bxjkwu
const HGR={cross:['...###...','...###...','...###...','#########','#########','#########','...###...','...###...','...###...'],swiss:['###########','####...####','####...####','#.........#','#.........#','#.........#','####...####','####...####','###########'],
cup:['.#..#..#..','..#..#..#.','..........','########..','#......###','#......#.#','#......###','#......#..','.######...'],choc:['##########','#..#..#..#','#..#..#..#','##########','#..#..#..#','#..#..#..#','##########'],aim:['....#....','..#####..','.#..#..#.','.#.....#.','###.#.###','.#.....#.','.#..#..#.','..#####..','....#....'],
cog:['...##...','.#.##.#.','..####..','###..###','###..###','..####..','.#.##.#.','...##...'],fish:['.....###....','...#######.#','..##.######.','.##########.','..#########.','...#######.#','.....###....'],pear:['.....#...','....#.##.','...###...','..#####..','..#####..','.#######.','.#######.','.#######.','..#####..']};
//@ OBL lnd91j
const OBL={kiosk:[12,-19,22,'#38e8ff'],column:[7,-22,22,'#ff3fb4'],boiler:[14,-15,18,'#2affc0'],mailbox:[6,-14,15,'#ff3fb4'],booth:[8,-22,22,'#8f5cff'],coalcart:[18,-10,14,'#ffa83a'],cart:[20,-20,20,'#ffa83a'],barrels:[13,-9,13,'#2affc0'],fountain:[11,-18,18,'#38e8ff'],gears:[15,-15,16,'#8f5cff'],planter:[13,-13,13,'#ff3fb4'],hay:[14,-9,12,'#38e8ff'],automaton:[11,-20,9,'#ff3f5a'],barricade:[16,-11,14,'#ffa83a']};
