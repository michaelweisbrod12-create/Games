// Copies of code that other apps own. Do not read or edit: `node apps/sync.mjs pull` renews them.
//@ mkR 1c7pvgo
const mkR=s=>()=>{s=(Math.imul(s,1664525)+1013904223)>>>0;return s/4294967296};
//@ shade 1f5hpn7
function shade(hex,a){const n=parseInt(hex.slice(1),16),cl=v=>Math.max(0,Math.min(255,v));return '#'+((1<<24)|(cl((n>>16)+a)<<16)|(cl(((n>>8)&255)+a)<<8)|cl((n&255)+a)).toString(16).slice(1)}
//@ disc aurls9
function disc(c,cx,cy,r,col){c.fillStyle=col;cx|=0;cy|=0;for(let dy=-r;dy<=r;dy++){const hw=Math.floor(Math.sqrt(r*r-dy*dy)+.5);c.fillRect(cx-hw,cy+dy,hw*2+1,1)}}
//@ TKM gnxcrk
const TKM=[1,1.5,2.1,3],carUse=c=>CARM[c.id].use*Math.pow((carKg(c)+cargoKg(c))/CARM[c.id].kg,.8),cargoKg=c=>c.guns||c.box?(c.guns||[]).filter(q=>q).length*4+(c.box||[]).filter(q=>q).length*3:0;
//@ tankL 4mm4ir
function tankL(c){return Math.round(CARM[c.id].tank*TKM[c.up.f||0])}
//@ carKg 1thvowq
function carKg(c){const M=CARM[c.id];let w=M.kg+(tankL(c)-M.tank)*2;for(const k of UPK)w+=(UPG[k].kg||[0,0,0,0])[c.up[k]||0];return w}
//@ PIX 1ppigf0
const PIX=(w,h,a,b)=>{const c=document.createElement('canvas');c.width=w;c.height=h;const x=c.getContext('2d');R(x,0,0,w,h,a);R(x,0,0,w,1,b);return c};
//@ splash ywc35v
function splash(x,y,s){for(let i=0;i<Math.round(10*s+4);i++){const a=-Math.PI/2+(Math.random()-.5)*1.6,v=(60+Math.random()*120)*s;P.push({x:x+(Math.random()-.5)*8,y:y-1,vx:Math.cos(a)*v,vy:Math.sin(a)*v,g:520,l:.5+Math.random()*.4,m:.9,s0:1,s1:1,c:Math.random()<.5?'#e8f8ff':'#9ad8f0',a:1})}RIP.push({x,y,l:1.2,m:1.2,s:s});for(let i=0;i<6*s;i++)BUBS.push({x:x+(Math.random()-.5)*10,y:y+6+Math.random()*12,r:.8+Math.random()*1.8,vy:-20-Math.random()*20,ph:Math.random()*6,l:3})}
//@ angD m72niu
const angD=(a,b)=>((a-b)%(Math.PI*2)+Math.PI*3)%(Math.PI*2)-Math.PI;
//@ boom 1cweu0
function boom(x,y,s=1){for(let i=0;i<60*s;i++){const a=Math.random()*6.283,v=40+Math.random()*200*s;P.push({x,y,vx:Math.cos(a)*v,vy:Math.sin(a)*v-40,g:160,l:.4+Math.random()*.8,m:1.2,s0:1,s1:1,c:['#ffd070','#ff8a30','#ff5020','#ffffff'][i%4],a:1,add:1,gr:i%6===0?3:0})}
for(let i=0;i<20*s;i++){const a=Math.random()*6.283,v=30+Math.random()*120*s;P.push({x,y,vx:Math.cos(a)*v,vy:Math.sin(a)*v,g:300,l:.8+Math.random()*.8,m:1.6,s0:1,s1:1,c:['#ffd070','#ff8a30','#fff0c0'][i%3],a:1,add:1,gr:5})}
puff(x,y,14*s,'#5a5048',90*s);puff(x,y,8*s,'#2a2420',60*s);LGT.push({x,y,r:140*s,c:'#ff9040',l:.6,m:.6});FL.push({x,y,a:0,l:.05,hit:1})}
//@ waterAtX k6t52j
function waterAtX(x){for(const w of WATERS)if(!w.canal&&x>=w.x0&&x<w.x1&&tAt(x,w.y0+3)===3)return w;return null}
//@ CLW 1ox3sjr
const CLW=430,CLH=250,CLB=[[470,.0],[700,.16],[1060,0],[1750,.5],[2400,.2],[3300,.42],[4700,.14],[7000,.3],[1e9,0]],clD=a=>{for(const b of CLB)if(a<b[0])return b[1];return 0};
//@ CSP2 oswvzm
const CSP2=[];
//@ cloudShape 1744n3i
function cloudShape(i){const r=mkR(9100+i*77),ci=i>7,fl=i>4,w=ci?250+r()*110:fl?210+r()*90:130+r()*150,h=ci?22:fl?38+r()*16:60+r()*36,D=[];const n=ci?26:fl?13:15;for(let k=0;k<n;k++){const u=(k+.5)/n,e=Math.sin(Math.PI*u)**.6,rr=ci?3+r()*5:(fl?9+r()*9:11+r()*17)*(.5+.6*e);D.push([w*u,h-rr*(ci?1:.72)-r()*(h-rr*1.5)*e*(ci?.9:.75),rr])}return{w:Math.ceil(w)+16,h:Math.ceil(h)+16,D,b:h,ci}}
//@ inPuff gymf3g
const inPuff=(S,x,y)=>y<=S.b+8&&S.D.some(d=>(x-8-d[0])**2/(S.ci?9:1)+(y-8-d[1])**2<d[2]*d[2]);
//@ cloudCol 1lghwe6
function cloudCol(){const n=1-DAYK,d=DUSK*.8,f=(day,ngt,dsk)=>lerpC(lerpC(lerpC(day,ngt,n),dsk,d),'#6a7086',STM.k*.7);return[f('#ffffff','#a8acdc','#ffe2c8'),f('#eef1ff','#8088c0','#ffc0a8'),f('#cdd6f6','#5f669e','#e89ab0'),f('#a6b2e0','#474c82','#b078b0'),f('#8a96cc','#363a6a','#8a62a4')]}
//@ cloudImg y1x8jr
function cloudImg(i){const key=Math.round(TOD*5)+'|'+Math.round(STM.k*6);let q=CSP2[i]=CSP2[i]||{S:cloudShape(i)};if(q.key===key)return q;if(q.key&&CSP2.bu===t)return q;CSP2.bu=t;q.key=key;const S=q.S,c=q.c||document.createElement('canvas');if(!q.c){c.width=S.w;c.height=S.h;q.c=c;const N=q.N=new Int8Array(S.w*S.h).fill(-1);
for(let y=0;y<S.h;y++)for(let x=0;x<S.w;x++){let best=-1,z=-1;for(const d of S.D){const dx=(x-8-d[0])/(S.ci?3:1),dy=y-8-d[1],rr=d[2]*d[2]-dx*dx-dy*dy;if(rr>0&&y<=S.b+8){const zz=Math.sqrt(rr);if(zz>z){z=zz;best=.5+dy/d[2]*.42-dx/d[2]*.12}}}if(z<0)continue;const v=best*2.7+(y-8)/S.b*2.1-.35+((x+y)&1?.2:-.2);N[y*S.w+x]=clamp(Math.floor(v),0,4)}}
const k=c.getContext('2d'),im=k.createImageData(S.w,S.h),C=cloudCol().map(h=>{const n=parseInt(h.slice(1),16);return[n>>16,n>>8&255,n&255]});for(let j=0;j<q.N.length;j++){const v=q.N[j];if(v<0)continue;const p=C[v];im.data[j*4]=p[0];im.data[j*4+1]=p[1];im.data[j*4+2]=p[2];im.data[j*4+3]=S.ci?150:255}k.putImageData(im,0,0);return q}
//@ skyHigh 1l8qu6j
const skyHigh=()=>!inside&&(curSec<3||curSec===13||curSec===22);
//@ eachCloud 1v7drgl
function eachCloud(x0,y0,x1,y1,f){const dr=t*5;for(let cy=Math.floor((GY*T-y1)/CLH)-1;cy<=Math.floor((GY*T-y0)/CLH)+1;cy++){if(cy<2)continue;const a=cy*CLH,p=clD(a);if(!p)continue;for(let cx=Math.floor((x0-dr-380)/CLW);cx<=Math.floor((x1-dr)/CLW);cx++){const h=hsh(cx,cy,401);if(h%1000>=p*1000)continue;const v=h>>>10,i=a>4700?8+v%3:a>2350?5+v%3:v%5,x=cx*CLW+dr+(v>>4)%150,y=GY*T-a-(v>>9)%130;f(i,x,y,(v>>3)%4!==0)}}}
//@ skyClouds 5laxyj
function skyClouds(front,VW,VH){if(!skyHigh()||camY>GY*T-560)return;eachCloud(camX,camY,camX+VW,camY+VH,(i,x,y,thru)=>{if(front&&!thru)return;const q=cloudImg(i),X=Math.round(x-camX),Y=Math.round(y-camY);if(X>VW||X+q.S.w<0||Y>VH||Y+q.S.h<0)return;g.globalAlpha=front?.5:q.S.ci?.75:.93;g.drawImage(q.c,X,Y)});g.globalAlpha=1}
//@ DKB 55v6n7
const DKB=800,DKT=930,SEA=[];
//@ DKB+1 17gyyvc
{let s=.004;while(s<1.001){SEA.push({s,k:0});s*=s<.05?1.16:1.1}const f=1/SEA[SEA.length-1].s;SEA.forEach((q,i)=>{q.s*=f;q.i=i})}
//@ inDeck 146cpu9
const inDeck=H=>H>DKB+8&&H<DKT-8;
//@ pdAt 18gi7ny
function pdAt(W,VH){const p=plane,S=pLive(),hv=S.opt.hov,v=Math.hypot(p.vx,p.vy),mx=Math.ceil(S.max*1.25/100)*100,cx=W-35,cy=VH-35,A0=Math.PI*.78,A1=Math.PI*2.22,an=u=>A0+(A1-A0)*clamp(u,0,1);
dial(cx,cy,29,v/mx,{n:mx/50,m:2,c:p.stall?'#ff5030':'#38e8ff'});
// the red part is too slow to fly: it grows as the air gets thinner
if(!hv){const va=(p.ground?S.vs*TKO:p.vsA||S.vs)/mx;g.lineWidth=2.5;g.strokeStyle='#ff3040';g.beginPath();g.arc(cx,cy,26,A0,an(va));g.stroke();g.lineWidth=1;const a=an(v/mx);g.strokeStyle='#ffffff';g.beginPath();g.moveTo(cx+Math.cos(a)*23,cy+Math.sin(a)*23);g.lineTo(cx+Math.cos(a)*29,cy+Math.sin(a)*29);g.stroke()}
const step=mx>500?200:100;for(let k=0;k<=mx;k+=step){const a=an(k/mx),s=''+k;ptxt(g,s,cx+Math.cos(a)*16-pfw(s)/2,cy+Math.sin(a)*16-2.5,'#8f96c8')}
txt(''+Math.round(v),cx,cy+11,'#ffffff','center');ptxt(g,'KM/H',cx-pfw('KM/H')/2,cy+21,'#8f96c8');
// altitude: a scrolling scale with the number in a window
const h=Math.max(0,(hv?hovSurf(p.x)-PW-p.y:altOf(p.y)))*PMET,X=W-116,Y=VH-70,w=38,HH=66,cy2=Y+HH/2,un=hv?1:16;R(g,X-1,Y-1,w+2,HH+2,'#8045ff');R(g,X,Y,w,HH,'#0f1024');g.save();g.beginPath();g.rect(X,Y,w,HH);g.clip();
for(let k=Math.floor((h-un*34)/100)*100;k<=h+un*34;k+=100){if(k<0)continue;const y=cy2+(h-k)/un,big=k%500===0;R(g,X+w-(big?8:5),y-.5,big?8:5,1,big?'#aab4e8':'#5a6090');if(big){const s=k>=1000?(k/1000).toFixed(1)+'K':''+k;ptxt(g,s,X+w-10-pfw(s),y-2.5,'#8f96c8')}}{const y=cy2+h/un;if(y<Y+HH)R(g,X,y,w,HH,'#2c4a3c')}g.restore();
R(g,X-3,cy2-6,w+4,12,'#07070f');R(g,X-3,cy2-6,w+4,1,'#38e8ff');R(g,X-3,cy2+5,w+4,1,'#38e8ff');const s=''+(h<1000?Math.round(h/10)*10:Math.round(h/20)*20);ptxt(g,s,X+w-3-pfw(s),cy2-2.5,'#ffffff');ptxt(g,'ALTITUDE M',X+w/2-pfw('ALTITUDE M')/2,Y-8,'#8f96c8');
// climbing or sinking
const vs=clamp(-p.vy/6,-HH/2+2,HH/2-2);R(g,X+w+4,Y,4,HH,'#0f1024');R(g,X+w+4,cy2,4,1,'#aab4e8');if(Math.abs(vs)>1)R(g,X+w+4,vs>0?cy2-vs:cy2,4,Math.abs(vs),vs>0?'#2affc0':'#ff9a5a');
const cap=planeTank(PTYPE);fuelDial(W-142,VH-24,18,SET.dev?1:PFU[PTYPE]/cap,PFU[PTYPE],p.use||0);
if(!hv){const r=p.rho||1,pw=planeDry()?0:Math.min(1,r/S.sc)**.9;[['AIR',r,'#8ac0ff'],['ENGINE',pw,'#ffb03a']].forEach(([n,u,c],i)=>{const y=VH-80+i*8;ptxt(g,n,W-168,y,'#8f96c8');R(g,W-143,y,20,5,'#1c1d38');R(g,W-143,y,Math.round(20*u),5,c)})}}
//@ lerpC 1ck9omj
const lerpC=(a,b,k)=>{k=clamp(k,0,1);const A=parseInt(a.slice(1),16),B=parseInt(b.slice(1),16),f=s=>Math.round(((A>>s)&255)+((((B>>s)&255)-((A>>s)&255))*k));return '#'+((1<<24)|(f(16)<<16)|(f(8)<<8)|f(0)).toString(16).slice(1)};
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
//@ DIK 112rct5
const DIK=1.35;
//@ dialBox 16k2h5c
function dialBox(W,H,f){g.save();g.translate(W*(1-DIK),H*(1-DIK));g.scale(DIK,DIK);f(W,H);g.restore()}
//@ F_ALT 1piu0i4
const F_ALT=v=>num(Math.round(v/50)*50)+' M';
//@ F_ALT+1 2skio5
F_ALT.d=v=>num(Math.round(v/50)*50);
//@ drawJet 1p8uha6
function drawJet(x,y,a,L,w,pw){if(pw<=.02)return;const c=Math.cos(a),s=Math.sin(a),fk=.9+.1*Math.sin(t*61+x*.1)+Math.random()*.08;L*=fk*(.35+.65*pw);
glow(x+c*L*.35,y+s*L*.35,w*16,'#3a78ff',.2*pw*fk);glow(x+c*L*.7,y+s*L*.7,w*10,'#9a3cff',.18*pw);
for(let i=0;i<=11;i++){const k=i/11;glow(x+c*L*k,y+s*L*k,(w*(1.7-k*.9)+2)*1.25,k<.3?'#7ae0ff':k<.65?'#4a80ff':'#a040ff',(.17*(1-k)+.05)*pw)}
for(let d=0;d<L;d++){const k=d/L,hw=w*.5*Math.sqrt(1-k)*(1+.22*Math.sin(d*.8-t*80));g.globalAlpha=pw*(1-k*.75);const col=k<.22?'#ffffff':k<.48?'#b8f0ff':k<.74?'#58a8ff':'#a05cff';for(let q=-Math.round(hw);q<=Math.round(hw);q++)R(g,Math.round(x+c*d-s*q),Math.round(y+s*d+c*q),1,1,col)}g.globalAlpha=1;
for(let j=1;j<4;j++)glow(x+c*L*j*.19,y+s*L*j*.19,w*(1-j*.14),'#ffffff',.7*(1-j*.2)*pw);glow(x,y,w*1.3,'#ffffff',.6*pw)}
//@ jetSparks l6242u
function jetSparks(x,y,a,vx,vy,n){for(let i=0;i<n;i++){const v=170+Math.random()*190,b=a+(Math.random()-.5)*.3;P.push({x,y,vx:Math.cos(b)*v+vx*.3,vy:Math.sin(b)*v+vy*.3,g:0,l:.06+Math.random()*.16,m:.22,s0:1,s1:1,c:['#ffffff','#9ae8ff','#7a8cff','#b06aff'][Math.random()*4|0],a:1,add:1})}if(Math.random()<.35)P.push({x:x+Math.cos(a)*22,y:y+Math.sin(a)*22,vx:Math.cos(a)*50+(Math.random()-.5)*20,vy:Math.sin(a)*50,g:-6,l:.7,m:.7,s0:2,s1:6,c:'#5a5a78',a:.22})}
