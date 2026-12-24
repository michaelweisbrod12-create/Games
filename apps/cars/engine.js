// Engine and gearbox: gears, turbo, brakes, fuel use, exhaust flames. Keep the "//@" lines as they are.
//@ carFuel 17rs6a1
function carFuel(dt,gas){const c=MYC(),M=MYM(),cap=tankL(c),run=pl.car&&!carDry();WLV=carKg(c)/(carKg(c)-.75*(cap-clamp(c.gas,0,cap)));const v=carV(),kh=v*KPH,ac=dt>0?clamp((v-(ENG.lv??v))/dt,-400,900):0;ENG.lv=v;ENG.la=(ENG.la||0)+(ac-(ENG.la||0))*Math.min(1,dt*6);const f=gas?crzUse(kh)+Math.max(0,ENG.la)*Math.max(v,CSP.f0*.3)*CSP.w/(M.acc*CSP.f0):0;ENG.pw=0;
const U=carUse(c),r=run?U*(.05+(CAR.brn||pl.trn&&(!pl.trn.gar||pl.trn.u>0)?.35:pl.trn?0:f)):0;ENG.use=(ENG.use||0)+(Math.min(1.05,r/.3)-(ENG.use||0))*Math.min(1,dt*6);if(!run||SET.dev)return;const a=c.gas/cap;c.gas=Math.max(0,c.gas-r*dt);const b=c.gas/cap;
if(a>.15&&b<=.15){msg='Low fuel. Gas: Downtown, Georgetown, Rainier Avenue, Waterfront Parking';msgT=3.4}if(!(c.gas>0)){msg='Out of gas! Walk to a gas station and buy a gas can';msgT=4}}
//@ ENG 1ac238l
const ENG={pw:0,use:0,r:.15,g:0,s:0,b:0,sl:0,lim:0,lk:0,pop:0};
//@ engBoost 927frg
function engBoost(dt,gas,x){const q=TURB[CSP.tk];if(!q){ENG.b=0;return 1}const to=gas?clamp((x-q[0])/(q[1]-q[0]),0,1):0;ENG.b+=(to-ENG.b)*Math.min(1,dt/(to>ENG.b?q[2]:.16));return 1+(CSP.tb-1)*1.12*ENG.b}
//@ shiftTo 1kp34x
function shiftTo(g){if(g===ENG.g)return;if(g>ENG.g&&ENG.b>.5)ENG.pop=.09;ENG.g=g;ENG.s=CSP.sh*(g<ENG.g?.6:1);ENG.b*=.55}
//@ engTick 1w1f5qh
function engTick(dt,v,gas,stop,cr){const F=engTick0(dt,v,gas,stop,cr);ENG.pw=F*Math.max(v,CSP.f0*.3);return F}
//@ engTick0 16s89b9
function engTick0(dt,v,gas,stop,cr){const S=CSP,E=ENG,i=S.M.idle/S.M.red;E.lim=0;E.pop=Math.max(0,E.pop-dt);let x=v/S.V[E.g];
if(E.s>0){E.s=Math.max(0,E.s-dt);engBoost(dt,0,E.r);E.sl*=Math.exp(-9*dt);E.r+=(Math.max(i,x)-E.r)*Math.min(1,dt*13);return 0}
if(cr&&E.g<S.n-1&&v/S.V[E.g+1]>.4&&gearPull(E.g+1,v/S.V[E.g+1],1)>(airDrag(v)+12)*1.25){shiftTo(E.g+1);return 0}
if(gas>.6&&E.g<S.n-1&&x>.965-.02*E.g/S.n){shiftTo(E.g+1);return 0}
if(!(gas>.6)&&E.g<S.n-1&&x>.78&&!stop){shiftTo(E.g+1);return 0}
if(E.g>0&&!cr){const y=v/S.V[E.g-1];if(gas>.6?y<.7&&x<.62:y<(stop?.5:.34)){const g=E.g-1;if(stop){E.g=g;E.s=Math.min(.05,S.sh)}else shiftTo(g);if(gas>.6)return 0;x=v/S.V[E.g]}}
const la=gas>0?i+(.42-i)*gas:i,xx=Math.max(x,la),k=engBoost(dt,gas>.1,E.r);let F=gas>0?gearPull(E.g,Math.min(1,xx),k)*gas:0;
if(F>S.ga){E.lim=1;E.sl+=(clamp((F/S.ga-1)*3.2+.12,0,.55)-E.sl)*Math.min(1,dt*7);F=S.ga*.97}else E.sl*=Math.exp(-6*dt);
const to=Math.min(1.02,Math.max(xx,i)+E.sl*(1-x*.5));E.r+=(to-E.r)*Math.min(1,dt*(x<la?8:22));if(E.r>=1.01&&(t*30|0)%2)E.r=.97;return F}
//@ engFollow 30tij1
function engFollow(dt,v,gas){if(ENG.g>1&&v<CSP.V[1])ENG.g=1;ENG.s=0;ENG.lim=0;ENG.lk=0;const i=CSP.M.idle/CSP.M.red;engBoost(dt,gas,ENG.r);ENG.sl*=Math.exp(-5*dt);ENG.r+=(clamp(gas?Math.max(.62,v/CSP.V[ENG.g]):Math.max(i,v/CSP.V[ENG.g]),i,1)-ENG.r)*Math.min(1,dt*6)}
//@ carV 1fiaxwt
const carV=()=>pl.trn&&!pl.trn.bay?pl.trn.v||0:pl.trn&&pl.trn.bay?pl.trn.v*(pl.trn.u<1&&pl.trn.u>0?1:0):CAR.ut?CAR.ut.v||0:Math.abs(CAR.vx);
//@ brakeBy dows0h
function brakeBy(dt,cap){const lim=CSP.br>CSP.gb,a=Math.min(cap||1e9,lim?CSP.gb*.97:CSP.br),v0=Math.abs(CAR.vx);CAR.vx-=Math.sign(CAR.vx)*Math.min(v0,a*dt);if(lim&&v0>14&&!cap){ENG.lk=1;CAR.lk=1;tyreSmoke(CAR,dt,20+v0*.12)}}
//@ engFx 1qevheh
function engFx(dt){if(ENG.pop>0&&Math.random()<dt*70){const x=CAR.x-CAR.dir*28,y=roadTop(CAR.x)+CAR.ly-6;P.push({x,y,vx:-CAR.dir*(50+Math.random()*50)+CAR.vx*.6,vy:(Math.random()-.5)*14,g:0,l:.16,m:.2,s0:3,s1:1,c:['#8fc8ff','#ffb050','#ff7a28'][Math.random()*3|0],a:1,add:1})}}
