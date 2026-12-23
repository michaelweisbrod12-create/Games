// The dials: speed, revs, boost, fuel, car health. Keep the "//@" lines as they are.
//@ dial qzthl6
function dial(cx,cy,r,u,o){g.save();const A0=Math.PI*.78,A1=Math.PI*2.22,an=u=>A0+(A1-A0)*clamp(u,0,1);
g.globalAlpha=.9;g.fillStyle='#07070f';g.beginPath();g.arc(cx,cy,r+2,0,7);g.fill();g.fillStyle='#0f1024';g.beginPath();g.arc(cx,cy,r,0,7);g.fill();g.globalAlpha=1;
g.lineWidth=1;g.strokeStyle='#8045ff';g.beginPath();g.arc(cx,cy,r+1.5,0,7);g.stroke();
g.lineWidth=2;g.strokeStyle='#262a50';g.beginPath();g.arc(cx,cy,r-2,A0,A1);g.stroke();g.strokeStyle=o.c;g.beginPath();g.arc(cx,cy,r-2,A0,an(u));g.stroke();if(o.red){g.strokeStyle='#ff3040';g.beginPath();g.arc(cx,cy,r-2,an(o.red),A1);g.stroke()}
if(o.cap!=null&&o.cap<.995){const a=an(o.cap);g.strokeStyle='#ffcc30';g.lineWidth=2;g.beginPath();g.moveTo(cx+Math.cos(a)*(r-5),cy+Math.sin(a)*(r-5));g.lineTo(cx+Math.cos(a)*(r+1),cy+Math.sin(a)*(r+1));g.stroke()}
g.lineWidth=.8;g.strokeStyle='#aab4e8';for(let i=0;i<=o.n;i++){const a=an(i/o.n),q=i%(o.m||1)===0?4:2;g.beginPath();g.moveTo(cx+Math.cos(a)*(r-4),cy+Math.sin(a)*(r-4));g.lineTo(cx+Math.cos(a)*(r-4-q),cy+Math.sin(a)*(r-4-q));g.stroke()}
const a=an(u);g.lineWidth=1.6;g.strokeStyle='#ff4a5a';g.beginPath();g.moveTo(cx-Math.cos(a)*3,cy-Math.sin(a)*3);g.lineTo(cx+Math.cos(a)*(r-6),cy+Math.sin(a)*(r-6));g.stroke();g.fillStyle='#e6ecff';g.beginPath();g.arc(cx,cy,1.8,0,7);g.fill();g.restore()}
//@ fuelDial 1ue1sxr
function fuelDial(cx,cy,r,u,L,use,air){const low=u<.15,bl=low&&(t*3|0)%2;dial(cx,cy,r,u,{n:4,m:2,c:low?'#ff3040':'#ffb03a'});g.save();g.lineWidth=2;g.strokeStyle='#ff3040';g.beginPath();g.arc(cx,cy,r-2,Math.PI*.78,Math.PI*(.78+1.44*.15));g.stroke();g.restore();
ptxt(g,'E',cx-r+5,cy+r*.5-1,bl?'#ff3040':'#8f96c8');ptxt(g,'F',cx+r-8,cy+r*.5-1,'#8f96c8');const x=Math.round(cx)-3,y=Math.round(cy-r*.62),c=bl?'#ff3040':'#ffd98a';R(g,x,y,4,6,c);R(g,x+1,y+1,2,2,'#0f1024');R(g,x+5,y+1,1,4,c);R(g,x+4,y+4,2,1,c);
const s=SET.dev?'MAX':Math.ceil(L)+' L';ptxt(g,s,cx-pfw(s)/2,cy+r*.5+1,'#ffffff');if(use==null)return;const w=r*2-6;R(g,cx-w/2-1,cy-r-9,w+2,5,'#07070f');R(g,cx-w/2,cy-r-8,w,3,'#262a50');R(g,cx-w/2,cy-r-8,Math.round(w*clamp(use,0,1)),3,use>.6?'#ff5a3a':use>.25?'#ffb03a':'#2affc0');ptxt(g,'FUEL USE',cx-pfw('FUEL USE')/2,cy-r-16,'#8f96c8')}
//@ dialBox 16k2h5c
function dialBox(W,H,f){g.save();g.translate(W*(1-DIK),H*(1-DIK));g.scale(DIK,DIK);f(W,H);g.restore()}
//@ dialsAt 7994dx
function dialsAt(W,H){const S=CSP,v=carV()*KPH,mx=Math.ceil(S.top/20)*20+20,cx=W-35,cy=H-35,tx=W-87,ty=H-24;
dial(cx,cy,29,v/mx,{n:mx/20,c:'#38e8ff',cap:Math.min(CSET,S.top)/mx});
for(let k=0;k<=mx;k+=mx>200?80:40){const a=Math.PI*(.78+1.44*k/mx),s=''+k;ptxt(g,s,cx+Math.cos(a)*17-pfw(s)/2,cy+Math.sin(a)*17-2.5,'#8f96c8')}
txt(''+Math.round(v),cx,cy+11,'#ffffff','center');ptxt(g,'KM/H',cx-pfw('KM/H')/2,cy+21,'#8f96c8');
dial(tx,ty,18,ENG.r*S.M.red/(S.M.red*1.1),{n:Math.round(S.M.red*1.1/1000),c:ENG.r>.93?'#ff5030':'#b48cff',red:.91});
const gs=CAR.rv?'R':ENG.s>0?'-':CAR.ut||pl.trn?'1':v<1&&ENG.r<.3?'N':''+(ENG.g+1);txt(gs,tx,ty+6,ENG.s>0?'#ffcc30':'#ffffff','center');ptxt(g,'RPM',tx-pfw('RPM')/2,ty-9,'#8f96c8');
if(S.tk){const w=30,x=tx-w/2,y=ty-26;R(g,x-1,y-1,w+2,5,'#07070f');R(g,x,y,w,3,'#262a50');R(g,x,y,w*ENG.b,3,ENG.b>.95?'#ffb03a':'#2affc0');ptxt(g,'BOOST',tx-pfw('BOOST')/2,y-8,'#8f96c8')}
const c=MYC();fuelDial(W-128,ty,18,SET.dev?1:c.gas/tankL(c),c.gas,ENG.use||0);
{const u=Math.min(CSET,S.top)/mx,a=Math.PI*(.78+1.44*u),on=CAR.drag,off=CSET>=setTop();for(let i=0;i<5;i++){const q=30+i;for(let j=-i;j<=i;j++)R(g,Math.round(cx+Math.cos(a+j*.022)*q),Math.round(cy+Math.sin(a+j*.022)*q),1,1,on?'#ffffff':off?'#6a6890':'#ffcc30')}
const s=off?'LIMIT OFF':'LIMIT '+CSET;if(!((ENG.lim||ENG.lk||CAR.lk||CAR.brn)&&(t*8|0)%2))ptxt(g,s,cx-pfw(s)/2,cy-42,off?'#8f96c8':'#ffcc30')}
if((ENG.lim||ENG.lk||CAR.lk||CAR.brn)&&(t*8|0)%2)ptxt(g,'TIRES SLIP',cx-pfw('TIRES SLIP')/2,cy-42,'#ff9a5a')}
//@ drawCarHUD u8vxg6
function drawCarHUD(VW,VH){if(!pl.car)return;drawXAhead();const X0=SBPX(),Y0=SBPY(),SBX=X0+4,SBY=Y0+5;panel(X0,Y0-17,96,14);txt('CAR',X0+4,Y0-14,'#ffd98a');R(g,X0+46,Y0-12,46,4,'#3a1010');R(g,X0+46,Y0-12,Math.round(46*Math.max(0,CAR.hp)/CAR.max),4,CAR.hp>CAR.max*.35?'#d0a040':'#ff5030');
dialBox(VW,VH,dialsAt)}
