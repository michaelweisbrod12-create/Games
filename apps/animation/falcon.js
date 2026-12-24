// The falcon of the title: gliding, flapping, diving, hit by a stray bullet. Keep the "//@" lines as they are.
//@ FLCOL 15cy4qs
const FLCOL={K:'#14121e',back:'#4a5468',mid:'#7c889e',tip:'#252b3a',belly:'#e8dcc4',bar:'#6a5a4c',head:'#252b3a',cheek:'#e8e0d0',beak:'#f0b030',beakT:'#3a3440',foot:'#f0b030',eye:'#0a0a12'};
//@/
// a filled shape without soft edges; p = [x, y] corners
//@ falPoly 197yyl
function falPoly(c,p,col){c.fillStyle=col;let a=1e9,b=-1e9;for(const q of p){a=Math.min(a,q[1]);b=Math.max(b,q[1])}for(let y=Math.floor(a);y<=b;y++){const X=[];for(let i=0;i<p.length;i++){const [x0,y0]=p[i],[x1,y1]=p[(i+1)%p.length],m=y+.5;if(y0<=m!==y1<=m)X.push(x0+(x1-x0)*(m-y0)/(y1-y0))}X.sort((m,n)=>m-n);for(let i=0;i+1<X.length;i+=2){const l=Math.round(X[i]),r=Math.round(X[i+1]);if(r>l)c.fillRect(l,y,r-l,1)}}}
//@/
// a wing: up = how far the arm is raised, bend = how far the hand part follows (both in radians, up is positive), fold 0 open to 1 closed
//@ falWing 1hnoocp
function falWing(c,x,y,up,bend,fold,far){const C=FLCOL,L1=15*(1-.35*fold),L2=25*(1-.25*fold),bk=.32+fold*.95,ex=x-Math.sin(bk)*L1*.45+2*(1-fold),ey=y-Math.sin(up)*L1*(1-.75*fold),tx=ex-Math.sin(bk)*L2*.75-3,ty=ey-Math.sin(up+bend)*L2*(1-.8*fold),w=9*(1-.3*fold);
const back=far?C.tip:C.back,feather=far?C.K:C.tip,out=[[x+4,y],[ex+4,ey],[tx,ty],[ex-w*.75,ey+1.5],[x-w,y+1]];
falPoly(c,out.map(([a,b])=>[a,b-1]),C.K);falPoly(c,out.map(([a,b])=>[a,b+1]),C.K);falPoly(c,out.map(([a,b])=>[a-1,b]),C.K);falPoly(c,out,back);
falPoly(c,[[ex+1,ey],[tx,ty],[ex-w*.75,ey+1.5]],feather);if(!far){falPoly(c,[[x+2,y],[ex+2,ey],[ex-1,ey+.6],[x-3,y+.8]],C.mid);for(let i=1;i<4;i++){const k=i/4,a=x-w+(ex-w*.75-x+w)*k,b=y+1+(ey+.5-y)*k;c.fillStyle=C.bar;c.fillRect(Math.round(a+1),Math.round(b-1),2,1)}}}
//@/
// q = {up, bend, fold, rot (turn of the whole body), tail (spread 0 to 1), head (turn), legs 0 or 1}, size = screen pixels per picture pixel
//@ drawFalcon 1jvc6a5
function drawFalcon(x,y,q,size=1,to=g){const c=drawFalcon.c||(drawFalcon.c=document.createElement('canvas'));if(!c.width||c.width!==112){c.width=c.height=112}const k=c.getContext('2d'),C=FLCOL,O=56;k.clearRect(0,0,112,112);
const up=q.up||0,be=q.bend||0,fo=q.fold||0,ta=q.tail??.4;
falWing(k,O+9,O-4,up*.8+.12,be,fo,1);
const tw=1.5+ta*4;falPoly(k,[[O-10,O-3],[O-25,O-tw-1],[O-26,O+tw],[O-10,O+3]],C.K);falPoly(k,[[O-10,O-2],[O-24,O-tw],[O-25,O+tw-1],[O-10,O+2]],C.back);k.fillStyle=C.tip;k.fillRect(O-24,O-Math.round(tw)+1,2,Math.max(1,Math.round(tw*2)-2));k.fillRect(O-19,O-1,1,3);
if(q.legs){for(const i of [0,4]){k.fillStyle=C.K;k.fillRect(O-5+i,O+4,2,5);k.fillStyle=C.foot;k.fillRect(O-5+i,O+5,1,4);k.fillRect(O-6+i,O+9,3,1)}}
falPoly(k,[[O-13,O-2],[O-6,O-6],[O+6,O-7],[O+13,O-4],[O+13,O+2],[O+5,O+6],[O-5,O+5],[O-13,O+2]],C.K);falPoly(k,[[O-12,O-1],[O-6,O-5],[O+6,O-6],[O+12,O-3],[O+12,O+1],[O+5,O+1],[O-5,O+1],[O-12,O+1]],C.back);falPoly(k,[[O-10,O+1],[O+12,O],[O+11,O+2],[O+5,O+5],[O-5,O+4]],C.belly);
k.fillStyle=C.bar;for(let i=0;i<5;i++)k.fillRect(O-6+i*3,O+2+i%2,2,1);
// the wound: a stain that spreads over the breast and runs down to the belly
if(q.wound){const n=q.wound;for(let i=0;i<34;i++){const a=hsh(i,3,41)%100/100,b=hsh(i,5,43)%100/100;if(a>n+.25)continue;const w=4+n*8;k.fillStyle=i%3?'#a01420':'#6e0c16';k.fillRect(Math.round(O+4-w*.6+(hsh(i,7,47)%100/100-.3)*w*1.2),Math.round(O-3+b*8),2,1+i%2)}k.fillStyle='#d8283a';k.fillRect(O+4,O-1,3,2)}
const hx=O+15,hy=O-4+Math.round((q.head||0)*4);falPoly(k,[[hx-5,hy-3],[hx-2,hy-5],[hx+3,hy-5],[hx+6,hy-2],[hx+5,hy+3],[hx-1,hy+5],[hx-5,hy+4]],C.K);falPoly(k,[[hx-4,hy-2],[hx-2,hy-4],[hx+3,hy-4],[hx+5,hy-1],[hx+4,hy+2],[hx-1,hy+4],[hx-4,hy+3]],C.head);
k.fillStyle=C.cheek;k.fillRect(hx-2,hy+1,2,3);k.fillRect(hx+2,hy+1,2,2);k.fillStyle=C.beak;k.fillRect(hx+4,hy-1,2,2);k.fillStyle=C.beakT;k.fillRect(hx+6,hy,1,3);k.fillStyle=C.beak;k.fillRect(hx+1,hy-2,2,2);k.fillStyle=C.eye;k.fillRect(hx+2,hy-2,1,1);if(q.shut){k.fillStyle=C.head;k.fillRect(hx+1,hy-2,2,2);k.fillStyle=C.eye;k.fillRect(hx+1,hy-1,2,1)}
falWing(k,O+1,O-3,up,be,fo,0);
to.save();to.imageSmoothingEnabled=false;to.translate(Math.round(x),Math.round(y));to.rotate(Math.round((q.rot||0)/(Math.PI/40))*Math.PI/40);to.drawImage(c,-O*size,-O*size,112*size,112*size);to.restore()}
//@/
// the wing positions of each move at second s
//@ falGlide y6ozhj
const falGlide=s=>({up:.85+.06*Math.sin(s*1.7),bend:-.4+.09*Math.sin(s*1.7-.8),fold:0,tail:.35+.1*Math.sin(s*1.1),rot:-.03+.04*Math.sin(s*.9),head:.1*Math.sin(s*.7)});
//@ falFlap olkgcd
const falFlap=s=>{const w=s*9;return{up:.3+.85*Math.sin(w),bend:-.55*Math.cos(w),fold:.12*Math.max(0,Math.cos(w)),tail:.5,rot:-.12,head:0}};
//@ falMix 1wmjmal
const falMix=(a,b,k)=>{const q={};for(const i of ['up','bend','fold','tail','rot','head'])q[i]=(a[i]||0)+((b[i]||0)-(a[i]||0))*k;return q};
//@/
// tips over and folds the wings, k 0 to 1
//@ falDive 165222z
const falDive=(s,k)=>falMix(falGlide(s),{up:.16+.03*Math.sin(s*31),bend:-.05,fold:.95,tail:0,rot:.95,head:.1},k*k*(3-2*k));
//@/
// from the moment the bullet hits: thrown back with the wings up, feathers, then limp and turning over
//@ falHit 1hbisgs
const falHit=(s,q0)=>{const j={up:1.35,bend:.5,fold:0,tail:1,rot:(q0.rot||0)-.75,head:-1};if(s<.1)return falMix(q0,j,s/.1);const k=Math.min(1,(s-.1)/.5),w=s*7,q=falMix(j,{up:1+.35*Math.sin(w),bend:.55+.45*Math.sin(w-1.1),fold:.2,tail:.7,rot:0,head:.6},k);q.rot=(q0.rot||0)-.75+Math.max(0,s-.1)*2.6;q.shut=s>.25;q.legs=1;q.wound=Math.min(1,s/1.1);return q};
//@ falFeathers 4bbumr
function falFeathers(x,y,n,size=1){for(let i=0;i<n;i++)P.push({x:x+(Math.random()-.5)*8*size,y:y+(Math.random()-.5)*6*size,vx:(-30+Math.random()*90)*size,vy:(-50+Math.random()*50)*size,g:26*size,l:1+Math.random()*1.1,m:2,s0:2*size,s1:size,c:[FLCOL.back,FLCOL.mid,FLCOL.belly][i%3],a:1})}
//@ falBlood new
// the bullet goes through: a spray out of the far side, a red mist and heavy drops. dir = which way the bullet flies (1 right, -1 left)
function falBlood(x,y,n=60,dir=-1,size=1){const C=['#a01420','#c01c2c','#7a0e18','#d8283a'];for(let i=0;i<n;i++){const far=i%4>0,v=(far?40+Math.random()*190:15+Math.random()*70)*size,a=(Math.random()+Math.random()-1)*.95,d=far?dir:-dir;P.push({x:x+(Math.random()-.5)*7*size,y:y+(Math.random()-.5)*5*size,vx:d*Math.cos(a)*v,vy:Math.sin(a)*v-35*size,g:170*size,l:.7+Math.random()*1.1,m:1.6,s0:(i%5?2:3)*size,s1:size,c:C[i%4],a:1})}
for(let i=0;i<n/5;i++)P.push({x:x+dir*Math.random()*14*size,y:y+(Math.random()-.5)*12*size,vx:dir*(8+Math.random()*34)*size,vy:(Math.random()-.6)*22*size,g:8,l:.5+Math.random()*.7,m:1.2,s0:3*size,s1:8*size,c:'#8a1420',a:.34})}
//@ falDrip new
// call it every step after the hit: blood that trails behind the falling bird, a little less every second. s = seconds since the hit
function falDrip(dt,x,y,vx,vy,s=0,size=1){const r=70*Math.exp(-s*.38)*dt,n=Math.floor(r)+(Math.random()<r%1?1:0);for(let i=0;i<n;i++)P.push({x:x+(Math.random()-.5)*7*size,y:y+(Math.random()-.5)*6*size,vx:vx*.45+(Math.random()-.5)*46*size,vy:vy*.35-10-Math.random()*36*size,g:120*size,l:.6+Math.random()*.9,m:1.4,s0:(Math.random()<.3?3:2)*size,s1:size,c:['#a01420','#c01c2c','#7a0e18'][i%3],a:1})}
