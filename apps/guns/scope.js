// The rifle scope. Keep the "//@" lines as they are.
//@ SC wv9k9p
const SC={k:0,on:0,iron:0,cx:0,cy:0,mi:2,x:0,y:0,mx:0,my:0,rk:0,last:-99,sec:-1,hit:null,m:2.5},SCM=[1,1.6,2.5,4,6,8];
//@ scpHeld 1l8qe0z
const scpHeld=()=>{const it=HB[sel];return !!(pl.adsOn&&it&&WEAP[it.id].scope)};
//@ scpHeld+1 1a1ycib
addEventListener('keydown',e=>{if(e.code==='KeyC'&&!e.repeat&&!paused&&scpHeld())SC.iron=SC.iron?0:1});
//@ scopeWheel 13d9fga
const scopeWheel=d=>{SC.mi=clamp(SC.mi+(d>0?-1:1),0,SCM.length-1)};
//@ scZoom 4w8tue
const scZoom=()=>1.15/SCM[SC.mi];
//@ scMz 5iuviw
const scMz=()=>pl.mzp||{x:pl.x+pl.face*26,y:pl.y-22},scAng=(x,y)=>{const m=scMz();return Math.atan2(SC.y-dzOf(pl)-(y??m.y),SC.x-(x??m.x))};
//@ scopeTick xblmof
function scopeTick(dt){const it=HB[sel],W=it&&WEAP[it.id],on=!!(W&&W.scope&&!SC.iron&&!CIN.on&&!(CIN.k>.05)&&pl.adsOn&&!inside&&!inPal&&!pl.car&&!pl.plane&&!(pl.u>0)&&!chestOpen&&!shopOpen);SC.rk*=Math.exp(-7*dt);
if(on&&!SC.on){SC.mx=mx;SC.my=my;if(!(t-SC.last<9&&SC.sec===curSec&&Math.sign(SC.x-pl.x)===pl.face)){const S=rayScene(),r=castRay(S,pl.ang),c=Math.cos(pl.ang),d=clamp(r.d,440,1100);SC.x=S.ox+c*d;SC.y=Math.min(S.oy+Math.sin(pl.ang)*d,gAt(SC.x)-10);if(SM())SC.y=clamp(SC.y,gAt(SC.x)-40,gAt(SC.x)-10);SC.y+=dzOf(pl)}}
SC.on=on;SC.k=clamp(SC.k+(on?dt/.3:-dt/.2),0,1);if(on){SC.last=t;SC.sec=curSec}
if(!SC.k){SC.hit=null;return}
if(on){const x0=SC.x,Sx=SEC[curSec];let dx=0,dy=0,u=0,v=0;if(aimMode==='pad'){const gp=(navigator.getGamepads?[...navigator.getGamepads()]:[]).find(q=>q);if(gp){u=gp.axes[2]||0;v=gp.axes[3]||0;u=Math.abs(u)<.15?0:u;v=Math.abs(v)<.15?0:v}}
else{dx=(mx-SC.mx)*zoom;dy=(my-SC.my)*zoom;SC.mx=mx;SC.my=my;const e=(q,n)=>{const w=q/n*2-1;return Math.sign(w)*clamp((Math.abs(w)-.8)/.18,0,1)};u=e(mx,VW);v=e(my,VH)}
const sp=780*Math.sqrt(zoom)*dt;SC.x=clamp(SC.x+dx+u*sp,Math.max(Sx.x0*T+20,pl.x-3000),Math.min(Sx.x1*T-20,pl.x+3000));
if(SM())SC.y+=gAt(SC.x)-gAt(x0);const g0=gAt(SC.x);SC.y=clamp(SC.y+dy+v*sp*.7,Math.max(-SKYUP+20,g0-620),Math.min(MH*T-20,g0+(SM()?FDZ:DZM+RH)+30))}
const R0=rayScene(),a=scAng(R0.ox,R0.oy),r=castRay(R0,a);let dS=Math.hypot(SC.x-R0.ox,SC.y-R0.D-R0.oy);
// the look point stops where the bullet stops: it never goes into a hill or behind one
if(on&&r.d<dS&&(r.k?!['game','who','air','car'].includes(r.k):r.lim)){dS=r.d;SC.x=R0.ox+Math.cos(a)*r.d;SC.y=R0.oy+Math.sin(a)*r.d+R0.D}
if(SC.k<.05||SC.cx===0){SC.cx=SC.x;SC.cy=SC.y}else{const e=1-Math.exp(-13*dt);SC.cx+=(SC.x-SC.cx)*e;SC.cy+=(SC.y-SC.cy)*e}
// the camera
const k=SC.k*SC.k*(3-2*SC.k),S=SEC[curSec],tx=clamp(SC.cx-VWz/2,S.x0*T,S.x1*T-VWz),ty=clamp(SC.cy-VHz/2-SC.rk,-SKYUP,MH*T-VHz);camX=Math.round(camX+(tx-camX)*k);camY=Math.round(camY+(ty-camY)*k);
SC.hit={x:R0.ox+Math.cos(a)*r.d,y:R0.oy+Math.sin(a)*r.d+R0.D,k:r.k,d:r.d,o:r.o,blk:!!r.k&&r.d<dS-16,dS}}
//@ scName 1wj3t8x
const scName=h=>h.k==='game'?GMK[h.o.k].n:h.k==='who'?(h.o.hu?'HUNTER':h.o.civ?'CIVILIAN':h.o.cg?'CASTLE GUARD':'POLICE'):h.k==='car'?'CAR':h.k==='air'?'AIRCRAFT':'';
//@ scopeHud 1ngjays
function scopeHud(W,H){if(SC.k<=.02)return false;const k=SC.k,S=W/VW,cx=W/2,cy=H/2,a=W*.41,b=H*.455,q=26*S,h=SC.hit||{},tg=h.k==='game'||h.k==='who'||h.k==='car'||h.k==='air',col=h.blk?'#ffb040':tg?'#ff5040':'#8ff0ff',it=HB[sel],Wp=it&&WEAP[it.id],P8=[[cx-a+q,cy-b],[cx+a-q,cy-b],[cx+a,cy-b+q],[cx+a,cy+b-q],[cx+a-q,cy+b],[cx-a+q,cy+b],[cx-a,cy+b-q],[cx-a,cy-b+q]];
g.save();g.globalAlpha=k;g.fillStyle='#04050b';g.beginPath();g.rect(0,0,W,H);P8.forEach(([x,y],i)=>i?g.lineTo(x,y):g.moveTo(x,y));g.closePath();g.fill('evenodd');
// a soft dark rim inside the glass
const rg0=g.createRadialGradient(cx,cy,b*.75,cx,cy,a*1.12);rg0.addColorStop(0,'rgba(4,5,11,0)');rg0.addColorStop(1,'rgba(4,5,11,.62)');g.fillStyle=rg0;g.beginPath();P8.forEach(([x,y],i)=>i?g.lineTo(x,y):g.moveTo(x,y));g.closePath();g.fill();
for(const [w,c,o] of [[3,'#1c2030',0],[1,'#5a6a90',2]]){g.lineWidth=w*S/1.5;g.strokeStyle=c;g.beginPath();P8.forEach(([x,y],i)=>{const X=x+Math.sign(x-cx)*o,Y=y+Math.sign(y-cy)*o;i?g.lineTo(X,Y):g.moveTo(X,Y)});g.closePath();g.stroke()}
// crosshair on the look point, with marks every ten px
const X=Math.round((SC.x-camX)/zoom*S),Y=Math.round((SC.y-SC.rk*0-camY)/zoom*S),L=Math.round(46*S);R(g,X-L,Y,L-6,1,col);R(g,X+7,Y,L-6,1,col);R(g,X,Y-L,1,L-6,col);R(g,X,Y+7,1,L-6,col);for(let i=1;i<5;i++)for(const s of [-1,1]){R(g,X+s*Math.round(i*9*S),Y-1,1,3,col);R(g,X-1,Y+s*Math.round(i*9*S),3,1,col)}R(g,X,Y,1,1,'#ffffff');
// where the bullet really lands
if(h.k!==undefined){const hx=(h.x-camX)/zoom*S,hy=(h.y-camY)/zoom*S,ins=Math.abs(hx-cx)<a-12&&Math.abs(hy-cy)<b-12;if(h.k&&ins){const r=4+Math.round(Math.sin(t*8));for(const [i,j] of [[-1,-1],[1,-1],[-1,1],[1,1]]){R(g,Math.round(hx)+i*r,Math.round(hy)+j*r,2,1,'#ff3030');R(g,Math.round(hx)+i*r,Math.round(hy)+j*r,1,2,'#ff3030')}R(g,Math.round(hx)-1,Math.round(hy)-1,2,2,'#ff3030')}
else if(h.blk||tg){const s=Math.sign(h.x-SC.x),x=cx+s*(a-16);for(let i=0;i<6;i++)R(g,Math.round(x+s*(3-i)),Math.round(cy-i),1,i*2+1,col)}}
const tx=(s,x,y,c)=>{R(g,x-3,y-3,pfw(s)+6,11,'#04050b');ptxt(g,s,x,y,c)},yb=Math.round(cy+b-14),m=v=>Math.round(v/8)+' M';
{const s='X'+SCM[SC.mi]+'   '+(h.blk?'BLOCKED AT '+m(h.d):tg?scName(h)+'  '+m(h.d):m(h.dS||0)),w=pfw(s,2);R(g,Math.round(cx-w/2)-5,yb-9,w+10,17,'#04050b');ptxt(g,s,Math.round(cx-w/2),yb-5,col,2)}
{const s='WHEEL: ZOOM   C: IRON SIGHTS';tx(s,Math.round(cx-pfw(s)/2),yb-22,'#7a86b0')}
if(Wp&&Wp.mag){const n=magOf(it),N=magCap(it),w=N*7;R(g,Math.round(cx+a-q-w-6),Math.round(cy-b+7),w+4,11,'#04050b');for(let i=0;i<N;i++){const x=Math.round(cx+a-q-w-3+i*7);R(g,x,Math.round(cy-b+9),4,7,i<n?'#ffb040':'#2a2c3c');if(i<n)R(g,x+1,Math.round(cy-b+8),2,1,'#ffe0a0')}if(cd>0){const w2=60,f=1-cd/Wp.cd;R(g,Math.round(cx-w2/2),yb-14,w2,2,'#1c2030');R(g,Math.round(cx-w2/2),yb-14,Math.round(w2*f),2,'#ffb040')}}
g.restore();return true}
