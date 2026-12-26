// The HUD while playing: health, gold, place, clock, bag, police stars, highway signs. Keep the "//@" lines as they are.
//@ drawIcon 1j3lavz
function drawIcon(id,x,y,s){const gr=WEAP[id].grid;for(let gy=0;gy<gr.length;gy++)for(let gx=6;gx<gr[0].length;gx++){const ch=gr[gy][gx];if(ch!=='.')R(g,x+(gx-6)*s,y+gy*s,s,s,ACOL[ch])}}
//@ drawHUD c7p10t
function drawHUD(VW,VH){if(!scopeHud(VW,VH))drawSights(VW,VH);coPanel();drawBlood(VW,VH);cinHud(VW,VH);jamHud(VW,VH);const HSc=HUDC.width/384;
// reticle
let rx,ry;if(aimMode==='pad'){rx=((pl.x-camX)/zoom+Math.cos(pl.ang)*60)*HSc;ry=((pl.y-18-camY)/zoom+Math.sin(pl.ang)*60)*HSc}else{rx=mx*HSc;ry=my*HSc}if(pl.plane&&!paused){const p=plane,a=p.dir>0?-p.pitch:Math.PI+p.pitch;rx=((p.gx-camX+Math.cos(a)*110)/zoom)*HSc;ry=((p.gy-camY+Math.sin(a)*110)/zoom)*HSc}rx|=0;ry|=0;
if(!paused&&!chestOpen&&!shopOpen&&!wsOpen&&!aptUI&&SC.k<.4){for(const [c,o] of[['#000',1],['#75e6f8',0]]){R(g,rx-3+o,ry+o,2,1,c);R(g,rx+2+o,ry+o,2,1,c);R(g,rx+o,ry-3+o,1,2,c);R(g,rx+o,ry+2+o,1,2,c)}R(g,rx,ry,1,1,'#fff')}
// HUD
const name=placeName();g.font='8px "Press Start 2P", monospace';panel(4,4,g.measureText(name).width+14|0,16);txt(name,11,8,'#8ff0ff');if(coHalf(1))drawClock(VW,VH);hwHud(VW);huTalk(VW,VH,HSc);
for(const p of CO.tx?[]:TX){g.globalAlpha=Math.min(1,p.l*2);txt(p.s,Math.round((p.x-camX)/zoom*HSc),Math.round((p.y+(p.dz||0)-camY)/zoom*HSc),p.c,'center');g.globalAlpha=1}drawHid(HSc);
{const w=90,fr=pl.hp/MAXHP;panel(4,22,w+6,10);R(g,7,25,w,4,'#1b132b');R(g,7,25,Math.round(w*fr),4,fr>.35?'#dc1e83':'#f53a9e');R(g,7,25,Math.round(w*fr),1,'#f986c3');{const ad=armorDef();if(ad>0){R(g,7,29,w,2,'#16222e');R(g,7,29,Math.round(w*ad),2,'#8ac0f0')}}{const hs='HP '+Math.ceil(pl.hp)+'/'+MAXHP;txt(hs,104,23,'#e6ecff');if(armorDef()>0)txt('ARMOR '+Math.round(armorDef()*100)+'%',112+g.measureText(hs).width,23,'#8ac0f0')}txt(goldTxt()+(SET.dev?'  DEV MODE':''),104,35,'#ffd040');if(CREEL.length)txt('Creel '+CREEL.length+'/'+CREELMAX,104,47,'#9ae8ff');if((pl.fuel??FUEL)<FUEL||pl.glide){R(g,6,45,64,5,'#141014');R(g,7,46,Math.round(62*(pl.fuel??FUEL)/FUEL),3,pl.glide&&pl.fuel>0?'#7b45fa':'#5007f9')}if(pl.slow>0)txt('LEG HIT '+Math.ceil(pl.slow)+'s',6,35,'#7c46fa');if(pl.limp>0)txt('LIMPING '+Math.ceil(pl.limp)+'s',6,pl.slow>0?44:35,'#7c46fa')}
if(pl.hurt>0){g.globalAlpha=pl.hurt*.45;R(g,0,0,VW,VH,'#8a0616');g.globalAlpha=1}
if(msgT>0){const s=padTxt(msg);g.globalAlpha=Math.min(1,msgT);g.font='8px "Press Start 2P", monospace';const w3=g.measureText(s).width+16|0;const f=coFit(w3,VW,99);panel((VW-w3)/2|0,90,w3,18);txt(s,VW/2|0,95,'#8ff0ff','center');if(f)g.restore();g.globalAlpha=1}
if(prompt){const s=padTxt(prompt),w2=g.measureText(s).width+16|0;const rd=pl.car||pl.plane,pc=rd&&!CO.on?Math.min(VW/2,VW-236-w2/2)|0:VW/2|0,py=CO.on?VH-(rd?128:62):VH-(rd?58:50);const f=coFit(w2,VW,py+8);panel(pc-(w2>>1),py,w2,16);txt(s,pc,py+4,'#e6ecff','center');if(f)g.restore()}
if(!CO.on)drawDev(VW,VH);if(toast>0&&!paused){g.globalAlpha=Math.min(1,toast);panel(VW/2-110,48,220,30);txt('SEATTLE',VW/2,53,'#8ff0ff','center');txt(padTxt('Esc: menu and controls'),VW/2,65,'#e6ecff','center');g.globalAlpha=1}
if(pl.detained){const w=120,x0=VW/2-60,y0=40;R(g,x0-2,y0-2,w+4,10,'#141014');R(g,x0,y0,Math.round(w*clamp(pl.arrest,0,1)),6,'#0cc7e4');R(g,x0,y0,Math.round(w*clamp(pl.arrest,0,1)),1,'#83e4fc');txt(padTxt('MASH  A / D'),VW/2,y0+12,(t*6|0)%2?'#ffffff':'#8ff0ff','center')}
if(CO.on){g.save();g.translate(56-VW/2|0,54);drawHeatHUD(VW);g.restore()}else drawHeatHUD(VW);
for(let i=0;i<HB.length;i++){const hx2=6+i*24,hy2=VH-26;panel(hx2,hy2,22,22);if(i===sel){R(g,hx2,hy2,22,2,'#38e8ff');R(g,hx2,hy2+20,22,2,'#38e8ff');R(g,hx2,hy2,2,22,'#38e8ff');R(g,hx2+20,hy2,2,22,'#38e8ff')}
const it=HB[i];if(it){const w=WEAP[it.id].grid[0].length-6;drawIcon(it.id,hx2+11-(w>>1),hy2+9,1);if(it.n>1)txt(String(it.n),hx2+13,hy2+13,'#fff')}}
if(HB[sel]){const cw=WEAP[HB[sel].id];txt(cw.name+(cw.mag?'   '+magOf(HB[sel])+'/'+magCap(HB[sel])+'  |  '+(SET.dev?'Infinite':reserveOf(cw.ammo)):''),6,VH-36,cw.mag&&magOf(HB[sel])===0?'#f768b4':'#8ff0ff')}
if(pl.reloading>0){const k=1-pl.reloading/pl.relMax,bx=Math.round((pl.x-camX)/zoom*HSc)-11,by=Math.round(((pl.y+dzOf(pl)-camY)/zoom-30)*HSc)-8;R(g,bx-1,by-1,24,5,'#141014');R(g,bx,by,Math.round(22*k),3,'#8ff0ff');}
drawAirHUD(VW,VH);drawCarHUD(VW,VH);drawFill(VW,VH);if(coHalf(1))drawTow(VW);if(!CO.on){g.save();g.scale(HSc,HSc);drawMenus();g.restore();if(paused)drawPause(VW,VH)}
if(fade>0){g.globalAlpha=fade;R(g,0,0,VW,VH,'#000');g.globalAlpha=1}if(!CO.on)drawPointer(HSc)}
//@ SUBN 6unuc4
const SUBN={13:[[65,'Sea-Tac Airport'],[88,'Hangar'],[128,'Apron'],[262,'Runway 04-22'],[999,'Elliott Bay']],12:[[50,'Lakeside Drive'],[999,'Waterfront Parking']],3:[[208,'Georgetown'],[999,'Fremont Bridge']],4:[[210,'Airport Way'],[999,'Airport Way Pier']],5:[[210,'Corson Alley'],[999,'Corson Pier']],6:[[56,'Casino Quarter'],[110,'Casino Square'],[999,'Casino Quarter']],7:[[82,'Jackson Street'],[250,'Queen Anne Wall'],[300,'Jackson Street'],[999,'Elliott Bay Quay']],8:[[44,'King Street'],[106,'Arts Park'],[152,'King Street Station'],[999,'Station Square']],9:[[999,'Queen Anne Villas']]};
//@ placeName umixb6
function placeName(){if(inside){const b=inside;if(b.store&&b.store.filter(Boolean).length+(b===HWS?1:0)>1)for(let k=0;k<b.fl.length;k++){const fy=(b.top+b.sr[k])*T,cy=(b.top+b.sr[k+1])*T;if(pl.y<=fy+2&&pl.y>cy+2&&b.store[k])return b.n+' · '+DEPT[b.store[k].d[0]].t}return b.n}const tx=pl.x/T,ty=(pl.wk||pl.ej||pl.car?GY*T:pl.y)/T;
if(curSec>2){const q=tx-SEC[curSec].x0;for(const [a,n] of SUBN[curSec]||[])if(q<a)return n;return SEC[curSec].n}if(tx<11.5)return ty>GY+1?'Ship Canal':'Fremont Bridge';if(tx>=LK0&&tx<LK1+1&&ty>GY)return tx<480?'Port of Seattle':tx>=930?'Alki Beach':'Elliott Bay';if(ty>GY+6.5)return 'Underground canal';if(ty>GY+.5)return 'Sewers';
if(tx<91)return 'Belltown';if(tx<113)return 'Canal Island';if(tx<176)return 'Pioneer Square';if(tx<206)return 'Denny Park';if(tx>=213&&tx<=251)return pl.y<10.5*T?'Space Needle · Top':'Space Needle';if(tx<263)return 'Seattle Center';if(tx<299)return 'Waterfront Park';if(tx<393)return 'Beacon Hill';if(tx<480)return 'Port of Seattle';if(tx<960)return tx>=930?'Alki Beach':'Elliott Bay';if(tx<1014)return 'Fishing village';if(tx<1100)return 'Village airfield';return 'Alki Woods'}
//@ drawClock o75kc2
function drawClock(W,H){const h=Math.floor(TOD),m=Math.floor((TOD-h)*6)*10,s='DAY '+DAY+'  '+('0'+h).slice(-2)+':'+('0'+m).slice(-2);g.font='8px "Press Start 2P", monospace';const w=g.measureText(s).width+26|0,x=W-w-4;
panel(x,4,w,16);const night=DAYK<.35;if(night){disc(g,x+9,12,4,'#8f97bf');disc(g,x+11,11,3,'#0c0c1c')}else{disc(g,x+9,12,4,'#ffb84a');R(g,x+8,5,2,2,'#ffb84a');R(g,x+8,18,2,1,'#ffb84a');R(g,x+2,11,2,2,'#ffb84a');R(g,x+15,11,2,2,'#ffb84a')}txt(s,x+18,8,'#e6ecff');
if(STM.k>.3){panel(W-62,22,58,14);txt('STORM',W-33,25,(t*2|0)%2?'#a8c4ff':'#e6ecff','center')}}
//@ hwHud 15w0dnj
function hwHud(W){if(curSec!==HWS2||!pl.car||pl.trn||LOAD)return;const d=CAR.dir,q=exLane(CAR.x,d);let s='',c='#d8ffe8';const key=d<0?'W':'S';
if(q&&q.k==='x'){const inl=d<0?CAR.ly<4:CAR.ly>46;s=inl?'EXIT '+SEC[q.e.s].n+'  '+Math.ceil(q.left/80)*10+' M':'HOLD '+key+'  EXIT '+SEC[q.e.s].n+'  '+Math.ceil(q.left/80)*10+' M';c=inl?'#2affa0':'#ffd98a'}
else if(q&&(d<0?CAR.ly<5:CAR.ly>45))s='LANE ENDS  '+Math.ceil(q.left/80)*10+' M  '+(d<0?'HOLD S':'HOLD W');
else{let b=null;for(const e of HEX){const a=(goreX(e,d)-CAR.x)*d;if(a>0&&(!b||a<b[1]))b=[SEC[e.s].n,a]}const a=d<0?CAR.x-HX0:HX1-CAR.x;if(!b)b=[d<0?'Port Angeles':'Seattle',a];s=b[0]+'  '+(b[1]>8000?(b[1]/8000).toFixed(1)+' KM':Math.ceil(b[1]/800)*100+' M')}
s=padTxt(s);const w=pfw(s,2)+18,x=Math.round(W/2-w/2);R(g,x,24,w,18,'#dfe8ff');R(g,x+1,25,w-2,16,'#0f6a46');ptxt(g,s,x+9,28,c,2)}
//@ drawHeatHUD mkowlp
function drawHeatHUD(VW){if(PH<=0)return;const l=heatLv(),hid=unseen>.4,x0=VW/2-42,bl=(t*3|0)%2;panel(x0-6,2,96,hid?31:22);for(let i=0;i<5;i++){const on=i<l,x=x0+i*17+2,c=on?(hid&&bl&&i===l-1?'#5a2430':i>=3?'#ff3030':i>=1?'#ff6a2a':'#ffb03a'):'#2c2444';
R(g,x+4,5,2,2,c);R(g,x+3,7,4,2,c);R(g,x+1,9,8,4,c);R(g,x+2,13,6,2,c);if(on){R(g,x+4,10,2,4,'#ffe6a0')}}
R(g,x0,17,84,3,'#141014');const f=PH>=100?1:(PH%20)/20;R(g,x0,17,Math.round(84*f),3,hid?'#7a88c8':'#ff5a30');if(hid)txt(unseen<heatHold()?'SEARCHING':inside?'HIDING':inZone()?'LEAVE AREA':'COOLING',VW/2,22,'#a8b8f0','center')}
