// The guns code of the game, taken out of geneva/index.html by apps/sync.mjs. Edit the pieces here; keep the "//@" lines as they are.
//@ coverHit 1g6356i
function coverHit(b){ricochet(b,0,[-Math.sign(b.vx)||1,0]);for(let i=0;i<4;i++)P.push({x:b.x,y:b.y,vx:-Math.sign(b.vx)*(20+Math.random()*70),vy:-30-Math.random()*60,g:380,l:.4,m:.4,s0:1,s1:1,c:i%2?'#6a6c92':'#3c3d56',a:1})}
//@ losBlocked 1fqa3ls
function losBlocked(c){if(!palVis(c))return true;const x0=c.x,y0=c.y-21,x1=pl.x,y1=pl.y-(pl.duck?14:29),n=Math.ceil(Math.hypot(x1-x0,y1-y0)/6);for(let i=1;i<n;i++){const k=i/n,qx=x0+(x1-x0)*k,qy=y0+(y1-y0)*k;if(losT(Math.floor(qx/T),Math.floor(qy/T)))return true}return boxBlocks(c)||carBlocks(c)}
//@ ZM 1vth1ee
const ZM={head:2,body:1,legs:.3};
//@ zoneOf 2b67b0
function zoneOf(o,bx,by){if(o.ko>0){const d=(bx-o.x)*-o.face;return d>5?'head':d<-3?'legs':'body'}const drop=o.slide>0?11:o.duck||o.cover?8:0;return by<o.y-23+drop?'head':by>=o.y-13+drop*.6?'legs':'body'}
//@ hitCop 1tiui62
function hitCop(c,b,crr=.1){if(c.hu)huAnger(c);else if(c.cg){castleW=18;for(const o of CG)if(!o.dead&&Math.abs(o.x-c.x)<520)o.hostile=true}else if(!c.bandit&&(!c.civ||t-HLD<1||witness(c)))crime(c.civ?6:9,24);const z=zoneOf(c,b.x,b.y),cr=Math.random()<crr,dm=Math.max(1,Math.round((b.dmg||10)*(cr?2:1)*ZM[z]));c.hp-=dm;c.hurt=.15;if(z==='legs')c.slow=5;TX.push({x:c.x+6,y:c.y-39,s:'-'+dm,l:.8,c:z==='head'?'#ff6040':z==='legs'?'#c0b090':'#ffe0a0'});if(cr)TX.push({x:c.x,y:c.y-44,s:c.hp>0?'CRITICAL KO!':'CRIT!',l:1.2,c:'#ffd040'});if(cr&&c.hp>0){c.ko=2;c.thud=0}for(let k=0;k<5;k++)P.push({x:b.x,y:b.y,vx:(Math.random()-.5)*70,vy:-30-Math.random()*50,g:320,l:.5,m:.5,s0:2,s1:2,c:'#a01818',a:1});
if(!c.cg)for(const o of COPS)if(!o.dead&&Math.abs(o.x-c.x)<(o.sn||c.sn?480:260)){if(!o.hostile)o.cd=.35+Math.random()*1;o.hostile=true}
if(c.hp<=0){if(!c.cg&&!c.bandit){c.mur=1;c.found=0;if(!c.civ||t-HLD<1||witness(c))crime(c.civ?9:15)}c.dead=true;c.dt=0;c.thud=0;c.ko=0;dropDebris(c,null,c.civ?0:(c.hu?WEAP.hunt.grid:c.sn?WEAP.rifle.grid:WEAP.pistol.grid),29);c.hostile=false;c.ang=0}}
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
//@ bulWater 1kuq933
function bulWater(b,dt){if(tAt(b.x,b.y)!==3)return false;
if(!b.uw){b.uw=1;b.sp0=Math.hypot(b.vx,b.vy)||1;b.d0=b.dmg||10;const top=waterTop(b.x,b.y);if(b.y-top<24){splash(b.x,top,.22);for(let i=0;i<5;i++)BUBS.push({x:b.x+(Math.random()-.5)*4,y:top+2+Math.random()*8,r:.6+Math.random()*1.4,vy:-12-Math.random()*14,ph:Math.random()*6,l:2})}}
const k=Math.exp(-6.5*dt*BSP);b.vx*=k;b.vy=b.vy*k+26*dt*BSP;const sp=Math.hypot(b.vx,b.vy);b.dmg=Math.max(1,Math.round(b.d0*Math.min(1,sp/b.sp0)));
if(Math.random()<dt*BSP*110)BUBS.push({x:b.x+(Math.random()-.5)*2,y:b.y+(Math.random()-.5)*2,r:.4+Math.random()*.9,vy:-8-Math.random()*12,ph:Math.random()*6,l:1.4+Math.random()});
if(sp<38){for(let i=0;i<4;i++)BUBS.push({x:b.x+(Math.random()-.5)*3,y:b.y,r:.5+Math.random(),vy:-10-Math.random()*10,ph:Math.random()*6,l:2});return true}return false}
//@ flashInit 1k4lnic
function flashInit(f){f.m=f.l=clamp(f.l,.05,.1);f.pw=f.pw||(f.l>.09?1.5:1);f.sp=f.sp||620;f.sd=Math.random()*1e4|0;f.as=f.as||[f.a];const n=Math.round(3+f.pw*4);for(let i=0;i<n;i++){const a=f.as[i%f.as.length]+(Math.random()+Math.random()-1)*.22,v=(130+Math.random()*330)*(.6+f.pw*.4);spark(f.x,f.y,Math.cos(a)*v+(f.vx||0),Math.sin(a)*v+(f.vy||0),.04+Math.random()*.13)}
for(let i=0;i<2+f.pw;i++){const v=16+Math.random()*44;P.push({x:f.x+Math.cos(f.a)*4,y:f.y+Math.sin(f.a)*4,vx:Math.cos(f.a)*v+(f.vx||0)*.6+(Math.random()-.5)*8,vy:Math.sin(f.a)*v+(f.vy||0)*.6-6-Math.random()*8,g:-10,l:.35+Math.random()*.4,m:.75,s0:1,s1:4,c:'#9a94a4',a:.2})}}
//@ flame 607xq4
function flame(x,y,a,L,W,tail,sd,al){const c=Math.cos(a),s2=Math.sin(a);g.globalCompositeOperation='source-over';for(let d=Math.floor(tail);d<L;d++){if(tAt(x+c*d+camX,y+s2*d+camY)===1)break;const u=d/L,w=W*Math.pow(Math.sin(Math.PI*Math.pow(clamp(u*.94+.05,0,1),.62)),.85)*(.72+(hsh(d>>1,sd)%60)/100),h=Math.round(w);
for(let q=-h;q<=h;q++){const e=Math.abs(q)/(w+.6),z=e*.75+u*.8;g.globalAlpha=al*(1-u*.45);R(g,Math.round(x+c*d-s2*q),Math.round(y+s2*d+c*q),1,1,z<.24?'#fff6e8':z<.46?'#ffc68a':z<.76?'#ff9640':z<1.08?'#ff6e1c':'#cc420e')}}g.globalAlpha=1;g.globalCompositeOperation='lighter'}
//@ drawFlash owcl5s
function drawFlash(f,x,y){const m=f.m||.07,k=clamp(f.l/m,0,1),age=m-f.l,pw=f.pw||1,LM=13+pw*11,L=Math.min(LM,7+f.sp*BSP*age*.5+LM*.45),tail=k<.6?L*(1-k/.6)*.75:0,W=(1.1+pw*1.05)*(.55+.45*k),c=Math.cos(f.a),s2=Math.sin(f.a),sd=(f.sd||1)+(age*60|0)*17,al=Math.min(1,k*1.7);
glow(x+c*L*.5,y+s2*L*.5,20+pw*17,'#ff5e14',.5*k);
const A=f.as||[f.a];if(A.length>1)for(const q of A)flame(x,y,q,L*(.75+(hsh(q*99|0,sd)%30)/100),W*.5,tail,sd,al);else flame(x,y,f.a,L,W,tail,sd,al);
if(k>.45)for(const q of [-1,1])flame(x,y,f.a+q*1.15,2+pw*3.2,.9,0,sd+q,al*.8);
if(k>.5)glow(x+c*2,y+s2*2,3+pw,'#ffd0a0',.6*k)}
//@ drawTracer 1acrobe
function drawTracer(b){const sp=Math.hypot(b.vx,b.vy)||1,ux=b.vx/sp,uy=b.vy/sp,L=b.uw?Math.max(2,Math.min(10,sp*BSP*.012)):Math.min(30,Math.max(12,sp*BSP*.016)),x=b.x-camX,y=b.y+(b.dz||0)-camY;
if(!b.uw){glow(x,y,4,'#ff8a30',.6);glow(x-ux*6,y-uy*6,7,'#ff6a18',.22)}
for(let s2=0;s2<L;s2++){const k=s2/L;g.globalAlpha=1-k*.85;R(g,Math.round(x-ux*s2),Math.round(y-uy*s2),1,1,TRC[Math.min(7,Math.floor(k*8))])}g.globalAlpha=1;R(g,Math.round(x)-1,Math.round(y),2,1,'#ffffff')}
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
//@ HAND 15ti8a6
const HAND=["kkkkk.kk","cccccsss","cccccsss","kkkkk.kk"],MAXS=id=>id==='tonic'||id==='apple'?9:WEAP[id].stack||1,magOf=it=>it.mag??WEAP[it.id].mag;
//@ npcDmg nha0zf
function npcDmg(c,dm,x,y){if(c.dead)return;c.hp-=dm;c.hurt=.15;TX.push({x:c.x+6,y:c.y-39,s:'-'+dm,l:.8,c:'#ffe0a0'});for(let k=0;k<4;k++)P.push({x,y,vx:(Math.random()-.5)*70,vy:-30-Math.random()*50,g:320,l:.5,m:.5,s0:2,s1:2,c:'#a01818',a:1});
if(c.hp<=0){c.dead=true;c.dt=0;c.thud=0;c.ko=0;dropDebris(c,null,c.sn?WEAP.rifle.grid:WEAP.pistol.grid,29);c.hostile=false;c.ang=0}}
//@ ATT wt3ifk
const ATT={scope:{slot:'optic',name:'Optic Scope',desc:'view x1.4',price:40,zoom:1.4},tele:{slot:'optic',name:'Telescopic Sight',desc:'view x1.8',price:90,zoom:1.8},
comp:{slot:'muzzle',name:'Compensator',desc:'-40% spread',price:45},sil:{slot:'muzzle',name:'Silencer',desc:'quiet shots',price:60},drum:{slot:'mag',name:'Drum Magazine',desc:'+50% rounds',price:50}};
//@ ATTO k5gkr4
const ATTO=['laser','scope','tele','comp','sil','drum'];
//@ attOf wel5ti
function attOf(it){return it&&it.att||{}}
//@ attMods w6y0n3
function attMods(it){const a=attOf(it);return{spr:(a.muzzle==='comp'?.6:1)*(laserOf(it)==='off'?1:.75),sil:a.muzzle==='sil',mz:a.muzzle==='sil'?4:a.muzzle==='comp'?2:0}}
//@ magCap zs2hfx
function magCap(it){const W=WEAP[it.id];return W.mag?Math.round(W.mag*(attOf(it).mag?1.5:1)):0}
//@ GFC 3gsmf9
const GFC=new Map();
//@ WSX 160wvr0
const WSX=VW/2-160;
//@ wsGuns o3rgcq
function wsGuns(){const a=[];HB.forEach((q,i)=>{if(q&&WEAP[q.id].mag)a.push(i)});return a}
//@ nearBench h6izrz
const nearBench=()=>inside===HWS&&Math.abs(pl.x-(HWS.x*T+157))<26&&Math.abs(pl.y-GY*T)<3||inside&&inside===VANR&&Math.abs(pl.x-(VANR.x*T+120))<19||inside===APT&&Math.abs(pl.x-(APX*T+257))<20&&Math.abs(pl.y-APFY)<3;
//@ openWS 146jj0a
function openWS(sh){wsShop=sh||null;wsOpen=true;mdown=false;const gs=wsGuns();wsSel=gs.includes(sel)?sel:(gs.length?gs[0]:-1)}
//@ wsHit 1650fwl
function wsHit(x,y){const gs=wsGuns();for(let j=0;j<gs.length;j++){const bx=WSX+10+j*28;if(x>=bx&&x<bx+26&&y>=32&&y<58)return{gun:gs[j]}}
for(let i=0;i<ATTO.length;i++){const ry=82+i*15;if(y>=ry&&y<ry+14&&x>=WSX+250&&x<WSX+312)return{att:ATTO[i]}}
if(x>=VW/2-34&&x<VW/2+34&&y>=186&&y<200)return 'close';return null}
//@ wsClick 1m3zp0a
function wsClick(h){if(!h)return;if(h==='close'){wsClose();return}if(h.gun!==undefined){wsSel=h.gun;return}
const it=HB[wsSel];if(!it||!WEAP[it.id].mag){msg='Pick a gun first';msgT=1.2;return}if(h.att==='laser'&&attOf(it).laser){it.att=Object.assign({},it.att,{laser:LASK[(LASK.indexOf(laserOf(it))+1)%LASK.length]});msg='Laser: '+laserOf(it);msgT=1;return}if(h.att==='laser'){if(!wsShop){msg='Only a gunsmith sells and fits lasers';msgT=2;return}if(gold<ATT.laser.price){msg='Not enough gold';msgT=1.2;return}gold-=ATT.laser.price;it.att=Object.assign({},it.att,{laser:'red'});msg='Laser fitted. Click it again to change the color';msgT=2.4;return}const A=ATT[h.att];
if(attOf(it)[A.slot]===h.att){it.att=Object.assign({},it.att);delete it.att[A.slot];it.mag=Math.min(magOf(it),magCap(it));msg='Removed '+A.name;msgT=1.2;return}
if(gold<A.price){msg='Not enough gold';msgT=1.2;return}gold-=A.price;it.att=Object.assign({},it.att,{[A.slot]:h.att});msg='Fitted '+A.name;msgT=1.6;puff(pl.x,pl.y-18,5,'#ffd070',40)}
//@ drawGrid 12hgl8y
function drawGrid(gr,x,y,s){for(let gy=0;gy<gr.length;gy++)for(let gx=6;gx<gr[gy].length;gx++){const ch=gr[gy][gx];if(ch!=='.')R(g,x+(gx-6)*s,y+gy*s,s,s,ACOL[ch])}}
//@ drawWS xuehp4
function drawWS(){g.globalAlpha=.6;R(g,0,0,VW,VH,'#000');g.globalAlpha=1;panel(WSX,14,320,192);txt(wsShop?'GUNSMITH · ATTACHMENTS':'WORKBENCH',WSX+10,20,'#8ff0ff');txt(goldTxt(),WSX+310,20,'#ffd040','right');
const hv=wsHit(mx,my),gs=wsGuns(),it=HB[wsSel];
if(!gs.length)txt('No guns in your bag',VW/2,40,'#a4a8d8','center');
gs.forEach((i,j)=>{const bx=WSX+10+j*28;slotDraw(bx,32,HB[i],hv&&hv.gun===i);if(i===wsSel){R(g,bx,32,26,1,'#38e8ff');R(g,bx,57,26,1,'#38e8ff');R(g,bx,32,1,26,'#38e8ff');R(g,bx+25,32,1,26,'#38e8ff')}});
if(it&&WEAP[it.id].mag){txt(WEAP[it.id].name,WSX+10,66,'#e6ecff');const gr=gridFor(it);drawGrid(gr,WSX+312-(gr[0].length-6)*2,62,2)}
ATTO.forEach((id,i)=>{const A=ATT[id],ry=82+i*15,fit=it&&attOf(it)[A.slot]===id,hb=hv&&hv.att===id;R(g,WSX+8,ry,304,14,'#141826');R(g,WSX+8,ry,2,14,A.slot==='laser'?LASERS['l'+(laserOf(it)==='off'?'red':laserOf(it))][3]:A.slot==='optic'?'#5aa8ff':A.slot==='muzzle'?'#9b9db7':'#38e8ff');
txt(A.name,WSX+14,ry+3,fit?'#72efd5':'#e6ecff');txt(A.desc,WSX+152,ry+3,'#a4a8d8');if(id==='laser'){R(g,WSX+250,ry,62,14,hb?'#5a3cb0':'#2c2358');{const own=it&&attOf(it).laser;txt(own?laserOf(it)==='off'?'Off':laserOf(it):wsShop?ATT.laser.price+'g':'Gunsmith',WSX+281,ry+3,own?'#e0d0ff':wsShop?gold>=ATT.laser.price?'#ffd040':'#474a70':'#6a6e98','center')}return}R(g,WSX+250,ry,62,14,hb?(fit?'#3e2d65':'#4a3aa0'):(fit?'#231a39':'#232050'));txt(fit?'Remove':A.price+'g',WSX+281,ry+3,fit?'#faa5d2':gold>=A.price?'#ffd040':'#474a70','center')});
txt('one optic, muzzle and mag per gun',VW/2,176,'#7a80b0','center');R(g,VW/2-34,186,68,14,hv==='close'?'#4a3aa0':'#232050');txt(wsShop?'Back':'Done',VW/2,189,'#fff','center');}
//@ reserveOf 17key69
function reserveOf(type){if(SET.dev)return Infinity;let n=0;for(const q of HB)if(q&&q.id===type)n+=q.n;return n}
//@ startReload 1z60d0
function startReload(){const cur=HB[sel],Wp=cur&&WEAP[cur.id];if(!Wp||!Wp.mag||pl.reloading>0||pl.dying>0||cur.jam)return;if(magOf(cur)>=magCap(cur))return;
if(reserveOf(Wp.ammo)<=0){msg='No '+WEAP[Wp.ammo].name;msgT=1.2;return}pl.reloading=pl.relMax=Wp.reload;pl.relSlot=sel}
//@ finishReload 1boob00
function finishReload(){const cur=HB[sel],Wp=WEAP[cur.id];let need=magCap(cur)-magOf(cur);for(let i=0;i<HB.length&&need>0;i++){const q=HB[i];if(q&&q.id===Wp.ammo){const k=Math.min(need,q.n);q.n-=k;need-=k;cur.mag=magOf(cur)+k;if(q.n<=0)HB[i]=null}}puff(pl.x+pl.face*6,pl.y-12,3,'#c8c0b8',20)}
//@ DEB 3o18ht
const DEB=[],GCV=new Map();
//@ gunCanvas d58huu
function gunCanvas(gr){if(GCV.has(gr))return GCV.get(gr);const c=document.createElement('canvas');c.width=gr[0].length-6;c.height=gr.length;const x=c.getContext('2d');gr.forEach((row,y)=>[...row].forEach((ch,i)=>{if(i>=6&&ch!=='.')R(x,i-6,y,1,1,ACOL[ch])}));GCV.set(gr,c);return c}
//@ dropDebris icsr39
function dropDebris(o,hat,gr,life){dropGold(o);if(hat)DEB.push({x:o.x-o.face*2,y:o.y-24,vx:-o.face*(30+Math.random()*30),vy:-110-Math.random()*30,r:0,vr:-o.face*(7+Math.random()*5),img:hat,ox:6,oy:3,l:life,rest:0});
if(gr!==0&&gr!==HAND)DEB.push({x:o.x+o.face*8,y:o.y-21,vx:o.face*(40+Math.random()*40),vy:-80-Math.random()*30,r:o.ang||0,vr:o.face*(9+Math.random()*6),img:gunCanvas(gr||WEAP.pistol.grid),ox:0,oy:2,l:life,rest:0})}
//@ aimErr ne7lzr
function aimErr(Wp){if(!Wp||Wp.tonic)return 0;if(pl.ko>0)return .6;const mf=Wp.minF||.2;return((pl.spread||0)+Wp.acc*(mf+(1-mf)*pl.inst))*(pl.duck?.5:1)*(1-.7*(pl.ads||0))}
//@ RAYF 1w00sfv
const RAYF=Math.PI/180;
//@ RAYS cl1jr0
let RAYS=null;
//@ rayScene 1eup8n7
function rayScene(){const cur=HB[sel],Wp=WEAP[cur.id],am=attMods(cur),D=dzOf(pl),G=gunAt(pl),mz=pl.mzp||{x:pl.x+pl.face*G[0]+Math.cos(pl.ang)*(Wp.muzzle+am.mz),y:pl.y+G[1]+Math.sin(pl.ang)*(Wp.muzzle+am.mz)},far=Wp.scope&&SC.k>0?Wp.speed*Wp.life:VWz*1.15,range=Wp.speed*Wp.life,near=q=>!q.dead&&!q.gone&&Math.abs(q.x-pl.x)<far,out=!inside,low=pl.duck&&pl.dkT!=null,ig=low?CVR.filter(c=>c.over).map(c=>c.o):null;
return{ln:!Wp.scope&&onLines(),ox:mz.x,oy:mz.y,D,hy:pl.y+G[1],sp:Wp.speed,range,far:Math.min(range,far),low,err:aimErr(Wp)*am.spr+(Wp.base||0)*(1-.35*(pl.ads||0)),
shut:out?boxSeg(pl.x,pl.y+G[1]+D,mz.x,mz.y+D,D):null,obs:out&&!inPal?OBS.filter(o=>o.x1>pl.x-far&&o.x0<pl.x+far&&D<=o.dz+.6).map(o=>({o,a:obsArt(o),x:o.x0-OAX,y:GY*T+o.dz-OAH})):[],
who:out?[...COPS.filter(q=>near(q)&&palVis(q)),...CG.filter(near),...CIV.filter(q=>near(q)&&palVis(q))]:[],air:out?AIRC.filter(q=>!q.dead):[],cov:low&&out?coverList().filter(c=>!ig.includes(c.o)):[]}}
//@ rayBox 1mbra6e
const rayBox=(S,x,y)=>{for(const q of S.obs){const px=Math.floor(x)-q.x,py=Math.floor(y)-q.y;if(py>=0&&py<OAH&&px>=0&&px<q.a.W&&q.a.m[py*q.a.W+px])return q.o}return null};
//@ rayWho dzazu2
const rayWho=(S,x,y)=>{for(const c of S.who){if(S.ln&&offLine(S.D,c))continue;const h=y+S.D-(c.dz||0),ko=c.ko>0;if(Math.abs(x-c.x)<(ko?16:h<c.y-24?5:6.5)&&h>c.y-(ko?14:33)&&h<c.y)return c}return null};
//@ rayAir ola0pt
const rayAir=(S,x,y)=>{for(const a of S.air){const dx=x-a.x,dy=y-a.y;if(a.k==='plane'?Math.abs(dx)<20&&Math.abs(dy)<9:(dx/104)**2+(dy/17)**2<1||Math.abs(dx)<36&&dy>10&&dy<28||Math.abs(dx)<50&&dy<0&&dy>-31)return a}return null};
//@ rayStop 1jbpppm
function rayStop(S,x,y,c,s){let q;if(q=rayBox(S,x,y+S.D))return{k:'box',o:q};if(!inside&&(q=carAt(x,y+S.D,S.D,S.D>DZM?upShot(c,s):0)))return{k:'car',o:q};if(S.cov.length&&S.cov.some(v=>x>=v.x0&&x<=v.x1&&y>=v.by-v.h&&y<=v.by))return{k:'cover'};
if(q=rayWho(S,x,y))return{k:'who',o:q};if(q=rayAir(S,x,y))return{k:'air',o:q};if(q=gameAt(x,y+S.D))return{k:'game',o:q};
if(tAt(x,y)===1&&lands(x,y,c*S.sp,s*S.sp,S.D))return{k:'wall'};return null}
//@ RSEE r7433c
const RSEE={game:6,car:3,cover:4,wall:5,who:6,air:8};
//@ castRay pm1ofa
function castRay(S,a){const c=Math.cos(a),s=Math.sin(a);if(S.shut)return{a,d:0,see:0,k:'box',o:S.shut.o};if(S.low&&crouchBlock(a,S.hy,S.ox,S.oy))return{a,d:0,see:0,k:'cover'};
const at=d=>rayStop(S,S.ox+c*d,S.oy+s*d,c,s);let max=S.far,lim=S.range<=S.far,wet=false;for(let d=0;d<max;d+=1.5){let h=at(d);
if(h){if(d>0)for(let w=.75;w>.15;w/=2){const q=at(d-w);if(q){h=q;d-=w}}
let see=d+RSEE[h.k];if(h.k==='box')for(see=d+.5;see<d+30&&rayBox(S,S.ox+c*see,S.oy+s*see+S.D)===h.o;)see+=.5;else if(h.k==='car')for(see=d+.5;see<d+64&&carAt(S.ox+c*see,S.oy+s*see+S.D,S.D,1)===h.o;)see+=1;else if(h.k==='who')see=h.o.ko>0||Math.abs(c)<.3?d+6:d+clamp((h.o.x-S.ox)/c-d,1,8);return{a,d,see,k:h.k,o:h.o}}
if(!wet&&tAt(S.ox+c*d,S.oy+s*d)===3){wet=true;const m=d+Math.max(0,S.sp-38)/6.5;if(m<max){max=m;lim=true}}}
return{a,d:max,see:max,k:'',lim}}
//@ castFan 77dfmr
function castFan(S,a0,a1,n){const L=[];let p=null;const split=(u,v,k)=>{if(k<=0||Math.abs(u.see-v.see)<7&&u.o===v.o)return;const m=castRay(S,(u.a+v.a)/2);split(u,m,k-1);L.push(m);split(m,v,k-1)};for(let i=0;i<=n;i++){const r=castRay(S,a0+(a1-a0)*i/n);if(p)split(p,r,4);L.push(r);p=r}return L}
//@ VGC 1vg7aiu
const VGC=document.createElement('canvas');
//@ vgc 4o1tee
const vgc=VGC.getContext('2d');
//@ SILM j1s6np
const SILM=document.createElement('canvas'),SILO=document.createElement('canvas'),slm=SILM.getContext('2d'),slo=SILO.getContext('2d');
//@ SHADE ykqicx
const SHADE=.46;
//@ outlines 1xbvd72
function outlines(hit){const W=VWz+2,H=VHz+2;for(const q of[SILM,SILO])if(q.width<W||q.height<H){q.width=W+64;q.height=H+64}
slm.setTransform(1,0,0,1,0,0);slm.globalCompositeOperation='source-over';slm.globalAlpha=1;slm.imageSmoothingEnabled=false;slm.clearRect(0,0,SILM.width,SILM.height);const G0=g,Z0=ZO;g=slm;
for(const o of hit){if(o.x0!==undefined){g.drawImage(obsArt(o).cv,Math.round(o.x0-camX)-OAX,GY*T+o.dz-camY-OAH);drawObsN(o)}else if(o.hurt>0&&!AIRC.includes(o)){const h=o.hurt;o.hurt=0;atDz(o,()=>CIV.includes(o)?drawCiv(o):drawCop(o));o.hurt=h}else if(AIRC.includes(o))drawAirc(o);else atDz(o,()=>CIV.includes(o)?drawCiv(o):drawCop(o))}g=G0;ZO=Z0;
// only the part of the screen that holds them needs any work
let x0=1e9,y0=1e9,x1=0,y1=0;for(const o of hit){const b=o.x0!==undefined?[o.x0-OAX,GY*T+o.dz-OAH,o.x1+OAX+8,GY*T+o.dz+6]:AIRC.includes(o)?[o.x-130,o.y-60,o.x+130,o.y+60]:[o.x-40,o.y+(o.dz||0)-62,o.x+40,o.y+(o.dz||0)+8];x0=Math.min(x0,b[0]-camX);y0=Math.min(y0,b[1]-camY);x1=Math.max(x1,b[2]-camX);y1=Math.max(y1,b[3]-camY)}
x0=Math.floor(clamp(x0,0,W));y0=Math.floor(clamp(y0,0,H));const w=Math.ceil(clamp(x1,0,W))-x0,h=Math.ceil(clamp(y1,0,H))-y0;if(w<=0||h<=0)return null;slo.globalCompositeOperation='source-over';slo.clearRect(x0,y0,w,h);slo.drawImage(SILM,x0,y0,w,h,x0,y0,w,h);return[x0,y0,w,h]}
//@ drawSights 1fuarp
function drawSights(W,H){RAYS=null;const k=pl.ads||0,it=HB[sel];if(k<=0||pl.plane||pl.car||!it||!WEAP[it.id].mag)return;const S=rayScene(),e=k*k*(3-2*k),a=pl.ang,z=zoom,X=(S.ox-camX)/z,Y=(S.oy+S.D-camY)/z,px=(pl.x-camX)/z,py=(pl.y+S.D-camY)/z-12/z,c=vgc,D=q=>q/360,err=Math.max(S.err,.004),hole=Math.max(12,err/RAYF+3)+(1-e)*50,A=.82*e*(1-.85*CIN.k),half=1-SHADE/.82,
fan=castFan(S,a-(hole+6)*RAYF,a+(hole+6)*RAYF,96),core=castFan(S,a-err,a+err,err>.08?40:14),hit=[...new Set(fan.map(r=>r.k==='car'||r.k==='game'?null:r.o).filter(Boolean))];RAYS={S,fan,core,hit};
const at=(r,q)=>[X+Math.cos(r.a)*q/z,Y+Math.sin(r.a)*q/z],area=(L,f)=>{c.beginPath();c.moveTo(X,Y);for(const r of L)c.lineTo(...at(r,r.lim?r.see*f:r.see));c.closePath()},soft=(o,q0=c,x=X,y=Y)=>{if(!q0.createConicGradient)return'rgba(0,0,0,'+o+')';const q=q0.createConicGradient(a-Math.PI,x,y),v=n=>'rgba(0,0,0,'+n+')';q.addColorStop(0,v(0));q.addColorStop(.5-D(hole+6),v(0));q.addColorStop(.5-D(hole+2),v(o*.45));q.addColorStop(.5-D(hole),v(o));q.addColorStop(.5+D(hole),v(o));q.addColorStop(.5+D(hole+2),v(o*.45));q.addColorStop(.5+D(hole+6),v(0));q.addColorStop(1,v(0));return q};
c.setTransform(2,0,0,2,0,0);c.globalCompositeOperation='source-over';c.clearRect(0,0,384,216);c.fillStyle='rgba(4,3,16,'+A+')';c.fillRect(0,0,384,216);
// the whole view cone first gets the shadow level: still visible, only darker
c.globalCompositeOperation='destination-out';c.fillStyle=soft(half);const E=[a-(hole+6)*RAYF,a+(hole+6)*RAYF];c.beginPath();c.moveTo(X,Y);c.arc(X,Y,900,E[0],E[1]);c.closePath();c.fill();
// then the light itself; three passes, so a path that runs out of range fades instead of ending in a line
c.fillStyle=soft(.76);for(const f of[.84,.92,1]){area(fan,f);c.fill()}
// whatever the light hits stands in front of the shadow: fully lit inside the view, shadow level where it sticks out of it
const bx=hit.length&&outlines(hit);if(bx){const [u,v,w,h]=bx;slm.globalCompositeOperation='destination-in';slm.fillStyle=soft(1,slm,X*z,Y*z);slm.fillRect(u,v,w,h);slo.globalCompositeOperation='destination-out';slo.fillStyle=soft(1,slo,X*z,Y*z);slo.fillRect(u,v,w,h);
c.imageSmoothingEnabled=false;c.drawImage(SILM,u,v,w,h,u/z,v/z,w/z,h/z);c.globalAlpha=half;c.drawImage(SILO,u,v,w,h,u/z,v/z,w/z,h/z);c.globalAlpha=1}
{const r=c.createRadialGradient(px,py,8/z,px,py,34/z);r.addColorStop(0,'rgba(0,0,0,.75)');r.addColorStop(1,'rgba(0,0,0,0)');c.fillStyle=r;c.fillRect(0,0,384,216)}
// the paths this gun can really take right now, in warm light, and a bright edge on whatever they would hit
c.globalCompositeOperation='source-over';c.fillStyle='rgba(255,150,64,'+.13*e+')';for(const f of[.84,1]){area(core,f);c.fill()}
c.lineCap='round';for(const [w,o] of[[3.4,.22],[1.3,.85]]){c.lineWidth=w/Math.sqrt(z);c.strokeStyle='rgba(255,'+(w>2?'130,40,':'205,140,')+o*e+')';let on=false,l=null;c.beginPath();for(const r of core){if(!r.k||!r.d){on=false;l=null;continue}const q=at(r,r.d);if(on&&Math.hypot(q[0]-l[0],q[1]-l[1])<9)c.lineTo(...q);else{c.moveTo(...q);c.lineTo(q[0]+.01,q[1])}on=true;l=q}c.stroke()}
c.setTransform(1,0,0,1,0,0);const sm=g.imageSmoothingEnabled;g.imageSmoothingEnabled=true;g.drawImage(VGC,0,0,W,H);g.imageSmoothingEnabled=sm}
//@ JKS 1jyfbax
const JKS=['KeyQ','KeyE','KeyR','KeyF'],JPD={KeyQ:[2,'X'],KeyE:[3,'Y'],KeyR:[1,'B'],KeyF:[0,'A']};
//@ jmP 17fmttb
let jmP={};
//@ jamOdds 1qfinmv
const jamOdds=W=>W.scope?(CIN.on?.16:.055):W.shell?.022:.012;
//@ jamSet 1nxwat0
function jamSet(it){it.jam=[0,1,2].map((_,i)=>JKS[hsh(t*1000|0,i,1041)%4]);for(let i=1;i<3;i++)if(it.jam[i]===it.jam[i-1])it.jam[i]=JKS[(JKS.indexOf(it.jam[i])+1+i)%4]}
//@ jamTick 1m4njwx
function jamTick(dt){const it=HB[sel],ok=it&&it.jam&&!paused&&!chestOpen&&!shopOpen&&!wsOpen&&!aptUI&&!pl.plane&&!pl.dr&&!(pl.dying>0)&&!(pl.ko>0)&&!LOAD&&!AT;if(!ok){JAM=null;return}
if(!JAM||JAM.it!==it)JAM={it,i:0,l:1.7,m:1.7,bad:0,t:0};const J=JAM;J.t+=dt;J.l-=dt;J.bad=Math.max(0,J.bad-dt);J.ok=Math.max(0,(J.ok||0)-dt);if(J.l<=0)jamMiss();
if(aimMode==='pad'){const gp=(navigator.getGamepads?[...navigator.getGamepads()]:[]).find(q=>q);if(gp)for(const k of JKS){const b=JPD[k][0],d=gp.buttons[b]&&gp.buttons[b].pressed;if(d&&!jmP[b])jamKey(k);jmP[b]=d}}}
//@ jamMiss 1i6fy4a
function jamMiss(){const J=JAM;J.bad=.35;J.l=J.m;SHK=Math.max(SHK,.06);J.it.jam[J.i]=JKS[(JKS.indexOf(J.it.jam[J.i])+1+(J.t*7|0)%3)%4]}
//@ jamKey 1f217hc
function jamKey(k){const J=JAM;if(!J)return;if(k!==J.it.jam[J.i]){jamMiss();return}J.i++;J.ok=.15;J.l=J.m;pl.kick=.5;for(let i=0;i<4;i++)P.push({x:pl.x+pl.face*10,y:pl.y-20,vx:-pl.face*Math.random()*60,vy:-40-Math.random()*50,g:300,l:.3,m:.3,s0:1,s1:1,c:i%2?'#ffe0a0':'#8a92b0',a:1,dz:pl.dz});
if(J.i>=J.it.jam.length){J.it.jam=null;JAM=null;cd=Math.min(cd,.15);SHL.push({x:pl.x+pl.face*8,y:pl.y-19,vx:-pl.face*50,vy:-130,r:0,vr:16,t:3,len:2,l:5,rest:0});TX.push({x:pl.x,y:pl.y+pl.dz-46,s:'CLEARED',l:.9,c:'#8fffc8'})}}
//@ jamHud 1b6wi8w
function jamHud(W,H){const J=JAM;if(!J)return;const n=J.it.jam.length,cx=Math.round(W/2),y=Math.round(H*.6),x0=cx-n*15+(J.bad>0?Math.round(Math.sin(J.t*70)*3):0),s='GUN JAMMED';R(g,cx-52,y-22,104,56,'#0a0a16');R(g,cx-52,y-22,104,1,J.bad>0?'#ff4040':'#ffb040');ptxt(g,s,cx-(pfw(s)>>1),y-16,J.bad>0?'#ff6050':'#ffd8a0');
for(let i=0;i<n;i++){const X=x0+i*30+3,c=i<J.i?'#2f8a5c':i===J.i?(J.bad>0?'#c03030':'#e89a30'):'#343a5c',l=J.it.jam[i]?(aimMode==='pad'?JPD[J.it.jam[i]][1]:J.it.jam[i][3]):'';R(g,X,y-4+(i===J.i?0:1),24,22,'#05050c');R(g,X+1,y-3+(i===J.i?0:1),22,19,c);R(g,X+1,y-3+(i===J.i?0:1),22,2,shade(c,40));ptxt(g,l,X+12-(pfw(l,2)>>1),y+2+(i===J.i?0:1),'#ffffff',2)}
R(g,cx-44,y+24,88,3,'#1c1e34');R(g,cx-44,y+24,Math.round(88*clamp(J.l/J.m,0,1)),3,J.l<.6?'#ff5040':'#ffb040')}
//@ SC wv9k9p
const SC={k:0,on:0,iron:0,cx:0,cy:0,mi:2,x:0,y:0,mx:0,my:0,rk:0,last:-99,sec:-1,hit:null,m:2.5},SCM=[1,1.6,2.5,4,6,8];
//@ scpHeld 1l8qe0z
const scpHeld=()=>{const it=HB[sel];return !!(pl.adsOn&&it&&WEAP[it.id].scope)};
//@ scopeWheel 13d9fga
const scopeWheel=d=>{SC.mi=clamp(SC.mi+(d>0?-1:1),0,SCM.length-1)};
//@ scZoom 4w8tue
const scZoom=()=>1.15/SCM[SC.mi];
//@ scMz 5iuviw
const scMz=()=>pl.mzp||{x:pl.x+pl.face*26,y:pl.y-22},scAng=(x,y)=>{const m=scMz();return Math.atan2(SC.y-dzOf(pl)-(y??m.y),SC.x-(x??m.x))};
//@ scopeTick xblmof
function scopeTick(dt){const it=HB[sel],W=it&&WEAP[it.id],on=!!(W&&W.scope&&!SC.iron&&!CIN.on&&!(CIN.k>.05)&&pl.adsOn&&!inside&&!inPal&&!pl.car&&!pl.plane&&!(pl.u>0)&&!chestOpen&&!shopOpen);SC.rk*=Math.exp(-7*dt);
if(on&&!SC.on){SC.mx=mx;SC.my=my;if(!(t-SC.last<9&&SC.sec===curSec&&Math.sign(SC.x-pl.x)===pl.face)){const S=rayScene(),r=castRay(S,pl.ang),c=Math.cos(pl.ang),d=clamp(r.d,440,1100);SC.x=S.ox+c*d;SC.y=Math.min(S.oy+Math.sin(pl.ang)*d,gAt(SC.x)-10);if(SM())SC.y=clamp(SC.y,gAt(SC.x)-40,gAt(SC.x)-10);SC.y+=dzOf(pl)}}
SC.on=on;SC.k=clamp(SC.k+(on?dt/.3:-dt/.2),0,1);if(on){SC.last=t;SC.sec=curSec}
if(!SC.k){SC.hit=null;return}
if(on){const x0=SC.x,Sx=SEC[curSec];let dx=0,dy=0,u=0,v=0;if(aimMode==='pad'){const gp=(navigator.getGamepads?[...navigator.getGamepads()]:[]).find(q=>q);if(gp){u=gp.axes[2]||0;v=gp.axes[3]||0;u=Math.abs(u)<.15?0:u;v=Math.abs(v)<.15?0:v}}
else{dx=(mx-SC.mx)*zoom;dy=(my-SC.my)*zoom;SC.mx=mx;SC.my=my;const e=(q,n)=>{const w=q/n*2-1;return Math.sign(w)*clamp((Math.abs(w)-.8)/.18,0,1)};u=e(mx,VW);v=e(my,VH)}
const sp=780*Math.sqrt(zoom)*dt;SC.x=clamp(SC.x+dx+u*sp,Math.max(Sx.x0*T+20,pl.x-3000),Math.min(Sx.x1*T-20,pl.x+3000));
if(SM())SC.y+=gAt(SC.x)-gAt(x0);const g0=gAt(SC.x);SC.y=clamp(SC.y+dy+v*sp*.7,Math.max(-SKYUP+20,g0-620),Math.min(MH*T-20,g0+(SM()?FDZ:DZM+RH)+30))}
const R0=rayScene(),a=scAng(R0.ox,R0.oy),r=castRay(R0,a);let dS=Math.hypot(SC.x-R0.ox,SC.y-R0.D-R0.oy);
// the look point stops where the bullet stops: it never goes into a hill or behind one
if(on&&r.d<dS&&(r.k?!['game','who','air','car'].includes(r.k):r.lim)){dS=r.d;SC.x=R0.ox+Math.cos(a)*r.d;SC.y=R0.oy+Math.sin(a)*r.d+R0.D}
if(SC.k<.05||SC.cx===0){SC.cx=SC.x;SC.cy=SC.y}else{const e=1-Math.exp(-13*dt);SC.cx+=(SC.x-SC.cx)*e;SC.cy+=(SC.y-SC.cy)*e}
// the camera
const k=SC.k*SC.k*(3-2*SC.k),S=SEC[curSec],tx=clamp(SC.cx-VWz/2,S.x0*T,S.x1*T-VWz),ty=clamp(SC.cy-VHz/2-SC.rk,-SKYUP,MH*T-VHz);camX=Math.round(camX+(tx-camX)*k);camY=Math.round(camY+(ty-camY)*k);
SC.hit={x:R0.ox+Math.cos(a)*r.d,y:R0.oy+Math.sin(a)*r.d+R0.D,k:r.k,d:r.d,o:r.o,blk:!!r.k&&r.d<dS-16,dS}}
//@ scName 1wj3t8x
const scName=h=>h.k==='game'?GMK[h.o.k].n:h.k==='who'?(h.o.hu?'HUNTER':h.o.civ?'CIVILIAN':h.o.cg?'CASTLE GUARD':'POLICE'):h.k==='car'?'CAR':h.k==='air'?'AIRCRAFT':'';
//@ scopeHud 1ngjays
function scopeHud(W,H){if(SC.k<=.02)return false;const k=SC.k,S=W/VW,cx=W/2,cy=H/2,a=W*.41,b=H*.455,q=26*S,h=SC.hit||{},tg=h.k==='game'||h.k==='who'||h.k==='car'||h.k==='air',col=h.blk?'#ffb040':tg?'#ff5040':'#8ff0ff',it=HB[sel],Wp=it&&WEAP[it.id],P8=[[cx-a+q,cy-b],[cx+a-q,cy-b],[cx+a,cy-b+q],[cx+a,cy+b-q],[cx+a-q,cy+b],[cx-a+q,cy+b],[cx-a,cy+b-q],[cx-a,cy-b+q]];
g.save();g.globalAlpha=k;g.fillStyle='#04050b';g.beginPath();g.rect(0,0,W,H);P8.forEach(([x,y],i)=>i?g.lineTo(x,y):g.moveTo(x,y));g.closePath();g.fill('evenodd');
// a soft dark rim inside the glass
const rg0=g.createRadialGradient(cx,cy,b*.75,cx,cy,a*1.12);rg0.addColorStop(0,'rgba(4,5,11,0)');rg0.addColorStop(1,'rgba(4,5,11,.62)');g.fillStyle=rg0;g.beginPath();P8.forEach(([x,y],i)=>i?g.lineTo(x,y):g.moveTo(x,y));g.closePath();g.fill();
for(const [w,c,o] of [[3,'#1c2030',0],[1,'#5a6a90',2]]){g.lineWidth=w*S/1.5;g.strokeStyle=c;g.beginPath();P8.forEach(([x,y],i)=>{const X=x+Math.sign(x-cx)*o,Y=y+Math.sign(y-cy)*o;i?g.lineTo(X,Y):g.moveTo(X,Y)});g.closePath();g.stroke()}
// crosshair on the look point, with marks every ten px
const X=Math.round((SC.x-camX)/zoom*S),Y=Math.round((SC.y-SC.rk*0-camY)/zoom*S),L=Math.round(46*S);R(g,X-L,Y,L-6,1,col);R(g,X+7,Y,L-6,1,col);R(g,X,Y-L,1,L-6,col);R(g,X,Y+7,1,L-6,col);for(let i=1;i<5;i++)for(const s of [-1,1]){R(g,X+s*Math.round(i*9*S),Y-1,1,3,col);R(g,X-1,Y+s*Math.round(i*9*S),3,1,col)}R(g,X,Y,1,1,'#ffffff');
// where the bullet really lands
if(h.k!==undefined){const hx=(h.x-camX)/zoom*S,hy=(h.y-camY)/zoom*S,ins=Math.abs(hx-cx)<a-12&&Math.abs(hy-cy)<b-12;if(h.k&&ins){const r=4+Math.round(Math.sin(t*8));for(const [i,j] of [[-1,-1],[1,-1],[-1,1],[1,1]]){R(g,Math.round(hx)+i*r,Math.round(hy)+j*r,2,1,'#ff3030');R(g,Math.round(hx)+i*r,Math.round(hy)+j*r,1,2,'#ff3030')}R(g,Math.round(hx)-1,Math.round(hy)-1,2,2,'#ff3030')}
else if(h.blk||tg){const s=Math.sign(h.x-SC.x),x=cx+s*(a-16);for(let i=0;i<6;i++)R(g,Math.round(x+s*(3-i)),Math.round(cy-i),1,i*2+1,col)}}
const tx=(s,x,y,c)=>{R(g,x-3,y-3,pfw(s)+6,11,'#04050b');ptxt(g,s,x,y,c)},yb=Math.round(cy+b-14),m=v=>Math.round(v/8)+' M';
{const s='X'+SCM[SC.mi]+'   '+(h.blk?'BLOCKED AT '+m(h.d):tg?scName(h)+'  '+m(h.d):m(h.dS||0)),w=pfw(s,2);R(g,Math.round(cx-w/2)-5,yb-9,w+10,17,'#04050b');ptxt(g,s,Math.round(cx-w/2),yb-5,col,2)}
{const s='WHEEL: ZOOM   C: IRON SIGHTS';tx(s,Math.round(cx-pfw(s)/2),yb-22,'#7a86b0')}
if(Wp&&Wp.mag){const n=magOf(it),N=magCap(it),w=N*7;R(g,Math.round(cx+a-q-w-6),Math.round(cy-b+7),w+4,11,'#04050b');for(let i=0;i<N;i++){const x=Math.round(cx+a-q-w-3+i*7);R(g,x,Math.round(cy-b+9),4,7,i<n?'#ffb040':'#2a2c3c');if(i<n)R(g,x+1,Math.round(cy-b+8),2,1,'#ffe0a0')}if(cd>0){const w2=60,f=1-cd/Wp.cd;R(g,Math.round(cx-w2/2),yb-14,w2,2,'#1c2030');R(g,Math.round(cx-w2/2),yb-14,Math.round(w2*f),2,'#ffb040')}}
g.restore();return true}
//@ GUNART 1crtazz
const GUNART={pistol:{g:["AAAAAAAAAAA","ACBBZBZBBBA","AABBAAAAAAA",".ABA.DDDV..",".ABA.......",".AAA......."],gx:2,gy:3,m:[11,1],l:[8,3]},
revolver:{g:["..A.AAAAAAAAA",".AACBBBBBBBBA",".ABZEEZAAAAAA",".ABAEEADDDV..",".ABA.........","AABA........."],gx:2,gy:3,m:[13,1],l:[10,3]},
shotgun:{g:["........Z.Z.Z.Z........","AAA..AAAAAAAAAAAAAAAAAA","ABBAAABBBBBBCCCCCCCCCCA","ABBBBBBBZZBBAAAAAAAAAAA","AAAAAABAAAAAEBEBEBA....","......BA....AAAAAADDDV.","......AA..............."],gx:7,gy:4,f:[15,4],m:[23,2],l:[21,5]},
tesla:{g:["....AAAAAA.........","....ACBBDA.........","AA.AAAAAAAAAAAAAA..","ABAABBBTBTBTBBBBBAA","ABBBBBBTBTBTBBAAAA.","AAAAABAAAAAA.DDDV..",".....BA.AEA........",".....AA.AEA........","........AAA........"],gx:6,gy:5,f:[13,5],m:[19,3],l:[16,5]},
rifle:{g:[".....AAAAAAAAA...........",".....ACBBBBDA............","......AAAAAA..Z.Z.Z.Z.Z..","AAA.AAAAAAAAAAAAAAAAAAAAA","ABBABBBBBBBBBBBBBBBBBBBBA","ABBBBAABZBZZBZBAAAAAAAAA.","AAA..A..AAAAAA..DDDDV....",".........AEEA............",".........AEEA............",".........AAAA............"],gx:6,gy:6,f:[15,6],m:[25,4],l:[20,6]},
hunt:{g:["........AAAAAAAAAA...........","........ATBBBBBBTA...........",".........AA.AA.AA............",".HHA...AAAAAAAAAAAAAAAAAAAAAA","HIIHHHAABBBZZBBCCCCCCCCCCCCCA","HIIIIIHHAAAAAAHHHHHHHHH......","HIIHHIIH.AEA.HIIIIIIIH.......","HHH..HHA.AAA.AAAAAAAA........"],gx:8,gy:5,f:[17,5],m:[29,4],l:[19,6]},
knife:{g:["........CCC.","DDDDZCCCCCCC","DDDDZVVVVVV.","............"],gx:2,gy:2,m:[12,1]},
rod:{g:["AAAAAEEEEEEEEEEEE","...AA............"],gx:2,gy:1,m:[17,0]}};
//@ LASERS p4crh9
const LASERS={lviolet:['#4200c7','#5500ff','#8c00ff','#8045ff','#bd2ded','#d072ed'],lred:['#7a0018','#c80028','#ff1838','#ff4058','#ff6a70','#ff9a90'],lcyan:['#005a8c','#0090d0','#00c8ff','#38e8ff','#80f0ff','#b8f8ff'],lamber:['#7a2a00','#c84a00','#ff7a10','#ff9a40','#ffb870','#ffd8a0'],lgreen:['#00602a','#00a040','#10e060','#48ff88','#90ffb0','#c0ffd0']};
//@ gunSpec sapxv6
function gunSpec(rows){if(rows.spec)return rows.spec;const G=rows.gun||{gx:0,gy:1,m:[6,1]},c=gunCanvas(rows);return rows.spec={c,gx:G.gx,gy:G.gy,fx:G.f?G.f[0]:undefined,fy:G.f?G.f[1]:undefined,mx:G.m[0],my:G.m[1],lx:G.l?G.l[0]:undefined,ly:G.l?G.l[1]:undefined}}
//@ LASK 6rrm0s
const LASK=['violet','red','cyan','green','off'],LASL={violet:'V',red:'X',cyan:'T',green:'U'};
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
//@ drawLaser 6hgjk3
function drawLaser(o,a,key,max){const q=o.lzp;if(!q)return;const C=LASERS['l'+key],c=Math.cos(a),s=Math.sin(a);let d=0,hit=false;const D0=dzOf(o),LL=onLines()&&!o.sn&&!o.cg,body=(x,y)=>{for(const L of [COPS,CIV,CG])for(const b of L)if(b!==o&&!b.dead&&!b.gone&&!(LL&&offLine(D0,b))&&Math.abs(x-b.x)<6&&y+D0-(b.dz||0)<b.y&&y+D0-(b.dz||0)>b.y-(b.ko>0?13:32)&&(L===CG||palVis(b)))return true;return o!==pl&&!(LL&&Math.abs(D0-pl.dz)>LN)&&Math.abs(x-pl.x)<6&&y+D0-visDz(pl)<pl.y&&y+D0-visDz(pl)>pl.y-(pl.duck?24:32)&&!pl.plane};
const mine=o===pl&&pl.duck&&pl.dkT!=null,ig=mine?CVR.filter(v=>v.over).map(v=>v.o):null,cl=mine?coverList().filter(v=>!ig.includes(v.o)):null;if(mine&&crouchBlock(a,pl.y+gunAt(pl)[1],q.x,q.y))max=0;if(!inside&&boxSeg(o.x,q.y+D0,q.x,q.y+D0,D0))return;const DE=o===pl?D0:Math.max(0,dzOf(pl)),RL=Math.max(20,Math.abs(pl.x-q.x));
for(;d<max;d+=1){const x=q.x+c*d,y=q.y+s*d;if(!inside&&boxAt(x,y+D0,D0+(DE-D0)*Math.min(1,Math.abs(c*d)/RL))||d>3&&(tAt(x,y)===1&&!paveGap(x,y,D0)||!inside&&(body(x,y)||(mine?cl.some(v=>x>=v.x0&&x<=v.x1&&y>=v.by-v.h&&y<=v.by):CVR.length&&coverStops(x,y))))){hit=true;break}}if(!max){hit=true;max=300}
const x0=q.x-camX,y0=q.y+dzOf(o)-camY,fl=.85+.15*Math.sin(t*50+q.x);for(let i=1;i<d;i++){const k=i/max,ci=i<4?0:i<9?1:i<15?2:hsh(i-((t*60)|0),7)%5===0?3:k<.25?4:5;g.globalAlpha=(1-k*.75)*.8*fl;R(g,Math.round(x0+c*i),Math.round(y0+s*i),1,1,C[ci])}g.globalAlpha=1;
for(let i=0;i<d;i+=16)glow(x0+c*i,y0+s*i,7,C[3],.16*(1-i/max));glow(x0,y0,4,C[3],.55);if(hit){const x=x0+c*d,y=y0+s*d;glow(x,y,9,C[3],.8*fl);glow(x,y,3,'#ffffff',.9)}}
//@ laserLights g7gb0x
function laserLights(){const it=HB[sel],lz=laserOf(it);if(lz!=='off'&&!pl.plane&&!pl.car&&!pl.wk&&!pl.ej&&!pl.dr&&!pl.cover&&!noGun()&&!(pl.dying>0)&&!(pl.reloading>0)&&!pl.swim&&pl.lzp)drawLaser(pl,pl.ang,lz,300);if(!inside)for(const L of [COPS,CG])for(const c of L)if(c.hostile&&!c.wk&&!c.dead&&!(c.ko>0)&&c.lzp&&Math.abs(c.x-pl.x)<VWz){if(!c.hu)drawLaser(c,c.ang,c.cg?'green':'red',c.sn?520:240);else if(c.aim>0)drawLaser(c,c.ang,'amber',620)}}
