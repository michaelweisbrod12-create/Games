// Fighting back, fear, wrestling for the gun. Keep the "//@" lines as they are.
//@ civFight mqa7oj
function civFight(v,dt){if(!(v.fgt>0))return null;v.fgt-=dt;v.cd=(v.cd||0)-dt;const dx=pl.x-v.x,ad=Math.abs(dx);if(v.hp<9||ad>260||pl.dying>0||armed()&&Math.random()<dt*2){v.fgt=0;scare(v,{p:6,f:1,x:pl.x,q:1});return null}v.face=dx>=0?1:-1;if(v.atk)return 0;if(ad<27&&v.cd<=0&&!(pl.ko>0)&&!inside&&!pl.car&&Math.abs((v.dz||0)-(pl.dz||0))<10){swingAt(v);return 0}return ad>21?v.face*74:ad<13?-v.face*36:0}
//@ kbTick 10b9a62
function kbTick(v,dt){if(!v.kb)return;const r=Math.round(v.oy/T),x=v.x+v.kb*dt,k=O(Math.floor(x/T),r);if(k!==AIR&&k!==LADDER&&!solidT(O(Math.floor(x/T),r-1)))v.x=x;v.kb*=Math.pow(.002,dt);if(Math.abs(v.kb)<6)v.kb=0}
//@ scare psk7td
function scare(v,o){if(v.dead||v.gone||v.vendor||v.keeper||v.king)return;if(v.sc||v.panic>0&&!o.q){if(v.panic>0&&!v.sc){v.panic=Math.max(v.panic,o.p);if(o.f)v.flee=1}return}v.sc={t:o.q?.08+Math.random()*.3:.2+Math.random()*Math.random()*1.7,...o};if(v.fgt>0)v.sc=null}
//@ scareNear f5hgi9
function scareNear(x,r,o){for(const v of CIV)if(!v.gone&&!v.dead&&(v.sec||0)===(curSec>2?curSec:0)&&Math.abs(v.x-x)<r)scare(v,o)}
//@ scTick 19osc0a
function scTick(v,dt){const s=v.sc;if(!s)return;s.t-=dt;v.face=(s.x??pl.x)>=v.x?1:-1;if(s.t>0)return;v.sc=null;v.panic=s.p;if(s.f){v.flee=1;GUNX=s.x??pl.x}TX.push({x:v.x,y:v.y-44,s:'!',l:.6,c:'#ffd040'});
// now and then somebody freezes and ducks first
if(Math.random()<.22&&!s.q)v.cow=.8+Math.random()*1.8}
//@ GOUT hwiawa
let GOUT=false;
//@ gunFear ovvf6k
function gunFear(dt){const a=armed()&&!pl.wk&&!pl.ej&&!(pl.dying>0),pull=a&&!GOUT;GOUT=a;if(!a)return;const A=pl.ads>.3,c0=Math.cos(pl.ang),s0=Math.sin(pl.ang);
for(const v of CIV){if(v.gone||v.dead||v.ko>0||v.vendor||v.sc||v.panic>0||(v.sec||0)!==(curSec>2?curSec:0)||Math.abs(v.y-pl.y)>70)continue;const dx=v.x-pl.x,ad=Math.abs(dx);if(ad>300)continue;const sees=v.face*dx<0,dy=v.y-18+(v.dz||0)-(pl.y-20+(pl.dz||0)),al=dx*c0+dy*s0,off=Math.abs(-dx*s0+dy*c0),mark=al>0&&off<13+al*.05;
if(pull&&ad<230&&(sees||ad<90)||A&&mark&&ad<300||mark&&ad<150&&sees||ad<60&&sees&&Math.random()<dt*3){scare(v,{p:5,f:1,x:pl.x})}}}
//@ wob yrdl38
const wob=k=>(Math.random()-.5)*k*(3.6+Math.min(1,Math.abs(pl.vx)/110)*1.4+(pl.duck?.35:0)+(pl.ground?0:.6));
//@ fightTick 1bx1seo
function fightTick(dt){pl.guardT=Math.max(0,(pl.guardT||0)-dt);pl.ctr=Math.max(0,(pl.ctr||0)-dt);atkTick(pl,dt);wrestTick(dt);if(!inside)gunFear(dt);for(const c of COPS)if(c.atk)atkTick(c,dt);for(const v of CIV)if(v.atk)atkTick(v,dt)}
