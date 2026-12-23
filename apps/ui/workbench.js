// Workbench and gunsmith: fitting parts to guns. Keep the "//@" lines as they are.
//@ WSX 160wvr0
const WSX=VW/2-160;
//@ wsGuns o3rgcq
function wsGuns(){const a=[];HB.forEach((q,i)=>{if(q&&WEAP[q.id].mag)a.push(i)});return a}
//@ openWS 146jj0a
function openWS(sh){wsShop=sh||null;wsOpen=true;mdown=false;const gs=wsGuns();wsSel=gs.includes(sel)?sel:(gs.length?gs[0]:-1)}
//@ wsHit 1650fwl
function wsHit(x,y){const gs=wsGuns();for(let j=0;j<gs.length;j++){const bx=WSX+10+j*28;if(x>=bx&&x<bx+26&&y>=32&&y<58)return{gun:gs[j]}}
for(let i=0;i<ATTO.length;i++){const ry=82+i*15;if(y>=ry&&y<ry+14&&x>=WSX+250&&x<WSX+312)return{att:ATTO[i]}}
if(x>=VW/2-34&&x<VW/2+34&&y>=186&&y<200)return 'close';return null}
//@ wsClick 1m3zp0a
function wsClick(h){if(!h)return;if(h==='close'){wsClose();return}if(h.gun!==undefined){wsSel=h.gun;return}
const it=HB[wsSel];if(!it||!WEAP[it.id].mag){msg='Pick a gun first';msgT=1.2;return}if(h.att==='laser'&&attOf(it).laser){it.att=Object.assign({},it.att,{laser:LASK[(LASK.indexOf(laserOf(it))+1)%LASK.length]});msg='Laser: '+laserOf(it);msgT=1;return}if(h.att==='laser'){if(!wsShop){msg='Only a gunsmith sells and fits lasers';msgT=2;return}if(gold<ATT.laser.price){msg='Not enough gold';msgT=1.2;return}gold-=ATT.laser.price;it.att=Object.assign({},it.att,{laser:'red'});msg='Laser fitted. Click it again to change the color';msgT=2.4;return}const A=ATT[h.att];
if(attOf(it)[A.slot]===h.att){it.att=Object.assign({},it.att);delete it.att[A.slot];it.mag=Math.min(magOf(it),magCap(it));msg='Removed '+A.name;msgT=1.2;return}
if(gold<A.price){msg='Not enough gold';msgT=1.2;return}gold-=A.price;it.att=Object.assign({},it.att,{[A.slot]:h.att});msg='Fitted '+A.name;msgT=1.6;puff(pl.x,pl.y-18,5,'#ffd070',40)}
//@ drawWS xuehp4
function drawWS(){g.globalAlpha=.6;R(g,0,0,VW,VH,'#000');g.globalAlpha=1;panel(WSX,14,320,192);txt(wsShop?'GUNSMITH · ATTACHMENTS':'WORKBENCH',WSX+10,20,'#8ff0ff');txt(goldTxt(),WSX+310,20,'#ffd040','right');
const hv=wsHit(mx,my),gs=wsGuns(),it=HB[wsSel];
if(!gs.length)txt('No guns in your bag',VW/2,40,'#a4a8d8','center');
gs.forEach((i,j)=>{const bx=WSX+10+j*28;slotDraw(bx,32,HB[i],hv&&hv.gun===i);if(i===wsSel){R(g,bx,32,26,1,'#38e8ff');R(g,bx,57,26,1,'#38e8ff');R(g,bx,32,1,26,'#38e8ff');R(g,bx+25,32,1,26,'#38e8ff')}});
if(it&&WEAP[it.id].mag){txt(WEAP[it.id].name,WSX+10,66,'#e6ecff');const gr=gridFor(it);drawGrid(gr,WSX+312-(gr[0].length-6)*2,62,2)}
ATTO.forEach((id,i)=>{const A=ATT[id],ry=82+i*15,fit=it&&attOf(it)[A.slot]===id,hb=hv&&hv.att===id;R(g,WSX+8,ry,304,14,'#141826');R(g,WSX+8,ry,2,14,A.slot==='laser'?LASERS['l'+(laserOf(it)==='off'?'red':laserOf(it))][3]:A.slot==='optic'?'#5aa8ff':A.slot==='muzzle'?'#9b9db7':'#38e8ff');
txt(A.name,WSX+14,ry+3,fit?'#72efd5':'#e6ecff');txt(A.desc,WSX+152,ry+3,'#a4a8d8');if(id==='laser'){R(g,WSX+250,ry,62,14,hb?'#5a3cb0':'#2c2358');{const own=it&&attOf(it).laser;txt(own?laserOf(it)==='off'?'Off':laserOf(it):wsShop?ATT.laser.price+'g':'Gunsmith',WSX+281,ry+3,own?'#e0d0ff':wsShop?gold>=ATT.laser.price?'#ffd040':'#474a70':'#6a6e98','center')}return}R(g,WSX+250,ry,62,14,hb?(fit?'#3e2d65':'#4a3aa0'):(fit?'#231a39':'#232050'));txt(fit?'Remove':A.price+'g',WSX+281,ry+3,fit?'#faa5d2':gold>=A.price?'#ffd040':'#474a70','center')});
txt('one optic, muzzle and mag per gun',VW/2,176,'#7a80b0','center');R(g,VW/2-34,186,68,14,hv==='close'?'#4a3aa0':'#232050');txt(wsShop?'Back':'Done',VW/2,189,'#fff','center');}
