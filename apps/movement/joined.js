// The opening scene in the game, from the start screen to the fall. It only joins the parts: every picture, move, light and rule comes from the app that owns it.
// Runs in the demo only, the mini game has its own version with stand-ins (opening.js). Keep the "//@" lines as they are.
// on = the opening runs instead of the city, nr = part (-1 start screen), mode = how it is drawn (calm, war, ship, room), o = place from OPN, A = people,
// S = the running move from ACTS, run = the steps of the part, eb = rebel shots, say = spoken line, look = your clothes: the imperial uniform from Characters,
// mode 'hull' = outside on the airship, where picture x = world x. arm = you carry a rifle, hp = your health there, tr = the transport, cine = a film shot, left = planes left
//@ OSC rrtw9d
const OSC={on:1,tap:{},nr:-1,sel:0,T:0,mode:'calm',o:null,A:[],S:null,go:0,run:null,wait:0,f:null,ship:null,tq:-1,gun:null,man:0,hull:100,wave:0,eb:[],wall:[],say:null,hint:'',use:0,white:0,shut:0,left:0,right:0,z:1,prev:{},fix:[],end:0,look:null,arm:0,hp:100,calm:0,tr:null,cine:0,num:0,guns:[],bg:0,rope:[],rc:0,near:0};
//@/
// rebel planes per wave, and what a hit costs the airship (deck, man at the gun) or you on foot, out of 100
//@ OSW s7nnok
const OSW=[4,5,6],OSD={deck:.25,man:.7,you:5};
//@/
// what people say. [who, line, seconds]
//@ OSL 1j4hzor
const OSL={cabin:[['Captain','How is the cargo?',2.8],['Guard','Three tubes are full, Captain. Three are empty.',3.8],['Captain','Half is enough. It goes to the lab in the far west.',4]],top:['Captain','You are a rebel spy.',2.6],
guns:['Officer','Rebel fighters! All hands to the outer guns!',3.2],hold:['Soldier','Boarders on the top deck! Hold them off!',2.6],call:['Officer','You, up to the top deck! The others stay on the guns!',3.8]};
//@/
// outside on the airship: where you can walk, the ladder from the hull to the roof, the hatch on the top deck, where people run
//@ OSO 1hip9cs
const OSO={hull:[1250,1462],roof:[636,1186],ladder:1246,step:1182,hatch:644,runs:[[1262,1448,118],[1290,1440,96],[1010,1170,110],[512,612,104],[290,470,112]]};
//@/
// the floor under x
//@ osY fenu5x
const osY=x=>OSC.mode==='hull'?cgFloor(OSC.ship,x)??900:OPF;
//@/
// changes to a place of Landscape. a and b = how far you can walk
//@ osPlace 1ofglpt
function osPlace(id,x=0,a=20,b=1e4){const q=OSC;q.o=opPlace(OPN.find(o=>o.id===id));q.mode='room';for(const L of [q.A,q.eb,q.wall,BUL,SHL,P,LGT,FL,TX,DEB,RIB,REB,OPSH])L.length=0;if(q.S)actEnd(q.S);q.S=null;q.go=0;q.gun=null;q.man=0;q.guns=[];q.arm=q.cine=q.num=q.bg=q.near=0;q.hp=100;q.tr=null;q.rope=[];q.hint='';q.say=null;q.white=0;q.left=a;q.right=b;q.f=q.ship=null;q.tq=-1;SHK=0;STRAY.on=0;PAN.L=PAN.now=null;tieTo(null);SWAY.on=SWAY.wind=0;
Object.assign(pl,{x,y:OPF,vx:0,vy:0,dz:0,u:0,ground:true,duck:false,slide:0,land:0,face:1,ang:0,ko:0,hurt:0,limp:0,bound:0,pack:0,det:0,rotA:0,hk:null,act:null,rp:null,atk:null,detained:null,climb:false,glide:false,swim:0,ads:0,kick:0,dead:0,dt:0,sf:null,hb:null,thud:0});
// Lighting wants the corner of a lamp, Landscape gives its middle. Only thin strips are drawn as a line, the others just glow
q.fix=!q.o.X?[]:q.o.X.fix.map(f=>{const c={...f,x:f.x-f.w/2,y:f.y-f.h/2};if(f.k==='door')return{...c,d:-1,b:74,r:330,c:'#c9a8ff',a:1.1};if(f.k==='bars')return{...c,n:4,sx:-34,sy:48,r:230,c:'#a98cff',a:1.2};if(f.k==='lamp')return{...f,r:clamp(Math.max(f.w,f.h)*1.7,22,70),a:f.h>40?.45:.6};return Math.min(f.w,f.h)>2?{...f,k:'soft'}:{...c,a:.6}})}
//@ osGo 2gyjdl
function osGo(n){const q=OSC;q.nr=n;q.T=0;q.wait=0;q.run=[osTitle,osDeck,osCabin,osCell,osTop][n]?.();if(!q.run)osEnd()}
//@/
// back to the start screen, from the list of places in dev mode too
//@ osBegin 128yqhz
function osBegin(){const q=OSC;q.on=1;q.look=uniformLook();q.nr=-1;q.T=0;q.run=null;q.end=0;CUT=null;inside=null;inPal=true;osPlace('calm');q.mode='calm';zoom=.78;camX=60;camY=112}
//@/
// out of the opening, into the flat
//@ osEnd 1493hm9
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
//@ osTitle 1izr5b5
function*osTitle(){const q=OSC;osPlace('calm');q.mode='calm';const f=q.f={x:430,y:176,vx:42,vy:0,st:'glide',s:0,q:falGlide(0)};cutTo(null,{shut:0,hold:0});osLook(1);
yield 13;f.st='dive';f.s=0;yield osFor(2.6,k=>{f.vx=42+60*k;f.vy=74*k;q.white=clamp((k-.55)/.42,0,1)});yield .3;
// below the clouds: it flies on through the battle, shells burst around it
const s0=f;osPlace('battle');q.mode='war';q.f=Object.assign(s0,{x:170,y:70,vx:80,vy:50,st:'out',s:0});q.white=1;osLook(1);
yield osFor(1.7,k=>{q.white=1-k;f.vy=50*(1-k);f.vx=80-22*k});let n=.8,m=0;
yield osFor(6.5,()=>{if((n-=q.dt)<0){n=.7+Math.random()*1.1;m++;const a=Math.random()*6.28,r=46+Math.random()*60;opFlak(f.x+Math.cos(a)*r+30,f.y+Math.sin(a)*r*.7,16+Math.random()*14,m%2?'emp':'reb');if(r<74)SHK=.12;f.vy=(a<Math.PI?-1:1)*(12+Math.random()*12)}f.vy+=((96-f.y)*.5-f.vy)*q.dt*1.2});
strayShot(f.x+f.vx*.7,f.y+f.vy*.4,.32,460,.7);yield()=>f.st==='hit';yield 4.4;
// the airship comes out of the cloud
q.mode='ship';q.T=0;q.bx=camX+VWz/2;q.by=camY+VHz/2;q.f=null;P.length=0;const s=q.ship=newWarship(-1250,0);s.vx=390;SHK=.5;
for(let i=0;i<130;i++){const u=Math.random()*2-1,v=Math.random()*2-1;q.wall.push({i:i%5,x:-1000+u*900,y:-30+v*330*Math.sqrt(1-u*u*.8),f:i%3>0,s:1.2+Math.random()*1.3})}
for(let i=0;i<9;i++)osFoe(i%3?1:-1,700+i*60);yield 8;
q.tq=0;yield()=>q.tq>=TIT.end;osNext()}
//@ osNext wmuvlc
function osNext(){cutTo(()=>osGo(OSC.nr+1),{shut:0,hold:0})}
//@/
// a rebel who goes for the airship
//@ osFoe 1az5y8m
function osFoe(z,far){const p=OSC.ship,s=Math.random()<.5?-1:1,r=spawnRebel(p.x+s*far,p.y-260+Math.random()*520,s>0?Math.PI:0,z,osHullAt());r.pick=osHullAt}
//@/
// 2. the attack. First the gun deck inside: crew running, soldiers on the guns, and the order to go to the outer guns
//@ osDeck iblhze
function*osDeck(){const q=OSC;osPlace('guns',128,96,1040);SWAY.on=.8;SWAY.wind=0;for(const c of DKCREW)osMan(deckLook(c.i),c.a+(c.b-c.a)*Math.random(),1,{run:[c.a,c.b,c.v,c.w]});
for(const [x,i] of [[q.o.X.gun[0],0],[826,5]]){const G=dgMake(x,OPF);G.L=deckLook(i);G.o={x,y:OPF,vx:0,vy:0,walk:0,face:1,ang:0,ox:x,ground:true};q.guns.push(G)}
const O=osMan(LKDECK,236,-1);osLook(1);q.near=2.4;yield 1.6;yield osSpeak(OSL.guns);O.run=[236,420,70];q.hint='A and D to walk, hold Shift to run. The outer guns are to the right';
yield()=>pl.x>1000;q.hint='';tieTo('lock');let d=0;cutTo(()=>{d=1},{shut:.7,hold:.8});yield()=>d;yield*osOuter()}
//@/
// then outside on the airship: guns, planes, the rebel who crashes onto the hull, the transport with the boarders, the top deck
//@ osOuter 1uczq7h
function*osOuter(){const q=OSC;osPlace('fight',1262,...OSO.hull);q.mode='hull';q.T=0;q.ship=newWarship(800,461);pl.y=osY(pl.x);q.arm=1;q.bg=4;q.open=q.ejected=q.fight=q.up=0;q.hull=100;SWAY.on=.5;q.C=cgMake(q.ship,LKCREW);OSO.runs.forEach(([a,b,v],i)=>osMan(deckLook(i+1),a+(b-a)*Math.random(),1,{run:[a,b,v]}));osLook(1);
q.hint='Every gun is manned. Go to one and take over with E';yield()=>q.man;q.hint='Aim with the mouse, hold the button to fire. It overheats';yield 3.5;q.hint='';
for(q.wave=0;q.wave<OSW.length;){osWave(OSW[q.wave]);const last=q.wave===OSW.length-1,n0=q.C.n;let w=0;
// Guns drops the shells. The first one that throws you off your gun is followed by the rebel who crashes next to you
yield dt=>{w+=dt;q.num=osLeft();if(q.C.fly)q.hint='';else if(!q.man&&!q.hint&&q.C.n)q.hint='Back to a gun. E to take over';else if(q.man)q.hint='';return q.hull<=0||q.num<=(last?2:0)||!q.ejected&&q.C.n>n0&&!q.C.fly&&!q.man};
if(q.hull<=0){q.hint='The airship took too many hits. Again';for(const r of REB)boom(r.x,r.y,.6);REB.length=q.eb.length=0;SHK=.6;yield 3;q.hull=100;q.hint='';continue}
if(!q.ejected&&q.C.n>n0&&!q.C.fly){q.ejected=1;yield*osCrash();yield dt=>{q.num=osLeft();if(!q.man)q.hint='Back to a gun. E to take over';else q.hint='';return q.num<=(last?2:0)}}
q.wave++;q.hull=Math.min(100,q.hull+25);if(q.wave<OSW.length)yield 3}
q.hint='';yield*osBoarders()}
//@/
// planes of a wave: they come from both sides, half of them go for you, the others for the airship
//@ osWave 1ngrezy
function osWave(n){for(let i=0;i<n;i++){const s=i%2?1:-1,r=spawnRebel(s>0?1700+i*130:-120-i*130,60+Math.random()*190,s>0?Math.PI:0,1,i%2?osHullAt():null);if(r.tgt)r.pick=osHullAt;r.wv=1}}
//@ osLeft 1grnpjy
const osLeft=()=>REB.filter(r=>r.wv&&!r.dead).length;
//@/
// a fighter is hit over the hull. Its pilot flies out, smashes onto the hull, gets up and shoots at you
//@ osCrash vmhgku
function*osCrash(){const q=OSC,to=clamp(pl.x+(pl.x<1350?95:-95),1262,1450),s=to>pl.x?1:-1,r=spawnRebel(to+s*430,osY(to)-250,s>0?Math.PI:0,1,[to,60]);r.hp=1e4;r.cd=99;q.hint='';
yield dt=>{r.a=Math.atan2(osY(to)-215-r.y,to+s*70-r.x);return Math.abs(r.x-to-s*120)<16};
r.hp=0;r.dead=.001;r.end=2.2;r.spin=s*1.2;boom(r.x,r.y,.8);SHK=.25;const S=1.25,v=throwPilot(r,[to,osY(to)],S,430),a=osMan(rebelLook(r.v),r.x,-s,{gun:'pistol',reb:1,hp:55,thr:1});rebThrow(a,v.x,v.y,to,osY,S);
panTo([{x:()=>(a.x+pl.x)/2,y:()=>Math.min(a.y,pl.y)-26,z:300/VW,d:.8,hold:2.6},{back:1,d:.1}]);yield 3.2;PAN.L=PAN.now=null;q.hint='He is still alive. Shoot him with the left button';let w=0;
yield dt=>{w+=dt;if(w>16&&!a.dead)osKill(a,{x:a.x,y:a.y-20,vx:400,vy:0});return a.dead};q.hint='';yield 1.6}
//@/
// only a few planes are left: the transport drops boarders on the top deck, two soldiers come out and are shot, and you are called up
//@ osBoarders 18lhd8
function*osBoarders(){const q=OSC,Z=w=>w/VW;q.cine=1;q.num=0;q.C.rain=0;q.bg=2;tieTo('lock');const T=q.tr=newTransport(-560,-20,{to:[800,188],n:5,stay:0});
panTo([{x:()=>Math.max(420,Math.min(800,T.x+140)),y:190,z:Z(820),d:3.2,hold:1},{x:806,y:226,z:Z(560),d:3.4,hold:99}]);yield()=>T.sent>=3;
q.open=1;yield .7;const S=[0,1].map(i=>osMan(LKCREW,OSO.hatch-i*4,1,{gun:'erifle',hp:30,doom:1,cd:.7+i*.5}));osWalk(S[0],712,96);osSpeak(OSL.hold);yield .55;osWalk(S[1],680,92);let w=0;
yield dt=>{w+=dt;for(const [i,a] of S.entries())if(!a.dead&&w>2.6+i*1.5){const b=q.A.find(c=>c.reb&&!c.dead&&!c.thr);osKill(a,{x:a.x,y:a.y-20,vx:b&&b.x<a.x?420:-420,vy:0})}return S.every(a=>a.dead)&&T.sent>=T.n&&!T.men.length};
yield 1.6;T.leave=1;q.open=0;yield 1.4;
// back to you
panTo([{x:()=>pl.x,y:()=>pl.y-34,z:Z(430),d:2.6,hold:.2}]);yield 1.4;osSpeak(OSL.call);yield 1.4;if(q.man)cgLeave(q.C);q.cine=0;tieTo(null);q.arm=q.up=1;
for(const a of q.A)if(a.run&&a.x>500){a.run=a.to=null;a.vx=0;a.duck=1}for(const i of [0,1])osMan(LKCREW,1120+i*34,-1,{gun:'erifle',hp:120,crew:1,cd:1+i*.6});q.hint='Climb the ladder on the left. W or E';
yield()=>pl.x<OSO.ladder+22&&pl.ground&&osKey('KeyE','KeyW','ArrowUp');yield*osClimb();
q.left=OSO.roof[0];q.right=OSO.roof[1];q.fight=1;q.hint='Take the deck back. Left button to shoot, C to duck';let h=6;
for(;;){yield dt=>{if((h-=dt)<0)q.hint='';return pl.dead||!q.A.some(a=>a.reb&&!a.dead)};if(!pl.dead)break;
// shot down: once more from the ladder
yield 2.2;let d=0;cutTo(()=>{d=1},{shut:.6,hold:.6});yield()=>d;Object.assign(pl,{dead:0,dt:0,duck:false,sf:null,hb:null,thud:0,rp:null,x:OSO.step,y:osY(OSO.step),vx:0});q.hp=100;tieTo(null);q.eb.length=0;for(const a of q.A){if(a.reb&&!a.dead)a.hp=45;if(a.crew)Object.assign(a,{dead:0,hp:120,sf:null,hb:null,thud:0,rp:null,x:1130})}osLook(1)}
q.fight=0;yield 1.2;q.open=1;q.hint='The deck is clear. Go in through the hatch on the left';
yield()=>{const d=Math.abs(pl.x-OSO.hatch)<24;if(d)q.hint='E  Go inside';return d&&osKey('KeyE','KeyW','ArrowUp')};q.hint='';tieTo('lock');cutTo(()=>osGo(2),{shut:.7,hold:.6})}
//@/
// up the ladder from the hull to the roof
//@ osClimb 1b0pyv6
function*osClimb(){const q=OSC,x0=pl.x,y0=pl.y,y1=osY(1236);q.hint='';q.busy=1;tieTo('lock');const up=k=>{pl.climb=true;pl.ground=false;pl.walk+=q.dt*9;pl.face=-1;pl.y=y0+(y1-y0)*k};q.busy=2;
yield osFor(.35,k=>{pl.x=x0+(OSO.ladder-x0)*k;pl.walk+=q.dt*8;pl.face=-1});yield osFor(1.5,up);pl.climb=false;pl.ground=true;yield osFor(.6,k=>{pl.x=OSO.ladder+(OSO.step-OSO.ladder)*k;pl.y=osY(Math.min(1236,pl.x));pl.vx=-60;pl.walk+=q.dt*9});pl.vx=0;q.busy=0;tieTo(null)}
//@/
// a shell hits the airship at x
//@ osBlast 1n5397i
function osBlast(x,f){const q=OSC;if(q.mode==='room')x=clamp(x,170,1030);const y=osY(x);swayHit(x>pl.x?1:-1,f);LGT.push({x,y:y-8,r:110,c:'#ff9040',l:.4,m:.4});boom(x,y-6,.8);bsFlash(x,y,1.4);puff(x,y-8,16,'#3a3444',90);for(let i=0;i<9;i++)P.push({x,y:y-4,vx:(Math.random()-.5)*60,vy:-20-Math.random()*50,g:-6,l:1.6,m:1.6,s0:4,s1:14,c:i%2?'#2a2632':'#4a4450',a:.6});q.hull=Math.max(1,q.hull-1);
for(const a of q.A)if(a.run&&Math.abs(a.x-x)<90){a.duck=1;a.low=.8+Math.random()*.8;a.to=null;a.vx=0}}
//@/
// 3. overhearing the captain, and the hand over your mouth
//@ osCabin 1yzlxlo
function*osCabin(){const q=OSC;osPlace('cabin',58,34,484);const c=osMan(LKCAPT,742,-1),g1=osMan(LKHIGH,694,1),w=osMan(LKCREW,560,1);SWAY.on=.3;osLook(1);q.hint='There are voices behind the captain’s door';
yield()=>pl.x>452;q.hint='';tieTo('lock',{duck:1,face:1});yield osFor(.5,()=>{pl.x=Math.min(484,pl.x+60*q.dt)});
panTo([{x:656,y:OPF-52,z:.72,d:3,hold:99}]);yield 2.8;const L=OSL.cabin;yield osSpeak(L[0]);yield osSpeak(L[1]);c.face=1;osWalk(c,778,24);yield osSpeak(L[2]);
yield .8;panTo([{x:480,y:OPF-32,z:.5,d:1.8,hold:99}]);yield 1.5;const G=osMan(LKCREW,438,1);q.S=actGo('grab',{you:pl,guard:G},484);q.go=1;
// held: the move waits here while you struggle with A and D
yield()=>q.S.t>=1.5;q.go=0;tieTo('grab',{dir:-1,pull:9});q.hint='A and D to struggle';let u=0;
yield dt=>{u+=dt;const x=pl.x;tieCtl(dt,{ix:(K.KeyD||K.ArrowRight?1:0)-(K.KeyA||K.ArrowLeft?1:0)});q.S.x=clamp(q.S.x+pl.x-x,446,488);q.S.t=1.4+.525*(1-Math.cos(u*(2+TIED.fight*3)));return u>3.4};
q.hint='';tieTo('lock');q.S.t=Math.max(q.S.t,2.2);q.go=1}
//@/
// 4. somebody straps the glider on you
//@ osCell 10gkar6
function*osCell(){const q=OSC;osPlace('hold',840,780,900);tieTo('lock');SWAY.on=.3;const F=osMan(LKFRND,796,1);q.S=actGo('friend',{you:pl,friend:F},840);panTo([{x:836,y:OPF-26,z:.42,d:0},{x:830,y:OPF-34,z:.52,d:9,hold:99}]);yield()=>!CUT||CUT.t>CUT.shut+CUT.hold+2.2;q.go=1}
//@/
// 5. the top deck, the captain, the kick
//@ osTop 1efxxin
function*osTop(){const q=OSC;osPlace('top',1166,1150,1176);Object.assign(pl,{bound:1,pack:1,det:2,face:-1});SWAY.on=.45;SWAY.wind=0;tieTo('lock',{face:-1});
const X=1150,g1=osMan(LKHIGH,X-44,1),g2=osMan(LKHIGH,X-64,1);for(const x of [84,106,128])osMan(LKHIGH,X-x,1);const c=osMan(LKCAPT,X-170,1);
panTo([{x:X-10,y:OPF-26,z:.42,d:0,hold:2.4},{x:X-70,y:OPF-54,z:.86,d:4,hold:99}]);yield()=>!CUT;tieTo('bound',{face:-1});q.hint='Your arms are tied. A and D to shuffle';yield 3.6;osWalk(c,X-12,30);yield()=>c.to==null;yield 1;
q.hint='';tieTo('lock',{face:-1});yield osFor(.5,()=>{pl.x+=(X+16-pl.x)*Math.min(1,q.dt*10)});panTo([{x:X+4,y:OPF-30,z:.5,d:1.6,hold:99}]);yield 1.6;
q.S=actGo('kick',{you:pl,captain:c,guard1:g1,guard2:g2},X);q.go=1;yield()=>q.S.t>3.3;panTo([{x:()=>pl.x+4,y:()=>pl.y-12,z:.66,d:.4,hold:99}]);yield()=>q.S.t>4.3;cutTo(()=>{q.end=1;q.go=0;tieTo('lock')},{shut:.7,hold:9});yield 3.6;osEnd()}
//@/
// the moments of a move: a blow, blacking out, hitting the floor
//@ osEvent 4m053y
function osEvent(e){const q=OSC;if(e==='hit'){SHK=.3;if(q.nr===4)puff(pl.x-4,pl.y-14,5,'#8a7aa8',50)}else if(e==='thud'){puff(pl.x,OPF-2,7,'#8a88a0',50)}else if(e==='grab')SHK=.12;else if(e==='speak')osSpeak(OSL.top);else if(e==='dark')cutTo(()=>osGo(q.nr+1),{hit:true})}
//@/
// one step of the opening, in place of the city's
//@ osStep 6tterz
function osStep(dt){const q=OSC;if(!q.o)osBegin();q.dt=dt;t+=dt;q.T+=dt;RDT=dt;msgT=0;fade=0;
// the picture of the mountains arrives a moment after the start
if(q.nr<0){if(q.T<2)delete OPK.c0;osMenuStep(dt);osPrev();return}
if(q.say&&(q.say.l-=dt)<=0)q.say=null;SHK=Math.max(0,SHK-dt);
if(osKey('Enter')&&!CUT){if(q.nr>3)osEnd();else cutTo(()=>osGo(q.nr+1),{shut:.3,hold:.2});osPrev();return}
for(let i=0;i<9&&q.run;i++){if(typeof q.wait==='function'?!q.wait(i?0:dt):(q.wait-=i?0:dt)>0)break;const r=q.run,v=r.next();if(!q.on)return;if(q.run!==r)break;if(v.done){q.run=null;break}q.wait=v.value??0}
if(cutTick(dt)&&!q.on)return;if(q.f)osFalcon(dt);if(q.tq>=0)q.tq+=dt*.72;
if(q.mode==='room'||q.mode==='hull'){if(!q.S)osFoot(dt);if(q.S&&q.go&&!actTick(q.S,dt*.82,osEvent))q.go=0;if(q.S&&q.S.t>0&&!q.go)for(const k in q.S.bodies)actBody(q.S.bodies[k],0);
if(q.S)for(const k in q.S.bodies){const b=q.S.bodies[k];b.y+=OPF-gAt(q.S.x)}
for(const a of q.A)if(a.to!=null){const d=a.to-a.x;a.vx=Math.sign(d)*a.v;a.face=Math.sign(d)||a.face;a.walk+=dt*clamp(a.v*.17,5,21);if(Math.abs(d)<=a.v*dt){a.x=a.to;a.to=null;a.vx=0}else a.x+=a.vx*dt}osCrowd(dt)}
osFight(dt);osFx(dt);osLook(0);osPrev()}
//@ osPrev 19uh8rm
function osPrev(){OSC.tap={};for(const k in K)OSC.prev[k]=K[k];OSC.pm=mdown}
//@/
// walking, jumping, crouching on a flat deck, with the same speeds as in the city
//@ osFoot 151np82
function osFoot(dt){const q=OSC;if(q.busy||pl.dead)return;const free=!CUT||CUT.t>CUT.shut+CUT.hold+.4;let c={ix:0,jump:false,run:false,duck:false};if(free&&!q.man&&!q.cine)c={ix:(K.KeyD||K.ArrowRight?1:0)-(K.KeyA||K.ArrowLeft?1:0),jump:!!K.Space,run:!!(K.ShiftLeft||K.ShiftRight),duck:!!(K.ControlLeft||K.ControlRight||K.KeyC)};
c=tieCtl(dt,c);if(pl.land>0)pl.land-=dt;pl.duck=c.duck&&pl.ground;const sp=pl.duck?34:c.run?128:78;pl.vx+=((c.ix||0)*sp-pl.vx)*Math.min(1,dt*14);if(c.jump&&!q.jp&&pl.ground){pl.vy=-238;pl.ground=false}q.jp=c.jump;
// the lean of the deck pushes you, but not into the walls of the city below
{const x=pl.x;swayTick(dt);pl.x=x+(!q.man&&!q.cine&&!TIED.k&&pl.ground&&Math.abs(SWAY.a)>.05?SWAY.a*(pl.duck?60:210)*dt:0)}
const F=osY(pl.x);if(!pl.ground){pl.vy=Math.min(420,pl.vy+640*dt);pl.y+=pl.vy*dt;if(pl.y>=F){if(pl.vy>200){pl.land=.13;puff(pl.x,F-1,5,'#8a88a0',40)}pl.y=F;pl.vy=0;pl.ground=true}}else pl.y=F;
pl.x=clamp(pl.x+pl.vx*dt,q.left,q.right);if(Math.abs(pl.vx)>8)pl.walk+=dt*clamp(Math.abs(pl.vx)*.17,5,21)*(Math.sign(pl.vx)*pl.face||1);if(q.arm&&!q.cine&&!TIED.k&&!q.man)osRifle(dt,free);else if(!TIED.face&&!q.man&&Math.abs(pl.vx)>8&&c.ix)pl.face=Math.sign(c.ix)}
//@ osFalcon 1yi68af
function osFalcon(dt){const q=OSC,f=q.f;f.s+=dt;f.x+=f.vx*dt;f.y+=f.vy*dt;
if(f.st==='glide'){const k=clamp(Math.sin(t*.8)*5-3,0,1);f.q=falMix(falGlide(t),falFlap(t),k);f.y+=Math.sin(t*1.3)*4*dt}else if(f.st==='dive')f.q=falDive(t,clamp(f.s/.7,0,1));else if(f.st==='out')f.q=falMix(falDive(t,1),falGlide(t),clamp(f.s/.9,0,1));else{f.vy+=(58-f.vy)*dt*1.1;f.q=falHit(Math.min(f.s,.1)+Math.max(0,f.s-.1)*.7,f.q0);falDrip(dt,f.x,f.y,f.vx,f.vy,f.s)}
if(strayStep(dt)&&f.st!=='hit'){f.st='hit';f.s=0;f.q0=f.q;f.vx=20;f.vy=-14;SHK=.35;falFeathers(f.x,f.y,20);falBlood(f.x,f.y,46)}}
//@/
// everybody on board: crew that runs back and forth, soldiers and boarders who shoot, the dead
//@ osCrowd 1drqmws
function osCrowd(dt){const q=OSC,hull=q.mode==='hull';
// shells that come down near you, at changing distances
if(q.near&&!q.cine&&(q.nt=(q.nt??2)-dt)<0){q.nt=q.near*(.7+Math.random()*.8);const s=Math.random()<.5?-1:1;osBlast(clamp(pl.x+s*(70+Math.random()*190),hull?1250:0,hull?1500:1e4),.35+Math.random()*.25)}
for(const a of q.A){if(a.dead){a.dt+=dt;if(a.dt<1.2&&Math.random()<dt*26)bleed(a);continue}
if(a.thr){rebTick(a,dt,pl.x,pl.y-16,e=>{if(e==='thud'){SHK=Math.max(SHK,.35);puff(a.x,osY(a.x)-2,12,'#8a88a0',70);for(let i=0;i<14;i++)bleed(a)}else if(e==='shot')osShot(a,.07)});continue}
if(a.run){if(a.low>0){if((a.low-=dt)<=0)a.duck=0}else if(a.to==null&&(a.rest2=(a.rest2??Math.random())-dt)<0){const [x0,x1,v,w=1]=a.run;a.rest2=w*(.4+Math.random());osWalk(a,Math.abs(a.x-x0)>Math.abs(a.x-x1)?x0+Math.random()*30:x1-Math.random()*30,v*(.85+Math.random()*.3))}}
if(hull&&!a.act)a.y=osY(a.x);if(a.gun&&!a.act)osFighter(a,dt)}
if(pl.dead)pl.dt+=dt;else if(q.hp<100&&(q.calm-=dt)<0)q.hp=Math.min(100,q.hp+dt*14)}
//@/
// one who fights: looks for somebody of the other side, fires short bursts, changes place and ducks now and then
//@ osFighter 1r3u0en
function osFighter(a,dt){const q=OSC;let b=null,d=a.reb?460:520;if(a.crew&&!q.fight||a.reb&&!q.fight&&!q.cine)d=0;const see=o=>{const e=Math.abs(o.x-a.x);if(e<d&&!o.dead){d=e;b=o}};for(const o of q.A)if(o.gun&&!o.thr&&!!o.reb!==!!a.reb)see(o);if(a.reb&&!q.cine&&q.fight&&!pl.dead)see(pl);a.rest=b?0:1;a.kick=Math.max(0,(a.kick||0)-dt*9);
if((a.mv=(a.mv??1.2+Math.random())-dt)<0&&a.to==null&&!a.doom&&(q.fight||a.reb)){a.mv=1.4+Math.random()*2.2;a.duck=Math.random()<.35;const c=b?b.x+Math.sign(a.x-b.x||1)*(110+Math.random()*130):a.x+(Math.random()-.5)*80;if(!a.duck)osWalk(a,clamp(c,a.reb?664:690,a.reb?1010:1150),70)}
if(!b)return;a.face=b.x>a.x?1:-1;const h=a.duck?13:20;a.ang=Math.atan2(b.y-(b.duck?11:18)-a.y+h,b.x-a.x);if((a.cd=(a.cd??.5+Math.random())-dt)>0)return;a.n=(a.n||0)+1;a.cd=a.n%3?.13:1+Math.random()*1.1;osShot(a,b===pl?.12:.06)}
//@ osShot t07tll
function osShot(a,err){const m=a.mzp||{x:a.x+a.face*14,y:a.y-20},w=a.ang+(Math.random()-.5)*2*err;a.kick=1;OSC.eb.push({x:m.x,y:m.y,vx:Math.cos(w)*560,vy:Math.sin(w)*560,l:1,dmg:OSD.you,c:a.reb?'#ff8a30':'#9a62ff',c2:a.reb?'#ffd070':'#d9c4ff',reb:a.reb,ship:a.reb?0:1,foot:1});FL.push({x:m.x,y:m.y,a:w,l:.07,trc:a.reb?undefined:EMPT});LGT.push({x:m.x,y:m.y,r:34,c:a.reb?'#ff8a30':'#9a62ff',l:.06,m:.06})}
//@/
// somebody is hit: b = the shot
//@ osKill 199htpa
function osKill(a,b){a.hb={h:a.y-b.y,vx:b.vx,vy:b.vy,t};a.dead=1;a.dt=0;a.sf=null;a.thud=0;a.to=null;a.vx=0;a.duck=false;a.act=null;a.rotA=0;a.gun=null;a.ground=true;a.y=osY(a.x);for(let i=0;i<18;i++)bleed(a);osSplash(b.x,b.y,b.vx,9)}
//@ osSplash rmjuyg
function osSplash(x,y,vx,n){for(let i=0;i<n;i++)P.push({x,y,vx:Math.sign(vx)*(20+Math.random()*90)+(Math.random()-.5)*40,vy:-50+Math.random()*60,g:300,l:.5+Math.random()*.5,m:1,s0:i%3?1:2,s1:1,c:i%2?'#8a0c0c':'#c01a1a',a:1})}
//@/
// a shot that flies along the deck: true when it hit somebody or the hull
//@ osAtMen 15w8wfz
function osAtMen(b,mine){const q=OSC,in1=o=>Math.abs(b.x-o.x)<8&&b.y>o.y-(o.duck?23:32)&&b.y<o.y+1;for(const a of q.A){if(a.dead||a.hp==null||!mine&&!!a.reb===!!b.reb||mine&&!a.reb||a.thr&&a.act&&a.y<osY(a.x)-6||!in1(a))continue;a.hp-=mine?b.dmg:a.doom?3:a.crew?6:9;osSplash(b.x,b.y,b.vx,6);if(a.hp<=0)osKill(a,b);return true}
if(!mine&&b.reb&&!pl.dead&&!q.man&&!q.cine&&!q.busy&&in1(pl)){q.hp-=b.dmg;q.calm=4;SHK=Math.max(SHK,.12);osSplash(b.x,b.y,b.vx,5);if(q.hp<=0){q.hp=0;if(q.fight){osKill(pl,b);tieTo('lock')}else q.hp=25}return true}
if(b.y>osY(b.x)-1&&b.y<osY(b.x)+16){b.y=osY(b.x)-2;sparks(b.x,b.y,b);return true}return false}
//@/
// your rifle on foot: you look where the mouse points
//@ osRifle bke016
function osRifle(dt,free){cgRifle(pl,dt,mdown&&free,mx*zoom+camX,my*zoom+camY,EMPW.erifle.dmg)}
//@/
// everything that shoots: the airship's own guns, the crews, the rebels, your gun
//@ osFight vymiqd
function osFight(dt){const q=OSC,room=q.mode==='room',shoot=b=>q.eb.push(b),title=q.mode==='ship',hull=q.mode==='hull';
if(room&&q.guns.length){const F=REB.filter(r=>!r.dead);while(REB.length<3){const s=Math.random()<.5?1:-1,r=spawnRebel(pl.x+s*(420+Math.random()*260),170+Math.random()*70,s>0?Math.PI:0,1);r.up=.2;r.hp=40}
for(const G of q.guns){const r=F.sort((a,b)=>Math.abs(a.x-G.x)-Math.abs(b.x-G.x))[0],e=r?Math.hypot(r.x-G.x,r.y-G.y)/900:0;G.rst=(G.rst||0)-dt;if(G.rst<-1.1)G.rst=.5+Math.random();dgStep(G,dt,!!r&&G.rst<0&&!G.hot,r?r.x+r.vx*e:G.x+90*G.f,r?r.y+r.vy*e:OPF-60)}
updRebels(dt,{x:550,y:9999,vx:0,vy:0,f:1},{x:536,y:OPF-10},shoot);
// they stay in the gap between the hull above and the deck, where the guns can reach them
for(const r of REB){if(r.dead)continue;r.up=Math.min(r.up??.2,.3);const u=Math.sin(r.a),L=Math.cos(r.a)>=0?1:-1;if(r.y<182&&u<0||r.y>262&&u>0)r.a+=clamp(angD(L>0?(r.y<182?.14:-.14):Math.PI+(r.y<182?-.14:.14),r.a),-4*dt,4*dt)}}
const s=q.ship;if(!s&&!room)return;
if(title){s.vx+=(45-s.vx)*Math.min(1,dt*.21);s.vy=Math.sin(q.T*.7)*3;s.pw=clamp(s.vx/500+.45,.5,1);for(const z of [1,-1])if(REB.filter(r=>r.z===z&&!r.dead).length<(z>0?6:4))osFoe(z,1150);for(const c of q.wall){const d=s.x+700-c.x;if(d>0){c.y+=Math.sign(c.y||1)*dt*(24+Math.abs(c.y)*.36);c.x-=dt*28}}}
if(hull){s.pw=.7;if(REB.filter(r=>r.z<0&&!r.dead).length<q.bg&&Math.random()<dt)osFoe(-1,1100);
// the gun crews. You steer the gun you hold
const C=q.C,ctl=!q.cine&&!TIED.k&&!pl.dead,n=C.man<0&&!cgBusy(C)&&ctl&&pl.ground&&!q.up?cgNear(C):-1;if(osKey('KeyE')&&ctl){if(C.man>=0)cgLeave(C);else if(n>=0){cgTake(C,n);pl.vx=0}}
if(n>=0&&C.man<0){if(!q.hint.startsWith('E  Take'))q.hint0=q.hint;q.hint='E  Take over the gun'}else if(q.hint.startsWith('E  Take'))q.hint='';
const sh=C.sh.length;cgStep(C,dt,REB.filter(r=>!r.dead&&r.z>0),mdown&&!CUT&&ctl,mx*zoom+camX,my*zoom+camY);if(C.sh.length<sh){const c=C.sc[C.sc.length-1];if(c){swayHit(c.x>pl.x-800?1:-1,.35);bsFlash(800+c.x,osY(800+c.x)-10,1.4)}}q.man=C.man>=0?1:0;if(q.busy!==2)q.busy=!q.man&&cgBusy(C)?1:0;
if(q.tr){updTransport(q.tr,dt,OPF,(x,y,i,f)=>{const a=osMan(boardLook(i),x,f,{gun:i%2?'pistol':'rifle',reb:1,hp:45,cd:.4+Math.random()*.5});osWalk(a,[850,760,900,800,942][i%5],80)});if(q.tr.st==='gone')q.tr=null}}
if(s){updWarship(s,dt,title?REB:REB.filter(r=>r.z<0),shoot);updRebels(dt,s,title?null:{x:pl.x,y:pl.y-16},shoot)}
for(let i=q.eb.length;i--;){const b=q.eb[i];b.x+=b.vx*dt;b.y+=b.vy*dt;b.l-=dt;let gone=b.l<=0;if(!gone&&b.foot){for(let n=0;n<2&&!gone;n++){gone=osAtMen(b);if(!n&&!gone){b.x-=b.vx*dt/2;b.y-=b.vy*dt/2;gone=osAtMen(b);if(!gone){b.x+=b.vx*dt/2;b.y+=b.vy*dt/2}break}}}else if(!gone&&!b.reb&&hitRebel(b))gone=true;else if(!gone&&b.reb){if(!room){if(inWarship(s,b.x,b.y)&&Math.random()<dt*14){gone=true;sparks(b.x,b.y,b);hitWarship(s,b.x,b.y,title?b.dmg:0);if(hull&&b.z>0&&!q.cine&&q.num)q.hull=Math.max(0,q.hull-(q.man&&Math.abs(b.x-pl.x)<40?OSD.man:OSD.deck))}}
else if(b.y>=OPF-1){gone=true;b.y=OPF-2;sparks(b.x,b.y,b)}}if(gone)q.eb.splice(i,1)}
for(let n=0;n<4;n++)for(let i=BUL.length;i--;){const b=BUL[i],d=dt/4*BSP;b.x+=b.vx*d;b.y+=b.vy*d;b.l-=d;let r=hitRebel(b);if(r&&!b.ai)TX.push({x:b.x,y:b.y-8,s:'-'+b.dmg,l:.5,c:'#d9c4ff'});if(!r&&hull&&!b.big&&!b.ai)r=osAtMen(b,1);if(r||b.l<=0||room&&b.y<136)BUL.splice(i,1)}}
//@ osFx 1c71zit
function osFx(dt){opTick(dt);const old=(L,f)=>{for(let i=L.length;i--;){const c=L[i];if(f)f(c);c.l-=dt;if(c.l<=0)L.splice(i,1)}};
old(LGT);old(FL,f=>{if(!f.hit&&!f.m)flashInit(f);else if(f.vx!==undefined){f.x+=f.vx*dt;f.y+=f.vy*dt}});old(TX,c=>{c.y-=22*dt});
old(SHL,c=>{if(c.rest)return;c.vy+=520*dt;c.x+=c.vx*dt;c.y+=c.vy*dt;c.r+=c.vr*dt;const F=osY(c.x);if(c.y>=F-1&&c.y<F+14){c.y=F-1;c.vy*=-.38;c.vx*=.55;c.vr*=.5;if(Math.abs(c.vy)<25){c.rest=1;c.r=Math.round(c.r/Math.PI)*Math.PI}}});
old(DEB,c=>{c.vy+=500*dt;c.x+=c.vx*dt;c.y+=c.vy*dt;c.r+=c.vr*dt});old(P,p=>{if(p.sk)sparkStep(p,dt);else{p.x+=p.vx*dt;p.y+=p.vy*dt;p.vy+=p.g*dt;if(p.gy&&p.y>p.gy){p.y=p.gy;p.vx=p.vy=p.g=0}}});if(P.length>1400)P.splice(0,P.length-1400)}
//@/
// the camera. now = jump there at once
//@ osLook 1m3098f
function osLook(now){const q=OSC,dt=q.dt||0,W=VW,H=VH,sk=()=>SHK>0?(Math.random()-.5)*14*SHK*zoom:0;
if(q.mode==='ship'){const s=q.ship,T=q.T;let Z=2.6+2*clamp(T/9,0,1)**.7,x=40+(s.x-40)*clamp((T-1.8)/6.5,0,1),y=0;if(q.tq>=0){const C=titleCam(q.tq,W,H),u=clamp((q.tq-3.4)/3.4,0,1),w=u*u*(3-2*u),E=warAt(s,[795,351]);Z*=(titleCam(0,W,H).z/C.z)**1.18;x+=(E.x-(C.x-W/2)*Z-x)*w;y+=(E.y-(C.y-H/2)*Z-y)*w}
zoom=Z;VWz=Math.ceil(W*Z);VHz=Math.ceil(H*Z);camX=x-VWz/2+sk();camY=y-VHz/2+sk();return}
if(PAN.L&&!now){panCam(dt);if(q.mode==='room')camY=Math.min(camY+Math.round(SWAY.hv),OPH-VHz-8);q.cx=camX+VWz/2;q.cy=camY+VHz/2;return}
// outside: close when you walk, on a gun so far away that three quarters of the airship are in the picture
if(q.mode==='hull'){const Z=q.man?Math.max(1220/W,470/H):430/W,k=now?1:1-Math.exp(-dt*(q.man?1.15:1.7));zoom=now?Z:zoom*Math.pow(Z/zoom,k);VWz=Math.ceil(W*zoom);VHz=Math.ceil(H*zoom);
const x=q.man?985+(mx/W-.5)*120:pl.x+(mx/W-.5)*VWz*.3*q.arm,y=q.man?318+(my/H-.5)*70:pl.y-VHz*.2+(my/H-.5)*VHz*.16,e=now?1:1-Math.exp(-dt*(q.man?1.3:3.2));q.cx=now?x:q.cx+(x-q.cx)*e;q.cy=now?y:q.cy+(y-q.cy)*e;camX=q.cx-VWz/2+sk();camY=q.cy-VHz/2+sk()+SWAY.hv;return}
const f=q.f,Z=f?(f.st==='hit'?.62:f.st==='glide'?.6+.22*clamp(q.T/9,0,1):.82):q.nr===1?1.15:.9;zoom=now?Z:zoom+(Z-zoom)*Math.min(1,dt*3);VWz=Math.ceil(W*zoom);VHz=Math.ceil(H*zoom);let x,y;
if(f){if(f.st==='hit'){x=f.x+8;y=f.y+10}else{x=f.x+VWz*.12;y=f.y+VHz*(f.st==='glide'?.2:f.st==='dive'?.1:.08)}}else{x=pl.x+pl.face*18;y=OPF-VHz*(q.nr===1?.24:.27)}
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
//@ osPeople xrgk66
function osPeople(){const q=OSC,gu=a=>a.gun?gunSpec(WEAP[a.gun].grid):null,one=(a,L,o)=>drawRig(a,L,a.act?{noArm:1,rot:a.rotA,noShadow:!a.ground,...o}:{gun:gu(a),...o});
for(const a of q.A){if(a.dead){bloodPool(a,a.dt,1);drawRig(a,a.L,{noArm:1});thudCheck(a,a.dt,.4)}else one(a,a.L)}for(const G of q.guns)dgDraw(G,()=>dgMan(G,G.o,G.L));if(q.mode==='hull')cgDraw(q.C,q.look);
if(pl.dead){bloodPool(pl,pl.dt,1);drawRig(pl,q.look,{noArm:1})}else if(q.mode!=='hull'?1:!cgBusy(q.C))one(pl,q.look,q.arm?{gun:gunSpec(WEAP.erifle.grid)}:{});if(q.S)for(const a of q.A)if(a.hk&&a.hk.F)one(a,a.L,{armOnly:1})}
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
//@ osRoom cacrrg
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
if(id==='guns'){g.save();g.beginPath();g.rect(0,138-camY,W,H*2);g.clip();osLight();g.restore()}else osLight();g=G}
//@/
// the airship from outside: the sky stays as it was, the ship is drawn finer and straight onto the screen
//@ osShip avnnbl
function osShip(){const q=OSC,W=VWz,H=VHz,c=cv.getContext('2d'),S=cv.width/W,B=osShip.b||=[[],[]],L=opLayers(q.o),hull=q.mode==='hull',zx=hull?.8+.16*(zoom-1):.82+.22*clamp(q.T/9,0,1),w=Math.ceil(VW*zx),h=Math.ceil(VH*zx),X=camX,Y=camY,G=g,down=q.T*q.T*1.1;if(hull){q.bx=640+(camX+W/2-800)*.22+Math.sin(q.T*.05)*90;q.by=212+(camY+H/2-300)*.2}
const back=(j,i0,i1,dy)=>{const b=bufCv(B[j],w,h);g=b.k;g.setTransform(1,0,0,1,0,0);g.imageSmoothingEnabled=false;g.globalAlpha=1;g.clearRect(0,0,w+2,h+2);camX=Math.round(q.bx-w/2);camY=Math.round(q.by-h/2-dy);for(let i=i0;i<i1;i++)L[i][1](w,h);camX=X;camY=Y;g=c;g.globalAlpha=1;g.setTransform(1,0,0,1,0,0);g.imageSmoothingEnabled=false;g.drawImage(b,0,0,w,h,0,0,cv.width,cv.height);g.setTransform(S,0,0,S,0,0);g.imageSmoothingEnabled=true};
const wall=f=>{for(const p of q.wall)if(p.f===f){const i=osPuff(p.i),pw=i.width*p.s*1.6,ph=i.height*p.s*1.6;if(vis2(p.x,p.y,260))g.drawImage(i,p.x-camX-pw/2,p.y-camY-ph/2,pw,ph)}};
back(0,0,3,0);wall(false);drawRebels(-1);drawWarship(q.ship);if(hull){osRig();if(q.tr)drawTransport(q.tr,OPF,osRope);osPeople();for(const c of SHL)R(g,Math.round(c.x-camX),Math.round(c.y-camY),2,1,'#b98cff')}drawRebels(1);osBits(0);wall(true);if(!hull&&down<h)back(1,3,5,down);
g=litOpen(litg,W,H);for(const p of [[795,351,190,26,.35],[840,133,340,22,.25]]){const o=warAt(q.ship,p);glowE(o.x-camX,o.y-camY,p[2],p[3],OPC.emp[0],p[4])}osLight();c.setTransform(1,0,0,1,0,0);g=G}
//@/
// what the picture of the airship lacks for walking on it: the ladder up to the roof and the hatch on the top deck
//@ osRig 13lt4a0
function osRig(){const S=OSC.ship,x=OSO.ladder-camX-8,y0=osY(1236)-camY,y1=osY(OSO.ladder+3)-camY;for(let y=y0-12;y<y1;y++){R(g,x,y,2,1,y%5<1?'#d9c4ff':'#757698');R(g,x+9,y,2,1,'#444560')}for(let y=y0-6;y<y1;y+=6)R(g,x+2,y,7,2,'#757698');
const h=OSO.hatch-camX,f=OPF-camY,o=OSC.open||0;R(g,h-15,f-40,30,40,'#0a0a13');R(g,h-13,f-38,26,38,'#343549');R(g,h-13,f-38,26,2,'#757698');R(g,h-9,f-33,18,33,'#0a0a13');R(g,h-8,f-32,16,32,o?'#5a2fb0':'#1e1f2e');if(o)R(g,h-5,f-30,10,30,'#8a5ae0');else{R(g,h,f-32,1,32,'#0a0a13');R(g,h+3,f-17,2,3,'#9a62ff')}R(g,h-9,f-36,18,1,'#d9c4ff')}
//@/
// a boarder on the rope
//@ osRope zp3fji
function osRope(x,y,i,f){const a=OSC.rope[i]||=({L:boardLook(i),vx:0,vy:0,walk:0,ang:0,ox:i*9,rest:1,climb:true});a.x=x;a.y=y;a.face=f;a.walk+=OSC.dt*3;drawRig(a,a.L,{noArm:1,noShadow:1})}
//@ osHud 186952i
function osHud(W,H){const q=OSC,k=W/VWz;g.font='8px "Press Start 2P", monospace';
if(q.nr<0){const B=osMenu(W,H);B.forEach((b,i)=>{const on=q.sel===i;panel(b.x,b.y,b.w,b.h);if(on)R(g,b.x+1,b.y+1,b.w-2,b.h-2,'#4a3aa0');txt(b.s,W/2,b.y+7,on?'#ffffff':'#97e8fc','center')});if(!paused)osArrow()}
if(q.tq>=0)drawTitle(W,H,q.tq);
for(const c of TX)txt(c.s,(c.x-camX)*k,(c.y-camY)*k,c.c,'center');
if(q.mode==='hull'&&!q.cine){const G=q.man&&q.C.G[q.C.man].q,w=160,x=Math.round((W-w)/2);
if(G){dgHud(G,14,H-20);const live=REB.filter(r=>!r.dead&&r.z>0);for(const r of live){const a=(r.x-camX)*k,b=(r.y-camY)*k;if(a<-10||a>W+10){const s=a<0?-1:1,X=clamp(a,10,W-14),Y=clamp(b,30,H-60);for(let i=0;i<5;i++)R(g,X+(s>0?i:4-i),Y-4+i,1,9-i*2,'#ff8a30')}}
const p=dgPivot(G),n=live.sort((a,b)=>Math.hypot(a.x-p.x,a.y-p.y)-Math.hypot(b.x-p.x,b.y-p.y))[0];if(n){const s=Math.max(0,Math.hypot(n.x-p.x,n.y-p.y)-43)/(DGS.speed*BSP),X=Math.round((n.x+n.vx*s-camX)*k),Y=Math.round((n.y+n.vy*s-camY)*k);for(const [a,b] of [[0,-5],[5,0],[0,5],[-5,0]])R(g,X+a-1,Y+b-1,2,2,'#ffb040')}}
if(!q.busy&&!pl.dead){const X=mx*hudS,Y=my*hudS;for(const [a,b] of [[1,0],[-1,0],[0,1],[0,-1]])R(g,Math.round(X+a*6-(a<0?4:0)),Math.round(Y+b*6-(b<0?4:0)),a?5:1,b?5:1,G&&G.hot?'#ff5040':'#d9c4ff')}
const bar=(n,v,c,s)=>{R(g,x-1,17,w+2,7,'#05050c');R(g,x,18,w,5,'#1c1e34');R(g,x,18,Math.round(w*clamp(v/100,0,1)),5,v<30?'#ff5040':c);ptxt(g,n,x,9,'#d9c4ff');if(s)ptxt(g,s,x+w-pfw(s),9,'#d9c4ff')};
if(q.fight){const n=q.A.filter(a=>a.reb&&!a.dead).length;bar('YOU',q.hp,'#50d890','BOARDERS '+n)}else if(q.num)bar('AIRSHIP',q.hull,'#9a62ff','PLANES '+q.num)}
const back=(s,y,h)=>{const w=Math.ceil(g.measureText(s).width)+14;R(g,Math.round((W-w)/2),y,w,h,'#05050cb0')};if(q.say){back(q.say.s,H-63,30);txt(q.say.n,W/2,H-52,'#b98cff','center');txt(q.say.s,W/2,H-38,'#ffffff','center')}else if(q.hint&&!(CUT&&CUT.t<CUT.shut+CUT.hold)){const h=padTxt(q.hint);back(h,H-45,16);txt(h,W/2,H-34,'#ffffff','center')};
drawCut(W,H);if(q.end){txt('The fall is not built yet',W/2,H/2-10,'#d9c4ff','center');txt('On to Seattle',W/2,H/2+6,'#ffffff','center')}
if(q.nr>=0&&q.T<4&&q.nr<4&&!CUT)ptxt(g,padTxt('Enter skips this part'),W-pfw(padTxt('Enter skips this part'))-8,H-12,'#a4a8d8');if(paused)drawPause(W,H)}
//@ osArrow 1kk9qzg
function osArrow(){const x=Math.round(mx*hudS),y=Math.round(my*hudS);PNTR.forEach((r,j)=>{for(let i=0;i<r.length;i++)if(r[i]!=='.')R(g,x+i,y+j,1,1,r[i]==='#'?'#0a0a16':'#ffffff')})}
//@/
// one picture of the opening, in place of the city's
//@ osDraw 8zre9d
function osDraw(){const W=VWz,H=VHz,G0=g;if(!OSC.o)return;if(OSC.mode==='ship'||OSC.mode==='hull')osShip();else{WN=zoom>1.3?WQ:zoom<.8?Math.min(4,Math.floor(768/W))||1:1;WB=bufCv(WBB,W*WN,H*WN);wbx=WB.k;g=wbx;g.setTransform(WN,0,0,WN,0,0);g.globalAlpha=1;g.globalCompositeOperation='source-over';g.imageSmoothingEnabled=false;(OSC.mode==='room'?osRoom:osSky)(W,H);g.setTransform(1,0,0,1,0,0);g=G0;g.imageSmoothingEnabled=cv.width/(W*WN)<1.7;g.drawImage(WB,0,0,W*WN,H*WN,0,0,cv.width,cv.height)}
g=G0;g.imageSmoothingEnabled=true;g.globalAlpha=1;g.globalCompositeOperation='lighter';g.drawImage(LIT,0,0,cv.width,cv.height);g.globalCompositeOperation='source-over';g.imageSmoothingEnabled=false;
g=hudg;g.setTransform(1,0,0,1,0,0);g.imageSmoothingEnabled=false;g.clearRect(0,0,HUDC.width,HUDC.height);osHud(HUDC.width,HUDC.height);g=G0;wq.setTransform(1,0,0,1,0,0);wq.clearRect(0,0,WFX.width,WFX.height)}
//@/
// the keys of the city (bag, gun, planes) stay quiet during the opening
//@ osDraw+1 1l3b28p
addEventListener('keydown',e=>{if(!OSC.on||paused||e.code==='Escape'||e.code==='KeyF')return;e.stopImmediatePropagation();if(!e.repeat)OSC.tap[e.code]=1;K[e.code]=1;if(e.ctrlKey||['ArrowUp','ArrowDown','ArrowLeft','ArrowRight','Space'].includes(e.code))e.preventDefault()},true);
//@ osDraw+2 4mwqtm
cv.addEventListener('mousedown',e=>{if(OSC.on&&!e.button&&!paused)OSC.tap.mouse=1});
