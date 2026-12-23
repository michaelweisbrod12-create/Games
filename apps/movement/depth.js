// Stepping towards the wall or the road (W and S), boxes in the way, the kerb. Keep the "//@" lines as they are.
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
