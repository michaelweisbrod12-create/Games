// Gold: the start, what people drop, hospital, insurance, bus, gas station snacks. Keep the "//@" lines as they are.
//@ gold 37osme
let gold=GOLD0??40,realGold=40,arrestW=false,arrestCount=0,shopOpen=null;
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
