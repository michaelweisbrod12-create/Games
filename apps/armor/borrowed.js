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
//@ ptxt 1s55yxl
function ptxt(c,s,x,y,col,sc=1){x=Math.round(x);y=Math.round(y);for(const c0 of s.toUpperCase()){const a=PACC[c0],ch=a?a[0]:c0;if(ch===' '){x+=3*sc;continue}const wd=PFW[ch];
if(wd){for(let r=0;r<5;r++)for(let i=0;i<wd[r].length;i++)if(wd[r][i]==='1')R(c,x+i*sc,y+r*sc,sc,sc,col);x+=(wd[0].length+1)*sc;continue}
const gl=PF[ch];if(gl)for(let r=0;r<5;r++)for(let i=0;i<3;i++)if(gl[r*3+i]==='1')R(c,x+i*sc,y+r*sc,sc,sc,col);if(a){if(a[1]<0)R(c,x+sc,y+5*sc,sc,sc,col);else R(c,x+a[1]*sc,y-2*sc,sc,sc,col)}x+=4*sc}}
//@ spark otwovv
function spark(x,y,vx,vy,l){P.push({x,y,vx,vy,g:560,l,m:l,s0:1,s1:1,c:'#ff8a30',a:1,add:1,sk:1})}
//@ puff 1lgx0rq
function puff(x,y,n,col,sp){for(let i=0;i<n;i++)P.push({x,y,vx:(Math.random()-.5)*sp,vy:(Math.random()-.5)*sp-8,g:0,l:.5+Math.random()*.4,m:.9,s0:2,s1:4,c:col,a:.8})}
//@ GC iom9dw
const GC={};
//@ gspr 1idjy8x
function gspr(col){if(GC[col])return GC[col];const c=document.createElement('canvas');c.width=c.height=64;const x=c.getContext('2d'),gr=x.createRadialGradient(32,32,0,32,32,32);gr.addColorStop(0,col);gr.addColorStop(.3,col+'99');gr.addColorStop(.65,col+'2a');gr.addColorStop(1,col+'00');x.fillStyle=gr;x.fillRect(0,0,64,64);return GC[col]=c}
//@ glow 1pluhan
function glow(x,y,r,col,a){if(a<=0)return;g.globalAlpha=Math.min(1,a);g.drawImage(gspr(col),x-r,y-r,r*2,r*2);g.globalAlpha=1}
//@ txt npfkkw
function txt(s,x,y,col='#e6ecff',al='left'){g.font='8px "Press Start 2P", monospace';g.textAlign=al;g.textBaseline='top';g.fillStyle='#000';g.fillText(s,x+1,y+1);g.fillStyle=col;g.fillText(s,x,y)}
//@ panel ncrws3
function panel(x,y,w,h){g.globalAlpha*=.92;R(g,x,y,w,h,'#0c0c1c');g.globalAlpha/=.92;if(h>40)for(let yy=y+2;yy<y+h;yy+=3)R(g,x+1,yy,w-2,1,'#101026');R(g,x-1,y-1,4,1,'#38e8ff');R(g,x-1,y-1,1,4,'#38e8ff');R(g,x+w-3,y+h,4,1,'#ff3fb4');R(g,x+w,y+h-3,1,4,'#ff3fb4');R(g,x,y,w,1,'#8045ff');R(g,x,y+h-1,w,1,'#8045ff');R(g,x,y,1,h,'#8045ff');R(g,x+w-1,y,1,h,'#8045ff')}
//@ ARM 1wg88tr
const ARM=["kkkkk.........","cccccsymmmmmmk","cccccskmmkkkkk","kkkkk.kmk.....","......kk......"];
//@ ACOL 1ugdebl
const ACOL={o:'#f0c040',b:'#5a3018',p:'#d8a860',u:'#ece4d4',n:'#6a4026',q:'#b87333',k:'#141014',c:'#8a5430',s:'#e8c49a',y:'#d8a84a',m:'#7a7a84',w:'#7a4a26',t:'#5ab0ff',e:'#e0f6ff',g:'#3ad070',d:'#3a3a42',r:'#c02a2a'};
//@ WEAP 1p8jo09
const WEAP={pistol:{name:'Pulse Pistol',grid:ARM,muzzle:14,cd:.35,dmg:10,speed:620,life:.6,bloom:.055,maxB:.32,base:0,pellets:1,col:'#ffb040'},
revolver:{name:'Magnum Revolver',grid:["kkkkk.........","cccccsyymmmmmk","cccccskyykkkkk","kkkkk.kwk.....","......kk......"],muzzle:13,cd:.5,dmg:30,speed:780,life:.7,bloom:.14,maxB:.3,base:0,pellets:1,col:'#ffd070',flash:.09},
shotgun:{name:'Scattergun',grid:["kkkkk............","cccccsymmmmmmmmmk","cccccswwwkmmmmmmk","kkkkk.kwwwkkkkkkk","......kkkk......."],muzzle:16,cd:.85,dmg:10,speed:540,life:.3,bloom:.05,maxB:.15,base:.2,pellets:6,col:'#ff9a40',flash:.1},
tesla:{name:'Arc Rifle',grid:["kkkkk......ttt...","cccccsymtmtmtmmek","cccccskmmmmmmmmk.","kkkkk.kmk..ttt...","......kk........."],muzzle:16,cd:.07,dmg:10,speed:720,life:.5,bloom:.03,maxB:.26,base:0,pellets:1,col:'#5aa8ff'},
rifle:{name:'Léman Rifle',grid:["kkkkk......kddddk..........","cccccskwwwwkmmmmmmmmmmmmmdd","cccccskwwwwwwwmmmmkmmmmmmk.","kkkkk.kwk...kykk...........","......kk..................."],muzzle:27,cd:1.8,dmg:55,speed:1150,life:.9,bloom:0,maxB:0,base:0,pellets:1,col:'#fff0b0',flash:.13},
a9:{name:'9mm Rounds',grid:["......m.m","......y.y","......y.y","......k.k"],isAmmo:1,stack:60},
a45:{name:'.45 Rounds',grid:["......mmm","......yyy","......yyy","......yyy","......kkk"],isAmmo:1,stack:36},
shell:{name:'12-Gauge Shells',grid:["......rr.rr","......rr.rr","......rr.rr","......yy.yy"],isAmmo:1,stack:24},
cell:{name:'Arc Cells',grid:["......kmmk","......kttk","......kttk","......kttk","......kkkk"],isAmmo:1,stack:120},
hunt:{name:'Hunting Rifle',grid:["kkkkk"],muzzle:30,cd:1.9,dmg:140,speed:2100,life:1.5,bloom:0,maxB:0,base:0,pellets:1,col:'#ffd8a0',flash:.16,scope:1},
a300:{name:'.300 Hunting Rounds',grid:["......m..m","......m..m","......y..y","......y..y","......y..y","......k..k"],isAmmo:1,stack:24},
a75:{name:'7.5mm Swiss Rifle Rounds',grid:["......m.m.m","......y.y.y","......y.y.y","......y.y.y","......k.k.k"],isAmmo:1,stack:30},
apple:{name:'Apple',grid:["......kgk","......rrr","......rrr","......krk"],tonic:1,heal:20,stack:9},
tonic:{name:'Healing Tonic',heal:50,grid:["kkkkk..kk.","cccccskggk","cccccskggk","kkkkk..kk."],tonic:1},
bread:{name:'Baguette',grid:["......kppppppk.","......kpypypypk",".......kppppppk"],tonic:1,heal:25,stack:9},
gruyere:{name:'Gruyère',grid:["......oo....","......oooo..","......o.oooo","......oooo.o","......kkkkkk"],tonic:1,heal:35,stack:9},
choc:{name:'Swiss Chocolate',grid:["......rrbbbb","......rrbkbk","......rrbbbb","......rrbkbk"],tonic:1,heal:15,stack:12},
hotchoc:{name:'Hot Chocolate',grid:["......u.u...","......kbbbk.","......kuuukk","......kuuuk.",".......kkk.."],tonic:1,heal:30,stack:6},
fondue:{name:'Fondue Pot',grid:["........m....","......koooook","......kqqqqqk","......kqqqqqk",".......kqqqk."],tonic:1,heal:90,stack:3},
bandage:{name:'Bandage Roll',grid:["......uuuuu","......uuruu","......urrru","......uuruu","......uuuuu"],tonic:1,heal:30,cure:1,stack:6},
gtonic:{name:'Grand Tonic',grid:["........kk..",".......kyyk.","......kggggk","......kgeggk","......kggggk","......kkkkkk"],tonic:1,heal:999,stack:3},
rod:{name:'Fishing Rod',grid:["kkkkk...........","cccccswwwmmmmmmm","cccccskyk.......","kkkkk..k........"],rod:1},
kit:{name:'Plane Repair Kit',grid:["........mm..",".......m..m.","......rrrrrr","......ryrryr","......rrrrrr"],tonic:1,repair:1,stack:3}};
//@ WEAP+1 1bo9r5p
Object.assign(WEAP.pistol,{shell:1,acc:.1,kickI:.15});
//@ WEAP+2 1ajtusz
Object.assign(WEAP.revolver,{acc:.08,kickI:.4});
//@ WEAP+3 z1hyop
Object.assign(WEAP.shotgun,{shell:2,acc:.06,kickI:.5});
//@ WEAP+4 1xjk7zr
Object.assign(WEAP.tesla,{acc:.1,kickI:.05});
//@ WEAP+5 1gr2xl6
Object.assign(WEAP.rifle,{shell:3,acc:.16,minF:.03,kickI:.9});
//@ WEAP+6 6e5naf
Object.assign(WEAP.pistol,{ammo:'a9',mag:12,reload:1.2});
//@ WEAP+7 1dr1huz
Object.assign(WEAP.revolver,{ammo:'a45',mag:6,reload:2});
//@ WEAP+8 1fy7637
Object.assign(WEAP.shotgun,{ammo:'shell',mag:5,reload:2.4});
//@ WEAP+9 8ddovj
Object.assign(WEAP.tesla,{ammo:'cell',mag:40,reload:2.2});
//@ WEAP+10 9ux8q
Object.assign(WEAP.rifle,{ammo:'a75',mag:5,reload:2.8});
//@ WEAP+11 366ewh
Object.assign(WEAP.hunt,{shell:3,acc:.12,minF:.03,kickI:1,ammo:'a300',mag:3,reload:3.4});
//@ HB 154agxl
let HB=[{id:'pistol',n:1},{id:'a9',n:36},{id:'rod',n:1},null,null,null,null,null,null],CS=[{id:'revolver',n:1},{id:'shotgun',n:1},{id:'tesla',n:1},{id:'rifle',n:1},{id:'pistol',n:1},{id:'a45',n:36},{id:'shell',n:24},{id:'cell',n:120},{id:'a75',n:20},{id:'a9',n:60},{id:'tonic',n:9},null,null,null,null],wantReload=false,held=null,sel=0,chestOpen=false,prevFire=false,prevLB=false,prevRB=false,prevPA=false,prevPB=false;
//@ HB+1 1atzu3f
Object.assign(WEAP,{sand:{name:'Sandwich',grid:[".......ppppp.","......ppppppp","......ggrggrg","......yyyyyyy","......ppppppp"],tonic:1,heal:40,stack:6},chips:{name:'Paprika Chips',grid:["......rrrrr","......ryyyr","......rrrrr","......ryryr","......rrrrr"],tonic:1,heal:15,stack:9},nrg:{name:'Volt Drink',grid:[".......mmm","......ttttt","......tyytt","......ttyyt","......ttttt",".......mmm"],tonic:1,heal:30,stack:6},cafe:{name:'Coffee',grid:["......uuuuu.","......uuuuuu","......ubbu.u","......uuuuu.",".......uuu.."],tonic:1,heal:15,stack:6},gcan:{name:'Gas Can',grid:[".......kkk..",".......k.kyy","......rrrrry","......rrkrr.","......rkrkr.","......rrkrr.","......rrrrr."],tonic:1,gcan:1,heal:0,stack:3}});
//@ HAND 15ti8a6
const HAND=["kkkkk.kk","cccccsss","cccccsss","kkkkk.kk"],MAXS=id=>id==='tonic'||id==='apple'?9:WEAP[id].stack||1,magOf=it=>it.mag??WEAP[it.id].mag;
//@ DEB 3o18ht
const DEB=[],GCV=new Map();
//@ gunCanvas d58huu
function gunCanvas(gr){if(GCV.has(gr))return GCV.get(gr);const c=document.createElement('canvas');c.width=gr[0].length-6;c.height=gr.length;const x=c.getContext('2d');gr.forEach((row,y)=>[...row].forEach((ch,i)=>{if(i>=6&&ch!=='.')R(x,i-6,y,1,1,ACOL[ch])}));GCV.set(gr,c);return c}
//@ ln 14xpiuv
function ln(x0,y0,x1,y1,col){const n=Math.max(1,Math.ceil(Math.max(Math.abs(x1-x0),Math.abs(y1-y0))));for(let i=0;i<=n;i++)R(g,Math.round(x0+(x1-x0)*i/n),Math.round(y0+(y1-y0)*i/n),1,1,col)}
//@ RACK+1 ja793s
for(const id of ['rifle','shotgun']){const i=CS.findIndex(q=>q&&q.id===id);if(i>=0)CS[i]=null}
//@ aptLights+1 1m0z5t2
Object.assign(WEAP,{grill:{name:'Grilled Fish',grid:["........kkkk.","......kkppppk","......kpwpwpk","......kkppppk","........kkkk."],tonic:1,heal:45,stack:6},
soup:{name:'Fish Soup',grid:["......u.u.u.","......kkkkkk","......kqqqqk","......kkqqkk",".......kkkk."],tonic:1,heal:80,stack:4},
tart:{name:'Apple Tart',grid:["......kkkkkkk","......kryrryk","......kpppppk",".......kkkkk."],tonic:1,heal:60,stack:4}});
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
//@ DRW 1xf0h5b
let DRW=0;
//@ onWalk tejpr5
const onWalk=()=>!inside&&!inPal&&!pl.plane&&!pl.car&&!pl.climb&&!pl.swim&&!pl.wk&&!pl.ej&&(curSec===0&&pl.x<RD1*T||curSec>2);
//@ shad 1az80to
const shad=(x,y,w)=>{g.globalAlpha=.34;R(g,x-w,y-1,w*2,2,'#000');R(g,x-w+2,y-2,w*2-4,4,'#000');g.globalAlpha=1};
//@ EJP 1ytudnu
const EJP={fly:[0,1.3,-.55,-1.2,.35,-1.55,.5,1.5,.25,1.1,.4],lie:[0,1.5,-.12,-1.5,.12,-1.62,.3,.95,.9,-.5,.5]};
//@ ejPose kmstn0
function ejPose(o){const e=o.ej;if(e.ph==='fly')return[EJP.fly,16];if(e.ph==='slide'||e.ph==='lie')return[EJP.lie,18];
if(e.ph==='up'){const k=clamp(e.t/.8,0,1),q=POSE.crouch.slice();return[k<.55?q:POSE.stand,7]}
const s=Math.sin(e.cy),c=Math.cos(e.cy),a=.4*s,b=-.4*s;return[[0,1.33+.03*c,-1.12+.05*s,a,a+1.5+.3*Math.max(0,c),b,b+1.5+.3*Math.max(0,-c),0,0,0,0],18]}
//@ HAC 21c2ye
const HAC=['scrap','carbon','steel','bronze','scrap','titan'];
//@ hunterLook awjwml
function hunterLook(i){const h=k=>hsh(i,k,811),A=HAC[i%HAC.length],bare=i%4===1;return lk({top:['jacket','vest','jacket','shirt'][i%4],tc:['#4a3a2a','#3a4030','#5a3024','#2e3436','#4a4034'][h(1)%5],in:'#1a1c26',coat:i%3===0?1:0,tr:['#3a3226','#2b2e2a','#3c2c28'][h(2)%3],ol:'#0c0a10',shoe:'#2a221e',hat:[null,'beanie','hood',null,'cap','hood'][i%6],hatc:['#5a2a20','#33402c','#3a332a'][h(3)%3],vis:'#ff4030',neon:['#ff6a2a','#ff3040','#ffb040'][h(4)%3],sk:h(5)%5,hs:HAIRL[h(6)%HAIRL.length],hc:['brown','black','silver','red','brown'][h(7)%5],face:i%5===3?'stache':'beard',eye:i%2?'#ff3030':'#20e8ff',bare:bare?1:0,arm:{head:i%7===5?'scrap':null,chest:bare?'scrap':A,legs:i%3?A:'scrap',boots:i%2?'steel':'scrap'}})}
//@ GAME t2q72l
const GAME=[],BAGG=[],GMK={hare:{hp:18,v:18,n:'HARE',run:235,hw:6,h:8,hx:5,hy:7,hr:3},fox:{hp:45,v:70,n:'FOX',run:205,hw:10,h:11,hx:11,hy:10,hr:4},deer:{hp:90,v:55,n:'DEER',run:190,hw:12,h:21,hx:14,hy:26,hr:6},stag:{hp:150,v:110,n:'STAG',run:180,hw:14,h:25,hx:16,hy:32,hr:7},
boar:{hp:210,v:80,n:'BOAR',run:235,hw:13,h:16,hx:13,hy:9,hr:6,dmg:46,pass:1,eye:'#ff4030'},wolf:{hp:180,v:160,n:'WOLF',run:265,hw:15,h:18,hx:17,hy:18,hr:6,dmg:52,pass:1,eye:'#ffc040'},bear:{hp:420,v:320,n:'BEAR',run:220,hw:22,h:27,hx:22,hy:19,hr:8,dmg:88,pass:2,eye:'#ff9a30'},hollow:{hp:780,v:900,n:'THE HOLLOW',run:230,hw:11,h:52,hx:9,hy:53,hr:8,dmg:105,pass:2,eye:'#58f0ff'}};
//@ ATK wo9tfz
const ATK={jab:{d:.24,h:.4,r:25},cross:{d:.27,h:.42,r:26},body:{d:.26,h:.42,r:25},upper:{d:.44,h:.42,r:24},kick:{d:.42,h:.45,r:30},stomp:{d:.46,h:.5,r:22},khi:{d:.32,h:.42,r:38,kn:1},kmid:{d:.32,h:.42,r:38,kn:1},klo:{d:.34,h:.44,r:36,kn:1},kst:{d:.5,h:.5,r:26,kn:1}};
//@ holdsKnife 1zgrlh
const holdsKnife=()=>{const it=HB[sel];return !!(it&&WEAP[it.id].knife)};
//@ wrest 1v3o7f2
const wrest=o=>{const c=pl.detained;if(!c||o!==pl&&o!==c||pl.dying>0)return null;const q=o===pl?c:pl;return{f:q.x>=o.x?1:-1,d:Math.abs(q.x-o.x),me:o===pl}};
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
//@ crowdTick+1 hmamgk
Object.assign(WEAP,{knife:{name:'Edge Knife',grid:["kkkkk.......","cccccswwkeee","cccccswwkmm.","kkkkk......."],knife:1,cd:.75}});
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
//@ HATG 1dm6w30
const HATG={visor:["","","","","","","..KVVVVVVV...","..KKVVVVVK..."],phones:["","","....KKKKK....","","","..GG.........","..GVG........","..GVG........","..GG........."],
hood:["...KKKKKKK...","..KAAAAAAAK..",".KAAABBBAAAK.",".KAABBAAAAAK.",".KABBAKKKKK..",".KABAK.......",".KABAK.......",".KABAK.......",".KAABK.......",".KKAABK......","..KAAAAK....."],
cap:["","...KKKKKK....","..KAAAABBK...",".KAAAAAABBK..",".KAAAAAAAAKKK",".KVVVVVVVVKKK"],
beanie:["","...KKKKKK....","..KABABABK...",".KABABABABK..",".KABABABABK..",".KBBBBBBBBK.."],
helm:["....KKKKKK...","..KKBBBBAAK..",".KBBAAAAAACK.",".KBAAAAAAACK.",".KAAAAAAAACCK",".KAAKKKKKKKKK",".KAAKVVVVVVVK",".KCAKKKKKKKK.","..KCA.....K..","...KK....K..."],
full:["...KKKKKKK...",".KKBBBBAAAK..",".KBBAAAAAACK.","KBBAAAAAAACCK","KBAAKKKKKKKKK","KAAKVVVVVVVVK","KAAKVVVVVVVK.","KCAAKKKKKKKK.",".KCAAGAGACK..","..KKCCCCCK...","....KKKK....."],
crest:["..GGGGGGG....",".GGKKKKKKK...",".GKBBBBAAAK..",".KBBAAAAAACK.",".KBAAAAAAACCK",".KAAKKKKKKKKK",".KAKVVVVVVVK.",".KAAKKKKKKK..","..KCAAGACK...","...KKCCCK...."],
crown:["....Y.Y.Y....","...YYYYYYY...","...YrYrYrY..."],
wraith:["aaaabbaaaaaaba...","...aaabbbbbbaba..","....ababbbbbbba..",".....abbaaaaaaaa.",".....babbcdeefaaa","....aabbaaagaaaaa",".....abaaaaaaaaa.","....aaaaaaaaaa...",".....aaaaaaaa...."]};
//@ WRPAL 630gpm
const WRPAL={a:'#000000',b:'#2b2b2b',c:'#787878',d:'#959595',e:'#a6a6a6',f:'#868686',g:'#24222e'};
//@ TORG 1nv1xsc
const TORG={shirt:["..LLLLLL..",".LLLLLLLL.",".LLLLLLLL.","KLLLLLLLMK","KLMLLLLLMK","KLLLLLMLMK","KMLLLLLMDK","KMMLLLLMDK","KDMMLMMDDK","KYDYDYDDYK"],
jacket:["..LLWWLL..",".LLLWWLLL.",".LLLWWLLL.","KLLMWWMLLK","KLLMWWMLLK","KLLMWWMLMK","KMLMWWMLDK","KMLMWWMLDK","KDMDDDDMDK","KYDYDYDDYK"],
neon:["..LLLLLL..",".LLNLLNLL.",".LLNLLNLL.","KLLNLLNLMK","KLLLNNLLMK","KLLLLLMLMK","KMLLLLLMDK","KNNNNNNNNK","KDMMLMMDDK","KYDYDYDDYK"],
vest:["..DLLLLD..",".WDLLLLDW.",".WDLLLLDW.","KWDNLLNDWK","KWDLLLLDWK","KWDLLLLDMK","KMDNLLNDDK","KMDLLLLDDK","KDMMLMMDDK","KYDYDYDDYK"],
suit:["..LWWWWL..",".LLLWNLLL.",".LLLWNLLL.","KLLLLNLLMK","KLLMLLLLMK","KLLLLLMLMK","KMLLLLLMDK","KMMLLLLMDK","KDMMLMMDDK","KDDDDDDDDK"]};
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
//@ TIER 13ljkg3
const TIER={scrap:{K:'#1c1410',C:'#3a2a20',A:'#5e4632',B:'#7a5e44',V:'#ffb040',G:'#8a8078',j:'#3a2e26',l:'#1c1612',t:'#6a5038',w:'#54402e',v:'#8a8078',N:'#ffb040'},
bronze:{K:'#2a120a',C:'#7a3a24',A:'#b86144',B:'#d88460',V:'#ffd070',G:'#a3340f',j:'#7a3a24',l:'#272527',t:'#b86144',w:'#ba4923',v:'#a3340f',N:'#ffd070'},
steel:{K:'#22242a',C:'#6a6e78',A:'#adadad',B:'#d4d6dc',V:'#9ae8ff',G:'#8b8b8b',j:'#7a3a24',l:'#272527',t:'#adadad',w:'#9b9b9b',v:'#8b8b8b',N:'#9ae8ff'},
carbon:{K:'#05070c',C:'#141a24',A:'#232c3a',B:'#3a4860',V:'#20e8ff',G:'#20e8ff',j:'#1a222e',l:'#20e8ff',t:'#28323f',w:'#1a222c',v:'#20e8ff',N:'#20e8ff'},
titan:{K:'#10081e',C:'#3a2c5c',A:'#5c4a8a',B:'#8c78c4',V:'#ff4cf0',G:'#c050ff',j:'#3e2e66',l:'#ff4cf0',t:'#64529a',w:'#4a3a78',v:'#c050ff',N:'#ff4cf0'}};
//@ PCACHE nysj9u
const PCACHE=new Map(),memo=(k,f)=>{let v=PCACHE.get(k);if(!v){v=f();PCACHE.set(k,v)}return v};
//@ hatPal 3lmsao
const hatPal=(col,vis)=>({K:shade(col,-46),C:shade(col,-22),A:col,B:shade(col,26),V:vis,G:vis,Y:'#e8c050',r:'#ff3060'});
//@ headPart 1vdawp8
function headPart(L){const a=L.arm.head,k='h'+[L.hs,L.hc,L.sk,L.hat,L.hatc,L.vis,L.eye||'',a||'',L.face||''].join('|');return memo(k,()=>{const c=document.createElement('canvas');c.width=20;c.height=14;const x=c.getContext('2d'),S=SKINC[L.sk],H=HAIRC[L.hc]||HAIRC.brown;
const pal={s:S[0],i:S[1],j:S[2],p:S[3],n:S[4],w:'#e6ebd6',e:L.eye||'#24222e',o:H[0],m:H[1],l:H[2]};
if(a==='wraith'){x.drawImage(pxPart(FACEG,pal),3,2);x.drawImage(pxPart(HATG.wraith,WRPAL),0,2);return c}
x.drawImage(pxPart(FACEG,pal),3,3);const covered=L.hat==='hood'||L.hat==='helm'||L.hat==='full'||L.hat==='crest'||a;
if(L.face==='beard'){R(x,8,11,5,2,H[1]);R(x,10,11,2,1,S[3])}else if(L.face==='stache')R(x,9,11,4,1,H[1]);
if(!covered){const hr=HAIRG[L.hs];if(L.hat==='cap'||L.hat==='beanie'){if(hr.slice(5).join(''))x.drawImage(pxPart(hr.map((r,i)=>i<5?'':r),pal),3,3)}else x.drawImage(pxPart(hr,pal),3,3)}
if(a){const T0=TIER[a],g2={scrap:'cap',bronze:'helm',steel:'helm',carbon:'full',titan:'crest'}[a];x.drawImage(pxPart(HATG[g2],T0),3,3)}
else if(L.hat)x.drawImage(pxPart(HATG[L.hat],hatPal(L.hatc,L.vis)),3,3);return c})}
//@ torsoPart gs52y3
function torsoPart(L){const a=L.arm.chest,k='t'+[L.top,L.tc,L.in,L.neon,a||''].join('|');return memo(k,()=>{const c=document.createElement('canvas');c.width=20;c.height=14;const x=c.getContext('2d');
if(a==='wraith'){x.drawImage(pxPart(WTOR,WTPAL),0,2);return c}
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
//@ poseFor 1olif9k
function poseFor(o){const w=o.walk||0;if(o.ej&&!(o.dying>0))return ejPose(o);
if(o.dead||o.dying>0){const tt=o.dead?o.dt:2.2-o.dying;return[tt<.16?POSE.buckle:POSE.dead,tt<.16?22:11]}
if(o.ko>0)return o.ko>1.72?[POSE.thrown,20]:[POSE.ko,14];
if(o.climb){const s=Math.sin(w*1.2),q=POSE.climb.slice();q[3]=.55+s*.5;q[4]=1.1+s*.6;q[5]=.55-s*.5;q[6]=1.1-s*.6;q[7]=2.5+s*.45;q[9]=2.5-s*.45;return[q,24]}
if(o.glide)return[POSE.glide.map((v,i)=>i===3||i===5?v+Math.sin(t*3+i)*.08:v),10];
if(!o.ground)return[(o.vy||0)<0?POSE.up:POSE.fall,14];
if(o.slide>0)return[POSE.slide,20];
{const w2=wrest(o);if(w2)return wrestPose(w2)}
const dv=o.wk||o.ej||o===pl&&!onWalk()?0:o.dv||0,mv=Math.abs(o.vx||0)>8||dv>8;
if(o.duck||o.cover)return squatPose(o,w,mv);
if(o.land>0)return[POSE.land,26];
if(mv&&o.limp>0){const s=Math.sin(w),c=Math.cos(w);return[[s<0?1.2:0,.2+(s<0?.1:0),-.16,.5*s,.2+Math.max(0,c)*.7,-.16*s,.06,-.3*s,.5,.55,1.1],30]}
if(mv){const sp=Math.max(Math.abs(o.vx||0),dv*1.25),r=clamp((sp-60)/70,0,1),A=.52+r*.34,s=Math.sin(w),c=Math.cos(w);
return[[0,.05+r*.2,-.04-r*.14,s*A,.16+Math.max(0,c)*(.8+r*.6),-s*A,.16+Math.max(0,-c)*(.8+r*.6),-s*A*.9,.3+r*.9,s*A*.9,.3+r*.9],30]}
const b=(Math.sin(t*2.1+(o.ox||0))+1)/2;return[POSE.stand.map((v,i)=>v+(POSE.stand2[i]-v)*b),12]}
//@ easePose 1tw0p4
function easePose(o){const[q,rate]=poseFor(o),dtp=o.rt===undefined?1:Math.min(.1,Math.max(0,t-o.rt));o.rt=t;if(!o.rp||dtp>=.1&&o.far)o.rp=q.slice();else{const k=1-Math.exp(-dtp*rate);for(let i=0;i<q.length;i++)o.rp[i]+=(q[i]-o.rp[i])*k}return o.rp}
//@ THI 3hozgu
const THI=5.4,SHI=5.2,UAR=4.5,FAR=3.9;
//@ skel 17zzky7
function skel(p){const s={},la=p[1];const leg=(x,a,k)=>{const kx=x+Math.sin(a)*THI,ky=Math.cos(a)*THI,b=a-k;return{kx,ky,ax:kx+Math.sin(b)*SHI,ay:ky+Math.cos(b)*SHI,b}};
s.F=leg(1,p[3],p[4]);s.B=leg(-1.5,p[5],p[6]);const nx=Math.sin(la)*9.5,ny=-Math.cos(la)*9.5;
const foot=l=>l.ay+(Math.abs(l.b)<.5?2.6:2);const low=Math.max(foot(s.F),foot(s.B),3,ny+2.5,ny-Math.cos(la+p[2])*5+3.5);
s.hy=-low-p[0];s.nx=nx;s.ny=ny;const ca=Math.cos(la),sa=Math.sin(la);s.sh=(x,y)=>[x*ca-y*sa,x*sa+y*ca];return s}
//@ drawRig skyqef
function drawRig(o,L,opt={}){const f=o.face;let p=easePose(o);if(o.atk&&!o.dead&&!(o.ko>0))p=atkPose(o,p);const s=skel(p),c=rg,X=ROX,Y=ROY+s.hy;c.clearRect(0,0,RW,RH2);
const A=L.arm,la=p[1],S=SKINC[L.sk],chT=A.chest&&A.chest!=='wraith'?TIER[A.chest]:null;
const sleeve=L.bare&&!A.chest?S[1]:A.chest==='wraith'?'#232323':chT&&A.chest!=='bronze'&&A.chest!=='steel'?chT.C:L.tc,fore=chT?(A.chest==='bronze'||A.chest==='steel'?L.tc:chT.A):A.chest==='wraith'?'#141414':sleeve;
const swd=clamp((o.vx||0)*f*.05,-3,5);
const lying=Math.abs(la)>.8;
// coat tails / the dark cape
if((A.legs==='wraith'||A.chest==='wraith'||L.coat)&&!lying){const w=A.legs==='wraith'||A.chest==='wraith',n=Math.round(Math.min(12,-s.hy-2)),cc=w?'#141414':shade(L.tc,-18);for(let i=0;i<n;i++){const k=i/12,x=Math.round(X-5-k*(w?3.2:1)-swd*k-Math.sin(t*3+i*.4)*k),wd=Math.round((w?5:7)+k*2);R(c,x,Math.round(Y)+i,wd,1,'#000000');R(c,x+1,Math.round(Y)+i,wd-2,1,i%4===3&&w?'#232323':cc)}}
// arms: angle measured from straight down, forwards positive
const g0=!o.rest&&!opt.noArm&&!o.noArm&&opt.gun,aimA=(f>0?o.ang||0:Math.PI-(o.ang||0));let aim=Math.atan2(Math.sin(aimA),Math.cos(aimA));if(o.reloading>0)aim=.75+Math.sin(t*14)*.08;if(o.cover)aim=-1.25;
const cw=o.ej&&o.ej.ph==='crawl'&&!(o.dying>0)?o.ej.cy:null,cs=cw===null?0:Math.sin(cw),cc2=cw===null?0:Math.cos(cw),kick=o.kick||0,shF=s.sh(cw===null?-3.5:-.6,-7.5),shB=s.sh(cw===null?2.6:1,-7.5),hnd=(sh,k,d)=>[X+sh[0]+1.2-3.4*k,ROY-1.2-1.9*Math.max(0,d)];
const arm=(sh,a1,a2,back,tgt)=>{let x0=X+sh[0],y0=Y+sh[1],ex,ey,hx,hy;if(tgt){let dx=tgt[0]-x0,dy=tgt[1]-y0,d=Math.hypot(dx,dy)||1;const m=UAR+FAR-.2;if(d>m){dx*=m/d;dy*=m/d;d=m}const q=Math.acos(clamp((UAR*UAR+d*d-FAR*FAR)/(2*UAR*d),-1,1)),b=Math.atan2(dy,dx)+q;ex=x0+Math.cos(b)*UAR;ey=y0+Math.sin(b)*UAR;hx=x0+dx;hy=y0+dy}
else{const a=a1+la*.6;ex=x0+Math.sin(a)*UAR;ey=y0+Math.cos(a)*UAR;const b=a+a2;hx=ex+Math.sin(b)*FAR;hy=ey+Math.cos(b)*FAR}
const ol=A.chest==='wraith'?'#000000':shade(L.tc,-44),dk=back?-16:0,c1=dk?shade(sleeve,dk):sleeve,c2=dk?shade(fore,dk):fore;
seg(c,x0,y0,ex,ey,4,ol);seg(c,ex,ey,hx,hy,4,ol);R(c,Math.round(hx)-2,Math.round(hy)-1,4,4,S[4]);seg(c,x0,y0,ex,ey,2,c1);seg(c,ex,ey,hx,hy,2,c2);
R(c,Math.round(hx)-1,Math.round(hy),2,2,back?S[0]:S[1]);if(chT&&!back&&A.chest!=='steel'&&A.chest!=='bronze')R(c,Math.round((ex+hx)/2)-1,Math.round((ey+hy)/2),2,1,chT.N);
if(chT){R(c,Math.round(x0)-2,Math.round(y0)-1,4,3,chT.j);R(c,Math.round(x0)-1,Math.round(y0)-1,1,1,chT.l)}return[hx,hy]};
let gunT=null;if(g0){const G=opt.gun,lng=G.fx!==undefined,rd=lng?5:8.6,sx=X+shF[0]+2.5,sy=Y+shF[1]+.5-4*(o.ads||0),back=kick*2.2,ca=Math.cos(aim-kick*.2),sa=Math.sin(aim-kick*.2);const hx=sx+ca*(rd-back),hy=sy+sa*(rd-back);gunT={G,x:hx,y:hy,a:aim-kick*.2,hand:[hx,hy],fore:lng?[hx+ca*(G.fx-G.gx)-sa*(G.fy-G.gy),hy+sa*(G.fx-G.gx)+ca*(G.fy-G.gy)]:null}}
const guard=!g0&&!o.atk&&!lying&&!o.dead&&!(o.ko>0)&&!o.climb&&!opt.knife&&(o===pl?o.guardT>0&&!pl.detained:(o.fgt>0||o.brw>t)&&pl.detained!==o&&Math.abs(o.x-pl.x)<60);
if(gunT)arm(shB,0,0,1,gunT.fore||(lying?null:[gunT.hand[0]-1,gunT.hand[1]+1]));else if(cw!==null)arm(shB,0,0,1,hnd(shB,-cs,cc2));else if(guard)arm(shB,1.3,1.4,1);else arm(shB,p[9],p[10],1);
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
leg(s.B,-1.5,1);leg(s.F,1,0);
// torso
const tp=torsoPart(L);if(Math.abs(la)<.34){const x0=Math.round(X)-10,y0=Math.round(Y)-12;for(let r=0;r<14;r++){const off=Math.round(Math.sin(la)*(12-r));c.drawImage(tp,0,r,20,1,x0+off,y0+r+Math.round((1-Math.cos(la))*4),20,1)}}
else{blitRot(c,tp,10,12,X,Y,la)}
// head
{const hp=headPart(L),ha=la*.55+p[2],hx=X+s.nx,hy=Y+s.ny;blitRot(c,hp,10,13,hx,hy,Math.abs(la)>.5||Math.abs(ha)>.42?la+p[2]:0)}
if(gunT){const G=gunT.G;blitRot(c,G.c,G.gx,G.gy,gunT.x,gunT.y,gunT.a);arm(shF,0,0,0,gunT.hand)}
else if(cw!==null)arm(shF,0,0,0,hnd(shF,cs,-cc2));else if(guard)arm(shF,0,0,0,[X+shF[0]+5,Y+shF[1]-1+Math.sin(t*7+(o.ox||0))*.7]);else{const h=arm(shF,p[7],p[8],0);if(opt.knife&&!lying){const K2=opt.knife;blitRot(c,K2.c,K2.gx,K2.gy,h[0],h[1]+1,bladeA(o));R(c,Math.round(h[0])-1,Math.round(h[1]),2,2,S[1])}}
const sx=Math.round(o.x-camX),sy=Math.round(o.y-camY)-(opt.lift||0);
if(!opt.noShadow&&(o.ground||lying)&&!o.climb){g.globalAlpha=(opt.a??1)*.3;R(g,sx-(lying?15:7),sy-1,lying?30:14,2,'#000');}
g.globalAlpha=opt.a??1;g.save();g.translate(sx,sy);if(f<0)g.scale(-1,1);if(opt.rot){g.translate(0,-14);g.rotate(opt.rot);g.translate(0,14)}g.drawImage(RB,-ROX,-ROY);g.restore();g.globalAlpha=1;
if(gunT&&!opt.rot){const mz=[gunT.G.mx-gunT.G.gx,gunT.G.my-gunT.G.gy],lz=gunT.G.lx!==undefined?[gunT.G.lx-gunT.G.gx,gunT.G.ly-gunT.G.gy]:null,ca=Math.cos(gunT.a),sa=Math.sin(gunT.a),W=q=>({x:o.x+f*(gunT.x-ROX+q[0]*ca-q[1]*sa),y:o.y-(opt.lift||0)+gunT.y-ROY+q[0]*sa+q[1]*ca});o.mzp=W(mz);o.lzp=lz?W(lz):null}else{o.mzp=null;o.lzp=null}}
//@ GUNART 1crtazz
const GUNART={pistol:{g:["AAAAAAAAAAA","ACBBZBZBBBA","AABBAAAAAAA",".ABA.DDDV..",".ABA.......",".AAA......."],gx:2,gy:3,m:[11,1],l:[8,3]},
revolver:{g:["..A.AAAAAAAAA",".AACBBBBBBBBA",".ABZEEZAAAAAA",".ABAEEADDDV..",".ABA.........","AABA........."],gx:2,gy:3,m:[13,1],l:[10,3]},
shotgun:{g:["........Z.Z.Z.Z........","AAA..AAAAAAAAAAAAAAAAAA","ABBAAABBBBBBCCCCCCCCCCA","ABBBBBBBZZBBAAAAAAAAAAA","AAAAAABAAAAAEBEBEBA....","......BA....AAAAAADDDV.","......AA..............."],gx:7,gy:4,f:[15,4],m:[23,2],l:[21,5]},
tesla:{g:["....AAAAAA.........","....ACBBDA.........","AA.AAAAAAAAAAAAAA..","ABAABBBTBTBTBBBBBAA","ABBBBBBTBTBTBBAAAA.","AAAAABAAAAAA.DDDV..",".....BA.AEA........",".....AA.AEA........","........AAA........"],gx:6,gy:5,f:[13,5],m:[19,3],l:[16,5]},
rifle:{g:[".....AAAAAAAAA...........",".....ACBBBBDA............","......AAAAAA..Z.Z.Z.Z.Z..","AAA.AAAAAAAAAAAAAAAAAAAAA","ABBABBBBBBBBBBBBBBBBBBBBA","ABBBBAABZBZZBZBAAAAAAAAA.","AAA..A..AAAAAA..DDDDV....",".........AEEA............",".........AEEA............",".........AAAA............"],gx:6,gy:6,f:[15,6],m:[25,4],l:[20,6]},
hunt:{g:["........AAAAAAAAAA...........","........ATBBBBBBTA...........",".........AA.AA.AA............",".HHA...AAAAAAAAAAAAAAAAAAAAAA","HIIHHHAABBBZZBBCCCCCCCCCCCCCA","HIIIIIHHAAAAAAHHHHHHHHH......","HIIHHIIH.AEA.HIIIIIIIH.......","HHH..HHA.AAA.AAAAAAAA........"],gx:8,gy:5,f:[17,5],m:[29,4],l:[19,6]},
knife:{g:["........CCC.","DDDDZCCCCCCC","DDDDZVVVVVV.","............"],gx:2,gy:2,m:[12,1]},
rod:{g:["AAAAAEEEEEEEEEEEE","...AA............"],gx:2,gy:1,m:[17,0]}};
//@ GUNART+1 9b9o1f
Object.assign(ACOL,{A:'#2e2e33',B:'#4c4c52',C:'#77777f',D:'#212126',E:'#6c6c74',Z:'#000000',V:'#8045ff',W:'#4200c7',T:'#38e8ff',H:'#4a2c20',I:'#8a5638'});
//@ GUNART+2 19uqjra
for(const id in GUNART){const W=WEAP[id];if(!W)continue;W.grid=GUNART[id].g.map(r=>'......'+r);const G=GUNART[id];W.grid.gun=G;if(W.muzzle)W.muzzle=G.m[0]-G.gx+(G.f?5:9)}
//@ gunSpec sapxv6
function gunSpec(rows){if(rows.spec)return rows.spec;const G=rows.gun||{gx:0,gy:1,m:[6,1]},c=gunCanvas(rows);return rows.spec={c,gx:G.gx,gy:G.gy,fx:G.f?G.f[0]:undefined,fy:G.f?G.f[1]:undefined,mx:G.m[0],my:G.m[1],lx:G.l?G.l[0]:undefined,ly:G.l?G.l[1]:undefined}}
//@ LASK+1 1dixes1
ACOL.X='#ff2040';
//@ LASK+2 msfge
ACOL.U='#30ff70';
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
//@ GEAR 1txogn8
const GEAR={head:null,chest:null,legs:null,boots:null};
//@ buildLook zunubc
function buildLook(){const L=LOOK;MYL=lk({top:TOPS[L.top],tc:TOPC[L.tc],coat:L.coat,tr:TRSC[L.tr],ol:L.tr?shade(TRSC[L.tr],-34):'#00002e',shoe:SHOEC[L.shoe],hat:HATL[L.hat],hatc:shade(TOPC[L.tc],L.tc===8?-90:10),vis:NEONC[L.neon],neon:NEONC[L.neon],sk:L.sk,hs:HAIRL[L.hs],hc:HAIRCL[L.hc],eye:['#24222e','#2a5ab0','#2a7a4a','#c02040','#20e8ff'][L.eye],face:[null,'stache','beard'][L.face],arm:GEAR})}
//@ mkLook 9mghx6
function mkLook(i){const h=k=>hsh(i,k,91),hat=[null,null,null,null,'cap','beanie','hood','visor','phones',null][h(1)%10],nc=NEONC[h(2)%6];return lk({top:TOPS[h(3)%5],tc:TOPC[1+h(4)%8],coat:h(5)%5===0?1:0,tr:TRSC[h(6)%6],ol:'#0c0a1c',shoe:SHOEC[h(7)%5],hat,hatc:TOPC[1+h(8)%7],vis:nc,neon:nc,sk:h(9)%5,hs:HAIRL[h(10)%HAIRL.length],hc:HAIRCL[h(11)%HAIRCL.length],face:h(12)%6===0?'beard':h(12)%6===1?'stache':null,bare:h(13)%6===0?1:0,in:['#c8ccd8','#1a1c26',nc][h(14)%3]})}
//@ LKCOP 1kg2ewx
const LKCOP=lk({top:'vest',tc:'#1c2848',in:'#3a5aa0',neon:'#38a0ff',tr:'#141a2c',ol:'#05060e',shoe:'#3a3f52',hat:'helm',hatc:'#26345c',vis:'#ff3050'}),LKSN=lk({top:'vest',tc:'#2a3238',in:'#4a5a5a',neon:'#ff3040',tr:'#1c2226',ol:'#05060e',shoe:'#3a3f42',hat:'hood',hatc:'#323c42',coat:1}),
LKPG=lk({top:'suit',tc:'#7a1424',in:'#e8c050',neon:'#ffd040',tr:'#1c1420',ol:'#0a0408',shoe:'#c8a030',hat:'full',hatc:'#8a1c2c',vis:'#ffd040',coat:1}),LKCG=lk({top:'neon',tc:'#1c3a2c',neon:'#50ff90',tr:'#18241e',ol:'#040a06',shoe:'#4a5a50',hat:'crest',hatc:'#24503a',vis:'#50ff90'}),
LKKING=lk({top:'suit',tc:'#4a1a6a',in:'#e8c050',neon:'#ff40c0',tr:'#241030',ol:'#0c0414',shoe:'#e8c050',hat:'crown',hs:'long',hc:'silver',face:'beard',coat:1});
//@ LKSW t2k9a8
const LKSW=lk({top:'vest',tc:'#14161e',in:'#2a2e3c',neon:'#ff3040',tr:'#0e1016',ol:'#020206',shoe:'#23262e',hat:'full',hatc:'#1c202c',vis:'#ff3040'});
//@ copLook 1vaxvrr
const copLook=c=>c.hu?c.lk||(c.lk=hunterLook(c.id)):c.sw?LKSW:c.cg?LKCG:c.sn?(c.pg?LKPG:LKSN):c.pg?LKPG:LKCOP;
//@ heldGun y1i122
const heldGun=(o,gr)=>gr&&gr!==HAND?gunSpec(gr):null;
//@ bloodPool 1o1mcuv
function bloodPool(o,tt,a){if(tt<=.6)return;const sx=Math.round(o.x-camX),sy=Math.round(o.y-camY),r=Math.min(20,4+(tt-.6)*2.4)|0;g.globalAlpha=.8*a;for(let dy=-1;dy<=1;dy++){const hw=Math.round(r*Math.sqrt(1-(dy/1.7)**2));R(g,sx-o.face*6-hw,sy-1+dy,hw*2+1,1,dy<0?'#7a1010':'#5a0808')}g.globalAlpha=1}
//@ thudCheck w16jn2
function thudCheck(o,tt,at){if(tt>=at&&!o.thud){o.thud=1;puff(o.x-o.face*8,o.y-2,9,'#8a88a0',55)}}
//@ stars 1url9sk
function stars(o){for(let i=0;i<3;i++){const a=t*4+i*2.1;R(g,Math.round(o.x-camX-o.face*9+Math.cos(a)*7),Math.round(o.y-camY-22+Math.sin(a)*2),2,2,i?'#38e8ff':'#ff4cc0')}}
//@ drawPlayer 1mi5n41
function drawPlayer(){if(pl.plane||pl.car||(pl.wk||pl.ej)&&!DRW)return;const dying=pl.dying>0,ko=pl.ko>0;
if(dying){const tt=2.2-pl.dying;bloodPool(pl,tt,1);drawRig(pl,MYL,{noArm:1});thudCheck(pl,tt,.4);return}
if(pl.hurt>0&&(t*20|0)%2){easePose(pl);return}
if(pl.swim&&!ko){drawSwimmer();return}if(pl.glide&&!ko)drawJetpack();
{const kn=holdsKnife(),no=pl.wk||pl.ej||pl.detained;drawRig(pl,MYL,{gun:no||kn?null:heldGun(pl,pl.grid),knife:kn&&!no?gunSpec(pl.grid):null})};if(ko){thudCheck(pl,2-pl.ko,.3);stars(pl)}}
//@ drawSwimmer 1mksj6a
function drawSwimmer(){const u=pl.sph??1;pl.swA=pl.sidle?.5+.25*Math.sin(t*3.2):u<.18?1-u/.18:Math.min(1,(u-.18)/.6)**.7;const f=pl.sface||pl.face||1,ang=pl.sa??-Math.PI/2,a2=(f>0?ang:Math.PI-ang)+Math.PI/2,fc=pl.face;pl.face=f;drawRig(pl,MYL,{noShadow:1,rot:a2,lift:-7});pl.face=fc}
//@ drawJetpack zwpht4
function drawJetpack(){const f=pl.face,on=(pl.fuel??FUEL)>0,x=Math.round(pl.x-camX),y=Math.round(pl.y-camY),sp=pl.jwing=(pl.jwing??0)+((on?.45:1)-(pl.jwing??0))*.12,fl=on?0:Math.sin(t*4)*1.5;
const tri=(ax,ay,bx,by,cx2,cy2,c1,c2)=>{const y0=Math.ceil(Math.min(ay,by,cy2)),y1=Math.floor(Math.max(ay,by,cy2));for(let yy=y0;yy<=y1;yy++){let lo=1e9,hi=-1e9;for(const [px,py,qx,qy] of [[ax,ay,bx,by],[bx,by,cx2,cy2],[cx2,cy2,ax,ay]]){if(py===qy||yy<Math.min(py,qy)||yy>Math.max(py,qy))continue;const xx=px+(qx-px)*(yy-py)/(qy-py);lo=Math.min(lo,xx);hi=Math.max(hi,xx)}if(hi<lo)continue;lo=Math.round(lo);hi=Math.round(hi);const X0=f>0?x+lo:x-hi;R(g,X0,y+yy,hi-lo+1,1,yy%4===0?c2:c1)}};
const tip=-10-24*sp,ty=-30-8*sp+fl;
for(const far of [1,0]){const ox=far?4:0,oy=far?-2:0;tri(-4+ox,-24+oy,tip+ox,ty+oy,-9+ox,-13+oy,far?'#141722':'#20242f',far?'#0e1018':'#161924');ln(x+f*(-4+ox),y-24+oy,x+f*(tip+ox),y+ty+oy,far?'#4a28a0':'#8045ff');ln(x+f*(tip+ox),y+ty+oy,x+f*(-9+ox),y-13+oy,'#0a0b12')}
const bx=f>0?x-11:x+4;R(g,bx,y-24,7,12,'#0c0d14');R(g,bx+1,y-23,5,10,'#3a3d48');R(g,bx+1,y-23,4,1,'#6c7080');R(g,bx+1,y-19,4,1,'#8045ff');R(g,bx+2,y-16,2,1,'#38e8ff');R(g,bx-1,y-13,3,3,'#1a1c26');R(g,bx+5,y-13,3,3,'#1a1c26')}
