// How the guns look, and lasers. Keep the "//@" lines as they are.
//@ drawGrid 12hgl8y
function drawGrid(gr,x,y,s){for(let gy=0;gy<gr.length;gy++)for(let gx=6;gx<gr[gy].length;gx++){const ch=gr[gy][gx];if(ch!=='.')R(g,x+(gx-6)*s,y+gy*s,s,s,ACOL[ch])}}
//@ gunCanvas d58huu
function gunCanvas(gr){if(GCV.has(gr))return GCV.get(gr);const c=document.createElement('canvas');c.width=gr[0].length-6;c.height=gr.length;const x=c.getContext('2d');gr.forEach((row,y)=>[...row].forEach((ch,i)=>{if(i>=6&&ch!=='.')R(x,i-6,y,1,1,ACOL[ch])}));GCV.set(gr,c);return c}
//@ GUNART 1crtazz
const GUNART={pistol:{g:["AAAAAAAAAAA","ACBBZBZBBBA","AABBAAAAAAA",".ABA.DDDV..",".ABA.......",".AAA......."],gx:2,gy:3,m:[11,1],l:[8,3]},
revolver:{g:["..A.AAAAAAAAA",".AACBBBBBBBBA",".ABZEEZAAAAAA",".ABAEEADDDV..",".ABA.........","AABA........."],gx:2,gy:3,m:[13,1],l:[10,3]},
shotgun:{g:["........Z.Z.Z.Z........","AAA..AAAAAAAAAAAAAAAAAA","ABBAAABBBBBBCCCCCCCCCCA","ABBBBBBBZZBBAAAAAAAAAAA","AAAAAABAAAAAEBEBEBA....","......BA....AAAAAADDDV.","......AA..............."],gx:7,gy:4,f:[15,4],m:[23,2],l:[21,5]},
tesla:{g:["....AAAAAA.........","....ACBBDA.........","AA.AAAAAAAAAAAAAA..","ABAABBBTBTBTBBBBBAA","ABBBBBBTBTBTBBAAAA.","AAAAABAAAAAA.DDDV..",".....BA.AEA........",".....AA.AEA........","........AAA........"],gx:6,gy:5,f:[13,5],m:[19,3],l:[16,5]},
rifle:{g:[".....AAAAAAAAA...........",".....ACBBBBDA............","......AAAAAA..Z.Z.Z.Z.Z..","AAA.AAAAAAAAAAAAAAAAAAAAA","ABBABBBBBBBBBBBBBBBBBBBBA","ABBBBAABZBZZBZBAAAAAAAAA.","AAA..A..AAAAAA..DDDDV....",".........AEEA............",".........AEEA............",".........AAAA............"],gx:6,gy:6,f:[15,6],m:[25,4],l:[20,6]},
hunt:{g:["........AAAAAAAAAA...........","........ATBBBBBBTA...........",".........AA.AA.AA............",".HHA...AAAAAAAAAAAAAAAAAAAAAA","HIIHHHAABBBZZBBCCCCCCCCCCCCCA","HIIIIIHHAAAAAAHHHHHHHHH......","HIIHHIIH.AEA.HIIIIIIIH.......","HHH..HHA.AAA.AAAAAAAA........"],gx:8,gy:5,f:[17,5],m:[29,4],l:[19,6]},
knife:{g:["........CCC.","DDDDZCCCCCCC","DDDDZVVVVVV.","............"],gx:2,gy:2,m:[12,1]},
rod:{g:["AAAAAEEEEEEEEEEEE","...AA............"],gx:2,gy:1,m:[17,0]}};
//@ GUNART+1 9b9o1f
Object.assign(ACOL,{A:'#2e2e33',B:'#4c4c52',C:'#77777f',D:'#212126',E:'#6c6c74',Z:'#000000',V:'#8045ff',W:'#4200c7',T:'#38e8ff',H:'#4a2c20',I:'#8a5638'});
//@ GUNART+2 19uqjra
for(const id in GUNART){const W=WEAP[id];if(!W)continue;W.grid=GUNART[id].g.map(r=>'......'+r);const G=GUNART[id];W.grid.gun=G;if(W.muzzle)W.muzzle=G.m[0]-G.gx+(G.f?5:9)}
//@ GUNART+3 1u178zu
GFC.clear();
//@ LASERS p4crh9
const LASERS={lviolet:['#4200c7','#5500ff','#8c00ff','#8045ff','#bd2ded','#d072ed'],lred:['#7a0018','#c80028','#ff1838','#ff4058','#ff6a70','#ff9a90'],lcyan:['#005a8c','#0090d0','#00c8ff','#38e8ff','#80f0ff','#b8f8ff'],lamber:['#7a2a00','#c84a00','#ff7a10','#ff9a40','#ffb870','#ffd8a0'],lgreen:['#00602a','#00a040','#10e060','#48ff88','#90ffb0','#c0ffd0']};
//@ LASK 6rrm0s
const LASK=['violet','red','cyan','green','off'],LASL={violet:'V',red:'X',cyan:'T',green:'U'};
//@ LASK+1 1dixes1
ACOL.X='#ff2040';
//@ LASK+2 msfge
ACOL.U='#30ff70';
//@ laserOf 1h0zvv0
const laserOf=it=>it&&WEAP[it.id].mag?(attOf(it).laser||'off'):'off';
//@ gridFor 1exmrnf
function gridFor(it){if(!it)return HAND;const W=WEAP[it.id];if(W.isAmmo)return HAND;const G=W.grid.gun;if(!G||!W.mag)return W.grid;const a=attOf(it),lz=laserOf(it);if(!a.optic&&!a.muzzle&&!a.mag&&lz==='violet')return W.grid;
const key=[it.id,a.optic||'',a.muzzle||'',a.mag||'',lz].join('|');if(GFC.has(key))return GFC.get(key);const up=a.optic?3:0,dn=a.mag?2:0,w0=G.g[0].length,mz=a.muzzle==='sil'?6:a.muzzle==='comp'?3:0;
const rows=[];for(let i=0;i<up;i++)rows.push(Array(w0+mz).fill('.'));for(const r of G.g)rows.push([...r.padEnd(w0+mz,'.')]);for(let i=0;i<dn;i++)rows.push(Array(w0+mz).fill('.'));
const put=(x,y,art)=>art.forEach((r,j)=>[...r].forEach((ch,i)=>{if(ch!=='.'&&rows[y+j]&&x+i>=0&&x+i<w0+mz)rows[y+j][x+i]=ch}));
const m=[G.m[0]+mz,G.m[1]+up];if(a.muzzle==='sil')put(G.m[0]-1,m[1]-1,['AAAAAAA','DBBBBBD','AAAAAAA']);else if(a.muzzle==='comp')put(G.m[0]-1,m[1]-1,['AZAA','ABAC','AZAA']);
if(a.optic){let top=0;const cx=G.gx+(G.f?3:3);for(;top<rows.length&&(rows[top][cx]==='.'||rows[top][cx+2]==='.');top++);put(cx-2,Math.max(0,top-3),a.optic==='tele'?['AAAAAAAAA','ACBBBBBBT','.AA...AA.']:['AAAAAA','ACBBBT','..AA..'])}
if(a.mag){const f=G.f?G.f[0]-4:G.gx,y=up+(G.f?G.gy+1:G.g.length-1);put(f-1,y,['.AAAA.','AEEEEA','AEZZEA','.AAAA.'])}
if(lz!=='violet')for(const r of rows)for(let i=0;i<r.length;i++)if(r[i]==='V'){if(lz==='off'){r[i]='.';for(let k=1;k<4;k++)if(r[i-k]==='D')r[i-k]='.'}else r[i]=LASL[lz]}
const out=rows.map(r=>'......'+r.join(''));out.gun={gx:G.gx,gy:G.gy+up,f:G.f?[G.f[0],G.f[1]+up]:undefined,m,l:lz==='off'?undefined:[G.l[0],G.l[1]+up]};GFC.set(key,out);return out}
//@ drawLaser 6hgjk3
function drawLaser(o,a,key,max){const q=o.lzp;if(!q)return;const C=LASERS['l'+key],c=Math.cos(a),s=Math.sin(a);let d=0,hit=false;const D0=dzOf(o),LL=onLines()&&!o.sn&&!o.cg,body=(x,y)=>{for(const L of [COPS,CIV,CG])for(const b of L)if(b!==o&&!b.dead&&!b.gone&&!(LL&&offLine(D0,b))&&Math.abs(x-b.x)<6&&y+D0-(b.dz||0)<b.y&&y+D0-(b.dz||0)>b.y-(b.ko>0?13:32)&&(L===CG||palVis(b)))return true;return o!==pl&&!(LL&&Math.abs(D0-pl.dz)>LN)&&Math.abs(x-pl.x)<6&&y+D0-visDz(pl)<pl.y&&y+D0-visDz(pl)>pl.y-(pl.duck?24:32)&&!pl.plane};
const mine=o===pl&&pl.duck&&pl.dkT!=null,ig=mine?CVR.filter(v=>v.over).map(v=>v.o):null,cl=mine?coverList().filter(v=>!ig.includes(v.o)):null;if(mine&&crouchBlock(a,pl.y+gunAt(pl)[1],q.x,q.y))max=0;if(!inside&&boxSeg(o.x,q.y+D0,q.x,q.y+D0,D0))return;const DE=o===pl?D0:Math.max(0,dzOf(pl)),RL=Math.max(20,Math.abs(pl.x-q.x));
for(;d<max;d+=1){const x=q.x+c*d,y=q.y+s*d;if(!inside&&boxAt(x,y+D0,D0+(DE-D0)*Math.min(1,Math.abs(c*d)/RL))||d>3&&(tAt(x,y)===1&&!paveGap(x,y,D0)||!inside&&(body(x,y)||(mine?cl.some(v=>x>=v.x0&&x<=v.x1&&y>=v.by-v.h&&y<=v.by):CVR.length&&coverStops(x,y))))){hit=true;break}}if(!max){hit=true;max=300}
const x0=q.x-camX,y0=q.y+dzOf(o)-camY,fl=.85+.15*Math.sin(t*50+q.x);for(let i=1;i<d;i++){const k=i/max,ci=i<4?0:i<9?1:i<15?2:hsh(i-((t*60)|0),7)%5===0?3:k<.25?4:5;g.globalAlpha=(1-k*.75)*.8*fl;R(g,Math.round(x0+c*i),Math.round(y0+s*i),1,1,C[ci])}g.globalAlpha=1;
for(let i=0;i<d;i+=16)glow(x0+c*i,y0+s*i,7,C[3],.16*(1-i/max));glow(x0,y0,4,C[3],.55);if(hit){const x=x0+c*d,y=y0+s*d;glow(x,y,9,C[3],.8*fl);glow(x,y,3,'#ffffff',.9)}}
//@ myLaser kkr6vw
function myLaser(){const it=HB[sel],lz=laserOf(it);if(lz!=='off'&&!pl.plane&&!pl.car&&!pl.wk&&!pl.ej&&!pl.dr&&!pl.cover&&!noGun()&&!(pl.dying>0)&&!(pl.reloading>0)&&!pl.swim&&pl.lzp)drawLaser(pl,pl.ang,lz,300);}
//@ laserLights c91qtz
function laserLights(){myLaser();if(!inside)for(const L of [COPS,CG])for(const c of L)if(c.hostile&&!c.wk&&!c.dead&&!(c.ko>0)&&c.lzp&&Math.abs(c.x-pl.x)<VWz){if(!c.hu)drawLaser(c,c.ang,c.cg?'green':'red',c.sn?520:240);else if(c.aim>0)drawLaser(c,c.ang,'amber',620)}}
