// What the upgrades do: to the numbers of the guns, to shots, to hits. New, not in the demo yet. Keep the "//@" lines as they are.
// All upgrades taken together, and the numbers the guns had before
//@ UPS new
let UPS=null;
//@ UPW new
const UPW={};
// Puts the upgrades into the guns. Call it at the start and after every change. Tiers and attachments still count on top.
//@ upFit new
function upFit(){const s={dmg:1,rate:1,mag:1,load:1,err:1,take:1,size:1,run:1,hp:0,shots:0,boom:0,heal:0,burst:0};for(const k of UPL)UPG.find(u=>u.id===k).f(s);
s.size=clamp(s.size,.5,1.35);s.run=clamp(s.run,.6,1.6);s.take=Math.max(.25,s.take);s.hp=Math.max(-.6,s.hp);
for(const id in WEAP){const w=WEAP[id];if(!w.mag)continue;const b=UPW[id]??={dmg:w.dmg,cd:w.cd,mag:w.mag,reload:w.reload,acc:w.acc||0,bloom:w.bloom||0,maxB:w.maxB||0,base:w.base||0,pellets:w.pellets||1};
w.dmg=b.dmg*s.dmg;w.cd=Math.max(.04,b.cd/s.rate*(s.burst?2.6:1));w.mag=Math.max(1,Math.round(b.mag*s.mag));w.reload=Math.max(.25,b.reload*s.load);w.acc=b.acc*s.err;w.bloom=b.bloom*s.err;w.maxB=b.maxB*s.err;w.base=b.base*s.err+(s.shots?.03:0);w.pellets=b.pellets+s.shots}
UPS=s}
// The most health you can have, and the health you start with
//@ upMax new
const upMax=()=>Math.round(MAXHP*(1+(UPS?UPS.hp:0)));
// Before the trigger is looked at: a burst goes on by itself
//@ upFire new
function upFire(fire){if(!(pl.upB>0))return fire;const c=HB[sel];if(c!==pl.upG||pl.reloading>0||c.jam||magOf(c)<=0||pl.dying>0){pl.upB=0;return fire}return true}
// After it: n = how many shots were in the air before. A shot was fired if sinceShot is 0
//@ UPB new
const UPB=[];
//@ upShots new
function upShots(n){if(pl.sinceShot!==0||!isGun(HB[sel]))return;if(UPS.burst){if(pl.upB>0)pl.upB--;else{pl.upB=UPS.burst-1;pl.upG=HB[sel]}if(pl.upB>0)cd=.06}if(UPS.boom)UPB.push(...BUL.slice(n))}
// After the shots have moved: explosive ones that hit something go off where they were
//@ upTick new
function upTick(){for(let i=UPB.length-1;i>=0;i--){const b=UPB[i];if(BUL.includes(b))continue;UPB.splice(i,1);if(b.l>0)upBoom(b)}}
// Everybody near takes 60% of the shot, less further away, not through walls. You take half of that. Whoever was hit directly has had enough
//@ upBoom new
function upBoom(b){const r=UPS.boom+8,x=b.x,y=b.y,hit=(o,h)=>{const X=o.x,Y=o.y-h,d=Math.hypot(X-x,Y-y);if(d>r)return 0;for(let i=1;i<6;i++)if(tAt(x+(X-x)*i/6-Math.sign(b.vx)*2,y+(Y-y)*i/6-2)===1)return 0;return b.dmg*.6*(1-.6*d/r)};
puff(x,y,8,'#6a6478',70);sparks(x,y);LGT.push({x,y,r:UPS.boom*1.7,c:'#ff8a30',l:.2,m:.2});SHK=Math.max(SHK,.1);
for(const c of [...COPS,...CG,...CIV]){if(c.dead||c===b.hc)continue;const d=hit(c,16);if(d)hitCop(c,{x:c.x,y:c.y-16,dmg:d,vx:Math.sign(c.x-x)*300,vy:-60},0)}
const d=hit(pl,16*UPS.size);if(d&&!(pl.dying>0))hurtPlayer('body',d*.5)}
// Somebody was hit by you for dm damage, by the shot b
//@ upHit new
function upHit(c,b,dm){b.hc=c;if(UPS.heal&&pl.hp>0&&!(pl.dying>0))pl.hp=Math.max(pl.hp,Math.min(upMax(),pl.hp+dm*UPS.heal))}
// Somebody was beaten. Bystanders do not count
//@ upKill new
function upKill(c){if(c.civ||!upLeft().length)return;UPX++;if(UPX>=upNeed()){UPX=0;UPP++;TX.push({x:pl.x,y:pl.y-50,s:'UPGRADE!',l:1.4,c:'#ffd040'})}saveUp()}
