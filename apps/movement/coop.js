// Two players: who is who, the second controller joining, one picture or two halves, riding along. The drawing and the changed pieces nobody else owns are in coopdraw.js.
// The game knows one player: pl, HB, camX, prompt and so on. Here a second set of these is kept, and coBe(0) or coBe(1) puts one of the two sets in place.
// Each step runs twice: first the leader (whoever drives, else player 1) with the whole world, then the partner with only the parts about a player (CO.two is set). Keep the "//@" lines as they are.
//@/
// on = two are playing, cur = whose set is in place, two = this is the partner's half step, lead = whose step moves the world, menu = who opened the shop or chest
// split = should be two halves, half = two halves are drawn, k = how far apart the halves are, 0 to 1, sd0 = which half player 1 has, sd = the half of the set in place
// x w = the part of the picture being drawn, v = each one's own camera, pull = fetch the partner here
//@ CO qp7kc6
const CO={on:0,cur:0,two:0,run:0,lead:0,menu:-1,wait:0,S:[{},{}],v:[{},{}],pads:[],split:0,half:0,k:0,sd0:0,x:0,w:VW,u:0,pull:0,sec:0,fill:0,dt:0,tx:0,sp:null};
//@/
// everything that each player has for himself. The first six are the body, enough to draw him
//@ coGet nhc2b7
const coGet=()=>[pl,HB,sel,MYL,LOOK,FS,inside,inPal,fade,PAD,aimMode,camX,camY,zoom,VWz,VHz,mx,my,mdown,rdown,padAim,cd,prevUse,prevJump,prompt,msg,msgT,mMove,padPrev,JAM,CVR,BLH,wantReload,held,prevFire,prevE,prevDn,covA,WCM,PCM,ALCAM,CDM,XCM,toast,CAR.cam];
//@ coSet ywmpfi
function coSet(a){[pl,HB,sel,MYL,LOOK,FS,inside,inPal,fade,PAD,aimMode,camX,camY,zoom,VWz,VHz,mx,my,mdown,rdown,padAim,cd,prevUse,prevJump,prompt,msg,msgT,mMove,padPrev,JAM,CVR,BLH,wantReload,held,prevFire,prevE,prevDn,covA,WCM,PCM,ALCAM,CDM,XCM,toast,CAR.cam]=a}
//@ coSave 1b1tlyb
function coSave(i){const s=CO.S[i];s.a=coGet();s.gear={...GEAR};s.sc={...SC};s.k={...K}}
//@ coBe 1dq4j0z
function coBe(i){if(CO.cur===i)return;coSave(CO.cur);const s=CO.S[i];coSet(s.a);Object.assign(GEAR,s.gear);Object.assign(SC,s.sc);for(const k in K)K[k]=0;Object.assign(K,s.k);CO.cur=i}
//@/
// the partner of the set in place, as he was after his last step
//@ coMate 1o9w0ei
const coMate=()=>CO.on?CO.S[1-CO.cur].a[0]:null,coWith=()=>{const a=CO.S[1-CO.cur].a;return a[6]===inside&&a[7]===inPal};
//@/
// runs f with the partner's body in place, for drawing him. coBoth does it for both, coBind remembers whose turn it was
//@ coAs n6kvso
function coAs(f){const a=CO.S[1-CO.cur],q=[pl,HB,sel,MYL,LOOK,FS],G={...GEAR},was=CO.as;[pl,HB,sel,MYL,LOOK,FS]=a.a;Object.assign(GEAR,a.gear);CO.as=1;try{f()}finally{[pl,HB,sel,MYL,LOOK,FS]=q;Object.assign(GEAR,G);CO.as=was}}
//@ coBoth 1hn45d4
function coBoth(f){f();if(CO.on&&!AT&&coWith())coAs(f)}
//@ coBind ctip1i
const coBind=f=>CO.as?()=>coAs(f):f;
//@/
// guards and police look at the nearer one of the two. Without c the set in place counts again
//@ coAim 1qqd7v2
function coAim(c){if(!CO.on)return;const a=CO.S[CO.cur],b=CO.S[1-CO.cur].a,me=CO.me||(CO.me=[pl,inside,inPal]);[pl,inside,inPal]=me;if(!c){CO.me=null;return}const q=b[0],d=(p,i)=>p.detained===c?-1:Math.hypot(p.x-c.x,p.y-c.y)+(p.dying>0?1e6:0)+(i?1e5:0);if(d(q,b[6])<d(pl,inside))[pl,inside,inPal]=[q,b[6],b[7]]}
//@ coSee tbhqz0
function coSee(c){if(!CO.on)return canSee(c);coAim(c);const r=canSee(c);if(r)CO.sp=pl;coAim();return r}
//@/
// the search starts where one of the two was seen
//@ coHeat 9gv26s
function coHeat(any,dt){const p=pl;if(CO.on&&any&&CO.sp)pl=CO.sp;heatSeen(any,dt);pl=p}
//@ coMenu fvc7em
const coMenu=()=>!!(aptUI||wsOpen||shopOpen||chestOpen);
//@ coDrives 1f5p2c6
const coDrives=p=>!!(!p.ride&&(p.car||p.plane)||p.wk||p.ej);
//@/
// the whole step for two
//@ coTick 1he5z
function coTick(dt){if(OSC.on){CO.half=CO.split=CO.k=0;CO.menu=-1;coRun(0,dt,0);CO.sec=-1;return}
if(paused){coRun(0,dt,0);if(CO.on&&paused){coBe(1);padTick(dt)}if(CO.on)coBe(0);return}
if(coMenu()){const o=CO.menu<0?0:CO.menu;coRun(o,dt,0);if(!coMenu()){CO.menu=-1;if(o){coBe(0);for(const k in K)K[k]=0;mdown=rdown=false}}coFrame(0);return}
CO.menu=-1;const P=i=>i===CO.cur?pl:CO.S[i].a[0];if(CO.sec!==curSec){coGather(0)}
if(!LOAD&&!AT)CO.lead=coDrives(P(0))?0:coDrives(P(1))?1:0;const l=CO.lead;coRun(l,dt,0);if(!CO.on)return;
if(CO.pull||CO.sec!==curSec)coGather(l);
if(!LOAD&&!AT&&!paused&&!coMenu()&&!OSC.on){coRun(1-l,dt,1);if(!CO.on)return;if(LOAD||AT)CO.lead=1-l;if(CO.pull||CO.sec!==curSec)coGather(1-l)}
if(AT){const f=fade;for(const i of [0,1]){coBe(i);fade=Math.max(fade,CO.S[CO.lead].a?.[8]??f)}}
coFrame(dt);coBe(coMenu()?CO.menu:0)}
//@/
// one player's step. The mouse counts from the left edge of his half
//@ coRun 12ifelm
function coRun(i,dt,two){coBe(i);const v=CO.v[i],sh=aimMode==='mouse'&&!paused&&!coMenu()&&coSd()&&CO.half?VW/2:0,had=FILL;if(v.z&&!paused)zoom=v.z;mx-=sh;CO.two=two;CO.run=1;update(dt);CO.run=CO.two=0;if(!CO.on)return;mx+=sh;if(FILL&&!had)CO.fill=i;if(coMenu()&&CO.menu<0)CO.menu=i;if(v.s&&!paused)coShow(v.s)}
//@ coSd 1k4dzb4
const coSd=()=>CO.cur?1-CO.sd0:CO.sd0;
//@/
// the camera. coW = how wide the picture of one player is, coX = keeps a picture w wide around u inside the street or the room
//@ coW duoxf6
const coW=()=>CO.half?VW/2:VW,coLook=()=>CO.on?.5:1;
//@ coX pag50g
function coX(u,w){let x=clamp(u-w/2,SEC[curSec].x0*T,SEC[curSec].x1*T-w);if(inside){const a=inside.x*T,b=(inside.x+inside.w)*T;x=b-a>w?clamp(x,a,b-w):(a+b-w)/2}return x}
//@ coShow 11elfrl
function coShow(s){camX=s.x;camY=s.y;zoom=s.z;VWz=s.w;VHz=s.h}
//@/
// right after the camera of one player has moved: note where he wants it, and put the shared picture in place
//@ coView 1urfk5p
function coView(){if(!CO.on)return;const v=CO.v[CO.cur];v.u=CO.u;v.e=camX-Math.round(coX(CO.u,VWz));v.cy=camY;v.z=zoom;v.px=pl.x;v.py=pl.y;v.i=inside;v.p=inPal;v.sc=SC.k;if(v.s)coShow(v.s)}
//@/
// one picture or two halves. The two halves start exactly where the one picture was, so nothing jumps
//@ coFrame 1fy0eys
function coFrame(dt){const [a,b]=CO.v;if(LOAD||AT||a.u===undefined||b.u===undefined)return;
const same=a.i===b.i&&a.p===b.p&&Math.abs(a.z-b.z)<.35&&!(a.sc>.01)&&!(b.sc>.01),zm=Math.max(a.z,b.z),W=Math.ceil(VW*zm),H=Math.ceil(VH*zm),dx=Math.abs(a.px-b.px),dy=Math.abs(a.cy-b.cy);
if(dt){if(!same||dx>W*.5||dy>H*.42)CO.split=1;else if(dx<W*.42&&dy<H*.32)CO.split=0}
if(CO.split&&!CO.half){CO.half=1;const s=dx<8?CO.sd0:a.px<b.px?0:1;coSide(s,1)}
CO.k=clamp(CO.k+(CO.split?dt:-dt)/.35,0,1);if(!CO.split&&CO.k<=0&&CO.half){coSide(CO.sd0,-1);CO.half=0}
const k=CO.k*CO.k*(3-2*CO.k),lo=Math.max(a.px,b.px)-W+34,hi=Math.min(a.px,b.px)-34;let X=coXi(a,(a.u+b.u)/2,W);if(same&&lo<hi)X=clamp(X,lo,hi);X=coXi(a,X+W/2,W)+((a.e||0)+(b.e||0))/2;const Y=(a.cy+b.cy)/2;
CO.v.forEach((v,i)=>{if(!CO.half){v.s={x:Math.round(X),y:Math.round(Y),z:zm,w:W,h:H};return}
const s=i?1-CO.sd0:CO.sd0,z=zm+(v.z-zm)*k,w=Math.ceil(VW/2*z),h=Math.ceil(VH*z),wo=Math.ceil(VW/2*v.z),c0=X+W*(.25+.5*s),c1=coXi(v,v.u,wo)+(v.e||0)+wo/2;v.s={x:Math.round(c0+(c1-c0)*k-w/2),y:Math.round(Y+(v.cy-Y)*k),z,w,h}});
const o=CO.cur;for(const i of [1-o,o]){coBe(i);coShow(CO.v[i].s)}}
//@ coXi 1ecy40l
function coXi(v,u,w){const q=inside;inside=v.i;const x=coX(u,w);inside=q;return x}
//@/
// player 1 takes half s. A scope that follows the mouse must not feel the step
//@ coSide v6tjvg
function coSide(s,on){const f=i=>(i?1-CO.sd0:CO.sd0)*VW/2,m=(i,d)=>{const q=i===CO.cur?SC:CO.S[i].sc;q.mx+=d};if(on<0){for(const i of [0,1])m(i,f(i));return}CO.sd0=s;for(const i of [0,1])m(i,-f(i))}
//@/
// the partner comes to player i: through a crossing, an alley, a loading screen, or home after an arrest
//@ coGather 1o83n1q
function coGather(i){CO.pull=0;CO.sec=curSec;coBe(i);const q=pl,f=fade,at=[inside,inPal],v=[camY,zoom];coBe(1-i);JAM=null;FS=null;[inside,inPal]=at;fade=Math.max(f,.6);if(pl.dying>0||pl.hp<=0)pl.hp=Math.round(MAXHP/2);coPlace(q);[camY,zoom]=v;coBe(i);
CO.half=CO.split=CO.k=0;const W=Math.ceil(VW*zoom),H=Math.ceil(VH*zoom),x=Math.round(coX(q.x,W)),s={x,y:camY,z:zoom,w:W,h:H};for(const j of [0,1]){Object.assign(CO.v[j],{s:{...s},z:zoom,u:q.x,e:0,cy:camY,px:q.x,py:q.y,i:inside,p:inPal,sc:0});coBe(j);coShow(s)}coBe(i)}
//@/
// stands the player whose set is in place next to q, or sits him down beside q
//@ coPlace 10fvnbw
function coPlace(q){Object.assign(pl,{ride:null,car:false,plane:false,wk:null,ej:null,trn:null,climb:false,glide:false,slide:0,dr:null,dc:null,ga:null,gw:0,nk:null,aw:0,u:0,detained:null,swim:0,ko:0,dying:0,thud:0,cover:null,atk:null,hop:null,dzA:null,fallY:null,vx:0,vy:0,ground:true,face:q.face,reloading:0});if(q.plane||q.car){coSeat(q.plane?'plane':'car');return}
pl.grace=2;pl.y=q.y;pl.dz=q.dz||0;const x=q.x-14*(q.face||1);pl.x=inside?clamp(x,inside.x*T+12,(inside.x+inside.w)*T-12):x;if(hits(pl.x,pl.y)||Math.abs(gAt(pl.x)-gAt(q.x))>6)pl.x=q.x;pl.px0=pl.x;pl.pd0=pl.dz}
//@/
// riding along: in the car he can shoot, in the plane he only sits
//@ coSeat 1fhm2u5
function coSeat(k){pl.ride=k;pl[k]=true;pl.duck=false;pl.cover=null;pl.glide=false;pl.climb=false;pl.slide=0;pl.dz=pl.u=0;coRide(0,false)}
//@ coRide dq9iu5
function coRide(dt,eP){const d=coMate(),k=pl.ride;if(!d||!d[k]||d.ride||k==='car'&&CAR.dead){coOut(d);return}
if(k==='car'){pl.trn=d.trn;seatDriver();if(eP&&!pl.trn){if(Math.abs(CAR.vx)>60){msg='Too fast to get out';msgT=1.2}else coOut(d)}}
else{const p=plane;pl.x=p.x;pl.y=p.y+8;pl.vx=p.vx;pl.vy=p.vy;pl.face=p.dir;pl.ground=false;if(eP)coOut(d)}}
//@ coOut 118qlk9
function coOut(d){const k=pl.ride;pl.ride=null;pl.trn=null;pl.fallY=null;if(k==='car'){pl.car=false;const q=carSide(CAR);standOn(q.x,q.ly);return}
const p=plane;pl.plane=false;pl.x=p.x-p.dir*12;if(p.ground&&!p.float){pl.y=p.y+PW;pl.vx=pl.vy=0;pl.ground=true}else if(p.float){pl.x=p.x-6*p.dir;pl.y=p.y-17;pl.vx=pl.vy=0;pl.ground=true}else{pl.y=p.y+10;pl.vx=p.vx*.4;pl.vy=-60;pl.fuel=FUEL;pl.glide=true}if(hits(pl.x,pl.y))pl.x=p.x}
//@/
// E next to the car or plane that the partner is in. Only one of the two drives at a time
//@ coRidable lcm4bb
function coRidable(){const d=coMate();if(!d||inside||inPal||pl.ride)return'';if(d.car&&!d.ride)return !d.trn&&nearCar()&&Math.abs(CAR.vx)<45?'car':'';if(d.plane&&!d.ride)return nearPlane()?'plane':'';return''}
//@ coUse 1878iz3
function coUse(){const d=coMate();if(!d)return false;const k=coRidable();if(k){coSeat(k);msg=k==='car'?'Riding along. You can shoot':'Riding along';msgT=2;return true}if(coDrives(d)&&(nearCar()||nearPlane()||nearParked())){msg='Only one of you can drive at a time';msgT=1.8;return true}return false}
//@ coPrompt b39n4e
function coPrompt(){if(!CO.on)return;if(pl.ride)prompt=pl.ride==='car'&&Math.abs(CAR.vx)<60||pl.ride==='plane'?'E  Get out':'';else if(coRidable())prompt='E  Ride along'}
//@/
// back on your feet beside your partner. Only when both are down it is the hospital
//@ coRise smnr4e
function coRise(){const d=coMate();if(!d)return false;if(d.dying>0||d.hp<=0){CO.pull=1;return false}const a=CO.S[1-CO.cur].a;inside=a[6];inPal=a[7];coPlace(d);pl.hp=Math.round(MAXHP/2);pl.slow=pl.limp=0;pl.grace=3;fade=.8;msg='Back on your feet';msgT=2;return true}
//@/
// the parts of a fight that belong to the partner
//@ coFight 1o9uu56
function coFight(dt){pl.guardT=Math.max(0,(pl.guardT||0)-dt);pl.ctr=Math.max(0,(pl.ctr||0)-dt);atkTick(pl,dt);wrestTick(dt)}
//@/
// what the world does to the partner: bullets, cars on the road, coins
//@ coHits ulmq3c
function coHits(dt){if(pl.ride)return;spotArmed(dt);if(!pl.car&&!pl.plane)pedTick(dt);
if(!inside&&!(pl.dying>0))for(let i=EB.length-1;i>=0;i--){const b=EB[i];if(b.ts===undefined)continue;if(pl.u>12&&Math.abs((b.sx||0)-pl.x)>60||b.ln&&Math.abs(b.dz-pl.dz)>LN||pl.cover&&Math.sign(-b.vx)===pl.cover.side)continue;
for(let j=3;j>=0;j--){const x=b.x-b.vx*dt*BSP*j/4,y=b.y-b.vy*dt*BSP*j/4,h=y+b.dz-visDz(pl);if(Math.abs(x-pl.x)<(pl.ko>0?16:6.5)&&h<pl.y&&h>pl.y-(pl.ko>0?14:pl.slide>0?21:pl.duck?25:33)){if(pl.duck&&b.ts>=pl.dkT&&coverStops(x,y)){coverHit(b);EB.splice(i,1);break}pl.hb={h:pl.y-h,vx:b.vx,vy:b.vy,t};hurtPlayer(zoneOf(pl,x,y),b.dmg||10);sparks(x,y,b);EB.splice(i,1);break}}}
if(!inside)for(let i=COIN.length-1;i>=0;i--){const q=COIN[i];if(Math.abs(pl.x-q.x)<10&&pl.y>q.y-4&&pl.y-33<q.y){gold+=q.n;TX.push({dz:q.dz,x:q.x,y:q.y-14,s:'+'+q.n+'g',l:.9,c:'#ffd040'});COIN.splice(i,1)}}}
//@/
// which controllers the player in place may use, and the second one asking to join
//@ coPads jkjsh5
function coPads(L,dt){if(CO.on){const o=CO.pads[1-CO.cur].id;return CO.cur&&L.some(p=>p.index===PAD.id)?L.filter(p=>p.index===PAD.id):L.filter(p=>p.index!==o)}
if(OSC.on||LOAD||AT||pl.dying>0)return L;const any=p=>p.buttons.some(q=>q.pressed||q.value>.4),mine=p=>aimMode==='pad'&&p.index===PAD.id;
if(CO.wait>0&&!paused){CO.wait-=dt;const p=L.find(p=>!mine(p)&&any(p));if(p){coJoin(p.index);return L.filter(q=>q.index!==p.index)}msg=aimMode==='pad'?'Player 2: press a button on the second controller':'Player 2: press a button on the controller';msgT=.5;return L.filter(mine)}
if(aimMode!=='pad'||!L.some(mine))return L;const p=L.find(p=>!mine(p)&&any(p));if(p&&!paused){if(p.buttons[9]&&p.buttons[9].pressed)coJoin(p.index);else{msg='Press Start on the second controller to join';msgT=2}}return L.filter(mine)}
//@ coWait 15shs3h
function coWait(){paused=false;CO.wait=30}
//@ coJoin 483mds
function coJoin(id){CO.wait=0;if(PAD.id===id)PAD.id=-1;const P1=pl,G={...GEAR},Q={...SC},k={...K};Object.assign(CO,{on:1,cur:0,lead:0,menu:-1,split:0,half:0,k:0,sd0:0,pull:0,sec:curSec,fill:0,v:[{z:zoom},{z:zoom}],S:[{},{}]});CO.S[0]={a:coGet(),gear:G,sc:Q,k};
CO.cur=1;pl={inst:1,hp:MAXHP,armor:0,hurt:0,x:P1.x,y:P1.y,vx:0,vy:0,ground:true,climb:false,face:P1.face,walk:0,ang:0,fuel:FUEL};HB=JSON.parse(DEV0.HB);sel=0;for(const s in GEAR)GEAR[s]=null;Object.assign(SC,{k:0,on:0,iron:0,rk:0,last:-99,sec:-1,hit:null});for(const c in K)K[c]=0;
LOOK={top:2,tc:5,coat:0,tr:2,shoe:1,hat:0,neon:2,sk:2,hs:2,hc:3,eye:0,face:0};try{const q=JSON.parse(localStorage.getItem('geneva_look2_p2')||'null');if(q)LOOK={...LOOK,...q}}catch(e){}buildLook();
PAD=mkPad();PAD.id=id;for(const c of ['a','b','x','y','lb','rb','lt','rt','back','start','l3','r3','du','dd','dl','dr'])PAD.mute[c]=1;aimMode='pad';padAim=P1.face<0?Math.PI:0;mdown=rdown=false;JAM=null;FS=null;CVR=[];BLH=0;wantReload=false;held=null;cd=0;toast=0;fade=.5;prevUse=prevJump=true;coPlace(P1);msg='Player 2 is in';msgT=2.5;
CO.pads=[CO.S[0].a[9],PAD];coSave(1);const s=CO.S[0];coSet(s.a);Object.assign(GEAR,s.gear);Object.assign(SC,s.sc);Object.assign(K,s.k);CO.cur=0;toast=0;msg='Player 2 is in';msgT=2.5}
//@ coLeave 5z730j
function coLeave(){if(!CO.on)return;coBe(0);coMenu()&&(shopOpen=null);if(pl.ride)coOut(coMate());const p=CO.S[1].a[0];if(coDrives(p)){if(p.plane)resetPlane();else parkCar()}CO.on=0;CO.half=CO.split=CO.k=0;VWz=Math.ceil(VW*zoom);VHz=Math.ceil(VH*zoom);paused=false;msg='Player 2 has left';msgT=2}
