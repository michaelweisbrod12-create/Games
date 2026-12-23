// Letters, panels and bars that every menu is built from. Keep the "//@" lines as they are.
//@ PF jy1ys7
const PF={'%':'101001010100101',A:'010101111101101',B:'110101110101110',C:'011100100100011',D:'110101101101110',E:'111100110100111',F:'111100110100100',G:'011100101101011',H:'101101111101101',I:'111010010010111',J:'001001001101010',K:'101101110101101',L:'100100100100111',O:'010101101101010',P:'110101110100100',Q:'010101101110011',R:'110101110101101',S:'011100010001110',T:'111010010010010',U:'101101101101111',V:'101101101101010',X:'101101010101101',Y:'101101010010010',Z:'111001010100111',
0:'111101101101111',1:'010110010010111',2:'111001111100111',3:'111001011001111',4:'101101111001001',5:'111100111001111',6:'111100111101111',7:'111001010010010',8:'111101111101111',9:'111101111001111',
'&':'010101010101011',"'":'010010000000000','-':'000000111000000','.':'000000000000010',',':'000000000010100','+':'000010111010000','/':'001001010100100',':':'000010000010000','·':'000000010000000','!':'010010010000010'};
//@ pfw 1jzyacm
function pfw(s,sc=1){let w=0;for(const c0 of s.toUpperCase()){const ch=PACC[c0]?PACC[c0][0]:c0;w+=ch===' '?3:PFW[ch]?PFW[ch][0].length+1:4}return Math.max(0,w-1)*sc}
//@ ptxt 1s55yxl
function ptxt(c,s,x,y,col,sc=1){x=Math.round(x);y=Math.round(y);for(const c0 of s.toUpperCase()){const a=PACC[c0],ch=a?a[0]:c0;if(ch===' '){x+=3*sc;continue}const wd=PFW[ch];
if(wd){for(let r=0;r<5;r++)for(let i=0;i<wd[r].length;i++)if(wd[r][i]==='1')R(c,x+i*sc,y+r*sc,sc,sc,col);x+=(wd[0].length+1)*sc;continue}
const gl=PF[ch];if(gl)for(let r=0;r<5;r++)for(let i=0;i<3;i++)if(gl[r*3+i]==='1')R(c,x+i*sc,y+r*sc,sc,sc,col);if(a){if(a[1]<0)R(c,x+sc,y+5*sc,sc,sc,col);else R(c,x+a[1]*sc,y-2*sc,sc,sc,col)}x+=4*sc}}
//@ txt npfkkw
function txt(s,x,y,col='#e6ecff',al='left'){g.font='8px "Press Start 2P", monospace';g.textAlign=al;g.textBaseline='top';g.fillStyle='#000';g.fillText(s,x+1,y+1);g.fillStyle=col;g.fillText(s,x,y)}
//@ panel ncrws3
function panel(x,y,w,h){g.globalAlpha*=.92;R(g,x,y,w,h,'#0c0c1c');g.globalAlpha/=.92;if(h>40)for(let yy=y+2;yy<y+h;yy+=3)R(g,x+1,yy,w-2,1,'#101026');R(g,x-1,y-1,4,1,'#38e8ff');R(g,x-1,y-1,1,4,'#38e8ff');R(g,x+w-3,y+h,4,1,'#ff3fb4');R(g,x+w,y+h-3,1,4,'#ff3fb4');R(g,x,y,w,1,'#8045ff');R(g,x,y+h-1,w,1,'#8045ff');R(g,x,y,1,h,'#8045ff');R(g,x+w-1,y,1,h,'#8045ff')}
//@ heart gr6m3g
function heart(x,y,full){const c=full?'#e02030':'#3a2420';R(g,x+1,y,2,1,c);R(g,x+4,y,2,1,c);R(g,x,y+1,7,2,c);R(g,x+1,y+3,5,1,c);R(g,x+2,y+4,3,1,c);R(g,x+3,y+5,1,1,c);if(full)R(g,x+1,y+1,1,1,'#ff9aa0')}
//@ SBH 1k1w374
let SBH=7;
//@ statBar 1db6mmc
function statBar(x,y,n,a,b,fr,f,good){const X=x+51,w=42,ua=clamp(fr(a),.02,1),ub=b==null?ua:clamp(fr(b),.02,1),d=b==null?0:b-a,up=d*good>0,ch=Math.abs(d)>1e-6&&f(a)!==f(b);ptxt(g,n,x,y,'#c8d0f8');R(g,X,y-1+(SBH<7),w,SBH,'#1c1d38');R(g,X,y-1+(SBH<7),Math.round(w*Math.min(ua,ub)),SBH,'#38e8ff');
if(ch){const p0=Math.round(w*Math.min(ua,ub)),p1=Math.max(p0+1,Math.round(w*Math.max(ua,ub)));R(g,X+p0,y-1+(SBH<7),p1-p0,SBH,up?'#2ae08a':'#ff4a4a')}const s=f(ch?b:a);ptxt(g,s,X+w+4,y,'#ffffff');if(ch){const q=(d>0?'+':'-')+f.d(Math.abs(d));ptxt(g,q,x+170-pfw(q),y,up?'#2ae08a':'#ff6a5a')}}
