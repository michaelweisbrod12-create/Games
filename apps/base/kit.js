// Copies of small drawing and maths helpers of the game. Do not edit: `node apps/sync.mjs pull` renews them. What they do is in GUIDE.md.
//@ hsh 14vzugp
function hsh(x,y,i=0){let h=(Math.imul(x|0,374761393)+Math.imul(y|0,668265263)+Math.imul(i+1,1442695041))>>>0;h=Math.imul(h^(h>>>13),1274126177);return (h^(h>>>16))>>>0}
//@ R 1ql21ib
const R=(c,x,y,w,h,col)=>{c.fillStyle=col;c.fillRect(x,y,w,h)};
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
//@ rgbS 11p0vwb
const rgbS=(r,g2,b)=>'#'+((1<<24)|(clamp(r|0,0,255)<<16)|(clamp(g2|0,0,255)<<8)|clamp(b|0,0,255)).toString(16).slice(1),hexA=h=>{const n=parseInt(h.slice(1),16);return[n>>16,(n>>8)&255,n&255]};
//@ spark otwovv
function spark(x,y,vx,vy,l){P.push({x,y,vx,vy,g:560,l,m:l,s0:1,s1:1,c:'#ff8a30',a:1,add:1,sk:1})}
//@ sparks v15fvr
function sparks(x,y,b){const sp=b?Math.hypot(b.vx,b.vy)||1:1,a0=b?Math.atan2(-b.vy/sp-.25,-b.vx/sp):-Math.PI/2;for(let i=0;i<11;i++){const a=a0+(Math.random()+Math.random()-1)*(b?1.15:1.9),v=70+Math.random()*Math.random()*330;spark(x,y,Math.cos(a)*v,Math.sin(a)*v,.12+Math.random()*Math.random()*.5)}puff(x,y,2,'#8f8a98',22);FL.push({x,y,a:0,l:.05,hit:1})}
//@ puff 1lgx0rq
function puff(x,y,n,col,sp){for(let i=0;i<n;i++)P.push({x,y,vx:(Math.random()-.5)*sp,vy:(Math.random()-.5)*sp-8,g:0,l:.5+Math.random()*.4,m:.9,s0:2,s1:4,c:col,a:.8})}
//@ GC iom9dw
const GC={};
//@ gspr 1idjy8x
function gspr(col){if(GC[col])return GC[col];const c=document.createElement('canvas');c.width=c.height=64;const x=c.getContext('2d'),gr=x.createRadialGradient(32,32,0,32,32,32);gr.addColorStop(0,col);gr.addColorStop(.3,col+'99');gr.addColorStop(.65,col+'2a');gr.addColorStop(1,col+'00');x.fillStyle=gr;x.fillRect(0,0,64,64);return GC[col]=c}
//@ glow 1pluhan
function glow(x,y,r,col,a){if(a<=0)return;g.globalAlpha=Math.min(1,a);g.drawImage(gspr(col),x-r,y-r,r*2,r*2);g.globalAlpha=1}
//@ glowE 2r9nqy
function glowE(x,y,rx,ry,col,a){g.globalAlpha=Math.min(1,a);g.drawImage(gspr(col),x-rx,y-ry,rx*2,ry*2);g.globalAlpha=1}
//@ txt npfkkw
function txt(s,x,y,col='#e6ecff',al='left'){g.font='8px "Press Start 2P", monospace';g.textAlign=al;g.textBaseline='top';g.fillStyle='#000';g.fillText(s,x+1,y+1);g.fillStyle=col;g.fillText(s,x,y)}
//@ panel ncrws3
function panel(x,y,w,h){g.globalAlpha*=.92;R(g,x,y,w,h,'#0c0c1c');g.globalAlpha/=.92;if(h>40)for(let yy=y+2;yy<y+h;yy+=3)R(g,x+1,yy,w-2,1,'#101026');R(g,x-1,y-1,4,1,'#38e8ff');R(g,x-1,y-1,1,4,'#38e8ff');R(g,x+w-3,y+h,4,1,'#ff3fb4');R(g,x+w,y+h-3,1,4,'#ff3fb4');R(g,x,y,w,1,'#8045ff');R(g,x,y+h-1,w,1,'#8045ff');R(g,x,y,1,h,'#8045ff');R(g,x+w-1,y,1,h,'#8045ff')}
//@ SBH 1k1w374
let SBH=7;
//@ statBar 1db6mmc
function statBar(x,y,n,a,b,fr,f,good){const X=x+51,w=42,ua=clamp(fr(a),.02,1),ub=b==null?ua:clamp(fr(b),.02,1),d=b==null?0:b-a,up=d*good>0,ch=Math.abs(d)>1e-6&&f(a)!==f(b);ptxt(g,n,x,y,'#c8d0f8');R(g,X,y-1+(SBH<7),w,SBH,'#1c1d38');R(g,X,y-1+(SBH<7),Math.round(w*Math.min(ua,ub)),SBH,'#38e8ff');
if(ch){const p0=Math.round(w*Math.min(ua,ub)),p1=Math.max(p0+1,Math.round(w*Math.max(ua,ub)));R(g,X+p0,y-1+(SBH<7),p1-p0,SBH,up?'#2ae08a':'#ff4a4a')}const s=f(ch?b:a);ptxt(g,s,X+w+4,y,'#ffffff');if(ch){const q=(d>0?'+':'-')+f.d(Math.abs(d));ptxt(g,q,x+170-pfw(q),y,up?'#2ae08a':'#ff6a5a')}}
//@ sf lr1p42
const sf=(u,k=0)=>{const f=v=>(k?v.toFixed(k):num(Math.round(v)))+u;f.d=v=>k?v.toFixed(k):num(Math.max(1,Math.round(v)));return f};
//@ F_KM vr1hww
const F_KM=sf(' KM'),F_S=sf(' S',1),F_KMH=sf(' KM/H'),F_M=sf(' M'),F_KG=sf(' KG'),F_L=sf(' L'),F_P=sf('%'),F_HP=sf(' HP');
