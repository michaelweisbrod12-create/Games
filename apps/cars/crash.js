// Cars hitting each other, damage, wrecks. Keep the "//@" lines as they are.
//@ carKnock 1wxzqem
function carKnock(a,b,hard,x,y,s){for(let i=0,n=Math.round(clamp(hard/5,4,46));i<n;i++){const v=(40+Math.random()*190)*(.5+hard/260);spark(x+(Math.random()-.5)*5,y-3-Math.random()*8,(Math.random()-.5)*2*v+(a.vx+b.vx)*.3,-Math.random()*v*.8,.15+Math.random()*.55)}
if(hard>70){puff(x,y-6,Math.round(hard/30),'#8a86a8',40);LGT.push({x,y:y-6,r:18+hard*.08,c:'#ff7a28',l:.12,m:.12,w:6})}
const d=Math.round(Math.pow(Math.max(0,hard-35),2)/520);for(const c of [a,b]){c.bv=(c.bv||0)-Math.min(60,hard*.28);c.pv=(c.pv||0)+(c===a?1:-1)*s*Math.min(2.4,hard*.011);if(d>=1&&!c.dead){const hv=(a.me||b.me)&&MYM().mass,dd=c.me?Math.max(1,Math.round(d*(hv?.4:1)*(1-.13*(MYC().up.a||0)))):hv?Math.round(d*1.7):d;c.hp-=dd;TX.push({x:c.x,y:roadTop(c.x)+c.ly-30,s:'-'+dd,l:.8,c:c.me?'#ff8a70':'#ffb070'});if(c.hp<=0)wreckCar(c)}if(!c.me&&!c.pol&&hard>18)c.stop=c.hw?1:Math.max(c.stop,14)}if((a.me||b.me)&&hard>18)playerCrash(a.me?b:a,hard)}
//@ wreckCar zs3phv
function wreckCar(c){c.hp=0;c.dead=c.me?25:40;puff(c.x,roadTop(c.x)+c.ly-14,14,'#2c2c3a',60);if(c.me){if(pl.car&&!c.noex)exitCar();msg='Your car is wrecked. It goes back to your garage, still damaged';msgT=3}}
//@ hitCars d15y70
function hitCars(dt){const L=allCars().filter(c=>!(c.me&&pl.trn));for(let r=0;r<2;r++)for(let i=0;i<L.length;i++)for(let j=i+1;j<L.length;j++){const a=L[i],b=L[j],dx=b.x-a.x,dy=b.ly-a.ly;if(a.xq&&b.xq||(a.lp||b.lp)&&!a.me&&!b.me||a.tn&&b.tn)continue;const ox=carHL(a)+carHL(b)-Math.abs(dx),oy=carHW(a)+carHW(b)-Math.abs(dy);if(ox<=0||oy<=0)continue;
const s=dx>=0?1:-1,close=(a.vx-b.vx)*s;
if(oy<2.6&&ox>5&&!(a.perp>.5||b.perp>.5)){// side by side: push them apart across the road
const q=dy>=0?1:-1,rub=Math.abs(a.vx-b.vx),HE=curSec===HWS2?11.5:1,fa=a.ly-q*oy/2<laneY(0)-HE||a.ly-q*oy/2>laneY(3)+HE,fb=b.ly+q*oy/2<laneY(0)-HE||b.ly+q*oy/2>laneY(3)+HE;a.ly-=q*(fa?0:fb?oy:oy/2);b.ly+=q*(fb?0:fa?oy:oy/2);if(a.me)a.vl*=.3;if(b.me)b.vl*=.3;
if(rub>40&&Math.random()<.5){const x=(a.x+b.x)/2+(Math.random()-.5)*ox,y=roadTop(x)+Math.min(a.ly,b.ly);for(let k=0;k<3;k++)spark(x,y-3-Math.random()*4,(a.vx+b.vx)*.3+(Math.random()-.5)*120,-20-Math.random()*90,.12+Math.random()*.3)}
if(rub>60&&!(a.rub>t)){a.rub=b.rub=t+.5;carKnock(a,b,35+rub*.22,(a.x+b.x)/2,roadTop(a.x)+Math.max(a.ly,b.ly)-2,0)}}
else{// nose or tail: neither can pass, the push is shared
const q=rdOf(a),lo=q.x0*T+(q.lw?-48:32),hi=q.x1*T-(q.le?-48:48),fa=s>0?a.x-ox/2<lo:a.x+ox/2>hi,fb=s>0?b.x+ox/2>hi:b.x-ox/2<lo;a.x-=s*(fa?0:fb?ox:ox/2);b.x+=s*(fb?0:fa?ox:ox/2);
if(close>0){const me=a.me?a:b.me?b:null,v1=me?me.vx:0,out=me&&pl.car&&close>=ejV()&&Math.abs(v1)>=75;if(out)CAR.noex=1;const m=(a.vx+b.vx)/2,e=close*.12;if(close>14)carKnock(a,b,close,a.x+s*carHL(a),roadTop(a.x)+Math.max(a.ly,b.ly)-4,s);a.vx=m-s*e;b.vx=m+s*e;if(out){CAR.noex=0;ejectPl(v1,close)}}}}}
//@ resetCar cjfw94
function resetCar(c){if(c.hw){hwSpawn(c);return}if(c.me){if(!pl.car){parkCar();c.hp=c.max;c.glass=0;if(CARS.length){const q=MYC();q.gas=Math.max(q.gas,tankL(q)*.25)}}return}if(c.pol||c.xq)return;if(c.pk){Object.assign(c,{x:c.px,ly:laneY(c.lane)+(c.lane?1:-2),hp:c.max,dead:0,stop:0,vx:0,w:null});return}const nx=(c.me?[142*T]:(q=>[(q.x0+6)*T,q.sec===0?CDS.xs-12:(q.x1-8)*T,(q.x0+16)*T,q.sec===0?CDS.xs-12:(q.x1-18)*T])(rdOf(c))).find(x=>offCam(x)&&!allCars().some(o=>o!==c&&Math.abs(o.x-x)<70));if(nx===undefined)return;const k=c.me?0:rdOf(c).two?nx<(rdOf(c).x0+rdOf(c).x1)/2*T?2:1:nx<(rdOf(c).x0+rdOf(c).x1)/2*T?3-(hsh(nx,c.sd,t|0)%2):hsh(nx,c.sd,t|0)%2;Object.assign(c,{away:0,tn:null,lp:null,ut:null,yw:null,perp:0,brn:0,lk:0,xc:null,glass:0,dead:0,hp:c.max,stop:0,vx:0,x:nx,w:null,lane:k,ly:laneY(k),dir:laneDir(k),turn:laneDir(k),idle:0,blk:0})}
//@ playerCrash 1c11mu0
function playerCrash(o,hard){if(!pl.car||Math.abs(CAR.vx)<22||curSec!==0)return;if(o.pol){if(PH>0){crime(5);return}if(o.m==='pull'&&o.mt<2)return;if(o.m==='pull'||o.m==='stopd'){flee(o,'You rammed a police car');return}startPull(o,'You hit a police car',250);return}
if(PH>0)return;const c=polCars().filter(q=>q.m==='patrol'&&!q.dead&&Math.abs(q.x-CAR.x)<520)[0];if(c)startPull(c,'You hit another car',120);else if(!PREQ&&(COPS.some(q=>!q.sn&&!q.dead&&secOf(q.x)===0&&Math.abs(q.x-CAR.x)<320)||hard>90))PREQ={t:5+Math.random()*4,why:'You hit another car',fine:120}}
