// Healing by itself, the knife as an item, bullets, being hit by a car, shots at cars, health of cars in traffic. Keep the "//@" lines as they are.
//@ REGEN flnf2s
const REGEN=2.5;
//@ BSP 16v1rt2
const BSP=1.7,TRC=['#ffffff','#ffe2c0','#ffb870','#ff9640','#ff7c24','#f46416','#d04c10','#9c380c'];
//@ TRAF 1tpht4a
const TRAF=CSTY.map((st,i)=>{const lane=[0,2,1,3,0,2,1,3][i];return mkCar({x:(40+i*47+hsh(i,3,55)%16)*T,lane,ly:laneY(lane),dir:laneDir(lane),turn:laneDir(lane),hp:250,max:250,st,sd:700+i,cruise:(lane===1||lane===2?138:108)+hsh(i,5,55)%34,blk:0})});
//@ TRAFW w35yk6
const TRAFW=[1,3,6,0,7].map((k,i)=>{const lane=[2,0,3,1,2][i],st=CSTY[k];return mkCar({x:(1462+i*46+hsh(i,4,55)%12)*T,lane,ly:laneY(lane),dir:laneDir(lane),turn:laneDir(lane),hp:250,max:250,st:{...st,taxi:0},sd:740+i,cruise:(lane===1||lane===2?130:104)+hsh(i,6,55)%30,blk:0})});
//@ sideCars d4qcn8
const sideCars=(sec,ks,pk)=>{const X=SEC[sec].x0;return[...ks.map((k,i)=>{const lane=i%2?1:2,st=CSTY[k];return mkCar({x:(X+18+i*34)*T,lane,ly:laneY(lane),dir:laneDir(lane),turn:laneDir(lane),hp:250,max:250,st:sec===11?{...st,taxi:0}:st,sd:760+sec*10+i,cruise:88+i*9,blk:0})}),...pk.map(([tx,k,l],i)=>{const lane=l?3:0,x=(X+tx)*T;return mkCar({pk:1,px:x,x,lane,ly:l?41:8,dir:laneDir(lane),turn:laneDir(lane),hp:250,max:250,st:{...CSTY[k],taxi:0},sd:790+sec*10+i})})]};
//@ TRAF10 1oaapi8
const TRAF10=sideCars(10,[2,3,5,6],[[12,4,0],[29,1,1],[43,0,0],[60,6,0],[66,5,1],[91,7,1],[117,2,1],[131,4,0]]),TRAF11=sideCars(11,[0,7,4],[[10,3,1],[26,7,0],[41,1,0],[58,0,1],[105,6,0],[111,2,0],[96,4,1],[118,3,0],[136,1,1]]),TRAF12=sideCars(12,[1],[]),HWT=[],RTR=[TRAF,TRAFW,TRAF10,TRAF11,TRAF12,sideCars(14,[2,5,3,6],[[11,6,1],[24,3,0],[38,5,1],[52,2,0],[74,4,1],[88,6,0],[102,0,1],[126,5,0],[134,3,1]]),sideCars(15,[1,2,4,7],[[14,7,0],[22,1,1],[35,3,0],[47,4,1],[80,5,0],[97,2,1],[110,1,0],[132,6,1]]),sideCars(16,[5,1,0],[[12,1,1],[27,5,0],[44,0,1],[92,7,1],[106,1,0],[121,5,1],[136,4,0]]),sideCars(17,[3,6],[[14,1,0],[30,7,1],[62,4,0],[108,2,1]]),sideCars(18,[0,4],[[12,5,1],[28,3,0],[63,6,1],[110,1,0]]),sideCars(19,[7,1],[[16,2,0],[34,0,1],[66,5,0],[112,4,1]]),sideCars(20,[2,4,0,6,3,5],[[12,1,1],[26,7,0],[42,3,1],[56,5,0],[78,2,0],[90,6,1],[140,4,0],[156,1,1],[174,0,0],[190,5,1],[214,7,0],[236,3,1]]),sideCars(21,[5,2],[[20,0,1],[36,6,0],[70,3,1],[100,4,0]]),HWT,[[1,1,150],[5,2,330],[3,1,560],[9,2,800],[0,1,1010],[7,2,1180]].map(([k,lane,u],i)=>mkCar({x:(SEC[23].x1-u)*T,lane,ly:laneY(lane),dir:laneDir(lane),turn:laneDir(lane),hp:250,max:250,st:{...CSTY[k%8],taxi:0,...(k===9?{shape:9}:{})},sd:950+i,cruise:128+i*11,blk:0}))];
//@ shootCar 1j3pyxh
function shootCar(c,b){coverHit(b);if(c.lot)return;c.hp-=(b.dmg||10)*.5;if(c.xq||c.lp||c.tn)c.hp=Math.max(1,c.hp);if(!c.me&&!c.pol){c.scare=t+8;if(!c.dead)c.stop=0}if(c.hp<c.max*.55&&!c.glass)c.glass=1;if(c.hp<=0&&!c.dead)wreckCar(c)}
//@ hitPed 6tz8yf
function hitPed(c,sp,f){pl.hitT=t+2;pl.ga=null;pl.detained=null;pl.cover=null;pl.atk=null;SHK=.3;const y=pl.y-10;ZO=pl.dz;puff(pl.x,y,7,'#8a88a0',55);for(let i=0;i<8;i++)P.push({x:pl.x,y,vx:f*(40+Math.random()*120),vy:-40-Math.random()*90,g:360,l:.5,m:.5,s0:2,s1:2,c:'#a01818',a:1});
if(!c.me&&!c.dead){if(c.xq){c.v*=.2;c.stop=Math.max(c.stop,4)}else if(c.lp){c.lp.v*=.2;c.stop=Math.max(c.stop,4)}else if(c.tn){c.tn.v=0;c.stop=Math.max(c.stop,4)}else{c.vx*=.35;if(!c.pol)c.stop=Math.max(c.stop,5)}c.slow=.3}
if(sp>90){const ly=clamp(pl.dz-DZM,2,46);pl.dz=0;pl.duck=false;pl.ads=0;pl.slide=0;pl.ko=0;pl.vx=pl.vy=0;const s=f<0?-1:1;pl.face=s;pl.ej={ph:'fly',t:0,ly,z:10,vz:85+Math.min(110,sp*.32),vx:f*clamp(sp*.8,80,220),rot:0,cy:0,hit:sp,f:s,dm:clamp(Math.round((sp-40)*.3),14,75),lim:8,qk:1};msg='Hit by a car! Look before you cross';msgT=2.2}
else{pl.ko=1.1;pl.thud=0;pl.vx=f*120;const d=Math.max(3,Math.round((sp-15)*.2*(1-armorDef()*.6)));pl.hp=Math.max(Math.min(pl.hp,5),pl.hp-d);pl.hurt=.3;TX.push({x:pl.x+6,y:pl.y-39,s:'-'+d,l:.8,c:'#ff7060'})}ZO=0}
//@ newPol 1jr4go0
function newPol(x,dir,m,o={}){const L=dir>0?[2,3]:[0,1],c=mkCar({x,lane:L[0],ly:0,dir,turn:dir,vx:dir*(m==='patrol'?110:190),hp:500,max:500,st:POLST,sd:900+(t*7|0)%60,cruise:122,blk:0,pol:1,m,crew:2,mt:0,...o});
if(m==='resp'&&dir>0)L.reverse();const k=L.find(q=>!allCars().some(b=>Math.abs(b.ly-laneY(q))<4+carHW(b)&&Math.abs(b.x-x)<CARL*2+30))??L[0];c.lane=k;c.ly=laneY(k);if(allCars().some(b=>Math.abs(b.ly-c.ly)<4+carHW(b)&&Math.abs(b.x-x)<CARL*2+6))return null;TRAF.push(c);return c}
//@ newCross rv2ppl
function newCross(q,dir){let st;do st=CSTY[Math.random()*8|0];while(q.last===st);q.last=st;const c=mkCar({xq:q,rt:dir>0&&Math.random()<.8&&RTR[XC.indexOf(q)].some(o=>o.away&&o.awk==='side')?1:0,st:q.s===3?{...st,taxi:0}:st,perp:1,dir,turn:1,off:dir>0?-18:18,s:dir>0?-700:380,v:120,hp:250,max:250,cr:105+Math.random()*40});q.cars.push(c);xSet(c);return c}
//@ blockTick mfpj9f
function blockTick(dt){if(!pl.car||!wanted||heatLv()<2||unseen>9||Math.abs(CAR.vx)<90){RBT=Math.max(RBT,3);return}RBT-=dt;if(RBT>0)return;RBT=4;
const l=heatLv(),x=CAR.x+CAR.dir*(VWz/2+330+Math.abs(CAR.vx)*.6);if(x<20*T||x>404*T||polCars().some(c=>c.rb)||x>camX-80&&x<camX+VWz+80)return;
const L=l>3?[15,35]:[CAR.ly<25?15:35];for(const o of TRAF)if(!o.pol&&Math.abs(o.x-x)<CARL+18&&L.some(y=>Math.abs(o.ly-y)<12))resetCar(o);
if(allCars().some(o=>Math.abs(o.x-x)<CARL+16&&L.some(y=>Math.abs(o.ly-y)<11)))return;
L.forEach((ly,i)=>{const d=ly<25?-1:1;TRAF.push(mkCar({x:x+(i?5:-4),lane:ly<25?0:3,ly,dir:d,turn:d,vx:0,hp:500,max:500,st:POLST,sd:900,cruise:122,blk:0,pol:1,m:'park',crew:2,mt:0,perp:1,side:1,rb:1}))});
RBT=30;msg=l>3?'The road ahead is blocked':'Roadblock ahead, one side is open';msgT=2.4}
//@ crowdTick+1 hmamgk
Object.assign(WEAP,{knife:{name:'Edge Knife',grid:["kkkkk.......","cccccswwkeee","cccccswwkmm.","kkkkk......."],knife:1,cd:.75}});
