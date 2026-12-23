// The mountain road: heights, waterfalls, walls, signs. Keep the "//@" lines as they are.
//@ NX0 16i5s6m
const NX0=8220*T,MT0=8220,MT1=9640,FO0=9644,FO1=13644,FDZ=44,CMX=MT0*T,CMW=1960,SM=()=>curSec>22&&!inside;
//@ CRK 1fuerh0
const CRK=[[90,70],[237,50],[440,170],[602,46],[754,72],[985,58],[1196,128],[1432,46],[1702,92],[1980,152],[2236,54],[2492,112],[2802,64],[3060,84],[3330,140],[3640,60]].map(([u,h])=>({x:FO1*T-u*T,h}));
//@ LAB0 new
// the lab behind the forest: scene 25
const LAB0=13648,LAB1=13908,LABS=25;if(!SEC[LABS])SEC[LABS]={x0:LAB0,x1:LAB1,n:'Mount Olympus · Lab'};
//@ GHT 18iglec
const GHT=(()=>{const n=((Math.max(MW,LAB1+4)*T-NX0)>>1)+4,A=new Float32Array(n),cv=(P,u)=>{for(let i=0;i+1<P.length;i++){const [a,p]=P[i],[b,q]=P[i+1];if(u<=b){const k=clamp((u-a)/(b-a),0,1),e=(1-Math.cos(k*Math.PI))/2;return p+(q-p)*(e*.8+k*.2)}}return P[P.length-1][1]};
const PM=[[0,0],[40,0],[100,46],[150,22],[215,96],[262,64],[330,150],[380,112],[440,118],[500,196],[548,150],[610,214],[660,168],[710,168],[775,262],[825,214],[890,290],[945,236],[1010,318],[1065,262],[1130,330],[1190,288],[1250,304],[1285,300],[1420,300]],
PF=[[0,150],[26,150],[84,14],[96,14],[165,236],[205,180],[232,126],[242,126],[318,326],[350,300],[427,8],[453,8],[540,262],[566,230],[598,168],[606,168],[672,326],[748,84],[760,84],[788,140],[815,190],[862,300],[912,236],[978,22],[992,22],[1062,262],[1112,196],[1186,6],[1206,6],[1290,318],[1352,262],[1428,120],[1436,120],[1520,336],[1592,250],[1694,14],[1710,14],[1790,226],[1846,300],[1890,212],[1968,4],[1992,4],[2076,290],[2150,206],[2232,96],[2240,96],[2322,330],[2390,262],[2483,10],[2501,10],[2590,280],[2660,196],[2798,60],[2806,60],[2880,344],[2952,270],[3052,18],[3068,18],[3160,300],[3240,222],[3319,6],[3341,6],[3430,322],[3540,240],[3636,100],[3644,100],[3730,280],[3860,220],[4000,340]],
PL=[[0,340],[9,340],[38,352],[62,408],[74,418],[93,560],[97,560],[104,592],[260,592]];
for(let i=0;i<n;i++){const x=NX0+i*2;if(x<(MT1+2)*T)A[i]=cv(PM,(MT1*T-x)/T);else if(x>=(LAB0-2)*T)A[i]=cv(PL,(LAB1*T-x)/T);else{let h=cv(PF,(FO1*T-x)/T),k=1;for(const c of CRK){const d=Math.abs(x-c.x);if(d<c.h+60){k=Math.min(k,clamp((d-c.h)/60,0,1));if(d<c.h)h-=5*Math.min(1,(c.h-d)/16)}}A[i]=Math.max(0,h+k*(3*Math.sin(x/41)+1.6*Math.sin(x/17+1)))}}
return A})();
//@ GH 9x2ipt
const GH=x=>{const u=clamp((x-NX0)/2,0,GHT.length-2),i=u|0;return GHT[i]+(GHT[i+1]-GHT[i])*(u-i)};
//@ GHs umfhs6
const GHs=x=>{let s=0;for(let i=-4;i<=4;i++)s+=GH(x+i*90);return s/9};
//@ crkAt nf73ev
const crkAt=(x,d=20)=>curSec===24?CRK.find(c=>x>c.x-ckHW(c,d,1)&&x<c.x+ckHW(c,d,2)):null;
//@ MZ 1c4mo6
const MZ=[[-9,34,'forest'],[34,122,'open'],[122,232,'rock'],[232,330,'forest'],[330,440,'open'],[440,540,'rock'],[540,652,'forest'],[652,718,'gorge'],[718,862,'rock'],[862,962,'open'],[962,1082,'forest'],[1082,1204,'rock'],[1204,1292,'open'],[1292,1430,'camp']],mU=x=>(MT1*T-x)/T,mzAt=x=>{const u=mU(x);return MZ.find(q=>u>=q[0]&&u<q[1])||MZ[0]};
//@ FALLS zezopg
const FALLS=[182,492,786].map(u=>MT1*T-u*T),WCH=new Map(),WCW=512;
//@ gyA 59sihw
const gyA=x=>Math.round(GY*T-GH(x));
//@ wall qk5jww
const wall=x=>{const z=mzAt(x);if(z[2]!=='rock')return 0;const u=mU(x),e=Math.min(u-z[0],z[1]-u)*T;return (58+70*pn2(x/170,3,871)+16*pn2(x/21,5,872))*ss3(clamp(e/190,0,1))};
//@ mtnCols 1r7s09k
function mtnCols(c,X0,X1,hi){const sn=x=>clamp((GH(x)-120)/210,0,1),rk=rockTile();
// pines and boulders behind the edge of the road
for(let x=X0-40-((X0-40-NX0)%2);x<X1+40;x+=2){const u=x-NX0,z=mzAt(x)[2],y=gyA(x);if(u<0||z==='gorge')continue;if(z==='rock'&&u%44===0&&hsh(u,1,873)%4){const w=wall(x);if(w>20)pine(c,x,y-w+4,30+hsh(u,2,873)%34,'#29485a','#1e3648',hsh(u,3,873)%100<sn(x)*100)}
if((z==='forest'||z==='camp'&&x>CMX+1740)&&u%22===0&&hsh(u,1,874)%6)pine(c,x+hsh(u,4,874)%9,y+1-hsh(u,5,874)%12,50+hsh(u,2,874)%62,'#29485a','#1e3648',hsh(u,3,874)%100<sn(x)*100);if(z==='open'&&u%150===0)pine(c,x+30,y+4,20+hsh(u,2,875)%18,'#29485a','#1e3648',sn(x)>.4)}
for(let x=X0;x<X1;x+=2){const y=gyA(x),z=mzAt(x)[2],h=k=>hsh(x>>1,k,876),S=sn(x),snow=pn2(x/26,8,877)+(hsh(x>>1,4,878)%100-50)*.003<S*.8,snw=k=>pn2(x/24,k/6+3,877)+(hsh(x>>1,k,878)%100-50)*.0045<S*.8,gr=snow?'#c9d6f4':'#2f4c48',g2=snow?'#e8eeff':'#46685a';if(x>=MT1*T+32||x<MT0*T)continue;
if(z==='rock'){const w=Math.round(wall(x));for(let yy=y-w;yy<y;){const o=((yy%256)+256)%256,n=Math.min(256-o,y-yy);c.drawImage(rk,((x%256)+256)%256,o,2,n,x,yy,2,n);yy+=n}if(w>4){c.globalAlpha=.32;for(let k=0;k<w*.5;k+=3)if(pn2(x/14+k*.05,k/9,909)>.42+k/w*.5)R(c,x,y-w+k,2,3,'#6e6c9c');c.globalAlpha=1;R(c,x,y-w,2,2,'#5a5884');if(S>.25)R(c,x,y-w-1,2,2+h(2)%4,'#dfe8ff');for(let k=1;k<4;k++)if(pn2(x/18,k*3,878)>.62)R(c,x,y-w+Math.round(w*k/4),2,1,S>.4?'#b8c6ee':'#4c4a72')}R(c,x,y-4,2,4,'#1c1a30')}
else if(z==='forest'||z==='camp'){const w=z==='camp'?1+Math.round(7*Math.max(0,pn2(x/34,2,879)-.35))+h(9)%2:8+Math.round(10*pn2(x/60,2,879)),cd=z==='camp'&&pn2(x/20,5,879)+(h(10)%50-25)*.006<.5;R(c,x,y-w,2,w+2,cd?'#4c3d35':gr);R(c,x,y-w,2,2,cd?'#5f6a4a':g2);for(let k=0;k<2;k++)R(c,x,y-h(k+3)%Math.max(2,w),2,1,g2)}
else if(z==='open'){R(c,x,y-3-h(1)%2,2,5,g2)}
if(z==='gorge'){R(c,x,y-1,2,20,'#5a587c');R(c,x,y-12,2,12,'#7a789c');R(c,x,y-13,2,2,'#b4b2d0');if(((x%18)+18)%18<2)R(c,x,y-11,2,11,'#5a587c')}
else for(let k=0;k<19;k+=2){const v=hsh(x>>1,k,880)%8;R(c,x,y+k,2,2,z==='camp'?(v<2?'#6e5a4a':v<6?'#5c4a3e':'#4c3d35'):k<14&&snw(k)?(v<5?'#c4d0f0':'#dfe8ff'):v<3?'#4a4c58':v<6?'#3e404c':'#52505c')}
// asphalt with gravel shoulders; the last bit in the camp is dirt
const dirt=x<CMX+1840+((hsh(x>>4,7,908)%9)*12),Y=y+18;for(let k=0;k<44;k+=2){const v=hsh(x>>1,k,881)%14;let q;if(dirt)q=v<3?'#6a5646':v<10?'#584739':'#4b3c32';else if(k<6||k>=40)q=v<4?'#50525e':'#3f414e';else q=v===0?'#25273c':v===1?'#15162a':'#1b1c32';R(c,x,Y+k,2,2,q)}
if(!dirt){const s=((x%72)+72)%72;if(s<34)R(c,x,Y+23,2,1,'#e8c860');R(c,x,Y+7,2,1,'#c8cef0');R(c,x,Y+39,2,1,'#c8cef0');if(S>.4){if(snw(20)&&h(6)%3)R(c,x,Y+h(6)%4,2,2,'#b8c6ea');if(snw(42)&&h(7)%3)R(c,x,Y+41+h(7)%3,2,2,'#b8c6ea')}}
// the near side: a shoulder, then the slope falls away below the road
const N=Y+44;if(z==='gorge'){R(c,x,N,2,12,'#7a789c');R(c,x,N,2,2,'#b4b2d0');R(c,x,N+11,2,1,'#3c3a58');const q=(((x-NX0)%200)+200)%200;R(c,x,N+12,2,hi-N,'#2a3160');if(q<30)R(c,x,N+12,2,hi-N,q<6?'#8f8cb0':q>23?'#4c4a6c':'#6a688c');else{const a=(q-115)/85;R(c,x,N+12,2,Math.round(4+26*a*a),'#5a587c')}for(let k=0;k<5;k++)if(q>=30)R(c,x,N+44+k*18+h(k+9)%10,2,2,k%2?'#3a4478':'#232a56')}
else{for(let k=0;k<8;k+=2)R(c,x,N+k,2,2,snw(k+44)?(h(k+50)%4?'#b8c6ea':'#a3b2da'):z==='camp'?(h(k+51)%3?'#4b3c32':'#584739'):'#3a3c4a');R(c,x,N+8,2,hi-N-8,'#17242f');R(c,x,N+8,2,3,g2);for(let k=0;k<8;k++){const d=10+h(k+40)%150;R(c,x,N+d,2,1+k%2,snow&&d<60?'#8fa2cc':d<50?'#2c4650':'#1e303c')}}}
// tree tops on the slope below, low enough to leave the road free
for(let x=X0-40-((X0-40-NX0)%2);x<X1+40;x+=2){const u=x-NX0,z=mzAt(x)[2];if(u<0||z==='gorge')continue;if(u%34===0){const h=24+hsh(u,6,882)%20;pine(c,x+hsh(u,7,882)%14,gyA(x)+62+22+h+hsh(u,8,882)%16,h,'#1c3140','#142533',sn(x)>.5&&u%3===0)}}
// rails, posts, kilometre stones and signs
for(let x=X0-((X0-NX0)%4);x<X1;x+=4){const z=mzAt(x)[2],y=gyA(x);if(z!=='camp'&&z!=='gorge'){R(c,x,y+65,4,1,'#c4cae8');R(c,x,y+66,4,1,'#7a80a4');R(c,x,y+67,4,1,'#a0a6c8');if((x-NX0)%24===0)R(c,x,y+68,2,6,'#565c80')}if(z==='open'){R(c,x,y-9,4,1,'#c4cae8');R(c,x,y-8,4,1,'#7a80a4');R(c,x,y-7,4,1,'#a0a6c8');if((x-NX0)%24===0)R(c,x,y-6,2,8,'#565c80')}}
for(const q of wSigns())if(q.x>X0-60&&q.x<X1+60)wSign(c,q)}
//@ wSigns 1pr80na
const wSigns=()=>wSigns.L||(wSigns.L=[{u:14,k:'txt',a:'HUNTING CAMP',b:'2.6 KM',ar:1},{u:26,k:'lim',a:'80'},{u:196,k:'tri',a:'12%'},{u:292,k:'chev'},{u:318,k:'chev'},{u:452,k:'tri',a:'ROCKS'},{u:560,k:'txt',a:'HUNTING CAMP',b:'1.5 KM',ar:1},{u:640,k:'lim',a:'50'},{u:740,k:'lim',a:'80'},{u:806,k:'tri',a:'14%'},{u:878,k:'txt',a:'HURRICANE PASS',b:'ALT 1598 M'},{u:1000,k:'tri',a:'BOARS'},{u:1104,k:'chev'},{u:1220,k:'txt',a:'HUNTING CAMP',b:'NO TOURISTS',ar:1}].map(q=>({...q,x:MT1*T-q.u*T})));
//@ wSign 1bv0ugt
function wSign(c,s){const X=Math.round(s.x),G=gyA(s.x);if(s.k==='txt'){const w=Math.max(pfw(s.a),pfw(s.b))+(s.ar?28:14);R(c,X-(w>>1)+6,G-26,3,28,'#4a3a34');R(c,X+(w>>1)-9,G-26,3,28,'#4a3a34');R(c,X-(w>>1),G-50,w,26,'#241a18');R(c,X-(w>>1)+1,G-49,w-2,24,'#6a4a38');for(let y=G-46;y<G-26;y+=6)R(c,X-(w>>1)+1,y,w-2,1,'#573b2d');const o=X-(w>>1)+(s.ar?20:7);ptxt(c,s.a,o,G-45,'#fff0d0');ptxt(c,s.b,o,G-35,'#ffb060');if(s.ar){const x=X-(w>>1)+6;for(let i=0;i<5;i++)R(c,x+i,G-38-i,1,1+i*2,'#ffb060');R(c,x+5,G-39,7,3,'#ffb060')}}
else if(s.k==='lim'){R(c,X-1,G-32,2,34,'#8a92bc');disc(c,X,G-40,11,'#e02a3a');disc(c,X,G-40,8,'#ffffff');ptxt(c,s.a,X-(pfw(s.a)>>1),G-42,'#14141e')}
else if(s.k==='tri'){R(c,X-1,G-28,2,30,'#8a92bc');for(let i=0;i<20;i++){const w=i*.62;R(c,Math.round(X-w-2),G-48+i,Math.round(w*2+4),1,'#e02a3a');if(i>4&&i<17)R(c,Math.round(X-w+2),G-48+i,Math.max(1,Math.round(w*2-4)),1,'#ffffff')}R(c,X-1,G-41,2,6,'#14141e');R(c,X-1,G-34,2,2,'#14141e');const w=pfw(s.a)+6;R(c,X-(w>>1),G-26,w,10,'#ffffff');ptxt(c,s.a,X-(w>>1)+3,G-24,'#14141e')}
else{for(const k of [-1,0,1]){const x=X+k*22,y=gyA(x);R(c,x-1,y-10,2,12,'#8a92bc');R(c,x-8,y-26,16,17,'#14141e');for(let i=0;i<13;i++)R(c,x+2-(i<7?i:12-i),y-24+i,4,1,'#ffcc30')}}}
//@ waterfall 1gcwgir
function waterfall(x){const X=Math.round(x-camX),y=gyA(x)-camY,h=Math.round(wall(x))+3;for(let i=-7;i<8;i++){R(g,X+i,y-h+Math.abs(i>>1),1,h-Math.abs(i>>1),i%3?'#7ab0e0':'#a8d0f4');for(let k=0;k<4;k++){const u=((t*(1.3+(i&3)*.12)+k*.27+hsh(i+9,k,894)%100/100)%1);R(g,X+i,Math.round(y-h+u*(h-6)),1,6,'#eaf6ff')}}for(let i=0;i<7;i++)R(g,X-13+hsh(i+(t*9|0),1,895)%26,y-3-hsh(i+(t*9|0),2,895)%6,2,1,'#eaf6ff')}
