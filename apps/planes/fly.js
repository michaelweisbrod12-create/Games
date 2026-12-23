// Flying: gas, takeoff, steering, landing, climbing in and out. Keep the "//@" lines as they are.
//@ burnPlane ad2h82
function burnPlane(p,dt,f){const k=p.type,P=PTYPES[k];const r=planeDry()?0:.06+f;p.use=(p.use||0)+(Math.min(1,r/1.4)-(p.use||0))*Math.min(1,dt*5);if(SET.dev||!r)return;const cap=planeTank(k),a=PFU[k]/cap;PFU[k]=Math.max(0,PFU[k]-P.use*r*dt);const b=PFU[k]/cap;
if(a>.2&&b<=.2){msg='Low fuel. Land at the airport or at Chillon to fill up';msgT=3.4}if(!PFU[k]){msg='Out of fuel! The engine is dead, glide down';msgT=4}}
//@ planeBurn btyreq
function planeBurn(p,dt,v,rho,Q){const a=dt>0?(v-(p.lv??v))/dt:0;p.lv=v;p.la=(p.la||0)+(a-(p.la||0))*Math.min(1,dt*4);const up=Math.max(0,-(p.vy||0)/Math.max(60,v)),dn=Math.min(1,rho/Q.sc)**.6;
burnPlane(p,dt,(p.thr>.02?.8*(v/Q.max)**2+p.thr*dn*clamp(Math.max(0,p.la)/PTYPES[p.type].T0+up*1.1,0,1):0)*(1-.3*p.gu)*(p.boost?5:1)*UPA.t.m[Q.tk])}
//@ plane 1glfsie
const plane={};
//@ resetPlane 19iegz6
function resetPlane(){const q=PT();Object.assign(plane,{type:PTYPE,x:HANG,y:GY*T-PW,vx:0,vy:0,dir:1,turn:1,sy:1,pitch:0,hp:q.hp,max:q.hp,fuel:3,prop:0,pv:0,ground:true,float:0,dead:0,sink:0,cd:0,boost:false,loop:0,roll:0,tip:0,hit:0,kick:0,gx:HANG+10,gy:GY*T-PW+7,hh:44,gear:1,gu:0,belly:0,alt:0,warn:0,lift:0,stun:0,thx:0,ga:0,ap:0,thr:0})}
//@ resetPlane+1 a15gm4
resetPlane();
//@ loc 375ssm
function loc(lx,ly,p=plane){const r=p.dir>0?-p.pitch:p.pitch,c=Math.cos(r),s=Math.sin(r),X=lx*p.turn,Y=ly*p.sy;return{x:p.x+X*c-Y*s,y:p.y+X*s+Y*c}}
//@ nearPlane 82cxqf
const nearPlane=()=>!inside&&!pl.plane&&!plane.dead&&!plane.sink&&plane.ground&&Math.abs(pl.x-plane.x)<30&&(Math.abs(pl.y-(plane.y+PW))<14||plane.float&&(Math.abs(pl.y-(plane.y-17))<4||Math.abs(pl.y-(plane.y+PW))<30));
//@ boardPlane j23vio
function boardPlane(){FS=null;pl.plane=true;pl.glide=false;pl.cover=null;pl.duck=false;pl.climb=false;pl.reloading=0;plane.tip=6;puff(plane.x,plane.y,6,'#e8e0d0',40)}
//@ exitPlane oe6q1t
function exitPlane(){const p=plane;pl.plane=false;pl.face=p.dir;pl.x=clamp(p.x-p.dir*16,plX()[0]-8,plX()[1]+8);if(p.ground&&p.float){pl.x=p.x+3*p.dir;pl.y=p.y-17;pl.vx=0;pl.vy=0;pl.swim=0}else if(p.ground){pl.y=p.y+PW;pl.vx=0;pl.vy=0}else if(PT().opt.hov&&waterAtX(p.x)){pl.x=p.x+3*p.dir;pl.y=p.y-18;pl.vx=p.vx*.5;pl.vy=0;p.vx*=.3}else if(PT().opt.hov){pl.y=p.y+PW-2;pl.vx=p.vx*.3;pl.vy=0;p.vx*=.3}else{pl.y=p.y+10;pl.vx=p.vx*.4;pl.vy=Math.min(0,p.vy*.4)-80;pl.fuel=FUEL}if(hits(pl.x,pl.y))pl.x=p.x;pl.ground=p.ground;puff(pl.x,pl.y-12,5,'#e8e0d0',40)}
//@ wrapA 1daaonp
const wrapA=a=>{while(a>Math.PI)a-=Math.PI*2;while(a<-Math.PI)a+=Math.PI*2;return a};
//@ gearKey gishcb
function gearKey(){const p=plane;if(!pl.plane||p.dead||p.sink||pspec(p.type).opt.hov)return;if(p.ground&&!p.float&&p.gear){msg='The wheels carry the plane. Take off first';msgT=1.8;return}p.gear=p.gear?0:1;GTIP=1;msg=p.gear?'Landing gear down':'Landing gear up';msgT=1.4}
//@ GTIP 1tu5gdg
let GTIP=0;
//@ GTIP+1 18jclx4
addEventListener('keydown',e=>{if(e.code==='KeyG'&&!e.repeat&&pl.plane&&!paused&&!shopOpen)gearKey()});
//@ gearTick 1l5dhji
function gearTick(p,dt){p.gu=clamp((p.gu||0)+(p.gear?-dt:dt)/1.1,0,1);if(p.gear&&p.gu<.4)p.belly=0;if(!p.ground)p.belly=0;if(p.belly&&Math.abs(p.vx)>14&&Math.random()<dt*60)for(let i=0;i<2;i++)P.push({x:p.x-p.dir*Math.random()*22,y:p.y+PW-1,vx:p.vx*.3-p.dir*Math.random()*60,vy:-20-Math.random()*70,g:320,l:.3,m:.5,s0:1,s1:1,c:Math.random()<.5?'#ffe9a0':'#ff8a30',a:1,add:1})}
//@ hangarLimit plcd21
function hangarLimit(p,dt){if(p.ap!==1||Math.abs(p.vx)<=HGV)return;p.vx=Math.sign(p.vx)*Math.max(HGV,Math.abs(p.vx)-900*dt)}
//@ planeSteer 52m6vm
function planeSteer(p,dt,ix,up,down,brk,man){const PT2=PT(),m=p.m||0,vy=(up?1:0)-(down?1:0),key=man&&(ix||vy)&&!(p.stl&&!brk),psi=p.dir>0?p.pitch:Math.PI-p.pitch;let turn=0;p.key=0;
if(key){const want=Math.atan2(vy,ix),d=wrapA(want-psi),id=ix*3+vy;
// the key against the flying direction: up and over, never down
if(p.kid!==id){p.kid=id;p.ks=0;p.kd=Math.abs(d)}if(!p.ks||Math.abs(d)<1.6)p.ks=Math.abs(d)>Math.PI-.44?p.dir:Math.sign(d)||1;const left=p.ks>0?(d+Math.PI*2)%(Math.PI*2):(Math.PI*2-d)%(Math.PI*2),rem=Math.abs(d)<.02?0:left;
p.key=rem<.3?2:1;if(!rem)p.pitch+=d*p.dir;if(rem){const lift=p.ks*p.dir>0?1:0;
// slow, the tail has little air to push with: the nose comes up only as far as the speed allows
let r=PT2.turn*(brk?2.3:lift&&!p.loop&&p.pitch<1.5&&p.pitch>-.2?Math.max(clamp((m-1)/.5,0,1),(p.pull||0)>2?.5:0):clamp(m/1.1,.5,1));turn=p.ks*Math.min(rem,r*dt);p.loop=!brk&&p.kd>1.7&&(p.loop?rem>.12:rem>.9&&m>1.02)?1:0}else p.loop=0}
else{p.kid=0;p.ks=0;p.loop=0}
p.pitch+=turn*p.dir;
if(brk){p.pitch-=(key?.35:1)*dt*(p.pitch>-1.35?1:0)}
else if(!p.stl&&!p.loop&&!(p.rcv>0)){
// too little speed for this climb in this air: the nose sinks to an angle the plane can hold
const clr=planeFloor(p,p.x)-p.y-PW,lo=Math.max(1.13,(p.mb||1.3)*.86),tp=m>lo?clamp((m-lo)/.5,0,1)*1.35:clr<100?0:-.24*clamp((1.2-m)/.14,0,1);if(m<lo+.5&&p.pitch>tp)p.pitch-=Math.min(p.pitch-tp,dt*(.3+1.3*clamp((lo+.35-m)/.4,0,1)));
else if(!key&&p.pitch<p.hold)p.pitch+=Math.min(Math.min(p.hold,Math.max(tp,0))-Math.min(p.pitch,Math.max(tp,0)),dt*.35);
// close to the ground it levels off, unless it comes in too steep and too fast
if(p.pitch<0){const x=p.x+p.vx*.35,h=Math.min(planeFloor(p,p.x),planeFloor(p,x))-p.y-PW,sp=Math.hypot(p.vx,p.vy),lim=-(.1+Math.max(0,h-14)/Math.max(80,sp*.42));if(h<Math.max(100,sp*.45)&&p.pitch<lim)p.pitch+=Math.min(lim-p.pitch,dt*4)}}
if(key||brk||p.stl||p.hold===undefined||p.rcv>0)p.hold=p.pitch;
// past straight up or down it carries on the other way and rolls upright
if(Math.abs(p.pitch)>Math.PI/2+.16){p.pitch=Math.sign(p.pitch)*Math.PI-p.pitch;p.dir=-p.dir;p.turn=p.dir;p.sy=-1;p.roll=.4}}
//@ planeFloor 1rvjpvz
const planeFloor=(p,x)=>{const w=waterAtX(x);return w?Math.min(w.y0,gAt(x)):Math.min(pgAt(x),x===p.x?aeRoof(p):1e9)};
//@ updPlane 15erw80
function updPlane(dt,ix,up,down,boost,fire,stk){const p=plane;p.tip=Math.max(0,p.tip-dt);p.hit=Math.max(0,p.hit-dt);p.kick=Math.max(0,p.kick-dt*10);p.cd-=dt;
if(p.dead){p.dead-=dt;if(p.dead<=0){resetPlane();if(!pl.plane){msg='A new plane is ready at Chillon or the airport desk';msgT=2}}return}
if(p.sink){sinkStep(p,dt);return}
if((PTYPES[p.type]||PTYPES.moi).opt.hov){hovStep(p,dt,ix,up,down,boost,fire);return}
const man=pl.plane;p.grace=Math.max(0,(p.grace||0)-dt);
// at the two ends of the world it turns round by itself; the key still held there counts again once let go
const rim=man&&!p.ground&&(curSec===22?p.dir<0&&p.x<HX0+150:p.x<OW*T&&p.dir>0&&p.x>OW*T-150);if(rim&&!p.rim){p.rim=p.dir;msg='End of the map';msgT=1.6}if(p.rim){if(rim||ix*p.rim>0){ix=-p.rim;up=down=false}else if(curSec===22?p.x>HX0+200:p.x<OW*T-200)p.rim=0}
const back=man&&ix&&ix*p.dir<0,brk=!!(man&&stk&&!p.ground);
// letting go of the stall: the wings bite again and the speed that is left goes where the nose points
if(brk)p.wsb=1;else if(p.wsb){p.wsb=0;p.rcv=Math.hypot(p.vx,p.vy)>(p.vsA||150)*.6?.8:0}p.rcv=Math.max(0,(p.rcv||0)-dt);
if(p.roll){p.roll=Math.max(0,p.roll-dt);const k=1-p.roll/.4;p.sy=-Math.cos(k*Math.PI);if(!p.roll)p.sy=1}
if(p.ground){p.loop=0;p.kid=0;if(back&&Math.abs(p.vx)<60){p.dir=-p.dir;p.pitch=0}p.turn+=(p.dir-p.turn)*Math.min(1,dt*9);
if(man){const pt=up&&!down&&(p.m||0)>=TKO&&!p.belly?.3:0,r=PT().turn*dt;p.pitch+=clamp(pt-p.pitch,-r,r)}p.pitch=clamp(p.pitch,-.05,.42)}
else planeSteer(p,dt,ix,up,down,brk,man);
if(brk&&Math.random()<dt*40){const e=loc((Math.random()-.5)*30,-6);P.push({x:e.x,y:e.y,vx:p.vx*.5,vy:p.vy*.5,g:0,l:.45,m:.45,s0:2,s1:6,c:'#dfe6ff',a:.45})}
const ha=p.dir>0?-p.pitch:Math.PI+p.pitch,hx=Math.cos(ha),hy=Math.sin(ha),sp=Math.hypot(p.vx,p.vy),fwd=p.vx*hx+p.vy*hy;
const dry=planeDry(),PQ=pLive(),H=altOf(p.y),rho=airD(H),vsA=PQ.vs/Math.sqrt(rho),m=fwd/vsA,clr=planeFloor(p,p.x)-p.y-PW;gearTick(p,dt);const gK=1+GUP*p.gu;p.m=m;p.vsA=vsA;p.rho=rho;p.mb=PQ.mb;p.pull=man&&up&&!p.ground&&!p.stl&&!p.loop&&rho<.86&&p.vy>-7?(p.pull||0)+dt:Math.max(0,(p.pull||0)-dt*2);
// gas: full while a key points where the nose points, while turning and in a climb; cruise with no key; nearly off in a descent and in a stall turn
const thrT=!man||dry?0:p.ground?(back||down?0:ix||up?1:0):brk?.12:p.loop||p.key===2||p.rcv>0||p.pitch>.05?1:p.pitch<-.09?clamp((1.32-m)/.14,.1,1):Math.max(.55,clamp((vsA*1.45-fwd)/40+.5,0,1));p.thr=(p.thr||0)+clamp(thrT-(p.thr||0),-dt*2.4,dt/PQ.sp*(p.rcv>0?2.5:1));
p.boost=man&&boost&&p.fuel>0&&!dry;let acc=p.thr*thrAt(PQ,rho)*gK;if(p.boost){acc+=PQ.T0*.9*Math.sqrt(rho)*gK;p.fuel=Math.max(0,p.fuel-dt)}else p.fuel=Math.min(3,p.fuel+dt*(p.ground?1:.3));
// out of a stall turn the engine kicks in, so the plane flies on where the nose points
if(p.rcv>0&&fwd<vsA*1.12&&!dry)acc+=vsA*1.7;if(man)planeBurn(p,dt,fwd,rho,PQ);
p.vx+=hx*acc*dt;p.vy+=hy*acc*dt;
// drag: the hull's grows with speed, the wings' grows the slower it flies and the thinner the air is, and only while they carry the plane (less of it close to the ground)
{const s2=Math.hypot(p.vx,p.vy);if(s2>1){const D=PQ.cd/gK*rho*s2*s2+(p.ground?0:PQ.ci/(rho*Math.max(s2,vsA*.8)**2)*(clr<45?.55:1)*(p.loop?.35:hx*hx*clamp(m*m,0,1)**2));const k=Math.max(0,1-D*dt/s2-(brk&&!p.ground?.6*dt:0));p.vx*=k;p.vy*=k}}
if(p.ground){hangarLimit(p,dt);const v=Math.abs(p.vx);let b=6;if(p.belly)b+=150;if(down||back){const lim=PQ.br>PQ.gb;b+=p.float?26:lim?PQ.gb*.97:PQ.br;if(lim&&v>30&&!p.float&&Math.random()<dt*50)P.push({x:p.x-p.dir*(4+Math.random()*16),y:p.y+PW-1,vx:p.vx*.2,vy:-6-Math.random()*14,g:-6,l:.7,m:.8,s0:2,s1:8,c:'#a8a4c8',a:.4})}else if(p.float)b+=v*.06;p.vx-=Math.sign(p.vx)*Math.min(v,b*dt)}
else{const s2=Math.hypot(p.vx,p.vy),k=brk?Math.min(1,dt*.45):p.loop||p.rcv>0?Math.min(1,dt*7):Math.min(1,dt*3.6*clamp((m-.72)/.5,0,1));p.vx+=(hx*s2-p.vx)*k;p.vy+=(hy*s2-p.vy)*k;{const n=Math.hypot(p.vx,p.vy);if(n>1){const q=1+(s2/n-1)*.85;p.vx*=q;p.vy*=q}}
// too slow for this air: the wings let go, the nose drops and it only flies again once it has picked up speed
if(p.loop||brk||p.rcv>0)p.stl=0;else if(m<.965)p.stl=1;else if(m>1.13)p.stl=0;p.stall=!!p.stl||brk;
if(p.stl){if(clr>90){p.pitch+=(-clamp(Math.atan2(p.vy,Math.abs(p.vx)),.5,1.15)-p.pitch)*Math.min(1,dt*3);if(man)SHK=Math.max(SHK,.1)}else p.pitch+=(-.04-p.pitch)*Math.min(1,dt*3)}
const ga=PGE*hy*(p.loop?clamp((m-1.2)/.8,.1,.7):1),lift=brk?.12:p.loop||p.rcv>0?1:clamp(m*m*(p.stl?.8:1),0,1);p.vx+=hx*ga*dt;p.vy+=hy*ga*dt;p.vx-=330*hy*hx*(1-lift)*dt;p.vy+=330*(1-hy*hy)*(1-lift)*dt}
if(p.ground){p.stall=false;p.stl=0;if(m>=TKO*.97&&p.pitch>.1)p.vy=hy*fwd*.6;else p.vy=0}
{const s3=Math.hypot(p.vx,p.vy);if(s3>950){p.vx*=950/s3;p.vy*=950/s3}}
if(!PQ.opt.boat){const w=waterAtP(p.x,p.y+PW+1)||waterAtP(p.x+hx*22,p.y+PW+hy*22);if(w){ditchPlane(w);return}}else if(!waterAtX(p.x)){const w=waterAtP(p.x,p.y+PW+1);if(w){ditchPlane(w);return}}
const nx=p.x+p.vx*dt,nose=nx+Math.sign(p.vx||1)*24;
if(curSec===HWS2&&mtH(nose)>40&&pgAt(nose)<p.y-2){mtCrash();return}if((PQ.opt.boat&&waterAtX(nose)?1e9:pgAt(nose))<p.y+PW-5&&Math.abs(p.vx)>1){const imp=Math.abs(p.vx);if(imp>70)hurtPlane((imp-50)*10/7);sparks(nose,p.y+6);p.vx=-p.vx*.25}else p.x=nx;
p.y+=p.vy*dt;if(p.y<-SKYTOP){p.y=-SKYTOP;if(p.vy<0)p.vy=0}
{const [a,b]=plX();if(p.x<a||p.x>b){const out=p.x>b&&p.x>OW*T;p.x=clamp(p.x,a,b);if(!out)p.vx=0}}apPlane(p);if(p.dead)return;
const wW=PQ.opt.boat?waterAtX(p.x):null,lg=x=>PQ.opt.boat&&waterAtX(x)?1e9:pgAt(x),gy=wW?Math.min(wW.y0+wvOff(p.x)+3,lg(p.x-14),lg(p.x+14)):Math.min(pgAt(p.x-14),pgAt(p.x),pgAt(p.x+14),aeRoof(p));
if(p.y+PW>=gy){if(!p.ground){const upside=Math.cos(ha)*p.dir<0||p.sy<.5;if(wW){if(p.vy>130||sp>340||upside||p.pitch<-.3||p.pitch>.6||p.loop){hurtPlane(60);if(!p.dead){ditchPlane(wW);msg='Bad water landing! Come in slow and level';msgT=2.6}return}splash(p.x,wW.y0+2,.8);RIP.push({x:p.x,y:wW.y0+2,l:1.4,m:1.4,s:3});if(man){msg='Smooth water landing';msgT=1.4}}else{if(p.vy>PQ.hard||upside&&sp>60||p.pitch<-.5&&sp>120){hurtPlane(10*Math.max((p.vy-PQ.hard+10)/6,p.pitch<-.5||upside?(sp-90)/10:0,5));sparks(p.x,gy-2)}if(p.gu>.5){p.belly=1;hurtPlane(p.max*(.12+.2*clamp(sp/350,0,1)));sparks(p.x,gy-2);SHK=Math.max(SHK,.35);msg='Belly landing! Lower the gear with G before you land';msgT=3}puff(p.x,gy-1,7,'#a89c88',50)}p.loop=0;p.roll=0;p.sy=1;p.turn=p.dir;if(p.pitch>Math.PI/2){p.dir=-p.dir;p.pitch=Math.PI-p.pitch}}p.y=gy-PW;if(p.vy>0)p.vy=0;p.ground=true;p.pitch=clamp(p.pitch,-.05,.42)}else p.ground=false;p.float=!!(wW&&p.ground);
if(p.float&&Math.abs(p.vx)>60&&Math.random()<dt*Math.abs(p.vx)/12){const sx2=p.x-p.dir*(8+Math.random()*20);P.push({x:sx2,y:wW.y0+1,vx:-p.vx*.2+(Math.random()-.5)*30,vy:-40-Math.random()*60,g:300,l:.5,m:.5,s0:1,s1:1,c:['#ffffff','#c4ecff'][Math.random()*2|0],a:.9})}
if(!man&&p.float&&pl.ground&&!pl.plane&&Math.abs(pl.y-(p.y-17))<3&&pl.x>p.x-26&&pl.x<p.x+26){pl.x+=p.vx*dt;pl.y=p.y-17}
p.pv+=((man?(p.thr>.05?42:18):0)-p.pv)*Math.min(1,dt*1.5);p.prop+=p.pv*dt;
const tail=loc(-42,0);
if(p.boost)jetSparks(tail.x,tail.y,ha+Math.PI,p.vx,p.vy,Math.random()<dt*110?2:0);
if(man&&Math.random()<dt*7){const e=loc(15,-9);P.push({x:e.x,y:e.y,vx:-p.vx*.1+(Math.random()-.5)*8,vy:-10-Math.random()*8,g:0,l:.9,m:.9,s0:1,s1:4,c:'#d0d0d0',a:.5})}
if(p.hp<p.max*.45&&Math.random()<dt*(p.hp<p.max*.2?22:8)){const e=loc(10,-2);P.push({x:e.x,y:e.y,vx:(Math.random()-.5)*10,vy:-14,g:0,l:1.6,m:1.6,s0:2,s1:7,c:'#3a3430',a:.6});if(p.hp<p.max*.2)P.push({x:e.x,y:e.y,vx:(Math.random()-.5)*20,vy:-30,g:0,l:.35,m:.35,s0:1,s1:1,c:'#ff8a30',a:1,add:1})}
const gm=loc(10,7);p.gx=gm.x;p.gy=gm.y;
if(man&&fire&&p.cd<=0&&!(pl.dying>0)){p.cd=PQ.cd;const a=(p.dir>0?-p.pitch:Math.PI+p.pitch)+(Math.random()-.5)*.04;for(let gi=0;gi<PQ.guns;gi++){const off=PQ.guns>1?(gi?3.5:-3.5)*p.sy:0,ox=p.gx+Math.cos(a)*12-Math.sin(a)*off,oy=p.gy+Math.sin(a)*12+Math.cos(a)*off;const bv=980+Math.max(0,fwd)*.5;BUL.push({x:ox,y:oy,vx:Math.cos(a)*bv,vy:Math.sin(a)*bv,l:.8,dmg:PQ.dmg,c:'#ffe070'});FL.push({x:ox,y:oy,a,l:.06,sp:980,pw:1.3,vx:p.vx,vy:p.vy})}p.kick=1;
SHL.push({x:p.gx,y:p.gy,vx:-p.dir*40+p.vx*.6,vy:-30+p.vy*.6,r:0,vr:14,t:1,l:5,rest:0});if(SHL.length>60)SHL.shift();if(p.x<LAKEX)heat=Math.min(100,heat+.8);for(const c of COPS)if(!c.dead&&canSee(c)){if(!wanted)crime(14,26);if(!c.hostile)c.cd=Math.max(c.cd||0,.35+Math.random()*1.1);c.hostile=true}}
if(man){pl.x=p.x;pl.y=p.y+8;pl.vx=p.vx;pl.vy=p.vy;pl.face=p.dir;pl.ground=false;pl.climb=false;pl.glide=false;pl.duck=false}}
//@ HOVMAX 605y74
const HOVMAX=80,HOVMIN=14,HOVLOOK=74;
