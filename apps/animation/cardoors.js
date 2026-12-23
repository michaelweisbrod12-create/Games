// Getting into and out of cars, doors of buildings. Keep the "//@" lines as they are.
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
