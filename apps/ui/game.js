// The ui code of the game, taken out of geneva/index.html by apps/sync.mjs. Edit the pieces here; keep the "//@" lines as they are.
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
//@ DESC 4hsle3
const DESC={pistol:'Reliable 12-shot sidearm. Uses 9mm',revolver:'Six heavy .45 rounds. Hits hard',shotgun:'Six-pellet spread, brutal up close',tesla:'Rapid lightning bolts. Uses cells',rifle:'Long gun, 5 rounds of 7.5mm',
a9:'For the Pulse Pistol',a45:'For the Magnum Revolver',shell:'For the Scattergun',cell:'For the Arc Rifle',a75:'For the Léman Rifle',
apple:'Crisp Valais apple. +20 HP',tonic:'Bubbling green draught. +50 HP',bread:'Fresh baguette. +25 HP',gruyere:'Aged Gruyère wedge. +35 HP',choc:'Swiss milk chocolate. +15 HP',hotchoc:'Steaming hot chocolate. +30 HP',fondue:'A whole pot of fondue. +90 HP',
bandage:'Mends wounds, cures a limp. +30 HP',gtonic:'Golden elixir. Full health',kit:'Fully repairs your parked plane',rod:'Cast at water, hold to keep the fish in the zone',sand:'Ham, cheese and salad. +40 HP',chips:'Paprika chips. +15 HP',nrg:'Fizzy and very sweet. +30 HP',cafe:'Black coffee. +15 HP',gcan:'Fills up a car that ran dry'};
//@ PF jy1ys7
const PF={'%':'101001010100101',A:'010101111101101',B:'110101110101110',C:'011100100100011',D:'110101101101110',E:'111100110100111',F:'111100110100100',G:'011100101101011',H:'101101111101101',I:'111010010010111',J:'001001001101010',K:'101101110101101',L:'100100100100111',O:'010101101101010',P:'110101110100100',Q:'010101101110011',R:'110101110101101',S:'011100010001110',T:'111010010010010',U:'101101101101111',V:'101101101101010',X:'101101010101101',Y:'101101010010010',Z:'111001010100111',
0:'111101101101111',1:'010110010010111',2:'111001111100111',3:'111001011001111',4:'101101111001001',5:'111100111001111',6:'111100111101111',7:'111001010010010',8:'111101111101111',9:'111101111001111',
'&':'010101010101011',"'":'010010000000000','-':'000000111000000','.':'000000000000010',',':'000000000010100','+':'000010111010000','/':'001001010100100',':':'000010000010000','·':'000000010000000','!':'010010010000010'};
//@ pfw 1jzyacm
function pfw(s,sc=1){let w=0;for(const c0 of s.toUpperCase()){const ch=PACC[c0]?PACC[c0][0]:c0;w+=ch===' '?3:PFW[ch]?PFW[ch][0].length+1:4}return Math.max(0,w-1)*sc}
//@ ptxt 1s55yxl
function ptxt(c,s,x,y,col,sc=1){x=Math.round(x);y=Math.round(y);for(const c0 of s.toUpperCase()){const a=PACC[c0],ch=a?a[0]:c0;if(ch===' '){x+=3*sc;continue}const wd=PFW[ch];
if(wd){for(let r=0;r<5;r++)for(let i=0;i<wd[r].length;i++)if(wd[r][i]==='1')R(c,x+i*sc,y+r*sc,sc,sc,col);x+=(wd[0].length+1)*sc;continue}
const gl=PF[ch];if(gl)for(let r=0;r<5;r++)for(let i=0;i<3;i++)if(gl[r*3+i]==='1')R(c,x+i*sc,y+r*sc,sc,sc,col);if(a){if(a[1]<0)R(c,x+sc,y+5*sc,sc,sc,col);else R(c,x+a[1]*sc,y-2*sc,sc,sc,col)}x+=4*sc}}
//@ openDesk 1u0tq1p
function openDesk(c){const ids=Object.keys(AESLOT).sort((a,b)=>OWNED.has(b)-OWNED.has(a)||AESLOT[a]-AESLOT[b]);mdown=false;shopOpen={desk:1,c,ids,sel:Math.max(0,ids.indexOf(PTYPE)),tabs:['desk'],tab:0,mx,my}}
//@ deskPick 1xae9z2
function deskPick(i){const S=shopOpen,k=S.ids[i];if(!k)return;S.sel=i;const q=PTYPES[k],n=bayNo(k);
if(!OWNED.has(k)){S.say='That one is not yours yet. The Aero Shop next door sells it.';return}
if(k===PTYPE&&inBay()){S.say='Your '+q.n+' is already waiting in the hangar.';return}
PTYPE=k;savePlanes();resetPlane();const x=aeBay();Object.assign(plane,{x,gx:x+10,ap:1});shopOpen=null;prevUse=prevJump=true;TX.push({x:S.c.x+4,y:GY*T-62,s:'HANGAR, GOOD FLIGHT!',l:2.2,c:'#8ff0ff'});msg='Checked in: '+q.n+' waits in the hangar';msgT=3.4}
//@ DKR 18usgf8
const DKR={x:42,y:4,w:300,h:208},dkRow=i=>DKR.y+34+i*22;
//@ deskHit lykurd
function deskHit(x,y){if(x>=DKR.x+DKR.w-76&&x<DKR.x+DKR.w-8&&y>=DKR.y+DKR.h-19&&y<DKR.y+DKR.h-3)return 'close';if(x>=DKR.x+8&&x<DKR.x+DKR.w-8)for(let i=0;i<shopOpen.ids.length;i++)if(y>=dkRow(i)&&y<dkRow(i)+21)return{row:i};return null}
//@ drawDesk 1qtnn5t
function drawDesk(){const S=shopOpen,D=DKR,h=deskHit(mx,my);if(S.mx!==mx||S.my!==my){S.mx=mx;S.my=my;if(h&&h.row>=0)S.sel=h.row}
g.globalAlpha=.6;R(g,0,0,VW,VH,'#000');g.globalAlpha=1;panel(D.x,D.y,D.w,D.h);txt('Check-in',D.x+10,D.y+7,'#8ff0ff');ptxt(g,'GENEVA AIRPORT',D.x+D.w-10-pfw('GENEVA AIRPORT'),D.y+9,'#ff3fb4');
ptxt(g,(S.say||'Good day! Choose the plane you want to take out.'),D.x+10,D.y+22,S.say?'#ffd98a':'#c8d0f8');
S.ids.forEach((k,i)=>{const y=dkRow(i),q=PTYPES[k],own=OWNED.has(k),on=S.sel===i,up=k===PTYPE&&inBay();R(g,D.x+8,y,D.w-16,21,on?'#262058':'#15152c');if(on){R(g,D.x+8,y,2,21,'#38e8ff');R(g,D.x+8,y+20,D.w-16,1,'#8045ff')}
g.globalAlpha=own?1:.35;drawPlaneIcon(k,D.x+30,y+10);txt(q.n,D.x+52,y+3,'#e6ecff');ptxt(g,(own?Math.round(PFU[k])+'/'+planeTank(k)+' L · ':'')+(q.opt.hov?'HOVERS LOW':(q.opt.boat?'FLOATS · ':'')+Math.round(planeSim(k).top)+' KM/H · UP TO '+num(Math.round(planeSim(k).ceil/100)*100)+' M'),D.x+52,y+14,'#8f96c8');g.globalAlpha=1;
const bx=D.x+D.w-76;R(g,bx,y+3,64,15,up?'#1d2b28':!own?'#181828':on?'#4a3aa0':'#232050');txt(up?'Ready':own?'Check in':'Locked',bx+32,y+7,up?'#7abeaf':own?'#ffffff':'#52577d','center')});
ptxt(g,'W S CHOOSE · E CHECK IN · ESC LEAVE',D.x+10,D.y+D.h-12,'#8f96c8');R(g,D.x+D.w-76,D.y+D.h-19,68,15,h==='close'?'#4a3aa0':'#232050');txt('Leave',D.x+D.w-42,D.y+D.h-15,'#fff','center');}
//@ dkPad 18v5yes
let dkPad=0;
//@ deskPad m7ztp6
function deskPad(gp){const S=shopOpen;if(!gp||!S||!S.desk)return;const bt=i=>gp.buttons[i]&&gp.buttons[i].pressed,v=bt(12)||gp.axes[1]<-.5?1:bt(13)||gp.axes[1]>.5?2:bt(0)?3:0;if(v&&v!==dkPad){const n=S.ids.length;if(v===3)deskPick(S.sel);else S.sel=(S.sel+(v===1?n-1:1))%n}dkPad=v}
//@ SHP 193wgw7
const SHP={x:16,y:6,w:352,h:204},shopRows=()=>{const D=DEPT[shopOpen.tabs[shopOpen.tab]];return D.sell?CREEL.slice(0,6).map((f,i)=>['F:'+i,1,fishPrice(f)]):D.items},shopTX=()=>{const T0=shopOpen.tabs.map(d=>DEPT[d].t.length*8+14),n=T0.length,z=T0.reduce((a,b)=>a+b,0),k=Math.min(1,(SHP.w-16-(n-1)*3)/z);let x=SHP.x+8;return T0.map(w=>{const q=[x,w*k|0];x+=q[1]+3;return q})};
//@ shopHit nsca4x
function shopHit(x,y){if(shopOpen.gp)return null;if(shopOpen.desk)return deskHit(x,y);const S=shopOpen;if(y>=SHP.y+20&&y<SHP.y+34){const L=shopTX();for(let i=0;i<L.length;i++)if(x>=L[i][0]&&x<L[i][0]+L[i][1])return{tab:i}}
if(DEPT[S.tabs[S.tab]].armor)for(const b of UIB)if(x>=b.x&&x<b.x+b.w&&y>=b.y&&y<b.y+b.h)return{f:b.f};
const rows=shopRows();for(let i=0;i<rows.length;i++){const ry=SHP.y+40+i*24;if(y>=ry+3&&y<ry+19){if(x>=SHP.x+SHP.w-106&&x<SHP.x+SHP.w-60)return{buy:i};if(x>=SHP.x+SHP.w-56&&x<SHP.x+SHP.w-10&&!rows[i][0].startsWith('P:')&&!rows[i][0].startsWith('F:'))return{steal:i}}}
const fy=SHP.y+SHP.h-20;if(DEPT[S.tabs[S.tab]].sell&&CREEL.length&&x>=SHP.x+SHP.w-160&&x<SHP.x+SHP.w-82&&y>=fy&&y<fy+16)return 'sellall';if(x>=SHP.x+SHP.w-76&&x<SHP.x+SHP.w-8&&y>=fy&&y<fy+16)return 'close';return null}
//@ shopClick 7johjk
function shopClick(h){if(shopOpen.gp){gpClick();return}if(!h)return;if(h==='close'){shopOpen=null;return}if(shopOpen.desk){deskPick(h.row);return}if(h==='sellall'){let sum=0;for(const f of CREEL)sum+=fishPrice(f);const n=CREEL.length;CREEL.length=0;gold+=sum;msg='Sold '+n+' fish for '+sum+' gold';msgT=2;return}if(h.tab!==undefined){shopOpen.tab=h.tab;return}if(h.f){h.f();return}const S=shopOpen,v=S.kp,[id,n,price]=shopRows()[h.buy??h.steal];
if(id.startsWith('F:')){const f=CREEL[+id.slice(2)];if(!f)return;CREEL.splice(+id.slice(2),1);gold+=price;msg='Sold the '+FSP[f.sp].n+' for '+price+' gold';msgT=1.6;return}
if(id.startsWith('P:')){const pk=id.slice(2);if(OWNED.has(pk)){msg='Already in your hangar';msgT=1.2;return}if(gold<price){msg='Not enough gold';msgT=1.2;return}gold-=price;OWNED.add(pk);savePlanes();msg=PTYPES[pk].n+' is ready at Chillon and at the airport check-in';msgT=2.4;return}
const it={id,n};if(!canAdd(it)){msg='Your bag is full';msgT=1.2;return}
if(h.buy!==undefined){if(gold<price){msg='Not enough gold';msgT=1.2;return}gold-=price;addTo(HB,it);msg='Bought '+WEAP[id].name;msgT=1.2}
else{addTo(HB,it);shopOpen=null;if(v){v.angry=90;TX.push({x:v.x,y:v.y-46,s:'THIEF!',l:1.2,c:'#ff5040'})}crime(12);alertPolice(800)}}
//@ drawShop 75croo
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
const hint=dk==='aero'?'Bought planes: at Chillon, or check in at the airport':S.tabs.length>1?'A D or tabs switch department':'E or Esc to leave';
if(!DEPT[dk].armor)ptxt(g,hint,SHP.x+10,fy+6,'#8f96c8');R(g,SHP.x+SHP.w-76,fy,68,16,hv==='close'?'#4a3aa0':'#232050');txt('Done',SHP.x+SHP.w-42,fy+4,'#fff','center');
}
//@ txt npfkkw
function txt(s,x,y,col='#e6ecff',al='left'){g.font='8px "Press Start 2P", monospace';g.textAlign=al;g.textBaseline='top';g.fillStyle='#000';g.fillText(s,x+1,y+1);g.fillStyle=col;g.fillText(s,x,y)}
//@ panel ncrws3
function panel(x,y,w,h){g.globalAlpha*=.92;R(g,x,y,w,h,'#0c0c1c');g.globalAlpha/=.92;if(h>40)for(let yy=y+2;yy<y+h;yy+=3)R(g,x+1,yy,w-2,1,'#101026');R(g,x-1,y-1,4,1,'#38e8ff');R(g,x-1,y-1,1,4,'#38e8ff');R(g,x+w-3,y+h,4,1,'#ff3fb4');R(g,x+w,y+h-3,1,4,'#ff3fb4');R(g,x,y,w,1,'#8045ff');R(g,x,y+h-1,w,1,'#8045ff');R(g,x,y,1,h,'#8045ff');R(g,x+w-1,y,1,h,'#8045ff')}
//@ paused pe8gmb
let paused=false,menuPg='main',menuSel=0;
//@ SET fyuyg3
const SET={hud:'medium',pixel:false,dev:false};
//@ HUDSZ 7cg3vr
const HUDSZ={small:2.6,medium:2,large:1.5};
//@ hudS iqccdh
let hudS=HUDSZ[SET.hud]||2;
//@ setDev 1eiuqov
function setDev(on){dvOpen=false;if(on)realGold=gold;else gold=realGold;SET.dev=on;saveSet();devTick()}
//@ goldTxt 1ago1cw
const goldTxt=()=>SET.dev?'Infinite gold':num(gold)+' gold';
//@ devTick 1vh48c5
function devTick(){if(!SET.dev)return;gold=999999;pl.fuel=FUEL;for(const q of HB)if(q&&WEAP[q.id].mag)q.mag=magCap(q)}
//@ saveSet yum892
function saveSet(){try{localStorage.setItem('geneva.settings',JSON.stringify(SET))}catch(e){}}
//@ isFS ayat57
const isFS=()=>!!document.fullscreenElement;
//@ toggleFS 18qosqt
function toggleFS(){try{if(isFS())document.exitFullscreen();else{const p=document.documentElement.requestFullscreen();if(p&&p.catch)p.catch(()=>{msg='Fullscreen is blocked here. Try F11';msgT=2})}}catch(e){msg='Fullscreen is blocked here. Try F11';msgT=2}}
//@ CTRL kbbb7g
const CTRL=[['A / D','Move'],['W / S','Sidewalk, road, climb'],['E','Enter doors, car, alley'],['Space','Jump'],['Ctrl while running','Slide, then crouch'],['Space in the air','Jetpack on or off'],['WASD with the jetpack','Fly, no key hovers'],['Mouse','Aim'],['Click','Fire, punch or stab'],['Aim high','Hit the face'],['Ctrl + aim high','Uppercut'],['Aim low','Kick, or stomp'],['Right-click','Aim down sights'],['Shift','Run'],['Ctrl or C','Crouch, dodge punches'],['R','Reload'],['Q','Drop it, or trash can'],['1-9 / wheel','Pick item'],['E at a stall','Trade'],['E at the airport desk','Choose your plane'],['E at the plane','Board or exit'],['WASD in the plane','Turn the nose that way'],['Right-click in it','Stall turn'],['Click or Space in it','Fire'],['G while flying','Landing gear'],['Shift while flying','Afterburner, burns 5x'],['A D W S in the hoverjet','Fly, set height'],['A D W S in the car','Drive, brake, lanes'],['Shift + back in the car','Reverse'],['Space in the car','Handbrake, drift'],['Wheel in the car','Set the speed'],['WASD in water','Swim strokes'],['Space at the surface','Climb out'],['F','Fullscreen'],['Esc','This menu']];
//@ quitGame urn1t8
function quitGame(){if(/\/geneva\/?(index\.html)?$/.test(location.pathname))location.href='../';else location.reload()}
//@ menuItems vgw4yw
function menuItems(){if(menuPg==='main')return[['Resume',()=>{paused=false}],['Controls',()=>{menuPg='controls';menuSel=0}],['Settings',()=>{menuPg='settings';menuSel=0}],['Quit',quitGame]];
if(menuPg==='settings')return[['Fullscreen: '+(isFS()?'On':'Off'),toggleFS],['HUD size: '+SET.hud[0].toUpperCase()+SET.hud.slice(1),()=>{const o=['small','medium','large'];SET.hud=o[(o.indexOf(SET.hud)+1)%3];hudS=HUDSZ[SET.hud];saveSet();fit()}],['Pixel-perfect scaling: '+(SET.pixel?'On':'Off'),()=>{SET.pixel=!SET.pixel;saveSet();fit()}],['Dev mode: '+(SET.dev?'On':'Off'),()=>setDev(!SET.dev)],['Back',()=>{menuPg='main';menuSel=2}]];
return[['Back',()=>{menuPg='main';menuSel=1}]]}
//@ menuRects fhzt6d
function menuRects(){const W=HUDC.width,H=HUDC.height,it=menuItems(),bw=240,bh=18,gap=6;const y0=menuPg==='controls'?H/2+CTRL.length*5+8:H/2-it.length*(bh+gap)/2+12;return it.map((q,i)=>({x:Math.round(W/2-bw/2),y:Math.round(y0+i*(bh+gap)),w:bw,h:bh,q}))}
//@ openMenu at5kaa
function openMenu(){if(paused)return;paused=true;menuPg='main';menuSel=0;mdown=false;rdown=false;for(const k in K)K[k]=0}
//@ menuKey 13xcdxo
function menuKey(code){const it=menuItems(),n=it.length;if(code==='KeyW'||code==='ArrowUp')menuSel=(menuSel+n-1)%n;else if(code==='KeyS'||code==='ArrowDown')menuSel=(menuSel+1)%n;else if(code==='Enter'||code==='Space'||code==='KeyE')it[Math.min(menuSel,n-1)][1]()}
//@ menuClick 129i83q
function menuClick(e){const r=cv.getBoundingClientRect(),x=(e.clientX-r.left)/r.width*HUDC.width,y=(e.clientY-r.top)/r.height*HUDC.height;for(const b of menuRects())if(x>=b.x&&x<b.x+b.w&&y>=b.y&&y<b.y+b.h){b.q[1]();return}}
//@ drawPause h7yi60
function drawPause(W,H){g.globalAlpha=.62;R(g,0,0,W,H,'#050608');g.globalAlpha=1;g.font='8px "Press Start 2P", monospace';
const hx=mx*hudS,hy=my*hudS,rs=menuRects();
if(menuPg==='controls'){const top=H/2-CTRL.length*5-30;panel(W/2-216,top-8,410,CTRL.length*10+70);txt('CONTROLS',W/2,top,'#8ff0ff','center');
CTRL.forEach(([k,d],i)=>{const y=top+20+i*10;txt(k,W/2-8,y,'#ffd040','right');txt(d,W/2+8,y,'#e6ecff')})}
else{const top=rs[0].y-34;panel(W/2-140,top-10,280,rs.length*24+50);txt(menuPg==='main'?'PAUSED':'SETTINGS',W/2,top,'#8ff0ff','center')}
rs.forEach((b,i)=>{const hov=hx>=b.x&&hx<b.x+b.w&&hy>=b.y&&hy<b.y+b.h;if(hov&&(hx!==drawPause.lx||hy!==drawPause.ly))menuSel=i;const on=menuSel===i;R(g,b.x,b.y,b.w,b.h,on?'#4a3aa0':'#1c1a3c');R(g,b.x,b.y,b.w,1,on?'#a2ebfd':'#2c2e48');txt(b.q[0],W/2,b.y+5,on?'#ffffff':'#97e8fc','center')});
drawPause.lx=hx;drawPause.ly=hy;if(menuPg==='main')txt('Esc to resume',W/2,rs[rs.length-1].y+28,'#8f96c8','center');
const cx=hx|0,cy=hy|0;for(let i=0;i<8;i++)R(g,cx,cy+i,Math.max(1,Math.ceil(i*.6)),1,'#ffffff');R(g,cx,cy,1,9,'#141014')}
//@ drawFight m6cbnh
function drawFight(){const S=FS;if(!S||S.st!=='fight')return;const BH=110,X=Math.round(clamp(pl.x-camX+30,10,VW-60)),Y=Math.round(VH/2-BH/2-6);
panel(X-4,Y-8,44,BH+16);R(g,X,Y,22,BH,'#0e2a3a');for(let yy=Y+4;yy<Y+BH;yy+=9)R(g,X+1,yy,20,1,'#14384a');R(g,X-2,Y-2,26,2,'#7a5cff');R(g,X-2,Y+BH,26,2,'#7a5cff');
const zy=Y+BH-S.zp-S.zh;R(g,X+1,zy,20,S.zh,S.inZ?'#50bca5':'#3d8274');R(g,X+1,zy,20,1,'#a5f5e4');R(g,X+1,zy+S.zh-1,20,1,'#2c5a50');R(g,X,zy,1,S.zh,'#7a5cff');R(g,X+21,zy,1,S.zh,'#7a5cff');
drawFishIcon(g,S.f.sp,X+11,Y+BH-S.fp,12);
R(g,X+27,Y,8,BH,'#141014');const ph=Math.round((BH-2)*clamp(S.pr,0,1));R(g,X+28,Y+BH-1-ph,6,ph,S.pr<.3?'#dd2386':S.pr<.7?'#24d8f4':'#55bca5');R(g,X+28,Y+BH-1-ph,6,1,'#ffffff');
ptxt(g,'HOLD',X-1,Y+BH+10,'#8ff0ff');}
//@ drawMenus 4v0a0c
function drawMenus(){if(chestOpen){g.globalAlpha=.6;R(g,0,0,VW,VH,'#000');g.globalAlpha=1;panel(VW/2-140,14,280,196);txt(CB.n,VW/2,22,'#8ff0ff','center');
const hv=chestHit(mx,my);CB.a.forEach((it,i)=>slotDraw(CSX(i),CSY(i),it,hv&&hv.A===CB.a&&hv.i===i));
txt('YOUR BAG',VW/2,133,'#8ff0ff','center');HB.forEach((it,i)=>slotDraw(HBX(i),HBY,it,hv&&hv.A===HB&&hv.i===i));
txt(CB.gun?'guns only. shift-click moves':'shift-click: quick move',VW/2,174,CB.no>t?'#ff8a70':'#a4a8d8','center');R(g,VW/2-34,186,68,16,hv==='close'?'#4a3aa0':'#232050');txt('Done',VW/2,190,'#fff','center');
const hit=hv&&hv.A?hv.A[hv.i]:null;if(hit&&!held)txt(WEAP[hit.id].name+(WEAP[hit.id].mag?'  '+magOf(hit)+'/'+magCap(hit):''),VW/2,123,'#e6ecff','center');
if(held)itemDraw(held,(mx|0)+4,(my|0)+4)}
if(shopOpen)drawShop();if(FS&&FS.st==='fight'&&!shopOpen)drawFight();
if(wsOpen)drawWS();if(aptUI)drawAptUI()}
//@ clickSlot 1217h12
function clickSlot(A,i,shift){const BX=CB.a,other=A===BX?HB:BX;if(shift?A===HB&&!gunFit(A[i]):A===BX&&!gunFit(held))return;
if(shift){if(A[i]){const it={...A[i]};addTo(other,it);A[i]=it.n>0?it:null}return}
if(!held){held=A[i];A[i]=null}else if(!A[i]){A[i]=held;held=null}
else if(A[i].id===held.id&&A[i].n<MAXS(held.id)){const k=Math.min(held.n,MAXS(held.id)-A[i].n);A[i].n+=k;held.n-=k;if(held.n<=0)held=null}
else{const tmp=A[i];A[i]=held;held=tmp}}
//@ CSX gmpd1t
const CSX=i=>VW/2-70+(i%5)*28,CSY=i=>38+(i/5|0)*28,HBX=i=>VW/2-126+i*28,HBY=144;
//@ chestHit n2bjnk
function chestHit(x,y){for(let i=0;i<CB.a.length;i++)if(x>=CSX(i)&&x<CSX(i)+26&&y>=CSY(i)&&y<CSY(i)+26)return {A:CB.a,i};for(let i=0;i<HB.length;i++)if(x>=HBX(i)&&x<HBX(i)+26&&y>=HBY&&y<HBY+26)return {A:HB,i};if(x>=VW/2-34&&x<VW/2+34&&y>=186&&y<202)return 'close';return null}
//@ itemDraw xu4u6i
function itemDraw(it,cx,cy){const gr=WEAP[it.id].grid,w=(gr[0].length-6)*2,h=gr.length*2;drawIcon(it.id,cx-(w>>1),cy-(h>>1),2);if(it.n>1)txt(String(it.n),cx+3,cy+3,'#fff')}
//@ slotDraw 1wz9q7z
function slotDraw(x,y,it,hi){R(g,x,y,26,26,hi?'#232050':'#15152c');R(g,x,y,26,1,'#4a3aa0');R(g,x,y+25,26,1,'#4a3aa0');R(g,x,y,1,26,'#4a3aa0');R(g,x+25,y,1,26,'#4a3aa0');if(it)itemDraw(it,x+13,y+13)}
//@ PNTR 1sboj18
const PNTR=['#','##','#+#','#++#','#+++#','#++++#','#+++++#','#++++++#','#+++++++#','#++++####','#+#++#','##.#++#','#...#++#','....###'];
//@ menuOn 6emuec
const menuOn=()=>paused||chestOpen||!!shopOpen||wsOpen||!!aptUI;
//@ drawPointer 1qshbys
function drawPointer(s){if(!menuOn()||aimMode==='pad')return;const x=Math.round(mx*s),y=Math.round(my*s);for(let j=0;j<PNTR.length;j++){const r=PNTR[j];for(let i=0;i<r.length;i++)if(r[i]!=='.')R(g,x+i,y+j,1,1,r[i]==='#'?'#0a0a16':'#ffffff')}}
//@ drawIcon 1j3lavz
function drawIcon(id,x,y,s){const gr=WEAP[id].grid;for(let gy=0;gy<gr.length;gy++)for(let gx=6;gx<gr[0].length;gx++){const ch=gr[gy][gx];if(ch!=='.')R(g,x+(gx-6)*s,y+gy*s,s,s,ACOL[ch])}}
//@ heart gr6m3g
function heart(x,y,full){const c=full?'#e02030':'#3a2420';R(g,x+1,y,2,1,c);R(g,x+4,y,2,1,c);R(g,x,y+1,7,2,c);R(g,x+1,y+3,5,1,c);R(g,x+2,y+4,3,1,c);R(g,x+3,y+5,1,1,c);if(full)R(g,x+1,y+1,1,1,'#ff9aa0')}
//@ drawLoad 1fxyy96
function drawLoad(W,H){if(!LOAD)return;const q=LOAD.t,a=q<.3?q/.3:q>1.3?Math.max(0,1-(q-1.3)/.4):1,HSc=W/384;g.save();g.scale(HSc,HSc);g.globalAlpha=a;R(g,0,0,384,216,'#07060a');
if(a>.5){g.globalAlpha=Math.min(1,(a-.5)*2);const S=SEC[LOAD.to],cx=192,cy=92,rot=q*3.2;for(let i=0;i<12;i++){const an=rot+i*Math.PI/6;R(g,Math.round(cx+Math.cos(an)*15)-2,Math.round(cy+Math.sin(an)*15)-2,4,4,'#7a5cff')}disc(g,cx,cy,13,'#7a5cff');disc(g,cx,cy,9,'#07060a');disc(g,cx,cy,4,'#393f6c');
for(let i=0;i<8;i++){const an=-rot*1.6+i*Math.PI/4;R(g,Math.round(cx+28+Math.cos(an)*8)-1,Math.round(cy+10+Math.sin(an)*8)-1,3,3,'#393f6c')}disc(g,cx+28,cy+10,6,'#393f6c');disc(g,cx+28,cy+10,3,'#07060a');
txt(S.n.toUpperCase(),cx,cy+30,'#8ff0ff','center');txt(LOAD.hd||(LOAD.to>LOAD.from?'heading east':'heading west'),cx,cy+42,'#5c5f80','center');R(g,cx-60,cy+56,120,4,'#151622');R(g,cx-60,cy+56,Math.round(120*Math.min(1,q/1.3)),4,'#7a5cff');
for(let i=0;i<5;i++){const u=(q*.8+i/5)%1;g.globalAlpha=(1-u)*.35*a;disc(g,Math.round(cx-2+Math.sin(i*2+q)*6),Math.round(cy-18-u*40),Math.round(2+u*6),'#5f6284')}}
g.globalAlpha=1;g.restore()}
//@ drawHUD faoxyl
function drawHUD(VW,VH){if(!scopeHud(VW,VH))drawSights(VW,VH);drawBlood(VW,VH);cinHud(VW,VH);jamHud(VW,VH);const HSc=HUDC.width/384;
// reticle
let rx,ry;if(aimMode==='pad'){rx=((pl.x-camX)/zoom+Math.cos(pl.ang)*60)*HSc;ry=((pl.y-18-camY)/zoom+Math.sin(pl.ang)*60)*HSc}else{rx=mx*HSc;ry=my*HSc}if(pl.plane&&!paused){const p=plane,a=p.dir>0?-p.pitch:Math.PI+p.pitch;rx=((p.gx-camX+Math.cos(a)*110)/zoom)*HSc;ry=((p.gy-camY+Math.sin(a)*110)/zoom)*HSc}rx|=0;ry|=0;
if(!paused&&!chestOpen&&!shopOpen&&!wsOpen&&!aptUI&&SC.k<.4){for(const [c,o] of[['#000',1],['#75e6f8',0]]){R(g,rx-3+o,ry+o,2,1,c);R(g,rx+2+o,ry+o,2,1,c);R(g,rx+o,ry-3+o,1,2,c);R(g,rx+o,ry+2+o,1,2,c)}R(g,rx,ry,1,1,'#fff')}
// HUD
const name=placeName();g.font='8px "Press Start 2P", monospace';panel(4,4,g.measureText(name).width+14|0,16);txt(name,11,8,'#8ff0ff');drawClock(VW,VH);hwHud(VW);huTalk(VW,VH,HSc);
for(const p of TX){g.globalAlpha=Math.min(1,p.l*2);txt(p.s,Math.round((p.x-camX)/zoom*HSc),Math.round((p.y+(p.dz||0)-camY)/zoom*HSc),p.c,'center');g.globalAlpha=1}drawHid(HSc);
{const w=90,fr=pl.hp/MAXHP;panel(4,22,w+6,10);R(g,7,25,w,4,'#1b132b');R(g,7,25,Math.round(w*fr),4,fr>.35?'#dc1e83':'#f53a9e');R(g,7,25,Math.round(w*fr),1,'#f986c3');{const ad=armorDef();if(ad>0){R(g,7,29,w,2,'#16222e');R(g,7,29,Math.round(w*ad),2,'#8ac0f0')}}{const hs='HP '+Math.ceil(pl.hp)+'/'+MAXHP;txt(hs,104,23,'#e6ecff');if(armorDef()>0)txt('ARMOR '+Math.round(armorDef()*100)+'%',112+g.measureText(hs).width,23,'#8ac0f0')}txt(goldTxt()+(SET.dev?'  DEV MODE':''),104,35,'#ffd040');if(CREEL.length)txt('Creel '+CREEL.length+'/'+CREELMAX,104,47,'#9ae8ff');if((pl.fuel??FUEL)<FUEL||pl.glide){R(g,6,45,64,5,'#141014');R(g,7,46,Math.round(62*(pl.fuel??FUEL)/FUEL),3,pl.glide&&pl.fuel>0?'#7b45fa':'#5007f9')}if(pl.slow>0)txt('LEG HIT '+Math.ceil(pl.slow)+'s',6,35,'#7c46fa');if(pl.limp>0)txt('LIMPING '+Math.ceil(pl.limp)+'s',6,pl.slow>0?44:35,'#7c46fa')}
if(pl.hurt>0){g.globalAlpha=pl.hurt*.45;R(g,0,0,VW,VH,'#8a0616');g.globalAlpha=1}
if(msgT>0){g.globalAlpha=Math.min(1,msgT);g.font='8px "Press Start 2P", monospace';const w3=g.measureText(msg).width+16|0;panel((VW-w3)/2|0,90,w3,18);txt(msg,VW/2|0,95,'#8ff0ff','center');g.globalAlpha=1}
if(prompt){const w2=g.measureText(prompt).width+16|0;const rd=pl.car||pl.plane,pc=rd?Math.min(VW/2,VW-236-w2/2)|0:VW/2|0,py=VH-(rd?58:50);panel(pc-(w2>>1),py,w2,16);txt(prompt,pc,py+4,'#e6ecff','center')}
drawDev(VW,VH);if(toast>0&&!paused){g.globalAlpha=Math.min(1,toast);panel(VW/2-110,48,220,30);txt('GENEVA',VW/2,53,'#8ff0ff','center');txt('Esc: menu and controls',VW/2,65,'#e6ecff','center');g.globalAlpha=1}
if(pl.detained){const w=120,x0=VW/2-60,y0=40;R(g,x0-2,y0-2,w+4,10,'#141014');R(g,x0,y0,Math.round(w*clamp(pl.arrest,0,1)),6,'#0cc7e4');R(g,x0,y0,Math.round(w*clamp(pl.arrest,0,1)),1,'#83e4fc');txt('MASH  A / D',VW/2,y0+12,(t*6|0)%2?'#ffffff':'#8ff0ff','center')}
drawHeatHUD(VW);
for(let i=0;i<HB.length;i++){const hx2=6+i*24,hy2=VH-26;panel(hx2,hy2,22,22);if(i===sel){R(g,hx2,hy2,22,2,'#38e8ff');R(g,hx2,hy2+20,22,2,'#38e8ff');R(g,hx2,hy2,2,22,'#38e8ff');R(g,hx2+20,hy2,2,22,'#38e8ff')}
const it=HB[i];if(it){const w=WEAP[it.id].grid[0].length-6;drawIcon(it.id,hx2+11-(w>>1),hy2+9,1);if(it.n>1)txt(String(it.n),hx2+13,hy2+13,'#fff')}}
if(HB[sel]){const cw=WEAP[HB[sel].id];txt(cw.name+(cw.mag?'   '+magOf(HB[sel])+'/'+magCap(HB[sel])+'  |  '+(SET.dev?'Infinite':reserveOf(cw.ammo)):''),6,VH-36,cw.mag&&magOf(HB[sel])===0?'#f768b4':'#8ff0ff')}
if(pl.reloading>0){const k=1-pl.reloading/pl.relMax,bx=Math.round((pl.x-camX)/zoom*HSc)-11,by=Math.round(((pl.y+dzOf(pl)-camY)/zoom-30)*HSc)-8;R(g,bx-1,by-1,24,5,'#141014');R(g,bx,by,Math.round(22*k),3,'#8ff0ff');}
drawAirHUD(VW,VH);drawCarHUD(VW,VH);drawFill(VW,VH);drawTow(VW);g.save();g.scale(HSc,HSc);drawMenus();g.restore();if(paused)drawPause(VW,VH);
if(fade>0){g.globalAlpha=fade;R(g,0,0,VW,VH,'#000');g.globalAlpha=1}drawPointer(HSc)}
//@ placeName 1esrpbu
function placeName(){if(inside){const b=inside;if(b.store&&b.store.filter(Boolean).length+(b===HWS?1:0)>1)for(let k=0;k<b.fl.length;k++){const fy=(b.top+b.sr[k])*T,cy=(b.top+b.sr[k+1])*T;if(pl.y<=fy+2&&pl.y>cy+2&&b.store[k])return b.n+' · '+DEPT[b.store[k].d[0]].t}return b.n}const tx=pl.x/T,ty=(pl.wk||pl.ej||pl.car?GY*T:pl.y)/T;
if(curSec>2){const q=tx-SEC[curSec].x0;for(const [a,n] of SUBN[curSec]||[])if(q<a)return n;return SEC[curSec].n}if(tx<11.5)return ty>GY+1?'Gorges du Rhône':'Pont des Pâquis';if(tx>=LK0&&tx<LK1+1&&ty>GY)return tx<480?'Port de Genève':tx>=930?'Rive de Chillon':"Lac Léman";if(ty>GY+6.5)return 'Canal souterrain';if(ty>GY+.5)return 'Égouts';
if(tx<91)return 'Saint-Gervais';if(tx<113)return "Quartier de l'Île";if(tx<176)return 'Vieille Ville';if(tx<206)return 'Parc des Bastions';if(tx>=213&&tx<=251)return pl.y<10.5*T?'Palais Royal · Toit':'Palais Royal';if(tx<263)return 'Rive';if(tx<299)return 'Jardin Anglais';if(tx<393)return 'Colline de Saint-Jean';if(tx<480)return 'Port de Genève';if(tx<960)return tx<540?"Lac Léman":tx>=930?'Rive de Chillon':'Lac Léman';if(tx<1014)return 'Château de Chillon';if(tx<1100)return 'Aérodrome de Chillon';return 'Forêt de Chillon'}
//@ MINI rx02hh
const MINI=layer(OW/2,MH/2,(c)=>{const col={0:null,1:'#2c2e49',2:'#5c5f80',3:'#2b6a9a',4:'#454b7e',5:'#343861',6:'#5f6284',7:'#14151c',8:'#2b6a9a',9:'#7e87be',10:'#4b5174'};
for(let y=0;y<MH;y+=2)for(let x=0;x<OW;x+=2){const o=O(x,y);if(o===AIR){if(y>GY)R(c,x/2,y/2,1,1,'#1b132b')}else R(c,x/2,y/2,1,1,col[o])}
for(const b of B)if(b.x<OW)R(c,b.x/2,b.top/2,b.w/2,(GY-b.top)/2,b.roof)});
//@ drawClock o75kc2
function drawClock(W,H){const h=Math.floor(TOD),m=Math.floor((TOD-h)*6)*10,s='DAY '+DAY+'  '+('0'+h).slice(-2)+':'+('0'+m).slice(-2);g.font='8px "Press Start 2P", monospace';const w=g.measureText(s).width+26|0,x=W-w-4;
panel(x,4,w,16);const night=DAYK<.35;if(night){disc(g,x+9,12,4,'#8f97bf');disc(g,x+11,11,3,'#0c0c1c')}else{disc(g,x+9,12,4,'#ffb84a');R(g,x+8,5,2,2,'#ffb84a');R(g,x+8,18,2,1,'#ffb84a');R(g,x+2,11,2,2,'#ffb84a');R(g,x+15,11,2,2,'#ffb84a')}txt(s,x+18,8,'#e6ecff');
if(STM.k>.3){panel(W-62,22,58,14);txt('STORM',W-33,25,(t*2|0)%2?'#a8c4ff':'#e6ecff','center')}}
//@ UIB 1m36ba6
const UIB=[];
//@ ubtn 17dc9aw
function ubtn(x,y,w,h,f,on){UIB.push({x,y,w,h,f});const hv=mx>=x&&mx<x+w&&my>=y&&my<y+h;R(g,x,y,w,h,on?'#38e8ff':hv?'#3c34a0':'#232050');R(g,x,y,w,1,'#4a3aa0');R(g,x,y+h-1,w,1,'#101121');return hv}
//@ uiClick 8pjxx4
function uiClick(x,y){for(const b of UIB)if(x>=b.x&&x<b.x+b.w&&y>=b.y&&y<b.y+b.h){b.f();return}}
//@ cyRow 1orol23
function cyRow(lab,y,names,cur,set){txt(lab,124,y+4,'#8fd8ff');const n=names.length,go=d=>()=>{set((cur+d+n)%n);saveLook()};ubtn(214,y,14,15,go(-1),false);txt('<',218,y+4,'#fff');R(g,230,y,98,15,'#141826');txt(names[cur],279,y+4,'#e8f0ff','center');ubtn(330,y,14,15,go(1),false);txt('>',334,y+4,'#fff')}
//@ swRow 1vs8v03
function swRow(lab,y,cols,cur,set){txt(lab,124,y+4,'#8fd8ff');const w=Math.min(18,130/cols.length|0);cols.forEach((c,i)=>{const x=214+i*w;ubtn(x,y,w-2,15,()=>{set(i);saveLook()},i===cur);R(g,x+2,y+2,w-6,11,c)})}
//@ PVC 1o4bfap
const PVC=document.createElement('canvas');
//@ pvx 1iq0pad
const pvx=PVC.getContext('2d'),PVO={x:0,y:0,face:1,ground:true,vx:0,vy:0,walk:0,ang:0};
//@ rigShot 5wceh
function rigShot(L,o=PVO,opt={noShadow:1}){const G0=g,cx=camX,cy=camY;pvx.clearRect(0,0,40,44);g=pvx;camX=-18;camY=-41;const x0=o.x,y0=o.y;o.x=0;o.y=0;drawRig(o,L,opt);o.x=x0;o.y=y0;g=G0;camX=cx;camY=cy;return PVC}
//@ preview 701xg2
function preview(x,y){R(g,x-8,y-8,76,140,'#0a0c16');for(let i=0;i<9;i++)R(g,x-8,y+104-i*i,76,1,'#1c1440');R(g,x-8,y-8,76,1,'#8045ff');R(g,x-8,y+131,76,1,'#38e8ff');const sm=g.imageSmoothingEnabled;g.imageSmoothingEnabled=false;g.drawImage(rigShot(MYL),6,3,28,40,x-12,y+2,84,120);g.imageSmoothingEnabled=sm}
//@ drawAptUI se7tgk
function drawAptUI(){UIB.length=0;g.font='8px "Press Start 2P", monospace';g.globalAlpha=.6;R(g,0,0,VW,VH,'#000');g.globalAlpha=1;panel(32,12,320,194);
if(aptUI==='ward'||aptUI==='armor'){txt('WARDROBE',42,20,'#b48cff');preview(46,46);const ar=aptUI==='armor';ubtn(158,16,86,15,()=>{aptUI='ward'},false);ubtn(253,16,86,15,()=>{aptUI='armor'},false);txt('Clothes',201,20,ar?'#8f96c8':'#38e8ff','center');txt('Armor',296,20,ar?'#38e8ff':'#8f96c8','center');R(g,ar?253:158,30,86,1,'#38e8ff')}
if(aptUI==='armor'){drawArmWard();if(ARMH)ptxt(g,OWNA.has(ARMH.join(':'))?armName(...ARMH)+' · STOPS '+Math.round(ARMD[ARMH[0]]*ARMW[ARMH[1]]*100)+'%':armName(...ARMH)+': '+armHint(...ARMH),42,181,ARMCOL[ARMH[0]]);else ptxt(g,'ARMOUR '+Math.round(armorDef()*100)+'% · CLICK A PIECE TO PUT IT ON OR TAKE IT OFF · POINT AT A ? FOR A CLUE',42,181,'#a4a8d8')}
else if(aptUI==='ward'){
cyRow('Top',36,TOPN,LOOK.top,i=>LOOK.top=i);swRow('Colour',54,TOPC,LOOK.tc,i=>LOOK.tc=i);cyRow('Long coat',72,['NO','YES'],LOOK.coat,i=>LOOK.coat=i);swRow('Trousers',90,TRSC,LOOK.tr,i=>LOOK.tr=i);swRow('Shoes',108,SHOEC,LOOK.shoe,i=>LOOK.shoe=i);cyRow('Headwear',126,HATLN,LOOK.hat,i=>LOOK.hat=i);swRow('Neon',144,NEONC,LOOK.neon,i=>LOOK.neon=i)}
else if(aptUI==='mirror'){txt('MIRROR',VW/2,20,'#b48cff','center');preview(46,46);
swRow('Skin',36,SKINC.map(c=>c[1]),LOOK.sk,i=>LOOK.sk=i);cyRow('Hair',58,HAIRL.map(n=>n.toUpperCase()),LOOK.hs,i=>LOOK.hs=i);swRow('Hair dye',80,HAIRCL.map(k=>HAIRC[k][2]),LOOK.hc,i=>LOOK.hc=i);swRow('Eyes',102,['#24222e','#2a5ab0','#2d675b','#cb1576','#20e8ff'],LOOK.eye,i=>LOOK.eye=i);cyRow('Face',124,FACEL,LOOK.face,i=>LOOK.face=i)}
else if(aptUI==='cook'){txt('KITCHEN STOVE',VW/2,20,'#8ff0ff','center');RCP.forEach((r,i)=>{const y=34+i*29,ok=r.need.every(([id,n])=>ingN(id)>=n);slotDraw(44,y,{id:r.o,n:1},false);txt(WEAP[r.o].name,78,y+3,ok?'#e6ecff':'#8f96c8');
let x=78;for(const [id,n] of r.need){const have=ingN(id),s2=n+' '+ingName(id)+'  HAVE '+have;ptxt(g,s2,x,y+17,have>=n?'#62cdb3':'#ea56a5');x+=pfw(s2)+10}
ubtn(290,y+5,52,16,()=>cook(r),false);txt('COOK',316,y+9,ok?'#8ff0ff':'#4a4d66','center')});ptxt(g,'FISH COME FROM YOUR CREEL. OTHER INGREDIENTS FROM YOUR BAG AND THE CHEST',44,182,'#a4a8d8')}
ubtn(VW/2-34,188,68,14,()=>{aptUI=null},false);txt('Done',VW/2,191,'#fff','center')}
//@ openGP 1mu4f6x
function openGP(k,drv){if(k==='tune'&&!CARS.length){msg='You have no car. Leman Motors sells them';msgT=2.6;return}mdown=false;shopOpen={gp:k,drv:!!drv,sel:k==='deal'?Math.max(0,CARL0.indexOf('saleve')):0,ci:CUR,pk:PTYPE,tabs:['gp'],tab:0,mx,my,own:0,amt:30,say:''}}
//@ gpBtn dbj4x8
const gpBtn=(x,y,w,h,f,o={})=>{GPB.push({x,y,w,h,f});const hv=mx>=x&&mx<x+w&&my>=y&&my<y+h;R(g,x,y,w,h,o.off?'#181828':o.on?'#4a3aa0':hv?'#3c34a0':'#232050');R(g,x,y,w,1,o.off?'#26263c':'#7a5cff');if(o.t)txt(o.t,x+(w>>1),y+((h-7)>>1),o.off?'#52577d':o.c||'#ffffff','center');return hv};
//@ gpRows ougkf2
const gpRows=()=>{const S=shopOpen;return S.gp==='deal'?(S.own?Math.max(1,CARS.length):CARL0.length):S.gp==='gas'?6:S.gp==='pro'||S.gp==='hosp'?1:S.gp==='ins'?2:S.gp==='tow'?Math.max(1,CARS.filter(c=>c.imp).length):S.gp==='tune'?UPK.length+1:S.gp==='air'?(S.own?5:PLL.length):SPOTC.length};
//@ gpGo 1td7xey
function gpGo(alt){const S=shopOpen;if(S.gp==='deal'){if(S.own)sellCar(S.sel);else if(!alt)buyCar(CARL0[S.sel])}else if(S.gp==='gas'){if(S.own)gasBuy();else gasPay()}else if(S.gp==='pro')proFix();else if(S.gp==='tow')towPay();else if(S.gp==='hosp')hospPay();else if(S.gp==='ins')insGo(S.sel);else if(S.gp==='tune')fitPart([...UPK,'fix'][S.sel]);else if(S.gp==='air'){if(alt)airNext();else airGo()}else buildSpot()}
//@ gpSide 15rpz7x
function gpSide(d){const S=shopOpen;if(S.gp==='gas'||S.gp==='deal'||S.gp==='air'){S.own=S.own?0:1;S.sel=0}else if(S.gp==='tune')S.ci=(S.ci+d+CARS.length)%CARS.length}
//@ gpClick soelqt
function gpClick(){for(const b of GPB)if(mx>=b.x&&mx<b.x+b.w&&my>=b.y&&my<b.y+b.h){b.f();return}}
//@ SBH 1k1w374
let SBH=7;
//@ statBar 1db6mmc
function statBar(x,y,n,a,b,fr,f,good){const X=x+51,w=42,ua=clamp(fr(a),.02,1),ub=b==null?ua:clamp(fr(b),.02,1),d=b==null?0:b-a,up=d*good>0,ch=Math.abs(d)>1e-6&&f(a)!==f(b);ptxt(g,n,x,y,'#c8d0f8');R(g,X,y-1+(SBH<7),w,SBH,'#1c1d38');R(g,X,y-1+(SBH<7),Math.round(w*Math.min(ua,ub)),SBH,'#38e8ff');
if(ch){const p0=Math.round(w*Math.min(ua,ub)),p1=Math.max(p0+1,Math.round(w*Math.max(ua,ub)));R(g,X+p0,y-1+(SBH<7),p1-p0,SBH,up?'#2ae08a':'#ff4a4a')}const s=f(ch?b:a);ptxt(g,s,X+w+4,y,'#ffffff');if(ch){const q=(d>0?'+':'-')+f.d(Math.abs(d));ptxt(g,q,x+170-pfw(q),y,up?'#2ae08a':'#ff6a5a')}}
//@ gpDraw 1x9qgn2
function gpDraw(){const S=shopOpen,D=GPR;GPB.length=0;g.font='8px "Press Start 2P", monospace';g.globalAlpha=.6;R(g,0,0,VW,VH,'#000');g.globalAlpha=1;panel(D.x,D.y,D.w,D.h);const X=D.x,Y=D.y,rx=X+186;
txt({deal:'Leman Motors',tune:'Volta Tuning',build:'Rochat Construction',air:'Aero Shop',gas:'Leman Fuel',pro:'Leman Pro Body Shop',tow:'Ghost Towing',hosp:'Geneva City Hospital',ins:'Second Life Insurance'}[S.gp],X+10,Y+7,'#8ff0ff');txt(SET.dev?'Infinite gold':num(gold)+' gold',X+D.w-10,Y+7,'#ffd040','right');const mv=S.mx!==mx||S.my!==my;S.mx=mx;S.my=my;
const row=(i,y,h,f)=>{GPB.push({x:X+8,y,w:172,h,f});if(mv&&mx>=X+8&&mx<X+180&&my>=y&&my<y+h)S.sel=i;const on=S.sel===i;R(g,X+8,y,172,h-1,on?'#262058':'#15152c');if(on){R(g,X+8,y,2,h-1,'#38e8ff');R(g,X+8,y+h-2,172,1,'#8045ff')}return on};let help='';
if(S.gp==='gas')help=drawGasShop(X,Y,D,rx,row,mv);else if(S.gp==='pro')help=drawProShop(X,Y,D,rx,row,mv);else if(S.gp==='tow')help=drawTowShop(X,Y,D,rx,row,mv);else if(S.gp==='hosp')help=drawHospShop(X,Y,D,rx,row,mv);else if(S.gp==='ins')help=drawInsShop(X,Y,D,rx,row,mv);else if(S.gp==='air')help=drawAirShop(X,Y,D,rx,row,mv);else if(S.gp==='deal'){[['Showroom',0],['Your cars',1]].forEach(([n,k],i)=>gpBtn(X+8+i*87,Y+19,85,14,()=>{if(S.own!==k){S.own=k;S.sel=0}},{t:n,on:S.own===k,c:S.own===k?'#ffffff':'#8f96c8'}));
if(!S.own){CARL0.forEach((id,i)=>{const M=CARM[id],y=Y+35+i*18;row(i,y,18,()=>{S.sel=i});R(g,X+13,y+2,3,13,M.st.nc);txt(M.n,X+20,y+2,'#e6ecff');ptxt(g,M.d,X+20,y+11,'#8f96c8');const s=num(M.price);ptxt(g,s,X+176-pfw(s),y+3,gold>=M.price?'#ffd040':'#8a6a50')});
const id=CARL0[S.sel],M=CARM[id],nc=newCar(id),fs=freeSpots();bigCar(id,rx+83,Y+64,1.4);txt(M.n,rx+83,Y+22,'#ffffff','center');carStats(rx,Y+84,nc);
gpBtn(rx,Y+155,168,18,()=>buyCar(id),{t:fs<1?'Garage full':'Buy  '+num(M.price),off:fs<1,c:gold>=M.price?'#ffd040':'#a07a60'});
help='GARAGE '+CARS.length+'/'+SPOTS+(fs<1?'  ·  SELL A CAR OR ADD A SPOT TO BUY ONE':'  ·  THE NEW CAR WAITS OUTSIDE')}
else{CARS.forEach((c,i)=>{const M=CARM[c.id],y=Y+36+i*22;row(i,y,22,()=>{S.sel=i});R(g,X+13,y+4,3,13,M.st.nc);txt(M.n,X+20,y+4,'#e6ecff');ptxt(g,(i===CUR?'DRIVING · ':'')+'PARTS '+UPK.reduce((a,k)=>a+c.up[k],0)+'/'+3*UPK.length,X+20,y+14,'#8f96c8');const s='+'+num(carWorth(c));ptxt(g,s,X+176-pfw(s),y+5,'#88e0cb')});
const c=CARS[S.sel]||CARS[0];if(!c){txt('You have no car',rx+83,Y+22,'#ffffff','center');ptxt(g,'NOTHING TO SELL',X+14,Y+42,'#8f96c8')}else{bigCar(c.id,rx+83,Y+64,1.4);txt(CARM[c.id].n,rx+83,Y+22,'#ffffff','center');carStats(rx,Y+84,c);gpBtn(rx,Y+155,168,18,()=>sellCar(S.sel),{t:'Sell for '+num(carWorth(c)),c:'#88e0cb'})}help='GARAGE '+CARS.length+'/'+SPOTS+'  ·  WE PAY 60% OF CAR AND PARTS'}}
else if(S.gp==='tune'){const c=CARS[S.ci],M=CARM[c.id];if(CARS.length>1){gpBtn(X+8,Y+19,16,14,()=>gpSide(-1),{t:'<'});gpBtn(X+164,Y+19,16,14,()=>gpSide(1),{t:'>'})}txt(M.n,X+94,Y+22,'#8ff0ff','center');
UPK.forEach((k,i)=>{const U=UPG[k],n=c.up[k],y=Y+35+i*17;row(i,y,17,()=>{if(S.sel===i&&!mv)fitPart(k);S.sel=i});txt(U.n,X+14,y+2,'#e6ecff');for(let q=0;q<3;q++){R(g,X+92+q*13,y+2,11,6,q<n?'#2affc0':k==='f'&&q<c.fo?'#1c6a5a':'#26284c');if(q===n)R(g,X+92+q*13,y+7,11,1,'#ffcc30')}
const p=upPrice(c,k),s=n>2?k==='f'?'BIGGEST':'BEST':p?num(p):'YOURS';ptxt(g,s,X+176-pfw(s),y+3,n>2?'#2affc0':gold>=p?'#ffd040':'#8a6a50');ptxt(g,n>2?U.tn[3].toUpperCase()+' FITTED':U.tn[n+1].toUpperCase()+'  '+U.pc[n]+' '+U.d,X+14,y+11,'#8f96c8')});
{const y=Y+35+119,p=fixPrice(c),h=(S.ci===CUR?CAR.hp:c.hp)/M.hp,fi=UPK.length;row(fi,y,17,()=>{if(S.sel===fi&&!mv)fitPart('fix');S.sel=fi});txt('Repair',X+14,y+6,'#e6ecff');R(g,X+78,y+7,37,5,'#3a1010');R(g,X+78+Math.round(37*carHpMax(c)/M.hp),y+7,37-Math.round(37*carHpMax(c)/M.hp),5,'#ff3040');R(g,X+78,y+7,Math.round(37*clamp(h,0,1)),5,'#d0a040');const s=p?num(p):'FINE';ptxt(g,s,X+176-pfw(s),y+7,p?'#ffd040':'#7abeaf')}
const k=UPK[S.sel],c2=k&&c.up[k]<3?{...c,up:{...c.up,[k]:c.up[k]+1}}:!k&&fixPrice(c)?{...c,hp:carHpMax(c)}:null;bigCar(c.id,rx+83,Y+64,1.4);txt(k&&c2?UPG[k].tn[c.up[k]+1]:k?UPG[k].tn[3]:'Repair',rx+83,Y+22,'#ffffff','center');carStats(rx,Y+84,c,c2);const dn=k==='f'&&c.up.f>0;if(dn)gpBtn(rx+88,Y+157,80,17,()=>tankDown(),{t:'Smaller',c:'#88e0cb'});
const best=k&&c.up[k]>2;gpBtn(rx,Y+157,dn?84:168,17,()=>gpGo(),{t:k?best?dn?'Biggest':'Best part fitted':upPrice(c,k)?'Fit it  '+num(upPrice(c,k)):'Fit it, free':fixPrice(c)?'Repair  '+num(fixPrice(c)):'Nothing to repair',off:best||!k&&!fixPrice(c),c:'#ffd040'});help=dn?'R PUTS A SMALLER TANK BACK, FREE':'GREEN IS BETTER, RED IS WORSE'+(CARS.length>1?'  ·  A D OTHER CAR':'')}
else{const at=SPOTC.findIndex(q=>q[0]===SPOTS);SPOTC.forEach(([n,p],i)=>{const y=Y+36+i*24;row(i,y,24,()=>{S.sel=i});txt(n+(n>1?' cars':' car'),X+14,y+5,i<=at?'#7abeaf':'#e6ecff');ptxt(g,i<=at?'BUILT':i===at+1?'NEXT STEP':'LATER',X+14,y+15,'#8f96c8');const s=i<=at?'':num(p);ptxt(g,s,X+176-pfw(s),y+6,i===at+1&&gold>=p?'#ffd040':'#8a6a50')});
txt('Your garage',rx+83,Y+22,'#ffffff','center');const sh=clamp(Math.max(S.sel,at),0,4),n=SPOTC[sh][0];R(g,rx,Y+36,168,92,'#14306a');for(let i=0;i<168;i+=8)R(g,rx+i,Y+36,1,92,'#1c3c7c');for(let i=0;i<92;i+=8)R(g,rx,Y+36+i,168,1,'#1c3c7c');const w=24,x0=rx+84-n*w/2;R(g,x0-3,Y+52,n*w+6,54,'#9ac8ff');R(g,x0-1,Y+54,n*w+2,50,'#1a3a7a');for(let i=0;i<n;i++){const x=x0+i*w;if(i)R(g,x,Y+54,1,50,'#9ac8ff');const have=i<SPOTS;R(g,x+6,Y+62,12,34,have?i<CARS.length?CARM[CARS[i].id].st.nc:'#4a6ab0':'#2a4c94');R(g,x+8,Y+70,8,6,'#14306a');R(g,x+8,Y+84,8,5,'#14306a')}ptxt(g,'GROUND PLAN · RUE DE BERNE 13',rx+6,Y+118,'#9ac8ff');
const q=SPOTC[at+1];gpBtn(rx,Y+140,168,18,()=>buildSpot(),{t:q?'Build it  '+num(q[1]):'Nothing left to build',off:!q,c:'#ffd040'});help='MORE SPOTS, MORE CARS TO CHOOSE FROM'}
ptxt(g,(S.say||help).toUpperCase(),X+10,Y+D.h-21,S.say?'#ffd98a':'#c8d0f8');ptxt(g,S.gp==='deal'?'W S CHOOSE · A D TAB · E '+(S.own?'SELL':'BUY')+' · ESC LEAVE':S.gp==='air'?'W S CHOOSE · A D TAB · E '+(S.own?'FIT':'BUY')+' · ESC LEAVE':S.gp==='pro'?(CARS.length>1?'A D OTHER CAR · ':'')+'E RESTORE · ESC LEAVE':S.gp==='tow'?'W S CHOOSE · E PAY · ESC LEAVE':S.gp==='hosp'?'E PAY · ESC BACK':S.gp==='ins'?'W S CHOOSE · E SELECT · ESC LEAVE':S.gp==='gas'?'W S CHOOSE · A D TAB · E '+(S.own?'BUY':'PAY')+' · ESC LEAVE':'W S CHOOSE · E '+(S.gp==='tune'?'FIT':'BUILD')+' · ESC LEAVE',X+10,Y+D.h-11,'#8f96c8');gpBtn(X+D.w-90,Y+D.h-18,82,14,()=>{shopOpen=null},{t:S.drv&&!(pl.trn&&pl.trn.foot)?'Drive out':'Leave'});
}
//@ gpPd yf1al
let gpPd=0;
//@ gpPad 1ohp09
function gpPad(gp){const S=shopOpen;if(!gp||!S||!S.gp)return;const bt=i=>gp.buttons[i]&&gp.buttons[i].pressed,v=bt(12)||gp.axes[1]<-.5?1:bt(13)||gp.axes[1]>.5?2:bt(14)||gp.axes[0]<-.5?3:bt(15)||gp.axes[0]>.5?4:bt(0)?5:bt(2)?6:0;if(v&&v!==gpPd){const n=gpRows();if(v<3)S.sel=(S.sel+(v===1?n-1:1))%n;else if(v<5)gpSide(v===3?-1:1);else gpGo(v===6)}gpPd=v}
//@ drawHospShop 19dqkjw
function drawHospShop(X,Y,D,rx,row,mv){const S=shopOpen,due=pl.bill||0,L=due?[['EMERGENCY CARE',100],['BED, MEDICINE, 6% OF YOUR GOLD',due-100]]:[['CHECK-UP AND TREATMENT',40]];txt(due?'Your bill':'Reception',X+14,Y+24,'#ffffff');L.forEach(([n,v],i)=>{ptxt(g,n,X+14,Y+42+i*11,'#c8d0f8');const s=num(v);ptxt(g,s,X+176-pfw(s),Y+42+i*11,'#ffd98a')});R(g,X+14,Y+66,162,1,'#5a6690');if(due){ptxt(g,'TO PAY',X+14,Y+71,'#ffffff');const s=num(due)+' GOLD';ptxt(g,s,X+176-pfw(s),Y+71,'#ffd040')}
(due?['YOU CANNOT LEAVE BEFORE THIS IS PAID.','IF YOU HAVE LESS, WE TAKE WHAT YOU HAVE.','','NEXT DOOR: SECOND LIFE INSURANCE.','THE AGENT KEEPS YOUR THINGS SAFE','IF YOU PAY FOR EVERY DAY.']:['WE PATCH YOU UP TO FULL HEALTH','AND FIX A LIMP ON THE SPOT.']).forEach((q,i)=>ptxt(g,q,X+14,Y+90+i*9,'#8f96c8'));
R(g,rx,Y+24,168,112,'#e4ecfb');R(g,rx,Y+24,168,4,'#ff3048');R(g,rx+76,Y+42,16,48,'#ff2038');R(g,rx+60,Y+58,48,16,'#ff2038');ptxt(g,'GENEVA CITY HOSPITAL',rx+84-(pfw('GENEVA CITY HOSPITAL')>>1),Y+104,'#1a2a4a');for(let i=0;i<150;i++){const u=(i+t*50|0)%50,d=u===20?-7:u===22?6:u===24?-2:0;R(g,rx+9+i,Y+122+d,1,2,'#1a9a6a')}
gpBtn(rx,Y+155,168,18,()=>hospPay(),{t:due?'Pay '+num(Math.min(due,gold))+' and leave':'Treatment  40',c:'#ffd040'});return due?'THANK YOU FOR CHOOSING US':'OPEN DAY AND NIGHT'}
//@ drawInsShop pfh9md
function drawInsShop(X,Y,D,rx,row,mv){const S=shopOpen,p=insRate(),L=INS.items||[];S.sel=clamp(S.sel,0,1);const r=(i,n,d,s,c)=>{const y=Y+24+i*30;row(i,y,29,()=>{if(S.sel===i&&!mv)insGo(i);S.sel=i});txt(n,X+14,y+5,'#e6ecff');ptxt(g,d,X+14,y+17,'#8f96c8');ptxt(g,s,X+176-pfw(s),y+6,c)};
r(0,'Daily cover',INS.on?'YOU ARE COVERED':'NOT COVERED',INS.on?'ON':num(p),INS.on?'#2affc0':gold>=p?'#ffd040':'#8a6a50');r(1,'Your things',L.length?'WAITING HERE FOR YOU':'NOTHING STORED',String(L.length),L.length?'#ffd040':'#8f96c8');
[['PRICE FOR A DAY',INSP],['DEATHS TODAY: '+INS.dead,INSP*INS.dead],[INS.on?'DUE AT MIDNIGHT':'PRICE RIGHT NOW',p]].forEach(([n,v],i)=>{ptxt(g,n,X+14,Y+94+i*11,i>1?'#ffffff':'#c8d0f8');const s=(i===1?'+':'')+num(v);ptxt(g,s,X+176-pfw(s),Y+94+i*11,'#ffd98a')});['EVERY DEATH ON THE SAME DAY','MAKES THE NEXT PAYMENT 120 DEARER.'].forEach((q,i)=>ptxt(g,q,X+14,Y+134+i*9,'#8f96c8'));
txt(S.sel?'Your things':'Second Life',rx+83,Y+24,'#ffffff','center');if(S.sel){if(!L.length)ptxt(g,'WE KEEP WHAT YOU CARRY WHEN YOU DIE',rx+6,Y+42,'#8f96c8');L.slice(0,11).forEach((i,k)=>ptxt(g,itName(i),rx+6,Y+42+k*9,'#e6ecff'));if(L.length>11)ptxt(g,'AND '+(L.length-11)+' MORE',rx+6,Y+141,'#8f96c8')}
else{const cx=rx+84;for(let i=0;i<62;i++){const h=i<34?31:Math.round(31*Math.sqrt(1-((i-34)/28)**2));R(g,cx-h,Y+44+i,h*2,1,i<3?'#ffffff':'#2a6ad0');R(g,cx-h,Y+44+i,3,1,'#ffcf5a');R(g,cx+h-3,Y+44+i,3,1,'#ffcf5a')}R(g,cx-4,Y+54,8,36,'#ffffff');R(g,cx-16,Y+66,32,8,'#ffffff');ptxt(g,'BAG, ARMOR AND FISH ARE COVERED',rx+84-(pfw('BAG, ARMOR AND FISH ARE COVERED')>>1),Y+118,'#c8d0f8');ptxt(g,'GUNS KEEP THEIR ATTACHMENTS',rx+84-(pfw('GUNS KEEP THEIR ATTACHMENTS')>>1),Y+128,'#c8d0f8')}
gpBtn(rx,Y+155,168,18,()=>insGo(S.sel),{t:S.sel?L.length?'Take everything back':'Nothing here':INS.on?'Cancel the cover':'Hire the agent  '+num(p),off:!!S.sel&&!L.length,c:'#ffd040'});return INS.on?'NEXT PAYMENT AT MIDNIGHT: '+num(p)+' GOLD':'WITHOUT COVER, WHAT YOU CARRY IS LOST WHEN YOU DIE'}
//@ drawFill 1osn89c
function drawFill(VW,VH){const F=FILL;if(!F){const h=pumpHere();if(!h||!h.ok)return;const [a,c]=tankOf(h.k);g.save();g.translate(VW*(1-1.35),VH*(1-1.35));g.scale(1.35,1.35);fuelDial(VW-26,VH-24,18,a/c,a);g.restore();return}
const [a,c]=tankOf(F.k),w=150,h=78,x=VW-w-4,y=VH-h-4;panel(x,y,w,h);txt(F.k==='car'?'PUMP '+F.p.n:'JET FUEL',x+8,y+6,'#8ff0ff');ptxt(g,F.pr+' GOLD A LITER',x+w-8-pfw(F.pr+' GOLD A LITER'),y+8,'#8f96c8');R(g,x+8,y+18,w-56,24,'#07120f');R(g,x+8,y+45,w-56,14,'#07120f');
const s=num(F.paid);ptxt(g,s,x+w-52-pfw(s,3),y+22,'#2affc0',3);ptxt(g,'GOLD',x+11,y+21,'#2a9a78');const l=F.L.toFixed(1);ptxt(g,l,x+w-52-pfw(l,2),y+47,'#2affc0',2);ptxt(g,'LITERS',x+11,y+47,'#2a9a78');fuelDial(x+w-24,y+42,17,a/c,a);
ptxt(g,F.p0?num(F.pre)+' GOLD PREPAID LEFT':'STOP ANY TIME WITH E',x+8,y+h-11,'#ffd98a')}
//@ drawGasShop 1yxszuj
function drawGasShop(X,Y,D,rx,row,mv){const S=shopOpen;[['Gas',0],['Snacks',1]].forEach(([n,k],i)=>gpBtn(X+8+i*87,Y+19,85,14,()=>{if(S.own!==k){S.own=k;S.sel=0;S.say=''}},{t:n,on:S.own===k,c:S.own===k?'#ffffff':'#8f96c8'}));
if(S.own){SNACK.forEach(([id,n,p],i)=>{const y=Y+36+i*22;row(i,y,22,()=>{if(S.sel===i&&!mv)gasBuy();S.sel=i});drawIcon(id,X+14,y+6,1);txt(id==='choc'?'Chocolate x2':WEAP[id].name,X+34,y+4,'#e6ecff');const w=WEAP[id];ptxt(g,w.gcan?'10 L FOR A CAR OR PLANE THAT RAN DRY':'+'+w.heal+' HP',X+34,y+14,'#8f96c8');const s=num(p);ptxt(g,s,X+176-pfw(s),y+5,gold>=p?'#ffd040':'#8a6a50')});
const [id,n,p]=SNACK[S.sel],w=WEAP[id];txt(w.name,rx+83,Y+22,'#ffffff','center');R(g,rx,Y+36,168,84,'#1c2442');R(g,rx,Y+102,168,18,'#3a4470');R(g,rx,Y+102,168,1,'#8a94ca');{const G=w.grid,k=8;drawIcon(id,rx+84-(G[0].length-6)*k/2,Y+102-G.length*k,k)}ptxt(g,w.gcan?'CLICK NEXT TO YOUR CAR TO POUR IT IN':'EAT IT WITH A CLICK',rx,Y+128,'#8f96c8');gpBtn(rx,Y+155,168,18,()=>gasBuy(),{t:'Buy  '+num(p),c:gold>=p?'#ffd040':'#a07a60'});return 'FRESH EVERY NIGHT'}
const full=gasFull();for(let i=0;i<6;i++){const y=Y+36+i*22,n=gasAmt(i);row(i,y,22,()=>{if(S.sel===i&&!mv)gasPay();S.sel=i});txt(i===5?'Fill it up':i===4?'My amount':num(n)+' gold',X+14,y+4,'#e6ecff');ptxt(g,i===4?'TYPE A NUMBER':(n/GASP).toFixed(n%2?1:0)+' LITERS',X+14,y+14,'#8f96c8');const s=num(n);ptxt(g,s,X+176-pfw(s),y+5,gold>=n?'#ffd040':'#8a6a50');if(i===4){gpBtn(X+108,y+3,14,12,()=>gasTune(-5),{t:'-'});gpBtn(X+126,y+3,14,12,()=>gasTune(5),{t:'+'})}}
const c=MYC(),cap=tankL(c),n=gasAmt(S.sel),L=Math.min(cap-c.gas,n/GASP),at=pumpCar();txt(CARS.length?MYM().n:'No car',rx+83,Y+22,'#ffffff','center');fuelDial(rx+84,Y+76,24,c.gas/cap,c.gas);statBar(rx,Y+110,'IN THE TANK',c.gas,c.gas+L,v=>v/cap,F_L,1);ptxt(g,'TANK SIZE '+cap+' L',rx,Y+121,'#8f96c8');ptxt(g,at?'YOUR CAR IS AT PUMP '+at.n:'YOUR CAR IS NOT AT A PUMP YET',rx,Y+130,at?'#2affc0':'#ff9a5a');if(n>full&&CARS.length)ptxt(g,'WHAT DOES NOT FIT COMES BACK AS CHANGE',rx,Y+139,'#ffd98a');
gpBtn(rx,Y+155,168,18,()=>gasPay(),{t:'Pay  '+num(n),off:n<1||!CARS.length,c:gold>=n?'#ffd040':'#a07a60'});return GPRE[curSec]>0?num(GPRE[curSec])+' GOLD OF GAS IS PAID AND WAITING':GASP+' GOLD A LITER · OR PAY AS YOU PUMP OUTSIDE'}
//@ drawProShop cuwc3f
function drawProShop(X,Y,D,rx,row,mv){const S=shopOpen,c=CARS[S.ci];if(!c){txt('You have no car',X+14,Y+42,'#e6ecff');return 'LEMAN MOTORS NEXT DOOR SELLS THEM'}const M=CARM[c.id],w=c.wr||0,nw={...c,wr:0,hp:M.hp},p=proPrice(c),mx=carHpMax(c),hp=S.ci===CUR?CAR.hp:c.hp;
if(CARS.length>1){gpBtn(X+8,Y+19,16,14,()=>gpSide(-1),{t:'<'});gpBtn(X+164,Y+19,16,14,()=>gpSide(1),{t:'>'})}txt(M.n,X+94,Y+22,'#8ff0ff','center');bigCar(c.id,X+94,Y+66,1.4);
ptxt(g,'HEALTH',X+12,Y+88,'#c8d0f8');R(g,X+12,Y+96,164,8,'#3a1020');R(g,X+12,Y+96,Math.round(164*mx/M.hp),8,'#5a4a20');R(g,X+12,Y+96,Math.round(164*clamp(hp,0,mx)/M.hp),8,'#d0a040');const s=Math.round(hp)+' / '+M.hp;ptxt(g,s,X+176-pfw(s),Y+88,'#ffffff');
const L=[['REPAIR AT THE WORKSHOP: UP TO '+mx,'#d0a040'],['LOST FOR GOOD WITHOUT US: '+(M.hp-mx),w>.002?'#ff6a5a':'#8f96c8'],['TAKES OUT ALL OLD DAMAGE','#8f96c8'],['PARTS AND FUEL STAY IN THE CAR','#8f96c8']];L.forEach(([q,k],i)=>ptxt(g,q,X+12,Y+110+i*9,k));
txt('Full restore',rx+83,Y+22,'#ffffff','center');ptxt(g,p?'GREEN IS WHAT YOU GET BACK':'NOTHING IS WORN ON THIS CAR',rx,Y+38,'#8f96c8');carStats(rx,Y+50,c,p?nw:null,11);gpBtn(rx,Y+155,168,18,()=>proFix(),{t:p?'Restore  '+num(p):'Nothing to restore',off:!p,c:gold>=p?'#ffd040':'#a07a60'});return w>.002?'THIS CAR HAS LOST '+Math.round(w*60)+'% OF ITS HEALTH FOR GOOD':'WE BRING A CAR BACK TO FACTORY NEW'}
//@ drawTowShop 1s7munj
function drawTowShop(X,Y,D,rx,row,mv){const S=shopOpen,L=CARS.filter(c=>c.imp);S.sel=clamp(S.sel,0,Math.max(0,L.length-1));L.forEach((c,i)=>{const M=CARM[c.id],y=Y+36+i*22;row(i,y,22,()=>{if(S.sel===i&&!mv)towPay();S.sel=i});R(g,X+13,y+4,3,13,M.st.nc);txt(M.n,X+20,y+4,'#e6ecff');ptxt(g,'TOWED FOR BAD PARKING',X+20,y+14,'#8f96c8');const s=num(towFee(c));ptxt(g,s,X+176-pfw(s),y+5,gold>=towFee(c)?'#ffd040':'#8a6a50')});
const c=L[S.sel];if(!c){txt('No car here',X+14,Y+42,'#e6ecff');ptxt(g,'NOTHING OF YOURS IS IN THE YARD',X+14,Y+54,'#8f96c8');txt('Rates',rx+83,Y+22,'#ffffff','center')}else{txt(CARM[c.id].n,rx+83,Y+22,'#ffffff','center');bigCar(c.id,rx+83,Y+64,1.4)}
const q=c||MYC(),f=towFee(q),d=dropFee(q);[['TOWING AND STORAGE',f],['DROP FEE AT THE TRUCK',d]].forEach(([n,v],i)=>{ptxt(g,n,rx,Y+92+i*11,'#c8d0f8');const s=num(v)+' GOLD';ptxt(g,s,rx+168-pfw(s),Y+92+i*11,'#ffd98a')});ptxt(g,'THE DROP FEE IS FOR CATCHING THE',rx,Y+120,'#8f96c8');ptxt(g,'DRIVER WHILE YOUR CAR IS LOADED',rx,Y+129,'#8f96c8');
gpBtn(rx,Y+155,168,18,()=>towPay(),{t:c?'Pay  '+num(f):'Nothing to pay',off:!c,c:c&&gold>=f?'#ffd040':'#a07a60'});return 'YOUR CAR WAITS AT THE KERB OUTSIDE AFTER YOU PAY'}
//@ hwHud 1qze3tv
function hwHud(W){if(curSec!==HWS2||!pl.car||pl.trn||LOAD)return;const d=CAR.dir,q=exLane(CAR.x,d);let s='',c='#d8ffe8';const key=d<0?'W':'S';
if(q&&q.k==='x'){const inl=d<0?CAR.ly<4:CAR.ly>46;s=inl?'EXIT '+SEC[q.e.s].n+'  '+Math.ceil(q.left/80)*10+' M':'HOLD '+key+'  EXIT '+SEC[q.e.s].n+'  '+Math.ceil(q.left/80)*10+' M';c=inl?'#2affa0':'#ffd98a'}
else if(q&&(d<0?CAR.ly<5:CAR.ly>45))s='LANE ENDS  '+Math.ceil(q.left/80)*10+' M  '+(d<0?'HOLD S':'HOLD W');
else{let b=null;for(const e of HEX){const a=(goreX(e,d)-CAR.x)*d;if(a>0&&(!b||a<b[1]))b=[SEC[e.s].n,a]}const a=d<0?CAR.x-HX0:HX1-CAR.x;if(!b)b=[d<0?'Sion':'Genève',a];s=b[0]+'  '+(b[1]>8000?(b[1]/8000).toFixed(1)+' KM':Math.ceil(b[1]/800)*100+' M')}
const w=pfw(s,2)+18,x=Math.round(W/2-w/2);R(g,x,24,w,18,'#dfe8ff');R(g,x+1,25,w-2,16,'#0f6a46');ptxt(g,s,x+9,28,c,2)}
//@ drawHeatHUD mkowlp
function drawHeatHUD(VW){if(PH<=0)return;const l=heatLv(),hid=unseen>.4,x0=VW/2-42,bl=(t*3|0)%2;panel(x0-6,2,96,hid?31:22);for(let i=0;i<5;i++){const on=i<l,x=x0+i*17+2,c=on?(hid&&bl&&i===l-1?'#5a2430':i>=3?'#ff3030':i>=1?'#ff6a2a':'#ffb03a'):'#2c2444';
R(g,x+4,5,2,2,c);R(g,x+3,7,4,2,c);R(g,x+1,9,8,4,c);R(g,x+2,13,6,2,c);if(on){R(g,x+4,10,2,4,'#ffe6a0')}}
R(g,x0,17,84,3,'#141014');const f=PH>=100?1:(PH%20)/20;R(g,x0,17,Math.round(84*f),3,hid?'#7a88c8':'#ff5a30');if(hid)txt(unseen<heatHold()?'SEARCHING':inside?'HIDING':inZone()?'LEAVE AREA':'COOLING',VW/2,22,'#a8b8f0','center')}
//@ armCard 12hxrtd
function armCard(a,s,x,y,w,h,shop){const k=a+':'+s,own=OWNA.has(k),on=GEAR[s]===a,ic=armIcon(a,s),hv=ubtn(x,y,w,h,()=>{if(own){wearArm(a,s,1);return}if(!shop){msg=armHint(a,s);msgT=2.4;return}const p=armPrice(a,s);if(gold<p){msg='Not enough gold';msgT=1.2;return}gold-=p;gainArm(a,s);msg=armName(a,s)+' bought and fitted';msgT=1.6},false);
if(hv)ARMH=[a,s];R(g,x+1,y+1,w-2,h-2,on?'#2c2470':hv?'#262454':'#17172e');const c0=on?'#38e8ff':own?ARMCOL[a]:'#34325e';R(g,x,y,w,1,c0);R(g,x,y+h-1,w,1,c0);R(g,x,y,1,h,c0);R(g,x+w-1,y,1,h,c0);
const big=shop&&h>34,ix=big?x+(w>>1)-(ic.width>>1):x+3,iy=big?y+5:y+((h-ic.height)>>1);if(!own&&!shop){g.globalAlpha=.16;g.drawImage(ic.sil,ix+1,iy+1);g.globalAlpha=1;ptxt(g,'?',x+w-9,y+(h>>1)-2,'#6a68a8')}else g.drawImage(ic,ix,iy);
const lab=on?'ON':own?(big?'OWNED':''):shop?armPrice(a,s)+'G':'';if(lab){const lw=pfw(lab);ptxt(g,lab,big?x+((w-lw)>>1):x+w-lw-3,big?y+h-9:y+h-8,on?'#38e8ff':own?'#8ad08a':gold>=armPrice(a,s)?'#ffd040':'#8a6a50')}}
//@ armHint zv7puq
function armHint(a,s){const p=PICK.find(q=>q.a===a&&q.s===s);return p?p.h:a==='carbon'?'Sold at the castle, Armor department':'Sold at Necker Department Store, 3rd floor'}
//@ armFoot de13us
function armFoot(x,y){if(ARMH){const [a,s]=ARMH,own=OWNA.has(a+':'+s);txt(armName(a,s)+'  '+Math.round(ARMD[a]*ARMW[s]*100)+'%',x,y,ARMCOL[a]);if(!own)ptxt(g,armHint(a,s),x,y+11,'#a4a8d8')}else{txt('Armour '+Math.round(armorDef()*100)+'%',x,y,'#8ff0ff');ptxt(g,'A FULL MATCHING SET GIVES 4% EXTRA',x,y+11,'#a4a8d8')}}
//@ drawArmShop zkeqhb
function drawArmShop(dk){const L=DEPT[dk].armor;ARMH=null;R(g,SHP.x+8,SHP.y+38,82,142,'#0a0c16');R(g,SHP.x+8,SHP.y+38,82,1,'#8045ff');R(g,SHP.x+8,SHP.y+179,82,1,'#38e8ff');g.drawImage(rigShot(MYL),6,3,28,40,SHP.x+7,SHP.y+48,84,120);
L.forEach((a,i)=>ARMS.forEach((s,j)=>armCard(a,s,SHP.x+100+j*61,SHP.y+38+i*(L.length>1?48:56),58,L.length>1?44:52,1)));armFoot(SHP.x+100,SHP.y+SHP.h-20)}
//@ drawArmWard 1ve42xj
function drawArmWard(){ARMH=null;ARMT.forEach((a,i)=>{const y=36+i*24;ptxt(g,ARMN[a],122,y+9,ARMCOL[a]);ARMS.forEach((s,j)=>armCard(a,s,158+j*46,y,43,22,0))})}
