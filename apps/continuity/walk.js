// Going through on foot: doors, alleys, walking off the end of a street. Keep the "//@" lines as they are.
//@ useDoor 1w82e56
function useDoor(){if(inside===HOSPB&&pl.bill>0){openGP('hosp');shopOpen.say='Please settle your bill before you leave.';return true}{const d=palDoor();if(d!==null)return startDoor({x1:d*T+8,s1:PDS,s2:PDS,go:()=>palGo(d)})}const cand=inside?[inside]:B;for(const b of cand)for(const d of b.doors){const dx=(b.x+d.lx)*T+8;if(Math.abs(pl.x-dx)<9&&Math.abs(pl.y-d.row*T)<3){const o=d.cel?[12,27]:[14,29],n=d.cel?[14,27]:[14,30];return startDoor({x1:dx,s1:inside?n:o,s2:inside?o:n,go:()=>doorGo(b,dx)})}}return false}
//@ palGo 5yvy50
function palGo(d){{{inPal=!inPal;SHL.length=0;DEB.length=0;pl.x=d*T+8;pl.vx=0;pl.climb=false;fade=.6;puff(pl.x,pl.y-12,6,'#e8e0d0',40);return true}}}
//@ doorGo pa8lo9
function doorGo(b,dx){inside=inside?null:b;pl.dz=0;SHL.length=0;DEB.length=0;pl.x=dx;pl.vx=0;pl.climb=false}
//@ alSwitch sajwub
function alSwitch(to,walk){curSec=to.s;pl.x=to.x;pl.y=to.s>22?gAt(to.x):GY*T;pl.vx=0;pl.fallY=null;pl.u=0;pl.aw=0;pl.ga=null;fade=1;for(const a of [BUL,EB,SHL,DEB,FL,LGT,P,RIB])a.length=0;if(to.d==='up'){pl.u=ALEN-8;pl.dz=0;pl.aw=walk?1:0}else if(to.d==='dn')pl.dz=nearEdge(to.s)+38;else pl.dz=9;const S=SEC[curSec];camX=Math.round(clamp(pl.x-VWz/2+(pl.cox||0)*zoom,S.x0*T,S.x1*T-VWz));msg=S.n;msgT=1.8}
//@ goAlley f73oyr
function goAlley(e){alSwitch(e.to,1)}
//@ alleyFirst 1ijdihh
const alleyFirst=()=>{const b=nearAlley('dn');return !!b&&pl.dz>12&&!pl.u};
//@ alleyUse 1xtp27n
function alleyUse(){if(pl.u>0||pl.dz>DZM&&!(onRoad()&&nearAlley('dn'))||pl.ga)return false;const a=nearAlley('up'),b=nearAlley('dn'),e=b&&(!a||pl.dz>12)?b:a;if(!e)return false;if(e.closed){msg='Fenced off. No way through yet';msgT=1.6;return true}pl.ga=e;pl.gw=1;return true}
//@ AT 1hhie7k
let AT=null;
//@ nearAlley vhcgf
function nearAlley(d){if(inside||inPal||pl.plane||pl.car||pl.climb||pl.swim||!pl.ground||Math.abs(pl.y-GY*T)>3||pl.detained||pl.ko>0||pl.dying>0||LOAD||AT)return null;return ALE.find(e=>e.s===curSec&&e.d===d&&Math.abs(pl.x-e.x)<(e.xc||e.x===AEP?34:20))||null}
//@ atTick r0r05j
function atTick(dt){const e=AT.e;AT.t+=dt;t+=dt;pl.walk+=dt*10;pl.moving=true;pl.fallY=pl.y;pl.x+=((AT.sw?e.to.x:e.x)-pl.x)*Math.min(1,dt*10);carsTick(dt);updCiv(dt);
fade=AT.t<.5?clamp((AT.t-.26)/.22,0,1):clamp(1-(AT.t-.5)/.3,0,1);
if(!AT.sw&&AT.t>=.5){AT.sw=1;curSec=e.to.s;pl.x=e.to.x;pl.y=GY*T;for(const a of [BUL,EB,SHL,DEB,FL,LGT,P,RIB])a.length=0;const S=SEC[curSec];camX=Math.round(clamp(pl.x-VWz/2+(pl.cox||0)*zoom,S.x0*T,S.x1*T-VWz));msg=S.n;msgT=1.8}
if(AT.t>=1)AT=null;prevUse=true;prevJump=true;prevDn=true}
//@ linkTick 1heybqe
function linkTick(){if(inside||inPal||pl.plane||LOAD||AT||pl.dying>0||!pl.car&&pl.y>GY*T+6)return;if(pl.trn||pl.ej||pl.wk)return;const c=pl.car,x=c?CAR.x:pl.x,v=c?CAR.vx:pl.vx,E=SEC[3].x1*T;if(curSec>9){sideLink(c,x,v);return}
if(curSec===0&&v<0&&x<(c?18:10))LOAD={t:0,to:3,from:0,px:E-(c?46:22),hd:'over the bridge, heading west'};else if(curSec===3&&v<0&&x<SEC[3].x0*T+(c?20:-9)&&c)LOAD={t:0,to:HWS2,from:3,px:HX1-70,hd:'onto the highway',fn(){carOn(-1,laneY(0),Math.max(150,Math.abs(CAR.vx)));hwOn();msg='Highway 101. Limit 120';msgT=2.6}};else if(curSec===3&&v>0&&x>E-(c?18:10))LOAD={t:0,to:0,from:3,px:c?46:22,hd:'over the bridge, heading east'}}
//@ endGo awfbwr
function endGo(c,x,d){const e=ENDS[curSec+(d>0?'+':'-')];if(!e)return;
if(e.hw!==undefined){if(!c){if(msgT<=0){msg='The highway is for cars only';msgT=1.8}return}if(e.hw>=0)hwEnter(HEX[e.hw],e.d);else LOAD={t:0,to:HWS2,from:20,px:HX0+70,hd:'onto the highway, heading for Seattle',fn(){carOn(1,laneY(3),Math.max(150,Math.abs(CAR.vx)));hwOn();msg='Highway 101. Limit 120';msgT=2.6}};return}
if(e.xc!==undefined){const q=XC[e.xc];if(!c){goAlley({s:curSec,x:pl.x,d:'lr',to:{s:q.s,x:q.cx,d:'dn'}});return}
LOAD={t:0,to:q.s,from:curSec,px:q.cx,hd:'back up to the main road',fn(){q.p=XT[2]+.4;for(let i=q.cars.length-1;i>=0;i--)if(q.cars[i].dir<0||q.cars[i].s>-200)q.cars.splice(i,1);q.next=[2,6];pl.trn={q,dn:-1,s:400,u:0,v:120,w:0,yaw:90,k:1,d:1};CAR.w=null;CAR.vx=0;const p=xPos(q,18,400);CAR.x=p.x;CAR.ly=p.y-RT0}};return}
const [o,sd,hd]=e,S=SEC[o];if(c&&o>23)return;if(!c){goAlley({s:curSec,x:pl.x,d:'lr',to:{s:o,x:sd>0?S.x1*T-40:S.x0*T+40,d:'lr'}});return}
LOAD={t:0,to:o,from:curSec,px:sd>0?S.x1*T-46:S.x0*T+46,hd:hd||'round the corner into '+S.n,fn(){Object.assign(CAR,{dir:-sd,turn:-sd,ly:laneY(sd>0?1:2),vx:-sd*Math.max(70,Math.abs(CAR.vx)*.6),vl:0,w:null})}}}
//@ sideLink 19btdqu
function sideLink(c,x,v){if(curSec===HWS2){hwLink(c,x,v);return}if(curSec===13){if(!c&&v<0&&x<AE0*T+18&&pl.y>AEC)goAlley({s:13,x:pl.x,d:'lr',to:{s:12,x:AEP,d:'up'}});return}if(curSec===12){if(v<0&&x<SEC[12].x0*T+18){if(!c){goAlley({s:12,x:pl.x,d:'lr',to:{s:0,x:CDS.cx,d:'dn'}});return}LOAD={t:0,to:0,from:12,px:CDS.cx,hd:'back up to the waterfront',fn(){pl.trn={lp:1,c:60,v:80,out:1,q:{},yaw:90,k:1};Object.assign(CAR,{x:CDS.cx+18,ly:104,w:null,vx:0,perp:1})}}}return}const S=SEC[curSec],q=XC.find(o=>o.to===curSec),L=S.x0*T,E=S.x1*T;
if(v<0&&x<L+18){if(!q){endGo(c,x,-1);return}if(!c){goAlley({s:curSec,x:pl.x,d:'lr',to:{s:q.s,x:q.cx,d:'up'}});return}LOAD={t:0,to:q.s,from:curSec,px:q.cx,hd:'back down to the main road',fn(){q.p=XT[2]+.4;for(let i=q.cars.length-1;i>=0;i--)if(q.cars[i].dir>0||q.cars[i].s<200)q.cars.splice(i,1);q.next=[6,2];pl.trn={q,up:0,s:-320,u:0,v:120,w:0,yaw:270,k:.35,d:1};CAR.w=null;CAR.vx=0;const p=xPos(q,-18,-320);CAR.x=p.x;CAR.ly=p.y-RT0}}}
else if(v>0&&x>E-18)endGo(c,x,1)}
