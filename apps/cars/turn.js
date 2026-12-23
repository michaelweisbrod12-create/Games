// Turning round: the U-turn and the handbrake turn. Keep the "//@" lines as they are.
//@ utRoom gxksnp
function utRoom(c,k){const y=laneY(k),lo=Math.min(y,c.ly),hi=Math.max(y,c.ly),R=Math.abs(y-c.ly)/XIN/2,d=c.dir;return laneFree({...c,dir:-d,vx:0,self:c},k)&&!allCars().some(o=>{if(o===c||o.ly<lo-5-carHW(o)||o.ly>hi+5+carHW(o))return false;const q=(o.x-c.x)*d;return q>-CARL-carHL(o)-4&&q<R+CARL+carHL(o)+6})}
//@ utLane wve4do
function utLane(c){const two=rdOf(c).two;return(c.dir>0?[c.lane-2,c.lane-3,...(two?[c.lane-1]:[])]:[c.lane+2,c.lane+3,...(two?[c.lane+1]:[])]).find(k=>k>=0&&k<4&&laneDir(k)!==c.dir&&!(two&&(k===0||k===3))&&utRoom(c,k))}
//@ utStart 1tzny8a
function utStart(c,y,hb){if(c.ut)return;if(c.me&&curSec===HWS2){c.dir=c.turn;if(msgT<=0){msg='No turning round on the highway. Take the next exit';msgT=2.4}return}const d0=c.turn,lo=laneY(0)-1,hi=laneY(3)+1,v0=Math.abs(c.vx);if(y===undefined){let s=d0>0?-1:1;if((s<0?c.ly-lo:hi-c.ly)<14)s=-s;y=clamp(c.ly+s*20,lo,hi)}
const s=y<c.ly?-1:1,D=Math.max(8,Math.abs(y-c.ly)),dr=!!c.me,R=D/XIN/2,v=c.pol?95:66;c.ut={d0,s,D:y-c.ly,R,u:0,dr,hb:!!hb,v0,ve:dr?46+v0*.22:52,T:dr?1.15+v0*.0035:clamp(Math.PI*R/(v*.9),1,2.6),yaw:d0>0?0:180,w:0,hold:0};c.yw=c.ut.yaw;c.perp=0}
//@ DRY 65npws
const DRY=[[0,0],[.07,-.05],[.36,.6],[.62,.76],[.84,1.08],[.93,.96],[1,1]];
//@ utAt 1el6z2g
function utAt(r){const u=r.u,e=u*u*(3-2*u);if(!r.dr){const a=e*Math.PI;return{x:r.d0*r.R*Math.sin(a),y:r.D*(1-Math.cos(a))/2,yaw:(r.d0>0?0:180)-r.s*r.d0*180*e}}
let i=0;while(i<DRY.length-2&&u>DRY[i+1][0])i++;const k=(u-DRY[i][0])/(DRY[i+1][0]-DRY[i][0]),w=DRY[i+1][0]-DRY[i][0],sl=j=>j<1||j>DRY.length-2?0:(DRY[j+1][1]-DRY[j-1][1])/(DRY[j+1][0]-DRY[j-1][0]),k2=k*k,k3=k2*k,yf=(2*k3-3*k2+1)*DRY[i][1]+(k3-2*k2+k)*w*sl(i)+(3*k2-2*k3)*DRY[i+1][1]+(k3-k2)*w*sl(i+1),yaw=(r.d0>0?0:180)-r.s*r.d0*180*yf,t=u*r.T,q=yf*Math.PI;
// it keeps sliding the old way while the tyres pull it back; it turns about its front wheels, so the tail sweeps wide
return{x:r.d0*(r.v0*t-(r.v0+r.ve)*t*t/2/r.T+8*(1-Math.cos(q))),y:r.D*e+r.s*9*Math.sin(q)*XIN*(1-u),yaw}}
//@ utEnd o8euz2
function utEnd(c,back){const r=c.ut;c.ut=null;c.yw=null;c.perp=0;if(back){c.dir=c.turn=r.d0;c.vx=0}else{c.turn=c.dir;c.vx=c.dir*(r.dr?Math.min(CSET/KPH,r.ve):52);if(r.hb&&r.gas)c.brn=1}c.lane=laneOf(c.ly);if(c.me)c.vl=0}
//@ utTick 1v055ad
function utTick(c,dt){const r=c.ut;if(c.dead){c.vx*=Math.exp(-5*dt);return}if(!c.me&&c.stop>0){c.stop-=dt;c.vx=0;c.slow=.12;return}
if(r.hold>0){r.hold-=dt;c.vx=0;c.slow=.12;return}
const a=utAt(r),u0=r.u;r.u=clamp(r.u+(r.rev?-.7:1)*dt/r.T,0,1);let b=utAt(r),dx=b.x-a.x,dy=b.y-a.y;const p=yawPerp(b.yaw);
// somebody in the way: touch, wait, and roll back if they do not leave
if(!(r.gh>0)){const o=allCars().find(o=>o!==c&&!(o.me&&pl.trn)&&boxHit(c.x+dx,c.ly+dy,p,o.x,o.ly,o.perp||0,1)&&Math.hypot(o.x-c.x-dx,(o.ly-c.ly-dy)/XIN)<Math.hypot(o.x-c.x,(o.ly-c.ly)/XIN)-.01);if(o){r.u=u0;const v=Math.hypot(dx,dy/XIN)/Math.max(dt,.001);c.vx=0;if(v>30&&!(r.kn>t)){r.kn=t+.6;carKnock(c,o,v*.7,(c.x+o.x)/2,roadTop(c.x)+(c.ly+o.ly)/2,o.x>c.x?1:-1);if(c.ut!==r)return}r.w+=.12;r.hold=.12;if(r.w>(c.me?.7:3)){r.w=0;if(r.rev)r.gh=1;r.rev=!r.rev}return}}else r.gh-=dt;
c.vx=dx/Math.max(dt,.0001);r.v=Math.hypot(dx,dy/XIN)/Math.max(dt,.0001);moveCar(c,dt);if(c.ut!==r)return;c.ly=clamp(c.ly+dy,laneY(0)-1,laneY(3)+1);r.yaw=b.yaw;c.yw=b.yaw;c.perp=p;c.idle=0;c.slow=r.u<(r.dr?.4:.2)?.12:Math.max(0,c.slow-dt);
if(r.dr&&(r.gas||r.u<.6&&r.v0>40)&&!r.rev)tyreSmoke(c,dt,r.hb?85:22);
if(r.u>=1&&!r.rev)utEnd(c);else if(r.u<=0&&r.rev)utEnd(c,1)}
