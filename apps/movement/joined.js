// The opening scene in the game, from the start screen to the fall. It only joins the parts: every picture, move, light and rule comes from the app that owns it.
// Runs in the demo only, the mini game has its own version with stand-ins (opening.js). Keep the "//@" lines as they are.
// on = the opening runs instead of the city, nr = part (-1 start screen), mode = how it is drawn (calm, war, ship, room), o = place from OPN, A = people,
// S = the running move from ACTS, run = the steps of the part, eb = rebel shots, say = spoken line, look = your clothes: the imperial uniform from Characters
//@ OSC fes18o
const OSC={on:1,tap:{},nr:-1,sel:0,T:0,mode:'calm',o:null,A:[],S:null,go:0,run:null,wait:0,f:null,ship:null,tq:-1,gun:null,man:0,hull:100,wave:0,eb:[],wall:[],say:null,hint:'',use:0,white:0,shut:0,left:0,right:0,z:1,prev:{},fix:[],end:0,look:null};
//@/
// rebels per wave, and what a hit costs the airship (out of 100)
//@ OSW x8hal6
const OSW=[2,3,4],OSD={deck:.4,man:.8};
//@/
// what people say. [who, line, seconds]
//@ OSL 1qpyn2b
const OSL={cabin:[['Captain','How is the cargo?',2.2],['Guard','Three tubes are full, Captain. Three are empty.',3.2],['Captain','Half is enough. It goes to the lab in the far west.',3.4]],top:['Captain','You are a rebel spy.',2.2]};
//@/
// changes to a place of Landscape. a and b = how far you can walk
//@ osPlace at9z27
function osPlace(id,x=0,a=20,b=1e4){const q=OSC;q.o=opPlace(OPN.find(o=>o.id===id));q.mode='room';for(const L of [q.A,q.eb,q.wall,BUL,SHL,P,LGT,FL,TX,DEB,RIB,REB,OPSH])L.length=0;if(q.S)actEnd(q.S);q.S=null;q.go=0;q.gun=null;q.man=0;q.hint='';q.say=null;q.white=0;q.left=a;q.right=b;q.f=q.ship=null;q.tq=-1;SHK=0;STRAY.on=0;PAN.L=PAN.now=null;tieTo(null);SWAY.on=SWAY.wind=0;
Object.assign(pl,{x,y:OPF,vx:0,vy:0,dz:0,u:0,ground:true,duck:false,slide:0,land:0,face:1,ang:0,ko:0,hurt:0,limp:0,bound:0,pack:0,det:0,rotA:0,hk:null,act:null,rp:null,atk:null,detained:null,climb:false,glide:false,swim:0,ads:0,kick:0});
// Lighting wants the corner of a lamp, Landscape gives its middle. Only thin strips are drawn as a line, the others just glow
q.fix=!q.o.X?[]:q.o.X.fix.map(f=>{const c={...f,x:f.x-f.w/2,y:f.y-f.h/2};if(f.k==='door')return{...c,d:-1,b:74,r:330,c:'#c9a8ff',a:1.1};if(f.k==='bars')return{...c,n:4,sx:-34,sy:48,r:230,c:'#a98cff',a:1.2};if(f.k==='lamp')return{...f,r:clamp(Math.max(f.w,f.h)*1.7,22,70),a:f.h>40?.45:.6};return Math.min(f.w,f.h)>2?{...f,k:'soft'}:{...c,a:.6}})}
//@ osGo 2gyjdl
function osGo(n){const q=OSC;q.nr=n;q.T=0;q.wait=0;q.run=[osTitle,osDeck,osCabin,osCell,osTop][n]?.();if(!q.run)osEnd()}
//@/
// back to the start screen, from the list of places in dev mode too
//@ osBegin 18aojff
function osBegin(){const q=OSC;q.on=1;q.look=uniformLook();q.nr=-1;q.T=0;q.run=null;q.end=0;CUT=null;inside=null;inPal=true;osPlace('calm');q.mode='calm';zoom=.78;camX=60;camY=112}
//@/
// out of the opening, into the flat
//@ osEnd 16gf5w8
function osEnd(){const q=OSC;osPlace('calm');q.on=0;q.o=q.run=null;CUT=null;pl.rp=null;inPal=false;respawn();mdown=false;prevUse=prevJump=prevFire=true;msg='Your flat in Georgetown. The street door is on the left, your garage on the right';msgT=4}
//@ osKey hsyujl
const osKey=(...c)=>c.some(k=>OSC.tap[k]||K[k]&&!OSC.prev[k]);
//@/
// for the steps of a part: "yield osFor(2, k => ...)" runs k from 0 to 1 in two seconds, "yield 2" waits, "yield () => ..." waits until it is true
//@ osFor 17wwmxc
const osFor=(d,f)=>{let u=0;return dt=>{u=Math.min(1,u+dt/d);f(u);return u>=1}};
//@ osMan m2r2g
const osMan=(L,x,face,o={})=>{const a={L,x,y:OPF,face,vx:0,vy:0,walk:0,ang:face>0?.5:Math.PI-.5,ground:true,rest:1,ox:x,...o};OSC.A.push(a);return a};
//@ osWalk 1mugoxq
const osWalk=(a,x,v=34)=>{a.to=x;a.v=v;return()=>a.to==null};
//@ osSpeak 1wejz90
const osSpeak=([n,s,d])=>{OSC.say={n,s,l:d};return d+.25};
//@ osHullAt ro8llj
const osHullAt=()=>{const x=330+Math.random()*1100;return[x,itp(WST,x)+Math.random()*(itp(WSB,x)-itp(WST,x))]};
//@/
// clouds of the kind Landscape has in the battle, as single puffs the airship breaks through
//@ OSPF 1ul7bte
const OSPF=[],osPuff=i=>OSPF[i]||=(()=>{const q=cloudImg(i),S=q.S,c=mkCv(S.w,S.h),k=c.getContext('2d'),im=k.createImageData(S.w,S.h),C=OPCOL[i%2?'war':'fire'].map(h=>parseInt(h.slice(1),16));for(let j=0;j<q.N.length;j++){const v=q.N[j];if(v<0)continue;im.data[j*4]=C[v]>>16;im.data[j*4+1]=C[v]>>8&255;im.data[j*4+2]=C[v]&255;im.data[j*4+3]=255}k.putImageData(im,0,0);return c})();
//@/
// 1. the falcon above the clouds, the dive, the stray bullet, the airship, SEATTLE, through the A
//@ osTitle 11thx08
function*osTitle(){const q=OSC;osPlace('calm');q.mode='calm';const f=q.f={x:560,y:182,vx:62,vy:0,st:'glide',s:0,q:falGlide(0)};cutTo(null,{shut:0,hold:0});osLook(1);
yield 6;f.st='dive';f.s=0;yield osFor(1.5,k=>{f.vx=62+70*k;f.vy=118*k;q.white=clamp((k-.45)/.5,0,1)});yield .25;
const s0=f;osPlace('battle');q.mode='war';q.f=Object.assign(s0,{x:215,y:84,vx:76,vy:52,st:'out',s:0});q.white=1;osLook(1);
yield osFor(.9,k=>{q.white=1-k;f.vy=52*(1-k)});yield .8;strayShot(f.x+f.vx*.5,f.y-2,.32,460,.5);yield()=>f.st==='hit';yield 1.9;
// the airship comes out of the cloud
q.mode='ship';q.T=0;q.bx=camX+VWz/2;q.by=camY+VHz/2;q.f=null;P.length=0;const s=q.ship=newWarship(-1250,0);s.vx=560;SHK=.5;
for(let i=0;i<130;i++){const u=Math.random()*2-1,v=Math.random()*2-1;q.wall.push({i:i%5,x:-1000+u*900,y:-30+v*330*Math.sqrt(1-u*u*.8),f:i%3>0,s:1.2+Math.random()*1.3})}
for(let i=0;i<9;i++)osFoe(i%3?1:-1,700+i*60);yield 4.4;
q.tq=0;yield()=>q.tq>=TIT.end;osNext()}
//@ osNext wmuvlc
function osNext(){cutTo(()=>osGo(OSC.nr+1),{shut:0,hold:0})}
//@/
// a rebel who goes for the airship
//@ osFoe 1az5y8m
function osFoe(z,far){const p=OSC.ship,s=Math.random()<.5?-1:1,r=spawnRebel(p.x+s*far,p.y-260+Math.random()*520,s>0?Math.PI:0,z,osHullAt());r.pick=osHullAt}
//@/
// 2. the fight on the gun deck
//@ osDeck iidqoq
function*osDeck(){const q=OSC;osPlace('guns',112,96,1040);const G=q.gun=dgMake(...q.o.X.gun);q.hull=100;q.ship=newWarship(550,9999);osMan(LKDECK,884,-1,{duck:1});osMan(LKCREW,250,1);SWAY.on=.8;SWAY.wind=14;osLook(1);
q.hint='A and D to walk. Take the deck gun in the middle';let n=0;yield dt=>{if((n-=dt)<0){n=3.2;osBlast(pl.x+(Math.random()<.5?-1:1)*(90+Math.random()*60),.6)}return osGun(G)};
for(q.wave=0;q.wave<OSW.length;){q.hint=q.wave?'':'Aim with the mouse, hold the button to fire. It overheats';yield 1.2;for(let i=0;i<OSW[q.wave];i++){const s=(i+q.wave)%2?1:-1;const r=spawnRebel(G.x+s*(430+i*110),170+Math.random()*70,s>0?Math.PI:0,1);r.up=.2}
let w=3;yield dt=>{osGun(G);if((w-=dt)<0){w=4.5+Math.random()*2;osBlast(G.x+(Math.random()<.5?-1:1)*(70+Math.random()*120),.75)}return!REB.length||q.hull<=0};
if(q.hull<=0){q.hint='The airship took too many hits. Again';for(const r of REB)boom(r.x,r.y,.6);REB.length=q.eb.length=0;SHK=.6;yield 2;q.hull=100}else{q.wave++;q.hull=Math.min(100,q.hull+20)}}
q.man=0;SWAY.on=.4;q.hint='The sky is clear. Go back inside, the door is on the left';
yield()=>{const d=Math.abs(pl.x-q.o.X.doors[0][0])<26;if(d)q.hint='E  Go inside';return d&&osKey('KeyE','KeyW','ArrowUp')};q.hint='';tieTo('lock');cutTo(()=>osGo(2),{shut:.5,hold:.3})}
//@/
// steps to the gun and away from it with E; true while you hold it
//@ osGun 1hl3olw
function osGun(G){const q=OSC,d=Math.abs(pl.x-G.x)<30;if(!q.man){if(d)q.hint='E  Take the gun';else if(q.hint==='E  Take the gun')q.hint='The gun is in the middle of the deck'}if(osKey('KeyE')&&(q.man||d&&pl.ground)){q.man=1-q.man;q.hint='';pl.vx=0;G.cd=.2}return!!q.man}
//@/
// a shell hits the airship at x
//@ osBlast ifv6lh
function osBlast(x,f){x=clamp(x,170,1030);swayHit(x>550?1:-1,f);LGT.push({x,y:OPF-8,r:80,c:'#ff9040',l:.35,m:.35});boom(x,OPF-6,.45);puff(x,OPF-8,12,'#3a3444',80);OSC.hull=Math.max(1,OSC.hull-1.5)}
//@/
// 3. overhearing the captain, and the hand over your mouth
//@ osCabin uiudv0
function*osCabin(){const q=OSC;osPlace('cabin',58,34,484);const c=osMan(LKCAPT,742,-1),g1=osMan(LKHIGH,694,1),w=osMan(LKCREW,560,1);SWAY.on=.3;osLook(1);q.hint='There are voices behind the captain’s door';
yield()=>pl.x>452;q.hint='';tieTo('lock',{duck:1,face:1});yield osFor(.5,()=>{pl.x=Math.min(484,pl.x+60*q.dt)});
panTo([{x:656,y:OPF-52,z:.72,d:1.8,hold:99}]);yield 1.5;const L=OSL.cabin;yield osSpeak(L[0]);yield osSpeak(L[1]);c.face=1;osWalk(c,778,24);yield osSpeak(L[2]);
panTo([{x:480,y:OPF-32,z:.5,d:1.1,hold:99}]);yield .7;const G=osMan(LKCREW,438,1);q.S=actGo('grab',{you:pl,guard:G},484);q.go=1;
// held: the move waits here while you struggle with A and D
yield()=>q.S.t>=1.5;q.go=0;tieTo('grab',{dir:-1,pull:9});q.hint='A and D to struggle';let u=0;
yield dt=>{u+=dt;const x=pl.x;tieCtl(dt,{ix:(K.KeyD||K.ArrowRight?1:0)-(K.KeyA||K.ArrowLeft?1:0)});q.S.x=clamp(q.S.x+pl.x-x,446,488);q.S.t=1.4+.525*(1-Math.cos(u*(2+TIED.fight*3)));return u>3.4};
q.hint='';tieTo('lock');q.S.t=Math.max(q.S.t,2.2);q.go=1}
//@/
// 4. somebody straps the glider on you
//@ osCell w0b24
function*osCell(){const q=OSC;osPlace('hold',840,780,900);tieTo('lock');SWAY.on=.3;const F=osMan(LKFRND,796,1);q.S=actGo('friend',{you:pl,friend:F},840);panTo([{x:836,y:OPF-26,z:.42,d:0},{x:830,y:OPF-34,z:.52,d:7,hold:99}]);yield()=>!CUT||CUT.t>CUT.shut+CUT.hold+1.1;q.go=1}
//@/
// 5. the top deck, the captain, the kick
//@ osTop brq342
function*osTop(){const q=OSC;osPlace('top',1166,1150,1176);Object.assign(pl,{bound:1,pack:1,det:2,face:-1});SWAY.on=.45;SWAY.wind=0;tieTo('lock',{face:-1});
const X=1150,g1=osMan(LKHIGH,X-44,1),g2=osMan(LKHIGH,X-64,1);for(const x of [84,106,128])osMan(LKHIGH,X-x,1);const c=osMan(LKCAPT,X-170,1);
panTo([{x:X-10,y:OPF-26,z:.42,d:0,hold:1.6},{x:X-70,y:OPF-54,z:.86,d:2.6,hold:99}]);yield()=>!CUT;tieTo('bound',{face:-1});q.hint='Your arms are tied. A and D to shuffle';yield 2.6;osWalk(c,X-12,36);yield()=>c.to==null;yield .5;
q.hint='';tieTo('lock',{face:-1});yield osFor(.5,()=>{pl.x+=(X+16-pl.x)*Math.min(1,q.dt*10)});panTo([{x:X+4,y:OPF-30,z:.5,d:1.1,hold:99}]);yield 1;
q.S=actGo('kick',{you:pl,captain:c,guard1:g1,guard2:g2},X);q.go=1;yield()=>q.S.t>3.3;panTo([{x:()=>pl.x+4,y:()=>pl.y-12,z:.66,d:.4,hold:99}]);yield()=>q.S.t>4.3;cutTo(()=>{q.end=1;q.go=0;tieTo('lock')},{shut:.7,hold:9});yield 3.6;osEnd()}
//@/
// the moments of a move: a blow, blacking out, hitting the floor
//@ osEvent 4m053y
function osEvent(e){const q=OSC;if(e==='hit'){SHK=.3;if(q.nr===4)puff(pl.x-4,pl.y-14,5,'#8a7aa8',50)}else if(e==='thud'){puff(pl.x,OPF-2,7,'#8a88a0',50)}else if(e==='grab')SHK=.12;else if(e==='speak')osSpeak(OSL.top);else if(e==='dark')cutTo(()=>osGo(q.nr+1),{hit:true})}
//@/
// one step of the opening, in place of the city's
//@ osStep kz87wm
function osStep(dt){const q=OSC;if(!q.o)osBegin();q.dt=dt;t+=dt;q.T+=dt;RDT=dt;msgT=0;fade=0;
// the picture of the mountains arrives a moment after the start
if(q.nr<0){if(q.T<2)delete OPK.c0;osMenuStep(dt);osPrev();return}
if(q.say&&(q.say.l-=dt)<=0)q.say=null;SHK=Math.max(0,SHK-dt);
if(osKey('Enter')&&!CUT){if(q.nr>3)osEnd();else cutTo(()=>osGo(q.nr+1),{shut:.3,hold:.2});osPrev();return}
for(let i=0;i<9&&q.run;i++){if(typeof q.wait==='function'?!q.wait(i?0:dt):(q.wait-=i?0:dt)>0)break;const r=q.run,v=r.next();if(!q.on)return;if(q.run!==r)break;if(v.done){q.run=null;break}q.wait=v.value??0}
if(cutTick(dt)&&!q.on)return;if(q.f)osFalcon(dt);if(q.mode==='war'&&Math.random()<dt*3){const u=Math.random(),x=camX+Math.random()*VWz,y=camY+Math.random()*VHz*.7;if(u<.5)opFlak(x,y,14+Math.random()*16,u<.25?'emp':'reb');else opShot(camX+(u<.75?-10:VWz+10),camY+VHz*(.2+Math.random()*.7),u<.75?-.3:Math.PI+.3,u<.62?'emp':'reb')}if(q.tq>=0)q.tq+=dt;
if(q.mode==='room'){if(!q.S)osFoot(dt);if(q.S&&q.go&&!actTick(q.S,dt,osEvent))q.go=0;if(q.S&&q.S.t>0&&!q.go)for(const k in q.S.bodies)actBody(q.S.bodies[k],0);
if(q.S)for(const k in q.S.bodies){const b=q.S.bodies[k];b.y+=OPF-gAt(q.S.x)}
for(const a of q.A)if(a.to!=null){const d=a.to-a.x;a.vx=Math.sign(d)*a.v;a.face=Math.sign(d)||a.face;a.walk+=dt*clamp(a.v*.17,5,21);if(Math.abs(d)<=a.v*dt){a.x=a.to;a.to=null;a.vx=0}else a.x+=a.vx*dt}}
osFight(dt);osFx(dt);osLook(0);osPrev()}
//@ osPrev 19uh8rm
function osPrev(){OSC.tap={};for(const k in K)OSC.prev[k]=K[k];OSC.pm=mdown}
//@/
// walking, jumping, crouching on a flat deck, with the same speeds as in the city
//@ osFoot 1uwe54r
function osFoot(dt){const q=OSC,free=!CUT||CUT.t>CUT.shut+CUT.hold+.4;let c={ix:0,jump:false,run:false,duck:false};if(free&&!q.man)c={ix:(K.KeyD||K.ArrowRight?1:0)-(K.KeyA||K.ArrowLeft?1:0),jump:!!K.Space,run:!!(K.ShiftLeft||K.ShiftRight),duck:!!(K.ControlLeft||K.ControlRight||K.KeyC)};
c=tieCtl(dt,c);if(pl.land>0)pl.land-=dt;pl.duck=c.duck&&pl.ground;const sp=pl.duck?34:c.run?128:78;pl.vx+=((c.ix||0)*sp-pl.vx)*Math.min(1,dt*14);if(c.jump&&!q.jp&&pl.ground){pl.vy=-238;pl.ground=false}q.jp=c.jump;
if(!q.man)swayTick(dt);else{const x=pl.x;swayTick(dt);pl.x=x}if(!pl.ground){pl.vy=Math.min(420,pl.vy+640*dt);pl.y+=pl.vy*dt;if(pl.y>=OPF){if(pl.vy>200){pl.land=.13;puff(pl.x,OPF-1,5,'#8a88a0',40)}pl.y=OPF;pl.vy=0;pl.ground=true}}
pl.x=clamp(pl.x+pl.vx*dt,q.left,q.right);if(Math.abs(pl.vx)>8)pl.walk+=dt*clamp(Math.abs(pl.vx)*.17,5,21)*(Math.sign(pl.vx)*pl.face||1);if(!TIED.face&&!q.man&&Math.abs(pl.vx)>8&&c.ix)pl.face=Math.sign(c.ix)}
//@ osFalcon 1u3zv7r
function osFalcon(dt){const q=OSC,f=q.f;f.s+=dt;f.x+=f.vx*dt;f.y+=f.vy*dt;
if(f.st==='glide'){const k=clamp(Math.sin(t*.8)*5-3,0,1);f.q=falMix(falGlide(t),falFlap(t),k);f.y+=Math.sin(t*1.3)*4*dt}else if(f.st==='dive')f.q=falDive(t,clamp(f.s/.7,0,1));else if(f.st==='out')f.q=falMix(falDive(t,1),falGlide(t),clamp(f.s/.9,0,1));else{f.vy+=150*dt;f.q=falHit(f.s,f.q0)}
if(strayStep(dt)&&f.st!=='hit'){f.st='hit';f.s=0;f.q0=f.q;f.vx=20;f.vy=-14;SHK=.35;falFeathers(f.x,f.y,14)}}
//@/
// everything that shoots: the airship's own guns in the title, the deck gun, the rebels
//@ osFight 1s84kfd
function osFight(dt){const q=OSC,s=q.ship;if(!s)return;const shoot=b=>q.eb.push(b),title=q.mode==='ship';
if(title){s.vx+=(45-s.vx)*Math.min(1,dt*.32);s.vy=Math.sin(q.T*.7)*3;s.pw=clamp(s.vx/500+.45,.5,1);updWarship(s,dt,REB,shoot);for(const z of [1,-1])if(REB.filter(r=>r.z===z&&!r.dead).length<(z>0?6:4))osFoe(z,1150);for(const c of q.wall){const d=s.x+700-c.x;if(d>0){c.y+=Math.sign(c.y||1)*dt*(30+Math.abs(c.y)*.5);c.x-=dt*40}}}
const G=q.gun;if(G){const mxw=mx*zoom+camX,myw=my*zoom+camY;dgStep(G,dt,!!q.man&&mdown&&!CUT,q.man?mxw:G.x+90*G.f,q.man?myw:OPF-50)}
updRebels(dt,s,title?null:{x:q.man?G.x:pl.x,y:OPF-10},shoot);
// on the deck the fighters stay in the gap between the hull above and the deck, where the gun can reach them
if(!title)for(const r of REB){if(r.dead)continue;r.up=Math.min(r.up??.2,.3);const u=Math.sin(r.a),L=Math.cos(r.a)>=0?1:-1;if(r.y<182&&u<0||r.y>262&&u>0)r.a+=clamp(angD(L>0?(r.y<182?.14:-.14):Math.PI+(r.y<182?-.14:.14),r.a),-4*dt,4*dt)}
for(let i=q.eb.length;i--;){const b=q.eb[i];b.x+=b.vx*dt;b.y+=b.vy*dt;b.l-=dt;let gone=b.l<=0;if(!gone&&!b.reb&&hitRebel(b))gone=true;if(!gone&&b.reb){if(title){if(inWarship(s,b.x,b.y)&&Math.random()<dt*14){gone=true;sparks(b.x,b.y,b);hitWarship(s,b.x,b.y,b.dmg)}}
else{const man=Math.abs(b.x-pl.x)<14&&b.y>OPF-34&&b.y<OPF;if(man||b.y>=OPF-1){gone=true;b.y=Math.min(b.y,OPF-2);sparks(b.x,b.y,b);q.hull=Math.max(0,q.hull-(man?OSD.man:OSD.deck));if(man)SHK=Math.max(SHK,.1)}}}if(gone)q.eb.splice(i,1)}
for(let n=0;n<4;n++)for(let i=BUL.length;i--;){const b=BUL[i],d=dt/4*BSP;b.x+=b.vx*d;b.y+=b.vy*d;b.l-=d;const r=hitRebel(b);if(r||b.l<=0||b.y<136){if(r)TX.push({x:b.x,y:b.y-8,s:'-'+b.dmg,l:.5,c:'#d9c4ff'});BUL.splice(i,1)}}}
//@ osFx 247wfz
function osFx(dt){opTick(dt);const old=(L,f)=>{for(let i=L.length;i--;){const c=L[i];if(f)f(c);c.l-=dt;if(c.l<=0)L.splice(i,1)}};
old(LGT);old(FL,f=>{if(!f.hit&&!f.m)flashInit(f);else if(f.vx!==undefined){f.x+=f.vx*dt;f.y+=f.vy*dt}});old(TX,c=>{c.y-=22*dt});
old(SHL,c=>{if(c.rest)return;c.vy+=520*dt;c.x+=c.vx*dt;c.y+=c.vy*dt;c.r+=c.vr*dt;if(c.y>=OPF-1){c.y=OPF-1;c.vy*=-.38;c.vx*=.55;c.vr*=.5;if(Math.abs(c.vy)<25){c.rest=1;c.r=Math.round(c.r/Math.PI)*Math.PI}}});
old(DEB,c=>{c.vy+=500*dt;c.x+=c.vx*dt;c.y+=c.vy*dt;c.r+=c.vr*dt});old(P,p=>{if(p.sk)sparkStep(p,dt);else{p.x+=p.vx*dt;p.y+=p.vy*dt;p.vy+=p.g*dt}});if(P.length>1400)P.splice(0,P.length-1400)}
//@/
// the camera. now = jump there at once
//@ osLook 1hhbv92
function osLook(now){const q=OSC,dt=q.dt||0,W=VW,H=VH,sk=()=>SHK>0?(Math.random()-.5)*14*SHK*zoom:0;
if(q.mode==='ship'){const s=q.ship,T=q.T;let Z=2.6+2*clamp(T/5,0,1)**.7,x=40+(s.x-40)*clamp((T-1.2)/4,0,1),y=0;if(q.tq>=0){const C=titleCam(q.tq,W,H),u=clamp((q.tq-3.4)/3.4,0,1),w=u*u*(3-2*u),E=warAt(s,[795,351]);Z*=(titleCam(0,W,H).z/C.z)**1.18;x+=(E.x-(C.x-W/2)*Z-x)*w;y+=(E.y-(C.y-H/2)*Z-y)*w}
zoom=Z;VWz=Math.ceil(W*Z);VHz=Math.ceil(H*Z);camX=x-VWz/2+sk();camY=y-VHz/2+sk();return}
if(PAN.L&&!now){panCam(dt);camY=Math.min(camY+Math.round(SWAY.hv),OPH-VHz-8);return}
const f=q.f,Z=f?.78:q.nr===1?1.25:.9;zoom=now?Z:zoom+(Z-zoom)*Math.min(1,dt*3);VWz=Math.ceil(W*zoom);VHz=Math.ceil(H*zoom);let x,y;
if(f){if(f.st==='hit'){x=q.cx;y=q.cy+16}else{x=f.x+VWz*.12;y=f.y+VHz*(f.st==='glide'?.2:f.st==='dive'?.1:.08)}}else{x=pl.x+(q.gun?(mx-W/2)*.4:pl.face*18);y=OPF-VHz*(q.nr===1?.24:.27)+(q.man?clamp((my-H*.6)*.2,-26,4):0)}
const k=now?1:Math.min(1,dt*(f?5:3.5));q.cx=(now?x:q.cx+(x-q.cx)*k);q.cy=(now?y:q.cy+(y-q.cy)*k);camX=Math.round(clamp(q.cx-VWz/2,0,Math.max(0,q.o.w-VWz))+sk());camY=Math.round(clamp(q.cy-VHz/2,0,OPH-VHz)+sk()+SWAY.hv)}
//@/
// the start screen
//@ osMenuStep 1jf1gzu
function osMenuStep(dt){const q=OSC;zoom=.78;VWz=Math.ceil(VW*zoom);VHz=Math.ceil(VH*zoom);camX=Math.round(60+(Math.sin(q.T*.03)+1)*70);camY=112;if(CUT){cutTick(dt);return}
const B=osMenu(HUDC.width,HUDC.height),x=mx*hudS,y=my*hudS,h=B.findIndex(b=>x>=b.x&&x<b.x+b.w&&y>=b.y&&y<b.y+b.h);if(h>=0&&(x!==q.mx||y!==q.my))q.sel=h;q.mx=x;q.my=y;if(osKey('KeyW','KeyS','ArrowUp','ArrowDown'))q.sel=1-q.sel;
if(osKey('Enter','Space','KeyE')||q.tap.mouse&&h>=0){mdown=false;const n=q.sel;cutTo(()=>n?osEnd():osGo(0),{shut:.5,hold:.2})}
// paint the slow pictures now, one at a time, so that nothing stops later
const J=q.job??=[()=>osCalmAll(),...OPN.filter(o=>o.paint).map(o=>()=>opPlace(o)),()=>osWarAll(),()=>warPic(),()=>{for(let i=0;i<5;i++)osPuff(i)}];if(q.T>.4&&J.length&&(q.jt=(q.jt||0)+1)%4===0)J.shift()()}
//@/
// draws a sky once where nobody sees it, which paints its clouds
//@ osAll 12mgzbg
const osAll=o=>{const c=mkCv(8,8),G=g,x=camX,y=camY;g=c.getContext('2d');camX=600;camY=60;try{for(const l of opLayers(o))l[1](400,216)}finally{g=G;camX=x;camY=y}},osCalmAll=()=>osAll(OPN[0]),osWarAll=()=>osAll(OPN[1]);
//@ osMenu wxbb7l
const osMenu=(W,H)=>['Start','Straight to the city'].map((s,i)=>({s,x:Math.round(W/2-110),y:Math.round(H*.6)+i*28,w:220,h:20}));
//@ osPeople 3cquca
function osPeople(){const q=OSC,gu=a=>a.gun?gunSpec(WEAP[a.gun].grid):null,one=(a,L,o)=>drawRig(a,L,a.act?{noArm:1,rot:a.rotA,noShadow:!a.ground,...o}:{gun:gu(a),...o});
for(const a of q.A)one(a,a.L);if(q.gun)dgDraw(q.gun,q.man?()=>dgMan(q.gun,pl,q.look):null);if(!q.man)one(pl,q.look);if(q.S)for(const a of q.A)if(a.hk&&a.hk.F)one(a,a.L,{armOnly:1})}
//@/
// smoke, sparks and pieces: add = the glowing ones, drawn on the light
//@ osBits cekfft
function osBits(add){for(const p of P){if(!p.add!==!add)continue;if(p.sk){drawSpark(p);continue}const k=1-p.l/p.m,s=Math.max(1,Math.round(p.s0+(p.s1-p.s0)*k));g.globalAlpha=clamp(p.a*Math.min(1,p.l/p.m*1.5),0,1);R(g,Math.round(p.x-camX-s/2),Math.round(p.y-camY-s/2),s,s,p.c);if(add)glow(p.x-camX,p.y-camY,p.gr?p.gr+4:3,p.c,.5*(1-k))}g.globalAlpha=1;
if(!add)for(const c of DEB){g.save();g.globalAlpha=Math.min(1,c.l/2);g.translate(Math.round(c.x-camX),Math.round(c.y-camY));g.rotate(c.r);g.drawImage(c.img,-c.ox,-c.oy);g.restore()}}
//@/
// the light of shots, on the light canvas
//@ osLight 4bvxtu
function osLight(){flashLights();opFire();if(STRAY.on)strayDraw();for(const b of OSC.eb)drawTracer(b.ship?{...b,trc:EMPT}:b);for(const b of BUL)drawTracer(b);for(const f of FL){const x=f.x-camX,y=f.y-camY,k=f.l/(f.hit?.05:.07);if(f.hit){glow(x,y,11,'#ff6a18',.55*k);glow(x,y,3,'#ffd8b0',.9*k)}else if(f.m)drawFlash(f,x,y)}osBits(1);g.globalAlpha=1}
//@ osSky 1q5xn5y
function osSky(W,H){const q=OSC,L=opLayers(q.o),S=q.mode;if(S!=='calm'&&S!=='war')return;const cut=S==='calm'?4:3;for(let i=0;i<cut;i++)L[i][1](W,H);streetLayer(W,H,()=>{if(q.f)drawFalcon(q.f.x-camX,q.f.y-camY,q.f.q)});osBits(0);for(let i=cut;i<L.length;i++)L[i][1](W,H);g.globalAlpha=1;
const G=g;g=litOpen(litg,W,H);if(S==='calm')opSun(W*.72-camX*.02+0,176-camY,.45,W);if(q.f){cutOut(OLS,0,0,W,H,.8);opRim(S==='calm'?.7:.6,-.7,S==='calm'?'#ffe0a8':'#ffb070',.7,W,H)}osLight();if(q.white>0)opWhite(q.white,W,H);g=G}
//@ osRoom es7d0w
function osRoom(W,H){const q=OSC,L=opLayers(q.o),n=L.length-1,Q=osRoom.b||=[];
if(n){const G=g,b=bufCv(Q,W,H),k=b.k;g=k;k.setTransform(1,0,0,1,0,0);k.imageSmoothingEnabled=false;k.globalAlpha=1;const y=camY;camY=Math.round(camY-SWAY.hv);for(let i=0;i<n;i++)L[i][1](W,H);camY=y;g=G;
// the horizon tips, so you see the ship lean
const a=SWAY.a*.7;g.save();if(Math.abs(a)>.002){g.translate(W/2,H/2);g.rotate(-a);const z=1+Math.abs(a)*2;g.scale(z,z);g.translate(-W/2,-H/2)}g.drawImage(b,0,0,W,H,0,0,W,H);g.restore()}
drawRebels(1);osBits(0);L[n][1](W,H);streetLayer(W,H,osPeople);
for(const c of SHL){const x=Math.round(c.x-camX),y=Math.round(c.y-camY);R(g,x,y,2,1,'#b98cff')}
const id=q.o.id,am=OPC.amb[{guns:'gun',cabin:'hall',hold:'cell',top:'deck'}[id]];g.globalCompositeOperation='multiply';R(g,0,0,W,H,n&&id!=='cabin'?lerpC(am,'#ffffff',.55):lerpC(am,'#ffffff',.3));g.globalCompositeOperation='source-over';
const G=g;g=litOpen(litg,W,H);PPL.length=0;for(const o of [...q.A,pl]){const k=o.act&&o.rp&&Math.abs(o.rp[1])>1.2;PPL.push({o,x:o.x,b:o.y,l:0,g:1,flat:k,h:k?11:o.duck?24:33,x0:o.x-(k?14:4.6),x1:o.x+(k?14:4.6),y0:o.y-(k?11:33),y1:o.y})}
opLamps(q.fix.filter(f=>f.k!=='soft'),.8);for(const f of q.fix)if(f.k==='soft'&&vis2(f.x,f.y,60))glowE(f.x-camX,f.y-camY,f.w/2+10,f.h/2+9,OPC.emp[0],.32);
if(id==='top')opLamps([{k:'spot',x:962,y:OPF-72,to:{x:Math.min(pl.x,1176),y:OPF-8},o:.12,r:300,a:pl.y>OPF+30?.2:.7,c:'#b48cff'}]);if(n&&id!=='cabin'){opRim(.8,-.5,'#ffb888',.5,W,H)}
if(q.gun){g.save();g.beginPath();g.rect(0,138-camY,W,H*2);g.clip();osLight();g.restore()}else osLight();g=G}
//@/
// the airship from outside: the sky stays as it was, the ship is drawn finer and straight onto the screen
//@ osShip 197fy4w
function osShip(){const q=OSC,W=VWz,H=VHz,c=cv.getContext('2d'),S=cv.width/W,B=osShip.b||=[[],[]],L=opLayers(q.o),zx=.78+.22*clamp(q.T/5,0,1),w=Math.ceil(VW*zx),h=Math.ceil(VH*zx),X=camX,Y=camY,G=g,down=q.T*q.T*2.2;
const back=(j,i0,i1,dy)=>{const b=bufCv(B[j],w,h);g=b.k;g.setTransform(1,0,0,1,0,0);g.imageSmoothingEnabled=false;g.globalAlpha=1;g.clearRect(0,0,w+2,h+2);camX=Math.round(q.bx-w/2);camY=Math.round(q.by-h/2-dy);for(let i=i0;i<i1;i++)L[i][1](w,h);camX=X;camY=Y;g=c;g.globalAlpha=1;g.setTransform(1,0,0,1,0,0);g.imageSmoothingEnabled=false;g.drawImage(b,0,0,w,h,0,0,cv.width,cv.height);g.setTransform(S,0,0,S,0,0);g.imageSmoothingEnabled=true};
const wall=f=>{for(const p of q.wall)if(p.f===f){const i=osPuff(p.i),pw=i.width*p.s*1.6,ph=i.height*p.s*1.6;if(vis2(p.x,p.y,260))g.drawImage(i,p.x-camX-pw/2,p.y-camY-ph/2,pw,ph)}};
back(0,0,3,0);wall(false);drawRebels(-1);drawWarship(q.ship);drawRebels(1);osBits(0);wall(true);if(down<h)back(1,3,5,down);
g=litOpen(litg,W,H);for(const p of [[795,351,190,26,.35],[840,133,340,22,.25]]){const o=warAt(q.ship,p);glowE(o.x-camX,o.y-camY,p[2],p[3],OPC.emp[0],p[4])}osLight();c.setTransform(1,0,0,1,0,0);g=G}
//@ osHud c27r1v
function osHud(W,H){const q=OSC,k=W/VWz;g.font='8px "Press Start 2P", monospace';
if(q.nr<0){const B=osMenu(W,H);B.forEach((b,i)=>{const on=q.sel===i;panel(b.x,b.y,b.w,b.h);if(on)R(g,b.x+1,b.y+1,b.w-2,b.h-2,'#4a3aa0');txt(b.s,W/2,b.y+7,on?'#ffffff':'#97e8fc','center')});if(!paused)osArrow()}
if(q.tq>=0)drawTitle(W,H,q.tq);
if(q.gun){const G=q.gun,w=160,x=Math.round((W-w)/2);for(const c of TX)txt(c.s,(c.x-camX)*k,(c.y-camY)*k,c.c,'center');
if(q.man){dgHud(G,14,H-20);const live=REB.filter(r=>!r.dead);for(const r of live){const a=(r.x-camX)*k,b=(r.y-camY)*k;if(a<-10||a>W+10){const s=a<0?-1:1,X=clamp(a,10,W-14),Y=clamp(b,30,H-60);for(let i=0;i<5;i++)R(g,X+(s>0?i:4-i),Y-4+i,1,9-i*2,'#ff8a30')}}
const p=dgPivot(G),n=live.sort((a,b)=>Math.hypot(a.x-p.x,a.y-p.y)-Math.hypot(b.x-p.x,b.y-p.y))[0];if(n){const s=Math.max(0,Math.hypot(n.x-p.x,n.y-p.y)-43)/(DGS.speed*BSP),X=Math.round((n.x+n.vx*s-camX)*k),Y=Math.round((n.y+n.vy*s-camY)*k);for(const [a,b] of [[0,-5],[5,0],[0,5],[-5,0]])R(g,X+a-1,Y+b-1,2,2,'#ffb040')}
const X=mx*hudS,Y=my*hudS;for(const [a,b] of [[1,0],[-1,0],[0,1],[0,-1]])R(g,Math.round(X+a*6-(a<0?4:0)),Math.round(Y+b*6-(b<0?4:0)),a?5:1,b?5:1,G.hot?'#ff5040':'#d9c4ff')}
if(q.wave<OSW.length){R(g,x-1,17,w+2,7,'#05050c');R(g,x,18,w,5,'#1c1e34');R(g,x,18,Math.round(w*clamp(q.hull/100,0,1)),5,q.hull<30?'#ff5040':'#9a62ff');ptxt(g,'AIRSHIP',x,9,'#d9c4ff');const s='WAVE '+(q.wave+1)+'/'+OSW.length;ptxt(g,s,x+w-pfw(s),9,'#d9c4ff')}}
const back=(s,y,h)=>{const w=Math.ceil(g.measureText(s).width)+14;R(g,Math.round((W-w)/2),y,w,h,'#05050cb0')};if(q.say){back(q.say.s,H-63,30);txt(q.say.n,W/2,H-52,'#b98cff','center');txt(q.say.s,W/2,H-38,'#ffffff','center')}else if(q.hint&&!(CUT&&CUT.t<CUT.shut+CUT.hold)){back(q.hint,H-45,16);txt(q.hint,W/2,H-34,'#ffffff','center')};
drawCut(W,H);if(q.end){txt('The fall is not built yet',W/2,H/2-10,'#d9c4ff','center');txt('On to Seattle',W/2,H/2+6,'#ffffff','center')}
if(q.nr>=0&&q.T<4&&q.nr<4&&!CUT)ptxt(g,'Enter skips this part',W-pfw('Enter skips this part')-8,H-12,'#a4a8d8');if(paused)drawPause(W,H)}
//@ osArrow 1kk9qzg
function osArrow(){const x=Math.round(mx*hudS),y=Math.round(my*hudS);PNTR.forEach((r,j)=>{for(let i=0;i<r.length;i++)if(r[i]!=='.')R(g,x+i,y+j,1,1,r[i]==='#'?'#0a0a16':'#ffffff')})}
//@/
// one picture of the opening, in place of the city's
//@ osDraw 19w15b7
function osDraw(){const W=VWz,H=VHz,G0=g;if(!OSC.o)return;if(OSC.mode==='ship')osShip();else{WN=zoom>1.3?WQ:zoom<.8?Math.min(4,Math.floor(768/W))||1:1;WB=bufCv(WBB,W*WN,H*WN);wbx=WB.k;g=wbx;g.setTransform(WN,0,0,WN,0,0);g.globalAlpha=1;g.globalCompositeOperation='source-over';g.imageSmoothingEnabled=false;(OSC.mode==='room'?osRoom:osSky)(W,H);g.setTransform(1,0,0,1,0,0);g=G0;g.imageSmoothingEnabled=cv.width/(W*WN)<1.7;g.drawImage(WB,0,0,W*WN,H*WN,0,0,cv.width,cv.height)}
g=G0;g.imageSmoothingEnabled=true;g.globalAlpha=1;g.globalCompositeOperation='lighter';g.drawImage(LIT,0,0,cv.width,cv.height);g.globalCompositeOperation='source-over';g.imageSmoothingEnabled=false;
g=hudg;g.setTransform(1,0,0,1,0,0);g.imageSmoothingEnabled=false;g.clearRect(0,0,HUDC.width,HUDC.height);osHud(HUDC.width,HUDC.height);g=G0;wq.setTransform(1,0,0,1,0,0);wq.clearRect(0,0,WFX.width,WFX.height)}
//@/
// the keys of the city (bag, gun, planes) stay quiet during the opening
//@ osDraw+1 1l3b28p
addEventListener('keydown',e=>{if(!OSC.on||paused||e.code==='Escape'||e.code==='KeyF')return;e.stopImmediatePropagation();if(!e.repeat)OSC.tap[e.code]=1;K[e.code]=1;if(e.ctrlKey||['ArrowUp','ArrowDown','ArrowLeft','ArrowRight','Space'].includes(e.code))e.preventDefault()},true);
//@ osDraw+2 4mwqtm
cv.addEventListener('mousedown',e=>{if(OSC.on&&!e.button&&!paused)OSC.tap.mouse=1});
