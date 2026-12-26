// What the upgrades do: to the numbers of the guns, to shots, to hits. New, not in the demo yet. Keep the "//@" lines as they are.
// All upgrades taken together, and the numbers the guns had before
//@ UPS new
let UPS=null;
//@ UPW new
const UPW={};
// Puts the upgrades into the guns. Call it at the start and after every change. Tiers and attachments still count on top.
//@ upFit new
function upFit(){const s={dmg:1,rate:1,mag:1,load:1,err:1,take:1,size:1,run:1,hp:0,shots:0,boom:0,heal:0,burst:0,poison:0,cold:0,stun:0,refill:0,grow:0,home:0,bounce:0,trick:0,bank:0,fast:1,life:0,late:0,nerve:0,rush:0,clean:0,leech:0};for(const k of UPL)UPG.find(u=>u.id===k).f(s);
s.size=clamp(s.size,.5,1.35);s.run=clamp(s.run,.6,1.6);s.take=Math.max(.25,s.take);s.hp=Math.max(-.6,s.hp);
for(const id in WEAP){const w=WEAP[id];if(!w.mag)continue;const b=UPW[id]??={dmg:w.dmg,cd:w.cd,mag:w.mag,reload:w.reload,acc:w.acc||0,bloom:w.bloom||0,maxB:w.maxB||0,base:w.base||0,pellets:w.pellets||1,speed:w.speed};
w.dmg=b.dmg*s.dmg;w.cd=Math.max(.04,b.cd/s.rate*(s.burst?2.6:1));w.mag=Math.max(1,Math.round(b.mag*s.mag));w.reload=Math.max(.25,b.reload*s.load);w.acc=b.acc*s.err;w.bloom=b.bloom*s.err;w.maxB=b.maxB*s.err;w.base=b.base*s.err+(s.shots?.03:0);w.pellets=b.pellets+s.shots;w.speed=w.scope?b.speed:Math.max(b.speed,Math.min(1400,b.speed*s.fast))}
UPS=s}
// The most health you can have, and the health you start with
//@ upMax new
const upMax=()=>Math.round(MAXHP*(1+(UPS?UPS.hp:0)));
// Before the trigger is looked at: a burst goes on by itself
//@ upFire new
function upFire(fire){if(!(pl.upB>0))return fire;const c=HB[sel];if(c!==pl.upG||pl.reloading>0||c.jam||magOf(c)<=0||pl.dying>0){pl.upB=0;return fire}return true}
// How well you are guarded and how fast you are right now
//@ upGuard new
const upGuard=()=>UPS.take*(pl.upHot>0?1-UPS.nerve:1)*(UPS.clean&&pl.hp>upMax()*.9?UPS.clean:1);
//@ upRun new
const upRun=()=>UPS.run*(pl.upHot>0?1+UPS.rush:1);
// Takes the place of hurtPlayer, whose old body is then called hurtNow: less damage, damage that comes late (pl.upLate), the second life
//@ upHurt new
function upHurt(z='body',base=10){if(pl.dying>0)return;if(UPS.late){const h=pl.hp;pl.hp=1e6;hurtNow(z,base*upGuard());pl.upLate=(pl.upLate||0)+1e6-pl.hp;pl.upLR=pl.upLate/UPS.late;pl.hp=h}else{hurtNow(z,base*upGuard());upRise()}}
//@ upRise new
function upRise(){if(!(pl.dying>0)||!UPS.life||pl.upLife>0)return;pl.dying=0;pl.ko=0;pl.upLate=0;pl.hp=Math.round(upMax()/2);pl.upLife=UPS.life;msg='SECOND LIFE';msgT=1.6;puff(pl.x,pl.y-16,14,'#ffd040',90);LGT.push({x:pl.x,y:pl.y-16,r:70,c:'#ffb040',l:.4,m:.4})}
// After the trigger: n = how many shots were in the air before. A shot was fired if sinceShot is 0
//@ UPB new
const UPB=[];
//@ upShots new
function upShots(n){if(pl.sinceShot!==0||!isGun(HB[sel]))return;if(UPS.burst){if(pl.upB>0)pl.upB--;else{pl.upB=UPS.burst-1;pl.upG=HB[sel]}if(pl.upB>0)cd=.06}
if(UPS.boom||UPS.grow||UPS.home||UPS.bounce)for(const b of BUL.slice(n)){b.d1=b.dmg;b.way=0;b.bn=UPS.bounce;UPB.push(b)}}
// The nearest enemy a shot can turn to, at most w radians off its way (3.2 = any), with nothing in between. Bystanders are left alone
//@ upAim new
function upAim(x,y,a,w){let o=null,m=260;for(const c of [...COPS,...CG]){if(c.dead||!c.hostile)continue;const X=c.x-x,Y=c.y-18-y,d=Math.hypot(X,Y);if(d>=m||Math.abs(upTurn(a,Math.atan2(Y,X)))>w)continue;let wall=false;for(let i=1;i<8;i++)if(tAt(x+X*i/8,y+Y*i/8)===1)wall=true;if(!wall){m=d;o=c}}return o&&Math.atan2(o.y-18-y,o.x-x)}
//@ upTurn new
const upTurn=(a,b)=>((b-a)%(Math.PI*2)+Math.PI*3)%(Math.PI*2)-Math.PI;
// After the shots have moved: they grow, turn, bounce and explode. Then what goes on by itself: poison, late damage, leech
//@ upTick new
function upTick(dt){for(let i=UPB.length-1;i>=0;i--){const b=UPB[i],v=Math.hypot(b.vx,b.vy);if(BUL.includes(b)){if(b.uw)continue;b.way+=v*dt*BSP;if(UPS.grow)b.dmg=b.d1*(1+UPS.grow*Math.min(1,b.way/320));
if(UPS.home){const a=Math.atan2(b.vy,b.vx),q=upAim(b.x,b.y,a,.6);if(q!==null){const k=a+clamp(upTurn(a,q),-6*dt,6*dt);b.vx=Math.cos(k)*v;b.vy=Math.sin(k)*v}}continue}
if(b.l>0&&UPS.boom)upBoom(b);if(b.l>0&&!b.hc&&b.bn>0&&!b.uw&&tAt(b.x,b.y)===1){upBounce(b,v);continue}UPB.splice(i,1)}
pl.upHot=Math.max(0,(pl.upHot||0)-dt);pl.upLife=Math.max(0,(pl.upLife||0)-dt);
for(const c of [...COPS,...CG,...CIV]){if(c.dead)continue;if(c.upV>0){const d=Math.min(c.upV,c.upR*dt);c.upV-=d;upWear(c,d);if(Math.random()<dt*8)P.push({x:c.x+(Math.random()-.5)*8,y:c.y-10-Math.random()*18,vx:0,vy:-14,g:0,l:.5,m:.5,s0:1,s1:2,c:'#5cf07a',a:.9})}
if(UPS.leech&&c.hostile&&!c.dead&&!(pl.dying>0)&&Math.hypot(c.x-pl.x,c.y-pl.y)<64){upWear(c,UPS.leech*dt);pl.hp=Math.max(pl.hp,Math.min(upMax(),pl.hp+UPS.leech*dt))}}
if(pl.dying>0)pl.upLate=0;else if(pl.upLate>0){const d=Math.min(pl.upLate,(pl.upLR||99)*dt);pl.upLate-=d;pl.hp-=d;if(pl.hp<=0){pl.upLate=0;pl.hp=.01;hurtNow('body',50);upRise()}}}
// Damage without a shot. The last bit goes through hitCop, so that everything around a defeat happens as always
//@ upWear new
function upWear(c,d){if(c.hp-d>0)c.hp-=d;else{c.upV=0;hitCop(c,{x:c.x,y:c.y-18,dmg:Math.max(1,c.hp+1),vx:c.face*-60,vy:0,upN:1},0)}}
// Back out of the wall and off it, flatter or steeper as it came in
//@ upBounce new
function upBounce(b,v){const ux=b.vx/v,uy=b.vy/v;let x=b.x,y=b.y,n=0;while(n++<20&&tAt(x,y)===1){x-=ux;y-=uy}if(n>20)return;const sx=tAt(x+ux*1.5,y)===1,sy=tAt(x,y+uy*1.5)===1;if(sx||!sy)b.vx=-b.vx;if(sy||!sx)b.vy=-b.vy;b.x=x;b.y=y;b.bn--;b.d1*=1+UPS.trick;b.dmg=b.d1*(1+UPS.grow*Math.min(1,b.way/320));b.l=Math.max(b.l,.3);
if(UPS.bank){const q=upAim(x,y,0,3.2);if(q!==null){b.vx=Math.cos(q)*v;b.vy=Math.sin(q)*v}}BUL.push(b)}
// Everybody near takes 60% of the shot, less further away, not through walls. You take half of that. Whoever was hit directly has had enough
//@ upBoom new
function upBoom(b){const r=UPS.boom+8,x=b.x,y=b.y,hit=(o,h)=>{const X=o.x,Y=o.y-h,d=Math.hypot(X-x,Y-y);if(d>r)return 0;for(let i=1;i<6;i++)if(tAt(x+(X-x)*i/6-Math.sign(b.vx)*2,y+(Y-y)*i/6-2)===1)return 0;return b.dmg*.6*(1-.6*d/r)};
puff(x,y,8,'#6a6478',70);sparks(x,y);LGT.push({x,y,r:UPS.boom*1.7,c:'#ff8a30',l:.2,m:.2});SHK=Math.max(SHK,.1);
for(const c of [...COPS,...CG,...CIV]){if(c.dead||c===b.hc)continue;const d=hit(c,16);if(d)hitCop(c,{x:c.x,y:c.y-16,dmg:d,vx:Math.sign(c.x-x)*300,vy:-60},0)}
const d=hit(pl,16*UPS.size);if(d&&!(pl.dying>0))hurtPlayer('body',d*.5)}
// Somebody was hit by you for dm damage, by the shot b
//@ upHit new
function upHit(c,b,dm){b.hc=c;if(b.upN)return;pl.upHot=3;if(UPS.poison){c.upV=(c.upV||0)+dm*UPS.poison;c.upR=c.upV/3}if(UPS.cold)c.slow=Math.max(c.slow||0,UPS.cold);if(c.hp>0&&Math.random()<UPS.stun){c.ko=Math.max(c.ko||0,1.2);c.thud=0}if(UPS.heal&&pl.hp>0&&!(pl.dying>0))pl.hp=Math.max(pl.hp,Math.min(upMax(),pl.hp+dm*UPS.heal))}
// Somebody was beaten. Bystanders do not count
//@ upKill new
function upKill(c){const q=HB[sel];if(UPS.refill&&isGun(q)){q.mag=magCap(q);pl.reloading=0}if(c.civ||!upLeft().length)return;UPX++;if(UPX>=upNeed()){UPX=0;UPP++;TX.push({x:pl.x,y:pl.y-50,s:'UPGRADE!',l:1.4,c:'#ffd040'})}saveUp()}
