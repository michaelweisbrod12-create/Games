// On foot, one step: slide, climb, jump, jetpack, walk and run, gravity, landing. A stretch of update in the demo. The function around it is only for this app. Keep the "//@" lines as they are.
function footStep(dt, ix, up, down, jump, run, duck, dnP, usedDoor = false, fire = false) {
//@ update:foot 1t1f9zo
swayTick(dt);pl.down=down;const inWater=tAt(pl.x,pl.y-8)===3;if(inWater&&!pl.plane)fire=false;else pl.swim=0;{const dn=duck&&!pl.duckP;pl.duckP=duck;pl.slideCd=Math.max(0,(pl.slideCd||0)-dt);if(dn&&pl.ground&&!inWater&&!pl.climb&&!pl.cover&&!(pl.limp>0)&&!(pl.slide>0)&&!(pl.slideCd>0)&&run&&Math.abs(pl.vx)>92){pl.slide=.62;pl.slideCd=.9;pl.sdir=Math.sign(pl.vx);puff(pl.x,pl.y-2,6,'#8a88a0',50)}}
if(pl.slide>0){pl.slide-=dt;if(!pl.ground&&pl.vy>60||inWater||pl.climb||pl.cover||pl.ko>0||pl.dying>0||(pl.slide<.5&&Math.abs(pl.vx)<20))pl.slide=0;else if(Math.random()<dt*40)P.push({x:pl.x+pl.sdir*8,y:pl.y-1,vx:-pl.sdir*(30+Math.random()*90),vy:-20-Math.random()*50,g:320,l:.12+Math.random()*.18,m:.3,s0:1,s1:1,c:Math.random()<.5?'#ffd070':'#9ae8ff',a:1,add:1})}
pl.duck=(duck||pl.slide>0)&&pl.ground&&!pl.climb&&!pl.cover&&!inWater;crouchTick();
// ladders
if(!pl.climb&&!usedDoor&&!pl.glide&&!pl.jk){if(up&&tAt(pl.x,pl.y-4)===4||(dnP||down&&!onPave())&&!(pl.u>0)&&tAt(pl.x,pl.y+2)===4){pl.climb=true;pl.x=Math.floor(pl.x/T)*T+8;pl.vx=0;pl.vy=0}}
const jp=jump&&!prevJump;prevJump=jump;
if(pl.climb){pl.vy=((down?1:0)-(up?1:0))*68;pl.vx=0;
if(jp){pl.climb=false;pl.vy=-170;pl.vx=ix*80}
else{moveY(pl.vy*dt,true);
if(pl.vy<0&&tAt(pl.x,pl.y-.5)!==4){pl.y=Math.ceil((pl.y-.5)/T)*T;pl.climb=false;pl.vy=0}
if(tAt(pl.x,pl.y-6)!==4&&tAt(pl.x,pl.y+1)!==4)pl.climb=false;
if(ix&&tAt(pl.x,pl.y-6)!==4)pl.climb=false}}
if(!pl.climb){pl.ground=onPlatform();
if(pl.ground||inWater)pl.fuel=Math.min(FUEL,(pl.fuel??FUEL)+dt*1.2);
const inAl=pl.u>0||pl.nk||pl.aw||pl.ga||pl.gw>0;if(inAl&&pl.glide)pl.glide=false;
if(jp&&!pl.ground&&!inWater&&!(pl.ko>0)&&!(pl.dying>0)){if(inAl){msg='Too narrow for the jetpack. Take off on the street';msgT=1.8}else if(pl.glide)pl.glide=false;else{pl.glide=true;puff(pl.x,pl.y-18,6,'#e8dcc0',50)}}
if(pl.glide&&(pl.ground||inWater||pl.dying>0||pl.ko>0))pl.glide=false;
if(pl.glide){// W A S D pick the way, no key hovers; the mouse only aims the gun
const jy=(down?1:0)-(up?1:0),jn=ix&&jy?.75:1,d=jetDir(ix,jy,dt);if((pl.fuel??FUEL)>0){if(!SET.dev)pl.fuel=Math.max(0,(pl.fuel??FUEL)-dt*(ix||jy<0?1:.5));pl.vx+=ix*jn*560*dt;if(jy)pl.vy+=jy*jn*(jy<0?430:330)*dt;const dr=Math.exp(-1.4*dt);pl.vx*=ix?dr:Math.exp(-2.6*dt);pl.vy*=jy?dr:Math.exp(-4*dt);if(!jy)pl.vy+=Math.sin(t*4)*12*dt;
const ex=pl.x-pl.face*8,ey=pl.y-11;jetSparks(ex,ey,d+Math.PI,pl.vx,pl.vy,Math.random()<dt*70?1:0);
if(pl.fuel<=0){puff(ex,ey,10,'#5a5a78',40);for(let i=0;i<3;i++)jetSparks(ex,ey,d+Math.PI,pl.vx,pl.vy,4)}}
else{pl.vy+=170*dt;pl.vy=Math.min(pl.vy,55);pl.vx+=(ix*150-pl.vx)*Math.min(1,dt*1.6)}
const spd=Math.hypot(pl.vx,pl.vy);if(spd>290){pl.vx*=290/spd;pl.vy*=290/spd}if(pl.y<-SKYUP+40&&pl.vy<0)pl.vy=0}
else if(inWater){swimStep(dt,ix,(down?1:0)-((up||jump)?1:0),jp)}
else{const lp=pl.limp>0,sp=(pl.duck?34:run&&!lp?128:78)*(1-.45*(pl.ads||0))*(pl.slow>0?.3:1)*(lp?(Math.sin(pl.walk)>0?.62:.22):1);if(pl.slide>0)pl.vx=pl.sdir*(70+190*Math.pow(clamp(pl.slide/.62,0,1),1.3));else pl.vx+=(ix*sp*(inWater?.6:1)-pl.vx)*Math.min(1,dt*14);
if(jp&&(pl.ground||inWater)&&pl.slide>0)pl.slide=0;if(jp&&(pl.ground||inWater))pl.vy=inWater?-150:pl.limp>0?-160:-238;
pl.vy+=(inWater?140:640)*dt;pl.vy=Math.min(pl.vy,inWater?55:420)}
const wasG=pl.ground,pvy=pl.vy;if(HR())hrMove(dt);else{moveX(pl.vx*dt);pl.ground=false;moveY(pl.vy*dt,down)}if(!wasG&&pl.ground&&pvy>200){pl.land=.13;puff(pl.x,pl.y-1,5,'#a89c88',40)}if(!pl.ground&&!HR())pl.ground=onPlatform()&&pl.vy>=0
if(pl.ground&&!wasG&&pl.fallY!=null)fallLand(pl.y-pl.fallY);if(pl.ground||pl.glide||tAt(pl.x,pl.y-8)===3||pl.dying>0)pl.fallY=pl.y;else pl.fallY=Math.min(pl.fallY??pl.y,pl.y)}
if(pl.climb||pl.plane)pl.fallY=pl.y;
pl.x=clamp(pl.x,curSec>2?(SEC[curSec].x0+(curSec===3?6:1))*T:8,(curSec>2?SEC[curSec].x1:OW)*T-8);pl.y=Math.min(pl.y,(MH-1)*T);airWalk();
pl.moving=!!pl.dr||Math.abs(pl.vx)>8||(pl.climb&&pl.vy!==0);if(pl.moving)pl.walk+=dt*(pl.climb?9:clamp(Math.abs(pl.vx)*.17,5,21)*(Math.sign(pl.vx)*pl.face||1));depthTick(dt,ix,up,down,dnP);pl.kick=Math.max(0,(pl.kick||0)-dt*10);
//@/
}
