// The map as a grid of tiles: air, street, earth, water, ladders, the steps of the old town, the lake bed, the gorge. Keep the "//@" lines as they are.
//@ AIR oeub65
const AIR=0,EARTH=1,STREET=2,WATER=3,LADDER=4,DECK=5,QUAY=6,ROCK=7,TANK=8,PAL=9,SAND=10;
//@ om 1b7ippn
const om=new Uint8Array(MW*MH);
//@ O 1c8rn60
const O=(x,y)=>y<0?AIR:x<0||x>=MW||y>=MH?ROCK:om[y*MW+x];
//@ so 177vdpp
const so=(x,y,t)=>{if(x>=0&&y>=0&&x<MW&&y<MH)om[y*MW+x]=t};
//@ so+1 9si91a
for(let y=0;y<MH;y++)for(let x=0;x<MW;x++)om[y*MW+x]=y<GY?AIR:y===GY?STREET:y===MH-1?ROCK:EARTH;
//@ so+2 shgu6s
for(let x=0;x<=10;x++)for(let y=GY;y<GY+15;y++)so(x,y,y===GY&&x<10?DECK:y>=GY+13?WATER:AIR);
//@ so+3 1nyhc8c
for(let y=GY+1;y<GY+15;y++)so(11,y,QUAY);
//@ so+4 ywcfux
for(let y=GY+1;y<GY+15;y++){}
//@ LKS mzwjyi
const LKS=GY+5,LBED0=x=>x<480?LKS+6+(hsh(x>>2,1,77)%2):Math.min(MH-4,LKS+Math.round(6+15*Math.pow(Math.sin(Math.PI*(x-479.5)/481),.6)+(hsh(x,1,77)%3)-1));
//@ LBED lp2sqc
const LBED=x=>x<930||x>959?LBED0(x):x<948?Math.round(LBED0(930)+(LKS+3-LBED0(930))*(x-930)/18):x<952?LKS+2:x<955?LKS+1:x<957?GY+4:x<959?GY+2:GY+1;
//@ LBED+1 aoa48q
for(let x=LK0;x<=LK1;x++){const bd=LBED(x),rk=x>=955;for(let y=GY;y<MH-1;y++)so(x,y,y<Math.min(bd,LKS)?AIR:y<bd?WATER:rk?ROCK:y<bd+2?SAND:EARTH)}
//@ LBED+2 1g15fpu
for(let y=GY+1;y<MH-1;y++)so(960,y,ROCK);
//@ LBED+3 15abquw
for(let y=GY+1;y<MH-1;y++)so(419,y,QUAY);
//@ LBED+4 xi739u
for(let y=GY;y<LKS+3;y++)so(429,y,LADDER);
//@ LBED+5 t7d21r
for(const [a,b] of [[12,298]])for(let x=a;x<=b;x++)for(let y=GY+2;y<=GY+4;y++)so(x,y,AIR);
//@ LBED+6 yp8q2k
for(let x=11;x<=90;x++){for(let y=GY+7;y<=GY+9;y++)so(x,y,AIR);so(x,GY+10,WATER)}
//@ LBED+7 viy5v9
so(10,GY,DECK);
//@ LBED+8 1dbowr9
for(let y=GY+5;y<=GY+12;y++)so(10,y,LADDER);
//@ LBED+9 evmewh
for(let x=263;x<=266;x++)for(let y=GY+1;y<=GY+6;y++)so(x,y,TANK);
//@ LBED+10 1ro59pz
for(const [r,a,b] of [[25,214,250],[20,214,250],[15,218,246],[10,222,247]])for(let x=a;x<=b;x++)so(x,r,PAL);
//@ LBED+11 o0uxrn
for(const [x,rs] of [[214,[26,27,21,22,23,24]],[250,[26,27,21,22,23,24]],[218,[16,17]],[246,[16,17]],[222,[11,12]],[242,[11,12]]])for(const y of rs)so(x,y,PAL);
//@ LBED+12 13sz8jc
for(const [x,r0,r1] of [[244,25,29],[221,20,24],[240,15,19],[225,10,14],[214,12,19],[250,12,19]])for(let y=r0;y<=r1;y++)so(x,y,LADDER);
//@ HILL 1lm838p
const HILL=[[306,313,1],[314,321,2],[322,331,3],[332,345,4],[346,357,5],[358,367,4],[368,377,3],[378,385,2],[386,387,1]],WILDH=new Int8Array(MW);
//@ raise d40n4u
const raise=(x,h)=>{if(h<=0)return;for(let y=GY-h;y<=GY;y++)so(x,y,y===GY-h?STREET:EARTH)};
//@ raise+1 12szvsl
for(const [a,b,h] of HILL)for(let x=a;x<=b;x++)raise(x,h);
//@ PIT0 113cmts
const PIT0=1650,PITW=GY+7,HMX=SEC[3].x0+92,GRX=HMX*T+46,AX=HMX*T+126,QUAYS=[[4,211,230],[5,211,230],[7,326,334],[13,262,268]];
//@ PIT0+1 1dfa1w1
for(let x=PIT0;x<1700;x++)for(let y=GY;y<GY+10;y++)so(x,y,y===GY?DECK:y<PITW?AIR:WATER);
//@ PIT0+2 18tvymg
for(let y=GY+1;y<GY+10;y++)so(PIT0-1,y,QUAY);
//@ PIT0+3 1xz21zn
for(const [s,a,b] of QUAYS){const X=SEC[s].x0;for(let x=X+a;x<SEC[s].x1;x++)for(let y=GY;y<GY+8;y++)so(x,y,y===GY?(x<X+b?DECK:AIR):y<GY+3?AIR:WATER);for(let y=GY+1;y<GY+8;y++)so(X+a-1,y,QUAY);for(let y=GY;y<GY+6;y++)so(X+b,y,LADDER)}
//@ PIT0+4 utz3yn
{let ph=0;for(let x=1100;x<OW-1;x++){const u=x-1100,tg=clamp(Math.round(2.6+2.4*Math.sin(u/23)+1.4*Math.sin(u/9.3+1)),0,6)*Math.min(1,u/12);let h=Math.round(tg);h=clamp(h,ph-1,ph+1);WILDH[x]=h;raise(x,h);ph=h}}
//@ WTOP 1100ext
const WTOP=5,wvOff=wx=>2+Math.sin(wx*.031+t*.9)*.55+Math.sin(wx*.013-t*.6)*.35;
//@ AE0 47tn1o
const AE0=SEC[13].x0,AEH=(AE0+65)*T,AED=(AE0+88)*T,AEC=GY*T-150,AER=GY*T-170,AEP=(SEC[12].x0+98)*T+8;
