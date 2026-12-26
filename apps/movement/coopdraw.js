// Two players on the screen: the picture as a whole or in two halves, both sets of bars and items. Below that, pieces of the demo that no other app holds and that had to know about two players. Not run in the mini game.
// coDraw draws the picture once or twice, then the bars of each player on his half, then menus over everything.
//@ coDraw 1bk9wk8
function coDraw(){const rest=CO.cur,HW=HUDC.width/2,HH=HUDC.height,trn=()=>{const d=coMate();if(!d.trn||pl.trn)return null;pl.trn=d.trn;return pl},
view=(i,x,w)=>{coBe(i);const p=trn();CO.x=x;CO.w=w;drawView(x,w);wq.save();wq.setTransform(1,0,0,1,0,0);wq.beginPath();wq.rect(Math.round(WFX.width*x/VW),0,Math.round(WFX.width*w/VW),WFX.height);wq.clip();drawWaterFX();wq.restore();CO.x=0;CO.w=VW;if(p)p.trn=null};
if(CO.half)for(const i of [0,1])view(i,(i?1-CO.sd0:CO.sd0)*VW/2,VW/2);else view(AT||LOAD?CO.lead:coDrives(CO.cur===1?pl:CO.S[1].a[0])?1:0,0,VW);
const G0=g;g=hudg;g.setTransform(1,0,0,1,0,0);g.imageSmoothingEnabled=false;g.clearRect(0,0,HUDC.width,HH);
for(const i of [0,1]){coBe(i);const s=coSd(),cx=camX,m=aimMode==='mouse'&&s?VW/2:0;mx-=m;CO.tx=i&&!CO.half;g.save();if(CO.half){g.translate(s*HW,0);g.beginPath();g.rect(0,0,HW,HH);g.clip()}drawHUD(HW,HH);
ptxt(g,'PLAYER '+(i+1),6,HH-45,COC[i]);camX=cx;if(CO.half){coTag(i);if(coWith())coAs(()=>coTag(1-i))}g.restore();if(!CO.half)coTag(i);mx+=m;if(FS&&FS.st==='fight'&&!coMenu()){g.save();g.scale(HUDC.width/VW,HUDC.width/VW);if(CO.half)g.translate(s*VW/2,0);drawFight();g.restore()}}
if(CO.half){g.globalAlpha=CO.k;R(g,HW-2,0,4,HH,'#07070f');R(g,HW-1,0,1,HH,'#38e8ff');R(g,HW,0,1,HH,'#ff3fb4');g.globalAlpha=1}
coBe(coMenu()?Math.max(0,CO.menu):0);const S=HUDC.width/VW,f=FS;FS=null;drawDev(HUDC.width,HH);g.save();g.scale(S,S);drawMenus();g.restore();FS=f;if(paused)drawPause(HUDC.width,HH);drawPointer(S);drawLoad(HUDC.width,HH);g=G0;coBe(rest)}
//@ COC 12uoz21
const COC=['#38e8ff','#ff6ac8'];
//@/
// P1 or P2 over the head
//@ coTag 1x6p6kh
function coTag(i){if(pl.car||pl.plane||pl.wk||pl.ej||pl.dying>0||pl.u>0||AT||SC.k>.3)return;const S=HUDC.width/VW,x=Math.round((pl.x-camX)/zoom*S),y=Math.round((pl.y+dzOf(pl)-46-camY)/zoom*S),s='P'+(i+1),w=pfw(s,2);R(g,x-(w>>1)-2,y-7,w+4,14,'#0a0a16');ptxt(g,s,x-(w>>1),y-5,COC[i],2)}
//@/
// the bars of the player on the right move over to his half while both share one picture. What hangs on people stays where it is
//@ coPanel 6wj3tn
function coPanel(){if(!CO.on||CO.half||!coSd())return;g.translate(HUDC.width/2,0);camX+=VW/2*zoom}
//@ coHalf e6o03z
const coHalf=s=>!CO.on||coSd()===s;
//@/
// who of the two is out on the road, for the drawing order among the cars
//@ coRoad 1u2zsl9
function coRoad(){const L=plRoad()?[pl]:[];if(CO.on&&!AT&&coWith())coAs(()=>{if(pl.wk||pl.ej||plRoad())L.push({x:pl.x,ly:dly(pl),fk:coBind(()=>pl.wk?drawWalker(pl):pl.ej?drawEj():drawPl())})});return L}
//@/
// a line of text too long for half the screen gets smaller, y = its middle
//@ coFit 12nwqqo
function coFit(w,W,y){if(!CO.on||w<=W-8)return false;const k=(W-8)/w;g.save();g.translate(W/2,y);g.scale(k,k);g.translate(-W/2,-y);return true}
//@/
// the look of whoever sits at the wheel, k = car or plane
//@ coHead 1k0qx6g
function coHead(k){if(pl[k]&&!pl.ride)return MYL;const d=coMate();return d&&d[k]&&!d.ride?CO.S[1-CO.cur].a[3]:null}
//@/
// x is in nobody's picture
//@ coFar 1a6wn9q
const coFar=(x,m)=>{if(!CO.on)return true;const a=CO.S[1-CO.cur].a;return x<a[11]-m||x>a[11]+a[14]+m};
//@ coVis 44ts9z
const coVis=(x,y,m)=>{if(!CO.half)return false;const a=CO.S[1-CO.cur].a;return x>a[11]-m&&x<a[11]+a[14]+m&&y>a[12]-m&&y<a[12]+a[15]+m};
//@ drawView 1lh7g1j
function drawView(x,w){const z1=Math.abs(zoom-1)<=.001,W=z1?w:VWz,H=z1?VH:VHz,G0=g,X=Math.round(cv.width*x/VW),D=Math.round(cv.width*(x+w)/VW)-X;WN=zoom>1.3?WQ:zoom<.8?Math.min(4,Math.floor(768/W)):1;WB=bufCv(WBB,W*WN,H*WN);wbx=WB.k;g=wbx;g.setTransform(WN,0,0,WN,0,0);g.globalAlpha=1;g.globalCompositeOperation='source-over';g.imageSmoothingEnabled=false;drawWorld(W,H);g.setTransform(1,0,0,1,0,0);g=G0;g.imageSmoothingEnabled=D/(W*WN)<1.7;g.drawImage(WB,0,0,W*WN,H*WN,X,0,D,cv.height);g.imageSmoothingEnabled=true;g.globalCompositeOperation='lighter';if(w<VW)g.drawImage(LIT,0,0,W*LTK,H*LTK,X,0,D,cv.height);else g.drawImage(LIT,0,0,cv.width,cv.height);g.globalCompositeOperation='source-over';g.imageSmoothingEnabled=false}
//@ draw ron3wn
function draw(){if(OSC.on){osDraw();return}if(CO.on){coDraw();return}drawView(0,VW);{const G0=g;g=hudg;g.setTransform(1,0,0,1,0,0);g.imageSmoothingEnabled=false;g.clearRect(0,0,HUDC.width,HUDC.height);drawHUD(HUDC.width,HUDC.height);drawLoad(HUDC.width,HUDC.height);g=G0}drawWaterFX()}
//@ drawStreet 1pc9lzj
function drawStreet(){if(inside){coBoth(drawPl);return}const L=[],onS=o=>o.dz!==undefined&&(curSec===0||curSec>2);
for(const v of CIV)if(!(v.dz>DZM+1)&&vis2(v.x,v.y,40)&&palVis(v))L.push([dzOf(v),()=>atDz(v,()=>drawCiv(v),onS(v))]);
for(const c of COPS)if(!c.wk&&!(c.dz>DZM+1&&!c.sn)&&vis2(c.x,c.y,40)&&palVis(c))L.push([dzOf(c),()=>atDz(c,()=>drawCop(c),onS(c)&&!c.sn&&!c.pg)]);
coBoth(()=>{if(!plFront()&&!plRoad())L.push([pl.u>0?-pl.u:boxUnder()&&pl.y<=GY*T-boxUnder().h+3?boxUnder().dz+.1:dzOf(pl)+.1,coBind(drawPl)])});
for(const o of OBS)if(o.x1>camX-60&&o.x0<camX+VWz+60)L.push([o.dz,()=>{const y=GY*T+o.dz-camY,x=Math.round(o.x0-camX),w=o.x1-o.x0;g.globalAlpha=.36;R(g,x-1,y-4,w+4,5,'#000');g.globalAlpha=1;drawObsD(o)}]);
if(curSec===0)for(const q of STAIRS)if(stSeen(q))L.push([STD-.5,()=>stRail(q,STD-1)]);wildFolk(L);L.sort((a,b)=>a[0]-b[0]);for(const q of L)q[1]()}
//@ cinHud xvqgxi
function cinHud(W,H){const h=Math.round(H*.105*ss3(CIN.k)),hu=ss3(WL.hush);if(hu>.02&&curSec===24&&!inside){const v=g.createRadialGradient(W/2,H/2,H*.32,W/2,H/2,W*.62);v.addColorStop(0,'rgba(4,8,10,0)');v.addColorStop(1,'rgba(4,8,10,'+(.62*hu).toFixed(2)+')');g.fillStyle=v;g.fillRect(0,0,W,H)}
if(h<=0||!CIN.a)return;const a=CIN.a,Q=GMK[a.k],S=HUDC.width/VW;R(g,0,0,W,h,'#000');R(g,0,H-h,W,h,'#000');if(CIN.on&&!a.dead){const p=headOf(a),x=Math.round((p.x-camX)/zoom*S),y=Math.round((p.y-camY)/zoom*S),r=Math.round(Q.hr/zoom*S+3+Math.sin(CIN.t*9)*2),c='#ffb040';for(const [i,j] of [[-1,-1],[1,-1],[-1,1],[1,1]]){R(g,x+i*r-(i>0?4:0),y+j*r,5,1,c);R(g,x+i*r,y+j*r-(j>0?4:0),1,5,c)}
ptxt(g,Q.n,W/2-(pfw(Q.n,2)>>1),Math.round(H-h/2-5),'#ffb040',2);const w=90,bx=Math.round(W/2-w/2);R(g,bx,Math.round(H-h/2+9),w,2,'#2a1a10');R(g,bx,Math.round(H-h/2+9),Math.round(w*clamp(a.hp/Q.hp,0,1)),2,'#ff5a30');const s='AIM FOR THE HEAD';ptxt(g,s,W/2-(pfw(s,2)>>1),Math.round(h/2-5),'#e8ddd0',2)}
else if(CIN.hit>0){const s='CLEAN SHOT';ptxt(g,s,W/2-(pfw(s,2)>>1),Math.round(H-h/2-5),'#ffe0a0',2)}}
//@ offView 12sfs42
const offView=(x,m=40)=>(x<camX-m||x>camX+VWz+m)&&coFar(x,m);
//@ saveLook 1ky6sti
function saveLook(){buildLook();try{localStorage.setItem(CO.cur?'geneva_look2_p2':'geneva_look2',JSON.stringify(LOOK))}catch(e){}}
//@ BUFS gtr95t
const BUFS=[448,640,900,1732],bufCv=(L,w,h)=>{w=Math.max(w,(h-4)/.5626);let i=0;while(i<3&&BUFS[i]<w)i++;let c=L[i];if(!c){c=L[i]=document.createElement('canvas');c.width=BUFS[i];c.height=Math.ceil(BUFS[i]*.5626)+4;c.k=c.getContext('2d')}return c};
