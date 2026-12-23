// How weight, parts and height add up to what a plane can do. Keep the "//@" lines as they are.
//@ planeTank u7z99s
function planeTank(k,f){return Math.round(PTYPES[k].tank*TKM[f??PUP[k].f])}
//@ planeKg 1m0bo0g
function planeKg(k,u,q=10){const P=PTYPES[k],cap=planeTank(k,u.f);let w=P.kg+(cap-P.tank)*.8;for(const i of UPAK)w+=P.kg*((UPA[i].kg||[0,0,0,0])[u[i]]);return w-.8*cap*(1-q/10)}
//@ planeDry v1wjfk
const planeDry=()=>!SET.dev&&!(PFU[PTYPE]>0),fuelQ=k=>SET.dev?10:clamp(Math.ceil(PFU[k]/planeTank(k)*10),0,10),pLive=()=>pspec(PTYPE,null,fuelQ(PTYPE));
//@ PSC im9irk
const PSC={};
//@ pspec 1tco099
function pspec(k,up,fq=10){const q=PTYPES[k]||PTYPES.moi,u=up||PUP[k]||PUP.moi,key=k+UPAK.map(i=>u[i]).join('')+'.'+fq;if(PSC[key])return PSC[key];const kg=planeKg(PTYPES[k]?k:'moi',u,fq),w=kg/q.kg,wt=w**-.3;
if(q.opt.hov)return PSC[key]={...q,kg,thr:q.thr*UPA.t.m[u.t]/w,max:q.max*UPA.g.m[u.g]*wt,br:0};
const wf=UPA.l.m[u.l]*Math.sqrt(w),max=q.max*UPA.g.m[u.g]*wt,T0=q.T0/w,r=Math.min(.98,Math.exp(-.9*q.H0/AHS)*wf*wf),x=(1-Math.sqrt(1-r*r))/r,vmd=max*Math.sqrt(x),cd=T0/(max*max*(1+x*x));
return PSC[key]={...q,kg,max,vs:q.vs*wf,T0:T0*UPA.t.m[u.t],sc:UPA.t.sc[u.t],tk:u.t,cd,ci:cd*vmd**4,mb:vmd/(q.vs*wf),br:95*UPA.b.m[u.b]/Math.sqrt(w),gb:104*UPA.w.m[u.w],hard:150*(1+(UPA.w.m[u.w]-1)*.7)}}
//@ thrAt bq5zv3
const thrAt=(S,rho)=>S.T0*Math.min(1,rho/S.sc)**.9,dragAt=(S,rho,s)=>S.cd*rho*s*s+S.ci/(rho*s*s);
//@ PSM 1ggbbf3
const PSM={},CLMIN=5;
//@ planeSim 97ldj2
function planeSim(k,up){const S=pspec(k,up),key=k+UPAK.map(i=>(up||PUP[k])[i]).join('');if(PSM[key])return PSM[key];if(S.opt.hov)return PSM[key]={hov:1,top:S.max,to:0,run:0,sec:0,ceil:0,t100:100/(S.thr-40),kg:S.kg,tank:planeTank(k,(up||PUP[k]).f)};
let v=0,x=0,s=0,th=0;while(v<S.vs*TKO&&s<90){th=Math.min(1,th+1/60/S.sp);v+=(S.T0*th-S.cd*v*v-6)/60;x+=v/60;s+=1/60}
let h=0;for(;h<SKYTOP;h+=10){const rho=airD(h),v=S.vs/Math.sqrt(rho)*Math.max(1.17,S.mb*.86+.05);if(v*(thrAt(S,rho)*(1+GUP)-S.cd/(1+GUP)*rho*v*v-S.ci/(rho*v*v))/PGE<CLMIN)break}
let t1=0,v1=0,q1=0;while(v1<100&&t1<60){q1=Math.min(1,q1+1/60/S.sp);v1+=(S.T0*q1-S.cd*v1*v1-6)/60;t1+=1/60}
return PSM[key]={top:S.max*(1+GUP),to:S.vs*TKO,run:x*PMET,sec:s,ceil:h*PMET,t100:t1,brk:S.vs*S.vs/2/(Math.min(S.br,S.gb)+6)*PMET,kg:S.kg,tank:planeTank(k,(up||PUP[k]).f)}}
//@ TKO 1unnxkq
const TKO=1.07*1.5,GUP=.15,HGV=50;
//@ CONT cgy4wm
const CONT=[];
//@ planeStats 1fj7899
function planeStats(x,y,k,u2,st=9){const a=planeSim(k),b=u2?planeSim(k,u2):null,row=(i,n,q,fr,f,good)=>statBar(x,y+i*st,n,a[q],b?b[q]:null,fr,f,good);
row(0,'ACCELERATION','t100',v=>1/Math.sqrt(v)*.9,F_S,-1);row(1,'TOP SPEED','top',v=>v/900,F_KMH,1);if(a.hov){row(2,'FUEL TANK','tank',v=>v/800,F_L,1);row(3,'WEIGHT','kg',v=>Math.sqrt(v/5500),F_KG,-1);ptxt(g,'HOVERS ONE STORY HIGH, NEEDS NO RUNWAY',x,y+4*st,'#8f96c8');return}
row(2,'ALTITUDE','ceil',v=>Math.sqrt(v/22000),F_ALT,1);row(3,'TAKEOFF','run',v=>Math.sqrt(120/v),F_M,-1);row(4,'BRAKING','brk',v=>Math.sqrt(60/v),F_M,-1);row(5,'FUEL TANK','tank',v=>Math.sqrt(v/800),F_L,1);row(6,'WEIGHT','kg',v=>Math.sqrt(v/5500),F_KG,-1)}
