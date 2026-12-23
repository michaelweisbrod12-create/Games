// The stairs of the old town. Keep the "//@" lines as they are.
//@ STAIRS 1vnh3fj
const STAIRS=(()=>{const a=[],H=[[305,305,0]].concat(HILL,[[388,388,0]]);for(let i=0;i+1<H.length;i++){const h1=H[i][2],h2=H[i+1][2],bx=H[i+1][0];if(h2>h1)a.push({x0:bx*T-STW,x1:bx*T,y0:(GY-h1)*T,y1:(GY-h2)*T,up:1});else if(h2<h1)a.push({x0:bx*T,x1:bx*T+STW,y0:(GY-h1)*T,y1:(GY-h2)*T,up:0})}return a})();
//@ START 1sdfu1
const START=(()=>{const W=STW+16,H=16+STD+18,mk=()=>{const c=document.createElement('canvas');c.width=W;c.height=H;return c},cv=mk(),c=cv.getContext('2d'),B=8,n=4,top=i=>16-4*(i+1),sh=d=>Math.round(STX*d);
for(let d=0;d<STD;d++){const s=sh(d);for(let i=0;i<n;i++){const x=i*B+s,y=top(i)+d,joint=d===5||d===10;R(c,x,y,B,1,d<1?'#4c5074':d<3?'#5c6088':joint?'#5d618a':'#6a6f9a');
// worn middle, and the shade under the next step
if(d>4&&d<11&&!joint)R(c,x+3,y,3,1,'#7378a4');if(i<n-1)R(c,x+B-2,y,2,1,'#3f4262');R(c,x,y,1,1,'#9298c4');
R(c,x,y+1,1,3,'#20223a')}}
// again from the front so that nearer rows cover what lies behind them
{const s=sh(STD);for(let i=0;i<n;i++){const x=i*B+s,y=top(i)+STD,h=16+STD+2-y;R(c,x,y,B,1,'#a9b0de');R(c,x,y+1,B,h,'#343755');R(c,x,y+1,B,1,'#24263c');for(let q=y+5,r=0;q<y+h;q+=5,r++){R(c,x,q,B,1,'#262842');R(c,x+(r%2?2:6),q-4,1,4,'#262842')}R(c,x,y+1,1,h,'#1c1e32')}R(c,s-1,top(0)+STD,1,5,'#1c1e32')}
const mr=mk(),m2=mr.getContext('2d');m2.translate(W,0);m2.scale(-1,1);m2.drawImage(cv,0,0);return{W,H,up:cv,dn:mr}})();
