// The stores with departments: what they sell and how the list looks. Keep the "//@" lines as they are.
//@ DEPT 13xbn33
const DEPT={
trap:{n:'Rifles',t:'Rifles and ammo',c:'#ff8a3a',wp:'#2a2e48',props:['crate'],items:[['hunt',1,480],['a300',6,22],['a300',12,40],['a45',12,14],['shell',5,8]]},
tgrub:{n:'Supplies',t:'Supplies',c:'#ffd0a0',wp:'#2a2e48',props:['crate'],items:[['bandage',2,18],['tonic',1,15],['gruyere',2,16],['hotchoc',1,8]]},
bakery:{small:['plant','barrel'],n:'Bakery',t:'Bakery',c:'#ffb870',wp:'#2a2e48',props:['jars','cheese','basket','jars','plant'],items:[['bread',1,5],['bread',4,18],['sand',1,9]]},
deli:{n:'Deli',t:'Deli',c:'#ffe070',wp:'#2a2e48',props:['cheese'],items:[['gruyere',1,9],['apple',3,3],['fondue',1,24]]},
sweets:{n:'Sweets',t:'Sweets',c:'#ff9ac8',wp:'#2a2e48',props:['jars'],items:[['choc',2,6],['chips',2,6]]},
choco:{small:['plant','painting'],n:'Chocolates',t:'Chocolate',c:'#d8a070',wp:'#1f213a',props:['chocs','jars','chocs','plant'],items:[['choc',2,5],['choc',6,13]]},
hot:{n:'Hot drinks',t:'Hot drinks',c:'#ffb870',wp:'#1f213a',props:['jars'],items:[['hotchoc',1,8],['hotchoc',3,21],['cafe',1,6]]},
pharm:{small:['plant','painting'],n:'Medicine',t:'Medicine',c:'#7af0c0',wp:'#2c403c',props:['bottles','case','bottles','plant'],items:[['bandage',1,10],['bandage',3,27]]},
tonics:{n:'Tonics',t:'Tonics',c:'#a0ffb0',wp:'#2c403c',props:['bottles'],items:[['tonic',1,15],['tonic',3,40],['gtonic',1,45],['nrg',1,9]]},
light:{small:['plant','painting'],n:'Light armor',t:'Light armor',c:'#ffb040',wp:'#2c2748',props:['rack','manikin','rack','painting'],armor:['scrap'],items:[]},
medium:{n:'Medium armor',t:'Medium',c:'#d88460',wp:'#2c2748',props:['manikin'],armor:['bronze'],items:[]},
heavy:{n:'Heavy armor',t:'Heavy',c:'#d4d6dc',wp:'#2c2748',props:['manikin'],armor:['steel'],items:[]},
armc:{small:['crate','painting'],n:'Smuggled armor',t:'Armor',c:'#20e8ff',wp:'#26243c',props:['manikin','crate'],armor:['carbon'],items:[]},
guns:{small:['crate','painting'],n:'Sidearms',t:'Sidearms',c:'#ff9a5a',wp:'#292a39',props:['gunrack','ammo','gunrack','case'],items:[['knife',1,25],['pistol',1,45],['revolver',1,60]]},
longg:{n:'Long guns',t:'Long guns',c:'#ff6a5a',wp:'#292a39',props:['gunrack'],items:[['shotgun',1,90],['rifle',1,180]]},
ammo:{small:['crate','barrel'],n:'Ammunition',t:'Ammo',c:'#ffd040',wp:'#25283c',props:['ammo','jars','ammo','crate'],items:[['a9',12,6],['a45',6,8],['shell',5,8],['a75',5,12],['cell',40,10]]},
atts:{n:'Attachments',t:'Attachments',c:'#c08aff',wp:'#292a39',props:['case'],ws:1,items:[]},
kiosk:{n:'Kiosk',t:'Kiosk',c:'#8ff0ff',wp:'#25283c',props:['jars'],items:[['hotchoc',1,8],['chips',2,6],['nrg',1,9],['choc',2,6]]},
eng:{small:['crate','barrel'],n:'Energy weapons',t:'Energy guns',c:'#8a7aff',wp:'#2f3040',props:['gears','engine','pipes','ammo'],items:[['tesla',1,140],['cell',40,9]]},
tools:{n:'Tools',t:'Tools',c:'#9ab8ff',wp:'#2f3040',props:['pipes'],items:[['kit',1,40],['gcan',1,40]]},
tavern:{small:['barrel','plant'],n:'Bar',t:'Drinks',c:'#ffb870',wp:'#222546',props:['table','barrel','fire','table'],items:[['hotchoc',1,7],['cafe',1,6],['nrg',1,9]]},
kitchen:{n:'Kitchen',t:'Food',c:'#ffe070',wp:'#222546',props:['table'],items:[['fondue',1,20],['bread',1,4],['gruyere',1,8],['apple',3,3]]},
smug:{small:['crate','barrel'],n:'Smuggled ammo',t:'Ammo',c:'#ffd040',wp:'#2a2b3a',props:['crate','ammo','barrel'],items:[['a9',12,5],['a45',6,7],['shell',5,7],['a75',5,10],['cell',40,8]]},
used:{n:'Second hand',t:'Second hand',c:'#ff9a5a',wp:'#2a2b3a',props:['case'],items:[['pistol',1,35],['revolver',1,50],['shotgun',1,78],['tonic',1,14]]},
tackle:{small:['barrel','crate'],n:'Fishing tackle',t:'Tackle',c:'#7ad8ff',wp:'#2e4448',props:['basket','barrel','crate'],items:[['rod',1,25]]},
fishsell:{small:['barrel'],n:'Sell your fish',t:'Sell fish',c:'#88e0cb',sell:1,wp:'#2e4448',props:['barrel'],items:[]},
aero:{small:['crate','painting'],n:'Aviation',t:'Aviation',c:'#9ae8ff',wp:'#2a2b3a',props:['prop','engine'],items:[['P:hyd',1,65000],['P:bou',1,105000],['P:hir',1,160000],['P:lib',1,270000],['P:bat',1,480000],['kit',1,35]]}};
//@ DESC 1yjggrt
const DESC={pistol:'Reliable 12-shot sidearm. Uses 9mm',revolver:'Six heavy .45 rounds. Hits hard',shotgun:'Six-pellet spread, brutal up close',tesla:'Rapid lightning bolts. Uses cells',rifle:'Long gun, 5 rounds of 7.5mm',
a9:'For the Pulse Pistol',a45:'For the Magnum Revolver',shell:'For the Scattergun',cell:'For the Arc Rifle',a75:'For the Cascade Rifle',
apple:'Crisp Washington apple. +20 HP',tonic:'Bubbling green draught. +50 HP',bread:'Fresh baguette. +25 HP',gruyere:'Aged Gruyère wedge. +35 HP',choc:'Smooth milk chocolate. +15 HP',hotchoc:'Steaming hot chocolate. +30 HP',fondue:'A whole pot of fondue. +90 HP',
bandage:'Mends wounds, cures a limp. +30 HP',gtonic:'Golden elixir. Full health',kit:'Fully repairs your parked plane',rod:'Cast at water, hold to keep the fish in the zone',sand:'Ham, cheese and salad. +40 HP',chips:'Paprika chips. +15 HP',nrg:'Fizzy and very sweet. +30 HP',cafe:'Black coffee. +15 HP',gcan:'Fills up a car that ran dry'};
//@ SHP 193wgw7
const SHP={x:16,y:6,w:352,h:204},shopRows=()=>{const D=DEPT[shopOpen.tabs[shopOpen.tab]];return D.sell?CREEL.slice(0,6).map((f,i)=>['F:'+i,1,fishPrice(f)]):D.items},shopTX=()=>{const T0=shopOpen.tabs.map(d=>DEPT[d].t.length*8+14),n=T0.length,z=T0.reduce((a,b)=>a+b,0),k=Math.min(1,(SHP.w-16-(n-1)*3)/z);let x=SHP.x+8;return T0.map(w=>{const q=[x,w*k|0];x+=q[1]+3;return q})};
//@ shopHit nsca4x
function shopHit(x,y){if(shopOpen.gp)return null;if(shopOpen.desk)return deskHit(x,y);const S=shopOpen;if(y>=SHP.y+20&&y<SHP.y+34){const L=shopTX();for(let i=0;i<L.length;i++)if(x>=L[i][0]&&x<L[i][0]+L[i][1])return{tab:i}}
if(DEPT[S.tabs[S.tab]].armor)for(const b of UIB)if(x>=b.x&&x<b.x+b.w&&y>=b.y&&y<b.y+b.h)return{f:b.f};
const rows=shopRows();for(let i=0;i<rows.length;i++){const ry=SHP.y+40+i*24;if(y>=ry+3&&y<ry+19){if(x>=SHP.x+SHP.w-106&&x<SHP.x+SHP.w-60)return{buy:i};if(x>=SHP.x+SHP.w-56&&x<SHP.x+SHP.w-10&&!rows[i][0].startsWith('P:')&&!rows[i][0].startsWith('F:'))return{steal:i}}}
const fy=SHP.y+SHP.h-20;if(DEPT[S.tabs[S.tab]].sell&&CREEL.length&&x>=SHP.x+SHP.w-160&&x<SHP.x+SHP.w-82&&y>=fy&&y<fy+16)return 'sellall';if(x>=SHP.x+SHP.w-76&&x<SHP.x+SHP.w-8&&y>=fy&&y<fy+16)return 'close';return null}
//@ shopClick rzvi76
function shopClick(h){if(shopOpen.gp){gpClick();return}if(!h)return;if(h==='close'){shopOpen=null;return}if(shopOpen.desk){deskPick(h.row);return}if(h==='sellall'){let sum=0;for(const f of CREEL)sum+=fishPrice(f);const n=CREEL.length;CREEL.length=0;gold+=sum;msg='Sold '+n+' fish for '+sum+' gold';msgT=2;return}if(h.tab!==undefined){shopOpen.tab=h.tab;return}if(h.f){h.f();return}const S=shopOpen,v=S.kp,[id,n,price]=shopRows()[h.buy??h.steal];
if(id.startsWith('F:')){const f=CREEL[+id.slice(2)];if(!f)return;CREEL.splice(+id.slice(2),1);gold+=price;msg='Sold the '+FSP[f.sp].n+' for '+price+' gold';msgT=1.6;return}
if(id.startsWith('P:')){const pk=id.slice(2);if(OWNED.has(pk)){msg='Already in your hangar';msgT=1.2;return}if(gold<price){msg='Not enough gold';msgT=1.2;return}gold-=price;OWNED.add(pk);savePlanes();msg=PTYPES[pk].n+' is ready at the fishing village and at the airport check-in';msgT=2.4;return}
const it={id,n};if(!canAdd(it)){msg='Your bag is full';msgT=1.2;return}
if(h.buy!==undefined){if(gold<price){msg='Not enough gold';msgT=1.2;return}gold-=price;addTo(HB,it);msg='Bought '+WEAP[id].name;msgT=1.2}
else{addTo(HB,it);shopOpen=null;if(v){v.angry=90;TX.push({x:v.x,y:v.y-46,s:'THIEF!',l:1.2,c:'#ff5040'})}crime(12);alertPolice(800)}}
//@ drawShop 1fhmha2
function drawShop(){if(shopOpen.gp){gpDraw();return}if(shopOpen.desk){drawDesk();return}const S=shopOpen,dk=S.tabs[S.tab];if(DEPT[dk].ws){shopOpen=null;openWS(S);drawWS();return}const rows=shopRows(),hv=shopHit(mx,my),TX0=shopTX();g.globalAlpha=.6;R(g,0,0,VW,VH,'#000');g.globalAlpha=1;panel(SHP.x,SHP.y,SHP.w,SHP.h);
txt(b2n(S)&&S.f&&S.f.n?S.n.split(' ')[0]+' · '+S.f.n:S.n,SHP.x+10,SHP.y+7,'#8ff0ff');txt(goldTxt(),SHP.x+SHP.w-10,SHP.y+7,'#ffd040','right');
S.tabs.forEach((d,i)=>{const [tx,tw]=TX0[i],ty=SHP.y+20,on=i===S.tab,ho=hv&&hv.tab===i;R(g,tx,ty,tw,14,on?'#3a2c8a':ho?'#2a2460':'#111126');R(g,tx,ty,tw,on?2:1,on?DEPT[d].c:'#2e3254');txt(DEPT[d].t,tx+(tw>>1),ty+4,on?'#a2ebfd':'#52577d','center')});
R(g,SHP.x+8,SHP.y+34,SHP.w-16,1,'#8045ff');
if(DEPT[dk].sell&&!CREEL.length){ptxt(g,'YOUR CREEL IS EMPTY. CAST A LINE FROM A QUAY, PIER OR SHORE.',SHP.x+14,SHP.y+50,'#8f96c8');ptxt(g,'THE FISH MARKET PAYS BY WEIGHT. RARE FISH PAY MORE.',SHP.x+14,SHP.y+60,'#8f96c8')}
UIB.length=0;if(DEPT[dk].armor)drawArmShop(dk);
rows.forEach(([id,q,price],i)=>{const ry=SHP.y+40+i*24,FF=id.startsWith('F:')&&CREEL[+id.slice(2)],P=id.startsWith('P:'),pk=P&&id.slice(2),own=P&&OWNED.has(pk),hot=hv&&(hv.buy===i||hv.steal===i);R(g,SHP.x+8,ry,SHP.w-16,22,hot?'#181a29':'#15152c');
if(FF){drawFishIcon(g,FF.sp,SHP.x+25,ry+11,clamp(FF.cm/2.5,10,30));txt(FSP[FF.sp].n,SHP.x+44,ry+3,'#e6ecff');ptxt(g,FF.cm+' CM · '+FF.kg.toFixed(2)+' KG',SHP.x+44,ry+14,'#8f96c8');const bx=SHP.x+SHP.w-106;R(g,bx,ry+3,46,16,hv&&hv.buy===i?'#3a685e':'#243f39');txt('+'+price+'g',bx+23,ry+7,'#88e0cb','center');return}
if(P)drawPlaneIcon(pk,SHP.x+25,ry+11);else{const gr=WEAP[id].grid,w=gr[0].length-6,sc=w<=9?2:1;drawIcon(id,SHP.x+25-(w*sc>>1),ry+11-(gr.length*sc>>1),sc);if(q>1)ptxt(g,'x'+q,SHP.x+30,ry+15,'#ffffff')}
txt(P?PTYPES[pk].n:WEAP[id].name,SHP.x+44,ry+3,'#e6ecff');ptxt(g,P?PTYPES[pk].d+' · HP '+PTYPES[pk].hp:(DESC[id]||''),SHP.x+44,ry+14,'#8f96c8');
const bx=SHP.x+SHP.w-106,sx=SHP.x+SHP.w-56;if(own){R(g,bx,ry+3,46,16,'#1d2b28');txt('Owned',bx+23,ry+7,'#7abeaf','center')}else{R(g,bx,ry+3,46,16,hv&&hv.buy===i?'#4a3aa0':'#232050');txt(price+'g',bx+23,ry+7,gold>=price?'#ffd040':'#474a70','center')}
if(!P){R(g,sx,ry+3,46,16,hv&&hv.steal===i?'#3e2d65':'#231a39');txt('Steal',sx+23,ry+7,'#faa5d2','center')}});
const fy=SHP.y+SHP.h-20;if(DEPT[dk].sell&&CREEL.length){let sum=0;for(const f of CREEL)sum+=fishPrice(f);R(g,SHP.x+SHP.w-160,fy,78,16,hv==='sellall'?'#3a685e':'#243f39');txt('Sell all',SHP.x+SHP.w-121,fy+4,'#88e0cb','center');ptxt(g,'CREEL '+CREEL.length+'/'+CREELMAX+' · ALL FOR '+sum+'G',SHP.x+10,fy+6,'#9ae8ff');R(g,SHP.x+SHP.w-76,fy,68,16,hv==='close'?'#4a3aa0':'#232050');txt('Done',SHP.x+SHP.w-42,fy+4,'#fff','center');;return}
const hint=dk==='aero'?'Bought planes: at the fishing village, or check in at the airport':S.tabs.length>1?padTxt('A D or tabs switch department'):padTxt('E or Esc to leave');
if(!DEPT[dk].armor)ptxt(g,hint,SHP.x+10,fy+6,'#8f96c8');R(g,SHP.x+SHP.w-76,fy,68,16,hv==='close'?'#4a3aa0':'#232050');txt('Done',SHP.x+SHP.w-42,fy+4,'#fff','center');
}
//@ goldTxt 1ago1cw
const goldTxt=()=>SET.dev?'Infinite gold':num(gold)+' gold';
//@ aptLights+2 dfkvqi
Object.assign(DESC,{grill:'Lake fish grilled over the stove. +45 HP',soup:'Hearty fish soup. +80 HP',tart:'Warm apple tart. +60 HP'});
//@ crowdTick+2 13z9aeh
Object.assign(DESC,{knife:'Silent. 40-80 damage, 0.75s. Other police won\'t hear it'});
