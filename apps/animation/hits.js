// What a punch, kick or stab does to the other. Keep the "//@" lines as they are.
//@ meleeAt 11g8tel
function meleeAt(r,down){let best=null;const py=pl.y-(down?6:18);for(const c of [...COPS,...CG,...CIV]){if(c.dead||c.gone||c.wk||c.sec&&c.sec!==curSec)continue;if((c.ko>0)!==!!down)continue;const dx=c.x-pl.x,R0=r+(down?6:0);if(Math.abs(dx)>R0||!down&&Math.abs(dx)>5&&Math.sign(dx)!==pl.face)continue;const top=c.ko>0?c.y-14:c.y-33;if(py<top-6||py>c.y+3||!palVis(c)||Math.abs((c.dz||0)-(pl.dz||0))>10)continue;if(!best||Math.abs(dx)<Math.abs(best.x-pl.x))best=c}return best}
//@ meleeStart 159b0ml
function meleeStart(kn){if(pl.atk||pl.climb||pl.swim)return;const z=aimHgt(),low=meleeAt(20,1),st=meleeAt(kn?40:32,0);let k;
if(low&&(z<0||!st))k=kn?'kst':'stomp';else if(kn)k=z>0?'khi':z<0?'klo':'kmid';else if(z<0)k=pl.duck?'body':'kick';else if(pl.duck&&z>0||pl.ctr>0&&z>0)k='upper';else{pl.cmb=t-(pl.cmT||-9)<.75?(pl.cmb||0)+1:0;k=z>0?(pl.cmb%2?'cross':'jab'):(pl.cmb%2?'cross':'body');pl.hiP=z>0}
pl.cmT=t;startAtk(pl,k);cd=ATK[k].d+(kn?.3:k==='upper'||k==='stomp'?.26:k==='kick'?.24:.1);const g0=k==='kst'||k==='stomp'?low:st;if(g0&&Math.abs((g0.dz||0)-pl.dz)>2&&onWalk())pl.dzA=g0.dz;if(pl.ground&&!pl.duck&&(k==='cross'||k==='kick'||kn))pl.vx+=pl.face*(kn?90:46)}
//@ star 1whxyix
const star=(x,y,f)=>{for(let i=0;i<6;i++)P.push({x,y,vx:f*(30+Math.random()*60),vy:(Math.random()-.5)*80,g:0,l:.18,m:.18,s0:1,s1:1,c:'#fff0c0',a:1,add:1});puff(x,y,2,'#e8e0d0',25)};
//@ landPl 1wul9g4
function landPl(k){const A=ATK[k],dn=k==='stomp'||k==='kst',f=pl.face,hy=pl.y-(k==='kick'||k==='klo'?8:dn?3:pl.hiP&&(k==='jab'||k==='cross')||k==='upper'||k==='khi'?27:18)+(pl.duck&&k==='body'?4:0);if(k==='stomp')puff(pl.x+f*7,pl.y-1,4,'#a89c88',35);if(inside)return;
const c=meleeAt(A.r+3,dn);if(!c){const px=pl.x+f*(A.r-9),o=obsAt(px,hy)||obsAt(px,pl.y-4);if(o){hitObs(o,A.kn?20:10,px,Math.max(hy,GY*T-o.h+2));star(px,hy,-f)}else{const q=onWalk()&&carAt(px,hy+pl.dz,pl.dz);if(q){star(px,hy,-f);if(!q.lot&&q.hp>20)q.hp-=2}}return}
if(A.kn){stab(k,c);return}const hd=k==='upper'||pl.hiP&&(k==='jab'||k==='cross'),ct=pl.ctr>0?.3:0,hx=c.x-f*4;
// [damage, chance to knock down, push]
const [dm,ko,kb]=k==='upper'?[9,.5+ct,130]:k==='kick'?[16,.32+ct*.5,60]:k==='stomp'?[13,1,20]:hd?[4+(pl.cmb>1?1:0),.1+ct+(pl.cmb>1?.08:0),70]:[7,.04,60];
// an officer with his fists up catches some of the straight punches; kicks and uppercuts get through
if(!c.civ&&c.brw>t&&!c.atk&&!ct&&(k==='jab'||k==='cross'||k==='body')&&Math.random()<.34){star(hx,hy,-f);c.kb=f*30;c.cd=Math.min(c.cd||0,.25);TX.push({x:c.x,y:c.y-46,s:'BLOCKED',l:.7,c:'#9fb4ff'});crime(3,24);return}
star(hx,hy,f);const h0=c.hp;if(k==='stomp'){hitCop(c,{x:c.x,y:c.y-6,dmg:dm},0);if(!c.dead)c.ko=Math.max(c.ko,1.3);SHK=Math.max(SHK,.12)}else{hitCop(c,{x:hx,y:hd?c.y-28:k==='kick'?c.y-6:c.y-18,dmg:dm},0);if(!c.dead&&Math.random()<ko){c.ko=2;c.thud=0;TX.push({x:c.x,y:c.y-48,s:k==='kick'?'SWEPT!':k==='upper'?'UPPERCUT!':'KNOCKED DOWN!',l:1.2,c:'#ffd040'})}else if(!c.dead&&k==='kick')TX.push({x:c.x,y:c.y-48,s:'SLOWED',l:.9,c:'#c0b090'})}
c.kb=f*kb;c.cd=Math.max(c.cd||0,k==='upper'?.7:.26);if(k==='upper')SHK=Math.max(SHK,.12);pl.ctr=0;if(c.civ&&!c.dead)civStruck(c)}
//@ stab ia38v8
function stab(k,c){const f=pl.face,hy=k==='khi'?27:k==='klo'?8:k==='kst'?5:18;if(!c.cg&&!c.bandit&&(COPS.some(o=>o!==c&&canSee(o))||CIV.some(v=>v!==c&&!v.dead&&!v.gone&&Math.abs(v.x-c.x)<150)))crime(14,24);
const dm=Math.round((15+Math.random()*20)*(k==='khi'?1.3:k==='klo'?.55:k==='kst'?1.4:1));c.hp-=dm;c.hurt=.15;c.kb=f*(k==='kst'?10:50);pl.ctr=0;TX.push({x:c.x+6,y:c.y-39,s:'-'+dm,l:.8,c:k==='khi'?'#ff6040':'#ffe0a0'});for(let i=0;i<7;i++)P.push({x:c.x-f*3,y:c.y-hy,vx:f*(20+Math.random()*60),vy:-30-Math.random()*50,g:320,l:.5,m:.5,s0:2,s1:2,c:'#a01818',a:1});
if(k==='klo'&&c.hp>0){c.slow=6;if(Math.random()<.35){c.ko=2;c.thud=0;TX.push({x:c.x,y:c.y-48,s:'SWEPT!',l:1.2,c:'#ffd040'})}else TX.push({x:c.x,y:c.y-48,s:'SLOWED',l:.9,c:'#c0b090'})}
if(c.hp<=0){if(!c.cg&&!c.bandit){c.mur=1;c.found=0}c.dead=true;c.dt=0;c.thud=0;c.ko=0;dropDebris(c,null,c.civ?0:(c.hu?WEAP.hunt.grid:c.sn?WEAP.rifle.grid:WEAP.pistol.grid),29);c.hostile=false;c.ang=0}else if(!c.civ){if(!c.cg&&!c.bandit)crime(10,24);c.hostile=true;c.face=pl.x>=c.x?1:-1;c.cd=Math.max(c.cd||0,.6)}
if(c.civ){if(!c.dead)civStruck(c);scareNear(c.x,160,{p:5,f:1})}}
//@ civStruck 1ixfcqc
function civStruck(v){if(v.vendor||v.keeper){v.angry=20;return}if(v.fgt>0){v.fgt=12;return}if(hsh(v.sd2??(v.ox|0),7,183)%100<45){v.fgt=12;v.cd=.8+Math.random()*.7;v.panic=0;v.flee=0;v.sc=null}else scare(v,{p:6,f:1,x:pl.x,q:1});scareNear(v.x,170,{p:5,f:1})}
//@ landNpc xquojx
function landNpc(c,k){if(pl.dying>0||pl.ko>0||pl.ej||pl.car||inside||pl.plane)return;const dx=pl.x-c.x;if(Math.abs(dx)>ATK[k].r+3||Math.abs(pl.y-c.y)>16||Math.abs((c.dz||0)-(pl.dz||0))>12)return;const hy=k==='kick'?8:27;
if(k!=='kick'&&(pl.duck||pl.slide>0)){TX.push({x:pl.x,y:pl.y-34,s:'DUCKED',l:.8,c:'#8ff0ff'});pl.ctr=1.1;c.cd=Math.max(c.cd||0,1);return}
star(pl.x-c.face*4,pl.y-hy,c.face);pl.vx+=c.face*70;hurtPlayer('body',c.civ?15:20);if(k==='kick')pl.slow=Math.max(pl.slow||0,1.6)}
//@ swingAt htk5s5
function swingAt(c){startAtk(c,Math.random()<.74?(Math.random()<.5?'jab':'cross'):'kick',.3+Math.random()*.2);c.cd=.95+Math.random()*1.1}
//@ unarmed v8p9jm
const unarmed=()=>{const h=HB[sel];return !(h&&WEAP[h.id].mag)};
//@ meleeCop rz9258
function meleeCop(c,dx,dt){c.mvx=0;const ad=Math.abs(dx);if(c.atk){c.face=dx>=0?1:-1;c.brw=t+.6;return true}if(PH>=70||c.sw||!unarmed()||GUNT<6||pl.car||pl.plane||pl.ej||ad>200||Math.abs(pl.y-c.y)>14)return false;c.lost=0;c.brw=t+.6;if(c.ko>0)return true;
c.face=dx>=0?1:-1;c.ang=c.face>0?.35:Math.PI-.35;c.cd-=dt;if(ad>21)c.mvx=c.face*(ad>70?96:70);else if(ad<13)c.mvx=-c.face*40;if(ad<27&&c.cd<=0&&!(pl.ko>0)&&Math.abs((c.dz||0)-(pl.dz||0))<10)swingAt(c);return true}
//@ wrest 1v3o7f2
const wrest=o=>{const c=pl.detained;if(!c||o!==pl&&o!==c||pl.dying>0)return null;const q=o===pl?c:pl;return{f:q.x>=o.x?1:-1,d:Math.abs(q.x-o.x),me:o===pl}};
//@ wrestPose 1pepd52
function wrestPose(w){const s=t*8.6+(w.me?0:Math.PI),a=Math.sin(s),b=Math.sin(s*.53+1),tg=(pl.tug||0)*(w.me?1:-1);return[[Math.max(0,a)*.7,.22+a*.2+tg*.3,-.1+b*.1,.62+a*.26,.55+Math.max(0,-a)*.5,-.62+a*.2,.3+Math.max(0,a)*.45,1.35,.3,1.2,.4],26]}
//@ wrestTick iubjmm
function wrestTick(dt){const c=pl.detained;pl.tug=(pl.tug||0)*Math.exp(-6*dt);if(!c)return;const s=Math.sin(t*5.1)*9+Math.sin(t*2.3)*7+(pl.tug||0)*46*Math.sign(c.x-pl.x||1);moveX(s*dt);ZO=dzOf(pl);if(Math.random()<dt*9)P.push({x:(pl.x+c.x)/2+(Math.random()-.5)*18,y:pl.y-1,vx:(Math.random()-.5)*30,vy:-8-Math.random()*12,g:0,l:.45,m:.45,s0:1,s1:4,c:'#8a88a0',a:.4});if(Math.random()<dt*4)P.push({x:pl.x,y:pl.y-30,vx:(Math.random()-.5)*50,vy:-35,g:220,l:.4,m:.4,s0:1,s1:1,c:'#bfe8ff',a:.9});ZO=0}
