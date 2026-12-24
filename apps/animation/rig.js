// Drawing the body from its parts. Keep the "//@" lines as they are.
//@ RW 1rtx8zh
const RW=128,RH2=96,ROX=64,ROY=74,RB=document.createElement('canvas');
//@ RW+1 17egzwe
RB.width=RW;
//@ RW+2 7kou8a
RB.height=RH2;
//@ rg 19ap777
const rg=RB.getContext('2d');
//@ rg+1 1siondx
rg.imageSmoothingEnabled=false;
//@ pxPart 1tnqu9s
const pxPart=(rows,pal)=>{const c=document.createElement('canvas');c.width=Math.max(...rows.map(r=>r.length));c.height=rows.length;const x=c.getContext('2d');rows.forEach((r,y)=>[...r].forEach((ch,i)=>{if(ch!=='.'&&pal[ch])R(x,i,y,1,1,pal[ch])}));return c};
//@ rotPart 1k8t9ta
function rotPart(src,px,py,a){const st=Math.round(a/(Math.PI/40)),key=st;let m=RCACHE.get(src);if(!m){m=new Map();RCACHE.set(src,m)}let q=m.get(key);if(q)return q;
if(st===0){q={c:src,x:px,y:py};m.set(key,q);return q}const an=st*Math.PI/40,ca=Math.cos(an),sa=Math.sin(an),rad=Math.ceil(Math.hypot(Math.max(px,src.width-px),Math.max(py,src.height-py)))+1,D=rad*2+1,c=document.createElement('canvas');c.width=c.height=D;
const sd=src.getContext('2d').getImageData(0,0,src.width,src.height).data,x=c.getContext('2d'),id=x.createImageData(D,D);for(let dy=-rad;dy<=rad;dy++)for(let dx=-rad;dx<=rad;dx++){const sx=Math.round(dx*ca+dy*sa+px),sy=Math.round(-dx*sa+dy*ca+py);if(sx<0||sy<0||sx>=src.width||sy>=src.height)continue;const i=(sy*src.width+sx)*4,j=((dy+rad)*D+dx+rad)*4;if(!sd[i+3])continue;id.data[j]=sd[i];id.data[j+1]=sd[i+1];id.data[j+2]=sd[i+2];id.data[j+3]=sd[i+3]}
x.putImageData(id,0,0);q={c,x:rad,y:rad};m.set(key,q);return q}
//@ blitRot 19fo9po
const blitRot=(c,src,px,py,x,y,a)=>{const q=rotPart(src,px,py,a);c.drawImage(q.c,Math.round(x)-q.x,Math.round(y)-q.y)};
//@ seg k7aahp
function seg(c,x0,y0,x1,y1,w,col){c.fillStyle=col;const dx=x1-x0,dy=y1-y0;if(Math.abs(dy)>=Math.abs(dx)){const a=dy<0?-1:1,n=Math.max(1,Math.round(Math.abs(dy)));for(let i=0;i<=n;i++)c.fillRect(Math.round(x0+dx*i/n-w/2),Math.round(y0)+a*i,w,1)}
else{const a=dx<0?-1:1,n=Math.max(1,Math.round(Math.abs(dx)));for(let i=0;i<=n;i++)c.fillRect(Math.round(x0)+a*i,Math.round(y0+dy*i/n-w/2),1,w)}}
//@ drawRig uupd9e
function drawRig(o,L,opt={}){const f=o.face;let p=easePose(o);if(o.atk&&!o.dead&&!(o.ko>0))p=atkPose(o,p);const s=skel(p),c=rg,X=ROX,Y=ROY+s.hy;c.clearRect(0,0,RW,RH2);
const A=L.arm,la=p[1],S=SKINC[L.sk],chT=A.chest&&A.chest!=='wraith'?TIER[A.chest]:null;
const sleeve=L.bare&&!A.chest?S[1]:A.chest==='wraith'?'#232323':chT&&A.chest!=='bronze'&&A.chest!=='steel'?chT.C:L.tc,fore=chT?(A.chest==='bronze'||A.chest==='steel'?L.tc:chT.A):A.chest==='wraith'?'#141414':sleeve;
const swd=clamp((o.vx||0)*f*.05,-3,5);
const lying=Math.abs(la)>.8;
// coat tails / the dark cape
if((A.legs==='wraith'||A.chest==='wraith'||L.coat)&&!lying){const w=A.legs==='wraith'||A.chest==='wraith',n=Math.round(Math.min(12,-s.hy-2)),cc=w?'#141414':shade(L.tc,-18);for(let i=0;i<n;i++){const k=i/12,x=Math.round(X-5-k*(w?3.2:1)-swd*k-Math.sin(t*3+i*.4)*k),wd=Math.round((w?5:7)+k*2);R(c,x,Math.round(Y)+i,wd,1,'#000000');R(c,x+1,Math.round(Y)+i,wd-2,1,i%4===3&&w?'#232323':cc)}}
// arms: angle measured from straight down, forwards positive
const g0=!o.rest&&!opt.noArm&&!o.noArm&&opt.gun,aimA=(f>0?o.ang||0:Math.PI-(o.ang||0));let aim=Math.atan2(Math.sin(aimA),Math.cos(aimA));if(o.reloading>0)aim=.75+Math.sin(t*14)*.08;if(o.cover)aim=-1.25;
const lh=!lying&&!o.atk&&o.lh>.02?o.lh:0,
cw=o.ej&&o.ej.ph==='crawl'&&!(o.dying>0)?o.ej.cy:null,cs=cw===null?0:Math.sin(cw),cc2=cw===null?0:Math.cos(cw),kick=o.kick||0,shF=s.sh(cw===null?-3.5:-.6,-7.5),shB=s.sh(cw===null?2.6:1,-7.5),hnd=(sh,k,d)=>[X+sh[0]+1.2-3.4*k,ROY-1.2-1.9*Math.max(0,d)];
const arm=(sh,a1,a2,back,tgt)=>{let x0=X+sh[0],y0=Y+sh[1],ex,ey,hx,hy;if(tgt){let dx=tgt[0]-x0,dy=tgt[1]-y0,d=Math.hypot(dx,dy)||1;const z=o.hk?clamp(d/(UAR+FAR-.2),1,1.3):1,U=UAR*z,W=FAR*z,m=U+W-.2;if(d>m){dx*=m/d;dy*=m/d;d=m}const q=Math.acos(clamp((U*U+d*d-W*W)/(2*U*d),-1,1)),b=Math.atan2(dy,dx)+q;ex=x0+Math.cos(b)*U;ey=y0+Math.sin(b)*U;hx=x0+dx;hy=y0+dy}
else{const a=a1+la*.6;ex=x0+Math.sin(a)*UAR;ey=y0+Math.cos(a)*UAR;const b=a+a2;hx=ex+Math.sin(b)*FAR;hy=ey+Math.cos(b)*FAR}
if(o.dead||o.dying>0||o.act&&o.fly&&o.ground){ey=Math.min(ey,ROY-2);hy=Math.min(hy,ROY-2)}
const ol=A.chest==='wraith'?'#000000':shade(L.tc,-44),dk=back?-16:0,c1=dk?shade(sleeve,dk):sleeve,c2=dk?shade(fore,dk):fore;
seg(c,x0,y0,ex,ey,4,ol);seg(c,ex,ey,hx,hy,4,ol);R(c,Math.round(hx)-2,Math.round(hy)-1,4,4,L.glove?shade(L.glove,-26):S[4]);seg(c,x0,y0,ex,ey,2,c1);seg(c,ex,ey,hx,hy,2,c2);
R(c,Math.round(hx)-1,Math.round(hy),2,2,L.glove||(back?S[0]:S[1]));if(chT&&!back&&A.chest!=='steel'&&A.chest!=='bronze')R(c,Math.round((ex+hx)/2)-1,Math.round((ey+hy)/2),2,1,chT.N);
if(chT){R(c,Math.round(x0)-2,Math.round(y0)-1,4,3,chT.j);R(c,Math.round(x0)-1,Math.round(y0)-1,1,1,chT.l)}return[hx,hy]};
let gunT=null;if(g0){const G=opt.gun,lng=G.fx!==undefined,rd=lng?5:8.6,sx=X+shF[0]+2.5,sy=Y+shF[1]+.5-4*(o.ads||0),back=kick*2.2,ca=Math.cos(aim-kick*.2),sa=Math.sin(aim-kick*.2);const hx=sx+ca*(rd-back),hy=sy+sa*(rd-back);gunT={G,x:hx,y:hy,a:aim-kick*.2,hand:[hx,hy],fore:lng?[hx+ca*(G.fx-G.gx)-sa*(G.fy-G.gy),hy+sa*(G.fx-G.gx)+ca*(G.fy-G.gy)]:null}}
const guard=!g0&&!o.atk&&!lying&&!o.dead&&!(o.ko>0)&&!o.climb&&!opt.knife&&(o===pl?o.guardT>0&&!pl.detained:(o.fgt>0||o.brw>t)&&pl.detained!==o&&Math.abs(o.x-pl.x)<60);
// limping: the free hand holds the hurt leg above the knee. With a gun or a knife in the near hand it is the far one
const hT=k=>handAt(o,s,k,X,Y),nearFree=!gunT&&!opt.knife&&!guard,limpArm=(sh,a1,a2,back)=>{const a=a1+la*.6,x=X+sh[0]+Math.sin(a)*UAR+Math.sin(a+a2)*FAR,y=Y+sh[1]+Math.cos(a)*UAR+Math.cos(a+a2)*FAR,hx=X+1.8+(s.F.kx-1)*.72,hy=Y+s.F.ky*.62;return arm(sh,0,0,back,[x+(hx-x)*lh,y+(hy-y)*lh])};
if(hT('B'))arm(shB,0,0,1,hT('B'));else if(lh&&!nearFree&&cw===null);else if(gunT)arm(shB,0,0,1,gunT.fore||(lying?null:[gunT.hand[0]-1,gunT.hand[1]+1]));else if(cw!==null)arm(shB,0,0,1,hnd(shB,-cs,cc2));else if(guard)arm(shB,1.3,1.4,1);else arm(shB,p[9],p[10],1);
// legs
const wl=A.legs==='wraith',lt=!wl&&A.legs?TIER[A.legs]:null,bt=A.boots==='wraith'?{A:'#2b2b2b',B:'#3a3a3a',C:'#111111',K:'#000000',V:'#4b4a4b'}:A.boots?TIER[A.boots]:null,trF=wl?'#2b2b2b':L.tr,ol=wl?'#000000':L.ol;
const leg=(l,hx,back)=>{const x0=X+hx,y0=Y,kx=X+l.kx,ky=Y+l.ky,ax=X+l.ax,ay=Y+l.ay,b=l.b,col=back?shade(trF,-8):trF;
const flat=Math.abs(b)<.55||Math.abs(ay+2.6-ROY)<1.2&&b>-1&&b<1,sb=bt?bt.A:L.shoe,sh2=bt?bt.B:shade(L.shoe,26),shd=bt?bt.C:shade(L.shoe,-34),oc=bt?bt.K:ol;
seg(c,x0,y0,kx,ky,5,ol);seg(c,kx,ky,ax,ay,5,ol);
const fx=Math.round(ax),fy=Math.round(ay);if(flat){R(c,fx-3,fy-(bt?2:0),bt?7:7,bt?5:3,oc)}else{const u=Math.cos(b),v=-Math.sin(b);seg(c,ax-u,ay-v,ax+u*3.4,ay+v*3.4,4,oc)}
seg(c,x0,y0,kx,ky,3,col);seg(c,kx,ky,ax,ay,3,col);
if(wl){seg(c,x0+.6,y0+2,kx+.6,ky-1,1,'#656565');seg(c,kx+.6,ky+2,ax+.6,ay-1,1,'#656565')}
if(lt){seg(c,(x0+kx)/2,(y0+ky)/2-1,kx,ky-1,3,lt.A);seg(c,kx+(ax-kx)*.25,ky+(ay-ky)*.25,ax,ay-1,3,lt.A);seg(c,kx+(ax-kx)*.3+1,ky+(ay-ky)*.3,ax+1,ay-1,1,lt.B);R(c,Math.round(kx)-1,Math.round(ky)-1,3,2,lt.C);R(c,Math.round(kx),Math.round(ky)-1,2,1,lt.V)}
if(flat){if(bt){R(c,fx-2,fy-1,3,2,sb);R(c,fx,fy-1,1,1,bt.V)}R(c,fx-2,fy+(bt?1:0),bt?5:5,1,sb);R(c,fx,fy+(bt?1:0),2,1,sh2);R(c,fx-2,fy+(bt?1:1),5,bt?1:1,back?shd:sb);R(c,fx+1,fy+1,1,1,sh2)}else{const u=Math.cos(b),v=-Math.sin(b);seg(c,ax,ay,ax+u*3,ay+v*3,2,back?shd:sb)}};
leg(s.B,-1.5,1);leg(s.F,1,0);if(lh&&!nearFree&&cw===null)limpArm(shB,p[9],p[10],1);
// torso
const tp=torsoPart(L);if(Math.abs(la)<.34){const x0=Math.round(X)-10,y0=Math.round(Y)-12;for(let r=0;r<14;r++){const off=Math.round(Math.sin(la)*(12-r));c.drawImage(tp,0,r,20,1,x0+off,y0+r+Math.round((1-Math.cos(la))*4),20,1)}}
else{blitRot(c,tp,10,12,X,Y,la)}
if(o.pack)drawPack(c,s,X,Y,la,o);
// head
{const hp=headPart(L),ha=la*.55+p[2],hx=X+s.nx,hy=Y+s.ny;blitRot(c,hp,10,13,hx,hy,Math.abs(la)>.5||Math.abs(ha)>.42?la+p[2]:0)}
if(hT('F')){const h=arm(shF,0,0,0,hT('F'));if(o.bound)drawBonds(c,h,o)}else if(gunT){const G=gunT.G;blitRot(c,G.c,G.gx,G.gy,gunT.x,gunT.y,gunT.a);arm(shF,0,0,0,gunT.hand)}
else if(cw!==null)arm(shF,0,0,0,hnd(shF,cs,-cc2));else if(guard)arm(shF,0,0,0,[X+shF[0]+5,Y+shF[1]-1+Math.sin(t*7+(o.ox||0))*.7]);else if(lh&&nearFree)limpArm(shF,p[7],p[8],0);else{const h=arm(shF,p[7],p[8],0);if(opt.knife&&!lying){const K2=opt.knife;blitRot(c,K2.c,K2.gx,K2.gy,h[0],h[1]+1,bladeA(o));R(c,Math.round(h[0])-1,Math.round(h[1]),2,2,S[1])}}
// only the near arm: for a hand that lies on somebody who stands in front
if(opt.armOnly){c.clearRect(0,0,RW,RH2);if(hT('F')){const h=arm(shF,0,0,0,hT('F'));if(o.hk.F.at==='mouth'&&o.hk.F.k>.6){const G=L.glove||S[1];R(c,Math.round(h[0])-2,Math.round(h[1])-2,6,4,shade(G,-26));R(c,Math.round(h[0])-1,Math.round(h[1])-1,5,2,G)}}}
const sx=Math.round(o.x+(o.dead||o.dying>0?shotX(o):0)-camX),sy=Math.round(o.y-camY)-(opt.lift||0);
if(!opt.noShadow&&(o.ground||lying)&&!o.climb){g.globalAlpha=(opt.a??1)*.3;R(g,sx-(lying?15:7),sy-1,lying?30:14,2,'#000');}
g.globalAlpha=opt.a??1;g.save();g.translate(sx,sy);if(f<0)g.scale(-1,1);if(opt.rot){g.translate(0,-14);g.rotate(opt.rot);g.translate(0,14)}g.drawImage(RB,-ROX,-ROY);g.restore();g.globalAlpha=1;
if(gunT&&!opt.rot){const mz=[gunT.G.mx-gunT.G.gx,gunT.G.my-gunT.G.gy],lz=gunT.G.lx!==undefined?[gunT.G.lx-gunT.G.gx,gunT.G.ly-gunT.G.gy]:null,ca=Math.cos(gunT.a),sa=Math.sin(gunT.a),W=q=>({x:o.x+f*(gunT.x-ROX+q[0]*ca-q[1]*sa),y:o.y-(opt.lift||0)+gunT.y-ROY+q[0]*sa+q[1]*ca});o.mzp=W(mz);o.lzp=lz?W(lz):null}else{o.mzp=null;o.lzp=null}}
//@ drawPlayer 1mi5n41
function drawPlayer(){if(pl.plane||pl.car||(pl.wk||pl.ej)&&!DRW)return;const dying=pl.dying>0,ko=pl.ko>0;
if(dying){const tt=2.2-pl.dying;bloodPool(pl,tt,1);drawRig(pl,MYL,{noArm:1});thudCheck(pl,tt,.4);return}
if(pl.hurt>0&&(t*20|0)%2){easePose(pl);return}
if(pl.swim&&!ko){drawSwimmer();return}if(pl.glide&&!ko)drawJetpack();
{const kn=holdsKnife(),no=pl.wk||pl.ej||pl.detained;drawRig(pl,MYL,{gun:no||kn?null:heldGun(pl,pl.grid),knife:kn&&!no?gunSpec(pl.grid):null})};if(ko){thudCheck(pl,2-pl.ko,.3);stars(pl)}}
