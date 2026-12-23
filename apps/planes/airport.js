// Airport, hangar, buying and saving planes. Keep the "//@" lines as they are.
//@ AESLOT ub4zz8
const AESLOT={moi:0,hov:0,hyd:0,bou:0,hir:0,lib:0,bat:0},aeBay=()=>AEH+176;
//@ parkSpots 1e486bq
function parkSpots(){const L=[];if(curSec===13)return L;for(const k of Object.keys(PTYPES))if(OWNED.has(k)&&!(k===PTYPE&&planeHere()&&!plane.dead&&!plane.sink))L.push([k,PSLOT[k]*T]);return L}
//@ apPlane r464gy
function apPlane(p,x0){if(p.x<OW*T||p.dead||p.sink)return;const n=p.x+p.dir*22;
if(p.x>=AED+22)p.ap=0;else if(!p.ap){if(p.y>AEC+8)p.ap=1;else if(p.y+PW<AER+4)p.ap=2;else if(n<AED){const imp=Math.abs(p.vx);p.x=AED+22;p.vx=imp*.25;if(imp>70){hurtPlane((imp-50)*10/7);sparks(AED,p.y)}}}
if(p.ap===1){if(p.y<AEC+15){p.y=AEC+15;if(p.vy<-120)sparks(p.x,AEC+2);p.vy=Math.max(0,p.vy);if(p.pitch>.1)p.pitch*=.9}if(p.x<AEH+34){const imp=Math.abs(p.vx);p.x=AEH+34;p.vx=0;if(imp>90){hurtPlane((imp-60)*10/7);sparks(AEH+10,p.y)}}}
else if(p.ap===2&&p.ground&&p.x<AE0*T+60){p.x=AE0*T+60;p.vx=0}}
//@ plX jqte57
const plX=()=>curSec===22?[HX0+40,HX1-18]:plane.x>OW*T?[AE0*T+18,SEC[13].x1*T-18]:[40,OW*T-40];
//@ airLink 1f638j1
function airLink(){if(!pl.plane||pl.dying>0||plane.dead)return false;const p=plane,go=(to,nx,hd,y)=>{const d=nx-p.x;LOAD={t:0,to,from:curSec,hd,fn(){p.x=nx;p.ap=0;if(to===13){const hi=altOf(p.y)>330;if(!hi)p.y=clamp(p.y,GY*T-165,GY*T-(p.float?8:70));p.float=0;msg=hi?'The airport is below you':'Runway ahead: slow down and set it down';msgT=3.2}pl.x=p.x;for(let i=AIRC.length-1;i>=0;i--){AIRC[i].x+=d;if(Math.abs(AIRC[i].x-p.x)>900)AIRC.splice(i,1)}for(const a of [BUL,EB,P,SHL,DEB,FL,LGT,RIB])a.length=0}};return true};
if(curSec===0&&p.x<60&&p.vx<0)return go(22,HX1-70,'over the mountains, heading west');if(curSec===22){if(p.x>HX1-26&&p.vx>0)return go(0,64,'back over the city');return true}
if(curSec===1&&p.x<480*T)return go(13,SEC[13].x1*T-60,'cleared to land, runway 22');
if(curSec===13){if(p.x>SEC[13].x1*T-26&&p.vx>0)return go(1,480*T+60,'out over the lake');if(p.x<AE0*T+26&&p.vx<0&&p.ap===2)return go(0,480*T-60,'over the rooftops, heading west');return true}return false}
//@ airWalk 782xrb
function airWalk(){if(curSec!==13||inside||pl.plane)return;if(pl.x<AED&&pl.y>AER+3&&pl.y-33<AEC){pl.y=AEC+33;pl.vy=Math.max(0,pl.vy)}
if(pl.px13!==undefined&&pl.y>AEC&&pl.y-30<GY*T-66&&(pl.px13-AEH)*(pl.x-AEH)<=0&&Math.abs(pl.px13-pl.x)<20){pl.x=pl.px13;pl.vx=0}pl.px13=pl.x}
//@ savePlanes 6fq27v
function savePlanes(){try{localStorage.setItem('geneva_planes',JSON.stringify({own:[...OWNED],up:PUP,cur:PTYPE,fo:PFO,fu:PFU}))}catch(e){}}
//@ nearParked 1p393ou
function nearParked(){if(inside||pl.plane||Math.abs(pl.y-GY*T)>4)return null;for(const [k,x] of parkSpots())if(Math.abs(pl.x-x)<26)return k;return null}
//@ takeParked 157ml7r
function takeParked(k){const x=parkSpots().find(q=>q[0]===k)[1];PTYPE=k;savePlanes();resetPlane();plane.x=x;plane.gx=x+10;boardPlane();msg='Took out the '+PT().n;msgT=1.6}
//@ PLL exndoz
const PLL=['moi','hov','hyd','bou','hir','lib','bat'],upaPrice=(k,u)=>{const n=PUP[k][u];return n>2||u==='f'&&n<PFO[k]?0:Math.round(UPA[u].pr[n]*(.7+PTYPES[k].price/130000)/100)*100};
//@ buyPlane obtpgs
function buyPlane(k){const S=shopOpen,q=PTYPES[k];if(OWNED.has(k)){S.say='That one is already yours. Check in for it at the desk.';return}if(!pay(q.price))return;OWNED.add(k);savePlanes();saveCars();S.say='Yours! Check in for the '+q.n+' at a desk.'}
//@ fitPlane 18t4izq
function fitPlane(k,u){const S=shopOpen,n=PUP[k][u];if(PTYPES[k].opt.hov&&!'tgf'.includes(u)){S.say='The hoverjet has no use for that.';return}if(n>2){S.say='There is nothing better than that.';return}if(!pay(upaPrice(k,u)))return;PUP[k][u]++;if(u==='f')PFO[k]=Math.max(PFO[k],PUP[k].f);savePlanes();saveCars();S.say=UPA[u].tn[n+1]+' fitted to the '+PTYPES[k].n+'.'}
//@ airOwn n030ly
const airOwn=()=>PLL.filter(k=>OWNED.has(k));
//@ airGo 1lm400j
function airGo(){const S=shopOpen;if(S.own)fitPlane(S.pk,UPAK[S.sel]);else buyPlane(PLL[S.sel])}
