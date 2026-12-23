// The movement code of the game, taken out of geneva/index.html by apps/sync.mjs. Edit the pieces here; keep the "//@" lines as they are.
//@ pl h308zp
const pl={inst:1,hp:150,armor:0,hurt:0,x:SPAWNX,y:GY*T,vx:0,vy:0,ground:false,climb:false,face:1,walk:0,ang:0};
//@ myCover 42ipjh
const myCover=o=>!inside&&pl.x+4>o.x0&&pl.x-4<o.x1&&Math.abs(pl.y-GY*T)<3;
//@ coverObs rsd7is
function coverObs(){if(inside||pl.plane||Math.abs(pl.y-GY*T)>2)return null;let best=null;for(const o of OBS)if(pl.x+3>o.x0&&pl.x-3<o.x1&&(!best||o.h>best.h))best=o;return best}
//@ CPROP 1ilxsx4
const CPROP=[[997*T+2,16],[998*T+4,12],[1005*T+2,16],[1035*T+2,12],[1063*T,30],[1066*T,12]].map(([x,w])=>({x0:x,x1:x+w,h:18}));
//@ CVR 1h956ov
let CVR=[];
//@ coverList 18lpo5c
function coverList(){const L=[];for(const o of CPROP)L.push({o,x0:o.x0,x1:o.x1,by:GY*T,h:o.h});if(!pl.plane&&plane.ground&&!plane.dead&&!plane.sink)L.push({o:plane,x0:plane.x-32,x1:plane.x+26,by:plane.y+PW,h:22});return L}
//@ crouchTick p9umzs
function crouchTick(){const on=pl.duck&&!(pl.slide>0)&&!inside&&!inPal&&!pl.plane&&!pl.car&&!(pl.dying>0)&&!(pl.ko>0);if(!on){pl.dkT=null;CVR=[];return}if(pl.dkT==null)pl.dkT=t;
CVR=coverList().filter(c=>!(c.o.dz>0&&pl.x+3>c.x0&&pl.x-3<c.x1&&pl.dz>c.o.dz-2)&&!(pl.u>0)&&Math.abs(pl.y-c.by)<6&&pl.x+16>c.x0&&pl.x-16<c.x1).map(c=>{const over=pl.x+3>c.x0&&pl.x-3<c.x1,h=Math.max(c.h,27);return{o:c.o,over,x0:over?Math.min(c.x0,pl.x-9):c.x0,x1:over?Math.max(c.x1,pl.x+9):c.x1,y0:c.by-h,y1:c.by+2}})}
//@ crouchBlock ehp6fx
function crouchBlock(a,hy,mx2,my2){const dx=Math.cos(a),dy=Math.sin(a),reach=Math.hypot(mx2-pl.x,my2-hy)+2;for(const c of CVR){if(c.over){let x=pl.x,y=hy;while(inCv(c,x,y)){x+=dx*2;y+=dy*2}if(y>=c.y0)return{x:clamp(mx2,c.x0,c.x1),y:my2}}else for(let d=0;d<=reach;d+=2){const x=pl.x+dx*d,y=hy+dy*d;if(inCv(c,x,y))return{x,y}}}return null}
//@ fallLand 149socd
function fallLand(h){if(h<=STORY||pl.dying>0||pl.plane)return;const st=h/STORY;
if(st>=4){pl.hp=0;pl.ko=0;pl.cover=null;pl.glide=false;pl.dying=2.2;pl.thud=0;dropDebris(pl,null,pl.grid,2.2);for(let i=0;i<10;i++)bleed(pl);puff(pl.x,pl.y-1,12,'#a89c88',70);msg='FELL '+st.toFixed(1)+' STORIES';msgT=2.4;return}
const d=Math.max(5,Math.round((MAXHP-10)*Math.pow((st-1)/3,1.4)*(1-.7*(ARMD[GEAR.boots]||0))));pl.hp=Math.max(1,pl.hp-d);pl.hurt=.4;pl.limp=10;pl.vx*=.2;puff(pl.x,pl.y-1,8,'#a89c88',55);
TX.push({x:pl.x+6,y:pl.y-39,s:'-'+d,l:.8,c:'#ff7060'});TX.push({x:pl.x,y:pl.y-50,s:'OUCH! LIMPING',l:1.2,c:'#e0a060'})}
//@ hurtPlayer 19ibplj
function hurtPlayer(z='body',base=10){if(pl.dying>0)return;const cr=Math.random()<.1,pd=Math.max(1,Math.round((cr?2:1)*ZM[z]*base*(1-armorDef())));if(z==='legs')pl.slow=5*(1-(ARMD[GEAR.legs]||0));if(armorDef()>.12)for(let i=0;i<4;i++)P.push({x:pl.x+(Math.random()-.5)*10,y:pl.y-10-Math.random()*20,vx:(Math.random()-.5)*120,vy:-Math.random()*90,g:300,l:.3,m:.3,s0:1,s1:1,c:'#ffe0b0',a:1,add:1});pl.hp=Math.max(0,pl.hp-pd);pl.hurt=.4;TX.push({x:pl.x+6,y:pl.y-39,s:'-'+pd,l:.8,c:'#ff7060'});if(cr&&Math.random()<(ARMD[GEAR.head]||0)*1.15)TX.push({x:pl.x,y:pl.y-44,s:'HELMET HELD',l:1.2,c:'#8ff0ff'});else if(cr){pl.ko=2;pl.thud=0;pl.cover=null;TX.push({x:pl.x,y:pl.y-44,s:'CRITICAL KO!',l:1.2,c:'#ff5040'})}if(pl.hp<=0){pl.hp=0;pl.ko=0;pl.cover=null;pl.dying=2.2;pl.thud=0;dropDebris(pl,null,pl.grid,2.2);msg='ARRESTED';msgT=2.2}}
//@ moveX 1iqy92t
function moveX(dx){const n=Math.ceil(Math.abs(dx)/3)||1,s=dx/n;for(let i=0;i<n;i++){if(hits(pl.x+s,pl.y)){const ny=Math.round(pl.y/T)*T-T;if(pl.ground&&!pl.climb&&!inside&&!hits(pl.x+s,ny)&&!hits(pl.x,ny)){pl.y=ny;pl.stepT=.08}else{pl.vx=0;return}}pl.x+=s}}
//@ moveY ua560z
function moveY(dy,down){const n=Math.ceil(Math.abs(dy)/3)||1,s=dy/n;for(let i=0;i<n;i++){const ny=pl.y+s;
if(hits(pl.x,ny)){if(s>0){pl.y=Math.floor((ny-.01)/T)*T;pl.ground=true}pl.vy=0;return}
if(s>0&&!pl.climb&&!down){let land=null;for(const y of surfaces(pl.x))if(pl.y<=y+.5&&ny>=y&&(land===null||y<land))land=y;if(land!==null){pl.y=land;pl.vy=0;pl.ground=true;return}const r0=Math.floor((pl.y-.01)/T),r1=Math.floor((ny-.01)/T);if(r1>r0&&tAt(pl.x,r1*T+1)===4&&tAt(pl.x,r1*T-1)!==4){pl.y=r1*T;pl.vy=0;pl.ground=true;return}}
pl.y=ny}}
//@ roofY 1eembxj
function roofY(b,x){const X=b.x*T,W=b.w*T,Y=b.top*T;if(x<X-5||x>X+W+5)return null;const st=b.style;
if(st==='pitch'||st==='spire'){const h=st==='spire'?70:Math.min(46,W*.35|0);return Math.round(Y-1-Math.max(0,h*(1-Math.abs(x-(X+W/2))/(W/2+5))))}
if(st==='mansard')return Math.abs(x-(X+W/2))<W/2-6?Y-20:Y-1;if(st==='flat')return Y-7;if(st==='church')return(x<X+4*T||x>X+W-4*T)?Y-5*T-2:Y-6;return Y}
//@ surfaces 1nycgo
function surfaces(x){const out=[];if(inside)return out;{const o=boxUnder();if(o)out.push(GY*T-o.h)}for(const b of B){const y=roofY(b,x);if(y!==null)out.push(y)}for(const p of PLAT)if(x>=p.x0&&x<=p.x1)out.push(p.y);{const sy=stairY(x,pl.dz);if(sy!==null)out.push(sy);const sd=shipDeck(x);if(sd!==null)out.push(sd)}if((plane.float&&plane.ground||PT().opt.hov&&waterAtX(plane.x))&&!pl.plane&&!plane.sink&&!plane.dead){const d=plane.dir;if(x>=plane.x+(d>0?-15:-22)&&x<=plane.x+(d>0?22:15))out.push(plane.y-17)}return out}
//@ onPlatform 1haaz3o
function onPlatform(){if(HR())return pl.y>=hrGnd(pl.x)-1.5;if(!inside&&!pl.climb&&pl.vy>=0){const sy=stairY(pl.x,pl.dz);if(sy!==null&&sy>=pl.y-4&&sy<=pl.y+2.5){pl.y=sy;pl.vy=0;return true}}if(hits(pl.x,pl.y+1))return true;if(!pl.down&&pl.vy>=0&&!pl.climb){for(const y of surfaces(pl.x))if(y>=pl.y-3&&y<=pl.y+1.5){pl.y=y;return true}}return tAt(pl.x,pl.y+1)===4&&tAt(pl.x,pl.y-1)!==4}
//@ update dv6epd
function update(dt){devTick();if(paused){prevUse=true;prevJump=true;return}
jamTick(dt);dt=cinDt(dt);if(AT){atTick(dt);return}
if(LOAD){LOAD.t+=dt;prevUse=true;if(LOAD.t>=.5&&!LOAD.sw){LOAD.sw=1;curSec=LOAD.to;const S=SEC[curSec];if(LOAD.px!=null){pl.x=LOAD.px;if(pl.car){CAR.x=pl.x;CAR.w=null}else pl.y=GY*T}if(LOAD.fn)LOAD.fn();if(pl.plane){plane.x=clamp(plane.x,S.x0*T+48,S.x1*T-48);plane.grace=.8}const px=pl.plane?plane.x:pl.x;camX=Math.round(clamp(px-VWz/2,S.x0*T,S.x1*T-VWz))}if(LOAD.t>1.7)LOAD=null;else return}
{const px=pl.plane?plane.x:pl.x,ns=secOf(px);if(airLink()){}else if(ns!==curSec&&!(pl.dying>0)){LOAD={t:0,to:ns,from:curSec};if(!pl.plane){pl.x+=(ns>curSec?1:-1)*10}}}
t+=dt;tickSky(dt);carSaveTick(dt);fillTick(dt);wearTick();towTick(dt);{const it=HB[sel],a=attOf(it);const zt=CIN.on||CIN.hit>0?cinZoom():pl.plane?PT().opt.hov?1.75:2.18:(inside||inPal)?.5:SC.on?scZoom():(it&&WEAP[it.id].mag&&a.optic)?ATT[a.optic].zoom:curSec===HWS2?(pl.car||pl.ej||pl.wk?1.9:1.25):curSec===23&&pl.car?Math.max(1.4,1+.42*clamp((carV()*KPH-85)/150,0,1)):pl.car&&!pl.trn?1+.42*clamp((carV()*KPH-85)/150,0,1):1;zoom+=(zt-zoom)*Math.min(1,CIN.on||CIN.hit>0?RDT*5:dt*(SC.k>0?9:pl.car?1.6:4));if(Math.abs(zt-zoom)<.003)zoom=zt;VWz=Math.ceil(VW*zoom);VHz=Math.ceil(VH*zoom)}fade=Math.max(0,fade-dt*3);pl.land=Math.max(0,(pl.land||0)-dt);fightTick(dt);pl.slow=Math.max(0,(pl.slow||0)-dt);pl.limp=Math.max(0,(pl.limp||0)-dt);toast-=dt;cd-=dt;
if(aptUI){let gp2=null;try{for(const q of navigator.getGamepads?navigator.getGamepads():[])if(q){gp2=q;break}}catch(e){}if(gp2&&gp2.buttons[1]&&gp2.buttons[1].pressed)aptUI=null;prevUse=true;prevJump=true;return}if(wsOpen){let gp2=null;try{for(const q of navigator.getGamepads?navigator.getGamepads():[])if(q){gp2=q;break}}catch(e){}if(gp2&&gp2.buttons[1]&&gp2.buttons[1].pressed)wsOpen=false;prevUse=true;prevJump=true;return}
if(shopOpen){let gp2=null;try{for(const q of navigator.getGamepads?navigator.getGamepads():[])if(q){gp2=q;break}}catch(e){}deskPad(gp2);gpPad(gp2);if(gp2&&gp2.buttons[1]&&gp2.buttons[1].pressed)shopOpen=null;prevUse=true;prevJump=true;return}
if(chestOpen){let gp2=null;try{for(const q of navigator.getGamepads?navigator.getGamepads():[])if(q){gp2=q;break}}catch(e){}
const a=!!(gp2&&gp2.buttons[0]&&gp2.buttons[0].pressed),bb=!!(gp2&&gp2.buttons[1]&&gp2.buttons[1].pressed);
if(a&&!prevPA){const C=CB.a;for(let i=0;i<C.length;i++)if(C[i]){const it={...C[i]};addTo(HB,it);C[i]=it.n>0?it:null}}if(bb&&!prevPB)closeChest();prevPA=a;prevPB=bb;prevUse=true;prevJump=true;return}
let ix=((K.KeyD||K.ArrowRight)?1:0)-((K.KeyA||K.ArrowLeft)?1:0);let up=!!(K.KeyW||K.ArrowUp),down=!!(K.KeyS||K.ArrowDown),jump=!!K.Space,run=!!(K.ShiftLeft||K.ShiftRight),duck=!!(K.ControlLeft||K.ControlRight||K.KeyC&&!scpHeld()),fire=mdown,use=!!K.KeyE,mapB=false;
let gp=null;try{for(const q of navigator.getGamepads?navigator.getGamepads():[])if(q){gp=q;break}}catch(e){}
if(gp){const bt=i=>gp.buttons[i]&&(gp.buttons[i].pressed||gp.buttons[i].value>.4);const ax=gp.axes[0]||0,ay=gp.axes[1]||0;
if(Math.abs(ax)>.25)ix=ax;if(ay<-.5||bt(12))up=true;if(ay>.5||bt(13))down=true;if(bt(14))ix=-1;if(bt(15))ix=1;
const rx=gp.axes[2]||0,ry=gp.axes[3]||0;if(Math.hypot(rx,ry)>.3){aimMode='pad';padAim=Math.atan2(ry,rx)}
jump=jump||bt(0);fire=fire||bt(7);const lb=bt(4),rb=bt(5);if(lb&&!prevLB){if(pl.car)setCarSpeed(CSET-5);else if(SC.on)scopeWheel(1);else sel=(sel+8)%9}if(rb&&!prevRB){if(pl.car)setCarSpeed(CSET+5);else if(SC.on)scopeWheel(-1);else sel=(sel+1)%9}prevLB=lb;prevRB=rb;run=run||bt(10);duck=duck||bt(1);use=use||bt(2);mapB=bt(8);if(bt(3))wantReload=true}
if(mapB&&!prevMap)showMap=!showMap;prevMap=mapB;
if(pl.plane||pl.car||pl.climb)pl.jk=0;else if(pl.glide)pl.jk=1;else if(pl.jk){if(!up&&!down)pl.jk=0;else if(pl.ground)up=down=false}
const eK=!!K.KeyE||!!(gp&&gp.buttons[2]&&gp.buttons[2].pressed),eP=eK&&!prevE;prevE=eK;
if(pl.ej){ejTick(dt,ix,(down?1:0)-(up?1:0));prevUse=use;prevJump=jump;fire=false;pl.near=null;pl.cover=null;pl.ads=0}else if(pl.wk){plWalk(dt);prevUse=use;prevJump=jump;fire=false;pl.near=null;pl.cover=null;pl.ads=0}else if(pl.car){driveCar(dt,ix,eP,up,down,jump);prevUse=use;prevJump=jump;pl.near=null;pl.cover=null;pl.ads=0}else if(pl.plane){if(eP)exitPlane();prevUse=use;prevJump=jump;pl.near=null;pl.cover=null;pl.ads=0}else{ZO=dzOf(pl);
if(pl.dying>0){pl.dying-=dt;if(pl.dying<1.7&&Math.random()<dt*16)bleed(pl);fire=false;if(pl.dying<.7)fade=Math.max(fade,1-pl.dying/.7);if(pl.dying<=0)wakeHosp()}
if(pl.ko>0||pl.dying>0){if(pl.ko>0)pl.ko-=dt;ix=0;jump=false;up=false;down=false;use=false;duck=false;pl.climb=false}
pl.grace=Math.max(0,(pl.grace||0)-dt);if(pl.dr){if(pl.ko>0||pl.dying>0||pl.detained||pl.ej||pl.plane||pl.car){pl.dr=null;fade=Math.min(fade,.3)}else{drTick(dt);ix=0;jump=false;up=false;down=false;duck=false;fire=false;prevUse=true}}
if(pl.detained){const c=pl.detained;if(c.dead||c.ko>0||wanted||inside||pl.dying>0)pl.detained=null;else{const a=!!(K.KeyA||K.ArrowLeft),d=!!(K.KeyD||K.ArrowRight);let tap=false;
if(a&&!pl.pa&&pl.last!=='a'){tap=true;pl.last='a'}if(d&&!pl.pd&&pl.last!=='d'){tap=true;pl.last='d'}pl.pa=a;pl.pd=d;
if(gp){const ax=gp.axes[0]||0,sg=ax>.5?1:ax<-.5?-1:0;if(sg&&sg!==pl.lsg){tap=true;pl.lsg=sg}}
if(tap){pl.arrest-=.075;pl.tug=pl.last==='d'?1:-1}pl.arrest+=dt*.2*(1+.5*arrestCount);c.face=pl.x>=c.x?1:-1;c.x=pl.x-c.face*(13.5+Math.sin(t*6.3)*2.2);c.dz=pl.dz;
if(pl.arrest>=1)arrested();else if(pl.arrest<=0)breakFree();ix=0;jump=false;fire=false;use=false;up=false;down=false;duck=false;pl.vx=0}}
pl.near=null;pl.cover=null;
{const it=HB[sel],Wq=it&&WEAP[it.id],on=(rdown||!!(gp&&gp.buttons[6]&&gp.buttons[6].value>.4))&&Wq&&Wq.mag&&!pl.detained&&!(pl.ko>0)&&!(pl.dying>0)&&!(pl.reloading>0)&&!(pl.slide>0)&&!pl.climb&&!pl.swim;pl.adsOn=on;pl.ads=clamp((pl.ads||0)+(on?dt/.17:-dt/.13),0,1);if(pl.ads>.2)run=false}
// doors (press, not hold)
let usedDoor=false;if(use&&!prevUse){const nv=nearVendor(),nc=nearCounter(),ph=pumpHere();if(FILL||ph&&(ph.ok||!nearPlane())){pumpUse(ph);usedDoor=true}else if(gndNear()){takeGnd(gndNear());usedDoor=true}else if(atDrv()){dropPay();usedDoor=true}else if(nearDesk()){if(nearDesk()===AECL[2])openGP('air');else openDesk(nearDesk());usedDoor=true}else if(nearPlane()){boardPlane();usedDoor=true}else if(nearParked()){takeParked(nearParked());usedDoor=true}else if(nc){usedDoor=true;mdown=false;if(nc.kp&&nc.kp.angry>0){msg='Get out, thief!';msgT=1.5}else openShop(nc)}else if(vanUse()){usedDoor=true;mdown=false}else if(nearCar()&&!/^E  (Enter|Go down)/.test(prompt)){startEnter();usedDoor=true}else if(nearHelp()){useHelp(nearHelp());usedDoor=true}else if(alleyFirst()&&alleyUse()){usedDoor=true}else if(aptUse()){usedDoor=true;mdown=false}else if(nearBench()){openWS();usedDoor=true}else if(nearChest()){openBox(CBH);usedDoor=true;mdown=false}else if(nv){usedDoor=true;mdown=false;if(nv.angry>0){msg='Get out, thief!';msgT=1.5}else shopOpen=nv}else usedDoor=!(pl.u>0)&&useDoor()||alleyUse()}prevUse=use;const dnP=down&&!prevDn;prevDn=down;if(noGun())fire=false;
pl.down=down;const inWater=tAt(pl.x,pl.y-8)===3;if(inWater&&!pl.plane)fire=false;else pl.swim=0;{const dn=duck&&!pl.duckP;pl.duckP=duck;pl.slideCd=Math.max(0,(pl.slideCd||0)-dt);if(dn&&pl.ground&&!inWater&&!pl.climb&&!pl.cover&&!(pl.limp>0)&&!(pl.slide>0)&&!(pl.slideCd>0)&&run&&Math.abs(pl.vx)>92){pl.slide=.62;pl.slideCd=.9;pl.sdir=Math.sign(pl.vx);puff(pl.x,pl.y-2,6,'#8a88a0',50)}}
if(pl.slide>0){pl.slide-=dt;if(!pl.ground&&pl.vy>60||inWater||pl.climb||pl.cover||pl.ko>0||pl.dying>0||(pl.slide<.5&&Math.abs(pl.vx)<20))pl.slide=0;else if(Math.random()<dt*40)P.push({x:pl.x+pl.sdir*8,y:pl.y-1,vx:-pl.sdir*(30+Math.random()*90),vy:-20-Math.random()*50,g:320,l:.12+Math.random()*.18,m:.3,s0:1,s1:1,c:Math.random()<.5?'#ffd070':'#9ae8ff',a:1,add:1})}
pl.duck=(duck||pl.slide>0)&&pl.ground&&!pl.climb&&!pl.cover&&!inWater;crouchTick();
// ladders
if(!pl.climb&&!usedDoor&&!pl.glide&&!pl.jk){if(up&&tAt(pl.x,pl.y-4)===4||(dnP||down&&!onPave())&&!(pl.u>0)&&tAt(pl.x,pl.y+2)===4){pl.climb=true;pl.x=Math.floor(pl.x/T)*T+8;pl.vx=0;pl.vy=0}}
const jp=jump&&!prevJump;prevJump=jump;
if(pl.climb){pl.vy=((down?1:0)-(up?1:0))*68;pl.vx=0;
if(jp){pl.climb=false;pl.vy=-170;pl.vx=ix*80}
else{moveY(pl.vy*dt,true);
if(pl.vy<0&&tAt(pl.x,pl.y-.5)!==4){pl.y=Math.ceil((pl.y-.5)/T)*T;pl.climb=false;pl.vy=0}
if(tAt(pl.x,pl.y-6)!==4&&tAt(pl.x,pl.y+1)!==4)pl.climb=false;
if(ix&&tAt(pl.x,pl.y-6)!==4)pl.climb=false}}
if(!pl.climb){pl.ground=onPlatform();
if(pl.ground||inWater)pl.fuel=Math.min(FUEL,(pl.fuel??FUEL)+dt*1.2);
const inAl=pl.u>0||pl.nk||pl.aw||pl.ga||pl.gw>0;if(inAl&&pl.glide)pl.glide=false;
if(jp&&!pl.ground&&!inWater&&!(pl.ko>0)&&!(pl.dying>0)){if(inAl){msg='Too narrow for the jetpack. Take off on the street';msgT=1.8}else if(pl.glide)pl.glide=false;else{pl.glide=true;puff(pl.x,pl.y-18,6,'#e8dcc0',50)}}
if(pl.glide&&(pl.ground||inWater||pl.dying>0||pl.ko>0))pl.glide=false;
if(pl.glide){// W A S D pick the way, no key hovers; the mouse only aims the gun
const jy=(down?1:0)-(up?1:0),jn=ix&&jy?.75:1,d=jetDir(ix,jy,dt);if((pl.fuel??FUEL)>0){if(!SET.dev)pl.fuel=Math.max(0,(pl.fuel??FUEL)-dt*(ix||jy<0?1:.5));pl.vx+=ix*jn*560*dt;if(jy)pl.vy+=jy*jn*(jy<0?430:330)*dt;const dr=Math.exp(-1.4*dt);pl.vx*=ix?dr:Math.exp(-2.6*dt);pl.vy*=jy?dr:Math.exp(-4*dt);if(!jy)pl.vy+=Math.sin(t*4)*12*dt;
const ex=pl.x-pl.face*8,ey=pl.y-11;jetSparks(ex,ey,d+Math.PI,pl.vx,pl.vy,Math.random()<dt*70?1:0);
if(pl.fuel<=0){puff(ex,ey,10,'#5a5a78',40);for(let i=0;i<3;i++)jetSparks(ex,ey,d+Math.PI,pl.vx,pl.vy,4)}}
else{pl.vy+=170*dt;pl.vy=Math.min(pl.vy,55);pl.vx+=(ix*150-pl.vx)*Math.min(1,dt*1.6)}
const spd=Math.hypot(pl.vx,pl.vy);if(spd>290){pl.vx*=290/spd;pl.vy*=290/spd}if(pl.y<-SKYUP+40&&pl.vy<0)pl.vy=0}
else if(inWater){swimStep(dt,ix,(down?1:0)-((up||jump)?1:0),jp)}
else{const lp=pl.limp>0,sp=(pl.duck?34:run&&!lp?128:78)*(1-.45*(pl.ads||0))*(pl.slow>0?.3:1)*(lp?(Math.sin(pl.walk)>0?.62:.22):1);if(pl.slide>0)pl.vx=pl.sdir*(70+190*Math.pow(clamp(pl.slide/.62,0,1),1.3));else pl.vx+=(ix*sp*(inWater?.6:1)-pl.vx)*Math.min(1,dt*14);
if(jp&&(pl.ground||inWater)&&pl.slide>0)pl.slide=0;if(jp&&(pl.ground||inWater))pl.vy=inWater?-150:pl.limp>0?-160:-238;
pl.vy+=(inWater?140:640)*dt;pl.vy=Math.min(pl.vy,inWater?55:420)}
const wasG=pl.ground,pvy=pl.vy;if(HR())hrMove(dt);else{moveX(pl.vx*dt);pl.ground=false;moveY(pl.vy*dt,down)}if(!wasG&&pl.ground&&pvy>200){pl.land=.13;puff(pl.x,pl.y-1,5,'#a89c88',40)}if(!pl.ground&&!HR())pl.ground=onPlatform()&&pl.vy>=0
if(pl.ground&&!wasG&&pl.fallY!=null)fallLand(pl.y-pl.fallY);if(pl.ground||pl.glide||tAt(pl.x,pl.y-8)===3||pl.dying>0)pl.fallY=pl.y;else pl.fallY=Math.min(pl.fallY??pl.y,pl.y)}
if(pl.climb||pl.plane)pl.fallY=pl.y;
pl.x=clamp(pl.x,curSec>2?(SEC[curSec].x0+(curSec===3?6:1))*T:8,(curSec>2?SEC[curSec].x1:OW)*T-8);pl.y=Math.min(pl.y,(MH-1)*T);airWalk();
pl.moving=!!pl.dr||Math.abs(pl.vx)>8||(pl.climb&&pl.vy!==0);if(pl.moving)pl.walk+=dt*(pl.climb?9:clamp(Math.abs(pl.vx)*.17,5,21)*(Math.sign(pl.vx)*pl.face||1));depthTick(dt,ix,up,down,dnP);pl.kick=Math.max(0,(pl.kick||0)-dt*10);}
if(pl.plane||pl.car||inside){pl.dz=0;pl.u=0;pl.hid=false}ZO=0;
updPlane(dt,pl.plane?ix:0,pl.plane&&up,pl.plane&&down,pl.plane&&(run||duck),pl.plane&&(fire||jump),pl.plane&&(rdown||!!(gp&&gp.buttons[6]&&gp.buttons[6].value>.4)));
linkTick();
// camera
{let ox=0,oy=0;if(!chestOpen){if(aimMode==='pad'){ox=Math.cos(padAim)*90;oy=Math.sin(padAim)*55}else{ox=clamp((mx-VW/2)*.5,-120,120);oy=clamp((my-VH/2)*.45,-70,70)}}if(pl.plane){ox=plane.dir*36;oy=0;ox=ox*.5+clamp(plane.vx*(PT().opt.hov?.3:.45),PT().opt.hov?-95:-150,PT().opt.hov?95:150);oy=oy*.5+clamp(plane.vy*.3,-60,60)}if(pl.car&&!inside)ox=clamp(ox*.6+(pl.trn?0:CAR.vx)*(curSec===23&&CAR.vx<0?.1:.34),-150,150);const ad=SC.k>0?0:pl.ads||0;if(ad>0&&!pl.plane&&!chestOpen){const c=Math.cos(pl.ang),s=Math.sin(pl.ang);ox=clamp(ox+c*125*ad,-162,162);oy=clamp(oy+s*85*ad,-74,72)}if(pl.plane)ox=clamp(ox,-112,112);const cr=Math.min(1,dt*(ad>0?6.5:3.5));pl.cox=(pl.cox||0)+(ox-(pl.cox||0))*cr;pl.coy=(pl.coy||0)+(oy-(pl.coy||0))*cr;
{const S=SEC[curSec];xCam(dt);camX=Math.round(clamp(pl.x-VWz/2+(curSec===HWS2&&pl.car?0:pl.cox*zoom)+XCM,S.x0*T,S.x1*T-VWz))}WCM=clamp(WCM+(onWalk()&&Math.abs(pl.y-gAt(pl.x))<60?dt:-dt)*40,0,16);if(inside)WCM=0;camY=Math.round(clamp(pl.y-20-VHz*.55+WCM+pl.coy*zoom,pl.y<-SKYUP+260?-SKYTOP-300:-SKYUP,MH*T-VHz));CAR.cam=clamp((CAR.cam||0)+(pl.car||pl.wk||pl.ej?dt*2.5:pl.dz>DZM+2&&onRoad()?dt*1.6:polView()||xNear()?dt*1.2:-dt*1.2),0,1);if(CAR.cam>0&&!inside){const k=CAR.cam*CAR.cam*(3-2*CAR.cam),y=roadTop(pl.car?CAR.x:pl.x)+RH+(curSec===HWS2?44:30)+cdsCam(dt)-VHz;if(y>camY)camY=Math.round(camY+(y-camY)*k)}alleyCam(dt);garDoorTick(dt);PCM=clamp(PCM+(curSec===3&&!inside&&!pl.plane&&(pl.car?CAR.x:pl.x)>PIT0*T-90?dt:-dt)*60,0,52);camY=Math.min(MH*T-VHz,camY+Math.round(PCM));if(inside)roomCam();scopeTick(dt);cinCam();if(SHK>0){SHK-=dt;if(!inside){camX+=Math.round((Math.random()-.5)*14*SHK);camY+=Math.round((Math.random()-.5)*14*SHK)}}}
// aim + fire
const GA=gunAt(pl),hx=pl.plane?plane.gx:pl.car?pl.x-CAR.turn*2:pl.x+pl.face*GA[0],hy=pl.plane?plane.gy:pl.car?pl.y-12-CHI():pl.y+GA[1];ZO=pl.plane?0:dzOf(pl);pl.ang=SC.on?scAng(hx,hy):aimMode==='pad'?padAim:Math.atan2(my*zoom+camY-hy-ZO,mx*zoom+camX-hx);if(!pl.plane)pl.face=Math.cos(pl.ang)>=0?1:-1;if(pl.dr){pl.ang=pl.face>0?.6:Math.PI-.6}if(pl.cover)pl.face=-pl.cover.side;if(pl.detained)pl.face=pl.detained.x>=pl.x?1:-1;
if(aimMode==='pad'){mMove+=Math.abs(((pl.ang-padPrev+Math.PI*3)%(Math.PI*2))-Math.PI)*60}padPrev=pl.ang;
pl.inst=clamp(pl.inst+(Math.abs(pl.vx)>10||pl.climb||!pl.ground?dt*3:0)-dt*.85,0,1);mMove=0;
if(!pl.plane){const cur=HB[sel],Wp=cur?WEAP[cur.id]:null,am=attMods(cur);pl.grid=Wp&&!Wp.isAmmo?gridFor(cur):HAND;
if(pl.reloading>0){if(sel!==pl.relSlot||!cur||pl.dying>0)pl.reloading=0;else{pl.reloading-=dt;if(pl.reloading<=0){pl.reloading=0;finishReload()}}}
if(wantReload){wantReload=false;startReload()}
if(FS&&(!Wp||!Wp.rod||inside||pl.swim))FS=null;if(!Wp||Wp.isAmmo||Wp.knife){if(fire&&cd<=0)meleeStart(!!Wp&&!!Wp.knife)}else if(Wp.rod){fishTick(fire,prevFire,dt)}else if(Wp.tonic){if(fire&&!prevFire){let ok=0;
if(Wp.gcan){const cr=!CAR.gar&&!CAR.dead&&!inside&&CARS.length&&Math.abs(pl.x-CAR.x)<40,pn=!inside&&!plane.dead&&!plane.sink&&Math.abs(pl.x-plane.x)<44;if(cr||pn){const k=cr?'car':'air',[a,c]=tankOf(k);if(a<c-1){if(cr)MYC().gas=Math.min(c,a+10);else PFU[PTYPE]=Math.min(c,a+10);ok=1;msg='10 L poured into the tank';msgT=1.8}else{msg='The tank is full';msgT=1.4}}else{msg='Stand next to your car or plane to pour it in';msgT=1.8}}else if(Wp.repair){if(Math.abs(pl.x-CAR.x)<34&&CAR.hp<CAR.max&&!inside&&Math.abs(pl.y-(roadTop(CAR.x)-4))<22){CAR.hp=CAR.max;CAR.dead=0;CAR.glass=0;ok=1;sparks(CAR.x,roadTop(CAR.x)+CAR.ly-12);msg='Car repaired';msgT=1.4}else if(Math.abs(pl.x-plane.x)<40&&Math.abs(pl.y-(plane.y+PW))<20&&!plane.dead&&!plane.sink&&plane.hp<plane.max){plane.hp=plane.max;ok=1;sparks(plane.x,plane.y+6);msg='Plane repaired';msgT=1.4}else if(!msgT){msg=plane.hp>=plane.max?'Your plane is in good shape':'Stand next to your parked plane';msgT=1.2}}
else if(pl.hp<MAXHP||(Wp.cure&&(pl.limp>0||pl.slow>0))){const h=Math.min(MAXHP-pl.hp,Wp.heal);pl.hp+=h;if(Wp.cure){pl.limp=0;pl.slow=0}ok=1;TX.push({x:pl.x,y:pl.y-44,s:'+'+Math.round(h),l:1,c:'#5ae080'});puff(pl.x,pl.y-18,8,'#a0ffb0',40)}
if(ok){cur.n--;if(cur.n<=0)HB[sel]=null}}}
else if(pl.reloading>0||cur&&cur.jam){}else if(fire&&cd<=0&&Wp.mag&&magOf(cur)<=0){cd=.25;if(reserveOf(Wp.ammo)>0)startReload();else{msg='Out of '+WEAP[Wp.ammo].name;msgT=1}}
else if(fire&&cd<=0){cd=Wp.cd;if(Wp.mag&&!SET.dev)cur.mag=magOf(cur)-1;if(Wp.mag&&!pl.car&&magOf(cur)>0&&Math.random()<jamOdds(Wp)*JMO)jamSet(cur);pl.kick=1;pl.sinceShot=0;const spr=aimErr(Wp)*am.spr;pl.inst=Math.min(1,pl.inst+(Wp.kickI||0));pl.spread=Math.min(Wp.maxB,(pl.spread||0)+Wp.bloom*am.spr);
const mz=pl.car?12:Wp.muzzle+am.mz,mp=pl.car?null:pl.mzp,ox=mp?mp.x:hx+Math.cos(pl.ang)*mz,oy=mp?mp.y:hy+Math.sin(pl.ang)*mz;
const FA=[];for(let n=0;n<Wp.pellets;n++){const ba=SC.on&&Wp.scope?scAng(ox,oy):pl.ang+(Math.random()*2-1)*(spr+Wp.base*(1-.35*(pl.ads||0)))*(Wp.pellets>1?1:Math.sqrt(Math.random()));const sh={x:ox,y:oy,vx:Math.cos(ba)*Wp.speed,vy:Math.sin(ba)*Wp.speed,l:Wp.life*(Wp.pellets>1?.8+Math.random()*.4:1),dmg:Wp.dmg,c:Wp.col,ln:!Wp.scope&&onLines(),hv:Wp.scope};FA.push(ba);if(pl.duck&&pl.dkT!=null){sh.ig=CVR.filter(c=>c.over).map(c=>c.o);const st=crouchBlock(ba,hy,ox,oy);if(st){sh.x=st.x;sh.y=st.y;coverHit(sh);continue}}{const d=dzOf(pl),q=boxSeg(pl.x,hy+d,ox,oy+d,d);if(q){sh.x=q.x;sh.y=q.y-d;sh.dz=d;coverHit(sh);continue}}BUL.push(sh)}
FL.push({x:ox,y:oy,a:FA.length>1?pl.ang:FA[0],as:FA,sp:Wp.speed,pw:clamp(Math.sqrt(Wp.dmg*Wp.pellets/10)*(Wp.speed/700),.6,2.4)*(am.sil?.3:1),l:Wp.flash||.07});if(!inside){for(const c of COPS)if(!c.dead&&(canSee(c)||(!am.sil&&Math.hypot(c.x-pl.x,c.y-pl.y)<260))){if(!wanted)crime(14,26);if(!c.hostile)c.cd=Math.max(c.cd||0,.35+Math.random()*1.1);c.hostile=true}if(Wp.scope){SC.rk=26*zoom;SHK=Math.max(SHK,SC.on?0:.12)}if(!am.sil){GUNT=0;GUNX=pl.x;GNT=0;GNX=pl.x;heatShot()}for(const v of CIV)if(!v.vendor&&!v.dead&&!v.gone&&Math.abs(v.x-pl.x)<(am.sil?70:420))scare(v,{p:5,f:!am.sil,x:pl.x})}if(Wp.shell){const ex=hx+Math.cos(pl.ang)*7,ey=hy+Math.sin(pl.ang)*7-1;SHL.push({x:ex,y:ey,vx:-pl.face*(45+Math.random()*45)+pl.vx*.5,vy:-(90+Math.random()*60),r:Math.random()*6,vr:(Math.random()<.5?-1:1)*(14+Math.random()*10),t:Wp.shell,l:5,rest:0});if(SHL.length>60)SHL.shift()}puff(ox,oy,2,'#c8c0b8',20)}
}prevFire=fire;ZO=0;
pl.sinceShot=(pl.sinceShot||0)+dt;if(pl.sinceShot>.18)pl.spread=Math.max(0,(pl.spread||0)-dt*.9);
for(let i=LGT.length-1;i>=0;i--){LGT[i].l-=dt;if(LGT[i].l<=0)LGT.splice(i,1)}
ribStep(dt);for(let i=FL.length-1;i>=0;i--){const f=FL[i];if(!f.hit){if(!f.m){ZO=f.dz||0;flashInit(f);ZO=0}else if(f.vx!==undefined){f.x+=f.vx*dt;f.y+=f.vy*dt}}f.l-=dt;if(f.l<=0)FL.splice(i,1)}
{const _d=dt,_n=BUL.some(b=>b.hv)?10:4;for(let _s=0;_s<_n;_s++){const dt=_d/_n;for(let i=BUL.length-1;i>=0;i--){const b=BUL[i],bx0=b.x,by0=b.y;ZO=b.dz||0;b.x+=b.vx*dt*BSP;b.y+=b.vy*dt*BSP;b.l-=dt*BSP;if(bulWater(b,dt)){BUL.splice(i,1);continue}
if(b.ig&&!inside&&shotStops(b)){coverHit(b);BUL.splice(i,1);continue}
if(!inside){const d=b.dz||0,q=boxSeg(bx0,by0+d,b.x,b.y+d,d);if(q){b.x=q.x;b.y=q.y-d;coverHit(b);BUL.splice(i,1);continue}
const k=carSeg(bx0,by0+d,b.x,b.y+d,d,d>DZM?upShot(b.vx,b.vy):0);if(k&&!(pl.car&&k.c.me)){b.x=k.x;b.y=k.y-d;ZO=b.dz=Math.max(d,DZM+k.c.ly);b.y-=b.dz-d;shootCar(k.c,b);BUL.splice(i,1);continue}}
if(!inside){if(hitAir(b)||hitGame(b)){BUL.splice(i,1);continue}const hb=c=>{const y=b.y+(b.dz||0)-(c.dz||0);return!c.dead&&!(b.ln&&offLine(b.dz,c))&&Math.abs(b.x-c.x)<(c.ko>0?16:y<c.y-24?5:6.5)&&y>c.y-(c.ko>0?14:33)&&y<c.y},fx=c=>{b.y+=(b.dz||0)-(c.dz||0);ZO=b.dz=c.dz||0},c=COPS.find(c=>palVis(c)&&hb(c))||CG.find(hb);if(c&&boxAt(b.x,b.y+(b.dz||0),c.dz||0)){coverHit(b);BUL.splice(i,1);continue}if(c){fx(c);hitCop(c,b);sparks(b.x,b.y,b);BUL.splice(i,1);continue}const v=CIV.find(q=>!q.dead&&palVis(q)&&hb(q));if(v&&boxAt(b.x,b.y+(b.dz||0),v.dz||0)){coverHit(b);BUL.splice(i,1);continue}if(v){fx(v);hitCop(v,b);sparks(b.x,b.y,b);BUL.splice(i,1);if(!v.dead)scare(v,{p:6,f:1,x:pl.x,q:1});scareNear(v.x,300,{p:6,f:1,x:pl.x});GUNT=0;continue}}if(b.l<=0||shotLands(b)){if(b.l>0)ricochet(b);BUL.splice(i,1)}}}}
ZO=0;for(let i=TX.length-1;i>=0;i--){TX[i].l-=dt;TX[i].y-=22*dt;if(TX[i].l<=0)TX.splice(i,1)}
for(let i=SHL.length-1;i>=0;i--){const c=SHL[i];if(!c.rest){c.vy+=520*dt;const nx=c.x+c.vx*dt,ny=c.y+c.vy*dt;
if(tAt(nx,c.y)===1){c.vx*=-.4}else c.x=nx;
if(c.vy>0&&tAt(c.x,ny+1)===1){c.y=c.x>=NX0?gAt(c.x)-1:Math.floor((ny+1)/T)*T-1;if(c.vy>60&&Math.random()<.6)P.push({x:c.x,y:c.y,vx:(Math.random()-.5)*30,vy:-20,g:200,l:.15,m:.15,s0:1,s1:1,c:'#ffe08a',a:1,add:1});c.vy*=-.38;c.vx*=.55;c.vr*=.5;if(Math.abs(c.vy)<25){c.vy=0;c.vx=0;c.rest=1;c.r=Math.round(c.r/(Math.PI/2))*(Math.PI/2)}}
else if(c.vy<0&&tAt(c.x,ny)===1){c.vy=0}else c.y=ny;c.r+=c.vr*dt}else c.l-=dt;if(c.l<=0)SHL.splice(i,1)}
for(let i=DEB.length-1;i>=0;i--){const c=DEB[i];if(!c.rest){c.vy+=500*dt;const nx=c.x+c.vx*dt,ny=c.y+c.vy*dt;if(tAt(nx,c.y)===1)c.vx*=-.4;else c.x=nx;
if(c.vy>0&&tAt(c.x,ny+1)===1){c.y=c.x>=NX0?gAt(c.x)-2:Math.floor((ny+1)/T)*T-2;c.vy*=-.3;c.vx*=.5;c.vr*=.4;if(Math.abs(c.vy)<25){c.vy=0;c.vx=0;c.rest=1;c.r=Math.round(c.r/Math.PI)*Math.PI}}else c.y=ny;c.r+=c.vr*dt}c.l-=dt;if(c.burn>0){c.burn-=dt;if(Math.random()<dt*12)P.push({x:c.x,y:c.y,vx:(Math.random()-.5)*8,vy:-14,g:0,l:1.2,m:1.2,s0:1,s1:5,c:'#3a3430',a:.5});if(Math.random()<dt*10)P.push({x:c.x,y:c.y,vx:(Math.random()-.5)*14,vy:-24,g:0,l:.3,m:.3,s0:1,s1:1,c:'#ff8a30',a:1,add:1})}if(c.l<=0)DEB.splice(i,1)}
regen(dt);insTick();gndTick(dt);mtFoot();updCops(dt);ZO=0;updCastle(dt);updCiv(dt);ZO=0;carsTick(dt);updAir(dt);skyTrail(dt);updAA(dt);updShips(dt);updSwimFX(dt);updLake(dt);pl.hurt=Math.max(0,pl.hurt-dt);msgT-=dt;
// prompt
prompt='';const cand=inside?[inside]:B;for(const b of cand)for(const d of b.doors){if(Math.abs(pl.x-(b.x+d.lx)*T-8)<9&&Math.abs(pl.y-d.row*T)<3)prompt=inside?'E  Exit':'E  Enter '+b.n}if(palDoor()!==null)prompt=inPal?'E  Leave the palace':'E  Enter Palais Royal';if(inPal&&!pl.plane&&(pl.x<PAL0*T-2||pl.x>(PAL1+1)*T+2||pl.y>GY*T+4))inPal=false;
if(nearHelp()&&!nearCar())prompt=nearHelp()==='trade'?'E  Trade rifles and ammo':nearHelp()==='sell'?(BAGG.length?'E  Sell '+BAGG.length+' for '+bagV()+' gold':'E  Talk'):nearHelp()==='pick'?'E  Take the '+GMK[gamePick().k].n.toLowerCase():nearHelp()==='sos'?'E  Emergency phone: a tow truck home, 120 gold':'E  Bus to Geneva, 10 gold';if(nearChest())prompt='E  Open the storage locker';if(nearPlane())prompt='E  Board the '+PT().n+(OWNED.size>1&&Math.abs(plane.x-HANG)<40?'   Q  Swap plane':'');if(nearBench())prompt='E  Use the workbench';{const k=nearParked();if(k&&!nearPlane())prompt='E  Fly the '+PTYPES[k].n;if(nearDesk()===AECL[2])prompt='E  Aero Shop: buy planes and parts';else if(nearDesk())prompt=airOut()?'E  Check in for another plane':'E  Check in for your plane';else if(curSec===13&&!inside&&!pl.plane&&!airOut()&&pl.x>AEH&&pl.x<AED)prompt='No plane here yet. Check in at a desk in the terminal'}if(pl.plane&&plane.tip>0)prompt=PT().opt.hov?'A D fly  W S height  Space fire  Shift boost  E exit':plane.ground?(curSec===2&&!PT().opt.hov&&planeSim(PTYPE).run>420?'Short runway: hold D and Shift for boost, then W':'A D gas  Shift boost  W take off  S brake  G gear  E exit'):'WASD turn the nose  Right click stall turn  G gear  Shift boost  E bail';{const nv=nearVendor();if(nv&&!prompt)prompt='E  Trade with '+nv.n}{const nc=nearCounter();if(nc&&!prompt)prompt=nc.kp&&nc.kp.angry>0?'The shopkeeper glares at you':'E  Shop · '+nc.n}aptPrompt();if(nearCar()&&(!prompt||onPave()&&pl.dz>12))prompt='E  Drive your car';{const ph=FILL?1:pumpHere();if(ph&&(FILL||ph.ok||!prompt))prompt=pumpPrompt(ph);if(atDrv())prompt='E  Pay the driver to drop your car: '+num(dropFee(MYC()))+' gold';else if(TRK&&TRK.ph==='hook'&&nearCar())prompt='E  Jump in and drive off'}if(pl.car){const q=xHere();prompt=pl.trn&&pl.trn.gar&&!pl.trn.in&&!pl.trn.u&&!pl.trn.ix?'A  Turn left     D  Turn right':pl.trn?pl.trn.lp&&pl.trn.c===undefined&&!pl.trn.lot&&pl.trn.d<LPX?'S  Down to the parking lot':'':CAR.bay?'E  Get out     A D  Drive on':curSec===0&&CAR.dir>0&&CAR.x>CDS.xs-330&&CAR.x<CDS.cx-60?'Hold S in the circle: down to the parking lot':inLot()&&(bayNear(0)>=0||bayNear(1)>=0)?(bayNear(0)>=0?'W  Park up here   ':'')+(bayNear(1)>=0?'   S  Park down here':''):nearGar()&&Math.abs(CAR.vx)<200?gDoor().n?'W  Into '+gDoor().n:'W  Into your garage':q&&Math.abs(CAR.x-q.cx)<150&&Math.abs(CAR.vx)<200?'W  Turn up '+SEC[q.to].n+(CAR.ly>laneY(3)-2?'     S  Down to '+SEC[16].n:''):Math.abs(CAR.vx)<4&&CAR.ly<4&&stAt(CAR.x)?'E  Get out at the pump':stAt(CAR.x)&&CAR.ly>8&&CAR.ly<14&&Math.abs(CAR.vx)<120?'W  Pull in to the pumps':Math.abs(CAR.vx)<4&&msgT<=0?'E  get out':''}{const a=nearAlley('up'),b=nearAlley('dn');if(pl.ga)prompt='';
else if(pl.u>0){const e=ALE.find(q=>q.s===curSec&&q.d==='up'&&Math.abs(q.x-pl.x)<60);prompt=e?'W  On to '+SEC[e.to.s].n+'     S  Back':''}
else if(onWalk()&&pl.dz>DZM+2)prompt=b&&!b.closed&&(!rdHere()||pl.dz>RDM+1)?'S  On to '+SEC[b.to.s].n+'     W  Back':nearCar()?prompt:b&&!b.closed&&!pl.ga?'S  Into the alley to '+SEC[b.to.s].n:'';
else if(b&&!b.closed&&(pl.dz>12&&!nearCar()||!prompt&&!a))prompt='S  Cross to the alley to '+SEC[b.to.s].n;
else if(a&&!prompt&&a.x===AEP)prompt='W  Into the airport';else if(a&&!prompt)prompt=(a.xc?'W  Walk up ':'W  Up the alley to ')+SEC[a.to.s].n;
else if(b&&!prompt)prompt='This alley is fenced off'}if(CVR.some(c=>c.over)&&!prompt)prompt='BEHIND COVER  stand up to shoot';if(!prompt&&onPave()&&pl.mzp&&!(pl.u>0)&&laserOf(HB[sel])!=='off'){const q=boxSeg(pl.x,pl.mzp.y+pl.dz,pl.mzp.x,pl.mzp.y+pl.dz,pl.dz);if(q)prompt=pl.duck&&!boxSeg(pl.x,pl.y-22+pl.dz,pl.mzp.x,pl.y-22+pl.dz,pl.dz)?'BEHIND COVER  stand up to shoot':'BEHIND COVER  step out to shoot'}{const v=vanPrompt();if(v)prompt=v}gndPrompt();if(!prompt&&SC.iron&&scpHeld())prompt='C  Back to the scope';if(pl.dr)prompt='';

// emitters
const vis=(x,y,mg=40)=>x>camX-mg&&x<camX+VWz+mg&&y>camY-mg&&y<camY+VHz+mg;
updHideout(dt,vis);
for(const c of CH)if(vis(c.x,c.y,60)&&Math.random()<dt*(c.big?6:1.8))P.push({x:c.x,y:c.y,vx:8+Math.random()*5,vy:-12-Math.random()*8,g:0,l:3.2,m:3.2,s0:2,s1:c.big?10:7,c:c.big?'#8a8a8a':'#d0d0d0',a:.55});
for(const v of KEEP){if(v.angry>0)v.angry-=dt;if(v.b===inside)v.face=pl.x>=v.x?1:-1}
if(inside)for(const f of inside.fx)if(f.t==='steam'&&Math.random()<dt*4)P.push({x:f.x,y:f.y,vx:(Math.random()-.5)*6,vy:-14,g:0,l:1.2,m:1.2,s0:2,s1:6,c:'#d8d8d8',a:.5});

const WX=11*T,WY=(GY+10)*T+4;if(vis(WX,WY,200)){const n=Math.round(dt*90);for(let i=0;i<n;i++)P.push({x:WX+Math.random()*3,y:WY+Math.random()*6,vx:-18-Math.random()*14,vy:10,g:260,l:.75,m:.75,s0:2,s1:3,c:Math.random()<.5?'#7ab0c8':'#d8eef4',a:.85})}
if(covA<.5){for(const q of LEAK)if(q.x>camX-20&&q.x<camX+VW+20&&q.y>camY-20&&q.y<camY+VH+20&&Math.random()<dt*2.5)P.push({x:q.x,y:q.y,vx:(Math.random()-.3)*30,vy:-8-Math.random()*10,g:0,l:1.2,m:1.2,s0:1,s1:5,c:'#d8d8d8',a:.45});
for(const q of DRIP)if(q.x>camX-20&&q.x<camX+VW+20&&q.y>camY-20&&q.y<camY+VH+20&&Math.random()<dt*.9)P.push({x:q.x,y:q.y,vx:0,vy:10,g:300,l:.32,m:.32,s0:1,s1:1,c:'#7ab0c8',a:.9})}
ship.x+=13*dt;if(ship.x>OW*T+160)ship.x=-160;
for(const cl of CLOUDS){cl.x+=4*dt;if(cl.x>VW+OW*T*.1+80)cl.x=-80}
for(let i=P.length-1;i>=0;i--){const q=P[i];if(q.sk)sparkStep(q,dt);else{q.x+=q.vx*dt;q.y+=q.vy*dt;q.vy+=q.g*dt}q.l-=dt;if(q.gy&&q.vy>0&&q.y>=q.gy){if(STN.length<600)STN.push({dz:q.dz||0,x:Math.round(q.x),y:q.gy,o:q.o,w:1+(Math.random()*3|0),c:q.c});P.splice(i,1);continue}if(q.l<=0)P.splice(i,1)}
if(P.length>2200)P.splice(0,P.length-2200)}
//@ GC iom9dw
const GC={};
//@ gspr 1idjy8x
function gspr(col){if(GC[col])return GC[col];const c=document.createElement('canvas');c.width=c.height=64;const x=c.getContext('2d'),gr=x.createRadialGradient(32,32,0,32,32,32);gr.addColorStop(0,col);gr.addColorStop(.3,col+'99');gr.addColorStop(.65,col+'2a');gr.addColorStop(1,col+'00');x.fillStyle=gr;x.fillRect(0,0,64,64);return GC[col]=c}
//@ MAXHP 1qdv34k
const MAXHP=150,FUEL=2.5,LGT=[];
//@ swimStep kcrdbx
function swimStep(dt,ix,iy,jp){if(t-(pl.jumpAt??-9)<.35){pl.vy+=640*dt;pl.vx+=(ix*78-pl.vx)*Math.min(1,dt*8);return}const st=waterTop(pl.x,pl.y-8);
if(!pl.swim){pl.swim=1;pl.sph=1;pl.sp=.2;pl.sa=-Math.PI/2;pl.sface=pl.face;if(pl.vy>100)splash(pl.x,st,Math.min(1.6,pl.vy/260));pl.vy*=.3;pl.vx*=.5}
const atS=pl.y-15<st+3;pl.sp-=dt;pl.sph=Math.min(1.5,(pl.sph??1)+dt/.62);
if(jp&&atS){pl.vy=-290;pl.vx=ix*78;pl.swim=0;pl.jumpAt=t;splash(pl.x,st,.6);return}
if(ix||iy){const ay0=atS&&iy<0?0:iy,L=Math.hypot(ix,ay0)||1,ax=ix/L,ay=ay0/L,V=150,kk=Math.min(1,dt*3.5);pl.vx+=(ax*V-pl.vx)*kk;pl.vy+=(ay*V-pl.vy)*kk}
if((ix||iy)&&pl.sp<=0){const ay0=atS&&iy<0?0:iy,L=Math.hypot(ix,ay0)||1,ax=ix/L,ay=ay0/L;pl.sp=.62;pl.sph=0;
for(let i=0;i<4;i++)BUBS.push({x:pl.x-ax*9+(Math.random()-.5)*6,y:pl.y-11-ay*9+(Math.random()-.5)*6,r:.8+Math.random()*1.6,vy:-14-Math.random()*16,ph:Math.random()*6,l:4});if(atS)RIP.push({x:pl.x,y:st,l:.9,m:.9,s:.5})}
const dr=Math.exp(-2.5*dt);pl.vx*=dr;pl.vy*=dr;pl.vy-=16*dt;
if(pl.y-18<st)pl.vy+=((st+14)-pl.y)*20*dt;if(atS)pl.vy+=Math.sin(t*2.4)*7*dt;
pl.sidle=!(ix||iy)&&Math.hypot(pl.vx,pl.vy)<25;
const s2=Math.hypot(pl.vx,pl.vy),ta=s2>30&&!pl.sidle?Math.atan2(atS?Math.max(0,pl.vy):pl.vy,pl.vx):-Math.PI/2,a0=pl.sa??-Math.PI/2;pl.sa=a0+angD(ta,a0)*Math.min(1,dt*6);
if(Math.abs(pl.vx)>12)pl.sface=Math.sign(pl.vx);else if(ix)pl.sface=ix;
if(!atS&&Math.random()<dt*.9)BUBS.push({x:pl.x+(pl.sface||1)*3,y:pl.y-20,r:.6+Math.random(),vy:-18,ph:Math.random()*6,l:4})}
//@ stairY 1t7zekp
function stairY(x,d=0){d=Math.min(d||0,STD);for(const s of STAIRS){const u=s.up?x-STX*d-s.x0:s.x1-(x+STX*d);if(u>=-6&&u<=STW+1+STX*d)return Math.max(s.y0,s.y1)-16*clamp((u+6)/(STW-3-STX*d),0,1)}return null}
//@ dzMax 1xdpauz
const dzMax=()=>{if(curSec===24)return FDZ;const q=QUAYS.find(z=>z[0]===curSec);return q&&pl.x>(SEC[curSec].x0+q[1])*T-4?3:curSec===0&&pl.x>305*T&&pl.x<391*T&&!(pl.dz>DZM)?13:DZM};
//@ depthTick 145kkev
function depthTick(dt,ix,up,down,dnP){pl.dz=pl.dz||0;pl.u=pl.u||0;pl.hid=false;if(!onWalk()){pl.dz=0;pl.u=0;pl.nk=null;pl.aw=0;pl.ga=null;pl.dzA=null;return}
const busy=pl.detained||pl.ko>0||pl.dying>0,air=!onPave()&&!onBox();if(busy)up=down=false;
if(air){if(pl.ground&&!pl.u&&!boxUnder())pl.dz=Math.max(0,pl.dz-60*dt);if(!pl.u&&pl.dz<=DZM){solidPl(pl.px0??pl.x,pl.pd0??pl.dz);pl.px0=pl.x;pl.pd0=pl.dz;return}up=down=false;pl.ga=null}
if(up||down){pl.aw=0;pl.dzA=null}if(pl.aw)down=true;
if(pl.ga){const a=pl.ga,U=a.d==='up';if(busy||pl.u<=0&&pl.dz<=DZM&&ix||(U?down||!pl.gw&&pl.u>34:up||!pl.gw&&pl.dz>nearEdge(curSec)+10||pl.gw&&ix)||a.s!==curSec||pl.gw&&U&&ix){pl.ga=null;pl.gw=0}else{const d=a.x-pl.x;if(Math.abs(d)>(U?alHalf(a)-8:12))pl.x+=Math.sign(d)*60*dt;if(U)up=true;else down=true}}
const v=(pl.duck?24:pl.limp>0?26:K.ShiftLeft||K.ShiftRight?74:50)*(1-.45*(pl.ads||0)),dz0=pl.dz,u0=pl.u,ed=nearEdge(curSec);
if(pl.u>0){pl.kf=1;// inside an alley going away from you
const e=pl.nk||ALE.find(q=>q.s===curSec&&q.d==='up'&&Math.abs(q.x-pl.x)<60);if(!e){pl.u=0;return}
pl.u=Math.max(0,pl.u+((up?1:0)-(down?1:0))*v*1.75*dt);const L=alHalf(e);let a=-L,b=L;if(e.nk){pl.u=Math.min(pl.u,NKD);const q=clamp(pl.x,e.x-L,e.x+L);pl.x+=clamp(q-pl.x,-110*dt,110*dt);a=-1e9;b=1e9;if(!pl.u)pl.nk=null}else if(!e.xc&&L<40){if(pl.u>14&&pl.u<66)b=17;if(pl.u>26&&pl.u<68)a=-24}pl.x=clamp(pl.x,e.x+a,e.x+b);if(!pl.u)pl.aw=0;
if(pl.u>=ALEN){alSwitch(e.to);return}}
else{const e=ALE.find(q=>q.s===curSec&&q.d==='dn'&&Math.abs(q.x-pl.x)<24),mx=dzMax(),rd=mx===DZM&&roadAt(pl.x);
if(up){if(pl.dz>DZM&&pl.dz-v*dt<=DZM+1.2&&kerbBlock())pl.dz=DZM+1.2;else if(HR()&&!SM()&&pl.dz-v*dt<=DZM+1.2)kerbHop(13);else if(pl.dz>0)pl.dz=Math.max(0,pl.dz-v*dt);else{if(!pl.ga&&!pl.aw&&pl.wd!==1){const q=ALE.find(q=>q.s===curSec&&q.d==='up'&&!q.closed&&Math.abs(q.x-pl.x)<alHalf(q)-4);if(q&&nearAlley('up')){pl.ga=q;pl.gw=1}}if(pl.ga&&pl.ga.d==='up')pl.u=1;else if(!pl.ga&&!pl.aw){const n=nookAt();if(n){pl.nk=n;pl.u=1}}}}
if(down&&!pl.ga&&!pl.u&&!pl.aw&&pl.dz>=(rd?RDM:mx)-.5&&mx===DZM&&e&&!e.closed){pl.ga=e;pl.gw=1}if(!down)pl.kh=pl.kf=0;if(down){if(hillX(pl.x)&&pl.dz<=DZM&&pl.dz>=12.9){pl.kh=(pl.kh||0)+dt;if(dnP)pl.kf=0;if(!pl.kf&&(dnP||pl.kh>.3))kerbHop(DZM+2.5)}else if(pl.dz<mx){pl.dz=Math.min(mx,pl.dz+v*dt);pl.kh=0}else if(rd&&!pl.ga&&pl.dz<RDM){pl.kh=(pl.kh||0)+dt;if(dnP)pl.kf=0;if(!pl.kf&&(dnP||pl.kh>.3)||pl.dz>DZM+.1)pl.dz=Math.min(RDM,pl.dz+v*dt)}else if(pl.dz>(rd?RDM+.5:DZM)||pl.ga&&e&&mx===DZM)pl.dz+=v*1.15*dt;else if(pl.dz>mx)pl.dz=Math.max(mx,pl.dz-60*dt)}
if(pl.dz>(rd?RDM:Math.max(DZM,mx))){const a=ALE.find(q=>q.s===curSec&&q.d==='dn'&&!q.closed&&Math.abs(q.x-pl.x)<(rd?22:40));if(!a)pl.dz=Math.max(rd?RDM:DZM,pl.dz-90*dt);else{if(pl.dz>(rd?RDM:DZM)+2)pl.x=clamp(pl.x,a.x-19,a.x+19);if(pl.dz>=ed+44){alSwitch(a.to);return}}}
else if(pl.dz>mx&&!rd)pl.dz=Math.max(mx,pl.dz-60*dt);roadBounds(pl.px0??pl.x);
if(pl.dzA!=null){const d=pl.dzA-pl.dz;pl.dz+=Math.sign(d)*Math.min(Math.abs(d),40*dt);if(Math.abs(d)<.5)pl.dzA=null}
}
solidPl(pl.px0??pl.x,pl.pd0??dz0);
const mv=Math.abs(pl.dz-dz0)+Math.abs(pl.u-u0)*.5;if(mv>dt*8){if(!pl.moving)pl.walk+=dt*clamp(mv/dt*.24,6,17);pl.moving=true}pl.dv=dt>0?mv/dt:0;if(pl.hop)pl.hop.t+=dt;
pl.hid=pl.u>10||pl.dz>(rdHere()?RDM+4:ed-4)||pl.dz<=DZM&&OBS.some(o=>pl.x-3>=o.x0-2&&pl.x+3<=o.x1+2&&pl.dz<=obsBack(o)&&obsArt(o).h-(o.dz-pl.dz)>=(pl.duck?18:29));lookTick(dt);pl.px0=pl.x;pl.pd0=pl.dz;
}
//@ hrGnd mapxrn
const hrGnd=x=>roadTop(x)-DZM,HR=()=>(SM()||pl.dz>DZM&&hillX(pl.x))&&!inside&&!inPal&&!pl.car&&!pl.plane&&!(pl.u>0)&&pl.y>hrGnd(pl.x)-40;
//@ hrMove 1qrgbom
function hrMove(dt){let up=pl.y-hrGnd(pl.x)+pl.vy*dt;if(up>-.01)up=0;pl.x+=pl.vx*dt;pl.y=hrGnd(pl.x)+up;if(up>=0&&pl.vy>=0){pl.ground=true;pl.vy=0}else pl.ground=false}
//@ kerbHop 1t8lxp3
function kerbHop(dz){const y0=pl.y+pl.dz;pl.dz=dz;pl.y=dz>DZM?hrGnd(pl.x):stairY(pl.x,dz)??gAt(pl.x);pl.vy=0;pl.ground=true;pl.fallY=pl.y;pl.hop={t:0,d:y0-pl.y-pl.dz}}
//@ boxUnder 1esuxjf
function boxUnder(){if(inside||!onWalk())return null;let best=null;for(const o of OBS)if(pl.x+4>o.x0&&pl.x-4<o.x1&&pl.dz>obsBack(o)-1&&pl.dz<o.dz+1&&(!best||o.h>best.h))best=o;return best}
//@ onBox 1woahkf
const onBox=()=>{const o=boxUnder();return o&&pl.y>=GY*T-o.h-1.5&&pl.y<=GY*T-o.h+3?o:null};
//@ solidPl 11acqfl
function solidPl(x0,d0,f){if(pl.u>0||pl.dz>DZM||!f&&!onWalk())return;for(const o of OBS){if(pl.x+5<=o.x0||pl.x-5>=o.x1)continue;const a=obsBack(o)-BM,b=o.dz+BM;if(pl.dz<=a||pl.dz>=b||pl.y<=GY*T-o.h+3)continue;
const da=pl.dz-a,db=b-pl.dz,ok0=x0+5<=o.x0+.01||x0-5>=o.x1-.01;
if(ok0){if(Math.min(da,db)<2.6){pl.dz=da<db?a:b;continue}pl.x=x0<o.x0?o.x0-5:o.x1+5;pl.vx=0}
else if(d0<=a+.01)pl.dz=a;else if(d0>=b-.01)pl.dz=b;else{const lo=a>=0,hi=b<=DZM;pl.dz+=(lo&&(!hi||da<db)?-1:1)*Math.min(3,lo&&(!hi||da<db)?da:db)}
pl.dz=clamp(pl.dz,0,DZM)}}
//@ drawJetpack zwpht4
function drawJetpack(){const f=pl.face,on=(pl.fuel??FUEL)>0,x=Math.round(pl.x-camX),y=Math.round(pl.y-camY),sp=pl.jwing=(pl.jwing??0)+((on?.45:1)-(pl.jwing??0))*.12,fl=on?0:Math.sin(t*4)*1.5;
const tri=(ax,ay,bx,by,cx2,cy2,c1,c2)=>{const y0=Math.ceil(Math.min(ay,by,cy2)),y1=Math.floor(Math.max(ay,by,cy2));for(let yy=y0;yy<=y1;yy++){let lo=1e9,hi=-1e9;for(const [px,py,qx,qy] of [[ax,ay,bx,by],[bx,by,cx2,cy2],[cx2,cy2,ax,ay]]){if(py===qy||yy<Math.min(py,qy)||yy>Math.max(py,qy))continue;const xx=px+(qx-px)*(yy-py)/(qy-py);lo=Math.min(lo,xx);hi=Math.max(hi,xx)}if(hi<lo)continue;lo=Math.round(lo);hi=Math.round(hi);const X0=f>0?x+lo:x-hi;R(g,X0,y+yy,hi-lo+1,1,yy%4===0?c2:c1)}};
const tip=-10-24*sp,ty=-30-8*sp+fl;
for(const far of [1,0]){const ox=far?4:0,oy=far?-2:0;tri(-4+ox,-24+oy,tip+ox,ty+oy,-9+ox,-13+oy,far?'#141722':'#20242f',far?'#0e1018':'#161924');ln(x+f*(-4+ox),y-24+oy,x+f*(tip+ox),y+ty+oy,far?'#4a28a0':'#8045ff');ln(x+f*(tip+ox),y+ty+oy,x+f*(-9+ox),y-13+oy,'#0a0b12')}
const bx=f>0?x-11:x+4;R(g,bx,y-24,7,12,'#0c0d14');R(g,bx+1,y-23,5,10,'#3a3d48');R(g,bx+1,y-23,4,1,'#6c7080');R(g,bx+1,y-19,4,1,'#8045ff');R(g,bx+2,y-16,2,1,'#38e8ff');R(g,bx-1,y-13,3,3,'#1a1c26');R(g,bx+5,y-13,3,3,'#1a1c26')}
//@ drawJet 1p8uha6
function drawJet(x,y,a,L,w,pw){if(pw<=.02)return;const c=Math.cos(a),s=Math.sin(a),fk=.9+.1*Math.sin(t*61+x*.1)+Math.random()*.08;L*=fk*(.35+.65*pw);
glow(x+c*L*.35,y+s*L*.35,w*16,'#3a78ff',.2*pw*fk);glow(x+c*L*.7,y+s*L*.7,w*10,'#9a3cff',.18*pw);
for(let i=0;i<=11;i++){const k=i/11;glow(x+c*L*k,y+s*L*k,(w*(1.7-k*.9)+2)*1.25,k<.3?'#7ae0ff':k<.65?'#4a80ff':'#a040ff',(.17*(1-k)+.05)*pw)}
for(let d=0;d<L;d++){const k=d/L,hw=w*.5*Math.sqrt(1-k)*(1+.22*Math.sin(d*.8-t*80));g.globalAlpha=pw*(1-k*.75);const col=k<.22?'#ffffff':k<.48?'#b8f0ff':k<.74?'#58a8ff':'#a05cff';for(let q=-Math.round(hw);q<=Math.round(hw);q++)R(g,Math.round(x+c*d-s*q),Math.round(y+s*d+c*q),1,1,col)}g.globalAlpha=1;
for(let j=1;j<4;j++)glow(x+c*L*j*.19,y+s*L*j*.19,w*(1-j*.14),'#ffffff',.7*(1-j*.2)*pw);glow(x,y,w*1.3,'#ffffff',.6*pw)}
//@ jetGround jgy02u
function jetGround(wx,wy,pw,r=1){const D=wx>pl.x-30&&wx<pl.x+30&&!pl.plane?dzOf(pl):0,gy=gAt(wx)+D,h=gy-D-wy;if(h<0||h>150)return;const k=(1-h/150)*pw;glowE(wx-camX,gy-camY,70*r*(.5+k*.5),9,'#5a9cff',.65*k);glowE(wx-camX,gy-camY,30*r,5,'#c8b0ff',.55*k)}
//@ jetSparks l6242u
function jetSparks(x,y,a,vx,vy,n){for(let i=0;i<n;i++){const v=170+Math.random()*190,b=a+(Math.random()-.5)*.3;P.push({x,y,vx:Math.cos(b)*v+vx*.3,vy:Math.sin(b)*v+vy*.3,g:0,l:.06+Math.random()*.16,m:.22,s0:1,s1:1,c:['#ffffff','#9ae8ff','#7a8cff','#b06aff'][Math.random()*4|0],a:1,add:1})}if(Math.random()<.35)P.push({x:x+Math.cos(a)*22,y:y+Math.sin(a)*22,vx:Math.cos(a)*50+(Math.random()-.5)*20,vy:Math.sin(a)*50,g:-6,l:.7,m:.7,s0:2,s1:6,c:'#5a5a78',a:.22})}
//@ jetDir 1d8ae1b
function jetDir(ix,jy,dt){const a=Math.atan2(jy<0?-1:jy>0?-.35:-.7,ix*.9),o=pl.jd??-Math.PI/2;return pl.jd=o+(a-o)*Math.min(1,dt*12)}
