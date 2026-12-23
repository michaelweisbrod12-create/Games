// Screens of the opening scene: the GENEVA title with the flight through the N, and the cuts to black. Keep the "//@" lines as they are.
// Times and lengths are in seconds. How a scene uses this is in GUIDE.md under "Opening scene".
//@ TIT 1j6jdhv
const TIT={sweep:1.4,swept:3.1,push:5.4,through:8.1,end:8.6,far:1.3,thick:.07,ship:.35,wide:522,slot:[215,10],
face:['#fbf8ff','#e6dcff','#cdbcff','#b19aff','#9478ee','#7a5cd8'],wall:['#2b1d5c','#8045ff','#120c2a']};
//@ TITL fhwrbx
const TITL=(()=>{const G=[[16,0,72,0,72,20,28,20,20,30,20,70,28,80,52,80,52,62,38,62,38,44,72,44,72,100,16,100,0,82,0,18]],E=[[0,0,64,0,56,20,20,20,20,40,52,40,45,58,20,58,20,80,64,80,64,100,0,100]],
N=[[0,0,20,0,66,60,66,0,84,0,84,100,66,100,18,38,18,100,0,100]],V=[[0,0,21,0,42,66,63,0,84,0,54,100,30,100]],A=[[30,0,54,0,84,100,63,100,57,82,27,82,21,100,0,100],[33,64,51,64,42,34]];
let x=0;return[[G,72],[E,64],[N,84],[E,64],[V,84],[A,84]].map(([ps,w])=>{const o=ps.map(p=>{const q=[];for(let i=0;i<p.length;i+=2)q.push([p[i]+x,p[i+1]]);return q});x+=w+14;return o})})();
//@/
// Where the camera is: d = distance to the letters (1 = resting, below 0 = through), x and y = the point on the screen it flies to, z = size of the ship behind
//@ titleCam l5d7dw
function titleCam(q,W,H){const p=clamp((q-TIT.push)/(TIT.through-TIT.push),0,1),c=clamp(q/TIT.push,0,1),d=TIT.far+(1-TIT.far)*c-(1+TIT.thick+.01)*Math.pow(p,1.9),m=p*p*(3-2*p),k=Math.min(W*.8,H*1.45)/TIT.wide;
return{d,k,x:W/2+(TIT.slot[0]-TIT.wide/2)*k*(1-m),y:H/2+(TIT.slot[1]-50)*k*(1-m),z:(1+TIT.ship)/(d+TIT.ship)}}
//@ CINB 1klndgj
let CINB=null;
//@/
// An empty sheet of W by H whole pixels. Drawn there first, then laid over the screen in one piece, so no seams show
//@ cinBuf 10c3ynd
function cinBuf(W,H){if(!CINB)CINB=document.createElement('canvas');if(CINB.width!==W||CINB.height!==H){CINB.width=W;CINB.height=H}const c=CINB.getContext('2d');c.globalAlpha=1;c.clearRect(0,0,W,H);return c}
//@ cinPut rxzn7v
function cinPut(W,H){g.save();g.imageSmoothingEnabled=false;g.drawImage(CINB,0,0,W,H);g.restore()}
//@/
// Fills corners with whole pixels, so slanted edges stay stepped at every size. col is a color or a function of the row; lim(y) = where the light has got to
//@ fillPoly nsr5v7
function fillPoly(b2,ps,W,H,col,lim){let a=1e9,b=-1e9;for(const p of ps)for(const v of p){if(v[1]<a)a=v[1];if(v[1]>b)b=v[1]}a=Math.max(0,Math.round(a));b=Math.min(H,Math.round(b));
for(let y=a;y<b;y++){const c=y+.5,X=[];for(const p of ps)for(let i=0,j=p.length-1;i<p.length;j=i++){const A=p[j],B=p[i];if(A[1]<=c!==B[1]<=c)X.push(A[0]+(c-A[1])*(B[0]-A[0])/(B[1]-A[1]))}X.sort((m,n)=>m-n);const e=lim?lim(y):W,f=typeof col==='string'?col:col(y);
for(let i=0;i+1<X.length;i+=2){const l=Math.max(0,Math.round(X[i])),r=Math.min(W,e,Math.round(X[i+1]));if(r>l)R(b2,l,y,r-l,1,f)}}}
//@/
// The whole title at second q, over whatever is on the screen
//@ drawTitle 1yhrhuf
function drawTitle(W0,H0,q){const S=H0/216,H=216,W=Math.ceil(W0/S),C=titleCam(q,W,H),{d,k}=C,bar=Math.round(H*.105*clamp(q/.8,0,1)),c=cinBuf(W,H);
const on=clamp((q-TIT.sweep)/(TIT.swept-TIT.sweep),0,1),near=.012;
if(on>0){c.globalAlpha=.42*on*clamp(d*2,0,1);R(c,0,0,W,H,'#0a0618');c.globalAlpha=1;
const at=(p,e)=>{const s=k/Math.max(near,d+e);return[C.x+(p[0]-TIT.slot[0])*s,C.y+(p[1]-TIT.slot[1])*s]},x0=at([0,0],0)[0],x1=at([TIT.wide,0],0)[0],sx=x0-40+(x1-x0+110)*on,lim=on<1?y=>Math.round(sx-(y-H/2)*.35):null;
// the sides of the letters, from back to front: dark, a purple light, dark
const cuts=[1,.62,.4,0];for(let b=0;b<3;b++){const e0=cuts[b]*TIT.thick,e1=cuts[b+1]*TIT.thick;if(d+e0<=near)continue;for(const L of TITL)for(const p of L)for(let i=0,j=p.length-1;i<p.length;j=i++)fillPoly(c,[[at(p[j],e0),at(p[i],e0),at(p[i],e1),at(p[j],e1)]],W,H,TIT.wall[b],lim)}
if(d>near){const s=k/d,top=C.y-TIT.slot[1]*s,n=TIT.face.length,row=y=>{const v=(y-top)/(100*s)*n,i=Math.floor(v);return TIT.face[clamp(v-i>.7&&y%2?i+1:i,0,n-1)]};
for(const L of TITL)fillPoly(c,L.map(p=>p.map(v=>at(v,0))),W,H,row,lim);
// the light that uncovers the letters, and later one more glint
const G=on<1?sx:q>TIT.swept+.7?x0-30+(x1-x0+60)*(q-TIT.swept-.7)/.9:1e9;if(G<x1+60)for(const[w,a,col]of[[16,.45,'#b48aff'],[5,.9,'#ffffff']]){c.save();c.beginPath();c.moveTo(G-w+38,0);c.lineTo(G+38,0);c.lineTo(G-38,H);c.lineTo(G-w-38,H);c.clip();c.globalAlpha=a;for(const L of TITL)fillPoly(c,L.map(p=>p.map(v=>at(v,0))),W,H,col,lim);c.restore()}}}
R(c,0,0,W,bar,'#040308');R(c,0,H-bar,W,bar,'#040308');
const k1=clamp((q-TIT.through+.45)/.6,0,1);if(k1>0){c.globalAlpha=k1;R(c,0,0,W,H,'#040308')}c.globalAlpha=1;cinPut(W*S,H0)}
//@ CUT 1a9cjvr
let CUT=null;
//@/
// Black out, stay black for `hold` seconds, open again. mid() runs once while it is black: change the scene there. hit = knocked out: the eyes fall shut and open slowly
//@ cutTo teusc
function cutTo(mid,o={}){CUT={t:0,shut:Math.max(.001,o.shut??(o.hit?.45:.6)),hold:o.hold??3,open:o.hit?1.7:.8,hit:!!o.hit,mid}}
//@/
// Every step of the clock. True while the player should not be able to move
//@ cutTick v1sho7
function cutTick(dt){if(!CUT)return false;const c=CUT;c.t+=dt;if(c.mid&&c.t>=c.shut){const f=c.mid;c.mid=null;f()}if(c.t>=c.shut+c.hold+c.open){if(CUT===c)CUT=null}return!!CUT}
//@/
// How far it is closed: 0 = open, 1 = black
//@ cutDark u4fhzx
function cutDark(c){const a=c.t/c.shut,b=(c.t-c.shut-c.hold)/c.open;if(a<1)return a*a;if(b<=0)return 1;if(!c.hit)return 1-b;return b<.3?1-.3*Math.sin(b/.3*Math.PI):b<.42?1:Math.pow(1-(b-.42)/.58,1.6)}
//@ drawCut 19yl0dv
function drawCut(W0,H0){if(!CUT)return;const k=clamp(cutDark(CUT),0,1),S=H0/216,H=216,W=Math.ceil(W0/S);if(k<=0)return;const c=cinBuf(W,H);
if(!CUT.hit||k===1){c.globalAlpha=k;R(c,0,0,W,H,'#040308')}
// eyelids: two curved edges in steps, soft towards the middle
else{if(CUT.t<.09){c.globalAlpha=.7;R(c,0,0,W,H,'#ffffff')}c.globalAlpha=.55*k;R(c,0,0,W,H,'#040308');
for(const[off,a]of[[16,.3],[8,.5],[0,1]]){c.globalAlpha=a;for(let x=0;x<W;x+=4){const v=(x+2)/W*2-1,h=Math.round(k*108+(v*v*34+off)*Math.min(1,k*3));R(c,x,0,4,h,'#040308');R(c,x,H-h,4,h,'#040308')}}}
cinPut(W*S,H0)}
