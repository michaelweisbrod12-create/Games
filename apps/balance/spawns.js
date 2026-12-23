// What shows up and when: police waves, animals, dangerous animals, cross traffic, highway cars, fish. Only the numbers are meant to be changed here. Keep the "//@" lines as they are.
//@ updCiv 1fxtb5e
function updCiv(dt){crowdTick(dt);for(const v of CIV){if(v.gone||v.sec&&v.sec!==curSec)continue;if((curSec===0||curSec>2)&&v.oy>=GY*T-1)dzNpc(v,dt);ZO=v.dz||0;v.hurt=Math.max(0,v.hurt-dt);v.angry=Math.max(0,v.angry-dt);if(v.dead){v.dt+=dt*(v.mur&&v.dt>8?.35:1);if(v.dt>.5&&v.dt<26&&Math.random()<dt*(3+14*Math.exp(-v.dt/5)))bleed(v);if(v.dt>30)resetCiv(v);continue}
kbTick(v,dt);if(v.ko>0){v.ko-=dt;v.duck=false;if(v.ko<=0&&!v.vendor&&!(v.fgt>0))scare(v,{p:6,f:1,x:pl.x,q:1});continue}if(v.vendor){if(Math.abs(pl.x-v.x)<120)v.face=pl.x>=v.x?1:-1;continue}
scTick(v,dt);v.slow=Math.max(0,(v.slow||0)-dt);if(v.cow>0)v.cow-=dt;v.duck=v.cow>0;const cf=civFight(v,dt);let vx=0;if(cf!==null)vx=cf;else if(v.cow>0)v.panic=Math.max(v.panic,2);else if(v.flee||v.panic>0){v.panic-=dt;vx=(v.x>=(v.flee?GUNX:pl.x)?1:-1)*110;if(v.flee&&Math.abs(v.x-pl.x)>VWz/2+50){v.gone=1;v.x=-99999;continue}}else if(v.pause>0&&!xIn(v))v.pause-=dt;else{vx=v.dir*v.spd;if(xStop(v,v.x+vx*dt)){vx=0;v.pause=.5}if(Math.random()<dt*.18)v.pause=1+Math.random()*4;if(Math.random()<dt*.05)v.dir*=-1}if(v.slow>0)vx*=.4;
const vr=Math.round(v.oy/T),nx=v.x+vx*dt,ot=O(Math.floor((nx+Math.sign(vx)*6)/T),vr);if(vx&&(ot===AIR||solidT(O(Math.floor((nx+Math.sign(vx)*6)/T),vr-1))||nx<(v.minX||13*T)||nx>(v.maxX||298*T))){v.dir=-Math.sign(vx);if(v.flee){v.gone=1;v.x=-99999;continue}if(v.panic>0)v.panic=0;vx=0}else v.x=nx;
v.vx=vx;if(vx){if(cf===null)v.face=Math.sign(vx);v.walk+=dt*clamp(Math.abs(vx)*.19,4.5,18)}}
updPick();for(let i=COIN.length-1;i>=0;i--){const q=COIN[i];if(!q.rest){q.vy+=500*dt;const ny=q.y+q.vy*dt;if(q.vy>0&&tAt(q.x,ny+1)===1){q.y=q.x>=NX0?gAt(q.x)-1:Math.floor((ny+1)/T)*T-1;q.rest=1}else q.y=ny}q.l-=dt;
if(!inside&&Math.abs(pl.x-q.x)<10&&pl.y>q.y-4&&pl.y-33<q.y){gold+=q.n;TX.push({dz:q.dz,x:q.x,y:q.y-14,s:'+'+q.n+'g',l:.9,c:'#ffd040'});COIN.splice(i,1);continue}if(q.l<=0)COIN.splice(i,1)}}
//@ fishTick p3imek
function fishTick(fire,pf,dt){const click=fire&&!pf;
if(!FS){if(!click)return;if(!pl.ground||pl.swim||tAt(pl.x,pl.y-8)===3){msg='Stand on dry footing to cast';msgT=1.2;return}
const tx0=mx*zoom+camX,dir=tx0>=pl.x?1:-1;let bx=clamp(Math.abs(tx0-pl.x),30,150),w=null,x=pl.x+dir*bx;w=waterAtX(x);if(!w)for(let d=30;d<=150;d+=4){if(waterAtX(pl.x+dir*d)){x=pl.x+dir*(d+10);w=waterAtX(x);if(w)break}}
if(!w||w.y0<pl.y-4){msg='Cast toward water';msgT=1.2;return}if(CREEL.length>=CREELMAX){msg='Your creel is full. Sell at the Poissonnerie';msgT=2;return}
const tp=rodTip();FS={st:'cast',t:0,px:pl.x,x0:tp.x,y0:tp.y,bx:x,w,z:fishZone(w,x),wait:1.6+Math.random()*4.5};return}
const S=FS,by=S.w.y0+wvOff(S.bx)-1;S.t+=dt;
if(Math.abs(pl.x-S.px)>5&&S.st!=='fight'){FS=null;return}if(S.st==='fight'||S.st==='bite'){pl.x=S.px;pl.vx=0}
if(S.st==='cast'){if(S.t>=.45){S.st='wait';S.t=0;splash(S.bx,S.w.y0+2,.25)}return}
if(S.st==='wait'){if(click){FS=null;return}if(S.t>=S.wait){S.st='nib';S.t=0;S.nib=.5+Math.random()*1.1}return}
if(S.st==='nib'){if(click){FS=null;msg='Too early, it spooked';msgT=1.2;return}if(S.t>=S.nib){S.st='bite';S.t=0;splash(S.bx,S.w.y0+2,.35);TX.push({x:pl.x,y:pl.y-36,s:'!',l:.8,c:'#ffe060'})}return}
if(S.st==='bite'){if(click){const f=rollFish(S.z),q=FSP[f.sp];S.st='fight';S.t=0;S.f=f;S.pow=q.pow*(.75+Math.min(1.2,f.kg/4)*.4);S.zp=0;S.zv=0;S.fp=45;S.ft=60;S.fv=0;S.nt=0;S.pr=.3;return}if(S.t>.9){S.st='wait';S.t=0;S.wait=1.5+Math.random()*3.5;msg='It got away';msgT=1}return}
if(S.st==='fight'){const BH=110,ZH=Math.round(clamp(34-S.pow*4,18,32)),q=FSP[S.f.sp];S.zh=ZH;
S.zv+=(fire?520:-460)*dt;S.zv*=Math.exp(-.8*dt);S.zp+=S.zv*dt;if(S.zp<0){S.zp=0;S.zv=Math.abs(S.zv)>60?-S.zv*.3:0}if(S.zp>BH-ZH){S.zp=BH-ZH;S.zv=Math.min(0,S.zv)*.2}
S.nt-=dt;if(S.nt<=0){S.nt=(.35+Math.random()*1.2)*(1.25-q.jit*.8);S.ft=clamp(S.fp+(Math.random()*2-1)*(25+q.jit*70),4,BH-4)}
const sp=40+S.pow*55;S.fv+=((S.ft-S.fp)*6-S.fv*3.2)*dt*(1+q.jit);S.fv=clamp(S.fv,-sp*2,sp*2);S.fp=clamp(S.fp+S.fv*dt,2,BH-2);
const inZ=S.fp>=S.zp&&S.fp<=S.zp+ZH;S.inZ=inZ;S.pr+=(inZ?.26/(.55+S.pow*.35):-.16)*dt;
if(Math.random()<dt*6)P.push({x:S.bx+(Math.random()-.5)*8,y:S.w.y0+1,vx:(Math.random()-.5)*30,vy:-30-Math.random()*40,g:300,l:.4,m:.4,s0:1,s1:1,c:'#d8f4ff',a:.9});
if(S.pr>=1){CREEL.push(S.f);const pr=fishPrice(S.f);TX.push({x:pl.x,y:pl.y-34,s:q.n+' '+S.f.cm+' cm',l:1.8,c:'#9ae8ff'});msg=(q.junk?'Just an old boot... ':'Caught: '+q.n+'! ')+S.f.cm+' cm · '+S.f.kg.toFixed(2)+' kg';msgT=2.4;splash(S.bx,S.w.y0+2,.5);FS={st:'show',t:0,px:pl.x,f:S.f,bx:S.bx,w:S.w};return}
if(S.pr<=0){msg='The '+q.n.toLowerCase()+' slipped the hook';msgT=1.8;FS=null}return}
if(S.st==='show'){if(S.t>1.6)FS=null}}
//@ PH 3wcbr6
let PH=0,HZ={x:0,s:0},HREP=0,HCLR=-1e9,HSH=0,HSEEN=0,DSP=0,PREQ=null,PTR=16,LSEC=0,FOL=null,WAVES=0;
//@ crime 6l8asp
function crime(n,min=0,x=pl.x){if(noCops(curSec))return;const l0=heatLv();if(PH<=0){HREP=t-HCLR<600?Math.min(4,HREP+1):0;DSP=21+Math.random()*5;WAVES=0}
PH=clamp(Math.max(PH+n,min),0,100);HZ={x,s:curSec};unseen=0;LK.x=x;syncHeat();if(heatLv()>l0&&l0>0)TX.push({x:pl.x,y:pl.y-54,s:'HEAT '+heatLv(),l:1.3,c:'#ff7040'});
// everyone on foot within earshot comes to look
const R0=520+160*heatLv();for(const c of COPS)if(!c.dead&&!c.pg&&!c.sn&&!c.wk&&!c.tk&&!c.back&&secOf(c.x)===curSec&&Math.abs(c.x-x)<R0)c.hostile=true}
//@ heatSeen 1x1e34o
function heatSeen(any,dt){any=any||PH>0&&curSec===0&&!inside&&!(pl.hid&&t-HLD>1.4)&&TRAF.some(c=>c.pol&&!c.dead&&c.crew>0&&c.m==='chase'&&Math.abs(c.x-pl.x)<300);if(any){unseen=0;LK.x=pl.x;HZ={x:pl.x,s:curSec};if(wanted)PH=Math.min(100,PH+dt*.7)}
else{unseen+=dt;if(unseen>heatHold())PH=Math.max(0,PH-dt*(inside?.9:inZone()?.6:1.3))}
if(PH<=0){wanted=arrestW=false;arrestCount=0;unseen=0;HCLR=t;for(const c of COPS){c.hostile=false;c.aim=0}msg='The heat is off';msgT=2}else syncHeat()}
//@ xTick 1c25rue
function xTick(q,dt){const q0=q.p;q.p=(q.p+dt)%XT[5];const go=xSide(q);
for(const i of [0,1]){const dir=i?-1:1,own=q.cars.filter(c=>c.dir===dir);q.next[i]-=dt;if(q.next[i]<=0&&own.length<3&&!own.some(c=>dir>0?c.s<-600:c.s>290)){newCross(q,dir);q.next[i]=2+Math.random()*5}}
const busy=xBusy(q,62)||pl.trn&&(pl.trn.up?pl.trn.s>-130:pl.trn.s>-108),pin=!inside&&!inPal&&!pl.car&&!pl.plane&&!(pl.u>0)&&Math.abs(pl.y-GY*T)<6&&Math.abs(pl.x-q.cx)<44,wt=q.pt=pin&&go!=='r'?(q.pt||0)+dt:0,ped=pin&&wt<3||CIV.some(v=>!v.dead&&!v.gone&&Math.abs(v.x-q.cx)<42&&Math.abs(v.y-GY*T)<4);
for(let i=q.cars.length-1;i>=0;i--){const c=q.cars[i],d=c.dir;c.ox=(c.ox||0)+c.vx*dt;c.vx*=Math.exp(-5*dt);
if(c.dead){c.dead-=dt;c.v=0;xSet(c);if(c.dead<=0&&!(vis2(c.x,GY*T,90)&&!inside))q.cars.splice(i,1);else c.dead=Math.max(.01,c.dead);continue}
if(c.stop>0){c.stop-=dt;c.v=Math.max(0,c.v-400*dt);c.slow=.12}
else{if(Math.abs(c.ox)>.2&&c.v>10)c.ox-=Math.sign(c.ox)*Math.min(Math.abs(c.ox),25*dt);
// room ahead: the line on red or while the crossing is not clear, the car in front, anything standing across the road
let gap=1e9;const line=d>0?-109-c.s:c.s-240;if(line>=-4&&(go==='r'||go==='y'&&line>c.v*c.v/500||c.v<60&&line<30&&(busy||ped)))gap=Math.max(0,line+1);
for(const o of q.cars)if(o!==c&&o.dir===d){const r=(o.s-c.s)*d-64;if(r>-60&&r<gap)gap=Math.max(0,r)}
{const f=onWalk()&&Math.abs(c.xq.cx+c.off-pl.x)<17?((pl.u>0?-62-pl.u:(pl.dz-DZM)*(pl.dz<DZM?62/DZM:1/XIN))-c.s)*d-36:-99;if(f>-24&&f<60){const w=pl.x-c.xq.cx-c.off;c.pw=(c.pw||0)+dt;if(c.pw>1.6&&!c.hk){c.hk=1;TX.push({x:c.xq.cx+c.off,y:GY*T-46,s:'HONK!',l:1,c:'#ffe08a'})}
if(c.pw>3&&!(pl.u>0))pl.x+=(w<0?-1:1)*46*dt;if(f<gap)gap=Math.max(0,f)}else if(f<-24){c.pw=0;c.hk=0}}
if(c.s>-122&&c.s<200)for(const o of allCars()){if(o.xq||Math.abs(o.x-c.x)>=carHL(o)+15)continue;const r=((o.ly-c.ly)*d-carHW(o)-7.4)/XIN;if(r>-14&&r<gap)gap=Math.max(0,r-6)}
if(pl.ej&&pl.ej.ph!=='fly'&&Math.abs(pl.x-c.x)<26){const r=((pl.ej.ly-c.ly)*d-9)/XIN;if(r>-10&&r<gap)gap=Math.max(0,r-4)}
const want=Math.min(c.cr,Math.sqrt(2*230*Math.max(0,gap-1)));if(c.v>want){c.v=Math.max(want,c.v-520*dt);c.slow=.14}else{c.v=Math.min(want,c.v+110*dt);c.slow=Math.max(0,c.slow-dt)}if(gap<2)c.v=0}
c.brk+=((c.slow>0||c.v<4?1:0)-c.brk)*Math.min(1,dt*14);c.s+=c.v*d*dt;xSet(c);if(c.rt&&xOut(q,c)){q.cars.splice(i,1);continue}
// it runs into your car
if(CAR.dead<=0&&!pl.trn&&c.v>25&&c.s>-24&&c.s<190&&secOf(CAR.x)===q.s){const oy=carHW(CAR)+7.4-Math.abs(CAR.ly-c.ly),ox=carHL(CAR)+12-Math.abs(CAR.x-c.x);if(ox>4&&oy>0&&oy<7&&(CAR.ly-c.ly)*d>0){const hard=c.v*.95;c.s-=d*(oy/XIN+2);c.v=0;xSet(c);c.stop=9;CAR.vl+=d*46;CAR.vx*=.7;carKnock(CAR,c,hard,(CAR.x+c.x)/2,RT0+(CAR.ly+c.ly)/2,CAR.x>c.x?1:-1)}}
if(d>0?c.s>400:c.s<-720)q.cars.splice(i,1)}
// over the line on red with a patrol car about
if(pl.car&&!pl.trn&&q.s===curSec){const e=(q.cx-CAR.x)*CAR.dir-XSL;if(q.pe>0&&e<=0&&e>-30&&Math.abs(CAR.vx)>30&&xMain(q)==='r'&&q.s===0){const c=polCars().find(o=>o.m==='patrol'&&!o.dead&&Math.abs(o.x-CAR.x)<520);if(c)startPull(c,'You ran a red light',90)}q.pe=e}}
//@ hwFill 3nno3w
const hwFill=()=>{while(HWT.length<16)HWT.push(mkCar({hw:1,x:-9e4,ly:0,st:CSTY[0],lane:0}));for(const c of HWT){c.away=1;c.x=-9e4}for(const c of HWT)hwSpawn(c,1)};
//@ WL 1pzci8a
const WL={n:0,q:0,cd:1,evT:80,hush:0,seen:0};
//@ spawnGame 15frbty
function spawnGame(){const u=FU(pl.x),d=clamp(u/2200,0,1),r=Math.random(),k=r<.34-.2*d?'hare':r<.5-.14*d?'fox':r<.86-.16*d?'deer':'stag',b=bushNear(q=>{const D=Math.abs(q.x-pl.x);return D>230&&D<720&&offView(q.x)&&dryX(q.x)&&!GAME.some(a=>a.bush===q)});if(!b)return;const a=gameNew({k},b.x);a.dz=Math.max(1,b.dz-1.5);a.bush=b;a.st='hide';a.tm=2+Math.random()*5;a.face=pl.x>a.x?1:-1;GAME.push(a);return a}
//@ updGame 14bw4a6
function updGame(dt){for(const q of BSH)if(q.s>0)q.s-=dt;if(curSec!==24){if(GAME.length&&!CIN.on){GAME.length=0;EVT=null}CIN.on=0;return}GNT+=dt;
const near=!pl.plane&&!(pl.dying>0),now=wildNoise();WL.n=Math.max(now,WL.n-dt*.4);if(WL.n<.16)WL.q+=dt;else if(WL.n>.5)WL.q=0;else WL.q=Math.max(0,WL.q-dt*.5);
if(near&&Math.abs(pl.vx)>10)for(const q of BSH)if(Math.abs(q.x-pl.x)<20&&Math.abs(q.dz-pl.dz)<9)q.s=.3;
const u=FU(pl.x),live=GAME.filter(a=>!a.dead&&!a.ev).length,cap=1+(u>900)+(u>1800)+(WL.q>12);
if(near&&!EVT&&u>30&&live<cap){WL.cd-=dt*(1/80+(1/15-1/80)*clamp(u/2200,0,1))*(WL.q>18?2.7:WL.q>6?1.8:WL.n>.5?.2:WL.n>.16?.5:1)*(GNT<25?.06:1);if(WL.cd<=0){WL.cd=.6+Math.random()*.8;spawnGame()}}
evTick(dt,u,near);const hear=hearR();
for(let i=GAME.length-1;i>=0;i--){const a=GAME[i],Q=GMK[a.k];a.hurt=Math.max(0,a.hurt-dt);if(a.dead){a.dt+=dt;if(Math.abs(a.vx)>2){a.x+=a.vx*dt;a.vx*=Math.exp(-3.2*dt);a.y=GY*T-GH(a.x);if(Math.random()<dt*50)P.push({x:a.x+(Math.random()-.5)*16,y:a.y+a.dz-1,vx:a.vx*.3,vy:-20-Math.random()*30,g:160,l:.5,m:.5,s0:2,s1:3,c:Math.random()<.5?'#5a3a30':'#4d6a40',a:.9})}if(a.dt>150||a.gone)GAME.splice(i,1);continue}
const dx=pl.x-a.x,ad=Math.abs(dx);a.tm-=dt;if(a.ev){evStep(a,Q,dt,dx,ad,near);continue}
if(a.gone||ad>2400||a.st==='run'&&ad>560&&offView(a.x)){GAME.splice(i,1);continue}
if(GNT<.05&&Math.abs(a.x-GNX)<1700)gameFlee(a,GNX);let v=0;
if(a.st==='hide'){if(a.bush&&Math.random()<dt*.22)a.bush.s=.35;if(near&&ad<hear*.42)gameFlee(a,pl.x);else if(WL.n>.3)a.tm=Math.max(a.tm,2);else if(a.tm<=0){a.st='come';a.bush&&(a.bush.s=.5);const s=dx>0?1:-1,w=Math.max(30,ad-95-Math.random()*95);a.gx=a.x+s*w;if(!dryX(a.gx))a.gx=a.x+s*30;a.face=s;a.gz=u<790?14+Math.random()*20:4+Math.random()*34}}
else if(a.st==='run')v=a.face*Q.run;
else{// out in the open: it listens first, then it is gone
if(near&&ad<hear){a.al+=dt*(1+(hear-ad)/90);if(a.st!=='look'){a.st='look';a.tm=2;a.face=dx>0?1:-1}if(a.al>.8)gameFlee(a,pl.x)}else a.al=Math.max(0,a.al-dt*.4);
if(a.st==='come'){v=a.face*(a.k==='hare'?56:ad>240?46:24);if(a.gz!=null)a.dz+=clamp(a.gz-a.dz,-9*dt,9*dt);if((a.x-a.gx)*a.face>=0){a.st='eat';a.tm=3+Math.random()*4;a.ox=a.x}}
else if(a.tm<=0&&a.st!=='run'){a.n++;const r=Math.random();if(a.n>5){a.st='walk';a.face=dx>0?-1:1;a.tm=30}else{a.st=r<.5?'eat':r<.75?'look':'walk';a.tm=2+Math.random()*4;if(a.st==='walk')a.face=Math.abs(a.x-a.ox)>110?Math.sign(a.ox-a.x):Math.random()<.5?1:-1}}if(a.st==='walk')v=a.face*22}
moveGame(a,v,dt,a.st==='run')}}
//@ evKind 8f5w9c
function evKind(u){const r=Math.random();return u<700?'boar':u<1300?(r<.5?'boar':'wolf'):u<2100?(r<.2?'boar':r<.55?'wolf':'bear'):r<.25?'wolf':r<.58?'bear':'hollow'}
//@ evEnd o6ptxf
function evEnd(t0=80){EVT=null;CIN.on=0;WL.evT=t0+Math.random()*70}
//@ evTick 2gtgrv
function evTick(dt,u,near){WL.hush=clamp(WL.hush+(EVT&&!EVT.dead?dt*.5:-dt*.4),0,1);if(WL.hush>.4&&Math.random()<dt*5)P.push({x:camX+Math.random()*VWz,y:camY-4,vx:-6-Math.random()*10,vy:16+Math.random()*14,g:0,l:7,m:7,s0:2,s1:2,c:Math.random()<.5?'#a8783a':'#6a7a3a',a:.8});
if(!EVT&&near&&u>110&&pl.ground){WL.evT-=dt*(.6+u/1300);if(WL.evT<=0)evStart(evKind(u))}if(EVT&&(!near||Math.abs(EVT.x-pl.x)>1400)){const a=EVT;evEnd(50);a.ev=0;a.st='run';a.face=a.x>pl.x?1:-1}}
//@ sendWave 15miv3b
function sendWave(){const l=heatLv(),alive=COPS.filter(c=>c.rf&&!c.dead&&!c.back).length+polCars().reduce((a,c)=>a+(c.m==='resp'||c.m==='chase'?c.crew:0),0),need=Math.min(11,NEED[l]+HREP),miss=need-alive;if(miss<=0||inPal)return false;const X=HZ.s===curSec?HZ.x:pl.x;
if(curSec===0){const n=Math.min(Math.ceil(miss/2),1+(l>4),CARMAX[l]+(HREP>1)-polCars().filter(c=>!c.dead&&c.m!=='leave'&&c.m!=='patrol').length);let ok=0;for(let i=0;i<n;i++){const s=(i+(X<pl.x?0:1))%2?1:-1,e=polEdge(s,230)??polEdge(-s,230)??polEdge(s)??polEdge(-s);if(e===null)continue;const sd=e<camX+VWz/2?-1:1,off=(i>>1)*-150*-sd,x=clamp(e+off,14*T,404*T);const c=newPol(x,-sd,'resp',{tx:parkX(X,sd),side:l>2&&!i&&!TRAF.some(q=>q.perp>0)?1:0});if(c)ok++}if(ok){msg=ok>1?ok+' police cars pulling up':'A police car is pulling up';msgT=2}return ok>0}
const S=SEC[curSec],lo=(S.x0+3)*T,hi=(S.x1-(curSec===7?20:3))*T,n=Math.min(miss,2+(l>3));let sd=Math.random()<.5?-1:1,x=pl.x+sd*(VWz/2+40);if(x<lo||x>hi){sd=-sd;x=pl.x+sd*(VWz/2+40)}for(let i=0;i<n;i++)footCop(clamp(x+sd*i*16,lo,hi),-sd);msg='Police on foot are closing in';msgT=2;return true}
//@ polTick 16ttaz4
function polTick(dt){
// leaving through an alley with them right behind you: some follow
if(LSEC!==curSec){const hot=PH>=20&&unseen<3.5;LSEC=curSec;FOL=hot&&!noCops(curSec)&&ALE.some(e=>e.s===curSec&&Math.abs(e.x-pl.x)<30)?{t:4.5,x:pl.x,n:Math.min(3,heatLv())}:null}
if(FOL&&(FOL.t-=dt)<=0){if(PH>0){for(let i=0;i<FOL.n;i++)footCop(FOL.x+(i-1)*9,pl.x>=FOL.x?1:-1);msg='They followed you through the alley';msgT=1.8}FOL=null}
bodyTick(dt);if(PH>0&&!noCops(curSec)&&!pl.plane){DSP-=dt;if(DSP<=0){if(sendWave())WAVES++;DSP=40+Math.random()*12-heatLv()*2}}
// tidy up officers who are done
for(let i=COPS.length-1;i>=0;i--){const c=COPS[i];if(!c.rf)continue;const far=Math.abs(c.x-pl.x)>VWz/2+70||inside,other=secOf(c.x)!==curSec;if(other){c.aw=(c.aw||0)+dt}else c.aw=0;if(c.gone||c.dead&&c.dt>28||c.dead&&far&&c.dt>(c.mur&&!c.found?20:8)||c.aw>15||PH<=0&&far&&!c.tk&&!c.wk&&!(c.back&&Math.abs(c.x-c.back.x)<500))COPS.splice(i,1)}
if(curSec!==0)return;blockTick(dt);
for(let i=TRAF.length-1;i>=0;i--){const c=TRAF[i];if(!c.pol)continue;const far=c.x<camX-150||c.x>camX+VWz+150,q=rdOf(c);if(c.dead){if(c.dead<=.05&&far)TRAF.splice(i,1)}else if((c.m==='patrol'||c.m==='leave')&&(c.x<q.x0*T+24||c.x>(q.x1-9)*T||far&&(c.x-pl.x)*c.dir>750||far&&c.mt>70))TRAF.splice(i,1)}
if(PREQ){PREQ.t-=dt;if(!pl.car)PREQ=null;else if(PREQ.t<=0){const e=polEdge(-CAR.dir)??polEdge(CAR.dir);if(e!==null&&PH<=0&&!polCars().length){const c=newPol(e,e<CAR.x?1:-1,'patrol');if(c)startPull(c,PREQ.why,PREQ.fine)}PREQ=null}}
// one drives past every now and then
if(PH<=0&&!inside&&!inPal){PTR-=dt;if(PTR<=0){PTR=35+Math.random()*30;if(!polCars().length){const s=Math.random()<.5?-1:1,e=polEdge(s)??polEdge(-s);if(e!==null)newPol(e,e<camX+VWz/2?1:-1,'patrol')}}}}
