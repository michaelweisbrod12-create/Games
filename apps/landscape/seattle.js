// The two looks of Seattle's houses: new glass and light in the good streets, rust and patches in the run-down ones. Keep the "//@" lines as they are.
//@ lookOf new
// 'grim' = run-down, 'new' = clean and futuristic, 'lodge' = the wooden houses out on the peninsula
function lookOf(b){if(b.look)return b.look;const s=SEC.findIndex(q=>b.x>=q.x0&&b.x<q.x1),h=hsh(b.x,9,900)%10;let l='new';if(b.fx2===chalet)l='lodge';else if([3,4,5,11].includes(s)||b.fx2===slum||b.fx2===club)l='grim';else if(s===0&&(['tavern','workshop','boiler','shack'].includes(b.k)||b.k==='house'&&h<3))l='grim';else if((s===15||s===16)&&b.k==='house'&&h<6)l='grim';return b.look=l}
//@ alphaR new
const alphaR=(a,x,y,w,h,c)=>{m.globalAlpha=a;R(m,x,y,w,h,c);m.globalAlpha=1};
//@ GLS new
const GLS=[['#142038','#22395f','#4a7aa8'],['#1a1e40','#2f3568','#6470b4'],['#112a34','#1c4a56','#4a96a0'],['#211a3a','#3c2c62','#7a64b4']];
//@ paneX new
// one pane of glass: dark with the evening sky in it, or lit with a room behind it
function paneX(x,y,w,h,s,G,on){if(w<3||h<4)return;const v=hsh(x,y,s);
if(!on){for(let i=0;i<h;i++){const u=i/h;R(m,x,y+i,w,1,u<.18?G[1]:u<.5?shade(G[1],-6):G[0])}for(let i=0;i<h;i++){const q=x+w*.75-i*.45|0;if(q>=x&&q<x+w)alphaR(.35,q,y+i,Math.min(3,x+w-q),1,G[2]);const q2=q-7;if(q2>=x&&q2<x+w)alphaR(.2,q2,y+i,1,1,G[2])}return}
const P=[['#ffe2ae','#f0b06a','#a8683c'],['#d8f2ff','#8ccaf0','#3f749c'],['#ffe9c8','#e8b888','#8f5e58'],['#e6dcff','#b29cf0','#5e4a9c']][v%4];
for(let i=0;i<h;i++){const u=i/h;R(m,x,y+i,w,1,u<.12?P[0]:u<.6?P[1]:shade(P[1],-14))}R(m,x+2,y+1,Math.max(2,w-4),1,'#ffffff');R(m,x,y+h-2,w,2,P[2]);
const D=dim(P[2],.55),k=(v>>>4)%8,b=y+h-2,c=x+(w>>1);
if(w>9&&h>18){if(k===0){R(m,c-6,b-7,12,1,D);R(m,c-5,b-6,1,6,D);R(m,c+5,b-6,1,6,D);R(m,c-4,b-12,6,4,'#9af0ff');R(m,c+3,b-13,3,3,D);R(m,c+2,b-10,5,6,D)}
else if(k===1){R(m,c-1,b-16,3,3,D);R(m,c-2,b-13,5,7,D);R(m,c-2,b-6,2,6,D);R(m,c+1,b-6,2,6,D)}
else if(k===2){R(m,c-5,b-5,10,5,D);R(m,c-5,b-8,2,8,D);R(m,c+4,b-8,2,8,D);R(m,x+w-3,b-15,1,15,D);R(m,x+w-5,b-17,4,3,'#fffbe6')}
else if(k===3){R(m,c-2,b-4,5,4,D);for(const [a,q] of [[-4,-9],[-1,-13],[2,-10],[-2,-7],[3,-7]])R(m,c+a,b+q,3,4,'#2f7a58')}
else if(k===4){for(let i=0;i<3;i++){R(m,x+2,b-6-i*6,w-4,1,D);for(let q=x+3;q<x+w-4;q+=3)R(m,q,b-10-i*6+hsh(q,i,s)%2,2,3,['#c0506a','#4a78b8','#d8a850','#5a9a78'][hsh(q,i,s+1)%4])}}
else if(k===5){R(m,c,y+1,1,7,D);R(m,c-3,y+8,7,2,'#fffbe6');R(m,c-5,b-7,11,1,D);R(m,c,b-6,1,6,D)}
else if(k===6){for(let i=y+2;i<y+h*.55;i+=2)R(m,x,i,w,1,dim(P[1],.78))}
else{R(m,x+2,y+6,w-4,Math.min(9,h*.3),D);R(m,x+3,y+7,w-6,Math.min(7,h*.3-2),['#ff8ad0','#7ae0ff','#b8a0ff'][v%3])}}
WINL.push({x:x+(w>>1),y:y+(h>>1),c:P[1]})}
//@ ledX new
// a thin line of light with its glow
const ledX=(x,y,w,c,a=.3)=>{R(m,x,y,w,1,shade(c,50));neonL(x+w/2,y+2,w*.52,8,c,a)};
//@ leafX new
function leafX(x,y,w,s){for(let i=0;i<w;i+=3){const v=hsh(x+i,y,s);R(m,x+i,y-2-v%4,4,3+v%4,['#235443','#2f6e54','#3d8a68'][v%3]);if(v%9===0)R(m,x+i+1,y-3-v%4,1,1,'#ff9ac8')}}
//@ treeX new
function treeX(x,y,h,s){R(m,x,y-h,1,h,'#3a3048');for(let i=0;i<9;i++){const v=hsh(x,i,s);disc(m,x-5+v%11,y-h-2+(v>>4)%7,2+(v>>8)%2,['#24594a','#2f7058','#408a6a'][v%3])}}
//@ facadeX new
function facadeX(b){const X=b.x*T,Y=b.top*T,Wp=b.w*T,G0=b.gy*T,cx=X+(Wp>>1),h=hsh(b.x,1,901),nc=b.nc=b.sign&&{'PHARMACY':'#2affc0','CHOCOLATE':'#ffa83a','GUNSMITH':'#ff4a5a','FISH MARKET':'#38e8ff'}[b.sign]||['#38e8ff','#b48cff','#8af0d8','#ffc88a','#ff9ad8'][h%5],lib=b.k==='church',V=lib?2:b.k==='bank'?0:b.k==='hall'?1:(h>>>4)%4,G=GLS[(h>>>7)%4],n=b.fl.length,yf=k=>(b.top+b.sr[k])*T,y1st=n>1?yf(1)+4:Y+6;
const MET=['#59628c','#8a94c0','#343b5e'],WHT=['#8d95bd','#b6bee2','#666e98'],DRK=['#23273f','#454c72','#151829'],F=V===1?WHT:V===3?DRK:MET;
R(m,X,Y,Wp,G0-Y,V===1?WHT[0]:G[0]);
for(let k=0;k<n;k++){const y0=k===n-1?Y+4:yf(k+1)+5,y1=k?yf(k)-1:G0;if(!k)continue;const H=y1-y0;
if(V===0||V===2){const c=Math.max(3,Math.round((Wp-8)/(V?22:18))),cw=(Wp-8)/c;for(let i=0;i<c;i++){const xa=X+4+Math.round(i*cw),xb=X+4+Math.round((i+1)*cw);paneX(xa,y0,xb-xa-1,H,902,G,hsh(xa,y0,903)%100<46)}for(let i=1;i<c;i++){const q=X+3+Math.round(i*cw);R(m,q,y0,1,H,F[0])}R(m,X+4,y0+(H*.7|0),Wp-8,1,F[2]);
R(m,X,y0-6,Wp,6,F[2]);R(m,X,y0-6,Wp,1,F[1]);R(m,X,y0-2,Wp,1,F[0]);if(V===0)ledX(X+4,y0-1,Wp-8,nc,(k+h)%2?.24:.1)}
else if(V===1){const sh=(k+(h>>>9))%2,a=X+(sh?6:26),z=X+Wp-(sh?26:6);
// smooth pale skin with seams, a long rounded window and a balcony cut into the corner
for(let q=X+20;q<X+Wp;q+=34)R(m,q,y0-5,1,H+6,shade(WHT[0],-9));R(m,X,y0-5,Wp,1,WHT[1]);R(m,X,y1,Wp,1,WHT[2]);
R(m,a-1,y0+3,z-a+2,H-9,WHT[2]);R(m,a+1,y0+2,z-a-2,H-7,WHT[2]);R(m,a+1,y0+3,z-a-2,H-9,G[0]);const c=Math.max(2,Math.round((z-a)/24)),cw=(z-a-4)/c;for(let i=0;i<c;i++){const xa=a+2+Math.round(i*cw),xb=a+2+Math.round((i+1)*cw);paneX(xa,y0+4,xb-xa-1,H-11,904,G,hsh(xa,y0,905)%100<50)}
ledX(a+2,y1-3,z-a-4,nc,.2);const bx=sh?X+Wp-22:X+2;R(m,bx,y0+3,20,H-4,shade(WHT[2],-26));R(m,bx+3,y0+6,9,H-7,hsh(b.x,k,906)%2?'#f0c088':G[1]);R(m,bx+12,y0+6,1,H-7,WHT[2]);leafX(bx+1,y1-10,18,907);alphaR(.45,bx,y1-11,20,11,'#9ad8f0');R(m,bx,y1-12,20,1,'#e4f4ff');WINL.push({x:bx+8,y:y0+H/2,c:'#ffc890'})}
else{const c=Math.max(3,Math.round((Wp-6)/20)),cw=(Wp-6)/c;R(m,X,y0-6,Wp,H+8,DRK[0]);for(let i=0;i<c;i++){const xa=X+3+Math.round(i*cw),w=Math.round(cw)-2,v=hsh(b.x+i,k,908)%10;if(v<3){for(let q=0;q<w;q+=3){R(m,xa+q,y0,2,H,['#7c5038','#8c5c40','#6d4532'][hsh(xa+q,k,909)%3]);R(m,xa+q,y0,1,H,'#a87654')}}
else if(v<5){R(m,xa,y0,w,H,'#183a32');for(let q=0;q<w*H/9;q++){const e=hsh(xa,q,910+k);R(m,xa+e%Math.max(1,w-2),y0+(e>>5)%Math.max(1,H-3),3,2,['#235443','#2f6e54','#3d8a68','#1c4438'][(e>>12)%4])}for(let q=0;q<3;q++)R(m,xa+hsh(xa,q,911)%w,y0+hsh(xa,q,912)%H,1,1,'#ffb0d8')}
else paneX(xa,y0,w,H,913,G,v>6)}R(m,X,y0-6,Wp,5,DRK[2]);R(m,X,y0-6,Wp,1,DRK[1]);ledX(X+2,y0-1,Wp-4,'#ffc88a',.16)}}
// steel net over the glass
if(V===2){const s=lib?48:32,y1=n>1?y1st-6:G0-4;for(let y=Y+2;y<y1;y++)for(let q=-s;q<Wp+s;q+=s)for(const d of [1,-1]){const o=((y-Y)%(2*s)),x=Math.round(X+q+d*(o<s?o:2*s-o)*.5+(d<0?s/2:0));if(x>X+2&&x<X+Wp-4){R(m,x,y,3,1,'#707aa8');R(m,x,y,1,1,'#a8b2de')}}}
// corner fins
for(const q of [X,X+Wp-4]){R(m,q,Y,4,G0-Y,F[0]);R(m,q,Y,1,G0-Y,F[1]);R(m,q+3,Y,1,G0-Y,F[2])}
if(V!==1&&(h>>>11)%3){const q=(h>>>13)%2?X+1:X+Wp-3;R(m,q,Y+4,1,y1st-Y-10,shade(nc,60));for(let y=Y+24;y<y1st;y+=50)neonL(q,y,12,36,nc,.3)}
lobbyX(b,X,Wp,n>1?y1st:Y+6,G0,nc,G,F,h);roofX(b,X,Y,Wp,cx,nc,G,F,h,lib)
if(b.store){const d0=(b.store.find(Boolean)||{d:['food']}).d[0];if(b.k!=='store')HOLO.push({x:cx,y:Y-58,k:HKIND[d0]||'cog',c:nc})}
if(!b.noBase)baseX(b)}
//@ lobbyX new
// the ground floor: high glass, a lit hall behind it, a floating canopy and a glass door
function lobbyX(b,X,Wp,y0,G0,nc,G,F,h){const H=G0-y0,dX=X+b.d*T+8,shop=!!b.sign;R(m,X+4,y0,Wp-8,H,'#0c0e1c');const wa=shop||b.k==='house'?['#ffe8c4','#e9b77e','#8a5a4a']:['#dff4ff','#93c4e8','#3e6a94'];
for(let i=0;i<H;i++){const u=i/H;R(m,X+5,y0+i,Wp-10,1,u<.1?wa[0]:u<.55?shade(wa[1],-(u*46|0)):shade(wa[1],-28-((u-.5)*70|0)))}R(m,X+5,G0-4,Wp-10,4,wa[2]);
for(let q=X+14;q<X+Wp-16;q+=26){R(m,q,y0+3,14,1,'#ffffff');neonL(q+7,y0+7,16,12,wa[0],.26);WINL.push({x:q+7,y:y0+H/2,c:wa[1]})}
const D=dim(wa[2],.6),busy=x=>Math.abs(x-dX)<24;
if(shop){for(let q=X+9;q<X+Wp-26;q+=24){if(busy(q+9))continue;for(let r=0;r<4;r++){const y=G0-9-r*8;R(m,q,y,18,1,D);for(let i=0;i<16;i+=4)if(hsh(q+i,r,914)%6){const c=[shade(nc,20),'#fff4e0','#7a5cc0','#e06a8a','#5ab0c8'][hsh(q+i,r,915)%5];R(m,q+1+i,y-5+hsh(q+i,r,916)%2,3,5-hsh(q+i,r,916)%2,c)}}R(m,q-1,G0-38,1,38,D);R(m,q+18,G0-38,1,38,D)}}
else for(let q=X+12,i=0;q<X+Wp-26;q+=30,i++){if(busy(q+9))continue;const k=hsh(b.x,i,917)%5;if(k===0){R(m,q,G0-10,20,6,D);R(m,q,G0-15,3,8,D);R(m,q+17,G0-15,3,8,D);R(m,q+4,G0-13,6,3,nc)}else if(k===1){R(m,q+6,G0-9,8,8,'#d8dcf0');treeX(q+10,G0-8,18,918+i)}else if(k===2){R(m,q,G0-17,22,13,D);R(m,q,G0-18,22,1,'#ffffff');R(m,q+7,G0-26,7,6,'#9af0ff');R(m,q+15,G0-27,4,4,D);R(m,q+14,G0-23,6,5,D)}else if(k===3){R(m,q+2,G0-38,16,22,D);for(let r=0;r<20;r+=2)R(m,q+3,G0-37+r,14,1,['#ff8ad0','#b48cff','#5ad0ff','#8af0d8'][(r>>2)%4]);neonL(q+10,G0-27,20,24,'#b48cff',.3)}else{R(m,q+8,G0-22,4,3,D);R(m,q+7,G0-19,6,8,D);R(m,q+7,G0-11,2,8,D);R(m,q+11,G0-11,2,8,D)}}
for(let q=X+4+((dX-X-4)%22);q<X+Wp-4;q+=22)if(!busy(q))R(m,q,y0,1,H,F[2]);R(m,X+5,y0+16,Wp-10,1,F[2]);
for(let i=0;i<Wp/40;i++){const sx=X+18+i*40;for(let y=0;y<H-6;y++){const q=sx-(y*.4|0);if(q>X+5)alphaR(.14,q,y0+y,4,1,'#ffffff')}}
R(m,X,y0-6,Wp,7,F[2]);R(m,X,y0-6,Wp,1,F[1]);
// canopy
const cw=shop?Wp-8:Math.min(Wp-12,76),cX=shop?X+4:clamp(dX-(cw>>1),X+4,X+Wp-4-cw),cy=G0-50;R(m,cX-3,cy,cw+6,4,F[0]);R(m,cX-3,cy,cw+6,1,F[1]);R(m,cX-1,cy+4,cw+2,1,'#ffffff');neonL(cX+cw/2,cy+9,cw*.55,15,shop?nc:'#dfeaff',.36);
// door
R(m,dX-14,G0-39,28,39,F[2]);R(m,dX-12,G0-37,24,37,wa[0]);for(let i=0;i<36;i++)R(m,dX-12,G0-36+i,24,1,shade(wa[1],-(i*.6|0)));R(m,dX-1,G0-37,2,37,F[2]);R(m,dX-4,G0-22,1,8,'#ffffff');R(m,dX+3,G0-22,1,8,'#ffffff');R(m,dX-13,G0-38,26,1,nc);R(m,dX-13,G0-38,1,38,nc);R(m,dX+12,G0-38,1,38,nc);R(m,dX+15,G0-22,3,5,'#0c0e1c');R(m,dX+16,G0-21,1,3,'#2affc0');R(m,dX-15,G0-1,30,1,'#c8d4ff');neonL(dX,G0-20,28,30,nc,.36,0,{rf:1});
if(shop){const tw=pfw(b.sign,1),two=pfw(b.sign,2)<Wp-20,s=two?2:1,w=pfw(b.sign,s),x=X+((Wp-w)>>1),y=cy-5-s*5;R(m,x-6,y-4,w+12,s*5+7,'#0a0c18');R(m,x-6,y-4,w+12,1,F[1]);signW(b.sign,x,y,nc,s);neonL(X+Wp/2,y+4,w*.6+12,16,nc,.5,0,{rf:1})}
else if(!b.sg&&!b.rs){const q=dX+22;if(q+12<X+Wp-4){R(m,q,G0-30,9,13,'#0c0e1c');ptxt(m,String(100+hsh(b.x,3,919)%800),q-1+0,G0-28,'#ffffff');R(m,q+2,G0-21,5,2,nc)}}}
//@ roofX new
function roofX(b,X,Y,Wp,cx,nc,G,F,h,lib){const st=b.style;R(m,X-3,Y-3,Wp+6,5,F[0]);R(m,X-3,Y-3,Wp+6,1,F[1]);R(m,X-3,Y+1,Wp+6,1,F[2]);
const mast=(x,y,l)=>{R(m,x,y-l,1,l,'#a0aad6');R(m,x-1,y-(l*.6|0),3,1,'#a0aad6');BLK.push({x,y:y-l-1})},solar=(x,y,k)=>{for(let i=0;i<k;i++){R(m,x+i*15,y-6,12,2,'#27407c');R(m,x+i*15+1,y-7,10,1,'#6a92e0');R(m,x+i*15+5,y-4,1,4,'#4a5078')}};
if(lib){// the library: folded glass on top
const P=[[X-3,Y-3],[X+22,Y-64],[X+Wp*.6|0,Y-92],[X+Wp-26,Y-40],[X+Wp+3,Y-3]];for(let x=P[0][0];x<P[4][0];x++){let i=0;while(x>=P[i+1][0])i++;const u=(x-P[i][0])/(P[i+1][0]-P[i][0]),y=Math.round(P[i][1]+(P[i+1][1]-P[i][1])*u),c=[G[1],G[2],shade(G[1],-8),G[0]][i];R(m,x,y,1,Y-3-y,c);R(m,x,y,1,2,'#c0caf0')}
for(let q=0;q<Wp*2;q+=16)for(const d of [1,-1])for(let r=0;r<92;r++){const x=Math.round(X+(d>0?q-Wp/2:q)+d*r*.6),y=Y-4-r;let i=0;if(x<=P[0][0]||x>=P[4][0]-1)continue;while(x>=P[i+1][0])i++;const top=P[i][1]+(P[i+1][1]-P[i][1])*(x-P[i][0])/(P[i+1][0]-P[i][0]);if(y>top+2)R(m,x,y,1,1,'#8a96c8')}
for(let i=0;i<9;i++){const x=X+34+hsh(i,1,920)%(Wp-80),y=Y-14-hsh(i,2,920)%34;R(m,x,y,6,5,'#ffdca0');WINL.push({x:x+3,y:y+2,c:'#ffc070'})}const s='LIBRARY';signW(s,cx-(pfw(s,2)>>1),Y+6,'#8fe4ff',2);neonL(cx,Y+11,pfw(s,2)*.7,18,'#5ac8ff',.5);neonL(cx,Y-36,Wp*.45,50,'#6a9cff',.22);mast(X+Wp*.6|0,Y-92,14);return}
if(st==='spire'){// Smith Tower: a white pyramid with a lit top
for(let i=0;i<4;i++){R(m,X+6+i*3,Y-8-i*6,Wp-12-i*6,6,i%2?'#a8b0d6':'#8d95bd');R(m,X+6+i*3,Y-8-i*6,Wp-12-i*6,1,'#d2d8f4')}const y0=Y-27,H=104;for(let r=0;r<H;r++){const w=(1-r/H)*(Wp/2-18);R(m,cx-w,y0-r,w*2,1,r%8===7?'#7a83ac':'#a8b0d6');R(m,cx+w*.35,y0-r,w*.65,1,r%8===7?'#5f6890':'#7f88b2');if(r%16===9&&w>6){R(m,cx-3,y0-r-5,3,5,'#ffe0a4');WINL.push({x:cx-2,y:y0-r-3,c:'#ffd080'})}}
disc(m,cx,y0-H-3,5,'#8fe4ff');disc(m,cx,y0-H-3,3,'#ffffff');neonL(cx,y0-H-3,34,34,'#5ac8ff',.75);neonL(cx,y0-46,Wp*.5,60,'#b0c0ff',.2);mast(cx,y0-H-8,16);return}
if(st==='flat'){// a garden behind a glass rail
for(let q=X+8;q<X+Wp-10;q+=13)if(hsh(q,1,921)%3)treeX(q,Y-4,9+hsh(q,2,921)%7,922);leafX(X+3,Y-3,Wp-6,923);alphaR(.35,X,Y-13,Wp,10,'#9ad8f0');R(m,X,Y-14,Wp,1,'#dcecff');const p=X+(h>>>5)%2*(Wp-46)+3;R(m,p,Y-31,40,2,F[1]);R(m,p+2,Y-29,1,26,F[0]);R(m,p+37,Y-29,1,26,F[0]);for(let i=0;i<9;i++){R(m,p+3+i*4,Y-28+Math.round(Math.sin(i/8*Math.PI)*4),2,1,'#ffe6b0')}neonL(p+20,Y-22,30,16,'#ffc88a',.45)}
else if(st==='mansard'){// a glass penthouse set back from the edge
const a=X+12,w=Wp-24;R(m,a-3,Y-29,w+6,3,F[1]);R(m,a-3,Y-27,w+6,1,F[2]);for(let q=0;q<w-3;q+=16)paneX(a+q,Y-25,Math.min(15,w-q),22,924,G,hsh(a+q,3,924)%3<2);for(let q=0;q<w;q+=16)R(m,a+q-1,Y-25,1,22,F[0]);ledX(a-3,Y-26,w+6,nc,.34);leafX(X,Y-3,10,925);leafX(X+Wp-10,Y-3,10,925);solar(a+6,Y-29,Math.min(4,(w-30)/15|0));mast(a+w-8,Y-29,18+h%9)}
else{// a slanted roof of solar glass
const d=(h>>>6)%2,H=Math.min(34,Wp*.24|0)+8;for(let i=0;i<Wp+6;i++){const u=d?i/(Wp+6):1-i/(Wp+6),y=Y-4-Math.round(H*u);R(m,X-3+i,y,1,Y-3-y,G[0]);if(i%14<13&&u>.1&&u<.96){R(m,X-3+i,y+3,1,Math.max(0,Math.min(6,H*u-5)),'#27407c');R(m,X-3+i,y+3,1,1,'#6a92e0')}R(m,X-3+i,y,1,2,F[1]);if(i%14===0)R(m,X-3+i,y+2,1,Y-3-y,F[0])}
const wx=d?X+Wp-26:X+8;for(let i=0;i<2;i++){R(m,wx+i*10,Y-15,8,9,'#ffd898');WINL.push({x:wx+4+i*10,y:Y-11,c:'#ffc070'})}const e=d?X+Wp+1:X-2;R(m,e,Y-3-H,1,H,shade(nc,60));neonL(e,Y-H/2,12,H,nc,.4);mast(d?X+Wp-6:X+6,Y-4-H,12)}}
//@ baseX new
// cellar seen from the street side
function baseX(b){const c=m,X=b.x*T,Wp=b.w*T,by=(GY+1)*T;R(c,X,by,Wp,5*T,'#20202e');for(let yy=by;yy<by+5*T;yy+=8)R(c,X,yy,Wp,1,'#181824');R(c,X+T,by+T,(b.w-2)*T,3*T,'#101018');
for(const d of b.doors)if(d.cel){const ax=(b.x+(d.lx===1?0:b.w-2))*T;for(let yy=GY+2;yy<=GY+4;yy++)for(let xx=0;xx<2;xx++)brick(ax+xx*T,yy*T,b.x+xx,yy,'#22222e');const dx2=(b.x+d.lx)*T+1;R(c,dx2-1,(GY+5)*T-29,16,29,'#2affc0');R(c,dx2,(GY+5)*T-28,14,28,'#0c0d18');R(c,dx2+1,(GY+5)*T-27,12,27,'#2a3250');R(c,dx2+9,(GY+5)*T-14,2,2,'#2affc0');neonL(dx2+6,(GY+5)*T-18,30,28,'#2affc0',.55,0,{ug:1})}}
//@ rustX new
function rustX(x,y,w,s){for(let i=0;i<w;i+=2){const v=hsh(x+i,y,s);if(v%3===0)continue;const l=4+(v>>3)%16;alphaR(.42,x+i,y,1+v%2,l,'#6e3c28');alphaR(.3,x+i,y,1,l>>1,'#a8603a')}}
//@ corrX new
// a sheet of corrugated iron, nailed on
function corrX(x,y,w,h,s){const c=['#4a4252','#5c4238','#3c4656','#54483c'][hsh(x,y,s)%4];R(m,x-1,y-1,w+2,h+2,'#0e0c14');for(let i=0;i<w;i++)R(m,x+i,y,1,h,shade(c,[10,3,-8,-3][i%4]));for(const [a,q] of [[1,1],[w-2,1],[1,h-2],[w-2,h-2]])R(m,x+a,y+q,1,1,'#b0a090');rustX(x+1,y,w-3,s+1);R(m,x,y+h-2,w,2,shade(c,-20))}
//@ facadeG new
function facadeG(b){const X=b.x*T,Y=b.top*T,Wp=b.w*T,G0=b.gy*T,cx=X+(Wp>>1),h=hsh(b.x,1,930),q=(i,k)=>hsh(b.x+i*7,k,931),nc=b.nc=b.nc0||(b.sign?NEO[h%4]:NEO[h%5]),br=(h>>>4)%3,W=b.wall=br===0?['#4a2f36','#54343a','#45303c'][h%3]:br===1?'#3c3b48':['#38424a','#443e44'][h%2],n=b.fl.length,yf=k=>(b.top+b.sr[k])*T;
R(m,X,Y,Wp,G0-Y,W);
if(br===0)for(let y=Y,r=0;y<G0;y+=4,r++){R(m,X,y+3,Wp,1,shade(W,-14));for(let x=X+(r%2?4:0);x<X+Wp;x+=8){R(m,x,y,1,3,shade(W,-14));const v=hsh(x,y,932)%11;if(v<4)R(m,x+1,y,Math.min(7,X+Wp-x-1),3,shade(W,[9,-8,14,-13][v]))}}
else{for(let y=Y;y<G0;y+=20){R(m,X,y,Wp,1,shade(W,-14));R(m,X,y+1,Wp,1,shade(W,7));for(let x=X+q(y,1)%30;x<X+Wp;x+=30){R(m,x,y,1,20,shade(W,-10));R(m,x+5,y+9,2,2,shade(W,-18))}}
// plaster gone, bricks showing
for(let i=0;i<4;i++){const w=16+q(i,2)%26,px=X+4+q(i,3)%Math.max(1,Wp-w-8),py=Y+8+q(i,4)%Math.max(1,G0-Y-50),H=8+q(i,5)%14;for(let r=0;r<H;r+=4){const o=hsh(i,r,933)%6,e=hsh(i,r,934)%6;R(m,px+o,py+r,w-o-e,4,'#5a3436');R(m,px+o,py+r+3,w-o-e,1,'#33202a');for(let x=px+o+(r%8?1:5);x<px+w-e;x+=8)R(m,x,py+r,1,3,'#33202a')}}}
// soot, damp and moss
for(let i=0;i<Wp;i+=2){const v=hsh(X+i,2,935);alphaR(.3,X+i,Y,2,5+v%26,'#0a0a10');alphaR(.4,X+i,G0-6-v%16,2,22,'#0c0d12');if(v%4===0)alphaR(.7,X+i,G0-2-(v>>5)%5,2,6,'#2c4a38')}
for(let i=0;i<Wp/10;i++){const px=X+q(i,6)%Wp,py=Y+q(i,7)%Math.max(8,G0-Y-40);alphaR(.35,px,py,1,14+q(i,8)%34,'#101018')}
// ledges with pieces missing
for(let k=0;k<=n;k++){const y=k===n?Y-1:yf(k)+T-6;if(!k)continue;for(let i=-2;i<Wp+2;i+=6){if(hsh(X+i,k,936)%9===0)continue;R(m,X+i,y,6,5,'#5a5562');R(m,X+i,y,6,1,'#837c88');R(m,X+i,y+4,6,1,'#2a2632')}rustX(X+2,y+5,Wp-4,937+k)}
// windows
for(let k=0;k<n;k++){const y0=(b.top+b.sr[k+1]+1)*T,hh=yf(k)-y0-16;for(const wx of b.win[k]){const x=X+wx,v=hsh(x,k,938);R(m,x-3,y0+2,16,3,shade(W,20));R(m,x-3,y0+4,16,1,shade(W,-24));win(m,x,y0+6,hh,v%7<3,1);rustX(x-2,y0+hh+9,14,939);
if(v%6===3){for(let i=0;i<hh;i+=5)R(m,x-1,y0+6+i,12,1,'#1a1620');for(const i of [1,4,8])R(m,x+i,y0+5,1,hh+2,'#1a1620')}
if(v%5===1&&k){R(m,x-1,y0+hh+1,12,8,'#15131c');R(m,x,y0+hh+2,10,6,'#6a665e');for(let i=1;i<8;i+=2)R(m,x+i,y0+hh+3,1,4,'#3a3836');R(m,x+9,y0+hh+9,1,12,'#3a4a58');rustX(x+7,y0+hh+9,4,940)}
if(v%8===6)corrX(x-2,y0+7+(v>>6)%6,14,Math.max(8,hh*.55|0),941)}}
// iron patches, posters
for(let i=0;i<(n>2?3:2);i++){const w=18+q(i,9)%18,H=10+q(i,10)%12,px=X+6+q(i,11)%Math.max(1,Wp-w-12),k=q(i,12)%n,py=yf(k)-13-(k?0:20);if(py>Y&&!(k===0&&Math.abs(px+w/2-X-b.d*T-8)<34))corrX(px,py,w,Math.min(H,k?12:16),942)}
// pipes and wires up the wall
for(const [px,c,w] of [[X+4,'#6a4a3c',3],[X+Wp-8,'#4a5058',4]]){R(m,px,Y+4,w,G0-Y-4,c);R(m,px,Y+4,1,G0-Y-4,shade(c,24));for(let y=Y+16;y<G0;y+=22){R(m,px-1,y,w+2,3,shade(c,-16));if(hsh(px,y,943)%3===0)rustX(px-1,y+3,w+2,944)}}for(let i=0;i<3;i++){let y=Y+8;const px=X+Wp-14-i*2;for(;y<G0-26;y++)R(m,px+Math.round(Math.sin(y*.05+i)*1.2),y,1,1,['#0c0c14','#5a2030','#14141c'][i])}R(m,X+Wp-19,G0-28,10,13,'#0c0d18');R(m,X+Wp-18,G0-27,8,11,'#565248');R(m,X+Wp-16,G0-25,4,3,'#ffb03a');
// fire escape
if(n>2&&Wp>120){const a=(h>>>8)%2?X+14:X+Wp-62;for(let k=1;k<n;k++){const y=yf(k)-4,e=y+(yf(k-1)-yf(k));R(m,a,y,46,2,'#1a1720');R(m,a,y,46,1,'#6a5048');R(m,a,y-13,46,1,'#54424a');for(let i=0;i<=46;i+=5)R(m,a+i,y-13,1,13,'#2c2630');rustX(a+2,y+2,42,945);const d=k%2,L=e-y-6;if(k>1)for(let i=0;i<L;i++){const x=a+(d?8+i*30/L:38-i*30/L);R(m,x,y+2+i,5,1,i%4?'#241f28':'#6a5048');if(i%4===0)R(m,x-1,y+2+i,7,1,'#54424a')}else for(let i=0;i<26;i++){R(m,a+8,y+2+i,1,1,'#54424a');R(m,a+15,y+2+i,1,1,'#54424a');if(i%4===0)R(m,a+8,y+2+i,8,1,'#54424a')}}
// washing on the rail
for(let i=0;i<4;i++){const y=yf(1+q(i,13)%(n-1))-17;R(m,a+5+i*10,y,6,8+q(i,14)%4,['#7a3a50','#8a8478','#3a5a78','#6a6038'][q(i,15)%4])}}
// light strip, half dead
if((h>>>10)%3){const x=(h>>>11)%2?X+1:X+Wp-2;R(m,x-1,Y+6,3,G0-Y-12,'#0c0d18');for(let y=Y+8;y<G0-10;y+=22){if(hsh(x,y,946)%5<3){R(m,x,y,1,18,nc);neonL(x,y+9,12,20,nc,.4,hsh(x,y,947)%4===0)}else R(m,x,y,1,18,dim(nc,.25))}}
// the door: dented steel under a bare bulb
const dX=X+b.d*T+1;R(m,dX-4,G0-34,22,34,'#0c0b12');R(m,dX-3,G0-33,20,33,'#5a4a48');R(m,dX-1,G0-31,16,31,'#342e3a');for(let i=0;i<4;i++)R(m,dX,G0-29+i*7,14,1,'#4a4250');R(m,dX+3,G0-26,8,5,'#0c0b12');for(let i=0;i<4;i++)R(m,dX+3+i*2,G0-26,1,5,'#6a606a');R(m,dX+11,G0-15,2,5,'#a89a80');rustX(dX,G0-30,14,948);rustX(dX,G0-14,14,949);R(m,dX+5,G0-38,4,3,'#2a2630');R(m,dX+6,G0-36,2,2,'#ffe0a0');neonL(dX+7,G0-24,26,28,'#ffb060',.4,(h>>>12)%3===0,{rf:1});R(m,dX-6,G0-2,26,2,'#6a6470');
if(b.sign){storeFront(m,b,X,Wp,G0,Y);const w=Math.min(Wp-6,190),x0=X+((Wp-w)>>1);rustX(x0,G0-41,w,950);R(m,x0+w-14,G0-56,1,7,'#0c0d18')}
else if(!b.sg&&!b.rs&&(b.k==='tavern'||b.k==='shop'||b.k==='workshop')){const s=b.club?'CLUB':b.k==='tavern'?'BAR':b.k==='shop'?'SHOP':'REPAIR',w=pfw(s,2);corrX(dX+7-(w>>1)-6,G0-59,w+12,16,951);signW(s,dX+7-(w>>1),G0-56,nc,2);neonL(dX+7,G0-51,w*.7,16,nc,.5,1,{rf:1})}
if(b.gy===GY&&!b.sign&&(h>>>14)%5<3){const s=VSG[(h>>>16)%VSG.length],sy=Y+16;if(sy+s.length*7<G0-50){const sx=(h>>>18)%2?X-10:X+Wp+2;R(m,sx<X?sx+8:sx-3,sy+3,4,2,'#4a3a38');vsign(m,sx,sy,s,nc,1)}}
roofG(b,X,Y,Wp,cx,nc,h,q);if(!b.noBase)baseX(b)}
//@ roofG new
// flat roofs full of stuff: water tank, hut, dishes, washing lines
function roofG(b,X,Y,Wp,cx,nc,h,q){R(m,X-2,Y-6,Wp+4,6,'#2c2a36');for(let i=0;i<Wp+4;i+=7)if(hsh(X+i,3,952)%8)R(m,X-2+i,Y-8,7,3,'#4c4754');rustX(X,Y-5,Wp,953);
const dish=(x,y,s)=>{R(m,x,y-6,1,6,'#6a6470');for(let r=-4;r<=4;r++){const w=Math.sqrt(16-r*r)*.8;R(m,x+s*2-(s>0?0:w),y-10+r,w+1,1,r<0?'#a09a94':'#6e6868')}R(m,x+s*5,y-11,2,1,'#c0b8a8')},ant=(x,l)=>{R(m,x,Y-8-l,1,l,'#6a6470');for(let i=0;i<3;i++)R(m,x-4+i,Y-6-l+i*4,9-i*2,1,'#6a6470');R(m,x+(l%2?1:-9),Y-9-l+9,8,1,'#3a3640')};
const L=(h>>>5)%2,tx=L?X+8:X+Wp-40;// tank
for(const i of [2,14,27])R(m,tx+i,Y-22,2,16,'#4a3a3a');for(let i=0;i<26;i+=2)R(m,tx+3+i,Y-20+i*.5,2,1,'#4a3a3a');R(m,tx-1,Y-24,34,3,'#5a4844');for(let i=0;i<30;i++){const u=i/29,c=u<.2?'#5a4640':u<.45?'#8a6654':u<.8?'#6e5046':'#46343a';R(m,tx+1+i,Y-46,1,22,i%6===5?shade(c,-14):c)}for(const y of [-44,-36,-28])R(m,tx+1,Y+y,30,1,'#2e2430');for(let r=0;r<8;r++)R(m,tx+1+r*1.8,Y-47-r,30-r*3.6,1,r%3?'#54484e':'#6e6066');rustX(tx+3,Y-42,26,954);
if(Wp>110){const hx=L?X+Wp-56:X+12,W=40;R(m,hx-1,Y-32,W+2,26,'#0e0c14');corrX(hx,Y-31,24,24,955);corrX(hx+23,Y-28,W-23,21,956);for(let i=0;i<W+6;i++)R(m,hx-3+i,Y-34+Math.round(i*.12),1,3,i%4<2?'#5e4c48':'#483a3c');R(m,hx+6,Y-24,9,8,'#0e0c14');R(m,hx+7,Y-23,7,6,'#ffb868');R(m,hx+10,Y-23,1,6,'#0e0c14');WINL.push({x:hx+10,y:Y-20,c:'#ffb050'});neonL(hx+10,Y-20,16,12,'#ffb050',.35);R(m,hx+27,Y-21,9,15,'#241e28');dish(hx+8,Y-33,1);R(m,hx+4,Y-37,10,3,'#2a4a78')}
ant(cx+(L?8:-10),16+h%9);BLK.push({x:cx+(L?8:-10),y:Y-26-h%9});dish(cx+(L?-14:14),Y-7,L?-1:1);
const a=L?tx+36:X+Wp-46,z=L?a+34:a-34;for(let i=0;i<=34;i++)R(m,Math.min(a,z)+i,Y-22+Math.round(Math.sin(i/34*Math.PI)*3),1,1,'#8a8490');for(let i=0;i<4;i++)R(m,Math.min(a,z)+3+i*8,Y-20,5,7+q(i,16)%4,['#7a3a50','#8a8478','#3a5a78','#6a6038'][q(i,17)%4])}
