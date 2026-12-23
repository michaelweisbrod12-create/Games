// The gun you fight with on the airship: a twin gun that turns on a foot. Also the stray shot of the opening. New, not in the demo yet. Keep the "//@" lines as they are.
// The gun is an object from dgMake(x, y): x, y = where its foot stands. Each step: dgStep(gun, dt, fire, tx, ty), tx, ty = the point aimed at. Draw: dgDraw(gun, drawTheGunner).
//@ DGS 1g7rqfh
const DGS={up:25,cd:.09,dmg:14,speed:900,life:.8,turn:5,dip:.2,spread:.012,heat:.034,cool:.42,back:.35};
//@ DGP ni179k
const DGP={k:'#0c0c14',a:'#171724',b:'#262737',c:'#343549',d:'#535472',e:'#757698',p:'#9a62ff',q:'#d9c4ff'};
//@ DGA 4xauti
const DGA={
// the housing, points right; the pivot is at 15,7
body:["..........kkkkkkkkkkk...............",".........kdeeeeeeeeedkk.............","....kkkkkdccccccccccccdkkkkkkkk.....","...kdddddcbbbbbbbbbbbbcddddddddkk...","kkkkcccccbbppppppppbbbbccccccccccdk.","kbbkcbbbbbbqqqqqqqqbbbbbbkkkkkkkbbck","kaakcbkkkkbbbbbbbbbbbbbbbbbbbbbbbbak","kbbkcbkaakbbbbbbbkkkbbbbbkkkkkkkbbak","kkkkcbkkkkbbbbbbkaaakbbbbbbbbbbbbak.","...kabbbbbbbbbbbbkkkbbbbbaaaaaaakk..","....kkkkkaaaaaaaaaaaaaaakkkkkkkk....",".........kkaaaaaaaaaakk.............","...........kkkkkkkkkk..............."],
// one barrel with its muzzle brake
barrel:["kkkkkkkkkkkkkkkkkkkkkkkkkkk","keeededededeeeeeeeeeekpkpkk","kbbbabababbbbbbbbbbbbkkkkkk","kkkkkkkkkkkkkkkkkkkkkkkkkkk"],
// the foot, 26 wide
foot:["..........kkkkkk..........",".........kdeeeedk.........",".........kcbbbbak.........",".........kcbppbak.........",".........kcbqqbak.........",".........kcbppbak.........",".........kcbbbbak.........","........kdcbbbbaak........",".......kdccbbbbaaak.......","......kdccbbkkbbaaak......",".....kdccbbk..kbbaaak.....","....kdccbbk....kbbaaak....","...kddcbbkkkkkkkkbbaaak...","..kdddddddddddddddddddak..",".kdccccccccccccccccccccak.","kbbppbbbbbbbbbbbbbbbbppbak","kkkkkkkkkkkkkkkkkkkkkkkkkk"],
// the armor plate beside the gun
plate:["....kkkkkkk....","..kkdeeeeedkk..",".kdcccccccccdk.","kdcbbbbbbbbbcdk","kcbbbpppppbbbck","kcbbpqqqqqpbbck","kcbbbpppppbbbck","kcbbbbbbbbbbbak",".kcbbbbbbbbbak.",".kcbkbbbbbkbak.","..kcbbbbbbbak..","...kkaaaaakk...",".....kkkkk....."]};
//@ DGC 5p594u
const DGC={},dgPic=k=>DGC[k]||=pxPart(DGA[k],DGP);
//@ dgMake j0rtf0
function dgMake(x,y){return{x,y,a:-.35,f:1,cd:0,heat:0,hot:0,n:0,kick:[0,0],quiet:9,shots:0}}
//@ dgPivot hnph0e
const dgPivot=q=>({x:q.x,y:q.y-DGS.up});
//@ dgStep 103tfyj
function dgStep(q,dt,fire,tx,ty){const p=dgPivot(q),lim=DGS.dip;let w=Math.atan2(ty-p.y,tx-p.x);
// it cannot point into the deck
if(w>lim&&w<=Math.PI/2)w=lim;else if(w>Math.PI/2&&w<Math.PI-lim)w=Math.PI-lim;
// angles counted from straight up, so it always turns over the top and never through the deck
const top=v=>Math.atan2(Math.sin(v+Math.PI/2),Math.cos(v+Math.PI/2)),u=top(q.a),d=top(w)-u;q.a=u+clamp(d*Math.min(1,dt*18),-DGS.turn*dt,DGS.turn*dt)-Math.PI/2;
const c=Math.cos(q.a);if(c>.12)q.f=1;else if(c<-.12)q.f=-1;
q.cd-=dt;q.quiet+=dt;for(let i=0;i<2;i++)q.kick[i]=Math.max(0,q.kick[i]-dt*9);if(q.quiet>.2||q.hot)q.heat=Math.max(0,q.heat-DGS.cool*dt);if(q.hot&&q.heat<=DGS.back)q.hot=0;
if(q.hot&&Math.random()<dt*34){const m=dgMuzzle(q,Math.random()<.5?0:1,14+Math.random()*18);P.push({x:m.x,y:m.y,vx:(Math.random()-.5)*14,vy:-26-Math.random()*24,g:-10,l:.7+Math.random()*.5,m:1.2,s0:1,s1:6,c:'#b8b4c8',a:.5})}
if(!fire||q.hot||q.cd>0)return;q.cd=DGS.cd;q.quiet=0;q.shots++;q.n=1-q.n;q.kick[q.n]=1;q.heat+=DGS.heat;if(q.heat>=1){q.heat=1;q.hot=1}
const m=dgMuzzle(q,q.n,43),a=q.a+(Math.random()+Math.random()-1)*(DGS.spread+q.heat*.03);BUL.push({x:m.x,y:m.y,vx:Math.cos(a)*DGS.speed,vy:Math.sin(a)*DGS.speed,l:DGS.life,dmg:DGS.dmg,c:DGP.p,trc:EMPT,big:1});
FL.push({x:m.x,y:m.y,a,as:[a],sp:DGS.speed,pw:1.5,l:.07,trc:EMPT});LGT.push({x:m.x,y:m.y,r:46,c:DGP.p,l:.06,m:.06});
const e=dgMuzzle(q,q.n,2);SHL.push({x:e.x,y:e.y,vx:-q.f*(40+Math.random()*50),vy:-(70+Math.random()*60),r:Math.random()*6,vr:(Math.random()<.5?-1:1)*(14+Math.random()*10),t:3,l:4,rest:0});if(SHL.length>60)SHL.shift()}
//@ dgMuzzle 1p32gkq
function dgMuzzle(q,i,d){const p=dgPivot(q),c=Math.cos(q.a),s=Math.sin(q.a),o=(i?2:-2)*q.f;return{x:p.x+c*d-s*o,y:p.y+s*d+c*o}}
//@ dgGrip 1gfws8z
function dgGrip(q){return{x:q.x-Math.cos(q.a)*16,y:q.y-DGS.up-Math.sin(q.a)*16}}
//@ DGB t233md
const DGB=document.createElement('canvas');
//@ dgDraw a79tjl
function dgDraw(q,man){const x=Math.round(q.x-camX),y=Math.round(q.y-camY),c=DGB.getContext('2d'),a=q.f>0?q.a:Math.PI-q.a;g.drawImage(dgPic('foot'),x-13,y-17);
c.clearRect(0,0,128,128);const ca=Math.cos(a),sa=Math.sin(a);for(const i of[0,1]){const o=i?2:-2,d=15-q.kick[i]*4;blitRot(c,dgPic('barrel'),0,2,64+ca*d-sa*o,64+sa*d+ca*o,a)}
blitRot(c,dgPic('body'),15,7,64,64,a);
// the barrels glow when they get hot
if(q.heat>.45){c.globalCompositeOperation='source-atop';c.globalAlpha=(q.heat-.45)*1.1;for(const i of[0,1]){const o=i?2:-2;for(let d=20;d<42;d++)R(c,Math.round(64+ca*d-sa*o)-1,Math.round(64+sa*d+ca*o)-1,2,2,d%3?'#b98cff':'#f0e6ff')}c.globalAlpha=1;c.globalCompositeOperation='source-over'}
g.save();g.translate(x,y-DGS.up);g.scale(q.f,1);g.drawImage(DGB,-64,-64);g.restore();if(man)man(dgGrip(q));
g.drawImage(dgPic('plate'),x-7+q.f*3,y-DGS.up-5);glow(x+q.f*3,y-DGS.up,9,DGP.p,.35);if(q.hot)glow(x+q.f*Math.cos(a)*30,y-DGS.up+sa*30,16,DGP.p,.5)}
//@ dgMan 1yv1r1x
function dgMan(q,o,L){const h=dgGrip(q);o.face=q.f;o.x=h.x-q.f*6;o.y=q.y;o.vx=0;const sx=o.x+q.f*2,sy=o.y-20;const a=o.ang;o.ang=Math.atan2(h.y-sy,h.x-sx);drawRig(o,L,{gun:DGN0});o.ang=a}
//@ DGN0 1hpt8wm
const DGN0={c:document.createElement('canvas'),gx:0,gy:0,mx:0,my:0};
//@ dgHud 1fis0wx
function dgHud(q,x,y){const w=96;R(g,x-1,y-1,w+2,7,'#05050c');R(g,x,y,w,5,'#1c1e34');R(g,x,y,Math.round(w*q.heat),5,q.hot?(t*8|0)%2?'#ff5040':'#7a2030':q.heat>.7?'#ffb040':'#9a62ff');ptxt(g,q.hot?'TOO HOT':'HEAT',x,y-8,q.hot?'#ff8070':'#d9c4ff')}
//@ STRAY 4fktoe
const STRAY={on:0,hit:0,x:0,y:0,a:0,d:0,sp:0,l:0};
//@ strayShot i3u7jf
function strayShot(x,y,a=.32,from=460,sec=.5){Object.assign(STRAY,{on:1,hit:0,x,y,a,d:from,sp:from/sec,l:0})}
//@ strayStep 1eggy6q
function strayStep(dt){const q=STRAY;q.l+=dt;if(!q.on)return false;q.d-=q.sp*dt;if(q.d>0)return false;q.on=0;q.hit=1;q.l=0;const c=Math.cos(q.a),s=Math.sin(q.a);
FL.push({x:q.x,y:q.y,a:0,l:.05,hit:1});LGT.push({x:q.x,y:q.y,r:70,c:'#ff8a30',l:.18,m:.18});for(let i=0;i<16;i++){const v=80+Math.random()*320,b=q.a+(Math.random()+Math.random()-1)*.7;spark(q.x,q.y,Math.cos(b)*v,Math.sin(b)*v,.12+Math.random()*.4)}
for(let i=0;i<26;i++){const v=20+Math.random()*150,b=q.a+(Math.random()-.5)*2.2;P.push({x:q.x+(Math.random()-.5)*8,y:q.y+(Math.random()-.5)*6,vx:Math.cos(b)*v,vy:Math.sin(b)*v-30,g:46,l:1.4+Math.random()*1.4,m:2.4,s0:i%3?2:1,s1:1,c:['#e8dcc8','#b89a78','#7a5a40','#4a362a'][i%4],a:1})}
SHK=Math.max(SHK,.28);return true}
//@ strayDraw 1v01xcg
function strayDraw(){const q=STRAY;if(q.on)drawTracer({x:q.x-Math.cos(q.a)*q.d,y:q.y-Math.sin(q.a)*q.d,vx:Math.cos(q.a)*2600,vy:Math.sin(q.a)*2600,big:1})}
