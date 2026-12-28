// Light on the ground: rays that stop at cars, people and crates. Keep the "//@" lines as they are.
//@ GRC 1kz86pi
const GRC=[];
//@ groundScene 10vrjz4
function groundScene(){GRC.length=0;const put=(o,x,l,hx,hl)=>GRC.push({o,x0:x-hx,x1:x+hx,l0:l-hl,l1:l+hl}),x0=camX-220,x1=camX+VWz+220;
if(hasRoad(curSec))for(const c of [...allCars(),...(curSec===12?lotCars():[])]){if(c.x<x0||c.x>x1)continue;const y=c.yw??(c.me&&pl.trn?pl.trn.yaw:c.perp>.08?90*c.perp:0),a=y*Math.PI/180,co=Math.abs(Math.cos(a)),si=Math.abs(Math.sin(a)),k=c.k||1;put(c,c.x,c.ly,(26*co+11*si)*k,(26*si+11*co)*XIN*k)}
if(TRK&&hasRoad(curSec))put(TRK,TRK.x,TRK.ly,30,3);for(const q of PPL)if(q.g)put(q.o,q.x,q.l,q.flat?13:3.4,1.1);
if(curSec===0||curSec>2)for(const o of OBS)if(o.x1>x0&&o.x0<x1)GRC.push({o,obs:1,x0:o.x0,x1:o.x1,l0:o.dz-KD[o.k][0]-DZM,l1:o.dz-DZM})}
//@ gRay jm61ez
function gRay(ox,ol,c,s,R,L){let d=R,o=null;for(const q of L){let a=0,b=d;if(Math.abs(c)<1e-6){if(ox<q.x0||ox>q.x1)continue}else{const u=(q.x0-ox)/c,v=(q.x1-ox)/c;a=Math.max(a,Math.min(u,v));b=Math.min(b,Math.max(u,v))}if(Math.abs(s)<1e-6){if(ol<q.l0||ol>q.l1)continue}else{const u=(q.l0-ol)/s,v=(q.l1-ol)/s;a=Math.max(a,Math.min(u,v));b=Math.min(b,Math.max(u,v))}if(a<=b&&a<d){d=a;o=q}}return{d,o}}
//@ gFan 1s3tpey
function gFan(ox,ol,a0,a1,R,n,skip){const c0=(a0+a1)/2,L=GRC.filter(q=>q.o!==skip&&q.x1>ox-R&&q.x0<ox+R&&q.l1>ol-R*XIN&&q.l0<ol+R*XIN&&!(ox>q.x0&&ox<q.x1&&ol>q.l0&&ol<q.l1)),A=[];for(let i=0;i<=n;i++)A.push(a0+(a1-a0)*i/n);
for(const q of L)for(const x of [q.x0,q.x1])for(const l of [q.l0,q.l1]){let a=Math.atan2((l-ol)/XIN,x-ox);while(a<c0-Math.PI)a+=2*Math.PI;while(a>c0+Math.PI)a-=2*Math.PI;for(const e of [-.004,.004])if(a+e>a0&&a+e<a1)A.push(a+e)}
A.sort((x,y)=>x-y);return A.map(a=>{const c=Math.cos(a),s=Math.sin(a)*XIN,r=gRay(ox,ol,c,s,R,L);if(s<0&&ol+s*r.d<-DZM-.5){r.d=Math.max(0,(-DZM-.5-ol)/s);r.o=null}return{a,c,s,d:r.d,o:r.o}})}
//@ LGR xs16ji
const LGR=new Map();
//@ fallOff 1rm1gi0
function fallOff(col,k){const id=k+col;let q=LGR.get(id);if(q)return q;q=litg.createRadialGradient(0,0,0,0,0,1);const S=k==='b'?[[0,'ff'],[.12,'d8'],[.35,'82'],[.65,'38'],[.88,'0e'],[1,'00']]:[[0,'ff'],[.12,'d0'],[.3,'84'],[.55,'3c'],[.8,'10'],[1,'00']];for(const [u,a] of S)q.addColorStop(u,col+a);LGR.set(id,q);return q}
//@ gFill olfqeo
function gFill(ox,ol,R,F,col,a,k,full){if(F.length<2||a<=0)return;const Y=RY(ox)+ol-camY,sy=XIN*R;g.save();g.translate(ox-camX,Y);g.scale(R,sy);g.beginPath();if(!full)g.moveTo(0,0);let st=0;for(const r of F){const x=r.c*r.d,y=(RY(ox+x)-RY(ox)+r.s*r.d)/sy;st++||!full?g.lineTo(x/R,y):g.moveTo(x/R,y)}g.closePath();g.fillStyle=fallOff(col,k);g.globalAlpha=Math.min(1,a);g.fill();g.restore();g.globalAlpha=1}
//@ RY 1u2mt8
const RY=x=>roadTop(x);
//@ gPool 1pqa5nd
function gPool(ox,ol,R,col,a,skip){if(LX.on)return;const F=gFan(ox,ol,-Math.PI,Math.PI,R,40,skip);if(!F.some(r=>r.o)){gFill(ox,ol,R,F,col,a,'r',1);return}gFill(ox,ol,R,F.map(r=>r.o?{...r,d:r.s<0?Math.min(R,(-DZM-.5-ol)/r.s):R}:r),col,a*.35,'r',1);gFill(ox,ol,R,F,col,a*.65,'r',1)}
