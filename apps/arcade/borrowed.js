// Copies of code of other apps: the body, the poses, the guns, the tracers. Do not edit: `node apps/sync.mjs pull arcade` renews them.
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
//@ foot 15tabnf
const foot=(c,x,bw,h,d)=>{if(d<.55)c.clearRect(x,h-1,bw,1)};
//@ P t8qxfx
const P=[],BUL=[],FL=[],K={},EB=[];
//@ zoneOf 2b67b0
function zoneOf(o,bx,by){if(o.ko>0){const d=(bx-o.x)*-o.face;return d>5?'head':d<-3?'legs':'body'}const drop=o.slide>0?11:o.duck||o.cover?8:0;return by<o.y-23+drop?'head':by>=o.y-13+drop*.6?'legs':'body'}
//@ spark otwovv
function spark(x,y,vx,vy,l){P.push({x,y,vx,vy,g:560,l,m:l,s0:1,s1:1,c:'#ff8a30',a:1,add:1,sk:1})}
//@ RIB 1u80uvt
const RIB=[];
//@ ricochet r6kj0a
function ricochet(b,_s,N){const sp=Math.hypot(b.vx,b.vy)||1,ux=b.vx/sp,uy=b.vy/sp,til=tAt(b.x,b.y)===1,S=(x,y)=>til?tAt(x,y)===1:solidT(O(Math.floor(x/T),Math.floor(y/T)));let x=b.x,y=b.y,nx=0,ny=0;
if(N){nx=N[0];ny=N[1]}else{let d=0;while(d<16&&S(x,y)){x-=ux;y-=uy;d++}if(d<16){const sx=S(x+ux*1.5,y),sy=S(x,y+uy*1.5);if(sy&&!sx)ny=-Math.sign(uy);else if(sx&&!sy)nx=-Math.sign(ux);else if(Math.abs(ux)>Math.abs(uy))nx=-Math.sign(ux);else ny=-Math.sign(uy)}else{x=b.x;y=b.y;nx=-ux;ny=-uy}}
const into=clamp(-(ux*nx+uy*ny),0,1),tx=ux+nx*into,ty=uy+ny*into,gz=1-into,V=Math.min(560,sp*.62)*(b.uw?.2:1),n=Math.round(9+gz*9+Math.min(6,(b.dmg||10)/12));
FL.push({x,y,a:0,l:.05,hit:1});if(!LGT.some(q=>q.w&&Math.abs(q.x-x)<30&&Math.abs(q.y-y)<20))LGT.push({x,y,r:22+gz*6,c:'#ff5a10',l:.08,m:.08,w:3});
for(let i=0;i<n;i++){const fwd=(.35+Math.random()*.75)*V,up=(.04+Math.random()*Math.random()*(.3+into*.75))*V,side=(Math.random()-.5)*V*(.12+into*1.1);spark(x+nx,y+ny,tx*fwd+nx*up-ny*side,ty*fwd+ny*up+nx*side,.12+Math.random()*Math.random()*.62)}
for(let i=0;i<3;i++)P.push({x,y,vx:nx*(14+Math.random()*26)+tx*30+(Math.random()-.5)*16,vy:ny*(14+Math.random()*26)+ty*20+(Math.random()-.5)*10,g:-6,l:.35+Math.random()*.3,m:.65,s0:1,s1:4,c:'#8f8a98',a:.32});
if(!b.uw&&Math.random()<(into<.62?.92:into<.87?.45:.12)){// the bullet itself skips off, a little flatter than it came in and slower
const o=into*(.45+Math.random()*.4),q=Math.sqrt(Math.max(.05,1-o*o)),tl=Math.hypot(tx,ty)||1,a=Math.atan2(ty/tl*q+ny*o,tx/tl*q+nx*o)+(Math.random()-.5)*.14,v=sp*(.72-into*.3);RIB.push({x:x+nx*2,y:y+ny*2,vx:Math.cos(a)*v,vy:Math.sin(a)*v,l:.16+Math.random()*.16,m:.32});if(RIB.length>40)RIB.shift()}}
//@ ribStep 18scp1h
function ribStep(dt){for(let i=RIB.length-1;i>=0;i--){const b=RIB[i];ZO=b.dz||0;b.vy+=260*dt;b.vx*=1-.9*dt;const nx=b.x+b.vx*dt*BSP,ny=b.y+b.vy*dt*BSP;b.l-=dt;if(b.l<=0||tAt(nx,ny)){if(b.l>0&&tAt(nx,ny)===1)for(let j=0;j<5;j++)spark(b.x,b.y,-b.vx*Math.random()*.25+(Math.random()-.5)*90,-Math.random()*110,.1+Math.random()*.25);RIB.splice(i,1);continue}b.x=nx;b.y=ny}ZO=0}
//@ drawRib 5x9e44
function drawRib(b){const v=Math.hypot(b.vx,b.vy)||1,ux=b.vx/v,uy=b.vy/v,x=b.x-camX,y=b.y+(b.dz||0)-camY,k=Math.min(1,b.l/b.m*1.6),L=Math.round(clamp(v*.026,5,17));for(let i=0;i<L;i++){g.globalAlpha=k*(1-i/L*.9);R(g,Math.round(x-ux*i),Math.round(y-uy*i),1,1,TRC[Math.min(7,1+Math.floor(i/L*7))])}g.globalAlpha=1;glow(x,y,4,'#ff7a28',.5*k)}
//@ sparks v15fvr
function sparks(x,y,b){const sp=b?Math.hypot(b.vx,b.vy)||1:1,a0=b?Math.atan2(-b.vy/sp-.25,-b.vx/sp):-Math.PI/2;for(let i=0;i<11;i++){const a=a0+(Math.random()+Math.random()-1)*(b?1.15:1.9),v=70+Math.random()*Math.random()*330;spark(x,y,Math.cos(a)*v,Math.sin(a)*v,.12+Math.random()*Math.random()*.5)}puff(x,y,2,'#8f8a98',22);FL.push({x,y,a:0,l:.05,hit:1})}
//@ puff 1lgx0rq
function puff(x,y,n,col,sp){for(let i=0;i<n;i++)P.push({x,y,vx:(Math.random()-.5)*sp,vy:(Math.random()-.5)*sp-8,g:0,l:.5+Math.random()*.4,m:.9,s0:2,s1:4,c:col,a:.8})}
//@ GC iom9dw
const GC={};
//@ gspr 1idjy8x
function gspr(col){if(GC[col])return GC[col];const c=document.createElement('canvas');c.width=c.height=64;const x=c.getContext('2d'),gr=x.createRadialGradient(32,32,0,32,32,32);gr.addColorStop(0,col);gr.addColorStop(.3,col+'99');gr.addColorStop(.65,col+'2a');gr.addColorStop(1,col+'00');x.fillStyle=gr;x.fillRect(0,0,64,64);return GC[col]=c}
//@ BSP 16v1rt2
const BSP=1.7,TRC=['#ffffff','#ffe2c0','#ffb870','#ff9640','#ff7c24','#f46416','#d04c10','#9c380c'];
//@ flashInit 1k4lnic
function flashInit(f){f.m=f.l=clamp(f.l,.05,.1);f.pw=f.pw||(f.l>.09?1.5:1);f.sp=f.sp||620;f.sd=Math.random()*1e4|0;f.as=f.as||[f.a];const n=Math.round(3+f.pw*4);for(let i=0;i<n;i++){const a=f.as[i%f.as.length]+(Math.random()+Math.random()-1)*.22,v=(130+Math.random()*330)*(.6+f.pw*.4);spark(f.x,f.y,Math.cos(a)*v+(f.vx||0),Math.sin(a)*v+(f.vy||0),.04+Math.random()*.13)}
for(let i=0;i<2+f.pw;i++){const v=16+Math.random()*44;P.push({x:f.x+Math.cos(f.a)*4,y:f.y+Math.sin(f.a)*4,vx:Math.cos(f.a)*v+(f.vx||0)*.6+(Math.random()-.5)*8,vy:Math.sin(f.a)*v+(f.vy||0)*.6-6-Math.random()*8,g:-10,l:.35+Math.random()*.4,m:.75,s0:1,s1:4,c:'#9a94a4',a:.2})}}
//@ flame 1x50e8u
function flame(x,y,a,L,W,tail,sd,al,C){const c=Math.cos(a),s2=Math.sin(a);g.globalCompositeOperation='source-over';for(let d=Math.floor(tail);d<L;d++){if(tAt(x+c*d+camX,y+s2*d+camY)===1)break;const u=d/L,w=W*Math.pow(Math.sin(Math.PI*Math.pow(clamp(u*.94+.05,0,1),.62)),.85)*(.72+(hsh(d>>1,sd)%60)/100),h=Math.round(w);
for(let q=-h;q<=h;q++){const e=Math.abs(q)/(w+.6),z=e*.75+u*.8;g.globalAlpha=al*(1-u*.45);R(g,Math.round(x+c*d-s2*q),Math.round(y+s2*d+c*q),1,1,C?C[z<.24?1:z<.46?2:z<.76?3:z<1.08?4:6]:z<.24?'#fff6e8':z<.46?'#ffc68a':z<.76?'#ff9640':z<1.08?'#ff6e1c':'#cc420e')}}g.globalAlpha=1;g.globalCompositeOperation='lighter'}
//@ drawFlash 1tp41jb
function drawFlash(f,x,y){const m=f.m||.07,k=clamp(f.l/m,0,1),age=m-f.l,pw=f.pw||1,LM=13+pw*11,L=Math.min(LM,7+f.sp*BSP*age*.5+LM*.45),tail=k<.6?L*(1-k/.6)*.75:0,W=(1.1+pw*1.05)*(.55+.45*k),c=Math.cos(f.a),s2=Math.sin(f.a),sd=(f.sd||1)+(age*60|0)*17,al=Math.min(1,k*1.7);
glow(x+c*L*.5,y+s2*L*.5,20+pw*17,f.trc?f.trc[4]:'#ff5e14',.5*k);
const A=f.as||[f.a];if(A.length>1)for(const q of A)flame(x,y,q,L*(.75+(hsh(q*99|0,sd)%30)/100),W*.5,tail,sd,al,f.trc);else flame(x,y,f.a,L,W,tail,sd,al,f.trc);
if(k>.45)for(const q of [-1,1])flame(x,y,f.a+q*1.15,2+pw*3.2,.9,0,sd+q,al*.8,f.trc);
if(k>.5)glow(x+c*2,y+s2*2,3+pw,f.trc?f.trc[2]:'#ffd0a0',.6*k)}
//@ drawTracer m1vjjo
function drawTracer(b){const C=b.trc||TRC,sp=Math.hypot(b.vx,b.vy)||1,ux=b.vx/sp,uy=b.vy/sp,L=b.uw?Math.max(2,Math.min(10,sp*BSP*.012)):Math.min(b.big?44:30,Math.max(12,sp*BSP*.016)),x=b.x-camX,y=b.y+(b.dz||0)-camY;
if(!b.uw){glow(x,y,b.big?7:4,b.trc?C[3]:'#ff8a30',.6);glow(x-ux*6,y-uy*6,b.big?12:7,b.trc?C[4]:'#ff6a18',.22)}
for(let s2=0;s2<L;s2++){const k=s2/L;g.globalAlpha=1-k*.85;R(g,Math.round(x-ux*s2),Math.round(y-uy*s2),b.big&&k<.6?2:1,b.big&&k<.6?2:1,C[Math.min(7,Math.floor(k*8))])}g.globalAlpha=1;R(g,Math.round(x)-1,Math.round(y),2,1,'#ffffff')}
//@ glow 1pluhan
function glow(x,y,r,col,a){if(a<=0)return;g.globalAlpha=Math.min(1,a);g.drawImage(gspr(col),x-r,y-r,r*2,r*2);g.globalAlpha=1}
//@ ARM 1wg88tr
const ARM=["kkkkk.........","cccccsymmmmmmk","cccccskmmkkkkk","kkkkk.kmk.....","......kk......"];
//@ ACOL 1ugdebl
const ACOL={o:'#f0c040',b:'#5a3018',p:'#d8a860',u:'#ece4d4',n:'#6a4026',q:'#b87333',k:'#141014',c:'#8a5430',s:'#e8c49a',y:'#d8a84a',m:'#7a7a84',w:'#7a4a26',t:'#5ab0ff',e:'#e0f6ff',g:'#3ad070',d:'#3a3a42',r:'#c02a2a'};
//@ WEAP 1my0gep
const WEAP={pistol:{name:'Pulse Pistol',grid:ARM,muzzle:14,cd:.35,dmg:10,speed:620,life:.6,bloom:.055,maxB:.32,base:0,pellets:1,col:'#ffb040'},
revolver:{name:'Magnum Revolver',grid:["kkkkk.........","cccccsyymmmmmk","cccccskyykkkkk","kkkkk.kwk.....","......kk......"],muzzle:13,cd:.5,dmg:30,speed:780,life:.7,bloom:.14,maxB:.3,base:0,pellets:1,col:'#ffd070',flash:.09},
shotgun:{name:'Scattergun',grid:["kkkkk............","cccccsymmmmmmmmmk","cccccswwwkmmmmmmk","kkkkk.kwwwkkkkkkk","......kkkk......."],muzzle:16,cd:.85,dmg:10,speed:540,life:.3,bloom:.05,maxB:.15,base:.2,pellets:6,col:'#ff9a40',flash:.1},
tesla:{name:'Arc Rifle',grid:["kkkkk......ttt...","cccccsymtmtmtmmek","cccccskmmmmmmmmk.","kkkkk.kmk..ttt...","......kk........."],muzzle:16,cd:.07,dmg:10,speed:720,life:.5,bloom:.03,maxB:.26,base:0,pellets:1,col:'#5aa8ff'},
rifle:{name:'Cascade Rifle',grid:["kkkkk......kddddk..........","cccccskwwwwkmmmmmmmmmmmmmdd","cccccskwwwwwwwmmmmkmmmmmmk.","kkkkk.kwk...kykk...........","......kk..................."],muzzle:27,cd:1.8,dmg:55,speed:1150,life:.9,bloom:0,maxB:0,base:0,pellets:1,col:'#fff0b0',flash:.13},
a9:{name:'9mm Rounds',grid:["......m.m","......y.y","......y.y","......k.k"],isAmmo:1,stack:60},
a45:{name:'.45 Rounds',grid:["......mmm","......yyy","......yyy","......yyy","......kkk"],isAmmo:1,stack:36},
shell:{name:'12-Gauge Shells',grid:["......rr.rr","......rr.rr","......rr.rr","......yy.yy"],isAmmo:1,stack:24},
cell:{name:'Arc Cells',grid:["......kmmk","......kttk","......kttk","......kttk","......kkkk"],isAmmo:1,stack:120},
hunt:{name:'Hunting Rifle',grid:["kkkkk"],muzzle:30,cd:1.9,dmg:140,speed:2100,life:1.5,bloom:0,maxB:0,base:0,pellets:1,col:'#ffd8a0',flash:.16,scope:1},
a300:{name:'.300 Hunting Rounds',grid:["......m..m","......m..m","......y..y","......y..y","......y..y","......k..k"],isAmmo:1,stack:24},
a75:{name:'7.5mm Rifle Rounds',grid:["......m.m.m","......y.y.y","......y.y.y","......y.y.y","......k.k.k"],isAmmo:1,stack:30},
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
//@ MAXHP 1qdv34k
const MAXHP=150,FUEL=2.5,LGT=[];
//@ HAND 15ti8a6
const HAND=["kkkkk.kk","cccccsss","cccccsss","kkkkk.kk"],MAXS=id=>id==='tonic'||id==='apple'?9:WEAP[id].stack||1,magOf=it=>it.mag??WEAP[it.id].mag;
//@ attOf wel5ti
function attOf(it){return it&&it.att||{}}
//@ GFC 3gsmf9
const GFC=new Map();
//@ DEB 3o18ht
const DEB=[],GCV=new Map();
//@ gunCanvas d58huu
function gunCanvas(gr){if(GCV.has(gr))return GCV.get(gr);const c=document.createElement('canvas');c.width=gr[0].length-6;c.height=gr.length;const x=c.getContext('2d');gr.forEach((row,y)=>[...row].forEach((ch,i)=>{if(i>=6&&ch!=='.')R(x,i-6,y,1,1,ACOL[ch])}));GCV.set(gr,c);return c}
//@ aimErr ne7lzr
function aimErr(Wp){if(!Wp||Wp.tonic)return 0;if(pl.ko>0)return .6;const mf=Wp.minF||.2;return((pl.spread||0)+Wp.acc*(mf+(1-mf)*pl.inst))*(pl.duck?.5:1)*(1-.7*(pl.ads||0))}
//@ ZO 1aqcq6z
let ZO=0;
//@ ATK wo9tfz
const ATK={jab:{d:.24,h:.4,r:25},cross:{d:.27,h:.42,r:26},body:{d:.26,h:.42,r:25},upper:{d:.44,h:.42,r:24},kick:{d:.42,h:.45,r:30},stomp:{d:.46,h:.5,r:22},khi:{d:.32,h:.42,r:38,kn:1},kmid:{d:.32,h:.42,r:38,kn:1},klo:{d:.34,h:.44,r:36,kn:1},kst:{d:.5,h:.5,r:26,kn:1}};
//@ atkTick 1m9c3fi
function atkTick(o,dt){const a=o.atk;if(!a)return;if(o.dead||o.ko>0||o===pl&&(pl.dying>0||pl.car||pl.ej||pl.plane)){o.atk=null;return}a.t+=dt;if(!a.done&&a.t>=a.w+a.d*ATK[a.k].h){a.done=1;ZO=dzOf(o);o===pl?landPl(a.k):landNpc(o,a.k);ZO=0}if(a.t>=a.w+a.d)o.atk=null}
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
//@ LASK 6rrm0s
const LASK=['violet','red','cyan','green','off'],LASL={violet:'V',red:'X',cyan:'T',green:'U'};
//@ gridFor 1exmrnf
function gridFor(it){if(!it)return HAND;const W=WEAP[it.id];if(W.isAmmo)return HAND;const G=W.grid.gun;if(!G||!W.mag)return W.grid;const a=attOf(it),lz=laserOf(it);if(!a.optic&&!a.muzzle&&!a.mag&&lz==='violet')return W.grid;
const key=[it.id,a.optic||'',a.muzzle||'',a.mag||'',lz].join('|');if(GFC.has(key))return GFC.get(key);const up=a.optic?3:0,dn=a.mag?2:0,w0=G.g[0].length,mz=a.muzzle==='sil'?6:a.muzzle==='comp'?3:0;
const rows=[];for(let i=0;i<up;i++)rows.push(Array(w0+mz).fill('.'));for(const r of G.g)rows.push([...r.padEnd(w0+mz,'.')]);for(let i=0;i<dn;i++)rows.push(Array(w0+mz).fill('.'));
const put=(x,y,art)=>art.forEach((r,j)=>[...r].forEach((ch,i)=>{if(ch!=='.'&&rows[y+j]&&x+i>=0&&x+i<w0+mz)rows[y+j][x+i]=ch}));
const m=[G.m[0]+mz,G.m[1]+up];if(a.muzzle==='sil')put(G.m[0]-1,m[1]-1,['AAAAAAA','DBBBBBD','AAAAAAA']);else if(a.muzzle==='comp')put(G.m[0]-1,m[1]-1,['AZAA','ABAC','AZAA']);
if(a.optic){let top=0;const cx=G.gx+(G.f?3:3);for(;top<rows.length&&(rows[top][cx]==='.'||rows[top][cx+2]==='.');top++);put(cx-2,Math.max(0,top-3),a.optic==='tele'?['AAAAAAAAA','ACBBBBBBT','.AA...AA.']:['AAAAAA','ACBBBT','..AA..'])}
if(a.mag){const f=G.f?G.f[0]-4:G.gx,y=up+(G.f?G.gy+1:G.g.length-1);put(f-1,y,['.AAAA.','AEEEEA','AEZZEA','.AAAA.'])}
if(lz!=='violet')for(const r of rows)for(let i=0;i<r.length;i++)if(r[i]==='V'){if(lz==='off'){r[i]='.';for(let k=1;k<4;k++)if(r[i-k]==='D')r[i-k]='.'}else r[i]=LASL[lz]}
const out=rows.map(r=>'......'+r.join(''));out.gun={gx:G.gx,gy:G.gy+up,f:G.f?[G.f[0],G.f[1]+up]:undefined,m,l:lz==='off'?undefined:[G.l[0],G.l[1]+up]};GFC.set(key,out);return out}
//@ TOPS 5a0hll
const TOPS=['shirt','jacket','neon','vest','suit'],TOPN=['SWEATER','JACKET','NEON SUIT','TECH VEST','SUIT'],TOPC=['#656565','#2a2e3a','#3a2a5a','#1e4a5a','#5a1e3a','#7a2a1e','#6a5a2a','#20382e','#a8acb8'];
//@ TRSC jvh80
const TRSC=['#2b2b2b','#1e2440','#3a2a44','#2a3a34','#4a3a2a','#5a5c68'],SHOEC=['#a6a6a6','#3a3a42','#ff3d7a','#38e8ff','#c8a030'],HATL=[null,'cap','beanie','hood','visor','phones'],HATLN=['NONE','CAP','BEANIE','HOOD','VISOR','HEADSET'];
//@ HAIRL 1k34050
const HAIRL=Object.keys(HAIRG),HAIRCL=Object.keys(HAIRC),NEONC=['#8045ff','#38e8ff','#ff3d9a','#54f08c','#ffb040','#ff3040'],FACEL=['NONE','STUBBLE','BEARD'];
//@ mkLook 9mghx6
function mkLook(i){const h=k=>hsh(i,k,91),hat=[null,null,null,null,'cap','beanie','hood','visor','phones',null][h(1)%10],nc=NEONC[h(2)%6];return lk({top:TOPS[h(3)%5],tc:TOPC[1+h(4)%8],coat:h(5)%5===0?1:0,tr:TRSC[h(6)%6],ol:'#0c0a1c',shoe:SHOEC[h(7)%5],hat,hatc:TOPC[1+h(8)%7],vis:nc,neon:nc,sk:h(9)%5,hs:HAIRL[h(10)%HAIRL.length],hc:HAIRCL[h(11)%HAIRCL.length],face:h(12)%6===0?'beard':h(12)%6===1?'stache':null,bare:h(13)%6===0?1:0,in:['#c8ccd8','#1a1c26',nc][h(14)%3]})}
//@ bloodPool 1i2oyo0
function bloodPool(o,tt,a){const S=shotOf(o),t0=S.q.thud+.15;if(tt<=t0)return;const sx=Math.round(o.x+shotX(o)-camX),sy=Math.round(o.y-camY),r=Math.min(20,4+(tt-t0)*2.4)|0;g.globalAlpha=.8*a;for(let dy=-1;dy<=1;dy++){const hw=Math.round(r*Math.sqrt(1-(dy/1.7)**2));R(g,sx+o.face*S.q.lie*S.q.pool-hw,sy-1+dy,hw*2+1,1,dy<0?'#7a1010':'#5a0808')}g.globalAlpha=1}
//@ thudCheck sbfi9f
function thudCheck(o,tt,at){const S=o.dead||o.dying>0?shotOf(o):null;if(tt>=(S?S.q.thud:at)&&!o.thud){o.thud=1;puff(o.x+(S?shotX(o)+o.face*S.q.lie*8:-o.face*8),o.y-2,9,'#8a88a0',55)}}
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
