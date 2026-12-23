// The continuity code of the game, taken out of geneva/index.html by apps/sync.mjs. Edit the pieces here; keep the "//@" lines as they are.
//@ SEC 1kprtrx
const SEC=[{x0:0,x1:480,n:'Genève · La Ville'},{x0:480,x1:930,n:'Lac Léman'},{x0:930,x1:1440,n:'Rive de Chillon'},{x0:1440,x1:1700,n:'Les Pâquis'},{x0:1704,x1:1944,n:'Rue de Berne'},{x0:1948,x1:2188,n:'Ruelle du Fond'},{x0:2192,x1:2372,n:'Place du Casino'},{x0:2376,x1:2716,n:'Rue de Lausanne'},{x0:2720,x1:2904,n:'Place Cornavin'},{x0:2908,x1:3184,n:'Domaine de Cologny'},{x0:3192,x1:3342,n:'Rue du Mont-Blanc'},{x0:3346,x1:3496,n:'Rue de Monthoux'},{x0:3500,x1:3640,n:'Parking du Lac'},{x0:3648,x1:3932,n:'Genève Aéroport'},{x0:3944,x1:4094,n:'Rue du Rhône'},{x0:4098,x1:4248,n:'Rue de Carouge'},{x0:4252,x1:4402,n:'Quai des Forces'},{x0:4410,x1:4540,n:'Aigle'},{x0:4544,x1:4674,n:'Saint-Maurice'},{x0:4678,x1:4808,n:'Saillon'},{x0:4812,x1:5072,n:'Sion'},{x0:5076,x1:5206,n:'Sion · Old town'},{x0:5212,x1:8212,n:'Highway A9'},{x0:8220,x1:9640,n:'Route du Corbeau'},{x0:9644,x1:13644,n:'Redwood forest'}],secOf=x=>{const q=x/T;if(q<OW)return q<480?0:q<930?1:2;for(let i=3;i<SEC.length;i++)if(q>=SEC[i].x0&&q<SEC[i].x1)return i;return curSec},LK0=420,LK1=959;
//@ CDS v5uvlo
const CDS={cx:6600,y:28,rx:102,ry:30,ax:64,ay:18,xs:6480};
//@ XC vbcxq5
const XC=[{s:0,cx:6326,to:10,k:'town',n:'RUE DU MONT-BLANC',c:'#38e8ff',p:0,x0:386},{s:3,cx:1560*T+8,to:11,k:'slum',n:'RUE DE MONTHOUX',c:'#ff3fb4',p:11}],XHW=42;
//@ BUSX 1n08kcz
const BUSX={17:66,18:66,19:66,20:128,21:80};
//@ useDoor 1w82e56
function useDoor(){if(inside===HOSPB&&pl.bill>0){openGP('hosp');shopOpen.say='Please settle your bill before you leave.';return true}{const d=palDoor();if(d!==null)return startDoor({x1:d*T+8,s1:PDS,s2:PDS,go:()=>palGo(d)})}const cand=inside?[inside]:B;for(const b of cand)for(const d of b.doors){const dx=(b.x+d.lx)*T+8;if(Math.abs(pl.x-dx)<9&&Math.abs(pl.y-d.row*T)<3){const o=d.cel?[12,27]:[14,29],n=d.cel?[14,27]:[14,30];return startDoor({x1:dx,s1:inside?n:o,s2:inside?o:n,go:()=>doorGo(b,dx)})}}return false}
//@ palGo 5yvy50
function palGo(d){{{inPal=!inPal;SHL.length=0;DEB.length=0;pl.x=d*T+8;pl.vx=0;pl.climb=false;fade=.6;puff(pl.x,pl.y-12,6,'#e8e0d0',40);return true}}}
//@ doorGo pa8lo9
function doorGo(b,dx){inside=inside?null:b;pl.dz=0;SHL.length=0;DEB.length=0;pl.x=dx;pl.vx=0;pl.climb=false}
//@ STAIRS 1vnh3fj
const STAIRS=(()=>{const a=[],H=[[305,305,0]].concat(HILL,[[388,388,0]]);for(let i=0;i+1<H.length;i++){const h1=H[i][2],h2=H[i+1][2],bx=H[i+1][0];if(h2>h1)a.push({x0:bx*T-STW,x1:bx*T,y0:(GY-h1)*T,y1:(GY-h2)*T,up:1});else if(h2<h1)a.push({x0:bx*T,x1:bx*T+STW,y0:(GY-h1)*T,y1:(GY-h2)*T,up:0})}return a})();
//@ START 1sdfu1
const START=(()=>{const W=STW+16,H=16+STD+18,mk=()=>{const c=document.createElement('canvas');c.width=W;c.height=H;return c},cv=mk(),c=cv.getContext('2d'),B=8,n=4,top=i=>16-4*(i+1),sh=d=>Math.round(STX*d);
for(let d=0;d<STD;d++){const s=sh(d);for(let i=0;i<n;i++){const x=i*B+s,y=top(i)+d,joint=d===5||d===10;R(c,x,y,B,1,d<1?'#4c5074':d<3?'#5c6088':joint?'#5d618a':'#6a6f9a');
// worn middle, and the shade under the next step
if(d>4&&d<11&&!joint)R(c,x+3,y,3,1,'#7378a4');if(i<n-1)R(c,x+B-2,y,2,1,'#3f4262');R(c,x,y,1,1,'#9298c4');
R(c,x,y+1,1,3,'#20223a')}}
// again from the front so that nearer rows cover what lies behind them
{const s=sh(STD);for(let i=0;i<n;i++){const x=i*B+s,y=top(i)+STD,h=16+STD+2-y;R(c,x,y,B,1,'#a9b0de');R(c,x,y+1,B,h,'#343755');R(c,x,y+1,B,1,'#24263c');for(let q=y+5,r=0;q<y+h;q+=5,r++){R(c,x,q,B,1,'#262842');R(c,x+(r%2?2:6),q-4,1,4,'#262842')}R(c,x,y+1,1,h,'#1c1e32')}R(c,s-1,top(0)+STD,1,5,'#1c1e32')}
const mr=mk(),m2=mr.getContext('2d');m2.translate(W,0);m2.scale(-1,1);m2.drawImage(cv,0,0);return{W,H,up:cv,dn:mr}})();
//@ alSwitch sajwub
function alSwitch(to,walk){curSec=to.s;pl.x=to.x;pl.y=to.s>22?gAt(to.x):GY*T;pl.vx=0;pl.fallY=null;pl.u=0;pl.aw=0;pl.ga=null;fade=1;for(const a of [BUL,EB,SHL,DEB,FL,LGT,P,RIB])a.length=0;if(to.d==='up'){pl.u=ALEN-8;pl.dz=0;pl.aw=walk?1:0}else if(to.d==='dn')pl.dz=nearEdge(to.s)+38;else pl.dz=9;const S=SEC[curSec];camX=Math.round(clamp(pl.x-VWz/2+(pl.cox||0)*zoom,S.x0*T,S.x1*T-VWz));msg=S.n;msgT=1.8}
//@ goAlley f73oyr
function goAlley(e){alSwitch(e.to,1)}
//@ alleyFirst 1ijdihh
const alleyFirst=()=>{const b=nearAlley('dn');return !!b&&pl.dz>12&&!pl.u};
//@ alleyUse 1xtp27n
function alleyUse(){if(pl.u>0||pl.dz>DZM&&!(onRoad()&&nearAlley('dn'))||pl.ga)return false;const a=nearAlley('up'),b=nearAlley('dn'),e=b&&(!a||pl.dz>12)?b:a;if(!e)return false;if(e.closed){msg='Fenced off. No way through yet';msgT=1.6;return true}pl.ga=e;pl.gw=1;return true}
//@ ALE 1o6ntt4
const ALE=[];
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
if(curSec===0&&v<0&&x<(c?18:10))LOAD={t:0,to:3,from:0,px:E-(c?46:22),hd:'over the bridge, heading west'};else if(curSec===3&&v<0&&x<SEC[3].x0*T+(c?20:-9)&&c)LOAD={t:0,to:HWS2,from:3,px:HX1-70,hd:'onto the highway',fn(){carOn(-1,laneY(0),Math.max(150,Math.abs(CAR.vx)));hwOn();msg='Highway A9. Limit 120';msgT=2.6}};else if(curSec===3&&v>0&&x>E-(c?18:10))LOAD={t:0,to:0,from:3,px:c?46:22,hd:'over the bridge, heading east'}}
//@ lpEnter 1t0gs1d
function lpEnter(){if(curSec!==0||CAR.dir<0||CAR.turn!==1||CAR.dead||CAR.exq||CAR.x<CDS.xs-4||CAR.x>CDS.cx-72||CAR.vx<8||CAR.vx>190)return false;const d=CAR.x-CDS.xs;pl.trn={lp:1,d,d0:Math.min(40,Math.max(0,d)),v:CAR.vx,yin:CAR.ly,out:1,q:{},yaw:0,k:1};CAR.vx=0;return true}
//@ HEX 1os5bt6
const HEX=[{s:17,d:10500},{s:18,d:21000},{s:19,d:33400}].map((e,i)=>({...e,i,cx:HX1-e.d})),RPL=400,RPH=[46,74],EXL=1900,MGL=1500;
//@ hwEnter zdwvkg
function hwEnter(e,d){const p=rampPos(e,d,'m',0);LOAD={t:0,to:HWS2,from:curSec,px:p.x,hd:'up the ramp, heading for '+(d<0?'Sion':'Genève'),fn(){carOn(d,p.ly,0);pl.trn={rp:{e,dir:d,k:'m'},u:0,v:150,q:{},yaw:p.yaw,k:p.k,ly0:0};hwOn();msg='Speed up and merge into the traffic';msgT=3}}}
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
//@ ENDS 1tqi9jh
const ENDS={'10+':[14,-1],'14-':[10,1],'14+':[15,-1],'15-':[14,1],'15+':[11,1],'11+':[15,1],'16-':{xc:1},'16+':{xc:0},'17-':{hw:0,d:-1},'17+':{hw:0,d:1},'18-':{hw:1,d:-1},'18+':{hw:1,d:1},'19-':{hw:2,d:-1},'19+':{hw:2,d:1},'20+':{hw:-1},'20-':[21,1],'21-':[23,1,'up the mountain road'],'23+':[21,-1,'down into Sion'],'23-':[24,1],'24+':[23,-1],'21+':[20,-1]};
//@ endGo awfbwr
function endGo(c,x,d){const e=ENDS[curSec+(d>0?'+':'-')];if(!e)return;
if(e.hw!==undefined){if(!c){if(msgT<=0){msg='The highway is for cars only';msgT=1.8}return}if(e.hw>=0)hwEnter(HEX[e.hw],e.d);else LOAD={t:0,to:HWS2,from:20,px:HX0+70,hd:'onto the highway, heading for Genève',fn(){carOn(1,laneY(3),Math.max(150,Math.abs(CAR.vx)));hwOn();msg='Highway A9. Limit 120';msgT=2.6}};return}
if(e.xc!==undefined){const q=XC[e.xc];if(!c){goAlley({s:curSec,x:pl.x,d:'lr',to:{s:q.s,x:q.cx,d:'dn'}});return}
LOAD={t:0,to:q.s,from:curSec,px:q.cx,hd:'back up to the main road',fn(){q.p=XT[2]+.4;for(let i=q.cars.length-1;i>=0;i--)if(q.cars[i].dir<0||q.cars[i].s>-200)q.cars.splice(i,1);q.next=[2,6];pl.trn={q,dn:-1,s:400,u:0,v:120,w:0,yaw:90,k:1,d:1};CAR.w=null;CAR.vx=0;const p=xPos(q,18,400);CAR.x=p.x;CAR.ly=p.y-RT0}};return}
const [o,sd,hd]=e,S=SEC[o];if(c&&o===24)return;if(!c){goAlley({s:curSec,x:pl.x,d:'lr',to:{s:o,x:sd>0?S.x1*T-40:S.x0*T+40,d:'lr'}});return}
LOAD={t:0,to:o,from:curSec,px:sd>0?S.x1*T-46:S.x0*T+46,hd:hd||'round the corner into '+S.n,fn(){Object.assign(CAR,{dir:-sd,turn:-sd,ly:laneY(sd>0?1:2),vx:-sd*Math.max(70,Math.abs(CAR.vx)*.6),vl:0,w:null})}}}
//@ trnStart q6xet2
function trnStart(q){const d=CAR.dir;pl.trn={q,up:1,u:0,x0:CAR.x,s0:CAR.ly/XIN,d,v:clamp(Math.abs(CAR.vx),85,165),yaw:d>0?0:180,k:1};CAR.vx=0;msg=SEC[q.to].n;msgT=2}
//@ trnTick 1fpv9im
function trnTick(dt){if(pl.trn.rp){hwRampMe(dt);return}if(pl.trn.gar){garTick(dt);return}const r=pl.trn,q=r.q,E=v=>v*Math.PI/2;CAR.slow=Math.max(0,CAR.slow-dt);CAR.spin+=dt*20;
if(r.dn){dnTick(r,q,dt)}
else if(r.up){if(r.u<1){r.u=Math.min(1,r.u+dt*r.v/(70+Math.abs(q.cx+18-r.x0)*.6));const a=E(r.u),tx=q.cx+18;r.yaw=(r.d>0?90*r.u:180-90*r.u);r.s=r.s0+(-20-r.s0)*(1-Math.cos(a));CAR.x=r.x0+(tx-r.x0)*Math.sin(a);CAR.ly=r.s<0?DZM*r.s/62:r.s*XIN;r.k=1}
else{r.v=Math.min(190,r.v+90*dt);r.s-=r.v*dt;r.yaw=90;const p=xPos(q,18,r.s);CAR.x=p.x;CAR.ly=p.y-RT0;r.k=p.k;if(r.s<-290&&!LOAD){const S=SEC[q.to];LOAD={t:0,to:q.to,from:q.s,px:S.x0*T+48,hd:'turning up '+S.n,fn(){pl.trn=null;Object.assign(CAR,{ly:laneY(2),dir:1,turn:1,vx:90,vl:0,w:null})}}}}}
else{if(r.s<-20){const line=-109-r.s,wait=line>-3&&r.w<5&&(xBusy(q,64)||allCars().some(o=>!o.me&&!o.xq&&(q.cx-o.x)*o.vx>0&&Math.abs(o.x-q.cx)<150&&Math.abs(o.vx)>70)),want=wait?Math.sqrt(400*Math.max(0,line)):130;if(wait&&line<14)r.w+=dt;r.v=r.v>want?Math.max(want,r.v-500*dt):Math.min(want,r.v+140*dt);if(r.v<want-4||!wait);else CAR.slow=.12;r.s=Math.min(-19.9,r.s+r.v*dt);const p=xPos(q,-18,r.s);CAR.x=p.x;CAR.ly=p.y-RT0;r.k=p.k;r.yaw=270}
else{if(!r.u)r.d=r.ix||1;r.u=Math.min(1,r.u+dt*1.05);const a=E(r.u),sT=laneY(r.d>0?2:1)/XIN;r.s=-20+(sT+20)*Math.sin(a);CAR.x=q.cx-18+r.d*70*(1-Math.cos(a));CAR.ly=r.s<0?DZM*r.s/62:r.s*XIN;r.k=1;r.yaw=270+r.d*90*r.u;if(r.u>=1){pl.trn=null;Object.assign(CAR,{ly:laneY(r.d>0?2:1),dir:r.d,turn:r.d,vx:r.d*95,vl:0,w:null})}}}
CAR.b=RT0+CAR.ly;CAR.brk+=((CAR.slow>0?1:0)-CAR.brk)*Math.min(1,dt*14);seatDriver()}
//@ xTurn s1t1w5
function xTurn(dt,ix,up,down){const q=xHere();if(curSec===0&&CAR.vx>185&&CAR.x>CDS.xs-420&&msgT<=0){msg='Turning circle ahead! Brake';msgT=1.2}if(!q||CAR.dead||CAR.turn!==CAR.dir||CAR.exq)return false;const a=Math.abs(CAR.x-q.cx);if(a>46||!up&&!(down&&CAR.ly>laneY(3)-2)){CAR.xh=0;return false}
if(Math.abs(CAR.vx)>190){if(!(msgT>0&&msg==='Too fast to turn')){msg='Too fast to turn';msgT=1}return false}
if(!up){if(q.cars.some(c=>c.s>60&&c.s<270&&c.dir>0&&Math.abs(c.x-q.cx+18)<16))return false;dnStart(q);return true}if(q.cars.some(c=>c.s>-102&&c.s<200&&Math.abs(c.ly-CAR.ly)<16&&c.ly<CAR.ly&&Math.abs(c.x-q.cx-18)<16))return false;trnStart(q);return true}
//@ sideLink 19btdqu
function sideLink(c,x,v){if(curSec===HWS2){hwLink(c,x,v);return}if(curSec===13){if(!c&&v<0&&x<AE0*T+18&&pl.y>AEC)goAlley({s:13,x:pl.x,d:'lr',to:{s:12,x:AEP,d:'up'}});return}if(curSec===12){if(v<0&&x<SEC[12].x0*T+18){if(!c){goAlley({s:12,x:pl.x,d:'lr',to:{s:0,x:CDS.cx,d:'dn'}});return}LOAD={t:0,to:0,from:12,px:CDS.cx,hd:'back up to the lake front',fn(){pl.trn={lp:1,c:60,v:80,out:1,q:{},yaw:90,k:1};Object.assign(CAR,{x:CDS.cx+18,ly:104,w:null,vx:0,perp:1})}}}return}const S=SEC[curSec],q=XC.find(o=>o.to===curSec),L=S.x0*T,E=S.x1*T;
if(v<0&&x<L+18){if(!q){endGo(c,x,-1);return}if(!c){goAlley({s:curSec,x:pl.x,d:'lr',to:{s:q.s,x:q.cx,d:'up'}});return}LOAD={t:0,to:q.s,from:curSec,px:q.cx,hd:'back down to the main road',fn(){q.p=XT[2]+.4;for(let i=q.cars.length-1;i>=0;i--)if(q.cars[i].dir>0||q.cars[i].s<200)q.cars.splice(i,1);q.next=[6,2];pl.trn={q,up:0,s:-320,u:0,v:120,w:0,yaw:270,k:.35,d:1};CAR.w=null;CAR.vx=0;const p=xPos(q,-18,-320);CAR.x=p.x;CAR.ly=p.y-RT0}}}
else if(v>0&&x>E-18)endGo(c,x,1)}
//@ DVL 1g6o5za
const DVL=()=>[['Your flat',0,0,()=>spawnApt()],['Pâquis, garage',3,HMX+16-SEC[3].x0],['Old town, stores',0,20],['Palais Royal',0,209],['Port',0,401],['Rue de Berne',4,60],['Ruelle du Fond',5,60],['Casino',6,82],['Rue de Lausanne',7,20],['Cornavin station',8,128],['Cologny villas',9,34],['Hospital, insurance',10,42],['Car dealer',10,100],['Workshop, tow yard',11,60],['Rue du Rhône',14,60],['Rue de Carouge',15,60],['Quai des Forces',16,60],['Highway, Geneva end',22,2940],['Highway, before Aigle',22,2500],['Highway, mid way',22,1500],['Aigle',17,60],['Saint-Maurice',18,60],['Saillon',19,60],['Sion',20,120],['Sion, old town',21,70],['Mountain road',23,1390],['Mountain road, gorge',23,735],['Hunting camp',23,70],['Redwood forest',24,3970],['Forest, river valley',24,3630],['Forest, old growth',24,2500],['Forest, the dark part',24,700],['Parking lot',12,60],['Airport',13,(AE0*T+44)/T-SEC[13].x0],['Chillon castle',2,999-SEC[2].x0],['Chillon airfield',2,HANG/T-SEC[2].x0-3],['Lake shore, east',2,8]];
//@ dvGo 1rugkrp
function dvGo([n,s,x,f]){const drv=pl.car&&!pl.trn&&!CAR.dead&&!f&&hasRoad(s);dvClear();pl.trn=null;if(pl.plane){pl.plane=false;resetPlane()}if(pl.car&&!drv){pl.car=false;parkCar()}
if(f)f();else{inside=null;curSec=s;const X=(SEC[s].x0+x)*T+8;if(drv){Object.assign(CAR,{gar:0,x:X,ly:laneY(2),lane:2,dir:1,turn:1,vx:0,vl:0,w:null,yw:null,perp:0,ut:null});pl.x=X;pl.dz=0}else{placeIn(X,gAt(X));pl.dz=9}camX=Math.round(clamp(X-VWz/2,SEC[s].x0*T,SEC[s].x1*T-VWz))}fade=1;pl.grace=5;msg=n;msgT=1.6;if(curSec===HWS2){if(pl.car)carOn(-1,laneY(0),200);hwOn()}else if(HWC!==null)hwOff()}
