// Copies of code that other apps own. Do not read or edit: `node apps/sync.mjs pull` renews them.
//@ hsh 14vzugp
function hsh(x,y,i=0){let h=(Math.imul(x|0,374761393)+Math.imul(y|0,668265263)+Math.imul(i+1,1442695041))>>>0;h=Math.imul(h^(h>>>13),1274126177);return (h^(h>>>16))>>>0}
//@ R 1ql21ib
const R=(c,x,y,w,h,col)=>{c.fillStyle=col;c.fillRect(x,y,w,h)};
//@ shade 1f5hpn7
function shade(hex,a){const n=parseInt(hex.slice(1),16),cl=v=>Math.max(0,Math.min(255,v));return '#'+((1<<24)|(cl((n>>16)+a)<<16)|(cl(((n>>8)&255)+a)<<8)|cl((n&255)+a)).toString(16).slice(1)}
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
//@ resetCiv xnhvkc
function resetCiv(v){for(let i=STN.length-1;i>=0;i--)if(STN[i].o===v)STN.splice(i,1);Object.assign(v,{x:v.ox,y:v.oy,hp:30,dead:false,dt:0,hurt:0,ko:0,panic:0,thud:0,slow:0,angry:0,flee:0,fgt:0,sc:null,cow:0,atk:null,kb:0})}
//@ ZM 1vth1ee
const ZM={head:2,body:1,legs:.3};
//@ zoneOf 2b67b0
function zoneOf(o,bx,by){if(o.ko>0){const d=(bx-o.x)*-o.face;return d>5?'head':d<-3?'legs':'body'}const drop=o.slide>0?11:o.duck||o.cover?8:0;return by<o.y-23+drop?'head':by>=o.y-13+drop*.6?'legs':'body'}
//@ hitCop 1qoj50s
function hitCop(c,b,crr=.1){if(c.hu)huAnger(c);else if(c.cg){castleW=18;for(const o of CG)if(!o.dead&&Math.abs(o.x-c.x)<520)o.hostile=true}else if(!c.bandit&&(!c.civ||t-HLD<1||witness(c)))crime(c.civ?6:9,24);if(b.vx!==undefined)c.hb={h:c.y-b.y,vx:b.vx,vy:b.vy,t};const z=zoneOf(c,b.x,b.y),cr=Math.random()<crr,dm=Math.max(1,Math.round((b.dmg||10)*(cr?2:1)*ZM[z]));c.hp-=dm;c.hurt=.15;if(z==='legs')c.slow=5;TX.push({x:c.x+6,y:c.y-39,s:'-'+dm,l:.8,c:z==='head'?'#ff6040':z==='legs'?'#c0b090':'#ffe0a0'});if(cr)TX.push({x:c.x,y:c.y-44,s:c.hp>0?'CRITICAL KO!':'CRIT!',l:1.2,c:'#ffd040'});if(cr&&c.hp>0){c.ko=2;c.thud=0}for(let k=0;k<5;k++)P.push({x:b.x,y:b.y,vx:(Math.random()-.5)*70,vy:-30-Math.random()*50,g:320,l:.5,m:.5,s0:2,s1:2,c:'#a01818',a:1});
if(!c.cg)for(const o of COPS)if(!o.dead&&Math.abs(o.x-c.x)<(o.sn||c.sn?480:260)){if(!o.hostile)o.cd=.35+Math.random()*1;o.hostile=true}
if(c.hp<=0){if(!c.cg&&!c.bandit){c.mur=1;c.found=0;if(!c.civ||t-HLD<1||witness(c))crime(c.civ?9:15)}c.dead=true;c.dt=0;c.thud=0;c.ko=0;dropDebris(c,null,c.civ?0:(c.hu?WEAP.hunt.grid:c.sn?WEAP.rifle.grid:WEAP.pistol.grid),29);c.hostile=false;c.ang=0}}
//@ spark otwovv
function spark(x,y,vx,vy,l){P.push({x,y,vx,vy,g:560,l,m:l,s0:1,s1:1,c:'#ff8a30',a:1,add:1,sk:1})}
//@ puff 1lgx0rq
function puff(x,y,n,col,sp){for(let i=0;i<n;i++)P.push({x,y,vx:(Math.random()-.5)*sp,vy:(Math.random()-.5)*sp-8,g:0,l:.5+Math.random()*.4,m:.9,s0:2,s1:4,c:col,a:.8})}
//@ GC iom9dw
const GC={};
//@ gspr 1idjy8x
function gspr(col){if(GC[col])return GC[col];const c=document.createElement('canvas');c.width=c.height=64;const x=c.getContext('2d'),gr=x.createRadialGradient(32,32,0,32,32,32);gr.addColorStop(0,col);gr.addColorStop(.3,col+'99');gr.addColorStop(.65,col+'2a');gr.addColorStop(1,col+'00');x.fillStyle=gr;x.fillRect(0,0,64,64);return GC[col]=c}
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
//@ MAXHP+1 1qzw445
COPS.forEach(c=>{if(c.sn)c.grid=WEAP.rifle.grid});
//@ HB 154agxl
let HB=[{id:'pistol',n:1},{id:'a9',n:36},{id:'rod',n:1},null,null,null,null,null,null],CS=[{id:'revolver',n:1},{id:'shotgun',n:1},{id:'tesla',n:1},{id:'rifle',n:1},{id:'pistol',n:1},{id:'a45',n:36},{id:'shell',n:24},{id:'cell',n:120},{id:'a75',n:20},{id:'a9',n:60},{id:'tonic',n:9},null,null,null,null],wantReload=false,held=null,sel=0,chestOpen=false,prevFire=false,prevLB=false,prevRB=false,prevPA=false,prevPB=false;
//@ HB+1 1atzu3f
Object.assign(WEAP,{sand:{name:'Sandwich',grid:[".......ppppp.","......ppppppp","......ggrggrg","......yyyyyyy","......ppppppp"],tonic:1,heal:40,stack:6},chips:{name:'Paprika Chips',grid:["......rrrrr","......ryyyr","......rrrrr","......ryryr","......rrrrr"],tonic:1,heal:15,stack:9},nrg:{name:'Volt Drink',grid:[".......mmm","......ttttt","......tyytt","......ttyyt","......ttttt",".......mmm"],tonic:1,heal:30,stack:6},cafe:{name:'Coffee',grid:["......uuuuu.","......uuuuuu","......ubbu.u","......uuuuu.",".......uuu.."],tonic:1,heal:15,stack:6},gcan:{name:'Gas Can',grid:[".......kkk..",".......k.kyy","......rrrrry","......rrkrr.","......rkrkr.","......rrkrr.","......rrrrr."],tonic:1,gcan:1,heal:0,stack:3}});
//@ HAND 15ti8a6
const HAND=["kkkkk.kk","cccccsss","cccccsss","kkkkk.kk"],MAXS=id=>id==='tonic'||id==='apple'?9:WEAP[id].stack||1,magOf=it=>it.mag??WEAP[it.id].mag;
//@ HAND+1 9emar6
CIV.forEach(v=>v.grid=HAND);
//@ HAND+2 11uy3v9
KEEP.forEach(v=>v.grid=HAND);
//@ GTR 16r2q7l
const GTR=[{name:'Common',col:'#b4b8c4',dmg:1,spr:1,rel:1,odds:50},
{name:'Uncommon',col:'#3ddc5a',dmg:1.12,spr:.92,rel:.94,odds:27},
{name:'Rare',col:'#3f8cff',dmg:1.25,spr:.84,rel:.88,odds:14},
{name:'Epic',col:'#b04cff',dmg:1.4,spr:.76,rel:.8,odds:7},
{name:'Legendary',col:'#ffc02e',dmg:1.6,spr:.68,rel:.7,odds:2}];
//@ isGun p5dozg
const isGun=it=>!!(it&&WEAP[it.id].mag);
//@ tierOf 2cq32n
const tierOf=it=>it&&it.tier||0;
//@ attOf wel5ti
function attOf(it){return it&&it.att||{}}
//@ attMods 1c7v9z7
function attMods(it){const a=attOf(it),k=GTR[tierOf(it)];return{dmg:k.dmg,rel:k.rel,spr:k.spr*(a.muzzle==='comp'?.6:1)*(laserOf(it)==='off'?1:.75),sil:a.muzzle==='sil',mz:a.muzzle==='sil'?4:a.muzzle==='comp'?2:0}}
//@ magCap zs2hfx
function magCap(it){const W=WEAP[it.id];return W.mag?Math.round(W.mag*(attOf(it).mag?1.5:1)):0}
//@ GFC 3gsmf9
const GFC=new Map();
//@ reserveOf 17key69
function reserveOf(type){if(SET.dev)return Infinity;let n=0;for(const q of HB)if(q&&q.id===type)n+=q.n;return n}
//@ startReload 17vs2m2
function startReload(){const cur=HB[sel],Wp=cur&&WEAP[cur.id];if(!Wp||!Wp.mag||pl.reloading>0||pl.dying>0||cur.jam)return;if(magOf(cur)>=magCap(cur))return;
if(reserveOf(Wp.ammo)<=0){msg='No '+WEAP[Wp.ammo].name;msgT=1.2;return}pl.reloading=pl.relMax=Wp.reload*attMods(cur).rel;pl.relSlot=sel}
//@ finishReload 1boob00
function finishReload(){const cur=HB[sel],Wp=WEAP[cur.id];let need=magCap(cur)-magOf(cur);for(let i=0;i<HB.length&&need>0;i++){const q=HB[i];if(q&&q.id===Wp.ammo){const k=Math.min(need,q.n);q.n-=k;need-=k;cur.mag=magOf(cur)+k;if(q.n<=0)HB[i]=null}}puff(pl.x+pl.face*6,pl.y-12,3,'#c8c0b8',20)}
//@ DEB 3o18ht
const DEB=[],GCV=new Map();
//@ gunCanvas d58huu
function gunCanvas(gr){if(GCV.has(gr))return GCV.get(gr);const c=document.createElement('canvas');c.width=gr[0].length-6;c.height=gr.length;const x=c.getContext('2d');gr.forEach((row,y)=>[...row].forEach((ch,i)=>{if(i>=6&&ch!=='.')R(x,i-6,y,1,1,ACOL[ch])}));GCV.set(gr,c);return c}
//@ ln 14xpiuv
function ln(x0,y0,x1,y1,col){const n=Math.max(1,Math.ceil(Math.max(Math.abs(x1-x0),Math.abs(y1-y0))));for(let i=0;i<=n;i++)R(g,Math.round(x0+(x1-x0)*i/n),Math.round(y0+(y1-y0)*i/n),1,1,col)}
//@ aimErr ne7lzr
function aimErr(Wp){if(!Wp||Wp.tonic)return 0;if(pl.ko>0)return .6;const mf=Wp.minF||.2;return((pl.spread||0)+Wp.acc*(mf+(1-mf)*pl.inst))*(pl.duck?.5:1)*(1-.7*(pl.ads||0))}
//@ RACK+1 ja793s
for(const id of ['rifle','shotgun']){const i=CS.findIndex(q=>q&&q.id===id);if(i>=0)CS[i]=null}
//@ aptLights+1 1m0z5t2
Object.assign(WEAP,{grill:{name:'Grilled Fish',grid:["........kkkk.","......kkppppk","......kpwpwpk","......kkppppk","........kkkk."],tonic:1,heal:45,stack:6},
soup:{name:'Fish Soup',grid:["......u.u.u.","......kkkkkk","......kqqqqk","......kkqqkk",".......kkkk."],tonic:1,heal:80,stack:4},
tart:{name:'Apple Tart',grid:["......kkkkkkk","......kryrryk","......kpppppk",".......kkkkk."],tonic:1,heal:60,stack:4}});
//@ DRW 1xf0h5b
let DRW=0;
//@ KPH q55q1c
const KPH=.45,SBW=88,SBPX=()=>HUDC.width-100,SBPY=()=>HUDC.height-105;
//@ ZO 1aqcq6z
let ZO=0;
//@ PH 3wcbr6
let PH=0,HZ={x:0,s:0},HREP=0,HCLR=-1e9,HSH=0,HSEEN=0,DSP=0,PREQ=null,PTR=16,LSEC=0,FOL=null,WAVES=0;
//@ GAME t2q72l
const GAME=[],BAGG=[],GMK={hare:{hp:18,v:18,n:'HARE',run:235,hw:6,h:8,hx:5,hy:7,hr:3},fox:{hp:45,v:70,n:'FOX',run:205,hw:10,h:11,hx:11,hy:10,hr:4},deer:{hp:90,v:55,n:'DEER',run:190,hw:12,h:21,hx:14,hy:26,hr:6},stag:{hp:150,v:110,n:'STAG',run:180,hw:14,h:25,hx:16,hy:32,hr:7},
boar:{hp:210,v:80,n:'BOAR',run:235,hw:13,h:16,hx:13,hy:9,hr:6,dmg:46,pass:1,eye:'#ff4030'},wolf:{hp:180,v:160,n:'WOLF',run:265,hw:15,h:18,hx:17,hy:18,hr:6,dmg:52,pass:1,eye:'#ffc040'},bear:{hp:420,v:320,n:'BEAR',run:220,hw:22,h:27,hx:22,hy:19,hr:8,dmg:88,pass:2,eye:'#ff9a30'},hollow:{hp:780,v:900,n:'THE HOLLOW',run:230,hw:11,h:52,hx:9,hy:53,hr:8,dmg:105,pass:2,eye:'#58f0ff'}};
//@ GUNT jwin2t
let GUNT=99,GUNX=0,CRT=0,RFT=3;
//@ crowdTick+1 hmamgk
Object.assign(WEAP,{knife:{name:'Edge Knife',grid:["kkkkk.......","cccccswwkeee","cccccswwkmm.","kkkkk......."],knife:1,cd:.75}});
//@ crowdTick+3 4ltxh7
{const i=HB.indexOf(null);if(i>=0)HB[i]={id:'knife',n:1}}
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
//@ GUNART+3 1u178zu
GFC.clear();
//@ LASERS p4crh9
const LASERS={lviolet:['#4200c7','#5500ff','#8c00ff','#8045ff','#bd2ded','#d072ed'],lred:['#7a0018','#c80028','#ff1838','#ff4058','#ff6a70','#ff9a90'],lcyan:['#005a8c','#0090d0','#00c8ff','#38e8ff','#80f0ff','#b8f8ff'],lamber:['#7a2a00','#c84a00','#ff7a10','#ff9a40','#ffb870','#ffd8a0'],lgreen:['#00602a','#00a040','#10e060','#48ff88','#90ffb0','#c0ffd0']};
//@ gunSpec sapxv6
function gunSpec(rows){if(rows.spec)return rows.spec;const G=rows.gun||{gx:0,gy:1,m:[6,1]},c=gunCanvas(rows);return rows.spec={c,gx:G.gx,gy:G.gy,fx:G.f?G.f[0]:undefined,fy:G.f?G.f[1]:undefined,mx:G.m[0],my:G.m[1],lx:G.l?G.l[0]:undefined,ly:G.l?G.l[1]:undefined}}
//@ gunSpec+1 1qzw445
COPS.forEach(c=>{if(c.sn)c.grid=WEAP.rifle.grid});
//@ gunSpec+2 dbmxcu
CG.forEach(c=>{if(c.sn)c.grid=WEAP.rifle.grid});
//@ LASK 6rrm0s
const LASK=['violet','red','cyan','green','off'],LASL={violet:'V',red:'X',cyan:'T',green:'U'};
//@ LASK+1 1dixes1
ACOL.X='#ff2040';
//@ LASK+2 msfge
ACOL.U='#30ff70';
//@ laserOf 1h0zvv0
const laserOf=it=>it&&WEAP[it.id].mag?(attOf(it).laser||'off'):'off';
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
//@ saveLook+1 1lpv7fy
buildLook();
//@ mkLook 9mghx6
function mkLook(i){const h=k=>hsh(i,k,91),hat=[null,null,null,null,'cap','beanie','hood','visor','phones',null][h(1)%10],nc=NEONC[h(2)%6];return lk({top:TOPS[h(3)%5],tc:TOPC[1+h(4)%8],coat:h(5)%5===0?1:0,tr:TRSC[h(6)%6],ol:'#0c0a1c',shoe:SHOEC[h(7)%5],hat,hatc:TOPC[1+h(8)%7],vis:nc,neon:nc,sk:h(9)%5,hs:HAIRL[h(10)%HAIRL.length],hc:HAIRCL[h(11)%HAIRCL.length],face:h(12)%6===0?'beard':h(12)%6===1?'stache':null,bare:h(13)%6===0?1:0,in:['#c8ccd8','#1a1c26',nc][h(14)%3]})}
//@ LKCOP+2 18zoykt
KEEP.forEach((v,i)=>{v.L=Object.assign(mkLook(i+200),{coat:0,top:['vest','suit','neon'][i%3]});v.hat=null});
//@ rebelLook k9uy75
function rebelLook(i){const h=k=>hsh(i,k,677);return lk({top:'flight',tc:['#7a4a2c','#5c5a34','#8a5a30','#4a5a5c','#6a3a2c'][i%5],in:['#e8d8b8','#d0c0a0','#c8b490'][h(1)%3],neon:'#ff8a2a',tr:['#4a4030','#3c4034','#4a3a34'][h(2)%3],ol:'#120c08',shoe:'#5a3c28',hat:'flyer',hatc:['#6a4028','#4c3a2c','#7a5030','#54442e'][i%4],vis:['#ff9a30','#ffc860','#ff7a30'][i%3],sk:[1,3,0,4,2][i%5],hs:['messy','buzz','bob'][h(4)%3],hc:['brown','silver','red','black'][i*3%4],face:[null,'beard',null,'stache'][i%4]})}
//@ heldGun y1i122
const heldGun=(o,gr)=>gr&&gr!==HAND?gunSpec(gr):null;
//@ drawCiv 1h2v7dk
function drawCiv(v){if(v.dead){const a=v.dt>26?Math.max(0,(30-v.dt)/4):1;bloodPool(v,v.dt,a);drawRig(v,v.L,{noArm:1,a});thudCheck(v,v.dt,.4);return}if(v.hurt>0&&(t*24|0)%2){easePose(v);return}drawRig(v,v.L);if(v.ko>0)stars(v)}
//@ drawJetpack zwpht4
function drawJetpack(){const f=pl.face,on=(pl.fuel??FUEL)>0,x=Math.round(pl.x-camX),y=Math.round(pl.y-camY),sp=pl.jwing=(pl.jwing??0)+((on?.45:1)-(pl.jwing??0))*.12,fl=on?0:Math.sin(t*4)*1.5;
const tri=(ax,ay,bx,by,cx2,cy2,c1,c2)=>{const y0=Math.ceil(Math.min(ay,by,cy2)),y1=Math.floor(Math.max(ay,by,cy2));for(let yy=y0;yy<=y1;yy++){let lo=1e9,hi=-1e9;for(const [px,py,qx,qy] of [[ax,ay,bx,by],[bx,by,cx2,cy2],[cx2,cy2,ax,ay]]){if(py===qy||yy<Math.min(py,qy)||yy>Math.max(py,qy))continue;const xx=px+(qx-px)*(yy-py)/(qy-py);lo=Math.min(lo,xx);hi=Math.max(hi,xx)}if(hi<lo)continue;lo=Math.round(lo);hi=Math.round(hi);const X0=f>0?x+lo:x-hi;R(g,X0,y+yy,hi-lo+1,1,yy%4===0?c2:c1)}};
const tip=-10-24*sp,ty=-30-8*sp+fl;
for(const far of [1,0]){const ox=far?4:0,oy=far?-2:0;tri(-4+ox,-24+oy,tip+ox,ty+oy,-9+ox,-13+oy,far?'#141722':'#20242f',far?'#0e1018':'#161924');ln(x+f*(-4+ox),y-24+oy,x+f*(tip+ox),y+ty+oy,far?'#4a28a0':'#8045ff');ln(x+f*(tip+ox),y+ty+oy,x+f*(-9+ox),y-13+oy,'#0a0b12')}
const bx=f>0?x-11:x+4;R(g,bx,y-24,7,12,'#0c0d14');R(g,bx+1,y-23,5,10,'#3a3d48');R(g,bx+1,y-23,4,1,'#6c7080');R(g,bx+1,y-19,4,1,'#8045ff');R(g,bx+2,y-16,2,1,'#38e8ff');R(g,bx-1,y-13,3,3,'#1a1c26');R(g,bx+5,y-13,3,3,'#1a1c26')}
//@ jetSparks l6242u
function jetSparks(x,y,a,vx,vy,n){for(let i=0;i<n;i++){const v=170+Math.random()*190,b=a+(Math.random()-.5)*.3;P.push({x,y,vx:Math.cos(b)*v+vx*.3,vy:Math.sin(b)*v+vy*.3,g:0,l:.06+Math.random()*.16,m:.22,s0:1,s1:1,c:['#ffffff','#9ae8ff','#7a8cff','#b06aff'][Math.random()*4|0],a:1,add:1})}if(Math.random()<.35)P.push({x:x+Math.cos(a)*22,y:y+Math.sin(a)*22,vx:Math.cos(a)*50+(Math.random()-.5)*20,vy:Math.sin(a)*50,g:-6,l:.7,m:.7,s0:2,s1:6,c:'#5a5a78',a:.22})}
