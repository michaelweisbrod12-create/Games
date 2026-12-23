// Gun jams. Keep the "//@" lines as they are.
//@ JKS 1jyfbax
const JKS=['KeyQ','KeyE','KeyR','KeyF'],JPD={KeyQ:[2,'X'],KeyE:[3,'Y'],KeyR:[1,'B'],KeyF:[0,'A']};
//@ jmP 17fmttb
let jmP={};
//@ jamOdds 1qfinmv
const jamOdds=W=>W.scope?(CIN.on?.16:.055):W.shell?.022:.012;
//@ jamSet 1nxwat0
function jamSet(it){it.jam=[0,1,2].map((_,i)=>JKS[hsh(t*1000|0,i,1041)%4]);for(let i=1;i<3;i++)if(it.jam[i]===it.jam[i-1])it.jam[i]=JKS[(JKS.indexOf(it.jam[i])+1+i)%4]}
//@ jamTick 1m4njwx
function jamTick(dt){const it=HB[sel],ok=it&&it.jam&&!paused&&!chestOpen&&!shopOpen&&!wsOpen&&!aptUI&&!pl.plane&&!pl.dr&&!(pl.dying>0)&&!(pl.ko>0)&&!LOAD&&!AT;if(!ok){JAM=null;return}
if(!JAM||JAM.it!==it)JAM={it,i:0,l:1.7,m:1.7,bad:0,t:0};const J=JAM;J.t+=dt;J.l-=dt;J.bad=Math.max(0,J.bad-dt);J.ok=Math.max(0,(J.ok||0)-dt);if(J.l<=0)jamMiss();
if(aimMode==='pad'){const gp=(navigator.getGamepads?[...navigator.getGamepads()]:[]).find(q=>q);if(gp)for(const k of JKS){const b=JPD[k][0],d=gp.buttons[b]&&gp.buttons[b].pressed;if(d&&!jmP[b])jamKey(k);jmP[b]=d}}}
//@ jamMiss 1i6fy4a
function jamMiss(){const J=JAM;J.bad=.35;J.l=J.m;SHK=Math.max(SHK,.06);J.it.jam[J.i]=JKS[(JKS.indexOf(J.it.jam[J.i])+1+(J.t*7|0)%3)%4]}
//@ jamKey 1f217hc
function jamKey(k){const J=JAM;if(!J)return;if(k!==J.it.jam[J.i]){jamMiss();return}J.i++;J.ok=.15;J.l=J.m;pl.kick=.5;for(let i=0;i<4;i++)P.push({x:pl.x+pl.face*10,y:pl.y-20,vx:-pl.face*Math.random()*60,vy:-40-Math.random()*50,g:300,l:.3,m:.3,s0:1,s1:1,c:i%2?'#ffe0a0':'#8a92b0',a:1,dz:pl.dz});
if(J.i>=J.it.jam.length){J.it.jam=null;JAM=null;cd=Math.min(cd,.15);SHL.push({x:pl.x+pl.face*8,y:pl.y-19,vx:-pl.face*50,vy:-130,r:0,vr:16,t:3,len:2,l:5,rest:0});TX.push({x:pl.x,y:pl.y+pl.dz-46,s:'CLEARED',l:.9,c:'#8fffc8'})}}
//@ jamKey+1 1gnij
addEventListener('keydown',e=>{if(!JAM||paused||!JKS.includes(e.code))return;e.stopImmediatePropagation();e.preventDefault();if(!e.repeat)jamKey(e.code)},true);
//@ jamHud 1b6wi8w
function jamHud(W,H){const J=JAM;if(!J)return;const n=J.it.jam.length,cx=Math.round(W/2),y=Math.round(H*.6),x0=cx-n*15+(J.bad>0?Math.round(Math.sin(J.t*70)*3):0),s='GUN JAMMED';R(g,cx-52,y-22,104,56,'#0a0a16');R(g,cx-52,y-22,104,1,J.bad>0?'#ff4040':'#ffb040');ptxt(g,s,cx-(pfw(s)>>1),y-16,J.bad>0?'#ff6050':'#ffd8a0');
for(let i=0;i<n;i++){const X=x0+i*30+3,c=i<J.i?'#2f8a5c':i===J.i?(J.bad>0?'#c03030':'#e89a30'):'#343a5c',l=J.it.jam[i]?(aimMode==='pad'?JPD[J.it.jam[i]][1]:J.it.jam[i][3]):'';R(g,X,y-4+(i===J.i?0:1),24,22,'#05050c');R(g,X+1,y-3+(i===J.i?0:1),22,19,c);R(g,X+1,y-3+(i===J.i?0:1),22,2,shade(c,40));ptxt(g,l,X+12-(pfw(l,2)>>1),y+2+(i===J.i?0:1),'#ffffff',2)}
R(g,cx-44,y+24,88,3,'#1c1e34');R(g,cx-44,y+24,Math.round(88*clamp(J.l/J.m,0,1)),3,J.l<.6?'#ff5040':'#ffb040')}
