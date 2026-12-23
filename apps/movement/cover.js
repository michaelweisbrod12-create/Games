// Crouching behind things. Keep the "//@" lines as they are.
//@ myCover 42ipjh
const myCover=o=>!inside&&pl.x+4>o.x0&&pl.x-4<o.x1&&Math.abs(pl.y-GY*T)<3;
//@ coverObs rsd7is
function coverObs(){if(inside||pl.plane||Math.abs(pl.y-GY*T)>2)return null;let best=null;for(const o of OBS)if(pl.x+3>o.x0&&pl.x-3<o.x1&&(!best||o.h>best.h))best=o;return best}
//@ CPROP 1ilxsx4
const CPROP=[[997*T+2,16],[998*T+4,12],[1005*T+2,16],[1035*T+2,12],[1063*T,30],[1066*T,12]].map(([x,w])=>({x0:x,x1:x+w,h:18}));
//@ CVR 1h956ov
let CVR=[];
//@ coverList 18lpo5c
function coverList(){const L=[];for(const o of CPROP)L.push({o,x0:o.x0,x1:o.x1,by:GY*T,h:o.h});if(!pl.plane&&plane.ground&&!plane.dead&&!plane.sink)L.push({o:plane,x0:plane.x-32,x1:plane.x+26,by:plane.y+PW,h:22});return L}
//@ crouchTick p9umzs
function crouchTick(){const on=pl.duck&&!(pl.slide>0)&&!inside&&!inPal&&!pl.plane&&!pl.car&&!(pl.dying>0)&&!(pl.ko>0);if(!on){pl.dkT=null;CVR=[];return}if(pl.dkT==null)pl.dkT=t;
CVR=coverList().filter(c=>!(c.o.dz>0&&pl.x+3>c.x0&&pl.x-3<c.x1&&pl.dz>c.o.dz-2)&&!(pl.u>0)&&Math.abs(pl.y-c.by)<6&&pl.x+16>c.x0&&pl.x-16<c.x1).map(c=>{const over=pl.x+3>c.x0&&pl.x-3<c.x1,h=Math.max(c.h,27);return{o:c.o,over,x0:over?Math.min(c.x0,pl.x-9):c.x0,x1:over?Math.max(c.x1,pl.x+9):c.x1,y0:c.by-h,y1:c.by+2}})}
//@ crouchBlock ehp6fx
function crouchBlock(a,hy,mx2,my2){const dx=Math.cos(a),dy=Math.sin(a),reach=Math.hypot(mx2-pl.x,my2-hy)+2;for(const c of CVR){if(c.over){let x=pl.x,y=hy;while(inCv(c,x,y)){x+=dx*2;y+=dy*2}if(y>=c.y0)return{x:clamp(mx2,c.x0,c.x1),y:my2}}else for(let d=0;d<=reach;d+=2){const x=pl.x+dx*d,y=hy+dy*d;if(inCv(c,x,y))return{x,y}}}return null}
