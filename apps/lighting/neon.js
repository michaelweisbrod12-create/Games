// Neon signs, holograms. Keep the "//@" lines as they are.
//@ neonL pp5udk
function neonL(x,y,rx,ry,c,a,fl,o){NL.push(Object.assign({x,y,rx,ry,c,a,fl},o))}
//@ drawHolos ebw8ca
function drawHolos(){for(const h of HOLO){if(!vis2(h.x,h.y,60))continue;const gr=HGR[h.k],w=gr[0].length,H=gr.length,S=2.4,sq=Math.cos(t*1.1+h.x),fk=Math.sin(t*31+h.x)>.93?.35:1,x=h.x-camX,y=h.y-camY+Math.sin(t*1.6+h.x)*2;
for(let i=0;i<H;i++)for(let k=0;k<w;k++){if(gr[i][k]!=='#')continue;const px=(k-w/2+.5)*S*sq,py=(i-H/2)*S;g.globalAlpha=fk*(.62+.2*Math.sin(t*6-i));R(g,Math.round(x+px-1),Math.round(y+py),Math.max(1,Math.round(S*Math.abs(sq))),2,h.c)}
g.globalAlpha=1;glow(x,y,34,h.c,.42*fk);for(let i=0;i<9;i++){g.globalAlpha=.16*(1-i/9)*fk;const hw=2+i*1.3;R(g,Math.round(x-hw),Math.round(y+H*S/2+13-i*1.4),Math.round(hw*2),1,h.c)}g.globalAlpha=1}}
//@ neonLights 10pdnok
function neonLights(){const nk=.62+.38*(1-DAYK),F=[],ry=GY*T+11-camY;for(let i=0;i<NL.length;i++){const n=NL[i];if(n.x+n.rx<camX||n.x-n.rx>camX+VWz||n.y+n.ry<camY-20||n.y-n.ry>camY+VHz+20||(n.pal&&inPal)||(n.ug&&covA>.5))continue;let a=n.a*nk*(.93+.07*Math.sin(t*7+i*1.7));if(n.fl&&Math.sin(t*23+n.x)>.6&&Math.sin(t*3.1+n.x*.7)>0)a*=.15;if(LX.on)lxAdd(n.x,n.y,6,36+Math.min(130,n.rx*1.2+n.ry),n.c,a*.5*nk,{w:n.rx*.65,fog:.45});glowE(n.x-camX,n.y-camY,n.rx,n.ry,n.c,LX.on?a*.45:a);
if(n.rf&&covA>.5&&(curSec===0&&n.x<300*T||curSec>2))F.push([n,a])}
if(F.length)onFloor(VWz/2,ry+1,VWz/2,14,()=>{for(const [n,a] of F){glowE(n.x-camX,ry,Math.min(26,n.rx),9,n.c,a*.8);glowE(n.x-camX,ry+2,5,12,n.c,a*.9)}});
g.imageSmoothingEnabled=false;for(const q of SGN){if(q.x+q.w<camX||q.x>camX+VWz||q.y<camY-12||q.y>camY+VHz)continue;if(q.fl&&Math.sin(t*23+q.sx+4)>.6&&Math.sin(t*3.1+(q.sx+4)*.7)>0)continue;g.globalAlpha=.85;ptxt(g,q.s,q.x-camX,q.y-camY,q.c,q.sc);g.globalAlpha=1}g.imageSmoothingEnabled=true;
for(const q of BLK)if(vis2(q.x,q.y,20)&&((t*.9+q.x*.013)%1)<.5){R(g,Math.round(q.x-camX),Math.round(q.y-camY),1,1,'#ff5060');glow(q.x-camX,q.y-camY,9,'#ff3050',.9)}
if(!inside)for(const o of OBS){const L=OBL[o.k];if(!L||o.x1<camX-20||o.x0>camX+VWz+20)continue;glow(o.x0+L[0]-camX,GY*T+(o.dz||0)+L[1]-camY,L[2],L[3],.5*nk)}}
