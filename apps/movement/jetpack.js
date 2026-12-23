// The jetpack: sparks, flame, wings, direction. Keep the "//@" lines as they are.
//@ drawJetpack zwpht4
function drawJetpack(){const f=pl.face,on=(pl.fuel??FUEL)>0,x=Math.round(pl.x-camX),y=Math.round(pl.y-camY),sp=pl.jwing=(pl.jwing??0)+((on?.45:1)-(pl.jwing??0))*.12,fl=on?0:Math.sin(t*4)*1.5;
const tri=(ax,ay,bx,by,cx2,cy2,c1,c2)=>{const y0=Math.ceil(Math.min(ay,by,cy2)),y1=Math.floor(Math.max(ay,by,cy2));for(let yy=y0;yy<=y1;yy++){let lo=1e9,hi=-1e9;for(const [px,py,qx,qy] of [[ax,ay,bx,by],[bx,by,cx2,cy2],[cx2,cy2,ax,ay]]){if(py===qy||yy<Math.min(py,qy)||yy>Math.max(py,qy))continue;const xx=px+(qx-px)*(yy-py)/(qy-py);lo=Math.min(lo,xx);hi=Math.max(hi,xx)}if(hi<lo)continue;lo=Math.round(lo);hi=Math.round(hi);const X0=f>0?x+lo:x-hi;R(g,X0,y+yy,hi-lo+1,1,yy%4===0?c2:c1)}};
const tip=-10-24*sp,ty=-30-8*sp+fl;
for(const far of [1,0]){const ox=far?4:0,oy=far?-2:0;tri(-4+ox,-24+oy,tip+ox,ty+oy,-9+ox,-13+oy,far?'#141722':'#20242f',far?'#0e1018':'#161924');ln(x+f*(-4+ox),y-24+oy,x+f*(tip+ox),y+ty+oy,far?'#4a28a0':'#8045ff');ln(x+f*(tip+ox),y+ty+oy,x+f*(-9+ox),y-13+oy,'#0a0b12')}
const bx=f>0?x-11:x+4;R(g,bx,y-24,7,12,'#0c0d14');R(g,bx+1,y-23,5,10,'#3a3d48');R(g,bx+1,y-23,4,1,'#6c7080');R(g,bx+1,y-19,4,1,'#8045ff');R(g,bx+2,y-16,2,1,'#38e8ff');R(g,bx-1,y-13,3,3,'#1a1c26');R(g,bx+5,y-13,3,3,'#1a1c26')}
//@ drawJet 1p8uha6
function drawJet(x,y,a,L,w,pw){if(pw<=.02)return;const c=Math.cos(a),s=Math.sin(a),fk=.9+.1*Math.sin(t*61+x*.1)+Math.random()*.08;L*=fk*(.35+.65*pw);
glow(x+c*L*.35,y+s*L*.35,w*16,'#3a78ff',.2*pw*fk);glow(x+c*L*.7,y+s*L*.7,w*10,'#9a3cff',.18*pw);
for(let i=0;i<=11;i++){const k=i/11;glow(x+c*L*k,y+s*L*k,(w*(1.7-k*.9)+2)*1.25,k<.3?'#7ae0ff':k<.65?'#4a80ff':'#a040ff',(.17*(1-k)+.05)*pw)}
for(let d=0;d<L;d++){const k=d/L,hw=w*.5*Math.sqrt(1-k)*(1+.22*Math.sin(d*.8-t*80));g.globalAlpha=pw*(1-k*.75);const col=k<.22?'#ffffff':k<.48?'#b8f0ff':k<.74?'#58a8ff':'#a05cff';for(let q=-Math.round(hw);q<=Math.round(hw);q++)R(g,Math.round(x+c*d-s*q),Math.round(y+s*d+c*q),1,1,col)}g.globalAlpha=1;
for(let j=1;j<4;j++)glow(x+c*L*j*.19,y+s*L*j*.19,w*(1-j*.14),'#ffffff',.7*(1-j*.2)*pw);glow(x,y,w*1.3,'#ffffff',.6*pw)}
//@ jetGround jgy02u
function jetGround(wx,wy,pw,r=1){const D=wx>pl.x-30&&wx<pl.x+30&&!pl.plane?dzOf(pl):0,gy=gAt(wx)+D,h=gy-D-wy;if(h<0||h>150)return;const k=(1-h/150)*pw;glowE(wx-camX,gy-camY,70*r*(.5+k*.5),9,'#5a9cff',.65*k);glowE(wx-camX,gy-camY,30*r,5,'#c8b0ff',.55*k)}
//@ jetSparks l6242u
function jetSparks(x,y,a,vx,vy,n){for(let i=0;i<n;i++){const v=170+Math.random()*190,b=a+(Math.random()-.5)*.3;P.push({x,y,vx:Math.cos(b)*v+vx*.3,vy:Math.sin(b)*v+vy*.3,g:0,l:.06+Math.random()*.16,m:.22,s0:1,s1:1,c:['#ffffff','#9ae8ff','#7a8cff','#b06aff'][Math.random()*4|0],a:1,add:1})}if(Math.random()<.35)P.push({x:x+Math.cos(a)*22,y:y+Math.sin(a)*22,vx:Math.cos(a)*50+(Math.random()-.5)*20,vy:Math.sin(a)*50,g:-6,l:.7,m:.7,s0:2,s1:6,c:'#5a5a78',a:.22})}
//@ jetDir 1d8ae1b
function jetDir(ix,jy,dt){const a=Math.atan2(jy<0?-1:jy>0?-.35:-.7,ix*.9),o=pl.jd??-Math.PI/2;return pl.jd=o+(a-o)*Math.min(1,dt*12)}
