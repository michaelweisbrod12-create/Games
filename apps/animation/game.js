// The animation code of the game, taken out of geneva/index.html by apps/sync.mjs. Edit the pieces here; keep the "//@" lines as they are.
//@ DRA 14zlm5a
const DRA=.24,DRB=.34,DRC=.32;
//@ startDoor 1u5pqfj
function startDoor(o){pl.dr={t:0,ph:0,x:pl.x,z:pl.dz||0,...o};pl.duck=false;pl.slide=0;pl.ads=0;pl.vx=0;pl.climb=false;pl.reloading=0;pl.ga=null;pl.dzA=null;return true}
//@ drTick 1bhkmjd
function drTick(dt){const d=pl.dr;d.t+=dt;pl.walk+=dt*9.5;pl.vx=0;pl.fallY=null;const A=Math.max(DRA,Math.abs(d.z-(d.z1||0))/70,Math.abs(d.x-d.x1)/90);
if(d.ph===0){const k=clamp(d.t/A,0,1);pl.x=d.x+(d.x1-d.x)*k;pl.dz=d.z+((d.z1||0)-d.z)*k;pl.px0=pl.x;pl.pd0=pl.dz;if(k>=1){d.ph=1;d.t=0}}
else if(d.ph===1){if(d.t>=DRB){d.ph=2;d.t=0;d.go();pl.dzA=null;pl.dz=d.z2||0;pl.px0=pl.x;pl.pd0=pl.dz;fade=.35;d.sw=1;d.x1=pl.x;d.y1=pl.y}}
else if(d.t>=DRC&&d.b==='van')pl.dr=null;else if(d.t>=DRC){pl.dc={x:d.x1,y:d.y1,t0:t,s:d.s2,out:!inside&&!inPal};if(!inside&&!inPal)pl.dzA=8.5;pl.dr=null}}
//@ doorHole kur4m2
function doorHole(x,y,s,out){const X=Math.round(x-camX),Y=Math.round(y-camY),[w,h]=s,a=X-(w>>1);R(g,a,Y-h,w,h,out?'#33264a':'#0c1026');if(out){R(g,a+1,Y-h+2,w-2,h-2,'#6a4a52');R(g,a+2,Y-h+5,w-4,h-9,'#a87850');R(g,a+3,Y-h+8,w-6,h-16,'#d8a468');R(g,a,Y-3,w,3,'#4a3648')}else{R(g,a+1,Y-h+2,w-2,h-2,'#1a2146');R(g,a+2,Y-h+9,3,h-13,'#2c3768');R(g,a+w-6,Y-h+13,4,h-17,'#28305c');R(g,a+3,Y-h+12,1,1,'#ffd890');R(g,a+w-4,Y-h+17,1,1,'#7ae0ff');R(g,a,Y-4,w,4,'#30345a')}R(g,a,Y-h,w,1,'#07070f')}
//@ doorLeaves 1ru3nvj
function doorLeaves(x,y,s,op,out){const X=Math.round(x-camX),Y=Math.round(y-camY),[w,h]=s,a=X-(w>>1),n=Math.max(1,Math.round(w/2*(1-op*.86))),c=out?'#23243c':'#7f9fe0',e=out?'#5a6090':'#c4ecff',gl=out?'#9ae0ff':'#eaf6ff';for(const [q,sd] of [[a,1],[a+w-n,-1]]){R(g,q,Y-h,n,h,c);R(g,sd>0?q+n-1:q,Y-h,1,h,e);if(n>3)R(g,q+(n>>1)-(sd>0?1:0),Y-h+6,Math.max(1,n>>2),9,gl)}}
//@ drawThrough 1exlzi9
function drawThrough(){const d=pl.dr;if((d.sw?d.b:d.a)==='van'){vanThrough(d);return}const out=!inside&&!inPal,s=(d.sw?d.s2:d.s1),k=d.ph===0?0:d.ph===1?clamp(d.t/DRB,0,1):1-clamp(d.t/DRC,0,1),op=d.ph===0?clamp((d.t-.05)/.18,0,1):1,x=d.x1,y=d.sw?d.y1:pl.y,X=Math.round(x-camX),Y=Math.round(y-camY),e=k*k*(3-2*k);
doorHole(x,y,s,out);doorLeaves(x,y,s,op,out);g.save();if(k>.3){g.beginPath();g.rect(X-(s[0]>>1),Y-s[1],s[0],s[1]+12);g.clip()}g.translate(X,Y);g.scale(1-.16*e,1-.16*e);g.translate(-X,-Y-Math.round(2*e));drawPlD();g.restore();if(k>.05){g.globalAlpha=.55*e;R(g,X-(s[0]>>1),Y-s[1],s[0],s[1],out?'#2a1c2c':'#0a0d20');g.globalAlpha=1}if(d.ph===1&&k>.7||d.ph===2&&k>.85)doorLeaves(x,y,s,1-(d.ph===1?(k-.7)/.3:(k-.85)/.15)*.5,out)}
//@ drawDoorShut n6139e
function drawDoorShut(){const c=pl.dc,k=(t-c.t0)/.24;if(k>=1||k<0||c.out!==(!inside&&!inPal)){pl.dc=null;return}doorHole(c.x,c.y,c.s,c.out);doorLeaves(c.x,c.y,c.s,1-k,c.out)}
//@ driveArm iwbag6
function driveArm(c){if(!pl.car||!((pl.sinceShot??9)<.8)||!WEAP[HB[sel]?.id]?.mag)return;const x=c.x-c.turn*2-camX,y=roadTop(c.x)+c.ly-16-CHI()-camY,a=pl.ang,co=Math.cos(a),si=Math.sin(a),k=pl.kick>0?1.5:0;for(let d=0;d<12;d++)R(g,Math.round(x+co*(d-k))-(d<5?1:0),Math.round(y+si*(d-k)),d<5?3:2,d<5?3:2,d<4?'#3a3c56':d<6?'#e0a888':d<11?'#23263e':'#5a5c74')}
//@ mkWalk 19z0nrb
const mkWalk=(o,c,m)=>({c,m,t:0,x0:o.x,dx:o.x-c.x,ly:c.ly,d0:m==='in'?o.dz||0:DZM-4});
//@ wkPath 18x5692
function wkPath(w,x,ly){const c=w.c,y0=w.ly-4,P=[[c.x-c.turn*2,y0]];if(ly>y0+3){const h=(c.perp||0)>.5?17:CARL+6,s=Math.abs(x-c.x)>4?Math.sign(x-c.x):-c.turn,ex=c.x+s*h;P.push([ex,y0-2]);if(Math.abs(x-c.x)<h)P.push([ex,ly])}P.push([x,ly]);let n=0;w.sg=[];for(let i=1;i<P.length;i++){const l=Math.hypot(P[i][0]-P[i-1][0],(P[i][1]-P[i-1][1])*1.4);w.sg.push([n,l]);n+=l}w.P=P;w.len=n;return w}
//@ wkAt hsmeoi
function wkAt(w,q){const d=q*w.len;let i=0;while(i<w.sg.length-1&&d>w.sg[i][0]+w.sg[i][1])i++;const k=w.sg[i][1]?clamp((d-w.sg[i][0])/w.sg[i][1],0,1):1,a=w.P[i],b=w.P[i+1];return{x:a[0]+(b[0]-a[0])*k,ly:a[1]+(b[1]-a[1])*k,f:Math.sign(b[0]-a[0])}}
//@ sideClear 1ea85mj
function sideClear(w){const [x,ly]=w.P[w.P.length-1];return !allCars().some(c=>{if(c.me||Math.abs(c.ly-ly)>carHW(c)+5)return false;const d=(x-c.x)*(Math.sign(c.vx)||1),v=Math.abs(c.vx);return Math.abs(c.x-x)<carHL(c)+7||v>40&&d>0&&d<carHL(c)+10+v*.75})}
//@ WKD 1spgoa
const WKD=.24,WKR=.34,walkDur=w=>w.P?Math.max(.12,w.len/58):Math.max(.4,(w.ly+4)/52);
//@ wkStep 1xk8rf3
function wkStep(o,dt){const w=o.wk,c=w.c;if(w.P&&w.m==='out'&&w.t>.2&&w.t<.3&&(w.hold=(w.hold||0)+dt)<1.6&&!sideClear(w));else w.t+=dt;const W=walkDur(w),out=w.m==='out',all=WKD+WKR+W;let k=out?w.t:all-w.t;const door=c.x-c.turn*2+(o===pl?0:clamp(w.dx,-12,6));
w.op=clamp(k<WKD+WKR?k/WKD:1-(k-WKD-WKR)/.35,0,1);w.show=k>WKD*.7;const r=clamp((k-WKD)/WKR,0,1),q=clamp((k-WKD-WKR)/W,0,1);
o.x=out?door+(w.tx!==undefined?(w.tx-door)*q:-c.turn*7*q):door+(w.x0-door)*q;const rd=roadTop(o.x),sy=streetY(o.x);o.y=q>=1?sy+w.d0:(rd+w.ly-4)*(1-q)+(sy+w.d0)*q+(1-r)*15;w.dl=(w.ly-3)*(1-q)-8*q;
if(w.P){const a=wkAt(w,q),k=clamp(-a.ly/6,0,1);o.x=a.x;o.y=(roadTop(a.x)+a.ly)*(1-k)+(streetY(a.x)+DZM+a.ly)*k+(1-r)*15;w.dl=q>0?a.ly:w.ly-3;if(q>0&&q<1&&a.f)o.face=out?a.f:-a.f}

o.duck=r<.75;o.ground=true;o.climb=false;o.vy=0;o.vx=q>0&&q<1?56*(o.face||1):0;if(q>0)o.walk=(o.walk||0)+dt*9.5;if(q>0&&q<.9)o.ang=o.face>0?.35:Math.PI-.35;
if(!w.b&&(out?w.t>.05:k<WKD+WKR)){w.b=1;c.bv=(c.bv||0)+(out?-16:18)}
if(w.t>=all){o.wk=null;o.duck=false;o.vx=0;if(out){if(w.P)standOn(...w.P[w.P.length-1]);else{o.y=streetY(o.x);o.dz=o.dzT=DZM-4}}return true}return false}
//@ startEnter rirr1p
function startEnter(){if(pl.wk||CAR.dead)return;pl.duck=false;pl.cover=null;pl.vx=0;pl.slide=0;pl.face=CAR.x>=pl.x?1:-1;pl.wk=wkPath(mkWalk(pl,CAR,'in'),pl.x,(pl.dz||0)-DZM)}
//@ startExit wkzdwh
function startExit(){CAR.vx=0;CAR.slow=0;CAR.exq=0;CAR.turn=CAR.dir;pl.car=false;pl.vx=pl.vy=0;pl.x=CAR.x;pl.face=CAR.dir;pl.fallY=null;{const q=carSide(CAR);pl.wk=wkPath(mkWalk(pl,CAR,'out'),q.x,q.ly)}}
//@ plWalk 7s4erz
function plWalk(dt){const m=pl.wk.m;if(pl.dying>0||pl.ko>0||CAR.dead){const l=pl.wk.dl??0;pl.wk=null;pl.duck=false;standOn(pl.x,clamp(l,-DZM,RDM-DZM));return}CAR.vx=0;pl.fallY=null;pl.moving=true;if(wkStep(pl,dt)){pl.fallY=null;pl.ground=true;if(m==='in')enterCar()}}
//@ WALKERS nv7ftt
const WALKERS=()=>[...(pl.wk||pl.ej?[pl]:[]),...COPS.filter(c=>c.wk)];
//@ drawWalker 19yptoq
function drawWalker(o){const w=o.wk,c=w.c;if(w.op>.02&&carSeen(c)&&c.w){const x=Math.round(c.x-camX-c.turn*3),y=Math.round(c.b-20-(c.me?CHI():0)-camY),h=Math.round(8*w.op),d=c.turn>0?-1:1,b=c.st?c.st.bd:'#22243c',hi=c.st?c.st.hi:'#5a6090';for(let i=0;i<=h;i++)R(g,x+d*Math.round(i*.35),y-i,11,1,i===h?hi:i>h-5?'#2c5a78':b);R(g,x+d*Math.round(h*.35),y-h,1,h,'#07070f')}
if(!w.show)return;const low=o.duck||w.dl>w.ly-3.5&&!(w.P&&w.dl>w.ly);if(low){g.save();g.beginPath();g.rect(0,-20,VWz+4,Math.round(roadTop(c.x)+w.ly-7-camY)+20);g.clip()}if(o===pl)drawPlayer();else drawCop(o);if(low)g.restore()}
//@ EJV 1l6ffwt
const EJV=200,ejV=()=>ejKmh(MYC())/KPH;
//@ SHK 1k0pcou
let SHK=0;
//@ EJP 1ytudnu
const EJP={fly:[0,1.3,-.55,-1.2,.35,-1.55,.5,1.5,.25,1.1,.4],lie:[0,1.5,-.12,-1.5,.12,-1.62,.3,.95,.9,-.5,.5]};
//@ ejPose kmstn0
function ejPose(o){const e=o.ej;if(e.ph==='fly')return[EJP.fly,16];if(e.ph==='slide'||e.ph==='lie')return[EJP.lie,18];
if(e.ph==='up'){const k=clamp(e.t/.8,0,1),q=POSE.crouch.slice();return[k<.55?q:POSE.stand,7]}
const s=Math.sin(e.cy),c=Math.cos(e.cy),a=.4*s,b=-.4*s;return[[0,1.33+.03*c,-1.12+.05*s,a,a+1.5+.3*Math.max(0,c),b,b+1.5+.3*Math.max(0,-c),0,0,0,0],18]}
//@ ejectPl f41069
function ejectPl(v,hit){const f=Math.sign(v)||CAR.dir,sp=Math.abs(v);if(!CAR.dead)wreckCar(CAR);CAR.glass=1;CAR.exq=0;CAR.vx*=.35;CAR.drag=false;pl.car=false;pl.cover=null;pl.duck=false;pl.ads=0;pl.slide=0;pl.ko=0;pl.detained=null;pl.vx=pl.vy=0;pl.face=f;pl.fallY=null;pl.x=CAR.x+f*10;SHK=.5;
pl.ej={ph:'fly',t:0,ly:CAR.ly,z:15,vz:95+Math.min(90,sp*.24),vx:f*clamp(sp*.55+30,100,205),rot:0,cy:0,hit,f};
const y=roadTop(CAR.x)+CAR.ly-17;for(let i=0;i<34;i++)P.push({x:CAR.x+f*(6+Math.random()*8),y:y-Math.random()*7,vx:f*(50+Math.random()*240),vy:-20-Math.random()*150,g:430,l:.6+Math.random()*.7,m:1.2,s0:Math.random()<.3?2:1,s1:1,c:['#ffffff','#bfe8ff','#7ad8f8'][i%3],a:.95});
LGT.push({x:CAR.x+f*20,y,r:60,c:'#ffb060',l:.16,m:.16,w:6});msg='You went through the windshield';msgT=2.6}
//@ ejTick 1yi01fl
function ejTick(dt,ix=0,iy=0){const e=pl.ej,q=e.dm?RDS[roadSec()]:rdOf(CAR),f=e.f;pl.face=f;if(pl.dying>0||inside){pl.ej=null;pl.y=gAt(pl.x);pl.ground=true;pl.fallY=null;return}
e.t+=dt;pl.ko=0;pl.grace=Math.max(pl.grace||0,.3);pl.moving=true;pl.fallY=null;pl.ground=true;pl.climb=false;const go=v=>{pl.x=clamp(pl.x+v*dt,q.x0*T+14,q.x1*T-18)};pl.vx=0;let ny=null;
if(e.ph==='fly'){e.z+=e.vz*dt;e.vz-=430*dt;go(e.vx);e.rot+=f*dt*8.4;
if(e.z<=0){e.z=0;e.ph='slide';e.t=0;e.rot=0;const d=Math.max(1,Math.round((e.dm||clamp((e.hit-EJV)*.2+25,25,80))*(1-armorDef()*.6))),h=pl.hp;pl.hp=Math.max(Math.min(h,12),h-d);pl.hurt=.25;SHK=.25;TX.push({x:pl.x+6,y:roadTop(pl.x)+e.ly-24,s:'-'+Math.round(h-pl.hp),l:1,c:'#ff7060'});puff(pl.x,roadTop(pl.x)+e.ly-2,10,'#8a86a8',50);for(let i=0;i<8;i++)bleed(pl)}}
else if(e.ph==='slide'){go(e.vx);e.vx-=Math.sign(e.vx)*Math.min(Math.abs(e.vx),430*dt);if(Math.random()<dt*40)P.push({x:pl.x-f*8,y:roadTop(pl.x)+e.ly-2,vx:e.vx*.3,vy:-14*Math.random(),g:0,l:.5,m:.5,s0:2,s1:4,c:'#6a6890',a:.4});if(Math.abs(e.vx)<4){e.ph='lie';e.t=0}}
else if(e.ph==='lie'){if(e.t>(e.dm?.6:1)){e.ph='crawl';e.t=0;msg='Crawl with A D W S';msgT=2.4}}
else if(e.ph==='crawl'){// anywhere you like: over the road, up the kerb, along the pavement; crates and cars are in the way
const x0=pl.x,d0=DZM+e.ly;{const a=Math.min(1,dt*12);e.wx=(e.wx||0)+(ix*15-(e.wx||0))*a;e.wz=(e.wz||0)+(iy*11-(e.wz||0))*a;const v=Math.hypot(e.wx,e.wz*1.3);if(ix)e.f=ix>0?1:-1;if(v>2){e.cy+=dt*v*.72;go(e.wx);e.ly=clamp(e.ly+e.wz*dt,hillX(pl.x)?1.5:-DZM+1,RDM-DZM);if(Math.random()<dt*3)bleed(pl)}}
if(e.ly>0)for(const c of allCars()){const ox=carHL(c)+10-Math.abs(pl.x-c.x),oy=carHW(c)+4-Math.abs(e.ly-c.ly);if(ox<=0||oy<=0)continue;if(ox<oy*2.2)pl.x+=(pl.x<c.x?-1:1)*Math.min(ox,60*dt);else e.ly=clamp(e.ly+(e.ly<c.ly?-1:1)*Math.min(oy,40*dt),1.5,RDM-DZM)}
pl.dz=DZM+e.ly;if(d0>DZM&&pl.dz<=DZM+1.2&&kerbBlock())pl.dz=DZM+1.2;solidPl(x0,d0,1);e.ly=pl.dz-DZM;if(e.t>=3){e.ph='up';e.t=0}}
else if(e.t>.85){pl.ej=null;standOn(pl.x,e.ly);pl.limp=e.lim||20;msg='You are limping';msgT=1.8;return}
pl.dz=DZM+e.ly;pl.y=(e.ly>0?roadTop(pl.x)+e.ly:gAt(pl.x)+pl.dz)-1-e.z}
//@ drawEj 18me9sf
function drawEj(){const e=pl.ej;pl.face=e.f;const x=Math.round(pl.x-camX),y=Math.round(pl.y-camY);g.globalAlpha=.4;R(g,x-9,Math.round(roadTop(pl.x)+e.ly-camY)-1,18,2,'#000');g.globalAlpha=1;
if(e.ph!=='fly'){drawPlayer();return}g.save();g.translate(x,y-7);g.rotate(Math.round(e.rot/(Math.PI/12))*Math.PI/12);g.translate(-x,-(y-7));drawPlayer();g.restore()}
//@ headOf m9te7
const headOf=a=>{const Q=GMK[a.k];return{x:a.x+a.face*Q.hx,y:a.y+a.dz-Q.hy-(a.k==='hollow'&&a.st==='charge'?-9:0)}};
//@ ATK wo9tfz
const ATK={jab:{d:.24,h:.4,r:25},cross:{d:.27,h:.42,r:26},body:{d:.26,h:.42,r:25},upper:{d:.44,h:.42,r:24},kick:{d:.42,h:.45,r:30},stomp:{d:.46,h:.5,r:22},khi:{d:.32,h:.42,r:38,kn:1},kmid:{d:.32,h:.42,r:38,kn:1},klo:{d:.34,h:.44,r:36,kn:1},kst:{d:.5,h:.5,r:26,kn:1}};
//@ startAtk 1y1547k
function startAtk(o,k,w=.04){o.atk={k,t:0,w,d:ATK[k].d,done:0};o.guardT=1.4+w}
//@ aimHgt 1d0mc5h
const aimHgt=()=>{const p=Math.asin(clamp(Math.sin(pl.ang),-1,1));return p<-.27?1:p>.3?-1:0};
//@ holdsKnife 1zgrlh
const holdsKnife=()=>{const it=HB[sel];return !!(it&&WEAP[it.id].knife)};
//@ meleeAt 11g8tel
function meleeAt(r,down){let best=null;const py=pl.y-(down?6:18);for(const c of [...COPS,...CG,...CIV]){if(c.dead||c.gone||c.wk||c.sec&&c.sec!==curSec)continue;if((c.ko>0)!==!!down)continue;const dx=c.x-pl.x,R0=r+(down?6:0);if(Math.abs(dx)>R0||!down&&Math.abs(dx)>5&&Math.sign(dx)!==pl.face)continue;const top=c.ko>0?c.y-14:c.y-33;if(py<top-6||py>c.y+3||!palVis(c)||Math.abs((c.dz||0)-(pl.dz||0))>10)continue;if(!best||Math.abs(dx)<Math.abs(best.x-pl.x))best=c}return best}
//@ meleeStart 159b0ml
function meleeStart(kn){if(pl.atk||pl.climb||pl.swim)return;const z=aimHgt(),low=meleeAt(20,1),st=meleeAt(kn?40:32,0);let k;
if(low&&(z<0||!st))k=kn?'kst':'stomp';else if(kn)k=z>0?'khi':z<0?'klo':'kmid';else if(z<0)k=pl.duck?'body':'kick';else if(pl.duck&&z>0||pl.ctr>0&&z>0)k='upper';else{pl.cmb=t-(pl.cmT||-9)<.75?(pl.cmb||0)+1:0;k=z>0?(pl.cmb%2?'cross':'jab'):(pl.cmb%2?'cross':'body');pl.hiP=z>0}
pl.cmT=t;startAtk(pl,k);cd=ATK[k].d+(kn?.3:k==='upper'||k==='stomp'?.26:k==='kick'?.24:.1);const g0=k==='kst'||k==='stomp'?low:st;if(g0&&Math.abs((g0.dz||0)-pl.dz)>2&&onWalk())pl.dzA=g0.dz;if(pl.ground&&!pl.duck&&(k==='cross'||k==='kick'||kn))pl.vx+=pl.face*(kn?90:46)}
//@ atkTick 1m9c3fi
function atkTick(o,dt){const a=o.atk;if(!a)return;if(o.dead||o.ko>0||o===pl&&(pl.dying>0||pl.car||pl.ej||pl.plane)){o.atk=null;return}a.t+=dt;if(!a.done&&a.t>=a.w+a.d*ATK[a.k].h){a.done=1;ZO=dzOf(o);o===pl?landPl(a.k):landNpc(o,a.k);ZO=0}if(a.t>=a.w+a.d)o.atk=null}
//@ star 1whxyix
const star=(x,y,f)=>{for(let i=0;i<6;i++)P.push({x,y,vx:f*(30+Math.random()*60),vy:(Math.random()-.5)*80,g:0,l:.18,m:.18,s0:1,s1:1,c:'#fff0c0',a:1,add:1});puff(x,y,2,'#e8e0d0',25)};
//@ landPl wihtx1
function landPl(k){const A=ATK[k],dn=k==='stomp'||k==='kst',f=pl.face,hy=pl.y-(k==='kick'||k==='klo'?8:dn?3:pl.hiP&&(k==='jab'||k==='cross')||k==='upper'||k==='khi'?27:18)+(pl.duck&&k==='body'?4:0);if(k==='stomp')puff(pl.x+f*7,pl.y-1,4,'#a89c88',35);if(inside)return;
const c=meleeAt(A.r+3,dn);if(!c){const px=pl.x+f*(A.r-9),o=obsAt(px,hy)||obsAt(px,pl.y-4);if(o){hitObs(o,A.kn?20:10,px,Math.max(hy,GY*T-o.h+2));star(px,hy,-f)}else{const q=onWalk()&&carAt(px,hy+pl.dz,pl.dz);if(q){star(px,hy,-f);if(!q.lot&&q.hp>20)q.hp-=2}}return}
if(A.kn){stab(k,c);return}const hd=k==='upper'||pl.hiP&&(k==='jab'||k==='cross'),ct=pl.ctr>0?.3:0,hx=c.x-f*4;
// [damage, chance to knock down, push]
const [dm,ko,kb]=k==='upper'?[9,.5+ct,130]:k==='kick'?[16,.32+ct*.5,60]:k==='stomp'?[13,1,20]:hd?[5+(pl.cmb>1?1:0),.1+ct+(pl.cmb>1?.08:0),70]:[7,.04,60];
// an officer with his fists up catches some of the straight punches; kicks and uppercuts get through
if(!c.civ&&c.brw>t&&!c.atk&&!ct&&(k==='jab'||k==='cross'||k==='body')&&Math.random()<.34){star(hx,hy,-f);c.kb=f*30;c.cd=Math.min(c.cd||0,.25);TX.push({x:c.x,y:c.y-46,s:'BLOCKED',l:.7,c:'#9fb4ff'});crime(3,24);return}
star(hx,hy,f);const h0=c.hp;if(k==='stomp'){hitCop(c,{x:c.x,y:c.y-6,dmg:dm},0);if(!c.dead)c.ko=Math.max(c.ko,1.3);SHK=Math.max(SHK,.12)}else{hitCop(c,{x:hx,y:hd?c.y-28:k==='kick'?c.y-6:c.y-18,dmg:dm},0);if(!c.dead&&Math.random()<ko){c.ko=2;c.thud=0;TX.push({x:c.x,y:c.y-48,s:k==='kick'?'SWEPT!':k==='upper'?'UPPERCUT!':'KNOCKED DOWN!',l:1.2,c:'#ffd040'})}else if(!c.dead&&k==='kick')TX.push({x:c.x,y:c.y-48,s:'SLOWED',l:.9,c:'#c0b090'})}
c.kb=f*kb;c.cd=Math.max(c.cd||0,k==='upper'?.7:.26);if(k==='upper')SHK=Math.max(SHK,.12);pl.ctr=0;if(c.civ&&!c.dead)civStruck(c)}
//@ stab 1jlfsdf
function stab(k,c){const f=pl.face,hy=k==='khi'?27:k==='klo'?8:k==='kst'?5:18;if(!c.cg&&!c.bandit&&(COPS.some(o=>o!==c&&canSee(o))||CIV.some(v=>v!==c&&!v.dead&&!v.gone&&Math.abs(v.x-c.x)<150)))crime(14,24);
const dm=Math.round((40+Math.random()*41)*(k==='khi'?1.3:k==='klo'?.55:k==='kst'?1.4:1));c.hp-=dm;c.hurt=.15;c.kb=f*(k==='kst'?10:50);pl.ctr=0;TX.push({x:c.x+6,y:c.y-39,s:'-'+dm,l:.8,c:k==='khi'?'#ff6040':'#ffe0a0'});for(let i=0;i<7;i++)P.push({x:c.x-f*3,y:c.y-hy,vx:f*(20+Math.random()*60),vy:-30-Math.random()*50,g:320,l:.5,m:.5,s0:2,s1:2,c:'#a01818',a:1});
if(k==='klo'&&c.hp>0){c.slow=6;if(Math.random()<.35){c.ko=2;c.thud=0;TX.push({x:c.x,y:c.y-48,s:'SWEPT!',l:1.2,c:'#ffd040'})}else TX.push({x:c.x,y:c.y-48,s:'SLOWED',l:.9,c:'#c0b090'})}
if(c.hp<=0){if(!c.cg&&!c.bandit){c.mur=1;c.found=0}c.dead=true;c.dt=0;c.thud=0;c.ko=0;dropDebris(c,null,c.civ?0:(c.hu?WEAP.hunt.grid:c.sn?WEAP.rifle.grid:WEAP.pistol.grid),29);c.hostile=false;c.ang=0}else if(!c.civ){if(!c.cg&&!c.bandit)crime(10,24);c.hostile=true;c.face=pl.x>=c.x?1:-1;c.cd=Math.max(c.cd||0,.6)}
if(c.civ){if(!c.dead)civStruck(c);scareNear(c.x,160,{p:5,f:1})}}
//@ civStruck 1ixfcqc
function civStruck(v){if(v.vendor||v.keeper){v.angry=20;return}if(v.fgt>0){v.fgt=12;return}if(hsh(v.sd2??(v.ox|0),7,183)%100<45){v.fgt=12;v.cd=.8+Math.random()*.7;v.panic=0;v.flee=0;v.sc=null}else scare(v,{p:6,f:1,x:pl.x,q:1});scareNear(v.x,170,{p:5,f:1})}
//@ landNpc hcfqys
function landNpc(c,k){if(pl.dying>0||pl.ko>0||pl.ej||pl.car||inside||pl.plane)return;const dx=pl.x-c.x;if(Math.abs(dx)>ATK[k].r+3||Math.abs(pl.y-c.y)>16||Math.abs((c.dz||0)-(pl.dz||0))>12)return;const hy=k==='kick'?8:27;
if(k!=='kick'&&(pl.duck||pl.slide>0)){TX.push({x:pl.x,y:pl.y-34,s:'DUCKED',l:.8,c:'#8ff0ff'});pl.ctr=1.1;c.cd=Math.max(c.cd||0,1);return}
star(pl.x-c.face*4,pl.y-hy,c.face);pl.vx+=c.face*70;hurtPlayer('body',c.civ?6:9);if(k==='kick')pl.slow=Math.max(pl.slow||0,1.6)}
//@ swingAt htk5s5
function swingAt(c){startAtk(c,Math.random()<.74?(Math.random()<.5?'jab':'cross'):'kick',.3+Math.random()*.2);c.cd=.95+Math.random()*1.1}
//@ unarmed v8p9jm
const unarmed=()=>{const h=HB[sel];return !(h&&WEAP[h.id].mag)};
//@ meleeCop rz9258
function meleeCop(c,dx,dt){c.mvx=0;const ad=Math.abs(dx);if(c.atk){c.face=dx>=0?1:-1;c.brw=t+.6;return true}if(PH>=70||c.sw||!unarmed()||GUNT<6||pl.car||pl.plane||pl.ej||ad>200||Math.abs(pl.y-c.y)>14)return false;c.lost=0;c.brw=t+.6;if(c.ko>0)return true;
c.face=dx>=0?1:-1;c.ang=c.face>0?.35:Math.PI-.35;c.cd-=dt;if(ad>21)c.mvx=c.face*(ad>70?96:70);else if(ad<13)c.mvx=-c.face*40;if(ad<27&&c.cd<=0&&!(pl.ko>0)&&Math.abs((c.dz||0)-(pl.dz||0))<10)swingAt(c);return true}
//@ civFight mqa7oj
function civFight(v,dt){if(!(v.fgt>0))return null;v.fgt-=dt;v.cd=(v.cd||0)-dt;const dx=pl.x-v.x,ad=Math.abs(dx);if(v.hp<9||ad>260||pl.dying>0||armed()&&Math.random()<dt*2){v.fgt=0;scare(v,{p:6,f:1,x:pl.x,q:1});return null}v.face=dx>=0?1:-1;if(v.atk)return 0;if(ad<27&&v.cd<=0&&!(pl.ko>0)&&!inside&&!pl.car&&Math.abs((v.dz||0)-(pl.dz||0))<10){swingAt(v);return 0}return ad>21?v.face*74:ad<13?-v.face*36:0}
//@ kbTick 10b9a62
function kbTick(v,dt){if(!v.kb)return;const r=Math.round(v.oy/T),x=v.x+v.kb*dt,k=O(Math.floor(x/T),r);if(k!==AIR&&k!==LADDER&&!solidT(O(Math.floor(x/T),r-1)))v.x=x;v.kb*=Math.pow(.002,dt);if(Math.abs(v.kb)<6)v.kb=0}
//@ scare psk7td
function scare(v,o){if(v.dead||v.gone||v.vendor||v.keeper||v.king)return;if(v.sc||v.panic>0&&!o.q){if(v.panic>0&&!v.sc){v.panic=Math.max(v.panic,o.p);if(o.f)v.flee=1}return}v.sc={t:o.q?.08+Math.random()*.3:.2+Math.random()*Math.random()*1.7,...o};if(v.fgt>0)v.sc=null}
//@ scareNear f5hgi9
function scareNear(x,r,o){for(const v of CIV)if(!v.gone&&!v.dead&&(v.sec||0)===(curSec>2?curSec:0)&&Math.abs(v.x-x)<r)scare(v,o)}
//@ scTick 19osc0a
function scTick(v,dt){const s=v.sc;if(!s)return;s.t-=dt;v.face=(s.x??pl.x)>=v.x?1:-1;if(s.t>0)return;v.sc=null;v.panic=s.p;if(s.f){v.flee=1;GUNX=s.x??pl.x}TX.push({x:v.x,y:v.y-44,s:'!',l:.6,c:'#ffd040'});
// now and then somebody freezes and ducks first
if(Math.random()<.22&&!s.q)v.cow=.8+Math.random()*1.8}
//@ GOUT hwiawa
let GOUT=false;
//@ gunFear ovvf6k
function gunFear(dt){const a=armed()&&!pl.wk&&!pl.ej&&!(pl.dying>0),pull=a&&!GOUT;GOUT=a;if(!a)return;const A=pl.ads>.3,c0=Math.cos(pl.ang),s0=Math.sin(pl.ang);
for(const v of CIV){if(v.gone||v.dead||v.ko>0||v.vendor||v.sc||v.panic>0||(v.sec||0)!==(curSec>2?curSec:0)||Math.abs(v.y-pl.y)>70)continue;const dx=v.x-pl.x,ad=Math.abs(dx);if(ad>300)continue;const sees=v.face*dx<0,dy=v.y-18+(v.dz||0)-(pl.y-20+(pl.dz||0)),al=dx*c0+dy*s0,off=Math.abs(-dx*s0+dy*c0),mark=al>0&&off<13+al*.05;
if(pull&&ad<230&&(sees||ad<90)||A&&mark&&ad<300||mark&&ad<150&&sees||ad<60&&sees&&Math.random()<dt*3){scare(v,{p:5,f:1,x:pl.x})}}}
//@ wob yrdl38
const wob=k=>(Math.random()-.5)*k*(3.6+Math.min(1,Math.abs(pl.vx)/110)*1.4+(pl.duck?.35:0)+(pl.ground?0:.6));
//@ wrest 1v3o7f2
const wrest=o=>{const c=pl.detained;if(!c||o!==pl&&o!==c||pl.dying>0)return null;const q=o===pl?c:pl;return{f:q.x>=o.x?1:-1,d:Math.abs(q.x-o.x),me:o===pl}};
//@ wrestPose 1pepd52
function wrestPose(w){const s=t*8.6+(w.me?0:Math.PI),a=Math.sin(s),b=Math.sin(s*.53+1),tg=(pl.tug||0)*(w.me?1:-1);return[[Math.max(0,a)*.7,.22+a*.2+tg*.3,-.1+b*.1,.62+a*.26,.55+Math.max(0,-a)*.5,-.62+a*.2,.3+Math.max(0,a)*.45,1.35,.3,1.2,.4],26]}
//@ wrestTick iubjmm
function wrestTick(dt){const c=pl.detained;pl.tug=(pl.tug||0)*Math.exp(-6*dt);if(!c)return;const s=Math.sin(t*5.1)*9+Math.sin(t*2.3)*7+(pl.tug||0)*46*Math.sign(c.x-pl.x||1);moveX(s*dt);ZO=dzOf(pl);if(Math.random()<dt*9)P.push({x:(pl.x+c.x)/2+(Math.random()-.5)*18,y:pl.y-1,vx:(Math.random()-.5)*30,vy:-8-Math.random()*12,g:0,l:.45,m:.45,s0:1,s1:4,c:'#8a88a0',a:.4});if(Math.random()<dt*4)P.push({x:pl.x,y:pl.y-30,vx:(Math.random()-.5)*50,vy:-35,g:220,l:.4,m:.4,s0:1,s1:1,c:'#bfe8ff',a:.9});ZO=0}
//@ fightTick 1bx1seo
function fightTick(dt){pl.guardT=Math.max(0,(pl.guardT||0)-dt);pl.ctr=Math.max(0,(pl.ctr||0)-dt);atkTick(pl,dt);wrestTick(dt);if(!inside)gunFear(dt);for(const c of COPS)if(c.atk)atkTick(c,dt);for(const v of CIV)if(v.atk)atkTick(v,dt)}
//@ atkE 1gfdzb2
function atkE(a){const x=a.t-a.w,h=ATK[a.k].h*a.d;if(x<0)return -Math.sin(Math.min(1,a.t/a.w)*Math.PI/2);if(x<h){const k=x/h;return -1+2*k*k*(3-2*k)}const k=(x-h)/(a.d-h);return k<.3?1:1-(k-.3)/.7}
//@ mixP 7k8wri
const mixP=(p,o,k)=>{for(const i in o)p[i]+=(o[i]-p[i])*k;return p};
//@ atkPose 7h3ipd
function atkPose(o,p0){const a=o.atk,e=atkE(a),p=p0.slice(),u=Math.max(0,e),w=Math.max(0,-e),k=a.k;
if(k==='jab'||k==='body'){const g=k==='body'&&!(o===pl&&pl.hiP)?1.3:1.85;mixP(p,{7:.75,8:1.9,9:.8,10:1.9},1);p[1]+=.16*u-.08*w;p[7]+=(g-.75)*u-.5*w;p[8]-=1.85*u;if(!o.duck){p[3]+=.35*u;p[5]-=.3*u}}
else if(k==='cross'){const g=o===pl&&!pl.hiP?1.35:1.85;mixP(p,{7:.85,8:1.9,9:.7,10:1.9},1);p[1]+=.28*u-.16*w;p[9]+=(g-.6)*u-.7*w;p[10]-=1.85*u;if(!o.duck){p[3]+=.5*u;p[4]+=.2*u;p[5]-=.5*u}}
else if(k==='upper'){mixP(p,{7:.3,8:1.7,9:.8,10:1.9},1);p[1]+=.3*w-.18*u;p[2]-=.15*u;p[7]+=2.15*u-.7*w;p[8]-=1.1*u;mixP(p,{3:1.1,4:1.4,5:-.1,6:1.2},w*.9);if(u){mixP(p,{3:.12,4:.05,5:-.32,6:.1},u);p[0]+=2.4*u}}
else if(k==='kick'){mixP(p,{7:.4,8:1.7,9:-.4,10:1.2},1);p[1]+=-.3*u-.05*w;mixP(p,{3:.75,4:1.7,5:-.05,6:.15},w);mixP(p,{3:1.0,4:.02,5:-.12,6:.12},u)}
else if(k==='stomp'){mixP(p,{7:1.1,8:.9,9:-.9,10:.8},1);p[1]+=.05*w+.22*u;mixP(p,{3:1.55,4:1.75,5:-.05,6:.1},w);mixP(p,{3:.34,4:.1,5:-.2,6:.35},u)}
else if(k==='khi'){p[1]+=.22*u-.14*w;p[7]=1.3+1.5*w+.55*u;p[8]=.9*w+.05;p[9]=-.7*u+.5;p[10]=1.2;if(!o.duck){p[3]+=.45*u;p[5]-=.4*u}}
else if(k==='kmid'){p[1]+=.26*u-.12*w;p[7]=1.0-1.5*w+.6*u;p[8]=.9-.8*u;p[9]=-.8*u+.4;p[10]=1.1;if(!o.duck){p[3]+=.55*u;p[4]+=.3*u;p[5]-=.45*u}}
else if(k==='klo'){p[1]+=.42*u+.1*w;p[7]=.35+.75*u-1.1*w;p[8]=.15;p[9]=-.7;p[10]=.9;mixP(p,{3:1.05,4:1.4,5:-.25,6:1.0},Math.max(u,w*.6))}
else{p[1]+=.5*u+.1*w;p[7]=1.15*u+2.5*w+.1;p[8]=.25;p[9]=.7;p[10]=.9;mixP(p,{3:1.2,4:1.55,5:-.1,6:1.3},Math.max(u,.35*w))}
return p}
//@ bladeA 1a6kxg
const bladeA=o=>{const a=o.atk;if(!a||!ATK[a.k].kn)return .62;const e=atkE(a);return a.k==='kst'?1.45-.5*Math.max(0,-e):a.k==='khi'?-.9*Math.max(0,-e)-.05:a.k==='klo'?.55-.2*e:.3*Math.max(0,-e)};
//@ slashLights f5wpjp
function slashLights(){const a=pl.atk;if(!a||!ATK[a.k].kn||pl.car||pl.plane||a.k==='kst')return;const x=a.t-a.w,h=ATK[a.k].h*a.d;if(x<h*.45)return;const q=clamp((x-h*.45)/(a.d-h*.45),0,1),[s,z]=a.k==='khi'?[-2.0,.12]:a.k==='klo'?[-.1,1.2]:[-1.15,.45],f=pl.face,cx=pl.x-camX+f*3,cy=pl.y+dzOf(pl)-(a.k==='klo'?17:a.k==='khi'?25:21)+(pl.duck?6:0)-camY,a1=s+(z-s)*Math.min(1,q*1.8),a0=Math.max(s,a1-1.7),fd=q>.5?1-(q-.5)/.5:1,seen=new Set();
for(let v=a0;v<=a1;v+=.03){const k=(v-a0)/Math.max(.01,a1-a0),w=1+4.5*k;for(let r=0;r<w;r++){const X=Math.round(cx+f*Math.cos(v)*(25-r)),Y=Math.round(cy+Math.sin(v)*(25-r)),id=X*999+Y;if(seen.has(id))continue;seen.add(id);g.globalAlpha=(.15+.8*k)*fd*(r<1.5?1:.55);R(g,X,Y,1,1,r<1.5?'#ffffff':r<3?'#bcd8ff':'#6aa0ff')}}g.globalAlpha=1;glow(cx+f*Math.cos(a1)*23,cy+Math.sin(a1)*23,14,'#6ab0ff',.4*fd)}
//@ pxPart 1tnqu9s
const pxPart=(rows,pal)=>{const c=document.createElement('canvas');c.width=Math.max(...rows.map(r=>r.length));c.height=rows.length;const x=c.getContext('2d');rows.forEach((r,y)=>[...r].forEach((ch,i)=>{if(ch!=='.'&&pal[ch])R(x,i,y,1,1,pal[ch])}));return c};
//@ rotPart 1k8t9ta
function rotPart(src,px,py,a){const st=Math.round(a/(Math.PI/40)),key=st;let m=RCACHE.get(src);if(!m){m=new Map();RCACHE.set(src,m)}let q=m.get(key);if(q)return q;
if(st===0){q={c:src,x:px,y:py};m.set(key,q);return q}const an=st*Math.PI/40,ca=Math.cos(an),sa=Math.sin(an),rad=Math.ceil(Math.hypot(Math.max(px,src.width-px),Math.max(py,src.height-py)))+1,D=rad*2+1,c=document.createElement('canvas');c.width=c.height=D;
const sd=src.getContext('2d').getImageData(0,0,src.width,src.height).data,x=c.getContext('2d'),id=x.createImageData(D,D);for(let dy=-rad;dy<=rad;dy++)for(let dx=-rad;dx<=rad;dx++){const sx=Math.round(dx*ca+dy*sa+px),sy=Math.round(-dx*sa+dy*ca+py);if(sx<0||sy<0||sx>=src.width||sy>=src.height)continue;const i=(sy*src.width+sx)*4,j=((dy+rad)*D+dx+rad)*4;if(!sd[i+3])continue;id.data[j]=sd[i];id.data[j+1]=sd[i+1];id.data[j+2]=sd[i+2];id.data[j+3]=sd[i+3]}
x.putImageData(id,0,0);q={c,x:rad,y:rad};m.set(key,q);return q}
//@ blitRot 19fo9po
const blitRot=(c,src,px,py,x,y,a)=>{const q=rotPart(src,px,py,a);c.drawImage(q.c,Math.round(x)-q.x,Math.round(y)-q.y)};
//@ seg k7aahp
function seg(c,x0,y0,x1,y1,w,col){c.fillStyle=col;const dx=x1-x0,dy=y1-y0;if(Math.abs(dy)>=Math.abs(dx)){const a=dy<0?-1:1,n=Math.max(1,Math.round(Math.abs(dy)));for(let i=0;i<=n;i++)c.fillRect(Math.round(x0+dx*i/n-w/2),Math.round(y0)+a*i,w,1)}
else{const a=dx<0?-1:1,n=Math.max(1,Math.round(Math.abs(dx)));for(let i=0;i<=n;i++)c.fillRect(Math.round(x0)+a*i,Math.round(y0+dy*i/n-w/2),1,w)}}
//@ POSE 1g8v010
const POSE={stand:[0,0,0,.02,.04,-.02,.04,-.06,.12,.06,.12],stand2:[0,.03,.02,.02,.1,-.02,.1,-.1,.2,.02,.2],
crouch:[0,.16,-.1,1.25,1.5,-.12,1.35,.3,.9,.5,.9],slide:[0,-.26,.2,1.5,.42,.42,2.1,1.1,.3,-1,-.5],
ko:[0,-.98,.62,2.3,1.75,1.9,.95,1.3,.2,.02,-.15],thrown:[5,-1.12,.5,1.75,.7,1.35,.9,2.4,.3,-1.7,-.2],
buckle:[0,.28,.35,1.1,1.9,.2,1.7,-.2,.4,.3,.4],dead:[0,-1.52,-.05,1.5,.08,1.62,.5,-2.6,-.3,2.4,.4],
climb:[0,.02,.12,.9,1.5,.1,.5,2.7,.5,2.2,.9],up:[0,.1,-.06,.75,1.3,-.35,.7,-.8,.7,1,.9],fall:[0,-.06,.1,.4,.6,-.4,.7,1.9,.5,-1.6,-.4],
land:[0,.3,-.1,.9,1.5,.2,1.3,-.5,.4,.5,.7],glide:[0,.55,-.35,-.25,.3,-.5,.45,-.5,.3,.3,.4],swim:[0,1.35,-.9,-.2,.2,.1,.3,1.6,.2,1.2,.3]};
//@ SQH xzgn2b
const SQH=5.4;
//@ legTo 17gp3s
function legTo(q,i,fx,fy){const d=clamp(Math.hypot(fx,fy),2,THI+SHI-.05),a=Math.atan2(fx,fy)+Math.acos(clamp((THI*THI+d*d-SHI*SHI)/(2*THI*d),-1,1));q[i]=a;q[i+1]=Math.PI-Math.acos(clamp((THI*THI+SHI*SHI-d*d)/(2*THI*SHI),-1,1))}
//@ squatPose qoq9dn
function squatPose(o,w,mv){const q=[0,.42,-.34,0,0,0,0,.3,.9,.5,.9];if(o.cover)q[1]=.06;
if(!mv){const b=Math.sin(t*2)*.15;legTo(q,3,4.2,SQH+b);legTo(q,5,1.8,SQH+b);q[1]+=b*.12;return[q,18]}
const c=w*1.95/(Math.PI*2),h=SQH+Math.abs(Math.sin(c*Math.PI*2))*.5;
for(const [i,ph,x] of [[3,0,1.7],[5,.5,3.6]]){const u=((c+ph)%1+1)%1;let fx,l=0;if(u<.6)fx=4.4-7.6*u/.6;else{const k=(u-.6)/.4;fx=-3.2+7.6*(k*k*(3-2*k));l=Math.sin(k*Math.PI)*2.2}legTo(q,i,fx+x,h-l)}
q[1]+=Math.sin(c*Math.PI*4)*.03;q[7]+=Math.sin(c*Math.PI*2)*.12;q[9]-=Math.sin(c*Math.PI*2)*.12;return[q,34]}
//@ poseFor 1olif9k
function poseFor(o){const w=o.walk||0;if(o.ej&&!(o.dying>0))return ejPose(o);
if(o.dead||o.dying>0){const tt=o.dead?o.dt:2.2-o.dying;return[tt<.16?POSE.buckle:POSE.dead,tt<.16?22:11]}
if(o.ko>0)return o.ko>1.72?[POSE.thrown,20]:[POSE.ko,14];
if(o.climb){const s=Math.sin(w*1.2),q=POSE.climb.slice();q[3]=.55+s*.5;q[4]=1.1+s*.6;q[5]=.55-s*.5;q[6]=1.1-s*.6;q[7]=2.5+s*.45;q[9]=2.5-s*.45;return[q,24]}
if(o.glide)return[POSE.glide.map((v,i)=>i===3||i===5?v+Math.sin(t*3+i)*.08:v),10];
if(!o.ground)return[(o.vy||0)<0?POSE.up:POSE.fall,14];
if(o.slide>0)return[POSE.slide,20];
{const w2=wrest(o);if(w2)return wrestPose(w2)}
const dv=o.wk||o.ej||o===pl&&!onWalk()?0:o.dv||0,mv=Math.abs(o.vx||0)>8||dv>8;
if(o.duck||o.cover)return squatPose(o,w,mv);
if(o.land>0)return[POSE.land,26];
if(mv&&o.limp>0){const s=Math.sin(w),c=Math.cos(w);return[[s<0?1.2:0,.2+(s<0?.1:0),-.16,.5*s,.2+Math.max(0,c)*.7,-.16*s,.06,-.3*s,.5,.55,1.1],30]}
if(mv){const sp=Math.max(Math.abs(o.vx||0),dv*1.25),r=clamp((sp-60)/70,0,1),A=.52+r*.34,s=Math.sin(w),c=Math.cos(w);
return[[0,.05+r*.2,-.04-r*.14,s*A,.16+Math.max(0,c)*(.8+r*.6),-s*A,.16+Math.max(0,-c)*(.8+r*.6),-s*A*.9,.3+r*.9,s*A*.9,.3+r*.9],30]}
const b=(Math.sin(t*2.1+(o.ox||0))+1)/2;return[POSE.stand.map((v,i)=>v+(POSE.stand2[i]-v)*b),12]}
//@ easePose 1tw0p4
function easePose(o){const[q,rate]=poseFor(o),dtp=o.rt===undefined?1:Math.min(.1,Math.max(0,t-o.rt));o.rt=t;if(!o.rp||dtp>=.1&&o.far)o.rp=q.slice();else{const k=1-Math.exp(-dtp*rate);for(let i=0;i<q.length;i++)o.rp[i]+=(q[i]-o.rp[i])*k}return o.rp}
//@ THI 3hozgu
const THI=5.4,SHI=5.2,UAR=4.5,FAR=3.9;
//@ skel 17zzky7
function skel(p){const s={},la=p[1];const leg=(x,a,k)=>{const kx=x+Math.sin(a)*THI,ky=Math.cos(a)*THI,b=a-k;return{kx,ky,ax:kx+Math.sin(b)*SHI,ay:ky+Math.cos(b)*SHI,b}};
s.F=leg(1,p[3],p[4]);s.B=leg(-1.5,p[5],p[6]);const nx=Math.sin(la)*9.5,ny=-Math.cos(la)*9.5;
const foot=l=>l.ay+(Math.abs(l.b)<.5?2.6:2);const low=Math.max(foot(s.F),foot(s.B),3,ny+2.5,ny-Math.cos(la+p[2])*5+3.5);
s.hy=-low-p[0];s.nx=nx;s.ny=ny;const ca=Math.cos(la),sa=Math.sin(la);s.sh=(x,y)=>[x*ca-y*sa,x*sa+y*ca];return s}
//@ gunAt nbn0ey
function gunAt(o){const p=o.rp||POSE.stand,s=skel(p),q=s.sh(-1,-7.5);return[q[0],q[1]+s.hy-4*(o.ads||0)]}
//@ drawRig skyqef
function drawRig(o,L,opt={}){const f=o.face;let p=easePose(o);if(o.atk&&!o.dead&&!(o.ko>0))p=atkPose(o,p);const s=skel(p),c=rg,X=ROX,Y=ROY+s.hy;c.clearRect(0,0,RW,RH2);
const A=L.arm,la=p[1],S=SKINC[L.sk],chT=A.chest&&A.chest!=='wraith'?TIER[A.chest]:null;
const sleeve=L.bare&&!A.chest?S[1]:A.chest==='wraith'?'#232323':chT&&A.chest!=='bronze'&&A.chest!=='steel'?chT.C:L.tc,fore=chT?(A.chest==='bronze'||A.chest==='steel'?L.tc:chT.A):A.chest==='wraith'?'#141414':sleeve;
const swd=clamp((o.vx||0)*f*.05,-3,5);
const lying=Math.abs(la)>.8;
// coat tails / the dark cape
if((A.legs==='wraith'||A.chest==='wraith'||L.coat)&&!lying){const w=A.legs==='wraith'||A.chest==='wraith',n=Math.round(Math.min(12,-s.hy-2)),cc=w?'#141414':shade(L.tc,-18);for(let i=0;i<n;i++){const k=i/12,x=Math.round(X-5-k*(w?3.2:1)-swd*k-Math.sin(t*3+i*.4)*k),wd=Math.round((w?5:7)+k*2);R(c,x,Math.round(Y)+i,wd,1,'#000000');R(c,x+1,Math.round(Y)+i,wd-2,1,i%4===3&&w?'#232323':cc)}}
// arms: angle measured from straight down, forwards positive
const g0=!o.rest&&!opt.noArm&&!o.noArm&&opt.gun,aimA=(f>0?o.ang||0:Math.PI-(o.ang||0));let aim=Math.atan2(Math.sin(aimA),Math.cos(aimA));if(o.reloading>0)aim=.75+Math.sin(t*14)*.08;if(o.cover)aim=-1.25;
const cw=o.ej&&o.ej.ph==='crawl'&&!(o.dying>0)?o.ej.cy:null,cs=cw===null?0:Math.sin(cw),cc2=cw===null?0:Math.cos(cw),kick=o.kick||0,shF=s.sh(cw===null?-3.5:-.6,-7.5),shB=s.sh(cw===null?2.6:1,-7.5),hnd=(sh,k,d)=>[X+sh[0]+1.2-3.4*k,ROY-1.2-1.9*Math.max(0,d)];
const arm=(sh,a1,a2,back,tgt)=>{let x0=X+sh[0],y0=Y+sh[1],ex,ey,hx,hy;if(tgt){let dx=tgt[0]-x0,dy=tgt[1]-y0,d=Math.hypot(dx,dy)||1;const m=UAR+FAR-.2;if(d>m){dx*=m/d;dy*=m/d;d=m}const q=Math.acos(clamp((UAR*UAR+d*d-FAR*FAR)/(2*UAR*d),-1,1)),b=Math.atan2(dy,dx)+q;ex=x0+Math.cos(b)*UAR;ey=y0+Math.sin(b)*UAR;hx=x0+dx;hy=y0+dy}
else{const a=a1+la*.6;ex=x0+Math.sin(a)*UAR;ey=y0+Math.cos(a)*UAR;const b=a+a2;hx=ex+Math.sin(b)*FAR;hy=ey+Math.cos(b)*FAR}
const ol=A.chest==='wraith'?'#000000':shade(L.tc,-44),dk=back?-16:0,c1=dk?shade(sleeve,dk):sleeve,c2=dk?shade(fore,dk):fore;
seg(c,x0,y0,ex,ey,4,ol);seg(c,ex,ey,hx,hy,4,ol);R(c,Math.round(hx)-2,Math.round(hy)-1,4,4,S[4]);seg(c,x0,y0,ex,ey,2,c1);seg(c,ex,ey,hx,hy,2,c2);
R(c,Math.round(hx)-1,Math.round(hy),2,2,back?S[0]:S[1]);if(chT&&!back&&A.chest!=='steel'&&A.chest!=='bronze')R(c,Math.round((ex+hx)/2)-1,Math.round((ey+hy)/2),2,1,chT.N);
if(chT){R(c,Math.round(x0)-2,Math.round(y0)-1,4,3,chT.j);R(c,Math.round(x0)-1,Math.round(y0)-1,1,1,chT.l)}return[hx,hy]};
let gunT=null;if(g0){const G=opt.gun,lng=G.fx!==undefined,rd=lng?5:8.6,sx=X+shF[0]+2.5,sy=Y+shF[1]+.5-4*(o.ads||0),back=kick*2.2,ca=Math.cos(aim-kick*.2),sa=Math.sin(aim-kick*.2);const hx=sx+ca*(rd-back),hy=sy+sa*(rd-back);gunT={G,x:hx,y:hy,a:aim-kick*.2,hand:[hx,hy],fore:lng?[hx+ca*(G.fx-G.gx)-sa*(G.fy-G.gy),hy+sa*(G.fx-G.gx)+ca*(G.fy-G.gy)]:null}}
const guard=!g0&&!o.atk&&!lying&&!o.dead&&!(o.ko>0)&&!o.climb&&!opt.knife&&(o===pl?o.guardT>0&&!pl.detained:(o.fgt>0||o.brw>t)&&pl.detained!==o&&Math.abs(o.x-pl.x)<60);
if(gunT)arm(shB,0,0,1,gunT.fore||(lying?null:[gunT.hand[0]-1,gunT.hand[1]+1]));else if(cw!==null)arm(shB,0,0,1,hnd(shB,-cs,cc2));else if(guard)arm(shB,1.3,1.4,1);else arm(shB,p[9],p[10],1);
// legs
const wl=A.legs==='wraith',lt=!wl&&A.legs?TIER[A.legs]:null,bt=A.boots==='wraith'?{A:'#2b2b2b',B:'#3a3a3a',C:'#111111',K:'#000000',V:'#4b4a4b'}:A.boots?TIER[A.boots]:null,trF=wl?'#2b2b2b':L.tr,ol=wl?'#000000':L.ol;
const leg=(l,hx,back)=>{const x0=X+hx,y0=Y,kx=X+l.kx,ky=Y+l.ky,ax=X+l.ax,ay=Y+l.ay,b=l.b,col=back?shade(trF,-8):trF;
const flat=Math.abs(b)<.55||Math.abs(ay+2.6-ROY)<1.2&&b>-1&&b<1,sb=bt?bt.A:L.shoe,sh2=bt?bt.B:shade(L.shoe,26),shd=bt?bt.C:shade(L.shoe,-34),oc=bt?bt.K:ol;
seg(c,x0,y0,kx,ky,5,ol);seg(c,kx,ky,ax,ay,5,ol);
const fx=Math.round(ax),fy=Math.round(ay);if(flat){R(c,fx-3,fy-(bt?2:0),bt?7:7,bt?5:3,oc)}else{const u=Math.cos(b),v=-Math.sin(b);seg(c,ax-u,ay-v,ax+u*3.4,ay+v*3.4,4,oc)}
seg(c,x0,y0,kx,ky,3,col);seg(c,kx,ky,ax,ay,3,col);
if(wl){seg(c,x0+.6,y0+2,kx+.6,ky-1,1,'#656565');seg(c,kx+.6,ky+2,ax+.6,ay-1,1,'#656565')}
if(lt){seg(c,(x0+kx)/2,(y0+ky)/2-1,kx,ky-1,3,lt.A);seg(c,kx+(ax-kx)*.25,ky+(ay-ky)*.25,ax,ay-1,3,lt.A);seg(c,kx+(ax-kx)*.3+1,ky+(ay-ky)*.3,ax+1,ay-1,1,lt.B);R(c,Math.round(kx)-1,Math.round(ky)-1,3,2,lt.C);R(c,Math.round(kx),Math.round(ky)-1,2,1,lt.V)}
if(flat){if(bt){R(c,fx-2,fy-1,3,2,sb);R(c,fx,fy-1,1,1,bt.V)}R(c,fx-2,fy+(bt?1:0),bt?5:5,1,sb);R(c,fx,fy+(bt?1:0),2,1,sh2);R(c,fx-2,fy+(bt?1:1),5,bt?1:1,back?shd:sb);R(c,fx+1,fy+1,1,1,sh2)}else{const u=Math.cos(b),v=-Math.sin(b);seg(c,ax,ay,ax+u*3,ay+v*3,2,back?shd:sb)}};
leg(s.B,-1.5,1);leg(s.F,1,0);
// torso
const tp=torsoPart(L);if(Math.abs(la)<.34){const x0=Math.round(X)-10,y0=Math.round(Y)-12;for(let r=0;r<14;r++){const off=Math.round(Math.sin(la)*(12-r));c.drawImage(tp,0,r,20,1,x0+off,y0+r+Math.round((1-Math.cos(la))*4),20,1)}}
else{blitRot(c,tp,10,12,X,Y,la)}
// head
{const hp=headPart(L),ha=la*.55+p[2],hx=X+s.nx,hy=Y+s.ny;blitRot(c,hp,10,13,hx,hy,Math.abs(la)>.5||Math.abs(ha)>.42?la+p[2]:0)}
if(gunT){const G=gunT.G;blitRot(c,G.c,G.gx,G.gy,gunT.x,gunT.y,gunT.a);arm(shF,0,0,0,gunT.hand)}
else if(cw!==null)arm(shF,0,0,0,hnd(shF,cs,-cc2));else if(guard)arm(shF,0,0,0,[X+shF[0]+5,Y+shF[1]-1+Math.sin(t*7+(o.ox||0))*.7]);else{const h=arm(shF,p[7],p[8],0);if(opt.knife&&!lying){const K2=opt.knife;blitRot(c,K2.c,K2.gx,K2.gy,h[0],h[1]+1,bladeA(o));R(c,Math.round(h[0])-1,Math.round(h[1]),2,2,S[1])}}
const sx=Math.round(o.x-camX),sy=Math.round(o.y-camY)-(opt.lift||0);
if(!opt.noShadow&&(o.ground||lying)&&!o.climb){g.globalAlpha=(opt.a??1)*.3;R(g,sx-(lying?15:7),sy-1,lying?30:14,2,'#000');}
g.globalAlpha=opt.a??1;g.save();g.translate(sx,sy);if(f<0)g.scale(-1,1);if(opt.rot){g.translate(0,-14);g.rotate(opt.rot);g.translate(0,14)}g.drawImage(RB,-ROX,-ROY);g.restore();g.globalAlpha=1;
if(gunT&&!opt.rot){const mz=[gunT.G.mx-gunT.G.gx,gunT.G.my-gunT.G.gy],lz=gunT.G.lx!==undefined?[gunT.G.lx-gunT.G.gx,gunT.G.ly-gunT.G.gy]:null,ca=Math.cos(gunT.a),sa=Math.sin(gunT.a),W=q=>({x:o.x+f*(gunT.x-ROX+q[0]*ca-q[1]*sa),y:o.y-(opt.lift||0)+gunT.y-ROY+q[0]*sa+q[1]*ca});o.mzp=W(mz);o.lzp=lz?W(lz):null}else{o.mzp=null;o.lzp=null}}
//@ bloodPool 1o1mcuv
function bloodPool(o,tt,a){if(tt<=.6)return;const sx=Math.round(o.x-camX),sy=Math.round(o.y-camY),r=Math.min(20,4+(tt-.6)*2.4)|0;g.globalAlpha=.8*a;for(let dy=-1;dy<=1;dy++){const hw=Math.round(r*Math.sqrt(1-(dy/1.7)**2));R(g,sx-o.face*6-hw,sy-1+dy,hw*2+1,1,dy<0?'#7a1010':'#5a0808')}g.globalAlpha=1}
//@ thudCheck w16jn2
function thudCheck(o,tt,at){if(tt>=at&&!o.thud){o.thud=1;puff(o.x-o.face*8,o.y-2,9,'#8a88a0',55)}}
//@ stars 1url9sk
function stars(o){for(let i=0;i<3;i++){const a=t*4+i*2.1;R(g,Math.round(o.x-camX-o.face*9+Math.cos(a)*7),Math.round(o.y-camY-22+Math.sin(a)*2),2,2,i?'#38e8ff':'#ff4cc0')}}
//@ drawPlayer 1mi5n41
function drawPlayer(){if(pl.plane||pl.car||(pl.wk||pl.ej)&&!DRW)return;const dying=pl.dying>0,ko=pl.ko>0;
if(dying){const tt=2.2-pl.dying;bloodPool(pl,tt,1);drawRig(pl,MYL,{noArm:1});thudCheck(pl,tt,.4);return}
if(pl.hurt>0&&(t*20|0)%2){easePose(pl);return}
if(pl.swim&&!ko){drawSwimmer();return}if(pl.glide&&!ko)drawJetpack();
{const kn=holdsKnife(),no=pl.wk||pl.ej||pl.detained;drawRig(pl,MYL,{gun:no||kn?null:heldGun(pl,pl.grid),knife:kn&&!no?gunSpec(pl.grid):null})};if(ko){thudCheck(pl,2-pl.ko,.3);stars(pl)}}
//@ drawSwimmer 1mksj6a
function drawSwimmer(){const u=pl.sph??1;pl.swA=pl.sidle?.5+.25*Math.sin(t*3.2):u<.18?1-u/.18:Math.min(1,(u-.18)/.6)**.7;const f=pl.sface||pl.face||1,ang=pl.sa??-Math.PI/2,a2=(f>0?ang:Math.PI-ang)+Math.PI/2,fc=pl.face;pl.face=f;drawRig(pl,MYL,{noShadow:1,rot:a2,lift:-7});pl.face=fc}
