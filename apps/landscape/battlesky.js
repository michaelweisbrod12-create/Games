// The battle around the airship in the opening scene: far fleet, dogfights, flak, tracers, falling planes, light in the clouds. Keep the "//@" lines as they are.
// Nothing here is stored: everything follows from the clock t, so a picture at the same t always looks the same.
//@ bsR new
// a number from 0 to 1 that belongs to event n of slot i
const bsR=(n,i,k)=>(hsh(n*7+k*131,i*13+k,901)>>>3)%10007/10007;
//@ bsX new
// place on the screen of map point u (0 to 1) of a layer that moves with speed p. Each next event lands far from the ones before (golden ratio)
function bsX(n,i,p,VW){const W=Math.max(1500,VW+360),u=(n*.618034+i*.381966+bsR(n,i,1)*.17)%1;return((u*W-camX*p)%W+W)%W-180}
//@ bsEv new
// slot i wakes up every T0 seconds, but each time after a different wait, and now and then not at all. f gets event number and age in seconds
function bsEv(i,T0,skip,f){const P=T0*(.8+.37*((i*.618034)%1)),v=t/P+i*.4142,n0=Math.floor(v);for(const n of [n0-1,n0]){const age=(v-n)*P-bsR(n,i,2)*P*.7;if(age>=0&&age<P&&bsR(n,i,3)>=skip)f(n,age)}}
//@/
// a ball of smoke from an explosion, age a, size s: flash, fire, then smoke that thins out and drifts
//@ bsBoom new
function bsBoom(x,y,a,s,n,i,far=0){if(a<0||a>4.2)return;x=Math.round(x+a*3);y=Math.round(y-a*2);if(a<.1){disc(g,x,y,Math.round(s*1.1),'#ffb060');disc(g,x,y,Math.round(s*.7),'#fff0c8');if(s>6){R(g,x-s*2,y,s*4,1,'#ffd9a0');R(g,x,y-s*1.6|0,1,s*3.2|0,'#ffd9a0')}return}
const k=Math.min(1,.55+a*.8),A=Math.min(1,(4.2-a)/3)*(far?.6:.85),hot=a<.45;g.globalAlpha=A;for(let j=0;j<5;j++){const q=j*1.257+bsR(n,i,20)*6,d=s*k*.75*(j?1:0),r=s*k*(.5+.4*bsR(n,i,21+j));disc(g,Math.round(x+Math.cos(q)*d),Math.round(y+Math.sin(q)*d*.8),Math.round(r),far?'#2c2438':'#17131f');disc(g,Math.round(x+Math.cos(q)*d-r*.25),Math.round(y+Math.sin(q)*d*.8-r*.3),Math.round(r*.6),hot?(a<.24?'#ff9a50':'#8a4a3c'):far?'#40344e':'#332a40')}
if(s>7&&a<1.6)for(let j=0;j<6;j++){const q=bsR(n,i,30+j)*6.28,v=s*(1.5+bsR(n,i,40+j)*2.5);R(g,Math.round(x+Math.cos(q)*v*a),Math.round(y+Math.sin(q)*v*a+a*a*16),a<.6?2:1,1,a<.8?'#ffb060':'#5a3a40')}g.globalAlpha=1}
//@ bsGlow new
// light inside a cloud, dithered from the middle outwards. Three sizes, painted once for each colour
function bsGlow(x,y,r,a,col){const q=r<34?26:r<56?44:72;g.globalAlpha=Math.min(1,a);g.drawImage(opK('gl'+q+col,()=>{const c=mkCv(q*2,q*2),k=c.getContext('2d');for(let y1=0;y1<q*2;y1++)for(let x1=0;x1<q*2;x1++){const v=Math.pow(Math.max(0,1-Math.hypot(x1-q,(y1-q)*1.3)/q),1.6)*9+OPB[(x1&3)+(y1&3)*4]/16;if(v>=1){k.globalAlpha=Math.min(.8,Math.floor(v)*.1);R(k,x1,y1,1,1,col)}}return c}),Math.round(x)-q,Math.round(y)-q);g.globalAlpha=1}
//@ BSF new
const BSF=[];
//@ bsFlash new
// for others: something blew up at map point x, y; the clouds around it light up. s = size (1 = a fighter)
function bsFlash(x,y,s=1,col='#ff9a60'){BSF.push({x,y,s,col,t});if(BSF.length>8)BSF.shift()}
//@ bsLit new
function bsLit(VW){for(const f of BSF){const a=t-f.t;if(a<0||a>.9)continue;const x=f.x-camX;if(x<-80||x>VW+80)continue;bsGlow(x,f.y-camY,40*f.s,(a<.08?1:a<.14?.5:.85*(1-(a-.14)/.76)),f.col)}}
//@ bsTrace new
// a stream of tracers from one gun that swings while it fires. pt = purple of the Empire
function bsTrace(x,y,n,i,a,s,pt){const N=6+Math.floor(bsR(n,i,5)*16),gap=.05+bsR(n,i,6)*.09,a0=-Math.PI*(.14+.72*bsR(n,i,7)),sw=(bsR(n,i,8)-.5)*.8,v=(210+bsR(n,i,9)*170)*s,life=.8+bsR(n,i,10)*.8,C=pt?['#d9c4ff','#9a62ff']:['#ffd9a0','#ff9a50'];for(let j=0;j<N;j++){const b=a-j*gap-(j>N/2?bsR(n,i,11)*.5:0);if(b<0||b>life)continue;const q=a0+sw*j/N,vx=Math.cos(q)*v,vy=Math.sin(q)*v+b*34,X=x+vx*b,Y=y+Math.sin(q)*v*b+17*b*b,h=Math.hypot(vx,vy),l=(3+5*s)*(b<life*.7?1:.5);if(Y>y+8)continue;opLine(g,X,Y,X-vx/h*l,Y-vy/h*l,C[(j+n)&1]);if(b<.05){disc(g,Math.round(x),Math.round(y),Math.round(2+s*2),'#fff0c8')}}}
//@ bsPlane new
// a plane so far away that it is a few points: body along its way, wing, tail
function bsPlane(x,y,dx,dy,s,col,lit){const h=Math.hypot(dx,dy)||1,u=dx/h,v=dy/h;opLine(g,x-u*4*s,y-v*4*s,x+u*4*s,y+v*4*s,col);opLine(g,x-u*s-v*2*s,y-v*s+Math.abs(u)*2*s,x+u*s,y+v*s,col);opLine(g,x-u*4*s,y-v*4*s,x-u*5*s+v*u*s,y-v*5*s-Math.abs(u)*2*s,col);if(lit)R(g,Math.round(x-u*5*s),Math.round(y-v*5*s),1,1,lit)}
//@ bsFight new
// two planes chasing each other in loops; the one behind fires. Every third time the first one is hit and goes down
function bsFight(n,i,a,P,VW,p,s,y0){const X=bsX(n,i,p,VW),k=bsR(n,i,4)<.5?-1:1,sp=(26+bsR(n,i,5)*30)*s,A1=20+bsR(n,i,6)*46,w1=.5+bsR(n,i,7)*.8,A2=14+bsR(n,i,8)*34,w2=.7+bsR(n,i,9)*.9,f=bsR(n,i,10)*6,Y=y0+bsR(n,i,11)*90,at=b=>[X+k*(b*sp-P*sp*.5)+Math.sin(b*w1+f)*A1*s,Y+Math.sin(b*w2+f*2)*A2*s-camY],hit=n%3===0?P*.5:1e9,col=s>.8?'#1d1730':'#3a2c48';
const one=(b,c,l)=>{const [x,y]=at(b),[x2,y2]=at(b+.05);bsPlane(x,y,x2-x,y2-y,s,c,l)};
if(a<hit)one(a,s>.8?'#5a3430':'#54384a','#ffb060');else{const b=a-hit,[hx,hy]=at(hit),x=hx+k*b*sp*.9,y=hy+b*b*26*s;for(let j=1;j<16;j++){const c=b-j*.11;if(c<0)break;g.globalAlpha=.62*(1-j/16);disc(g,Math.round(hx+k*c*sp*.9),Math.round(hy+c*c*26*s-j*.8),Math.round((1.5+j*.32)*s),j<3?'#ff9a50':'#241c2e')}g.globalAlpha=1;if(y+camY<300)bsPlane(x,y,k,b*.9,s,'#2a1c28','#ffd9a0');bsBoom(hx,hy,b,5*s+2,n,i,s<.8)}
const c=a-.55;if(c>0){one(c,col,'#9a62ff');if(a<hit)for(let j=0;j<4;j++){const fire=(c*1.3+bsR(n,i,12))%1.7;if(fire>.7)break;const u=(c*5+j*.25)%1,[x,y]=at(c),[x2,y2]=at(a+.08),h=Math.hypot(x2-x,y2-y)||1,d=(6+u*46)*s;opLine(g,x+(x2-x)/h*d,y+(y2-y)/h*d,x+(x2-x)/h*(d+4*s),y+(y2-y)/h*(d+4*s),'#d9c4ff')}}}
//@/
// the fleet: the same airship as ours, far off. l = length, f = how much haze lies over it
//@ bsShip new
function bsShip(l,f){return opK('sh'+l,()=>{const s=l/160,c=mkCv(l,Math.round(46*s)),k=c.getContext('2d'),E=EMP,P=(p,a,b,h)=>opPoly(k,p.map(([x,y])=>[x*s,y*s]),a,b,h);P([[4,16],[30,20],[48,25],[30,29],[4,35]],E.b,E.a);P([[2,24],[48,24],[48,26],[2,27]],E.d,E.b);P([[28,20],[52,16],[118,16],[142,20],[157,25],[142,29],[112,33],[50,33],[30,29]],E.e,E.a,E.g);P([[50,11],[64,7],[98,7],[124,11],[120,16],[50,16]],E.f,E.c,E.h);P([[52,33],[104,33],[98,37],[62,37]],E.c,E.a);P([[55,37],[98,37],[103,40],[97,42],[60,42]],E.d,E.a);R(k,75*s|0,2*s|0,1,Math.ceil(5*s),E.g);P([[43,31],[52,31],[55,33],[52,35],[43,35]],E.d,E.b);P([[103,31],[112,31],[115,33],[112,35],[103,35]],E.d,E.b);
for(let x=54;x<118;x+=Math.max(2.4,2/s))if(hsh(x*9|0,l,902)%4)R(k,x*s|0,13*s|0,Math.max(1,s|0),1,hsh(x|0,3,903)%3?E.p2:E.p3);for(let x=62;x<96;x+=Math.max(3,2/s))R(k,x*s|0,35*s|0,Math.max(1,s|0),1,E.p2);opLine(k,48*s,17*s,138*s,20*s,E.p1);k.globalCompositeOperation='source-atop';k.globalAlpha=f;R(k,0,0,c.width,c.height,'#6a3c5a');k.globalAlpha=1;return c})}
//@ bsFleet new
function bsFleet(VW){for(const [i,l,f,p,y,v,burn] of [[0,92,.62,.03,148,-1.6,0],[1,64,.7,.025,176,1.1,0],[2,168,.45,.06,52,2.3,0],[3,120,.55,.045,158,-.8,1],[4,56,.74,.02,96,-.9,0],[5,76,.66,.03,-20,1.7,0]]){const im=bsShip(l,f),W=Math.max(1700,VW+500),x=Math.round(((i*.618034*W+260+v*t-camX*p)%W+W)%W-240),Y=Math.round(y+Math.sin(t*.21+i*2)*2-camY);if(x>VW||x<-l)continue;const s=l/160,dir=v>0?1:-1;
if(burn)for(let j=0;j<22;j++){const u=(j+t*1.6%1)/22;g.globalAlpha=.5*(1-u);disc(g,Math.round(x+l*.45-dir*u*70+Math.sin(j*1.7+Math.floor(t*1.6))*2),Math.round(Y+13*s-u*74),Math.round(2+u*11),u<.08?'#ff8a40':u<.16?'#7a3a3c':'#241c2e')}g.globalAlpha=1;
g.save();g.translate(x+(dir<0?l:0),Y);g.scale(dir,1);if(burn)g.rotate(.09);g.drawImage(im,0,0);g.restore();if(burn&&hsh(t*9|0,1,904)%3)disc(g,Math.round(x+l*.46),Math.round(Y+15*s),2,'#ffd9a0');
// guns along the side, one after the other, each ship in its own time
bsEv(60+i,5.5,.25,(n,a)=>{const k=bsR(n,60+i,4)<.5?-1:1,N=3+n%5,up=bsR(n,60+i,5)*.9-.35;for(let j=0;j<N;j++){const b=a-j*.13-(j>2?.3:0);if(b<0||b>1.3)continue;const gx=x+l*(.3+.45*j/N),gy=Y+31*s,q=b*190;if(b<.07)disc(g,Math.round(gx),Math.round(gy),Math.max(1,Math.round(3*s)),'#f0e6ff');const X=gx+k*q,Z=gy-up*q*.6+b*b*20;opLine(g,X,Z,X-k*5,Z+up*3,'#b48cff')}})}}
//@/
// behind the clouds, far away
//@ bsFar new
function bsFar(VW,VH){for(let i=0;i<4;i++)bsEv(i,9,.1,(n,a)=>bsFight(n,i,a,9*(.8+.37*((i*.618034)%1)),VW,.08,.55,i%2?120:30));
for(let i=10;i<19;i++)bsEv(i,5.6,.15,(n,a)=>{const x=bsX(n,i,.1,VW),y=(i%3?120+bsR(n,i,4)*110:-30+bsR(n,i,4)*160)-camY,N=1+Math.floor(bsR(n,i,5)*6),dx=(bsR(n,i,6)-.5)*34,dy=(bsR(n,i,7)-.5)*16;for(let j=0;j<N;j++)bsBoom(x+dx*j+(bsR(n,i,50+j)-.5)*14,y+dy*j+(bsR(n,i,60+j)-.5)*14,a-j*(.12+bsR(n,i,8)*.3),2+bsR(n,i,70+j)*3.4,n+j,i,1)});
for(let i=20;i<27;i++)bsEv(i,3.8,.2,(n,a)=>bsTrace(bsX(n,i,.1,VW),226-camY,n,i,a,.6,bsR(n,i,12)<.35))}
//@ bsNear new
// in front of the far clouds
function bsNear(VW,VH){
// light deep in the clouds, from fights nobody sees
for(let i=30;i<36;i++)bsEv(i,3.4,.15,(n,a)=>{const u=a<.08?1:a<.16?.35:a<.24?.8:Math.max(0,1-(a-.24)*1.7);if(u>0)bsGlow(bsX(n,i,.13,VW),205+bsR(n,i,4)*80-camY,22+bsR(n,i,5)*46,u*.7,bsR(n,i,6)<.3?'#a070ff':'#ff9a60')});
for(let i=40;i<43;i++)bsEv(i,11,.15,(n,a)=>bsFight(n,i,a,11*(.8+.37*((i*.618034)%1)),VW,.2,1.15,i%2?130:50));
for(let i=44;i<50;i++)bsEv(i,6.4,.25,(n,a)=>{const x=bsX(n,i,.2,VW),y=(i%3?130+bsR(n,i,4)*120:-10+bsR(n,i,4)*150)-camY;if(bsR(n,i,5)<.45)bsBoom(x,y,a,8+bsR(n,i,6)*7,n,i);else{const N=2+Math.floor(bsR(n,i,7)*4);for(let j=0;j<N;j++)bsBoom(x+(bsR(n,i,50+j)-.5)*110,y+(bsR(n,i,60+j)-.5)*60,a-j*(.18+bsR(n,i,70+j)*.4),4+bsR(n,i,80+j)*4,n+j,i)}});
for(let i=50;i<55;i++)bsEv(i,4.6,.25,(n,a)=>bsTrace(bsX(n,i,.2,VW),285-camY,n,i,a,1.15,bsR(n,i,12)<.4));
// a rocket with a tail of smoke that bends on its way
for(let i=55;i<57;i++)bsEv(i,10,.3,(n,a)=>{const x=bsX(n,i,.2,VW),k=bsR(n,i,4)<.5?-1:1,L=2.6,c=bsR(n,i,5)*60-20,at=b=>[x+k*(b*b*34+b*20),270-b*74+Math.sin(b*2.4)*c*.4-camY];for(let j=0;j<26;j++){const b=j*.1;if(b>Math.min(a,L))break;const z=a-b;if(z>2.6)continue;const [X,Y]=at(b);g.globalAlpha=.5*(1-z/2.6);disc(g,Math.round(X+z*2),Math.round(Y),Math.round(1+z*1.7),z<.15?'#ffd9a0':'#4a3c54')}g.globalAlpha=1;if(a<L){const [X,Y]=at(a);R(g,Math.round(X)-1,Math.round(Y)-1,3,2,'#fff0c8')}else bsBoom(...at(L),a-L,9,n,i)})}
//@/
// the sky itself: a low red sun, smoke over the horizon, a ceiling of storm cloud above
//@ bsSky new
function bsSky(VW,VH){const X=Math.round(VW*.3+90-camX*.02),Y=Math.round(196-camY);g.drawImage(opK('sun',()=>{const c=mkCv(480,480),k=c.getContext('2d');for(let y=0;y<480;y+=2)for(let x=0;x<480;x+=2){const d=Math.hypot(x-240,(y-240)*1.25)/240,v=Math.pow(Math.max(0,1-d),2.2)*13+OPB[(x>>1&3)+(y>>1&3)*4]/16;if(v>=1){k.globalAlpha=Math.min(.62,Math.floor(v)*.055);R(k,x,y,2,2,'#ff9a5a')}}return c}),X-240,Y-240);g.globalAlpha=.85;disc(g,X,Y,21,'#ffb070');g.globalAlpha=1;disc(g,X,Y,18,'#ffd09a');for(let i=0;i<5;i++)R(g,X-24,Y-10+i*7,48,1+i%3,'#b0604e');
for(let i=0;i<46;i++){const x=((hsh(i,5,905)%1600-camX*.01)%1600+1600)%1600,y=-260+hsh(i,6,905)%250-camY;if(x<VW&&y>0&&y<VH){g.globalAlpha=.25+.3*(hsh(i,(t*2|0)+i,906)%3)/2;R(g,x|0,y,1,1,'#cbb8e8')}}g.globalAlpha=1;
// columns of smoke from below, bent by the wind
for(let i=0;i<4;i++){const x0=((i*.618034*1500+120-camX*.04)%1500+1500)%1500-120;if(x0>VW+120)continue;for(let j=0;j<20;j++){const u=(j+(t*.35+i*.3)%1)/20;g.globalAlpha=.34*(1-u);const h=hsh(j-Math.floor(t*.35+i*.3),i,908);disc(g,Math.round(x0+u*u*(60+i*24)+Math.sin(u*7+i)*6+(h%11-5)*(.5+u)),Math.round(230-u*(150+i*22)-camY),Math.round(4+u*(15+i*3)+(h>>4)%5),(h>>7)%3?'#241a30':'#33233e')}}g.globalAlpha=1}
//@ bsRoof new
function bsRoof(VW,VH){const im=opK('w8',()=>{const w=x=>50+22*Math.sin(x/1024*Math.PI*4+1)+15*Math.sin(x/1024*Math.PI*10),s=opBank(1024,170,47,['#584a6c','#3f3558','#2d2648','#201b38','#17142a'],w,17),c=mkCv(1024,170),k=c.getContext('2d');k.translate(0,170);k.scale(1,-1);k.drawImage(s,0,0);return c}),y=-128-camY;if(y+170<0)return;opTile(im,camX*.16+t*5,y,VW);if(y>0)R(g,0,0,VW,Math.round(y),'#17142a');
for(let i=70;i<73;i++)bsEv(i,6,.3,(n,a)=>{const u=a<.07?1:a<.14?.2:Math.max(0,.8-(a-.14)*2);if(u>0)bsGlow(bsX(n,i,.16,VW),y+60+bsR(n,i,4)*50,24+bsR(n,i,5)*40,u*.55,bsR(n,i,6)<.5?'#c8a8ff':'#ffa070')})}
//@ bsAsh new
// ash and sparks blown past, close by
function bsAsh(VW,VH){for(let i=0;i<Math.round(VW/22);i++){const v=60+hsh(i,1,907)%120,W=VW+60,x=((hsh(i,2,907)%W-t*v-camX*1.1)%W+W)%W-30,y=((hsh(i,3,907)%(VH+40)+t*(6+v*.1)+Math.sin(t*1.3+i)*9-camY)%(VH+40)+VH+40)%(VH+40)-20,q=hsh(i,4,907)%5;g.globalAlpha=q?.4:.9;R(g,x|0,y|0,q>2?2:1,1,q?'#8a7a94':'#ffb060')}g.globalAlpha=1}
