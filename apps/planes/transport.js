// The big rebel transport of the opening scene: it brakes in, hovers over the deck, lets boarders slide down ropes, waits and leaves.
// Points are measured from its middle with the nose to the right. Same scale as the people. Keep the "//@" lines as they are.
//@ TRP new
const TRP={w:400,h:200,floor:33,door:[-38,30],ropes:[-24,-4,16],pods:[[-104,-16],[84,-16]],lamps:[[-158,-84],[-168,-22],[170,14],[-40,42],[60,42]],slide:1.15,gap:.55};
//@ paintTransport new
function paintTransport(c,P,o,k){const {Q,L,hull,blade}=k,rp=P.ramp,OL='#07070f',st='#c8402c',m=['#7c8494','#5a6072','#40465a','#2a2e3e'];
const plate=(x,y,w,h,q=1)=>{Q(x-1,y-1,w+2,h+2,OL);Q(x,y,w,h,m[q]);Q(x,y,w,1,m[Math.max(0,q-1)]);for(const [a,b] of [[1,1],[w-2,1],[1,h-2],[w-2,h-2]])Q(x+a,y+b,1,1,'#c8ccd8')},vent=(x,y,n)=>{for(let i=0;i<n;i++){Q(x,y+i*3,12,2,OL);Q(x,y+i*3+1,12,1,rp[1])}};
const TOP=[[-168,-30],[-120,-42],[-60,-48],[78,-48],[108,-38],[132,-20],[158,2],[172,12]],BOT=[[-168,-16],[-132,14],[-92,37],[96,38],[136,32],[160,24],[172,15]];
// far fin, then the body, the big near fin
blade([[-112,-38],[-134,-76],[-150,-76],[-146,-34]],4,P.nc,1,2);hull(TOP,BOT,23);
blade([[-104,-40],[-138,-90],[-164,-90],[-164,-24]],2,P.nc,1,2);for(let i=0;i<8;i++)L(-137-i*.1,-80+i,-163,-80+i,st);for(let i=0;i<3;i++)L(-129,-64+i,-163,-64+i,st);for(let y=-54;y<-30;y+=8)L(-122+(y+54)*.55,y,-162,y,rp[4]);Q(-168,-70,5,26,OL);Q(-167,-69,3,24,m[2]);
// ribs, belly line, roof boxes, aerials
for(let x=-150;x<104;x+=22){const a=itp(TOP,x),b=itp(BOT,x);L(x,a+1,x,b-1,rp[4]);L(x+1,a+1,x+1,b-1,rp[2])}for(let x=-128;x<150;x++)if((x+200)%19>2)Q(x,Math.round(itp(BOT,x))-7,1,1,P.nc);
for(const [x,w,h] of [[-64,30,6],[-22,18,9],[30,34,5]]){Q(x-1,-49-h,w+2,h+2,OL);Q(x,-48-h,w,h,rp[2]);Q(x,-48-h,w,1,rp[0]);Q(x+3,-46-h,w-6,1,rp[4])}L(-14,-58,-14,-74,m[1]);Q(-17,-70,7,1,m[1]);Q(-14,-75,1,1,'#ff5040');L(50,-53,56,-66,m[1]);
// patches, stripes, vents: nothing on it matches
plate(-150,-22,20,13,1);plate(-122,8,26,14,2);plate(-66,-40,30,12,0);plate(38,-40,24,15,1);plate(58,14,20,13,2);plate(-84,20,15,10,0);vent(-62,-20,4);vent(100,-14,4);
for(let i=0;i<9;i++){const x=88+i;Q(x,Math.round(itp(TOP,x))+1,1,Math.round(itp(BOT,x)-itp(TOP,x))-1,i===0?'#7a2018':st)}for(const y of [-30,-12,6,22])Q(89,y,8,1,'#f07a5a');for(let i=0;i<5;i++)for(let q=0;q<7;q++)Q(-90+i*9+q,-3+(q>3?6-q:q),3,1,i%2?st:P.nc2);
// round windows
for(let i=0;i<3;i++){const x=42+i*14;Q(x-3,-19,9,9,OL);Q(x-2,-20,7,11,OL);Q(x-1,-18,5,7,'#6a4020');Q(x-1,-18,5,3,'#ffb860');Q(x,-18,2,1,'#fff0c8')}
// cockpit: many small panes, two pilots behind them
for(let x=110;x<150;x++){const a=Math.round(itp(TOP,x))+3,b=Math.round(-10+(x-110)*.42);if(b<=a)continue;Q(x,a-1,1,b-a+2,OL);const bar=(x-110)%10===0;for(let y=a;y<b;y++)Q(x,y,1,1,bar?rp[3]:y-a<2?'#8fe0f8':y<a+5?'#1d4a68':'#10273f')}for(const [x,y] of [[118,-22],[131,-12]]){Q(x-1,y-1,8,8,OL);Q(x,y,6,6,'#8a6a4a');Q(x,y,6,2,'#c0986a');Q(x+3,y+2,4,2,P.nc2)}for(let i=0;i<5;i++)Q(121+i,-24+i,1,3,'#d8f8ff');L(110,-8,151,9,rp[1]);
// nose: chin box, lamp, twin barrels
Q(136,24,20,9,OL);Q(137,25,18,6,m[2]);Q(137,25,18,1,m[0]);for(const y of [26,29]){Q(155,y,14,2,OL);Q(155,y,13,1,m[1])}Q(163,10,8,5,OL);Q(164,11,6,3,'#fff0c0');
// open side door: warm light, a bench, the beam that holds the ropes
const [d0,d1]=TRP.door,D=TRP.floor;Q(d0-4,-14,d1-d0+8,D+18,OL);Q(d0-3,-13,d1-d0+6,D+16,m[1]);Q(d0-3,-13,d1-d0+6,1,m[0]);for(let y=-10;y<D;y++)Q(d0,y,d1-d0,1,shade('#8a4a20',Math.round(34-Math.abs(y+2)*2.2)));for(let x=d0+4;x<d1;x+=11)Q(x,-10,2,D+10,'#4a2410');Q(d0+18,-10,26,2,'#ffe0a0');Q(d0,20,d1-d0,2,'#3a1c10');Q(d0,D,d1-d0,3,OL);Q(d0-2,D,d1-d0+4,2,m[0]);for(let i=0;i<8;i++)Q(d0+i*9,D+2,5,2,i%2?OL:'#ffc040');Q(d0-7,-19,d1-d0+16,4,OL);Q(d0-6,-18,d1-d0+14,2,m[0]);for(const x of TRP.ropes)Q(x-1,-17,4,5,OL);
// tail nozzle
Q(-177,-29,10,14,OL);Q(-176,-28,8,12,rp[3]);Q(-176,-28,8,3,rp[1]);Q(-177,-26,2,9,'#e0f8ff');
// skids under the belly
for(const x of [-80,62]){L(x,36,x-5,43,m[2]);L(x+18,36,x+22,43,m[2]);Q(x-12,43,42,3,OL);Q(x-11,43,40,1,m[0])}}
//@ paintPod new
// an engine that turns: along the body in flight, upright when it hovers. Drawn with its nozzle to the left.
function paintPod(c,P,o,k){const {Q,hull}=k,rp=P.ramp,OL='#07070f',m=['#7c8494','#5a6072','#40465a'];hull([[-30,-11],[-20,-15],[14,-15],[26,-12]],[[-30,11],[-20,15],[14,15],[26,12]],12);
Q(22,-14,8,29,OL);Q(23,-13,5,27,m[1]);Q(23,-13,5,3,m[0]);Q(28,-10,3,21,'#05050b');for(let y=-9;y<10;y+=4)Q(28,y,2,1,m[1]);Q(-36,-10,8,21,OL);Q(-35,-9,6,19,m[2]);Q(-35,-9,6,4,m[0]);Q(-37,-7,2,15,'#e0f8ff');Q(-18,-4,30,8,OL);Q(-17,-3,28,6,m[2]);for(let i=0;i<5;i++)Q(-15+i*5,-2,3,4,i%2?P.nc:'#5a2a10');for(let i=0;i<5;i++)Q(8+i,-14,1,28,'#c8402c');Q(-6,-14,1,28,rp[4])}
//@ trPic new
const TRIM={},trPic=(n,w,h)=>TRIM[n]=TRIM[n]||(()=>{const c=document.createElement('canvas');c.width=w;c.height=h;paintPlane(c.getContext('2d'),REBP[1],{[n]:1,fly:1,pv:40});return c})();
//@ newTransport new
// to = where it hovers, f = 1 nose to the right, n = boarders, stay = seconds it waits after the last one (or set leave = 1; stay 0 = only then)
const newTransport=(x,y,q)=>({x,y,vx:0,vy:0,to:q.to,f:q.f||(q.to[0]>=x?1:-1),n:q.n||6,stay:q.stay??5,st:'in',t:0,cd:.8,sent:0,tilt:0,pod:0,rope:0,men:[],leave:0,pw:1});
//@ trPt new
const trPt=(p,q)=>{const a=p.tilt*p.f,x=q[0]*p.f,c=Math.cos(a),s=Math.sin(a);return{x:p.x+x*c-q[1]*s,y:p.y+x*s+q[1]*c}};
//@ updTransport new
function updTransport(p,dt,deckY,land){p.t+=dt;const go=p.st==='out',ox=p.vx;
if(p.st==='in'){const dx=p.to[0]-p.x,dy=p.to[1]-p.y,go2=(d,v,m,a)=>clamp((Math.sign(d)*Math.min(m,Math.sqrt(2*a*Math.abs(d)),Math.abs(d)*1.5)-v)*4,-a*1.7,a*1.7)*dt;p.vx+=go2(dx,p.vx,330,95);p.vy+=go2(dy,p.vy,90,60);if(Math.abs(dx)<7&&Math.abs(dy)<5&&Math.abs(p.vx)<14){p.st='drop';p.t=0}}
else if(!go){p.vx+=((p.to[0]+Math.sin(p.t*.9)*5-p.x)*3-p.vx*3)*dt;p.vy+=((p.to[1]+Math.sin(p.t*1.4)*3-p.y)*4-p.vy*3)*dt}
else{p.vx+=p.f*Math.min(300,60+p.t*130)*dt;p.vy+=((p.t<1?-26:-60)-p.vy)*dt*1.4;if(p.t>9)p.st='gone'}
p.x+=p.vx*dt;p.y+=p.vy*dt;
const ac=(p.vx-ox)/Math.max(dt,1e-3)*p.f;p.tilt+=(clamp(ac*.0011,-.2,.16)-p.tilt)*Math.min(1,dt*2.4);const sp=Math.abs(p.vx);p.pod+=((go?p.t>1.2?0:1:clamp(1.25-sp/330,0,1))-p.pod)*Math.min(1,dt*2);
// ropes out, then one boarder after the other
p.rope=clamp(p.rope+(p.st==='drop'||p.st==='stay'&&p.men.length?dt*1.6:p.st==='in'?0:-dt*1.8),0,1);
if(p.st==='drop'){p.cd-=dt;if(p.rope>=1&&p.sent<p.n&&p.cd<=0){p.cd=TRP.gap;p.men.push({i:p.sent,r:p.sent%TRP.ropes.length,u:0});p.sent++}if(p.sent>=p.n&&!p.men.length){p.st='stay';p.t=0}}
if(p.st==='stay'&&(p.leave||p.stay&&p.t>p.stay)&&p.rope<=0){p.st='out';p.t=0}
for(let i=p.men.length;i--;){const q=p.men[i];q.u+=dt/TRP.slide;if(q.u>=1){p.men.splice(i,1);puff(trPt(p,[TRP.ropes[q.r],0]).x,deckY-1,4,'#8a86a8',40);land(trPt(p,[TRP.ropes[q.r],0]).x,deckY,q.i,p.f)}}
// the engines blow dust over the deck
if(p.pod>.6&&deckY-p.y<230)for(const q of TRP.pods){const e=trPt(p,q);if(Math.random()<dt*34){const d=Math.random()<.5?-1:1;P.push({x:e.x+d*8,y:deckY-2,vx:d*(70+Math.random()*120),vy:-6-Math.random()*22,g:0,l:.7,m:.7,s0:2,s1:7,c:'#9a94b8',a:.32})}}}
//@ trMen new
// feet of the boarders on the ropes, for drawing and for shots
const trMen=(p,deckY)=>p.men.map(q=>{const a=trPt(p,[TRP.ropes[q.r],TRP.floor]),k=q.u*q.u*(1.6-.6*q.u);return{x:a.x,y:a.y+(deckY-a.y)*k,i:q.i,f:q.i%2?-p.f:p.f}});
//@ drawTransport new
function drawTransport(p,deckY,man){if(p.st==='gone'||!vis2(p.x,p.y,260))return;const f=p.f,X=Math.round(p.x-camX),Y=Math.round(p.y-camY),A=p.tilt*f,pod=trPic('pod',84,48),pa=-p.pod*Math.PI/2;
const pods=far=>{for(const q of TRP.pods){const e=trPt(p,[q[0]+(far?12:0),q[1]-(far?7:0)]),a=A+pa*f,d=f>0?a+Math.PI:a,x=e.x-camX,y=e.y-camY;drawJet(x+Math.cos(d)*37,y+Math.sin(d)*37,d,far?30:44,far?10:15,.55+.4*(1-p.pod)+.15*Math.sin(p.t*3));g.save();g.translate(Math.round(x),Math.round(y));g.rotate(a);g.scale(f,1);if(far)g.scale(.86,.86);g.drawImage(pod,-42,-24);g.restore()}};
pods(1);{const e=trPt(p,[-177,-22]);drawJet(e.x-camX,e.y-camY,f>0?A+Math.PI:A,34,9,1-p.pod*.8)}
g.save();g.translate(X,Y);g.rotate(A);g.scale(f,1);g.drawImage(trPic('tr',TRP.w,TRP.h),-TRP.w/2,-TRP.h/2);
// who is still waiting in the door
const left=Math.min(4,p.n-p.sent);for(let i=0;i<left;i++){const x=22-i*15,y=Math.round(Math.sin(p.t*2.2+i*2)*.7);R(g,x-4,8+y,9,25-y,'#1c0e0a');R(g,x-3,0+y,7,8,'#1c0e0a');R(g,x+3,10+y,1,16,'#a05a28');R(g,x+1,2+y,3,2,'#ffb860')}g.restore();
if(p.rope>0)TRP.ropes.forEach((r,i)=>{const a=trPt(p,[r,-14]),L=(deckY-a.y)*p.rope,n=Math.ceil(L/3),on=p.men.some(q=>q.r===i)?.4:1;for(let j=0;j<n;j++){const u=j/n;R(g,Math.round(a.x-camX+Math.sin(p.t*2.3+i+u*3)*3*u*(1-u)*4*on),Math.round(a.y-camY+j*3),1,3,j%2?'#c8b088':'#7a6448')}});
pods(0);if(man)for(const q of trMen(p,deckY))man(q.x,q.y,q.i,q.f);
TRP.lamps.forEach((q,i)=>{if((p.t*1.1+i*.37)%1<.5){const e=trPt(p,q);R(g,Math.round(e.x-camX)-1,Math.round(e.y-camY)-1,2,2,i===2?'#ffffff':'#ff8a30')}})}
