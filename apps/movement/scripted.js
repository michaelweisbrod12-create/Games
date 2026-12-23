// For story scenes: a swaying deck, a camera that follows a list of shots, and taking the controls away. Keep the "//@" lines as they are.
// The deck of a moving airship. on = how rough (0 = off, 1 = in battle), a = tilt in radians, right side down is positive, hv = up and down in pixels
//@ SWAY 1a3bgab
const SWAY={on:0,a:0,v:0,hv:0,hw:0,wind:0};
//@ swayTick 1cfk1ez
function swayTick(dt){const S=SWAY;if(!S.on){S.a=S.v=S.hv=S.hw=0;return}
const to=(Math.sin(t*.55)*.045+Math.sin(t*1.27+1)*.02)*S.on;S.v+=((to-S.a)*26-S.v*3.2)*dt;S.a=clamp(S.a+S.v*dt,-.22,.22);
const h=Math.sin(t*.8)*3*S.on;S.hw+=((h-S.hv)*30-S.hw*4)*dt;S.hv+=S.hw*dt;
if(pl.climb||pl.plane||pl.car||pl.ko>0)return;
if(pl.ground){const s=S.a*(pl.duck?60:210);if(Math.abs(S.a)>.05)moveX(s*dt)}else if(!pl.glide)moveX(-S.wind*dt)}
//@/
// The ship is hit: dir -1 or 1 is the side that drops, f = force from 0 to 1. A hard hit lifts you off your feet, unless you crouch.
//@ swayHit 40dbnk
function swayHit(dir,f){SWAY.v+=dir*f*1.1;SWAY.hw+=f*60;SHK=Math.max(SHK,f*.6);if(pl.ground&&!pl.climb&&!pl.duck&&f>.6){pl.vy=-110*f;pl.ground=false;pl.land=.2}}
//@/
// Somebody else decides how you move. face = -1 or 1 fixes where you look, duck = kept low.
// k: grab = held from behind, bound = tied up, lock = no control, kick = thrown off
//@ TIED 1gf5fxr
const TIED={k:null,t:0,by:null,dir:1,pull:0,fight:0,last:0,duck:0,face:0};
//@ tieTo kfcuk9
function tieTo(k,o={}){Object.assign(TIED,{k,t:0,by:null,dir:1,pull:0,fight:0,last:0,duck:0,face:0},o);if(k){pl.climb=pl.glide=false;pl.jk=pl.slide=pl.ads=0;pl.ga=pl.nk=null;if(k!=='bound')pl.vx=0}if(k==='kick'){pl.vy=-150;pl.ground=false}}
//@/
// Takes the keys and gives back what is left of them. pull = pixels per second the holder drags you, fight = how hard you struggle, 0 to 1
//@ tieCtl hlq6zb
function tieCtl(dt,c){const G=TIED;if(!G.k)return c;G.t+=dt;const ix=Math.sign(c.ix),n={};for(const k in c)n[k]=false;n.ix=0;n.duck=!!G.duck;if(G.face)pl.face=G.face;
if(G.k==='bound')n.ix=ix*.32;
else if(G.k==='kick')n.ix=G.dir*1.7;
else if(G.k==='grab'){if(ix&&ix!==G.last){G.fight=Math.min(1,G.fight+.22);pl.tug=ix}G.last=ix;G.fight=Math.max(0,G.fight-dt*.9);
moveX((G.dir*G.pull*(1-.7*G.fight)+(pl.tug||0)*G.fight*Math.sin(t*22)*24)*dt);const b=G.by;if(b){b.x=pl.x+G.dir*(11+Math.sin(t*9)*G.fight*1.5);b.y=pl.y;b.dz=pl.dz;b.face=-G.dir}}
return n}
//@/
// A list of camera shots, played in order. One shot: {x,y,z,d,hold}: go to x,y (numbers, or functions for something that moves) in d seconds,
// then wait hold seconds. z = zoom, below 1 is closer. back:1 returns to the player. line:1 = even speed, else it starts and stops softly.
//@ PAN 1qkiwvt
const PAN={L:null,i:0,t:0,from:null,z0:1};
//@ panTo 195nsy8
function panTo(L){if(!PAN.L)PAN.z0=zoom;PAN.L=L;PAN.i=PAN.t=0;PAN.from=null}
//@ panCam 1vv3q0i
function panCam(dt){const C=PAN;if(!C.L)return;const q=C.L[C.i],v=f=>typeof f==='function'?f():f,me={x:pl.x+(pl.cox||0)*C.z0,y:pl.y-20-VH*C.z0*.05,z:C.z0};
const f=C.from??=C.now||{x:camX+VWz/2,y:camY+VHz/2,z:zoom};C.t+=dt;const a=q.back?me:{x:v(q.x)??f.x,y:v(q.y)??f.y,z:v(q.z)??f.z};
let k=q.d?clamp(C.t/q.d,0,1):1;if(!q.line)k=k*k*(3-2*k);
// moving and zooming at once: the place you zoom to stays put on the screen
const z=f.z*Math.pow(a.z/f.z,k),w=Math.abs(a.z/f.z-1)>.02?(f.z-z)/(f.z-a.z):k;C.now={x:f.x+(a.x-f.x)*w,y:f.y+(a.y-f.y)*w,z};
zoom=z;VWz=Math.ceil(VW*z);VHz=Math.ceil(VH*z);const s=SHK>0?14*SHK*z:0;camX=Math.round(C.now.x-VW*z/2+(Math.random()-.5)*s);camY=Math.round(C.now.y-VH*z/2+(Math.random()-.5)*s);
if(C.t>=(q.d||0)+(q.hold||0)){C.i++;C.t=0;C.from=null;if(C.i>=C.L.length){C.L=null;C.now=null}}}
