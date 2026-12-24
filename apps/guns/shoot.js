// Aim, spread, muzzle flash, tracers, reloading. Keep the "//@" lines as they are.
//@ flashInit 1k4lnic
function flashInit(f){f.m=f.l=clamp(f.l,.05,.1);f.pw=f.pw||(f.l>.09?1.5:1);f.sp=f.sp||620;f.sd=Math.random()*1e4|0;f.as=f.as||[f.a];const n=Math.round(3+f.pw*4);for(let i=0;i<n;i++){const a=f.as[i%f.as.length]+(Math.random()+Math.random()-1)*.22,v=(130+Math.random()*330)*(.6+f.pw*.4);spark(f.x,f.y,Math.cos(a)*v+(f.vx||0),Math.sin(a)*v+(f.vy||0),.04+Math.random()*.13)}
for(let i=0;i<2+f.pw;i++){const v=16+Math.random()*44;P.push({x:f.x+Math.cos(f.a)*4,y:f.y+Math.sin(f.a)*4,vx:Math.cos(f.a)*v+(f.vx||0)*.6+(Math.random()-.5)*8,vy:Math.sin(f.a)*v+(f.vy||0)*.6-6-Math.random()*8,g:-10,l:.35+Math.random()*.4,m:.75,s0:1,s1:4,c:'#9a94a4',a:.2})}}
//@ flame 1x50e8u
function flame(x,y,a,L,W,tail,sd,al,C){const c=Math.cos(a),s2=Math.sin(a);g.globalCompositeOperation='source-over';for(let d=Math.floor(tail);d<L;d++){if(tAt(x+c*d+camX,y+s2*d+camY)===1)break;const u=d/L,w=W*Math.pow(Math.sin(Math.PI*Math.pow(clamp(u*.94+.05,0,1),.62)),.85)*(.72+(hsh(d>>1,sd)%60)/100),h=Math.round(w);
for(let q=-h;q<=h;q++){const e=Math.abs(q)/(w+.6),z=e*.75+u*.8;g.globalAlpha=al*(1-u*.45);R(g,Math.round(x+c*d-s2*q),Math.round(y+s2*d+c*q),1,1,C?C[z<.24?1:z<.46?2:z<.76?3:z<1.08?4:6]:z<.24?'#fff6e8':z<.46?'#ffc68a':z<.76?'#ff9640':z<1.08?'#ff6e1c':'#cc420e')}}g.globalAlpha=1;g.globalCompositeOperation='lighter'}
//@ drawFlash 1tp41jb
function drawFlash(f,x,y){const m=f.m||.07,k=clamp(f.l/m,0,1),age=m-f.l,pw=f.pw||1,LM=13+pw*11,L=Math.min(LM,7+f.sp*BSP*age*.5+LM*.45),tail=k<.6?L*(1-k/.6)*.75:0,W=(1.1+pw*1.05)*(.55+.45*k),c=Math.cos(f.a),s2=Math.sin(f.a),sd=(f.sd||1)+(age*60|0)*17,al=Math.min(1,k*1.7);
glow(x+c*L*.5,y+s2*L*.5,20+pw*17,f.trc?f.trc[4]:'#ff5e14',.5*k);
const A=f.as||[f.a];if(A.length>1)for(const q of A)flame(x,y,q,L*(.75+(hsh(q*99|0,sd)%30)/100),W*.5,tail,sd,al,f.trc);else flame(x,y,f.a,L,W,tail,sd,al,f.trc);
if(k>.45)for(const q of [-1,1])flame(x,y,f.a+q*1.15,2+pw*3.2,.9,0,sd+q,al*.8,f.trc);
if(k>.5)glow(x+c*2,y+s2*2,3+pw,f.trc?f.trc[2]:'#ffd0a0',.6*k)}
//@ drawTracer m1vjjo
function drawTracer(b){const C=b.trc||TRC,sp=Math.hypot(b.vx,b.vy)||1,ux=b.vx/sp,uy=b.vy/sp,L=b.uw?Math.max(2,Math.min(10,sp*BSP*.012)):Math.min(b.big?44:30,Math.max(12,sp*BSP*.016)),x=b.x-camX,y=b.y+(b.dz||0)-camY;
if(!b.uw){glow(x,y,b.big?7:4,b.trc?C[3]:'#ff8a30',.6);glow(x-ux*6,y-uy*6,b.big?12:7,b.trc?C[4]:'#ff6a18',.22)}
for(let s2=0;s2<L;s2++){const k=s2/L;g.globalAlpha=1-k*.85;R(g,Math.round(x-ux*s2),Math.round(y-uy*s2),b.big&&k<.6?2:1,b.big&&k<.6?2:1,C[Math.min(7,Math.floor(k*8))])}g.globalAlpha=1;R(g,Math.round(x)-1,Math.round(y),2,1,'#ffffff')}
//@ startReload 17vs2m2
function startReload(){const cur=HB[sel],Wp=cur&&WEAP[cur.id];if(!Wp||!Wp.mag||pl.reloading>0||pl.dying>0||cur.jam)return;if(magOf(cur)>=magCap(cur))return;
if(reserveOf(Wp.ammo)<=0){msg='No '+WEAP[Wp.ammo].name;msgT=1.2;return}pl.reloading=pl.relMax=Wp.reload*attMods(cur).rel;pl.relSlot=sel}
//@ finishReload 1boob00
function finishReload(){const cur=HB[sel],Wp=WEAP[cur.id];let need=magCap(cur)-magOf(cur);for(let i=0;i<HB.length&&need>0;i++){const q=HB[i];if(q&&q.id===Wp.ammo){const k=Math.min(need,q.n);q.n-=k;need-=k;cur.mag=magOf(cur)+k;if(q.n<=0)HB[i]=null}}puff(pl.x+pl.face*6,pl.y-12,3,'#c8c0b8',20)}
//@ aimErr ne7lzr
function aimErr(Wp){if(!Wp||Wp.tonic)return 0;if(pl.ko>0)return .6;const mf=Wp.minF||.2;return((pl.spread||0)+Wp.acc*(mf+(1-mf)*pl.inst))*(pl.duck?.5:1)*(1-.7*(pl.ads||0))}
