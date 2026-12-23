// What a car is made of: weight, tank, wear and the numbers that come out of the fitted parts. Keep the "//@" lines as they are.
//@ carHpMax bqp8om
const carHpMax=c=>Math.round(CARM[c.id].hp*(1-.6*(c.wr||0)));
//@ carCond zkd7et
function carCond(c){const d=clamp(1-(c.hp??1e9)/carHpMax(c),0,1),w=c.wr||0;return{d,w,acc:1-.24*d-.45*w,top:1-.12*d-.24*w,brk:1-.2*d-.4*w,grip:1-.12*d-.25*w}}
//@ newCar m42nve
const newCar=id=>({id,up:{t:0,b:0,g:0,w:0,f:0,a:0,s:0},fo:0,wr:0,gas:CARM[id].tank,hp:CARM[id].hp,...(CARM[id].cargo?{guns:[],box:[]}:{})});
//@ tankL 4mm4ir
function tankL(c){return Math.round(CARM[c.id].tank*TKM[c.up.f||0])}
//@ carKg 1thvowq
function carKg(c){const M=CARM[c.id];let w=M.kg+(tankL(c)-M.tank)*2;for(const k of UPK)w+=(UPG[k].kg||[0,0,0,0])[c.up[k]||0];return w}
//@ WLV 1mjauci
let WLV=1;
//@ carDry 1h9bejm
const carDry=()=>!SET.dev&&!(MYC().gas>0);
//@ CARS 15o94nz
let CARS=[newCar('grillon')],CUR=0,SPOTS=1,GOLD0=null;
//@ NOCAR v5ooiu
const NOCAR=newCar('grillon'),MYC=()=>CARS[CUR]||NOCAR,MYM=()=>CARM[MYC().id],MYST=()=>MYM().st;
//@ carSpec yko8yn
function carSpec(c){const M=CARM[c.id],u=c.up,kg=carKg(c),w=kg/M.kg,q=carCond(c),wt=w**-.32*q.top,T3=UPG.g.m[u.g],n=M.gr.length,top=M.top*T3*wt,W=UPG.w.m[u.w],V=M.gr.map((q,i)=>q*M.top*wt*(1+(T3-1)*i/(n-1))/.45);
return{M,top,kg,w,f0:M.gr[0]*M.top/.45,vt:top/.45,V,n,A:M.acc/w*q.acc,f1:M.gr[0]*M.top/.45,tb:UPG.t.m[u.t],tk:u.t,br:M.br*UPG.b.m[u.b]/Math.sqrt(w)*q.brk,ga:M.ga*W*q.grip,gb:M.gb*W*q.grip,sh:M.sh*(1-.1*u.g),kd:M.acc/w*q.acc*M.gr[0]*M.top/top*M.dr}}
//@ CSP mjs9q4
let CSP=carSpec(MYC());
//@ mkCar pt3vdt
const mkCar=o=>({vx:0,dir:1,turn:1,slow:0,brk:0,spin:0,puff:0,sy:0,sv:0,pa:0,pv:0,pvx:0,hp:400,max:400,dead:0,stop:0,vl:0,...o});
//@ CAR 1kghcgc
const CAR=mkCar({x:142*T,ly:laneY(0),dir:-1,turn:-1,me:1});
//@ setCarSpeed 157yj1a
function setCarSpeed(v){CSET=clamp(Math.round(v/5)*5,5,setTop())}
//@ applyCar 1kuolee
function applyCar(full){const at=CSET>=setTop();CSP=carSpec(MYC());CAR.max=carHpMax(MYC());if(full){CAR.hp=clamp(MYC().hp,1,CAR.max);CAR.glass=0;CAR.dead=0;Object.assign(ENG,{r:.15,g:0,s:0,b:0,sl:0,lim:0,lk:0,pop:0})}ENG.g=Math.min(ENG.g,CSP.n-1);if(at||full)CSET=setTop();else CSET=Math.min(CSET,setTop());WHLk=null}
//@ simCar 1wvmixm
function simCar(c){const q=carCond(c),key=c.id+UPK.map(k=>c.up[k]).join('')+'|'+q.d.toFixed(2)+'|'+q.w.toFixed(2);if(SIMC[key])return SIMC[key];const s0=CSP,e0={...ENG},w0=WLV;WLV=1;CSP=carSpec(c);Object.assign(ENG,{r:.15,g:0,s:0,b:0,sl:0,lim:0,lk:0,pop:0});let v=0,T=0,t60=0,tt=0,lim=0;const V9=80/KPH;while(T<60){const F=engTick(1/60,v,1);v=clamp(v+(F-airDrag(v)-(ENG.s>0?7:3))/60,0,CSP.vt);if(ENG.lim)lim+=1/60;T+=1/60;if(!t60&&v>=V9)t60=T;if(v>=CSP.vt*.985){tt=T;break}}
const a=Math.min(CSP.br,CSP.gb),r={t80:t60,tt:tt||T,top:CSP.top,d80:V9*V9/2/a*.125,lim,blim:CSP.br>CSP.gb,ga:CSP.ga,gb:CSP.gb,n:CSP.n,kg:CSP.kg,tank:Math.round(CSP.M.tank*TKM[c.up.f||0]),grip:CSP.ga/1.34};CSP=s0;WLV=w0;Object.assign(ENG,e0);return SIMC[key]=r}
//@ carRange jl1gml
const carRange=c=>{const v=Math.min(80,carSpec(c).top*.9);return tankL(c)/(carUse(c)*(.05+crzUse(v)))*v/3600};
//@ carStats s4nsj3
function carStats(x,y,c,c2,st=8){SBH=7;if(st===8){st=7;SBH=5}const q=c=>({...simCar(c),rng:carRange(c),hp:carHpMax(c),ej:ejKmh(c)}),a=q(c),b=c2?q(c2):null,row=(i,n,k,fr,f,good)=>statBar(x,y+i*st,n,a[k],b?b[k]:null,fr,f,good);
row(0,'ACCELERATION','t80',v=>1.25/Math.sqrt(v||400),F_S,-1);row(1,'TOP SPEED','top',v=>v/300,F_KMH,1);row(2,'BRAKING','d80',v=>14/v,F_M,-1);row(3,'GRIP','grip',v=>v/420,F_P,1);row(4,'FUEL TANK','tank',v=>v/200,F_L,1);row(5,'WEIGHT','kg',v=>v/2300,F_KG,-1);row(6,'HEALTH','hp',v=>v/1100,F_HP,1);row(7,'EJECTED AT','ej',v=>v/200,F_KMH,1);if(SBH<7)row(8,'ONE TANK','rng',v=>Math.sqrt(v/220),F_KM,1);const i9=SBH<7?9:8;SBH=7;if(st>10)return;
const r=b||a;if(r.lim>.25||r.blim)ptxt(g,r.blim?'TIRES WILL LOCK WHEN BRAKING HARD':'TIRES WILL SPIN AT FULL POWER',x,y+i9*st,'#ff9a5a');else ptxt(g,'ACCELERATION 0-80, BRAKING 80-0 KM/H',x,y+i9*st,'#8f96c8')}
//@ wrC k5j26o
let wrC=null,wrH=0,wrK='';
//@ wearTick zm8m3r
function wearTick(){const c=MYC();if(!CARS.length)return;if(wrC===c&&CAR.hp<wrH-.01){c.wr=Math.min(.6,(c.wr||0)+(wrH-Math.max(0,CAR.hp))/MYM().hp*.3+(CAR.hp<=0?.06:0))}
c.hp=Math.max(1,CAR.hp);const mx=carHpMax(c);if(CAR.max!==mx){CAR.max=mx;if(CAR.hp>mx)c.hp=CAR.hp=mx}wrC=c;wrH=CAR.hp;const k=c.id+(c.wr||0).toFixed(3)+Math.round(CAR.hp/mx*40);if(k!==wrK){wrK=k;CSP=carSpec(c)}}
//@ carHurt 1qrtmwq
const carHurt=c=>(c===MYC()?CAR.hp:c.hp)<carHpMax(c)-.5||c===MYC()&&CAR.glass;
