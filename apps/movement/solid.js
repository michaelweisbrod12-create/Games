// Bumping into walls, landing on floors, roofs, platforms and stairs. Keep the "//@" lines as they are.
//@ STORY 17v1hv2
const STORY=5*T;
//@ fallLand 149socd
function fallLand(h){if(h<=STORY||pl.dying>0||pl.plane)return;const st=h/STORY;
if(st>=4){pl.hp=0;pl.ko=0;pl.cover=null;pl.glide=false;pl.dying=2.2;pl.thud=0;dropDebris(pl,null,pl.grid,2.2);for(let i=0;i<10;i++)bleed(pl);puff(pl.x,pl.y-1,12,'#a89c88',70);msg='FELL '+st.toFixed(1)+' STORIES';msgT=2.4;return}
const d=Math.max(5,Math.round((MAXHP-10)*Math.pow((st-1)/3,1.4)*(1-.7*(ARMD[GEAR.boots]||0))));pl.hp=Math.max(1,pl.hp-d);pl.hurt=.4;pl.limp=10;pl.vx*=.2;puff(pl.x,pl.y-1,8,'#a89c88',55);
TX.push({x:pl.x+6,y:pl.y-39,s:'-'+d,l:.8,c:'#ff7060'});TX.push({x:pl.x,y:pl.y-50,s:'OUCH! LIMPING',l:1.2,c:'#e0a060'})}
//@ hits ylo4nz
function hits(x,y){if(SM())return false;const x0=Math.floor((x-5)/T),x1=Math.floor((x+4.99)/T),y0=Math.floor((y-30)/T),y1=Math.floor((y-.01)/T);for(let ty=y0;ty<=y1;ty++)for(let tx=x0;tx<=x1;tx++)if(tileAt(tx,ty)===1)return true;return false}
//@ moveX 1iqy92t
function moveX(dx){const n=Math.ceil(Math.abs(dx)/3)||1,s=dx/n;for(let i=0;i<n;i++){if(hits(pl.x+s,pl.y)){const ny=Math.round(pl.y/T)*T-T;if(pl.ground&&!pl.climb&&!inside&&!hits(pl.x+s,ny)&&!hits(pl.x,ny)){pl.y=ny;pl.stepT=.08}else{pl.vx=0;return}}pl.x+=s}}
//@ moveY ua560z
function moveY(dy,down){const n=Math.ceil(Math.abs(dy)/3)||1,s=dy/n;for(let i=0;i<n;i++){const ny=pl.y+s;
if(hits(pl.x,ny)){if(s>0){pl.y=Math.floor((ny-.01)/T)*T;pl.ground=true}pl.vy=0;return}
if(s>0&&!pl.climb&&!down){let land=null;for(const y of surfaces(pl.x))if(pl.y<=y+.5&&ny>=y&&(land===null||y<land))land=y;if(land!==null){pl.y=land;pl.vy=0;pl.ground=true;return}const r0=Math.floor((pl.y-.01)/T),r1=Math.floor((ny-.01)/T);if(r1>r0&&tAt(pl.x,r1*T+1)===4&&tAt(pl.x,r1*T-1)!==4){pl.y=r1*T;pl.vy=0;pl.ground=true;return}}
pl.y=ny}}
//@ roofY 1eembxj
function roofY(b,x){const X=b.x*T,W=b.w*T,Y=b.top*T;if(x<X-5||x>X+W+5)return null;const st=b.style;
if(st==='pitch'||st==='spire'){const h=st==='spire'?70:Math.min(46,W*.35|0);return Math.round(Y-1-Math.max(0,h*(1-Math.abs(x-(X+W/2))/(W/2+5))))}
if(st==='mansard')return Math.abs(x-(X+W/2))<W/2-6?Y-20:Y-1;if(st==='flat')return Y-7;if(st==='church')return(x<X+4*T||x>X+W-4*T)?Y-5*T-2:Y-6;return Y}
//@ surfaces 1nycgo
function surfaces(x){const out=[];if(inside)return out;{const o=boxUnder();if(o)out.push(GY*T-o.h)}for(const b of B){const y=roofY(b,x);if(y!==null)out.push(y)}for(const p of PLAT)if(x>=p.x0&&x<=p.x1)out.push(p.y);{const sy=stairY(x,pl.dz);if(sy!==null)out.push(sy);const sd=shipDeck(x);if(sd!==null)out.push(sd)}if((plane.float&&plane.ground||PT().opt.hov&&waterAtX(plane.x))&&!pl.plane&&!plane.sink&&!plane.dead){const d=plane.dir;if(x>=plane.x+(d>0?-15:-22)&&x<=plane.x+(d>0?22:15))out.push(plane.y-17)}return out}
//@ onPlatform 1haaz3o
function onPlatform(){if(HR())return pl.y>=hrGnd(pl.x)-1.5;if(!inside&&!pl.climb&&pl.vy>=0){const sy=stairY(pl.x,pl.dz);if(sy!==null&&sy>=pl.y-4&&sy<=pl.y+2.5){pl.y=sy;pl.vy=0;return true}}if(hits(pl.x,pl.y+1))return true;if(!pl.down&&pl.vy>=0&&!pl.climb){for(const y of surfaces(pl.x))if(y>=pl.y-3&&y<=pl.y+1.5){pl.y=y;return true}}return tAt(pl.x,pl.y+1)===4&&tAt(pl.x,pl.y-1)!==4}
//@ stairY 1t7zekp
function stairY(x,d=0){d=Math.min(d||0,STD);for(const s of STAIRS){const u=s.up?x-STX*d-s.x0:s.x1-(x+STX*d);if(u>=-6&&u<=STW+1+STX*d)return Math.max(s.y0,s.y1)-16*clamp((u+6)/(STW-3-STX*d),0,1)}return null}
