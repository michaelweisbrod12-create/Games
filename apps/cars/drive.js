// The player at the wheel: getting in and out, gas, brake, reverse, handbrake, lanes, speed limiter. Keep the "//@" lines as they are.
//@ nearCar 1lb7mip
const nearCar=()=>!CAR.gar&&(!CAR.twd||TRK&&TRK.ph==='hook')&&!pl.wk&&!pl.ej&&!inside&&!inPal&&!pl.car&&!pl.plane&&!CAR.dead&&Math.abs(pl.x-CAR.x)<26&&Math.abs(pl.y-(GY-roadLv(CAR.x))*T)<20&&pl.ground;
//@ enterCar 4lc78f
function enterCar(){pl.car=true;CAR.exq=0;pl.duck=false;pl.cover=null;pl.vx=0;pl.x=CAR.x;msg='A D drive · Shift + back reverses · W S lanes · Space handbrake · E out';msgT=4}
//@ carSide wahacs
function carSide(c){const p=c.perp||0;if(p>.5)return{x:c.x,ly:clamp(c.ly+(c.ly>30?-1:1)*(carHW(c)+5),2.5,RDM-DZM)};return{x:c.x-c.turn*8,ly:clamp(c.ly-8.6,2.5,RDM-DZM)}}
//@ standOn 1bq9d5p
function standOn(x,ly){pl.x=x;pl.dz=DZM+ly;pl.u=0;pl.y=hillX(x)&&ly>0?hrGnd(x):gAt(x);pl.vx=pl.vy=0;pl.ground=true;pl.fallY=null;pl.climb=false;pl.px0=x;pl.pd0=pl.dz;pl.kf=1;pl.hop=null;pl.ga=null;pl.dzA=null;pl.aw=0;pl.lnK=ly>1?laneOf(ly):-1;pl.lnT=t-3;pl.hitT=t+1.2;for(const c of allCars())c.rdl=.2}
//@ exitCar 1nou44m
function exitCar(){pl.car=false;if(hasRoad(curSec)&&!inside){const q=carSide(CAR);standOn(q.x,q.ly)}else{pl.x=CAR.x-CAR.dir*6;pl.y=gAt(pl.x)}pl.vx=0;pl.vy=0;pl.ground=true;pl.fallY=null;CAR.vx=0;CAR.slow=0;CAR.turn=CAR.dir}
//@ carSelTick juwtyg
function carSelTick(){const k=HUDC.width/384,x=mx*k,y=my*k;const dx=x-(HUDC.width-35*DIK),dy=y-(HUDC.height-35*DIK),ds=Math.hypot(dx,dy);if(mdown&&!CAR.mp)CAR.drag=ds>12&&ds<50;if(!mdown)CAR.drag=false;CAR.mp=mdown;if(CAR.drag){let u=(((Math.atan2(dy,dx)/Math.PI-.78)%2)+2)%2/1.44;if(u>1.19)u=0;setCarSpeed(Math.min(1,u)*(Math.ceil(CSP.top/20)*20+20))}}
//@ driveCar 1i3ce2j
function driveCar(dt,ix,out,up,down,hb){const rv0=CAR.rv;CAR.rv=0;carSelTick();carFuel(dt,ix*CAR.dir>0||!!rv0);if(carDry()){ENG.r=Math.max(0,ENG.r-dt*2);if(ix*CAR.dir>0||Math.abs(CAR.vx)<=HBV&&!CAR.ut&&!pl.trn)ix=0}CAR.lk=0;ENG.lk=0;engFx(dt);if(CAR.ut||pl.trn||CAR.bay)engFollow(dt,carV(),!!CAR.brn||!!(pl.trn&&pl.trn.v>30&&!pl.trn.gar));if(CAR.ut&&!(pl.dying>0||inside)){if(out)CAR.exq=1;CAR.ut.gas=ix*CAR.dir>0;if(!CAR.ut.gas)CAR.brn=0;utTick(CAR,dt);if(pl.car)seatDriver();return}if(pl.trn||ix*CAR.dir<=0)CAR.brn=0;if(pl.trn){if(pl.dying>0){pl.trn=null}else{if(pl.trn.lp){lpDrive(dt,ix,out,up,down);return}if(pl.trn.bay){bayMove(dt);return}if(ix)pl.trn.ix=ix;trnTick(dt);return}}if(!(pl.dying>0||inside)&&(bayTick(dt,ix,out,up,down)||lpEnter()))return;if(!(CAR.vx*CAR.dir<-4)&&(xTurn(dt,ix,up,down)||garIn(dt,ix,up)))return;if(pl.dying>0||inside){exitCar();return}if(out)CAR.exq=1;if(CAR.exq){ix=0;up=down=false;if(Math.abs(CAR.vx)<10&&CAR.turn===CAR.dir){startExit();return}CAR.vx-=Math.sign(CAR.vx)*Math.min(Math.abs(CAR.vx),380*dt)}const sl=(roadTop(CAR.x+6)-roadTop(CAR.x-6))/12;
const v0=Math.abs(CAR.vx),want=ix>0?1:ix<0?-1:0,flip=CAR.turn!==CAR.dir;let brake=false;
if(flip)CAR.turn=CAR.dir;
else if(want===-CAR.dir&&!hb&&!CAR.dead&&(rv0||K.ShiftLeft||K.ShiftRight)){// Shift + the other way: stop first, then back up; it stays in reverse until the key is let go
const f=CAR.vx*CAR.dir;if(f>3){brake=true;engTick(dt,v0,0,1);brakeBy(dt,0)}else{CAR.rv=1;engFollow(dt,v0,1);const to=-Math.min(RVT,CSET/KPH);CAR.vx=CAR.dir*(f>to?Math.max(to,f-62*dt):Math.min(to,f+300*dt))}}
else if(want===CAR.dir&&CAR.vx*CAR.dir<-3){brake=true;engTick(dt,v0,0,1);brakeBy(dt,0)}// rolling backwards with the gas on: catch it first
else if(want&&want!==CAR.dir){// the other key brakes and turns round once it has all but stopped; with the handbrake it is thrown round at up to 50 km/h, W or S picks the side
if(v0>(hb?HBV:22)||CAR.dead){brake=true;engTick(dt,v0,0,1);brakeBy(dt,hb&&!CAR.dead?Math.min(300,CSP.gb*.95):0);if(hb){CAR.lk=1;tyreSmoke(CAR,dt,46)}}else{CAR.dir=want;const lo=laneY(0)-1,hi=laneY(3)+1;utStart(CAR,up&&!down&&CAR.ly-lo>=14?Math.max(lo,CAR.ly-20):down&&!up&&hi-CAR.ly>=14?Math.min(hi,CAR.ly+20):undefined,hb);return}}
else if(hb){// handbrake alone: the back wheels lock and smoke; standing still with the gas on they spin on the spot
brake=true;if(v0>6||!want)engTick(dt,v0,0,1);else engFollow(dt,60,1);CAR.vx-=Math.sign(CAR.vx)*Math.min(v0,Math.min(300,CSP.gb*.95)*dt);if(v0>6){CAR.lk=1;tyreSmoke(CAR,dt,14+v0*.2)}else if(want){CAR.vx=0;CAR.brn=1;tyreSmoke(CAR,dt,40)}}
else{const top=Math.min(CSET/KPH,CSP.vt),cr=v0>=top-2&&CSET<CSP.top-1;if(want&&v0<=top+.5){const F=engTick(dt,v0,1,0,cr);CAR.vx+=want*Math.min((F-airDrag(v0)-(ENG.s>0?7:3))*dt,top-v0);if(ENG.lim&&!CAR.brn){tyreSmoke(CAR,dt,26+ENG.sl*60);CAR.sp2=(CAR.sp2||0)+CAR.dir*22*dt*(1+ENG.sl)}}else if(want){engTick(dt,v0,0);CAR.vx-=Math.sign(CAR.vx)*Math.min(v0-top,170*dt);brake=v0-top>4}else{engTick(dt,v0,0);CAR.vx-=Math.sign(CAR.vx)*Math.min(v0,(7+.1*v0)*dt)}CAR.vx+=sl*(want?80:110)*dt;if(Math.abs(CAR.vx)<2&&!want)CAR.vx=0;
if(CAR.brn){if(v0>=Math.min(HBV,top-2))CAR.brn=0;else tyreSmoke(CAR,dt,44)}}
if(CAR.lk)CAR.sp2=(CAR.sp2||0)-CAR.vx*dt/6;else if(CAR.brn)CAR.sp2=(CAR.sp2||0)+CAR.dir*30*dt;
CAR.slow=brake||flip?.12:Math.max(0,CAR.slow-dt);const mx2=CSP.vt*(sl*CAR.dir>.02?1.06:1);CAR.vx=clamp(CAR.vx,-mx2,mx2);
// W and S slide it across the road, quicker when it is rolling
{const w=((down?1:0)-(up?1:0))*(22+34*clamp(Math.abs(CAR.vx)/110,0,1));CAR.vl+=(w-CAR.vl)*Math.min(1,dt*9);{const lo=carLo(CAR.x);CAR.ly=clamp(CAR.ly+CAR.vl*dt,CAR.ly<lo?Math.min(lo,CAR.ly+(curSec===HWS2?16:20+Math.abs(CAR.vx)*.7)*dt):lo,curSec===HWS2?(h=>CAR.ly>h?Math.max(h,CAR.ly-16*dt):h)(hwHi(CAR.x,CAR.dir)):laneY(3)+1)}}
moveCar(CAR,dt);
CAR.puff-=dt*(1+Math.abs(CAR.vx)/60);if(CAR.puff<=0){CAR.puff=.18;P.push({x:CAR.x-CAR.dir*24,y:roadTop(CAR.x)+CAR.ly-5,vx:-CAR.dir*20+(Math.random()-.5)*10,vy:-6-Math.random()*6,g:0,l:.45,m:.6,s0:1,s1:3,c:'#6a5cc0',a:.4})}}
//@ seatDriver 13yihuw
function seatDriver(){pl.x=CAR.x;pl.y=roadTop(CAR.x)-DZM-4;pl.mzp=null;pl.vx=CAR.vx;pl.vy=0;pl.ground=true;pl.face=CAR.dir}
//@ moveCar 1vb8sqg
function moveCar(c,dt){const x0=c.x;c.x+=c.vx*dt;const cw=c.me&&c.x<OW*T&&cdsWall(c,x0);const q=rdOf(c),lo=q.x0*T+(q.lw?c.me?12:-48:32),hi=q.x1*T-(q.le?c.me?12:-48:48);if(cw||c.x<lo||c.x>hi){const v=c.vx;c.x=clamp(c.x,lo,hi);c.vx=0;if(c.me&&pl.car&&Math.abs(v)>=ejV()&&!(v<0&&q.lw||v>0&&q.le)){sparks(c.x+c.dir*26,roadTop(c.x)+c.ly-8);ejectPl(v,Math.abs(v))}}c.spin+=c.vx*dt/6}
//@ carLo f5l9qa
function carLo(x){if(curSec===HWS2)return hwLo(x,CAR.dir);const q=stAt(x);return q?9-19*clamp(Math.min(x-q.x0+16,q.x1+16-x)/44,0,1):9}
