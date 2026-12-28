// Driving through: crossings, ramps, the parking lot, the highway. Keep the "//@" lines as they are.
//@ lpEnter 1t0gs1d
function lpEnter(){if(curSec!==0||CAR.dir<0||CAR.turn!==1||CAR.dead||CAR.exq||CAR.x<CDS.xs-4||CAR.x>CDS.cx-72||CAR.vx<8||CAR.vx>190)return false;const d=CAR.x-CDS.xs;pl.trn={lp:1,d,d0:Math.min(40,Math.max(0,d)),v:CAR.vx,yin:CAR.ly,out:1,q:{},yaw:0,k:1};CAR.vx=0;return true}
//@ hwEnter 1ize9zg
function hwEnter(e,d){const p=rampPos(e,d,'m',0);LOAD={t:0,to:HWS2,from:curSec,px:p.x,hd:'up the ramp, heading for '+(d<0?'Port Angeles':'Seattle'),fn(){carOn(d,p.ly,0);pl.trn={rp:{e,dir:d,k:'m'},u:0,v:150,q:{},yaw:p.yaw,k:p.k,ly0:0};hwOn();msg='Speed up and merge into the traffic';msgT=3}}}
//@ hwLink 18ilccz
function hwLink(c,x,v){const E=SEC[HWS2];
if(!c){if(v>0&&x>HX1-20)goAlley({s:HWS2,x:pl.x,d:'lr',to:{s:3,x:(SEC[3].x0+8)*T,d:'lr'}});else if(v<0&&x<HX0+20)goAlley({s:HWS2,x:pl.x,d:'lr',to:{s:20,x:SEC[20].x1*T-40,d:'lr'}});return}
if(v>0&&x>HX1-24){LOAD={t:0,to:3,from:HWS2,px:SEC[3].x0*T+46,hd:'end of the highway, into the city',fn(){hwOff();carOn(1,laneY(2),120)}};return}
if(v<0&&x<HX0+24){const S=SEC[20];LOAD={t:0,to:20,from:HWS2,px:S.x1*T-46,hd:'end of the highway, into '+S.n,fn(){hwOff();carOn(-1,laneY(1),120)}};return}
const d=CAR.dir;for(const e of HEX){const a=(x-goreX(e,d))*d;if(a>=0&&a<60&&(d<0?CAR.ly<4:CAR.ly>46)&&!CAR.exq){pl.trn={rp:{e,dir:d,k:'x'},u:0,v:Math.max(60,Math.abs(CAR.vx)),q:{},yaw:d>0?0:180,k:1,ly0:CAR.ly-rampBase(d)};CAR.vx=0;msg=SEC[e.s].n;msgT=2;return}}}
//@ hwRampMe 162kfja
function hwRampMe(dt){const r=pl.trn,q=r.rp,d=q.dir;CAR.slow=Math.max(0,CAR.slow-dt);
const want=q.k==='x'?150:Math.min(230,CSP.vt);if(r.v>want){r.v=Math.max(want,r.v-190*dt);CAR.slow=.12}else r.v=Math.min(want,r.v+70*dt);
const A=roadAhead(CAR,CAR.ly,d);if(A.gap<8&&A.v<r.v){r.bl=(r.bl||0)+dt;if(r.bl<1.2)r.v=Math.max(A.v,0)}
r.u=Math.min(1,r.u+r.v*dt/RPA);const p=rampPos(q.e,d,q.k,r.u);CAR.x=p.x;CAR.ly=p.ly+(r.ly0||0)*(1-r.u);r.yaw=p.yaw;r.k=p.k;CAR.spin+=r.v*dt/6;CAR.b=RT0+CAR.ly;CAR.brk+=((CAR.slow>0?1:0)-CAR.brk)*Math.min(1,dt*14);seatDriver();
if(q.k==='x'){if(r.u>.7&&!LOAD){const S=SEC[q.e.s];LOAD={t:0,to:q.e.s,from:HWS2,px:d<0?S.x1*T-46:S.x0*T+46,hd:'off the highway, into '+S.n,fn(){hwOff();carOn(d,laneY(d<0?1:2),100)}}}}
else if(r.u>=1)carOn(d,rampBase(d),r.v)}
//@ dnStart y7s260
function dnStart(q){const d=CAR.dir;pl.trn={q,dn:1,u:0,x0:CAR.x,s0:CAR.ly/XIN,d,v:clamp(Math.abs(CAR.vx),85,165),yaw:d>0?0:180,k:1};CAR.vx=0;msg=SEC[16].n;msgT=2}
//@ dnTick 10osmt7
function dnTick(r,q,dt){const E=v=>v*Math.PI/2;
if(r.dn>0){if(r.u<1){r.u=Math.min(1,r.u+dt*r.v/(70+Math.abs(q.cx-18-r.x0)*.6));const a=E(r.u);r.yaw=r.d>0?(360-90*r.u)%360:180+90*r.u;r.s=r.s0+80*(1-Math.cos(a));CAR.x=r.x0+(q.cx-18-r.x0)*Math.sin(a);CAR.ly=r.s*XIN;r.k=1}
else{r.v=Math.min(190,r.v+90*dt);r.s+=r.v*dt;r.yaw=270;const p=xPos(q,-18,r.s);CAR.x=p.x;CAR.ly=p.y-RT0;r.k=p.k;if(r.s>430&&!LOAD){const W=q.s===3,S=SEC[16];LOAD={t:0,to:16,from:q.s,px:W?S.x0*T+48:S.x1*T-48,hd:'turning down to '+S.n,fn(){pl.trn=null;const d=W?1:-1;Object.assign(CAR,{ly:laneY(W?2:1),dir:d,turn:d,vx:d*90,vl:0,w:null,perp:0})}}}}}
else{const s1=196;if(r.s>s1){const line=r.s-244,wait=line>-3&&r.w<5&&(xBusy(q,64)||allCars().some(o=>!o.me&&!o.xq&&(q.cx-o.x)*o.vx>0&&Math.abs(o.x-q.cx)<150&&Math.abs(o.vx)>70)),want=wait?Math.sqrt(400*Math.max(0,line)):130;if(wait&&line<14)r.w+=dt;if(r.v>want)CAR.slow=.12;r.v=r.v>want?Math.max(want,r.v-500*dt):Math.min(want,r.v+140*dt);r.s=Math.max(s1,r.s-r.v*dt);const p=xPos(q,18,r.s);CAR.x=p.x;CAR.ly=p.y-RT0;r.k=p.k;r.yaw=90}
else{if(!r.u)r.d=r.ix||1;r.u=Math.min(1,r.u+dt*1.05);const a=E(r.u),sT=laneY(r.d>0?2:1)/XIN;r.s=s1+(sT-s1)*Math.sin(a);CAR.x=q.cx+18+r.d*70*(1-Math.cos(a));CAR.ly=r.s*XIN;r.k=1;r.yaw=r.d>0?90-90*r.u:90+90*r.u;if(r.u>=1){pl.trn=null;Object.assign(CAR,{ly:laneY(r.d>0?2:1),dir:r.d,turn:r.d,vx:r.d*95,vl:0,w:null,perp:0})}}}}
//@ trnStart q6xet2
function trnStart(q){const d=CAR.dir;pl.trn={q,up:1,u:0,x0:CAR.x,s0:CAR.ly/XIN,d,v:clamp(Math.abs(CAR.vx),85,165),yaw:d>0?0:180,k:1};CAR.vx=0;msg=SEC[q.to].n;msgT=2}
//@ trnTick 1fpv9im
function trnTick(dt){if(pl.trn.rp){hwRampMe(dt);return}if(pl.trn.gar){garTick(dt);return}const r=pl.trn,q=r.q,E=v=>v*Math.PI/2;CAR.slow=Math.max(0,CAR.slow-dt);CAR.spin+=dt*20;
if(r.dn){dnTick(r,q,dt)}
else if(r.up){if(r.u<1){r.u=Math.min(1,r.u+dt*r.v/(70+Math.abs(q.cx+18-r.x0)*.6));const a=E(r.u),tx=q.cx+18;r.yaw=(r.d>0?90*r.u:180-90*r.u);r.s=r.s0+(-20-r.s0)*(1-Math.cos(a));CAR.x=r.x0+(tx-r.x0)*Math.sin(a);CAR.ly=r.s<0?DZM*r.s/62:r.s*XIN;r.k=1}
else{r.v=Math.min(190,r.v+90*dt);r.s-=r.v*dt;r.yaw=90;const p=xPos(q,18,r.s);CAR.x=p.x;CAR.ly=p.y-RT0;r.k=p.k;if(r.s<-290&&!LOAD){const S=SEC[q.to];LOAD={t:0,to:q.to,from:q.s,px:q.rt?S.x1*T-48:S.x0*T+48,hd:'turning up '+S.n,fn(){pl.trn=null;const d=q.rt?-1:1;Object.assign(CAR,{ly:laneY(q.rt?1:2),dir:d,turn:d,vx:d*90,vl:0,w:null})}}}}}
else{if(r.s<-20){const line=-109-r.s,wait=line>-3&&r.w<5&&(xBusy(q,64)||allCars().some(o=>!o.me&&!o.xq&&(q.cx-o.x)*o.vx>0&&Math.abs(o.x-q.cx)<150&&Math.abs(o.vx)>70)),want=wait?Math.sqrt(400*Math.max(0,line)):130;if(wait&&line<14)r.w+=dt;r.v=r.v>want?Math.max(want,r.v-500*dt):Math.min(want,r.v+140*dt);if(r.v<want-4||!wait);else CAR.slow=.12;r.s=Math.min(-19.9,r.s+r.v*dt);const p=xPos(q,-18,r.s);CAR.x=p.x;CAR.ly=p.y-RT0;r.k=p.k;r.yaw=270}
else{if(!r.u)r.d=r.ix||1;r.u=Math.min(1,r.u+dt*1.05);const a=E(r.u),sT=laneY(r.d>0?2:1)/XIN;r.s=-20+(sT+20)*Math.sin(a);CAR.x=q.cx-18+r.d*70*(1-Math.cos(a));CAR.ly=r.s<0?DZM*r.s/62:r.s*XIN;r.k=1;r.yaw=270+r.d*90*r.u;if(r.u>=1){pl.trn=null;Object.assign(CAR,{ly:laneY(r.d>0?2:1),dir:r.d,turn:r.d,vx:r.d*95,vl:0,w:null})}}}
CAR.b=RT0+CAR.ly;CAR.brk+=((CAR.slow>0?1:0)-CAR.brk)*Math.min(1,dt*14);seatDriver()}
//@ xTurn s1t1w5
function xTurn(dt,ix,up,down){const q=xHere();if(curSec===0&&CAR.vx>185&&CAR.x>CDS.xs-420&&msgT<=0){msg='Turning circle ahead! Brake';msgT=1.2}if(!q||CAR.dead||CAR.turn!==CAR.dir||CAR.exq)return false;const a=Math.abs(CAR.x-q.cx);if(a>46||!up&&!(down&&CAR.ly>laneY(3)-2)){CAR.xh=0;return false}
if(Math.abs(CAR.vx)>190){if(!(msgT>0&&msg==='Too fast to turn')){msg='Too fast to turn';msgT=1}return false}
if(!up){if(q.cars.some(c=>c.s>60&&c.s<270&&c.dir>0&&Math.abs(c.x-q.cx+18)<16))return false;dnStart(q);return true}if(q.cars.some(c=>c.s>-102&&c.s<200&&Math.abs(c.ly-CAR.ly)<16&&c.ly<CAR.ly&&Math.abs(c.x-q.cx-18)<16))return false;trnStart(q);return true}
