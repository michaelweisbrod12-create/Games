// The opening scene on the airship, up to the fall: who does what and when. Keep the "//@" lines as they are.
// Poses used only here. Same 11 numbers as POSE in poses.js.
//@ ACTP stkg7e
const ACTP={attention:[0,-.04,-.05,.02,.02,-.03,.02,.02,.04,.02,.04],listen:[0,.3,-.2,.42,.6,-.3,.35,1.5,1.9,.5,.9],creep:[0,.3,-.2,.6,.8,-.45,.6,.9,1,.7,1],
reach:[0,.32,-.2,.6,.6,-.6,.35,1.6,.2,1.5,.3],hold:[0,.1,-.05,.42,.5,-.42,.3,1.4,1.2,1.3,1.2],holdB:[0,.02,.02,.55,.6,-.5,.35,1.4,1.2,1.3,1.2],
yank:[1,-.3,-.2,.6,.5,-.1,.3,1.6,1.9,1.4,1.9],kickA:[2.5,-.34,-.2,1.25,.5,-.1,.5,1.6,1.9,1.4,1.9],kickB:[1.5,-.24,0,.1,.6,1.05,.7,1.6,1.9,1.4,1.9],
wind:[0,-.1,.1,.4,.4,-.42,.3,2.9,1.1,1.2,1],strike:[0,.34,.12,.6,.6,-.5,.3,1.5,.5,1,.8],jolt:[0,.35,.75,.3,.6,-.2,.5,.2,.2,-.2,.3],sag:[0,.3,.8,.65,1.8,.1,1.7,.1,.2,-.1,.2],
down:[0,1.5,-.05,-1.45,.35,-1.55,.4,.7,.2,-2.3,-.1],flat:[0,1.54,.02,-1.52,.06,-1.6,.3,.75,.1,-2.4,0],
slump:[1.6,.42,.75,.42,2.02,.2,1.95,-.5,.2,-.5,.2],wake:[1.6,.16,-.1,.42,2.02,.2,1.95,-.5,.2,-.5,.2],turn:[1.6,.05,-.35,.42,2.02,.2,1.95,-.5,.2,-.5,.2],
kneel:[0,.34,-.05,1.3,1.6,-.1,1.6,1,.8,.8,.9],rise:[0,.16,.1,.7,1,-.3,.8,.6,.8,.4,.8],
proud:[0,-.1,-.12,.1,.05,-.14,.05,-.55,.5,-.6,.5],point:[0,.1,-.08,.3,.15,-.25,.1,1.62,.02,-.55,.5],chamber:[1,-.12,.1,1.75,2.05,-.08,.15,-.4,1,.8,1],
boot:[.5,-.42,.35,1.62,.05,-.2,.12,-.9,.5,1.1,.7],bootEnd:[0,.12,0,.55,.5,-.35,.2,-.2,.6,.4,.6],bow:[0,.18,.3,.1,.1,-.06,.1,-.5,.2,-.5,.2],stiff:[0,-.02,-.2,.12,.1,-.08,.1,-.5,.2,-.5,.2],
fold:[1.5,.55,.45,.95,.25,.6,.4,-.5,.2,-.5,.2],over:[2,-.9,.1,1.5,.5,1.1,.7,-.5,.2,-.5,.2],tumble:[0,-.5,.2,1.4,1.2,.7,1,-.5,.2,-.5,.2]};
//@/
// A part of the scene: {len seconds, who: {name: track}}. A track is a row of [second, x, pose, extras]: x in pixels from the middle of the part, and the
// body moves smoothly from one row to the next. "walk" steps to the next row. Extras stay until changed: face, bound (hands tied behind the back),
// pack (0 to 1, folded glider), det (detonators on), hF and hB (what the near and the far hand hold), up (pixels off the ground), rot (turned, in radians).
// ev = moments the scene has to react to: [second, name]. "dark" = you black out.
//@ ACTS 19kvj5d
const ACTS={
grab:{len:5.4,ev:[[1.02,'grab'],[2.86,'hit'],[2.94,'dark'],[3.5,'thud']],who:{
you:[[0,0,'listen'],[.98,0,'listen'],[1.12,-5,'yank',{hF:'wrist',hB:'wrist'}],[1.4,-5,'kickA'],[1.68,-6,'kickB'],[1.95,-5,'kickA'],[2.2,-6,'kickB'],[2.45,-5,'yank'],[2.84,-5,'yank',{hF:0,hB:0}],[2.92,-3,'jolt'],[3.16,0,'sag'],[3.5,6,'down'],[3.68,7,'flat']],
guard:[[0,-46,'walk'],[.78,-17,'reach'],[1,-11,'reach',{hF:'mouth',hB:'chest'}],[1.12,-15,'hold'],[1.4,-15.5,'holdB'],[1.68,-16,'hold'],[1.95,-15.5,'holdB'],[2.2,-16,'hold'],[2.5,-15.5,'hold',{hF:0}],[2.74,-14,'wind'],[2.86,-11,'strike'],[3.05,-12,'strike',{hB:0}],[3.4,-14,'rise'],[3.9,-14,'attention']]}},
friend:{len:6.4,ev:[[1.9,'pack'],[3.1,'det'],[3.75,'det'],[4.9,'hit'],[4.96,'dark'],[5.45,'thud']],who:{
you:[[0,0,'slump',{bound:1,pack:0}],[.9,0,'slump'],[1.3,0,'wake'],[1.75,0,'turn',{pack:.01}],[1.95,0,'wake',{pack:1}],[2.3,0,'turn'],[3.1,0,'turn',{det:1}],[3.75,0,'wake',{det:2}],[4.88,0,'wake'],[4.96,1,'slump'],[5.2,3,'sag'],[5.45,7,'down'],[5.65,8,'flat']],
friend:[[0,-44,'walk'],[.95,-13,'rise'],[1.25,-13,'kneel',{hF:'pack',hB:'pack'}],[1.9,-12,'kneel'],[2.5,-13,'kneel',{hF:'bonds',hB:'bonds'}],[3.1,-12.5,'kneel'],[3.75,-13,'kneel',{hF:0,hB:0}],[4.3,-14,'rise'],[4.7,-14,'wind'],[4.88,-10,'strike'],[5.1,-11,'strike'],[5.6,-14,'rise',{face:-1}],[5.7,-14,'walk'],[6.4,-40,'rise']]}},
kick:{len:5.2,ev:[[.9,'speak'],[2.98,'hit'],[3.3,'edge']],who:{
you:[[0,16,'stiff',{face:-1,bound:1,pack:1,det:2}],[.9,16,'stiff'],[1.5,16,'bow'],[2.3,16,'bow'],[2.7,16,'stiff'],[2.97,16,'stiff'],[3.05,19,'fold',{up:2}],[3.3,34,'over',{up:6}],[3.7,50,'tumble',{up:-14,rot:-.7}],[4.2,64,'tumble',{up:-80,rot:-2.2}],[4.8,74,'tumble',{up:-190,rot:-4}]],
captain:[[0,-12,'proud'],[.7,-12,'proud'],[.95,-11,'point'],[2,-11,'point'],[2.35,-11,'proud'],[2.55,-10,'walk'],[2.7,-6,'rise'],[2.86,-5,'chamber'],[2.98,-3,'boot'],[3.14,-3,'boot'],[3.5,-3,'bootEnd'],[4,-4,'proud']],
guard1:[[0,-44,'attention']],guard2:[[0,-64,'attention']]}}};
//@/
// starts a part: bodies = {you: pl, guard: someone ...}, x = the middle of the part
//@ actGo 54avjc
function actGo(name,bodies,x){const A=ACTS[name],S={A,name,bodies,x,t:0,n:0};for(const k in A.who){const o=bodies[k];if(!o)continue;Object.assign(o,{act:{S,k,i:0},face:1,bound:0,pack:0,det:0,vx:0,rp:null,sf:null,rotA:0,hk:null});actBody(o)}return S}
//@ actEnd 1t2bya7
function actEnd(S){for(const k in S.bodies){const o=S.bodies[k];o.act=null;o.hk=null;o.rotA=0}}
//@/
// moves the part on; f(name) is called at each moment in "ev". Returns false when it is over
//@ actTick bub04m
function actTick(S,dt,f){S.t+=dt;for(const k in S.bodies)if(S.bodies[k].act)actBody(S.bodies[k],dt);const E=S.A.ev;while(S.n<E.length&&S.t>=E[S.n][0])f&&f(E[S.n++][1]);return S.t<S.A.len}
//@ actBody 1wwjhdh
function actBody(o,dt=0){const a=o.act,S=a.S,K=S.A.who[a.k],get=(i,q,d)=>{for(;i>=0;i--)if(K[i][3]&&K[i][3][q]!==undefined)return K[i][3][q];return d};
let i=0;while(i<K.length-1&&S.t>=K[i+1][0])i++;const n=Math.min(i+1,K.length-1),A=K[i],B=K[n],u=n>i?clamp((S.t-A[0])/(B[0]-A[0]),0,1):0,walk=A[2]==='walk',e=walk?u:u*u*(3-2*u),lp=(q,d)=>{const v=get(i,q,d),w=get(n,q,d);return v+(w-v)*e};
a.i=i;a.u=e;a.a=walk?null:A[2];a.b=B[2]==='walk'?A[2]:B[2];o.face=get(i,'face',1);o.x=S.x+A[1]+(B[1]-A[1])*e;o.bound=get(i,'bound',0);o.det=get(i,'det',0);o.pack=lp('pack',0);o.y=gAt(S.x)-lp('up',0);o.rotA=lp('rot',0);o.ground=lp('up',0)===0;
const v=walk?(B[1]-A[1])/(B[0]-A[0]):0;o.vx=v;if(walk)o.walk=(o.walk||0)+dt*clamp(Math.abs(v)*.17,5,21);
o.hk={};for(const q of ['F','B']){const w=get(i,'h'+q,0)||0,x=get(n,'h'+q,0)||0;if(w||x)o.hk[q]={at:w||x,k:w&&x?1:w?1-e:e}}}
//@ actPose 1kzkpky
function actPose(o){const a=o.act;if(!a.a){const s=Math.sin(o.walk),c=Math.cos(o.walk);return[[0,.22,-.2,s*.55,.3+Math.max(0,c)*.9,-s*.55,.3+Math.max(0,-c)*.9,.5-s*.3,1,.5+s*.3,1],30]}
const p=typeof a.a==='string'?ACTP[a.a]:a.a,q=typeof a.b==='string'?ACTP[a.b]:a.b;return[p.map((v,i)=>v+(q[i]-v)*a.u),40]}
//@/
// where a hand is held, or null when it moves with the pose: tied behind the back, or on the other one's mouth, chest, back ...
//@ handAt 4gpudy
function handAt(o,s,k,X,Y){if(o.bound){const q=s.sh(-6.5,k==='F'?-.6:-1.4);return[X+q[0],Y+q[1]]}const h=o.hk&&o.hk[k];if(!h||h.k<.02)return null;
const S=o.act.S,y=S.bodies.you,me=o===y,p=y.rp||POSE.stand,z=skel(p),la=p[1];let q;
if(h.at==='mouth'||h.at==='wrist')q=[z.nx+Math.sin(la+p[2])*3+4.2,z.ny-Math.cos(la+p[2])*3+.5+(h.at==='wrist'?k==='F'?3:1.5:0)];else if(h.at==='chest')q=z.sh(3.5,-5);else if(h.at==='pack')q=z.sh(-6,k==='F'?-4:-7.5);else q=z.sh(-7,k==='F'?-.4:-1.6);
const wx=y.x+y.face*q[0],wy=y.y+q[1]+z.hy,tx=me?X+q[0]:ROX+(wx-o.x)*o.face,ty=me?Y+q[1]:ROY+wy-o.y,b=k==='F'?s.sh(-.6,-7.5):s.sh(1,-7.5),fx=X+b[0]+4,fy=Y+b[1]+6;return[fx+(tx-fx)*h.k,fy+(ty-fy)*h.k]}
//@/
// the mini glider, folded flat on the back, and the bonds
//@ PACKG 1456y5v
const PACKG=['.KKK','KAAK','KBAK','KCAK','KBAK','KCAK','KBAK','KAAK','KCAK','.KKK'],PACKP=()=>({K:'#0c0d14',A:'#5a5e6c',B:'#8c92a4',C:'#b8a070'});
//@ drawPack nlas8o
function drawPack(c,s,X,Y,la,o){const k=clamp(o.pack,0,1);if(k<.02)return;const im=drawPack.c||(drawPack.c=pxPart(PACKG,PACKP())),q=s.sh(-7-3*(1-k),-5.5);blitRot(c,im,2,5,X+q[0],Y+q[1],la)}
//@/
// the bonds on the wrists: dark metal with the purple light of the empire; each detonator is a small box with an orange light
//@ drawBonds 1dky1gx
function drawBonds(c,h,o){const x=Math.round(h[0]),y=Math.round(h[1]);R(c,x-2,y-2,5,4,'#05050c');R(c,x-1,y-1,3,2,'#1a1626');R(c,x,y-1,1,2,'#a050ff');
for(let i=0;i<(o.det||0);i++){const dx=x-4+i*5,on=(t*3+i*.5)%1<.5;R(c,dx,y,3,3,'#05050c');R(c,dx+1,y+1,1,1,on?'#ff8a2a':'#6a3410')}}
