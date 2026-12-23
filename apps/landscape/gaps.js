// Loaded late: dark gaps between houses, and taking away what stands in front of a drive. Keep the "//@" lines as they are.
//@ placeObs f46pf9
function placeObs(){for(let i=OBS.length;i--;){const o=OBS[i];if(inGas((o.x0+o.x1)/2)||DRVD.some(d=>d.k!=='home'&&o.x1>d.x-46&&o.x0<d.x+46))OBS.splice(i,1)}for(let i=0;i<OBS.length;i++){const o=OBS[i],f=KTALL[o.k];if(f){const c=(o.x0+o.x1)/2;o.x0=Math.round(c-f[0]/2);o.x1=o.x0+f[0];o.h=f[1]}let s=KD[o.k][1];if(o.k==='kiosk'||o.k==='planter'||o.k==='trunks')s=hsh(i,o.x0|0,153)%2?'w':'k';o.side=s;o.dz=s==='w'?KD[o.k][0]:DZM-1}}
//@ NKD nkgcr7
const NKD=42,NOOK=[];
//@ NKD+1 138s314
{const sb=B.filter(b=>b.gy===GY).sort((a,b)=>a.x-b.x);for(let i=0;i+1<sb.length;i++){const a=sb[i],b=sb[i+1],x0=a.x+a.w,x1=b.x,w=x1-x0,s=secOf(x0*T+4),X=(x0+x1)*T/2;if(w<1||s===1||s===2||s===13||w>(s?3:12)||secOf(x1*T+4)!==s)continue;
if(ALE.some(e=>e.s===s&&Math.abs(e.x-X)<w*T/2+30)||XC.some(q=>q.s===s&&Math.abs(q.cx-X)<w*T/2+60)||DRVD.some(d=>d.s===s&&Math.abs(d.x-X)<50)||inGas(X)||s===0&&(x0<13||x1>298&&x0<396||x0>=206&&x1<=256))continue;
if(s){mTo(s>9?2:1);alley(x0,x1,GY,clamp(Math.min(GY-a.top,GY-b.top)*T-10,60,170));R(m,x0*T,GY*T-1,w*T,1,'#15131f');mTo(0)}NOOK.push({s,x:X,w:w*T,hw:Math.max(1,w*T/2-7),nk:1,d:'up'})}}
//@ PKSEW+2 5bezui
placeObs();
