// Gold: the start, what people drop, hospital, insurance, bus, gas station snacks. Keep the "//@" lines as they are.
//@ gold 1ui591i
let gold=GOLD0??0,realGold=0,arrestW=false,arrestCount=0,shopOpen=null;
//@ dropGold vewu47
function dropGold(o){if(o===pl)return;const n=o.hu?24+(Math.random()*20|0):o.king?150:o.vendor?20:o.sn?10+(Math.random()*6|0):o.civ?1+(Math.random()*6|0):4+(Math.random()*6|0);COIN.push({x:o.x+(Math.random()-.5)*10,y:o.y-10,vy:-90,n,l:60,rest:0})}
//@ INSP 101jlvj
const INSP=120,insRate=()=>INSP*(1+INS.dead);
//@ hospFee 1heueaa
const hospFee=()=>Math.min(3000,Math.round((100+(SET.dev?0:gold)*.06)/5)*5);
//@ GAMT 1id58xc
const GAMT=[10,25,50,100],SNACK=[['sand',1,9],['chips',1,5],['nrg',1,8],['cafe',1,4],['choc',2,6],['gcan',1,40]];
//@ useHelp 1phk9n9
function useHelp(k){if(k==='trade'){mdown=false;shopOpen={n:'Hunting camp',b:null,tabs:['trap','tgrub'],tab:0,kp:huNear('trade'),f:null};return}
if(k==='sell'){const c=huNear('game');if(!BAGG.length){c.say=3;c.ln='BRING ME MEAT, THEN WE TALK.';return}const v=bagV(),n=BAGG.length;gold+=v;BAGG.length=0;msg='Sold '+n+(n>1?' animals':' animal')+' for '+v+' gold';msgT=2.4;c.say=3;c.ln='GOOD KILL. COME BACK WITH MORE.';return}
if(k==='pick'){const a=gamePick(),Q=GMK[a.k];if(BAGG.length>=6){msg='You can carry 6 animals. Sell them at the camp';msgT=2.2;return}a.gone=1;BAGG.push({k:a.k,v:Math.round(Q.v*(a.q||1))});msg=Q.n.charAt(0)+Q.n.slice(1).toLowerCase()+' packed. Worth '+Math.round(Q.v*(a.q||1))+' gold at the camp';msgT=2.2;return}
const f=k==='sos'?120:10;if(k==='bus'&&gold<f&&!SET.dev){msg='The bus costs '+f+' gold';msgT=1.8;return}if(!SET.dev)gold-=Math.min(gold,f);
if(k==='sos'){const on=!CAR.gar&&rdI(CAR.x)===13;hwOff();if(on){TRK=null;TWS=null;parkCar()}curSec=3;placeIn(GRX+40,GY*T);pl.dz=6;msg=on?'The tow truck drove you and your car home':'The tow truck gave you a ride home';msgT=3}
else{curSec=8;const x=(SEC[8].x0+100)*T;placeIn(x,GY*T);pl.dz=6;msg='The night bus dropped you at King Street Station';msgT=3}
fade=1;const S=SEC[curSec];camX=Math.round(clamp(pl.x-VWz/2,S.x0*T,S.x1*T-VWz))}
//@ dvReset 1nwgnxd
function dvReset(){if(!(dvSure>t)){dvSure=t+2.5;return}dvSure=0;if(pl.car)pl.car=false;pl.trn=null;pl.plane=false;dvClear();CARS=[newCar('grillon')];CUR=0;SPOTS=1;mkAptAgain();applyCar(true);TRK=null;TWS=null;WARR=0;for(const k in GPRE)delete GPRE[k];
for(const k in PTYPES){Object.assign(PUP[k],{t:0,l:0,g:0,b:0,w:0,f:0});PFO[k]=0;PFU[k]=PTYPES[k].tank}OWNED.clear();OWNED.add('moi');OWNED.add('hov');PTYPE='moi';
INS={on:0,day:1,dead:0,items:null};pl.bill=0;saveIns();OWNA.clear();for(const s of ARMS)GEAR[s]=null;for(const k in LOOK)LOOK[k]=0;saveLook();saveArm();HB=JSON.parse(DEV0.HB);CS=JSON.parse(DEV0.CS);sel=0;held=null;CREEL.length=0;BAGG.length=0;COIN.length=0;realGold=0;TOD=19.6;DAY=1;STM.on=STM.k=0;STM.cd=200;CIV.forEach(resetCiv);respawn();parkCar();CAR.hp=CAR.max;savePlanes();saveCars();
msg='Everything is back to the start';msgT=2.6}
