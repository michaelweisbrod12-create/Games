// How the planes look. Keep the "//@" lines as they are.
//@ drawParked f7zzz2
function drawParked(){for(const [k,x] of parkSpots()){const y=GY*T-PW;if(x-camX<-80||x-camX>VWz+80||y-camY<-60||y-camY>VH*zoom+60)continue;let c=PKC[k];if(!c){c=document.createElement('canvas');c.width=96;c.height=56;const q=PTYPES[k];paintPlane(c.getContext('2d'),q.pal==='PLP'?PLP:q.pal,{...q.opt,prop:0,pv:0,flap:0,pilot:null,hit:0});PKC[k]=c}
g.globalAlpha=.3;R(g,Math.round(x-camX-22),Math.round(GY*T-camY-2),44,2,'#000');g.globalAlpha=1;g.drawImage(c,Math.round(x-camX-48),Math.round(y-camY-28))}}
//@ PBUF o7ndlh
const PBUF=document.createElement('canvas');
//@ PBUF+1 10ckasl
PBUF.width=96;
//@ PBUF+2 1f66lhs
PBUF.height=56;
//@ pbc 1c121nq
const pbc=PBUF.getContext('2d');
//@ pbc+1 n8owbl
pbc.imageSmoothingEnabled=false;
//@ paintHover 8fmq8p
function paintHover(c,P,o,k){const {Q,L,hull,blade,noz,cockpit,can}=k,rp=P.ramp,OL='#07070f',on=o.pv>1;
blade([[-20,-5],[-29,-16],[-36,-17],[-33,-3]],2,P.nc,1,2);blade([[-14,-5],[-21,-12],[-26,-12],[-23,-4]],3,P.nc2,1,2);
hull([[-34,-4],[-22,-6],[-4,-7],[12,-6],[22,-2],[28,1]],[[-34,3],[-24,5],[0,6],[18,6],[28,3]],8);can(-5,20,-5,10);
for(let x=-30;x<25;x++)Q(x,2,1,1,P.nc);for(let i=0;i<4;i++){L(-26+i*5,-3,-29+i*5,1,i%2?OL:P.nc);L(-25+i*5,-3,-28+i*5,1,i%2?OL:P.nc)}Q(19,-1,6,1,'#ffffff');Q(20,0,6,1,P.nc2);
for(const px of [-21,11]){Q(px-8,3,17,7,OL);Q(px-7,4,15,5,rp[2]);Q(px-7,4,15,1,rp[0]);Q(px-7,8,15,1,rp[4]);Q(px-5,6,11,1,rp[4]);for(let i=0;i<3;i++)Q(px-4+i*4,6,2,1,P.nc2);Q(px-6,10,13,2,OL);Q(px-5,10,11,1,on?'#e0fbff':rp[3]);Q(px-4,11,9,1,on?P.nc2:'#24304a')}
Q(-9,5,8,3,OL);Q(-8,5,6,2,rp[3]);noz(-34,0,3);if(!on){Q(-26,12,10,1,OL);Q(6,12,10,1,OL)}
if(o.hit>0){c.globalCompositeOperation='source-atop';c.globalAlpha=.6;c.fillStyle='#ffffff';c.fillRect(0,0,96,56);c.globalAlpha=1;c.globalCompositeOperation='source-over'}}
//@ itp o9d171
const itp=(pts,x)=>{for(let i=0;i+1<pts.length;i++)if(x<=pts[i+1][0]){const [a,ya]=pts[i],[b,yb]=pts[i+1];return ya+(yb-ya)*(x-a)/((b-a)||1)}return pts[pts.length-1][1]};
//@ paintPlane 1lge9e6
function paintPlane(c,P,o){const cx=c.canvas.width>>1,cy=c.canvas.height>>1;c.clearRect(0,0,cx*2,cy*2);const rp=P.ramp,OL='#07070f',Q=(x,y,w,h,col)=>R(c,cx+x,cy+y,w,h,col),L=(x0,y0,x1,y1,col)=>{const n=Math.max(Math.abs(x1-x0),Math.abs(y1-y0))|0||1;for(let i=0;i<=n;i++)Q(Math.round(x0+(x1-x0)*i/n),Math.round(y0+(y1-y0)*i/n),1,1,col)};
// shaded hull between a top and a bottom outline
const hull=(top,bot,pn=9)=>{const a=top[0][0],b=top[top.length-1][0];for(let x=a;x<=b;x++){const y0=Math.round(itp(top,x)),y1=Math.round(itp(bot,x));Q(x,y0-1,1,y1-y0+3,OL)}Q(a-1,Math.round(top[0][1]),1,Math.round(bot[0][1]-top[0][1])+1,OL);
for(let x=a;x<=b;x++){const y0=Math.round(itp(top,x)),y1=Math.round(itp(bot,x)),H=Math.max(1,y1-y0);for(let y=y0;y<=y1;y++){let v=Math.floor((y-y0)/H*4.4+.6+((x+y)&1?.16:-.16));if(y===y0)v=0;let col=rp[clamp(v,0,5)];if((x+(y>>1)+90)%pn===0&&y>y0)col=rp[clamp(v+1,0,5)];Q(x,y,1,1,col)}}};
// flat blade (wing, fin): filled polygon with a lit upper edge and a neon trailing edge
const blade=(pts,v,nc,e0,e1)=>{const ys=pts.map(p=>p[1]),y0=Math.floor(Math.min(...ys)),y1=Math.ceil(Math.max(...ys));for(let y=y0;y<=y1;y++){const xs=[];for(let i=0;i<pts.length;i++){const [ax,ay]=pts[i],[bx,by]=pts[(i+1)%pts.length];if((ay<=y&&by>y)||(by<=y&&ay>y))xs.push(ax+(bx-ax)*(y-ay)/(by-ay))}xs.sort((a,b)=>a-b);for(let i=0;i+1<xs.length;i+=2){const xa=Math.round(xs[i]),xb=Math.round(xs[i+1]);Q(xa-1,y,xb-xa+2,1,OL);if(xb>xa)Q(xa,y,xb-xa,1,rp[clamp(v+((y-y0)>(y1-y0)*.5?1:0),0,5)]);if((xb-xa)>8)Q(xa+((xb-xa)>>1),y,1,1,rp[clamp(v+2,0,5)])}}L(...pts[e0],...pts[e1],nc);const p0=pts[e0],pz=pts[(e0+pts.length-1)%pts.length];if(Math.abs(p0[1]-pz[1])>3)L(...pz,...p0,rp[0])};
const noz=(x,y,h)=>{Q(x-3,y-h-1,5,h*2+3,OL);Q(x-2,y-h,3,h*2+1,rp[4]);Q(x-2,y-h,1,h*2+1,rp[2]);Q(x-3,y-h+1,1,h*2-1,o.pv>0?'#e0f8ff':P.nc)};
const cockpit=(x,y,w,h)=>{const up=i=>Math.round(y-h*Math.pow(Math.sin(Math.PI*Math.min(1,.12+.88*Math.pow((i+.5)/w,.82))),.55));for(let i=0;i<w;i++){const t2=up(i);if(t2>=y)continue;Q(x+i,t2-1,1,y-t2+2,OL);Q(x+i,t2,1,y-t2+1,'#142a44');if(o.pilot){const hx=i-1,hy=t2-(y-10);if(hx>=0&&hx<14){const sy=Math.max(0,hy);if(sy<11)c.drawImage(o.pilot,4+hx,3+sy,1,11-sy,cx+x+i,cy+y-10+sy,1,11-sy)}}c.globalAlpha=.2;Q(x+i,t2,1,y-t2+1,'#4ac0f0');c.globalAlpha=1;Q(x+i,t2,1,1,'#a8ecff');Q(x+i,y+1,1,1,P.nc)}for(let i=0;i<4;i++)Q(x+w-5+i,y-h+5+i,1,2,'#d8f8ff')};
// ----- jets: far wing and fin first, then the hull, glass, intakes, the near wing, and the wheels under the middle of the weight and the nose
const gdn=o.gr==null?(o.fly?0:1):o.gr;
const gear=(nx,mx,ny,my)=>{for(const [x,y,big] of [[nx,ny,0],[mx,my,1]]){const k=clamp(gdn,0,1);if(k<.04){Q(x-5,y,9,1,OL);continue}const a=(1-k)*1.5,l=10-y,ex=Math.round(x-Math.sin(a)*l),ey=Math.round(y+Math.cos(a)*l);L(x,y,ex,ey,rp[1]);L(x+1,y,ex+1,ey,rp[3]);if(k>.6)Q(x-4,y,3,3,rp[3]);for(const w of big?[-2,3]:[0]){Q(ex+w-2,ey-1,5,3,OL);Q(ex+w-1,ey-2,3,5,OL);Q(ex+w-1,ey-1,3,3,'#2a2c3e');Q(ex+w,ey,1,1,P.nc)}}};
// low glass with a pilot in a helmet who looks where the plane flies
const can=(x0,x1,y,h,hx)=>{const pr=[[0,.2],[.3,.92],[.48,1],[.62,.9],[1,0]],w=x1-x0,top=i=>Math.round(y-h*itp(pr,(i+.5)/w));for(let i=0;i<w;i++){const a=top(i);Q(x0+i,a-1,1,y-a+2,OL)}for(let i=0;i<w;i++){const a=top(i);if(a>y)continue;for(let q=a;q<=y;q++)Q(x0+i,q,1,1,q-a<2?'#1d4a68':'#10273f')}
if(o.pilot){const X=hx??x0+Math.round(w*.42),Y=y-4;Q(X-3,Y+2,8,3,'#1a1c2c');Q(X-3,Y-2,7,5,OL);Q(X-2,Y-3,5,1,OL);Q(X-2,Y-2,5,4,'#4a4e70');Q(X-2,Y-2,4,1,'#9aa0c8');Q(X,Y-1,4,2,P.nc2);Q(X+2,Y-1,2,1,'#ffffff')}
for(let i=0;i<w;i++){const a=top(i);if(a>y)continue;Q(x0+i,a,1,1,i>w*.55?'#c8f6ff':'#5ab4d8')}Q(x0+Math.round(w*.3),top(Math.round(w*.3)),1,y-top(Math.round(w*.3)),rp[3]);for(let i=0;i<3;i++)Q(x0+Math.round(w*.62)+i,top(Math.round(w*.62)+i)+1,1,2,'#8fe0f8');Q(x0,y+1,w,1,P.nc)};
// air intake: a box on the side of the hull with a dark mouth and a lit lip
const intake=(x,y,l,h)=>{Q(x-l,y-1,l+2,h+2,OL);for(let i=0;i<l;i++){const c=Math.round((1-i/l)*h*.35*(i<l*.4?1:0));for(let q=c;q<h;q++)Q(x-l+i,y+q,1,1,rp[q===c?1:q<h*.5?2:3])}Q(x-3,y,3,h,'#05050b');Q(x,y-1,1,h+2,P.nc);Q(x-5,y,1,h,rp[4])};
// nozzle: ring, petals and the glow inside
const jnoz=(x,y,h)=>{Q(x-5,y-h-1,8,h*2+3,OL);for(let q=-h;q<=h;q++){Q(x-1,y+q,3,1,rp[q<0?2:4]);Q(x-4,y+q,3,1,(q+h)%3===0?OL:rp[q<0?3:5])}Q(x+1,y-h,1,h*2+1,rp[1]);Q(x-5,y-h+1,1,h*2-1,o.pv>0?'#e0f8ff':P.nc);if(h>1)Q(x-4,y-h+2,1,h*2-3,o.pv>0?'#8fd8ff':shade(P.nc,-60))};
const slits=(x,y,n)=>{for(let i=0;i<n;i++){Q(x+i*3,y,2,3,OL);Q(x+i*3,y+1,1,1,P.nc2)}},eye=(x,y)=>{Q(x-1,y-1,5,3,OL);Q(x,y,3,1,P.nc2);Q(x+2,y,1,1,'#ffffff')},edge=(pts,c)=>{for(let i=0;i+1<pts.length;i++)L(...pts[i],...pts[i+1],c)};
const chev=(x,y,n)=>{for(let i=0;i<n;i++)for(let q=0;q<4;q++)Q(x+i*4+(q<2?q:3-q),y+q,2,1,i%2?OL:P.nc2)};
if(o.hov)return paintHover(c,P,o,{Q,L,hull,blade,noz,cockpit,can,jnoz});
if(o.gs)return paintGunship(c,P,o,{Q,L,hull,blade,can,intake,eye,slits});
if(o.tr)return paintTransport(c,P,o,{Q,L,hull,blade});if(o.pod)return paintPod(c,P,o,{Q,hull});
if(o.reb)return paintRebel(c,P,o,{Q,L,hull,blade,can,intake,jnoz,eye});
const f=o.flap||0;
if(o.bat){// stealth fighter: a flat arrowhead, two canted fins, rockets in the belly
blade([[4,-2],[-16,-11],[-26,-12],[-20,-7],[-24,-2]],4,P.nc,1,2);blade([[-18,-4],[-27,-14],[-32,-14],[-31,-3]],4,P.nc,1,2);gear(15,-11,4,5);
hull([[-33,-2],[-22,-5],[-6,-6],[8,-5],[20,-2],[34,1]],[[-33,3],[-20,5],[0,6],[14,4],[24,3],[34,2]],12);can(-2,20,-5,8);blade([[-14,-4],[-25,-17],[-32,-17],[-33,-2]],2,P.nc,1,2);
intake(5,-2,20,4);{const w=[[9,2],[-13,11+f],[-20,11+f],[-23,7+f*.6],[-28,11+f],[-35,11+f],[-30,3]];blade(w,2,P.nc,1,2);edge(w.slice(1,6),P.nc);L(4,3,-14,9,rp[0])}
Q(-12,6,16,3,OL);Q(-11,6,13,1,rp[3]);Q(2,6,3,2,'#ff3f5a');Q(5,6,1,1,'#ffb0b8');jnoz(-34,0,2);for(let x=12;x<32;x++)if(x%5)Q(x,1,1,1,P.nc2);eye(26,0)}
else if(o.trn){// trainer: short, honest jet with a cropped delta
blade([[2,-3],[-12,-11],[-20,-11],[-16,-3]],4,P.nc,1,2);blade([[-20,-4],[-28,-13],[-33,-13],[-31,-3]],4,P.nc,1,2);gear(16,-9,5,6);
hull([[-32,-3],[-24,-5],[-12,-7],[2,-6],[14,-5],[23,-2],[31,1]],[[-32,3],[-22,5],[-8,6],[8,6],[18,5],[26,3],[31,2]],10);can(-5,19,-5,9);blade([[-15,-4],[-26,-18],[-33,-18],[-32,-2]],2,P.nc,1,2);L(-17,-5,-27,-17,rp[0]);
intake(6,-2,18,6);{const w=[[1,4],[-16,11+f*.5],[-25,11+f*.5],[-22,4]];blade(w,2,P.nc,1,2);L(-3,5,-18,10,rp[0]);edge(w.slice(2),P.nc2)}
slits(-28,-2,4);chev(9,0,2);jnoz(-33,0,3);for(let x=18;x<29;x++)Q(x,2,1,1,P.nc);eye(23,0);Q(31,1,5,1,rp[1]);Q(-13,-9,1,3,OL);Q(-13,-10,1,1,'#ff3050')}
else if(o.mono){// racer: a needle with the wing far back, small canards and one big engine
blade([[-8,-2],[-22,-9],[-29,-9],[-26,-2]],4,P.nc,1,2);gear(17,-12,3,4);
hull([[-34,-3],[-24,-5],[-10,-5],[4,-4],[16,-2],[30,0],[38,1]],[[-34,3],[-22,4],[-4,4],[14,4],[28,2],[38,2]],13);can(-6,16,-4,7);blade([[-18,-4],[-29,-16],[-35,-16],[-34,-3]],1,P.nc,1,2);L(-20,-5,-30,-15,'#ffffff');
intake(-2,-1,14,5);{const w=[[-4,2],[-23,10+f],[-32,10+f],[-28,2]];blade(w,2,P.nc,1,2);edge(w.slice(2),'#ffffff');L(-8,4,-24,9,rp[0])}{const w=[[20,1],[12,6],[7,6],[12,1]];blade(w,2,P.nc,1,2)}
for(let x=1;x<34;x++)Q(x,0,1,1,x%6?P.nc:'#ffffff');jnoz(-35,0,3);slits(-30,-1,3)}
else if(o.tri){// three pairs of wings one behind the other: canards, forward-swept main wing, tail
blade([[-12,-3],[-2,-11],[-8,-12],[-22,-3]],4,P.nc,1,2);blade([[-22,-3],[-31,-10],[-36,-10],[-32,-3]],4,P.nc,1,2);gear(16,-9,4,5);
hull([[-33,-3],[-22,-5],[-8,-6],[4,-6],[16,-4],[25,-1],[31,1]],[[-33,3],[-20,5],[0,6],[14,5],[24,3],[31,2]],9);can(-3,18,-5,9);blade([[-17,-4],[-27,-18],[-34,-18],[-33,-2]],2,P.nc,1,2);edge([[-20,-8],[-33,-8]],P.nc2);
intake(3,-2,13,5);{const w=[[-9,3],[2,11+f],[-5,12+f],[-20,3]];blade(w,2,P.nc,1,2);L(-9,4,1,10,rp[0]);edge(w.slice(2),P.nc2)}{const w=[[21,1],[12,6-f*.5],[7,6-f*.5],[12,1]];blade(w,1,P.nc,1,2)}{const w=[[-23,1],[-33,7+f],[-38,7+f],[-32,1]];blade(w,2,P.nc,1,2)}
jnoz(-33,-1,2);for(let x=4;x<28;x++)if(x%4)Q(x,-1,1,1,P.nc);eye(24,0)}
else if(o.boat){// flying boat: stepped hull that floats, engine high above the spray, floats under the wing tips
blade([[2,-6],[-12,-14],[-20,-14],[-14,-6]],4,P.nc,1,2);gear(15,-13,6,7);
hull([[-35,-5],[-22,-6],[-6,-7],[8,-6],[18,-3],[29,1]],[[-35,-1],[-24,4],[-15,9],[-2,10],[12,9],[22,6],[29,2]],10);can(1,21,-5,9);blade([[-18,-5],[-29,-18],[-36,-18],[-35,-3]],2,P.nc,1,2);blade([[-28,-14],[-36,-11],[-42,-11],[-36,-15]],2,P.nc2,1,2);
Q(-11,-12,4,6,OL);Q(-10,-12,2,6,rp[2]);Q(-22,-18,20,8,OL);for(let q=0;q<6;q++)Q(-21,-17+q,18,1,rp[[0,1,2,3,4,5][q]]);Q(-4,-17,2,6,'#05050b');Q(-2,-18,1,8,P.nc);Q(-23,-16,1,4,o.pv>0?'#e0f8ff':P.nc);Q(-18,-15,10,1,P.nc2);
for(let x=-26;x<24;x++)Q(x,2,1,1,P.nc);for(let x=-14;x<=10;x++)Q(x,8,1,1,x%4?P.nc2:'#ffffff');{const w=[[2,-4],[-14,3+f],[-23,3+f],[-16,-4]];blade(w,2,P.nc,1,2);L(-2,-3,-15,2,rp[0]);Q(-19,4,1,2,rp[1]);Q(-25,6,13,3,OL);Q(-24,6,11,1,rp[1]);Q(-24,7,11,1,P.nc)}
for(const px of [-31,-28]){Q(px,-3,2,2,'#ffe2a8')}eye(23,0)}
else{// heavy bomber and police gunship: deep hull, engines under the wings, guns in the chin
blade([[4,-4],[-12,-13],[-22,-13],[-16,-4]],4,P.nc,1,2);gear(17,-6,6,7);
hull([[-35,-5],[-22,-7],[-4,-8],[10,-7],[20,-3],[28,1]],[[-35,1],[-24,5],[-8,8],[8,8],[20,6],[28,3]],8);can(3,21,-6,8);blade([[-18,-6],[-29,-19],[-36,-19],[-35,-3]],2,P.nc,1,2);blade([[-24,-3],[-34,2+f],[-40,2+f],[-34,-3]],1,P.nc,1,2);
for(let x=-22;x<22;x++)Q(x,4,1,1,P.nc);{const w=[[6,-1],[-14,6+f*.5],[-25,6+f*.5],[-15,-1]];blade(w,2,P.nc2,1,2);L(2,0,-14,5,rp[0])}
Q(-24,5,23,7,OL);for(let q=0;q<5;q++)Q(-23,6+q,21,1,rp[q+1>5?5:q+(q>0?1:0)]);Q(-3,6,2,5,'#05050b');Q(-1,5,1,7,P.nc);Q(-25,7,1,3,o.pv>0?'#e0f8ff':P.nc);Q(-19,8,12,1,P.nc);jnoz(-35,-2,2);
Q(14,6,13,3,OL);Q(15,7,11,1,rp[1]);if(o.twin){Q(12,9,12,2,OL);Q(13,9,10,1,rp[2]);Q(-13,-12,8,4,OL);Q(-12,-11,6,3,rp[2]);Q(-12,-11,6,1,rp[0]);Q(-6,-11,9,1,rp[1]);chev(-32,-3,2)}eye(22,0);
if(o.police){Q(-9,-10,8,3,OL);Q(-8,-10,3,2,(t*4|0)%2?'#ff3050':'#401020');Q(-4,-10,3,2,(t*4|0)%2?'#102040':'#4a9aff');Q(-20,-1,16,2,'#e8ecff')}}
if(o.hit>0){c.globalCompositeOperation='source-atop';c.globalAlpha=.6;c.fillStyle='#ffffff';c.fillRect(0,0,96,56);c.globalAlpha=1;c.globalCompositeOperation='source-over'}}
//@ blitPlane 9x8ump
function blitPlane(x,y,r,sx,sy){g.save();g.translate(Math.round(x-camX),Math.round(y-camY));g.rotate(r);g.scale(sx||1e-3,sy||1e-3);g.drawImage(PBUF,-48,-28);g.restore()}
//@ planeBuf 13uz3wh
function planeBuf(){const p=plane;{const q=PTYPES[p.type]||PTYPES.moi;paintPlane(pbc,q.pal==='PLP'?PLP:q.pal,{...q.opt,prop:p.prop,pv:p.pv,flap:p.ground||p.sink?0:Math.sin(t*3)*1.1,gr:1-(p.gu||0),pilot:coHead('plane')?headPart(coHead('plane')):null,hit:p.hit})}}
//@ litPlane 1yh103z
function litPlane(f){g.imageSmoothingEnabled=false;g.globalAlpha=.34-.26*DAYK;f();g.globalAlpha=1;g.imageSmoothingEnabled=true}
//@ drawPlaneW 1v82aiu
function drawPlaneW(){const p=plane;if(p.dead||!vis2(p.x,p.y,90))return;const gy=PT().opt.hov?hovSurf(p.x):gAt(p.x),h=gy-(p.y+PW);if(h<220&&!p.sink){g.globalAlpha=.3*(1-h/220);R(g,Math.round(p.x-camX-22),Math.round(gy-camY-2),44,2,'#000');g.globalAlpha=1}
planeBuf();
blitPlane(p.x,p.y+(p.belly?5:0),p.dir>0?-p.pitch:p.pitch,p.turn,p.sy);
const a=PT().opt.hov?p.ga:p.dir>0?-p.pitch:Math.PI+p.pitch,bx=Math.round(p.gx-camX),by=Math.round(p.gy-camY),kk=p.kick*2;disc(g,bx,by,2,'#2d2e42');R(g,bx-1,by-1,1,1,'#9293b4');
for(let s=1;s<=11;s++){const px=Math.round(bx+Math.cos(a)*(s-kk)),py=Math.round(by+Math.sin(a)*(s-kk));R(g,px,py,2,2,s>9?'#8f5cff':s<4?'#5a5b7e':'#1d1e2c')}}
//@ CLIN 1q33g86
let CLIN=0;
//@ skyTrail ku88oc
function skyTrail(dt){for(const c of CONT)c.l-=dt;while(CONT.length&&CONT[0].l<=0)CONT.shift();const p=plane;if(!pl.plane||p.dead||p.sink||p.ground||PT().opt.hov){CLIN=0;return}const H=altOf(p.y);let hit=inDeck(H)?1:0;if(H>450)eachCloud(p.x-40,p.y-30,p.x+40,p.y+30,(i,x,y)=>{const S=cloudImg(i).S;for(const o of [-18,0,18])if(inPuff(S,p.x+o-x,p.y-y))hit=1});
const sp=Math.hypot(p.vx,p.vy);if(hit){if(CLIN<.2)for(let i=0;i<16;i++)wisp(p,1.6);CLIN=1.1}else CLIN=Math.max(0,CLIN-dt);
if(CLIN>0){const C=cloudCol();for(let n=dt*(60+sp*.36)*(hit?1:CLIN*.8);n>0;n--)if(Math.random()<n)wisp(p,1,C)}
const cold=clamp((H-2600)/900,0,1);if(cold>0&&p.thr>.3){const e=loc(-36,0),q=CONT[CONT.length-1];if(!q||Math.hypot(q.x-e.x,q.y-e.y)>9)CONT.push({x:e.x,y:e.y,l:9,k:cold,b:CONT.length&&q&&Math.hypot(q.x-e.x,q.y-e.y)>70?1:0});if(CONT.length>420)CONT.shift()}}
//@ wisp 1j6x6r3
function wisp(p,f,C){C=C||cloudCol();const e=loc(-20-Math.random()*22,(Math.random()-.5)*22),a=Math.random()*6.28,v=6+Math.random()*22*f;P.push({x:e.x,y:e.y,vx:p.vx*.16+Math.cos(a)*v,vy:p.vy*.16+Math.sin(a)*v,g:0,l:.9+Math.random()*1.3,m:2.2,s0:1+Math.random()*3,s1:4+Math.random()*5,c:C[Math.random()*4|0],a:.6})}
//@ drawTrails 1ors6x5
function drawTrails(){if(!CONT.length)return;for(let i=1;i<CONT.length;i++){const c=CONT[i],o=CONT[i-1];if(c.b||!vis2(c.x,c.y,30))continue;const u=1-c.l/9,w=1.5+u*9,al=.55*c.k*Math.min(1,c.l/5);const n=Math.max(1,Math.ceil(Math.hypot(c.x-o.x,c.y-o.y)/4));g.globalAlpha=al;for(let j=0;j<n;j++){const x=o.x+(c.x-o.x)*j/n,y=o.y+(c.y-o.y)*j/n+Math.sin((x+i)*.05)*u*3;R(g,Math.round(x-camX-2),Math.round(y-w/2-camY),5,Math.round(w),'#eef2ff')}}g.globalAlpha=1}
