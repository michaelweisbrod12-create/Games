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
//@ BUFS ibzlg6
const BUFS=[448,640,900,1732],bufCv=(L,w,h)=>{let i=0;while(i<3&&BUFS[i]<w)i++;let c=L[i];if(!c){c=L[i]=document.createElement('canvas');c.width=BUFS[i];c.height=Math.ceil(BUFS[i]*.5626)+4;c.k=c.getContext('2d')}return c};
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
