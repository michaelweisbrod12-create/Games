// How the car moves on its springs, tire smoke and skid marks. Keep the "//@" lines as they are.
//@ tyreSmoke 1qfns7q
function tyreSmoke(c,dt,n){const yaw=c.yw??(c.dir>0?0:180),th=yaw*Math.PI/180,co=Math.cos(th),si=Math.sin(th);for(const w of [-9,9]){const l=-15,x=c.x+l*co+w*si,y=roadTop(c.x+l*co)+c.ly+(-l*si+w*co)*XIN;if(Math.abs(c.vx)>3||c.ut)SKD.push({x,y,l:9});if(Math.random()<dt*n)P.push({x:x+(Math.random()-.5)*5,y:y-1,vx:-co*(8+Math.random()*30)+c.vx*.12,vy:-6-Math.random()*16,g:-6,l:.7,m:.8,s0:2,s1:n>60?10:7,c:Math.random()<.5?'#b8b4d8':'#8a86b0',a:.42})}while(SKD.length>420)SKD.shift()}
//@ drawSkids p00j5m
function drawSkids(){if(!SKD.length)return;for(let i=SKD.length-1;i>=0;i--){const s=SKD[i];s.t0=s.t0??t;const k=1-(t-s.t0)/s.l;if(k<=0||t<s.t0){SKD.splice(i,1);continue}const x=Math.round(s.x-camX);if(x<-4||x>VWz+4)continue;g.globalAlpha=.5*Math.min(1,k*2);R(g,x-1,Math.round(s.y-camY),3,1,'#05050a')}g.globalAlpha=1}
//@ carRoad r3h402
const carRoad=(c,x)=>roadTop(x)+c.ly;
//@ carPhys 1162uw8
function carPhys(c){const dt=clamp(t-(c.pt??t),0,.05);c.pt=t;if(c.w&&c.lyp!=null){const q=c.ly-c.lyp;c.b+=q;for(const w of c.w)w.y+=q}c.lyp=c.ly;const x=c.x,gl=carRoad(c,x-15),gr=carRoad(c,x+15),W=c.w,mid=(gl+gr)/2;
if(!W||Math.abs(c.b-mid)>40){c.w=[{y:gl,v:0},{y:gr,v:0}];c.b=mid;c.bv=0;c.pa=Math.atan2(gr-gl,30);c.pv=0;c.pvx=c.vx}
else if(dt>0){const ax=clamp((c.vx-c.pvx)/dt,-700,700);c.pvx=c.vx;const N=Math.ceil(dt*300),h=dt/N,K=150,C=9,GR=380;
for(let i=0;i<N;i++){let fb=0,tq=0;for(let k=0;k<2;k++){const w=W[k],arm=k?15:-15,at=c.b+arm*c.pa,va=c.bv+arm*c.pv,F=Math.max(0,2*GR+K*(at-w.y)+C*(va-w.v));fb+=F;tq+=F*arm;
w.v+=(GR+F*.45)*h;w.y+=w.v*h;const x0=x+arm-c.vx*(dt-(i+1)*h),g0=carRoad(c,x0);if(w.y>=g0){const up=(g0-carRoad(c,x0-c.vx*.004))/.004;if(w.v>110&&w.air>.05){puff(x+arm,g0+2,3,'#6a6890',26);if(w.v>170)c.bv+=12}w.y=g0;w.v=Math.min(w.v>120?-w.v*.22:0,Math.max(up*.85,-190));w.air=0}else w.air=(w.air||0)+h;
if(w.y>at+6){w.y=at+6;w.v=Math.min(w.v,va)}if(w.y<at-5){c.bv+=(w.y+5-at)*6;w.y=Math.max(w.y,at-7)}}
c.bv+=(GR-fb/4)*h;c.pv+=(-tq/900-ax*.013-c.pv*1.2)*h;c.b+=c.bv*h;c.pa=clamp(c.pa+c.pv*h,-.34,.34)}
const m2=(W[0].y+W[1].y)/2;if(c.b>m2+5){c.b=m2+5;c.bv=Math.min(c.bv,0)}}
c.sy=c.b-(roadTop(x)+c.ly)}
