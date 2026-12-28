// Street lamps, fire barrels, club lights, bulbs and beams, the flat, muzzle flashes. Keep the "//@" lines as they are.
//@ districtLights 1f1f9s5
function districtLights(){if(curSec<3)return;for(const q of BULB){if(!vis2(q.x,q.y,8))continue;const on=((t*6+q.p)|0)%3!==0;g.globalAlpha=on?.95:.25;R(g,Math.round(q.x-camX),Math.round(q.y-camY),2,2,q.c);g.globalAlpha=1;if(on)glow(q.x-camX+1,q.y-camY+1,q.g,'#ffb040',.5)}
const nk=1-DAYK*.8;for(const q of BEAM)if(vis2(q.x,q.y,260)){const a=-Math.PI/2+Math.sin(t*.5+q.p)*.55,c=Math.cos(a),s=Math.sin(a);for(let i=0;i<16;i++)glow(q.x-camX+c*i*15,q.y-camY+s*i*15,6+i*2.1,'#ffe6b0',.13*nk*(1-i/17))}
}
//@ fireLights 1y2lbvb
function fireLights(){if(curSec<3)return;for(const q of FIREB)if(vis2(q.x,q.y,80)){const f=.62+.12*Math.sin(t*11+q.x);rayGlow(q.x,q.y-6,52,'#ff7a28',f);onFloor(q.x-camX,RY(q.x)-DZM+5-camY,58,24,()=>gPool(q.x,-DZM+5,56,'#ff7a28',f));glow(q.x-camX,q.y-camY-4,10,'#ffe0a0',.8)}}
//@ partyLights uv3y73
function partyLights(b){const y0=(b.top+b.sr[1]+1)*T-camY,y1=(b.top+b.sr[0])*T-camY,X=b.x*T-camX,W=b.w*T;for(let i=0;i<6;i++){const x0=X+W*(i+.5)/6,a=Math.sin(t*1.3+i*1.9)*.7,c=PAQC[(i+(t*1.5|0))%6];for(let k=0;k<9;k++){const y=y0+6+(y1-y0-6)*k/8;glow(x0+Math.tan(a)*(y-y0),y,5+k*1.6,c,.2)}glowE(x0+Math.tan(a)*(y1-y0),y1-2,20,5,c,.55)}if(((t*8)|0)%16===0)glow(X+W/2,y0+40,W*.7,'#ffffff',.22)}
//@ LSP 10ducx2
const LSP=new Map(),LSS=3;
//@ lspN 1pw01pf
let lspN=-1;
//@ LAR 1xwpcht
const LAR=50,LGRR=52;
//@ lampParts ivruml
function lampParts(l,c,f=1,fl=0){if(!fl){rayGlow(l.x,l.y,l.u?30:LAR,c,.62*f);return}const st=!l.u&&l.fy===undefined&&(curSec===0||curSec>2)&&l.y>GY*T-110&&l.y<GY*T;if(st)gPool(l.x,-DZM+4,LGRR,c,.62*f);else if(!l.u)glowE(l.x-camX,(l.fy||GY*T)-camY,36,7,c,.5*f)}
//@ lampSprite jv51hd
function lampSprite(l,i,c,fl=0){if(lspN!==OBS.length){LSP.clear();lspN=OBS.length}const id=fl?-1-i:i;let q=LSP.get(id);if(q){LSP.delete(id);LSP.set(id,q);return q}const x0=Math.floor(l.x)-56,y0=Math.floor(fl?lampFloor(l)-24:l.y-52),w=112,h=fl?48:104,cv=mkCv(w*LSS,h*LSS),k=cv.getContext('2d'),G=g,cx=camX,cy=camY,P0=PPL.splice(0),G0=GRC.splice(0);for(const o of G0)if(o.obs)GRC.push(o);
k.setTransform(LSS,0,0,LSS,0,0);k.globalCompositeOperation='lighter';g=k;camX=x0;camY=y0;try{lampParts(l,c,1,fl)}finally{g=G;camX=cx;camY=cy;PPL.push(...P0);GRC.length=0;GRC.push(...G0)}q={cv,x0,y0,w,h};LSP.set(id,q);if(LSP.size>64)LSP.delete(LSP.keys().next().value);return q}
//@ lampFloor 1a235bq
const lampFloor=l=>l.fy||(l.y>GY*T-110&&l.y<GY*T&&(curSec===0||curSec>2)?RY(l.x)-DZM+4:GY*T);
//@ lampLights 1itt3sr
function lampLights(){const F=new Map();for(let i=0;i<LAMPS.length;i++){const l=LAMPS[i];if(!vis2(l.x,l.y,60)||(l.u&&covA>.5)||(l.pal&&!inPal))continue;const f=(.93+.07*Math.sin(t*11+i*3.1))*(l.u?1:LF),c=l.c||(l.u===2?'#2affc0':l.u?'#ff5ac0':'#a07aff');if(LX.on){lxAdd(l.x,l.y+3,l.u?5:8,l.u?90:l.fy===-999?60:190,c,f*(l.u?.8:1.2));glow(l.x-camX,l.y-camY,16,c,.5*f);glow(l.x-camX,l.y-camY,l.c?5:7,'#f4f6ff',l.c?.7:.8);continue}
const near=PPL.some(q=>Math.abs(q.x-l.x)<56&&q.y1>l.y-50&&q.y0<l.y+80);const part=fl=>{if(near)lampParts(l,c,f,fl);else{const q=lampSprite(l,i,c,fl);g.globalAlpha=Math.min(1,f);g.drawImage(q.cv,q.x0-camX,q.y0-camY,q.w,q.h);g.globalAlpha=1}};part(0);if(!l.u){const y=lampFloor(l),q=F.get(y);if(q){q.a=Math.min(q.a,l.x);q.b=Math.max(q.b,l.x);q.L.push(part)}else F.set(y,{a:l.x,b:l.x,L:[part]})}g.globalAlpha=1;glow(l.x-camX,l.y-camY,l.c?5:7,'#f4f6ff',l.c?.7:.8)}
// pools at the same height go down together
for(const [y,q] of F)onFloor((q.a+q.b)/2-camX,y-camY,(q.b-q.a)/2+56,24,()=>{for(const f of q.L)f(1)})}
//@ flashLights 1n1hrrk
function flashLights(){let n=0;for(const L of LGT){const k=L.l/L.m,y=L.y+(L.dz||0),R=L.r*(1.2-k*.2);if(R>=24&&n<4){n++;rayGlow(L.x,y,Math.min(R,170),L.c,.7*k)}else glow(L.x-camX,y-camY,R,L.c,.7*k);glow(L.x-camX,y-camY,L.w||24,L.w?'#ffd8b0':'#ffffff',k)};lxRun()}
//@ aptLights 129a7wm
function aptLights(){glow(CHX-camX,CHY-14-camY,26,'#68e4f7',chestOpen?.6:.2);glow(AX*0+APX*T+28-camX,APTOP*T+20-camY,40,'#c8d8ff',.18*DAYK+.05)}
