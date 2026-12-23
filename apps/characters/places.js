// Where everybody stands: passers-by and guests per scene (crowd), shopkeepers, police, guards, the camp. Keep the "//@" lines as they are.
//@ SUR bcdosq
const SUR=['Dufour','Favre','Rochat','Mercier','Bonnet','Girard','Perret','Pictet','Calame','Lullin','Necker','Saussure','Tissot','Brunet','Chappuis','Morel','Vernet','Odier'];
//@ COPS aq76ah
const COPS=[...TOW.map(tx=>({sn:1,ox:(tx+1)*T+14,x:(tx+1)*T+14,y:(GY-5)*T,oy:(GY-5)*T,face:tx<160?1:-1,walk:0,ang:0,kick:0,ground:true,climb:false,vx:0,vy:0,hp:60,hostile:false,cd:1,dir:1,pause:0,dead:false,dt:0,hurt:0,lost:0,aim:0})),
...[60,160,250].map(tx=>({oy:GY*T,ox:tx*T+8,x:tx*T+8,y:GY*T,face:1,walk:0,ang:.35,kick:0,ground:true,climb:false,vx:0,vy:0,hp:50,hostile:false,cd:1,dir:1,pause:0,dead:false,dt:0,hurt:0,lost:0}))];
//@ COPS+1 et0cv0
{const gd=(x,fy,rng)=>COPS.push({pg:1,rng,oy:fy*T,ox:x*T+8,x:x*T+8,y:fy*T,face:x<232?1:-1,walk:0,ang:.35,kick:0,ground:true,climb:false,vx:0,vy:0,hp:50,hostile:false,cd:1,dir:1,pause:0,dead:false,dt:0,hurt:0,lost:0});
// the plaza of the Space Needle (street), then the deck at the top around the ladder
for(const [x,fy,r] of [[215,30,2*T],[219,30,3*T],[224,30,3*T],[229,30,2*T],[235,30,2*T],[240,30,3*T],[245,30,3*T],[249,30,2*T],[229,3,2*T],[235,3,2*T]])gd(x,fy,r);
const sn=(x,fy,f)=>COPS.push({sn:1,pg:1,ox:x*T+8,x:x*T+8,y:fy*T,oy:fy*T,face:f,walk:0,ang:f>0?0:Math.PI,kick:0,ground:true,climb:false,vx:0,vy:0,hp:60,hostile:false,cd:1,dir:1,pause:0,dead:false,dt:0,hurt:0,lost:0,aim:0});
sn(226,3,-1);sn(238,3,1)}
//@ VNAME 1c8t8m3
const VNAME={gunsmith:'Armurier',apothecary:'Apothicaire',grocer:'Primeur',engineer:'Ingénieur',smuggler:'Contrebandier'};
//@ CIV 14x17oc
const CIV=[];
//@ mkCiv 5405qt
function mkCiv(x,vendor,kind){const v={civ:1,x,ox:x,y:GY*T,oy:GY*T,face:Math.random()<.5?1:-1,walk:0,ang:0,kick:0,ground:true,climb:false,vx:0,vy:0,hp:30,dead:false,dt:0,hurt:0,ko:0,panic:0,pause:Math.random()*3,dir:Math.random()<.5?1:-1,spd:22+Math.random()*16,grid:null,vendor,kind,angry:0,n:vendor?VNAME[kind]+' '+pick(SUR):''};CIV.push(v);return v}
//@ mkCiv+1 7s79wn
{let k=0;for(const o of OBS)if(o.k==='stall')mkCiv((o.x0+o.x1)/2,1,['gunsmith','apothecary','grocer','engineer'][k++%4]);let n=0;for(let i=0;i<400&&n<34;i++){const x=(14+hsh(i,61)%282)*T+8;if(O(Math.floor(x/T),GY)!==STREET||OBS.some(o=>x>o.x0-8&&x<o.x1+8))continue;mkCiv(x,0);n++}}
//@ mkCiv+2 9ce4n2
{const S=i=>SEC[i].x0*T,mk=(s,x,a,z,lk,sd)=>{const v=mkCiv(S(s)+x*T,0);Object.assign(v,{sec:s,minX:S(s)+a*T,maxX:S(s)+z*T,lk,sd2:sd});return v},NTOP=['neon','vest','shirt'];
const crowd=(s,n,a,z,lk)=>{for(let i=0;i<n;i++)mk(s,a+(i+.5)*(z-a)/n+(hsh(i,s,98)%5)-2,a,z,lk&&lk(i),s*50+i)};
const punk=i=>({coat:i%3===0?1:0,top:NTOP[i%3],tc:['#1c1c26','#3a1c2c','#26203a','#2c2c2c'][i%4],neon:PAQC[i%6],vis:PAQC[(i+2)%6]}),rich=i=>({coat:1,top:'suit',tc:['#1a1c2c','#4a1a34','#20304a','#e8e4f0'][i%4],in:'#ffffff',neon:'#ffcf5a',hat:null}),calm=i=>({coat:0,top:'shirt',tc:['#e8e4f4','#c8d8f0','#f0d8e0'][i%3],tr:['#5a5f80','#d8d4e4'][i%2],neon:'#ffffff',hat:null});
crowd(3,16,8,205,punk);crowd(4,12,6,205,punk);crowd(5,7,6,205,punk);crowd(6,13,4,175,rich);crowd(7,13,5,322,i=>i%2?rich(i):null);crowd(8,12,5,178,i=>i%3?null:rich(i));crowd(9,7,8,250,calm);crowd(10,10,5,145,i=>i%2?rich(i):null);crowd(11,11,5,145,punk);crowd(14,12,5,145,i=>i%3?rich(i):null);crowd(15,11,5,145,i=>i%3?null:punk(i));crowd(16,8,5,145,i=>i%2?punk(i):null);crowd(17,6,6,124,i=>i%2?calm(i):null);crowd(18,6,6,124,i=>i%2?null:calm(i));crowd(19,5,6,124,i=>i%2?calm(i):null);crowd(20,14,6,250,i=>i%3?calm(i):rich(i));crowd(21,7,10,124,i=>i%2?calm(i):null);crowd(12,7,5,134,calm);crowd(13,11,5,61,i=>i%3?calm(i):rich(i));for(let i=0;i<3;i++){const v=mk(13,76+i*17,70+i*17,86+i*17,{top:'vest',neon:'#ffa83a',tc:'#2c3a5c',hat:'phones'},660+i);v.spd=18}
// police walk the wealthy streets, out of sight of the alleys; there are none at all in Les Pâquis, Rue de Berne or the Ruelle du Fond
for(const [s,x,r] of [[6,82,12],[7,82,8],[7,284,9],[8,140,11],[9,215,12],[10,88,14],[14,70,14],[15,70,12],[16,40,10]])COPS.push({sec:s,rng:r*T,oy:GY*T,ox:S(s)+x*T,x:S(s)+x*T,y:GY*T,face:1,walk:0,ang:.35,kick:0,ground:true,climb:false,vx:0,vy:0,hp:50,hostile:false,cd:1,dir:1,pause:0,dead:false,dt:0,hurt:0,lost:0});
// bouncers stand at the club doors; dancers, players and guests are inside
for(const b of B)if(b.x>=OW){const by=(b.top+b.sr[0])*T,seat=(lx,sd,o)=>({civ:1,x:b.x*T+lx,y:by,oy:by,face:sd%2?1:-1,walk:0,ang:0,kick:0,ground:true,climb:false,vx:0,vy:0,hp:30,dead:false,dt:0,hurt:0,ko:0,angry:0,sd:b.x+sd,...o});
if(b.club){const v=mk(b.x*T>=S(11)?11:b.x*T<S(4)?3:b.x*T<S(5)?4:5,0,0,1,{top:'suit',coat:1,tc:'#101018',in:'#2a2a34',neon:b.club.c,hat:null},b.x);v.x=v.ox=(b.x+b.d)*T-20;v.minX=v.x-1;v.maxX=v.x+1;v.spd=0;v.pause=1e9;b.folk=[];const W=b.w*T;const nd=clamp((W-128)/14|0,3,7);for(let i=0;i<nd;i++)b.folk.push(seat(66+i*(W-138)/(nd-1),i,{dance:1,lk:punk(b.x+i)}));b.folk.push(seat(W-42,7,{dance:1,face:-1,lk:{top:'neon',neon:b.club.c2,hat:'phones'}}))}
else if(b.gold){b.folk=[];for(let i=0;i<11;i++)b.folk.push(seat(40+i*42,i,{lk:rich(i)}))}
else if(b.n==='Gare Cornavin'){b.folk=[];for(let i=0;i<7;i++)b.folk.push(seat(60+i*52,i,{lk:i%2?rich(i):null}))}
else if(b.rs||b.hs&&b.hs.r===GOLD){b.folk=[];for(let i=0;i<3;i++)b.folk.push(seat(34+i*(b.w*T-70)/2.4,i,{lk:rich(i+b.x)}))}}
// things to hide behind
const door=x=>B.some(b=>b.x>=OW&&Math.abs((b.x+b.d)*T+8-x)<34),al=(s,x)=>[...(ALX[s]||[]),...(DNX[s]||[])].some(q=>Math.abs(q*T+8-x)<62),KS={13:['planter','kiosk','trunks'],3:['crates2','barrels','coalcart','sandbag','trunks','crate','barricade'],4:['barrels','crate','trunks','crates2','pipes'],5:['crates2','coalcart','barrels','boiler','crate'],6:['planter','bench','column','planter'],7:['mailbox','planter','bench','kiosk'],8:['planter','kiosk','bench','column'],9:['planter','planter','mailbox'],12:['planter','bench','mailbox','bench','kiosk'],10:['mailbox','planter','bench','kiosk'],11:['crates2','barrels','sandbag','crate','trunks'],14:['planter','bench','mailbox','kiosk','planter'],15:['mailbox','crate','bench','planter','trunks'],16:['crates2','coalcart','barrels','trunks','crate'],17:['planter','bench','trunks'],18:['planter','trunks','bench'],19:['planter','bench','barrels'],20:['planter','bench','kiosk','mailbox','planter'],21:['planter','bench','barrels']};
for(let s=3;s<22;s++){const K0=KS[s],z=s===13?SEC[s].x0+60:SEC[s].x1-(s<6?34:s===7?18:4);for(let x=SEC[s].x0+9,i=0;x<z;i++){const k=K0[hsh(i,s,99)%K0.length],[w,h,hp]=OK[k],px=Math.round(x*T+hsh(i,s,100)%30);if(!(door(px+w/2)||al(s,px+w/2)||s===8&&x>SEC[s].x0+46&&x<SEC[s].x0+152||s===6&&Math.abs(px-(SEC[6].x0+82)*T)<150||FIREB.some(f=>Math.abs(f.x-px-w/2)<w/2+16)))OBS.push({k,x0:px,x1:px+w,h,hp,max:hp,dz:11,sd:OBS.length*7+3});x+=s>5?17:12+hsh(i,s,101)%7}}
for(let i=OBS.length-1;i>=0;i--)if(OBS[i].x1>SEC[13].x0*T+60&&OBS[i].x0<SEC[13].x0*T+345)OBS.splice(i,1);for(let i=OBS.length-1;i>=0;i--)if(OBS[i].x1>294*T&&OBS[i].x0<305*T||OBS[i].x1>385*T&&OBS[i].x0<393*T||XC.some(q=>OBS[i].x1>q.cx-66&&OBS[i].x0<q.cx+66)||OBS[i].x1>HMX*T-20&&OBS[i].x0<(HMX+10)*T+12)OBS.splice(i,1);
// trash cans on the pavement of every city street, in the gaps between the other things
for(const s of [0,3,4,5,6,7,8,9,10,11,12,14,15,16,17,18,19,20,21]){const a=SEC[s].x0*T+150,z=(s===0?418*T:SEC[s].x1*T)-130;for(let x=a,i=0;x<z;i++){let ok=0;for(let q=0;q<300&&!ok;q+=6){const p=Math.round(x+q);if(p>z)break;if(s===0?!canPlace(p-3,p+17):door(p+7)||al(s,p+7)||OBS.some(o=>o.x1>p-20&&o.x0<p+34)||s===12&&Math.abs(p-AEP*T)<90||XC.some(q=>p+14>q.cx-70&&p<q.cx+70)||s===8&&p>(SEC[s].x0+46)*T&&p<(SEC[s].x0+152)*T||p+14>HMX*T-24&&p<(HMX+10)*T+16||FIREB.some(f=>Math.abs(f.x-p-7)<26)||GST.some(q=>p+14>q.x0-20&&p<q.x1+20)||TOWQ&&p+14>TOWQ.x0-20&&p<TOWQ.x1+20)continue;OBS.push({k:'can',x0:p,x1:p+14,h:23,hp:400,max:400,dz:11,sd:OBS.length*7+3});ok=1}x+=470+hsh(i,s,911)%160}}
}
//@ KEEP 1bxmyj
const KEEP=[];
//@ KEEP+1 11v7x6s
for(const b of B)for(const f of b.ctr||[]){f.kp={civ:1,x:f.x,y:f.y,face:-1,walk:0,ang:0,kick:0,ground:true,climb:false,vx:0,vy:0,hp:30,dead:false,dt:0,hurt:0,ko:0,angry:0,keeper:1,b};KEEP.push(f.kp)}
//@ KEEP+2 14zvmiz
// the people of the fishing village: tile, how far they walk (the king stood in this place before)
[[972,3],[975,4],[980,4],[984,3],[994,4],[1002,5],[1007,3]].forEach(([x,r],i)=>Object.assign(mkCiv(x*T+8,0),{sec:2,fl:i,minX:(x-r)*T,maxX:(x+r)*T,spd:14+i%3*5}));
//@ resetCiv xnhvkc
function resetCiv(v){for(let i=STN.length-1;i>=0;i--)if(STN[i].o===v)STN.splice(i,1);Object.assign(v,{x:v.ox,y:v.oy,hp:30,dead:false,dt:0,hurt:0,ko:0,panic:0,thud:0,slow:0,angry:0,flee:0,fgt:0,sc:null,cow:0,atk:null,kb:0})}
//@ resetCop 1ciipe9
function resetCop(c){c.vault=null;c.y=c.oy??GY*T;c.aim=0;for(let i=STN.length-1;i>=0;i--)if(STN[i].o===c)STN.splice(i,1);Object.assign(c,{slow:0,ko:0,thud:0,x:c.ox,hp:c.sn?60:50,hostile:false,dead:false,cd:1,hurt:0,lost:0,vx:0,dt:0})}
//@ CG 17xnus7
const CG=[],FB=[];
//@ resetCG 1vvpbos
function resetCG(c){Object.assign(c,{aim:0,mag:3,reloading:0,x:c.ox,y:c.hu?GY*T-GH(c.ox):c.oy,hp:c.mh||60,dead:false,dt:0,ko:0,thud:0,hurt:0,slow:0,hostile:false,cd:1+Math.random(),vx:0,kb:0});for(let i=STN.length-1;i>=0;i--)if(STN[i].o===c)STN.splice(i,1)}
//@ addOfficer u2fmu9
function addOfficer(c,i,o={}){const sw=heatLv()>=4&&!o.tk,y=streetY(c.x),k={rf:1,pc:c,sec:curSec===0?undefined:curSec,oy:y,ox:c.x,x:c.x-c.dir*(i?10:-3),y,face:c.dir,walk:0,ang:.35,kick:0,ground:true,climb:false,vx:0,vy:0,hp:sw?90:50,mh:sw?90:50,sw,hostile:!o.tk,cd:1.2+Math.random()*.6,dir:1,pause:0,dead:false,dt:0,hurt:0,lost:0,...o};k.wk=mkWalk(k,c,'out');COPS.push(k);return k}
//@ HUS e2wjgu
const HUS=[];
//@ HUS+1 ep4fil
{const mk=(x,o={})=>{const c=Object.assign({cg:1,hu:1,sec:23,ox:x,x,y:0,oy:0,face:-1,walk:0,ang:Math.PI-.35,kick:0,ground:true,climb:false,vx:0,vy:0,mh:210,hp:210,hostile:false,cd:1,dir:1,pause:Math.random()*3,dead:false,dt:0,hurt:0,lost:0,rng:30,dz:4+hsh(x,1,812)%11,mag:3,aim:0,minX:MT0*T+20,maxX:(MT0+121)*T,id:HUS.length},o);c.y=c.oy=GY*T-GH(x);CG.push(c);HUS.push(c)};
mk(CMX+440,{role:'trade',rng:0,face:1,dz:3});mk(CMX+742,{role:'game',rng:0,face:1,dz:3});mk(CMX+552,{rng:4,face:1,dz:2});mk(CMX+636,{rng:4,face:-1,dz:2});mk(CMX+150,{rng:50});mk(CMX+980,{rng:60});mk(CMX+1210,{rng:50});mk(CMX+1520,{rng:70});mk(CMX+300,{rng:40});
}
//@ LKCOP+1 1lw1gt6
CIV.forEach((v,i)=>{v.L=v.fl!==undefined?fisherLook(v.fl):Object.assign(mkLook(i+3),v.lk||{});v.hat=null});
//@ LKCOP+2 18zoykt
KEEP.forEach((v,i)=>{v.L=Object.assign(mkLook(i+200),{coat:0,top:['vest','suit','neon'][i%3]});v.hat=null});
