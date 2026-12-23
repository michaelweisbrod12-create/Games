// The characters code of the game, taken out of geneva/index.html by apps/sync.mjs. Edit the pieces here; keep the "//@" lines as they are.
//@ SUR bcdosq
const SUR=['Dufour','Favre','Rochat','Mercier','Bonnet','Girard','Perret','Pictet','Calame','Lullin','Necker','Saussure','Tissot','Brunet','Chappuis','Morel','Vernet','Odier'];
//@ drawFolk 1eqsbld
function drawFolk(b){for(const v of b.folk){v.L=v.L||Object.assign(mkLook(v.sd),v.lk||{});if(v.dance){v.y=v.oy-Math.abs(Math.sin(t*5.2+v.sd))*3;if(((t*1.3+v.sd)%3)<.02)v.face*=-1;v.ang=v.face>0?Math.sin(t*5.2+v.sd)*.9:Math.PI-Math.sin(t*5.2+v.sd)*.9}drawCiv(v)}}
//@ COPS aq76ah
const COPS=[...TOW.map(tx=>({sn:1,ox:(tx+1)*T+14,x:(tx+1)*T+14,y:(GY-5)*T,oy:(GY-5)*T,face:tx<160?1:-1,walk:0,ang:0,kick:0,ground:true,climb:false,vx:0,vy:0,hp:60,hostile:false,cd:1,dir:1,pause:0,dead:false,dt:0,hurt:0,lost:0,aim:0})),
...[60,160,250].map(tx=>({oy:GY*T,ox:tx*T+8,x:tx*T+8,y:GY*T,face:1,walk:0,ang:.35,kick:0,ground:true,climb:false,vx:0,vy:0,hp:50,hostile:false,cd:1,dir:1,pause:0,dead:false,dt:0,hurt:0,lost:0}))];
//@ VNAME 1c8t8m3
const VNAME={gunsmith:'Armurier',apothecary:'Apothicaire',grocer:'Primeur',engineer:'Ingénieur',smuggler:'Contrebandier'};
//@ CIV 14x17oc
const CIV=[];
//@ mkCiv 5405qt
function mkCiv(x,vendor,kind){const v={civ:1,x,ox:x,y:GY*T,oy:GY*T,face:Math.random()<.5?1:-1,walk:0,ang:0,kick:0,ground:true,climb:false,vx:0,vy:0,hp:30,dead:false,dt:0,hurt:0,ko:0,panic:0,pause:Math.random()*3,dir:Math.random()<.5?1:-1,spd:22+Math.random()*16,grid:null,vendor,kind,angry:0,n:vendor?VNAME[kind]+' '+pick(SUR):''};CIV.push(v);return v}
//@ KEEP 1bxmyj
const KEEP=[];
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
//@ BEAST 1dk54cc
const BEAST={hare:1,fox:1,wolf:1,bear:1,hollow:1};
//@ drawBeast 1ow2rgr
function drawBeast(a){const D=a.dz,x=Math.round(a.x-camX),y=Math.round(a.y+D-camY),f=a.face,k=a.k,Q=GMK[k],w=a.walk*6.283/(k==='bear'?5.5:k==='hollow'?6:4),run=Math.abs(a.vx)>90,mv=Math.abs(a.vx)>6,ch=a.st==='charge',sl=Math.atan2(GH(a.x-9)-GH(a.x+9),18);if(a.hurt>0&&(t*24|0)%2)return;shad(x,y,Q.hw);g.save();g.translate(x,y);if(k!=='hollow'||a.dead)g.rotate(sl);g.scale(f,1);
const p=(px,py,w2,h,c)=>R(g,px,py,w2,h,c),b=run?Math.round(Math.sin(w*1.4)*2)-1:0,lg=(hx,L,ph,th,c,c2)=>{const s=mv?Math.sin(w*(run?1.4:1)+ph)*(run?L*.75:L*.28):0,u=mv?Math.max(0,Math.cos(w*(run?1.4:1)+ph))*(run?L*.4:1.5):0;seg(g,hx,-L+b,hx+s*.4-1,-L*.5+b*.5,th,c);seg(g,hx+s*.4-1,-L*.5+b*.5,hx+s,-1-u,Math.max(2,th-1),c);p(Math.round(hx+s)-1,Math.round(-2-u),th+1,2,c2)};
if(a.dead){const C={hare:['#8a7460','#a89078','#5f4e42'],fox:['#b45a2a','#d8804a','#f0dcc8'],wolf:['#3c4250','#5e6678','#262a36'],bear:['#46302a','#6a4a3c','#2a1c1a'],hollow:['#2a2c2a','#434a40','#161816']}[k],L=k==='hollow'?22:Q.hw,H=Math.round(k==='hollow'?9:Q.h*.5);
// lying on its side: a rounded body, legs stretched out, the head on the ground
for(const [q,l] of [[-.72,.62],[-.42,.7],[.42,.72],[.68,.6]]){const x0=L*q,n=k==='hollow'?14:Q.hw*l;seg(g,x0,-3,x0+n*.55,-2+(q>0?-1:0),k==='bear'?5:k==='hare'?1:2,C[2]);seg(g,x0+n*.55,-2,x0+n,-1,k==='bear'?4:k==='hare'?1:2,C[2])}
for(let i=-L;i<=L;i++){const u=i/L,w=Math.max(1,Math.round(H*Math.sqrt(Math.max(0,1-u*u*u*u))*(1-.16*Math.cos(u*2.4)*(u<0?1:.4)-(k==='hollow'?.25:0))));p(i,-w,1,w,C[0]);p(i,-w,1,Math.max(1,w>>2),C[1]);p(i,-Math.max(1,w>>3)-1,1,Math.max(1,w>>3)+1,C[2]);if(i%3===0)p(i,-w-1,2,1,i%2?C[1]:C[0]);if(hsh(i+40,1,1035)%3===0)p(i,-1-hsh(i+40,2,1035)%Math.max(2,w-1),1,2,i%2?C[1]:C[2])}
const X=L+Math.round(Q.hr*.7),r=Math.round(k==='hollow'?5:Q.hr*.8);if(k!=='hollow'){seg(g,L-3,-H*.55,X,-r,r,C[0]);disc(g,X,-r,r,C[0]);disc(g,X-1,-r-1,Math.max(1,r-2),C[1]);p(X+r-1,-r,Math.round(r*.9),Math.max(2,Math.round(r*.8)),k==='wolf'?'#8f96a8':k==='bear'?'#8a6650':C[1]);p(X+Math.round(r*1.8)-1,-r,2,2,'#101018');p(X-r+1,-r*2-1,Math.max(1,r>>1),Math.max(2,r>>1),C[2]);p(X+1,-r-1,2,1,'#101018');seg(g,-L+1,-H*.5,-L-Q.hw*.5,-2,k==='bear'?2:k==='fox'?4:3,k==='fox'?'#d8804a':C[0])}
else{p(X-4,-8,9,7,'#d8d0bc');p(X-4,-9,8,2,'#f0ead8');p(X+4,-5,7,4,'#cfc6b0');p(X,-6,3,3,'#14120e');for(const q of [-1,1]){seg(g,X-2,-8,X-10,-14+q*3,2,'#8a7a5c');seg(g,X-10,-14+q*3,X-18,-13+q*7,1,'#a89878');seg(g,X-8,-12+q*2,X-9,-20+q*3,1,'#a89878')}for(let i=0;i<8;i++)p(-18+i*5,-3,1,3+i%3,i%2?'#5a6a4a':'#43553a')}
p(-5,-1,14,1,'#7a1414');p(-2,-2,6,1,'#9a1c1c');g.restore();return}
if(k==='hare'){lg(-4,3,0,2,'#5f4e42','#d8c8b4');lg(3,3,2.6,2,'#5f4e42','#d8c8b4');p(-6,-7+b,9,5,'#8a7460');p(-5,-8+b,7,2,'#a89078');p(2,-9+b,5,5,'#8a7460');p(3,-14+b,1,6,'#a89078');p(5,-13+b,1,5,'#8a7460');p(5,-8+b,1,1,'#141018');p(6,-6+b,1,1,'#e8b0a8');p(-8,-6+b,2,2,'#f4ece0');p(-4,-3+b,6,1,'#d8c8b4')}
else if(k==='fox'){const tl=Math.sin(w*.7)*2;lg(-6,5,0,2,'#6a3420','#1c1418');lg(5,5,2.8,2,'#6a3420','#1c1418');p(-8,-11+b,15,5,'#b45a2a');p(-7,-12+b,13,2,'#d8804a');p(-5,-7+b,11,1,'#f0dcc8');seg(g,-8,-10+b,-15,-8+tl,4,'#b45a2a');seg(g,-15,-8+tl,-19,-7+tl,3,'#f0dcc8');p(6,-14+b,6,6,'#b45a2a');p(6,-15+b,5,2,'#d8804a');p(6,-17+b,2,3,'#1c1418');p(9,-17+b,2,3,'#d8804a');p(11,-11+b,4,2,'#f0dcc8');p(15,-11+b,1,1,'#141018');p(10,-12+b,1,1,'#141018');lg(-4,5,3.1,2,'#9a4a24','#1c1418');lg(3,5,5.9,2,'#9a4a24','#1c1418')}
else if(k==='wolf'){const C=['#3c4250','#5e6678','#262a36','#8f96a8'],lo=ch||a.st==='stalk'?3:0,tl=Math.sin(w*.6)*2,cr=!run&&a.st==='stalk'?2:0;lg(-9,9,0,3,C[2],'#1a1c26');lg(9,9,2.8,3,C[2],'#1a1c26');seg(g,-12,-15+b,-22,-13+tl+(run?-3:2),4,C[0]);seg(g,-20,-13+tl+(run?-3:2),-25,-11+tl+(run?-3:3),3,C[2]);
p(-13,-17+b+cr,17,8,C[0]);p(1,-19+b+cr,12,11,C[0]);p(-12,-18+b+cr,14,2,C[1]);p(2,-20+b+cr,10,2,C[1]);p(-9,-10+b+cr,10,1,C[3]);p(3,-9+b+cr,8,2,C[3]);for(let i=0;i<8;i++)p(-11+i*3,-19+b+cr-(i>4?2:0)-(i%2),2,2,i%3?C[1]:C[2]);for(let i=0;i<9;i++)p(-10+hsh(i,3,1031)%20,-15+b+cr+hsh(i,4,1031)%5,2,1,i%2?C[1]:C[2]);
const hy=b+lo+cr;p(9,-22+hy,7,8,C[0]);p(8,-23+hy,6,3,C[1]);p(13,-23+hy,8,7,C[0]);p(13,-24+hy,7,2,C[1]);p(12,-27+hy,3,4,C[0]);p(13,-26+hy,1,2,'#6a5058');p(17,-27+hy,3,4,C[1]);p(20,-21+hy,6,3,C[1]);p(25,-22+hy,2,2,'#101018');p(14,-17+hy,6,2,C[3]);p(18,-22+hy,2,1,'#ffc040');p(19,-22+hy,1,1,'#fff0a0');
if(ch){p(19,-18+hy,6,1,'#5a1420');p(18,-16+hy,7,2,C[2]);for(const q of [20,22,24])p(q,-18+hy,1,2,'#f4f0e4');p(21,-17+hy,1,1,'#f4f0e4');p(23,-17+hy,1,1,'#f4f0e4')}else p(19,-18+hy,6,1,C[2]);lg(-6,9,3.1,3,C[0],'#1a1c26');lg(6,9,5.9,3,C[0],'#1a1c26')}
else if(k==='bear'){const C=['#46302a','#6a4a3c','#2a1c1a','#8a6650'],hy=b+(ch?2:0);lg(-14,11,0,6,C[2],'#120c0c');lg(12,11,2.8,6,C[2],'#120c0c');
p(-21,-25+b,14,16,C[0]);p(-19,-27+b,14,3,C[1]);p(-12,-26+b,20,17,C[0]);p(-8,-29+b,20,5,C[0]);p(-6,-31+b,15,3,C[1]);p(4,-29+b,13,20,C[0]);p(-23,-22+b,3,4,C[2]);p(-16,-9+b,28,2,C[2]);
for(let i=0;i<26;i++){const X=-19+hsh(i,1,1032)%35,Y=-25+hsh(i,2,1032)%15;p(X,Y+b,1+i%2,3,i%3?C[1]:C[2])}for(let i=0;i<9;i++)p(-18+i*4,-28+b-(i>2&&i<7?3:0)-(i%2),3,2,i%2?C[3]:C[1]);
p(14,-28+hy,12,13,C[0]);p(14,-29+hy,10,3,C[1]);p(14,-32+hy,4,4,C[1]);p(15,-31+hy,2,2,C[2]);p(21,-32+hy,4,4,C[0]);p(25,-23+hy,7,6,C[3]);p(25,-23+hy,7,1,'#a8826a');p(30,-24+hy,3,3,'#120c0c');p(23,-25+hy,2,2,'#120a08');p(24,-25+hy,1,1,'#ffb040');
if(ch){p(24,-17+hy,8,3,'#5a1018');p(23,-14+hy,8,3,C[0]);p(23,-12+hy,7,1,C[2]);for(const q of [25,28,31])p(q,-17+hy,1,2,'#f4f0e4');for(const q of [26,29])p(q,-15+hy,1,1,'#f4f0e4');if((t*8|0)%2)p(32,-14+hy,1,2,'#c8d8e0')}else p(25,-18+hy,6,1,C[2]);
lg(-10,11,3.1,6,C[0],'#120c0c');lg(9,11,5.9,6,C[0],'#120c0c');for(const [q,ph] of [[9,5.9],[12,2.8]]){const s=mv?Math.sin(w*(run?1.4:1)+ph)*(run?8:3):0,u=mv?Math.max(0,Math.cos(w*(run?1.4:1)+ph))*(run?4:1.5):0;for(let i=0;i<3;i++)p(Math.round(q+s)+3+i,Math.round(-1-u),1,1,'#d8d0c0')}}
else{// the Hollow: a thin walking thing in bark and lichen with a deer's skull for a face
const C=['#22261f','#3a4234','#12140f','#5a6a4a'],ln=ch?9:3,br=Math.sin(t*2.1)*1,hipY=-25+b*.6,shX=ln*.7,shY=-45+b+(ch?5:0),hX=ln+2,hY=-53+b+(ch?9:0)+Math.round(br*.5);
const leg=(ph,c)=>{const s=mv?Math.sin(w+ph)*(run?14:7):ph?3:-3,u=mv?Math.max(0,Math.cos(w+ph))*(run?9:4):0;seg(g,0,hipY,s*.5+4,-13-u*.5,3,c);seg(g,s*.5+4,-13-u*.5,s,-1-u,2,c);p(Math.round(s)-1,Math.round(-2-u),5,2,C[2])},arm=(ph,c)=>{const s=mv?Math.sin(w+ph)*(run?8:4):ph?2:-1,ex=ch?17+s*.6:shX+3+s,ey=ch?-30+s*.5:-17+s*.3;seg(g,shX,shY+2,(shX+ex)/2+(ch?2:-3),(shY+ey)/2+3,2,c);seg(g,(shX+ex)/2+(ch?2:-3),(shY+ey)/2+3,ex,ey,2,c);for(let i=0;i<3;i++)seg(g,ex,ey,ex+(ch?6:1+i),ey+(ch?-3+i*3:6),1,'#c8c0a8')};
arm(3.1,C[2]);leg(3.1,C[2]);seg(g,0,hipY,shX,shY,7,C[0]);seg(g,-2,hipY,shX-2,shY,2,C[1]);for(let i=0;i<5;i++){const u=i/5;p(Math.round(shX*(1-u))-1,Math.round(shY+4+(hipY-shY)*u*.7),6,1,i%2?C[1]:'#4c5444')}p(-4,hipY-2,8,5,C[0]);
for(let i=0;i<9;i++){const u=i/8,X=Math.round(shX*(1-u))-3-(i%3),Y=Math.round(shY+(hipY-shY)*u),l=5+(hsh(i,1,1033)%7);p(X,Y,1,l+Math.round(Math.sin(t*2+i)),i%2?C[3]:'#43553a')}
p(shX-5,shY-3,12,6,C[0]);p(shX-5,shY-4,11,2,C[3]);seg(g,shX,shY-2,hX,hY+4,4,C[0]);
p(hX-4,hY-4,9,7,'#d8d0bc');p(hX-4,hY-5,8,2,'#f0ead8');p(hX+4,hY-1,7,4,'#cfc6b0');p(hX+4,hY-1,7,1,'#e8e0cc');p(hX+10,hY,1,2,'#3a342c');p(hX-1,hY-2,4,3,'#14120e');p(hX+1,hY-2,2,2,'#58f0ff');p(hX+2,hY-2,1,1,'#e8ffff');p(hX+3,hY+3,8,1,'#8a806c');if(ch)p(hX+2,hY+4,8,2,'#b8ae98');for(let i=0;i<4;i++)p(hX+4+i*2,hY+3,1,ch?1:1,'#f4f0e4');
for(const s of [0,1]){const o=s?3:-2,q=s?1:-1;seg(g,hX+o,hY-5,hX+o+q*7,hY-14,2,'#8a7a5c');seg(g,hX+o+q*7,hY-14,hX+o+q*5,hY-24,1,'#a89878');seg(g,hX+o+q*7,hY-14,hX+o+q*13,hY-19,1,'#a89878');seg(g,hX+o+q*4,hY-10,hX+o+q*10,hY-9,1,'#a89878');seg(g,hX+o+q*6,hY-19,hX+o+q*1,hY-23,1,'#a89878');p(hX+o+q*5,hY-25,1,2,'#58f0ff');p(hX+o+q*13,hY-20,1,2,'#58f0ff')}
leg(0,C[0]);arm(0,C[1])}
g.restore()}
//@ FACEG 1ui79n2
const FACEG=["","","","","...iiiiiii...","...iiiiiii...","...isswesin..","...iiiweiin..","....iiiiijn..","....npiijn...",".....nnnn...."].map(r=>r.padEnd(13,'.'));
//@ HAIRG n5zl7u
const HAIRG={messy:[".....oo.oooo.","..ooomlommllo","..omllllllmo.",".ommmllmlmllo",".ollllmmllolo",".omlmllmmo.o.","..olsm.......","..ol.........","..oo........."],
mohawk:["....llllll...","...llmmmmll..","....lmmmml...","....ooooo....","...osssssn...","..oss........","...s.........","...s........."],
long:["....oooooo...","..oommmmmmo..",".omlllllllmo.",".omlllllllmo.",".omlmmmmllmo.",".omlm...mmo..",".omlo....o...",".omlo........",".omlo........",".omlo........",".ommo........","..oo........."],
buzz:["","","...ooooooo...","..ommmmmmmo..","..ommmmmmmo..","..omm....o...","..om.........","...o........."],
bob:["","...ooooooo...","..olllllllo..",".olllllllllo.",".ollmllllmlo.",".ollm....lo..",".ollo....o...",".ollo........",".ommo........","..oo........."],
bun:["..ooo........",".olllo.......",".ollmoooooo..","..oolllllllo.","..olllllllmo.","..olmm...mo..","..olo........","..oo........."],
swept:["","....ooooooo..","..oollllllloo",".olllllmmmlo.",".ollmmmmmoo..","..olm........","..oo.........","..o.........."],
bald:["","","....ooooo....","...isssssi...","...iiiiiii..."]};
//@ HATG 1dm6w30
const HATG={visor:["","","","","","","..KVVVVVVV...","..KKVVVVVK..."],phones:["","","....KKKKK....","","","..GG.........","..GVG........","..GVG........","..GG........."],
hood:["...KKKKKKK...","..KAAAAAAAK..",".KAAABBBAAAK.",".KAABBAAAAAK.",".KABBAKKKKK..",".KABAK.......",".KABAK.......",".KABAK.......",".KAABK.......",".KKAABK......","..KAAAAK....."],
cap:["","...KKKKKK....","..KAAAABBK...",".KAAAAAABBK..",".KAAAAAAAAKKK",".KVVVVVVVVKKK"],
beanie:["","...KKKKKK....","..KABABABK...",".KABABABABK..",".KABABABABK..",".KBBBBBBBBK.."],
helm:["....KKKKKK...","..KKBBBBAAK..",".KBBAAAAAACK.",".KBAAAAAAACK.",".KAAAAAAAACCK",".KAAKKKKKKKKK",".KAAKVVVVVVVK",".KCAKKKKKKKK.","..KCA.....K..","...KK....K..."],
full:["...KKKKKKK...",".KKBBBBAAAK..",".KBBAAAAAACK.","KBBAAAAAAACCK","KBAAKKKKKKKKK","KAAKVVVVVVVVK","KAAKVVVVVVVK.","KCAAKKKKKKKK.",".KCAAGAGACK..","..KKCCCCCK...","....KKKK....."],
crest:["..GGGGGGG....",".GGKKKKKKK...",".GKBBBBAAAK..",".KBBAAAAAACK.",".KBAAAAAAACCK",".KAAKKKKKKKKK",".KAKVVVVVVVK.",".KAAKKKKKKK..","..KCAAGACK...","...KKCCCK...."],
crown:["....Y.Y.Y....","...YYYYYYY...","...YrYrYrY..."],
wraith:["aaaabbaaaaaaba...","...aaabbbbbbaba..","....ababbbbbbba..",".....abbaaaaaaaa.",".....babbcdeefaaa","....aabbaaagaaaaa",".....abaaaaaaaaa.","....aaaaaaaaaa...",".....aaaaaaaa...."]};
//@ WRPAL 630gpm
const WRPAL={a:'#000000',b:'#2b2b2b',c:'#787878',d:'#959595',e:'#a6a6a6',f:'#868686',g:'#24222e'};
//@ TORG 1nv1xsc
const TORG={shirt:["..LLLLLL..",".LLLLLLLL.",".LLLLLLLL.","KLLLLLLLMK","KLMLLLLLMK","KLLLLLMLMK","KMLLLLLMDK","KMMLLLLMDK","KDMMLMMDDK","KYDYDYDDYK"],
jacket:["..LLWWLL..",".LLLWWLLL.",".LLLWWLLL.","KLLMWWMLLK","KLLMWWMLLK","KLLMWWMLMK","KMLMWWMLDK","KMLMWWMLDK","KDMDDDDMDK","KYDYDYDDYK"],
neon:["..LLLLLL..",".LLNLLNLL.",".LLNLLNLL.","KLLNLLNLMK","KLLLNNLLMK","KLLLLLMLMK","KMLLLLLMDK","KNNNNNNNNK","KDMMLMMDDK","KYDYDYDDYK"],
vest:["..DLLLLD..",".WDLLLLDW.",".WDLLLLDW.","KWDNLLNDWK","KWDLLLLDWK","KWDLLLLDMK","KMDNLLNDDK","KMDLLLLDDK","KDMMLMMDDK","KYDYDYDDYK"],
suit:["..LWWWWL..",".LLLWNLLL.",".LLLWNLLL.","KLLLLNLLMK","KLLMLLLLMK","KLLLLLMLMK","KMLLLLLMDK","KMMLLLLMDK","KDMMLMMDDK","KDDDDDDDDK"]};
//@ PLG q5jb50
const PLG=["...j.........","..jlj......hj","..jjj......joj","...j.j.....jjj",".....tttttt",".....tvtwtvt",".....wwwtwwt",".....ttttttt",".....twwtwwt",".....ttwtwtt",".....tttttt"];
//@ PLG2 10q1llp
const PLG2=["..jjj......jjj",".jjljj....jjlj",".jjjjj....jjjj","..jjtttttttjj",".....tNNtNNt",".....ttttttt",".....wwwNwww",".....ttttttt",".....twwNwwt",".....ttNNNtt",".....ttttttt"];
//@ WTOR 1yek5tn
const WTOR=["..aaaadcaeacaada.","....aaaceabadeda.","..aaabbcebacbca..","...aacbdcbabbba..","....adcaaabaaaaa.","...aaddbbbabbbba.","...aacbaaaeaaaba.","....abbaeaaaeaba.","....abbaaaaaaaba.","....aabafcacfaba.",".....aaaaaaaaaa.."];
//@ WTPAL 17v3ez5
const WTPAL={a:'#000000',b:'#2b2b2b',c:'#232323',d:'#272727',e:'#adadad',f:'#4b4a4b'};
//@ HAIRC 1h0j3co
const HAIRC={brown:['#391e0b','#4c2d17','#613d24'],black:['#0c0a12','#1c1a26','#2c2a3a'],blond:['#7a5a20','#b8903a','#dcb860'],silver:['#4a5060','#8a92a4','#bcc4d4'],red:['#4a1408','#8a2c14','#b84a24'],
pink:['#5a0f3c','#c8267c','#ff5cae'],cyan:['#0a3c50','#148cb0','#3ce0f0'],violet:['#2a1058','#6a2cd0','#a064ff'],green:['#0c4028','#1c9c54','#54f08c']};
//@ SKINC c6edjj
const SKINC=[['#c99a7b','#e0ac89','#d18469','#bc775e','#443226'],['#dcb69a','#f0d0b0','#e09a80','#c88468','#5a4030'],['#a87850','#c8946a','#b87048','#985838','#3a2618'],['#845434','#a06a44','#8c5030','#6c3c24','#2c1a10'],['#50301c','#6a4228','#5c3420','#44241a','#1c100a']];
//@ lk 73mbvv
const lk=o=>Object.assign({hs:'messy',hc:'brown',sk:0,top:'shirt',tc:'#656565',in:'#c8ccd8',neon:'#8045ff',tr:'#2b2b2b',ol:'#00002e',shoe:'#a6a6a6',hat:null,hatc:'#3a3f52',vis:'#38e8ff',bare:0,coat:0,arm:{}},o);
//@ TIER 13ljkg3
const TIER={scrap:{K:'#1c1410',C:'#3a2a20',A:'#5e4632',B:'#7a5e44',V:'#ffb040',G:'#8a8078',j:'#3a2e26',l:'#1c1612',t:'#6a5038',w:'#54402e',v:'#8a8078',N:'#ffb040'},
bronze:{K:'#2a120a',C:'#7a3a24',A:'#b86144',B:'#d88460',V:'#ffd070',G:'#a3340f',j:'#7a3a24',l:'#272527',t:'#b86144',w:'#ba4923',v:'#a3340f',N:'#ffd070'},
steel:{K:'#22242a',C:'#6a6e78',A:'#adadad',B:'#d4d6dc',V:'#9ae8ff',G:'#8b8b8b',j:'#7a3a24',l:'#272527',t:'#adadad',w:'#9b9b9b',v:'#8b8b8b',N:'#9ae8ff'},
carbon:{K:'#05070c',C:'#141a24',A:'#232c3a',B:'#3a4860',V:'#20e8ff',G:'#20e8ff',j:'#1a222e',l:'#20e8ff',t:'#28323f',w:'#1a222c',v:'#20e8ff',N:'#20e8ff'},
titan:{K:'#10081e',C:'#3a2c5c',A:'#5c4a8a',B:'#8c78c4',V:'#ff4cf0',G:'#c050ff',j:'#3e2e66',l:'#ff4cf0',t:'#64529a',w:'#4a3a78',v:'#c050ff',N:'#ff4cf0'}};
//@ PCACHE nysj9u
const PCACHE=new Map(),memo=(k,f)=>{let v=PCACHE.get(k);if(!v){v=f();PCACHE.set(k,v)}return v};
//@ hatPal 3lmsao
const hatPal=(col,vis)=>({K:shade(col,-46),C:shade(col,-22),A:col,B:shade(col,26),V:vis,G:vis,Y:'#e8c050',r:'#ff3060'});
//@ headPart 1vdawp8
function headPart(L){const a=L.arm.head,k='h'+[L.hs,L.hc,L.sk,L.hat,L.hatc,L.vis,L.eye||'',a||'',L.face||''].join('|');return memo(k,()=>{const c=document.createElement('canvas');c.width=20;c.height=14;const x=c.getContext('2d'),S=SKINC[L.sk],H=HAIRC[L.hc]||HAIRC.brown;
const pal={s:S[0],i:S[1],j:S[2],p:S[3],n:S[4],w:'#e6ebd6',e:L.eye||'#24222e',o:H[0],m:H[1],l:H[2]};
if(a==='wraith'){x.drawImage(pxPart(FACEG,pal),3,2);x.drawImage(pxPart(HATG.wraith,WRPAL),0,2);return c}
x.drawImage(pxPart(FACEG,pal),3,3);const covered=L.hat==='hood'||L.hat==='helm'||L.hat==='full'||L.hat==='crest'||a;
if(L.face==='beard'){R(x,8,11,5,2,H[1]);R(x,10,11,2,1,S[3])}else if(L.face==='stache')R(x,9,11,4,1,H[1]);
if(!covered){const hr=HAIRG[L.hs];if(L.hat==='cap'||L.hat==='beanie'){if(hr.slice(5).join(''))x.drawImage(pxPart(hr.map((r,i)=>i<5?'':r),pal),3,3)}else x.drawImage(pxPart(hr,pal),3,3)}
if(a){const T0=TIER[a],g2={scrap:'cap',bronze:'helm',steel:'helm',carbon:'full',titan:'crest'}[a];x.drawImage(pxPart(HATG[g2],T0),3,3)}
else if(L.hat)x.drawImage(pxPart(HATG[L.hat],hatPal(L.hatc,L.vis)),3,3);return c})}
//@ torsoPart gs52y3
function torsoPart(L){const a=L.arm.chest,k='t'+[L.top,L.tc,L.in,L.neon,a||''].join('|');return memo(k,()=>{const c=document.createElement('canvas');c.width=20;c.height=14;const x=c.getContext('2d');
if(a==='wraith'){x.drawImage(pxPart(WTOR,WTPAL),0,2);return c}
const pal={L:L.tc,M:shade(L.tc,-9),D:shade(L.tc,-24),K:shade(L.tc,-44),W:L.in,N:L.neon,Y:'#6a6020'};x.drawImage(pxPart(TORG[L.top],pal),5,2);
if(a)x.drawImage(pxPart(a==='titan'||a==='carbon'?PLG2:PLG,TIER[a]),2,0);return c})}
//@ TOPS 5a0hll
const TOPS=['shirt','jacket','neon','vest','suit'],TOPN=['SWEATER','JACKET','NEON SUIT','TECH VEST','SUIT'],TOPC=['#656565','#2a2e3a','#3a2a5a','#1e4a5a','#5a1e3a','#7a2a1e','#6a5a2a','#20382e','#a8acb8'];
//@ TRSC jvh80
const TRSC=['#2b2b2b','#1e2440','#3a2a44','#2a3a34','#4a3a2a','#5a5c68'],SHOEC=['#a6a6a6','#3a3a42','#ff3d7a','#38e8ff','#c8a030'],HATL=[null,'cap','beanie','hood','visor','phones'],HATLN=['NONE','CAP','BEANIE','HOOD','VISOR','HEADSET'];
//@ HAIRL 1k34050
const HAIRL=Object.keys(HAIRG),HAIRCL=Object.keys(HAIRC),NEONC=['#8045ff','#38e8ff','#ff3d9a','#54f08c','#ffb040','#ff3040'],FACEL=['NONE','STUBBLE','BEARD'];
//@ LOOK cpeluu
let LOOK={top:0,tc:0,coat:0,tr:0,shoe:0,hat:0,neon:0,sk:0,hs:0,hc:0,eye:0,face:0};
//@ buildLook zunubc
function buildLook(){const L=LOOK;MYL=lk({top:TOPS[L.top],tc:TOPC[L.tc],coat:L.coat,tr:TRSC[L.tr],ol:L.tr?shade(TRSC[L.tr],-34):'#00002e',shoe:SHOEC[L.shoe],hat:HATL[L.hat],hatc:shade(TOPC[L.tc],L.tc===8?-90:10),vis:NEONC[L.neon],neon:NEONC[L.neon],sk:L.sk,hs:HAIRL[L.hs],hc:HAIRCL[L.hc],eye:['#24222e','#2a5ab0','#2a7a4a','#c02040','#20e8ff'][L.eye],face:[null,'stache','beard'][L.face],arm:GEAR})}
//@ mkLook 9mghx6
function mkLook(i){const h=k=>hsh(i,k,91),hat=[null,null,null,null,'cap','beanie','hood','visor','phones',null][h(1)%10],nc=NEONC[h(2)%6];return lk({top:TOPS[h(3)%5],tc:TOPC[1+h(4)%8],coat:h(5)%5===0?1:0,tr:TRSC[h(6)%6],ol:'#0c0a1c',shoe:SHOEC[h(7)%5],hat,hatc:TOPC[1+h(8)%7],vis:nc,neon:nc,sk:h(9)%5,hs:HAIRL[h(10)%HAIRL.length],hc:HAIRCL[h(11)%HAIRCL.length],face:h(12)%6===0?'beard':h(12)%6===1?'stache':null,bare:h(13)%6===0?1:0,in:['#c8ccd8','#1a1c26',nc][h(14)%3]})}
//@ LKCOP 1kg2ewx
const LKCOP=lk({top:'vest',tc:'#1c2848',in:'#3a5aa0',neon:'#38a0ff',tr:'#141a2c',ol:'#05060e',shoe:'#3a3f52',hat:'helm',hatc:'#26345c',vis:'#ff3050'}),LKSN=lk({top:'vest',tc:'#2a3238',in:'#4a5a5a',neon:'#ff3040',tr:'#1c2226',ol:'#05060e',shoe:'#3a3f42',hat:'hood',hatc:'#323c42',coat:1}),
LKPG=lk({top:'suit',tc:'#7a1424',in:'#e8c050',neon:'#ffd040',tr:'#1c1420',ol:'#0a0408',shoe:'#c8a030',hat:'full',hatc:'#8a1c2c',vis:'#ffd040',coat:1}),LKCG=lk({top:'neon',tc:'#1c3a2c',neon:'#50ff90',tr:'#18241e',ol:'#040a06',shoe:'#4a5a50',hat:'crest',hatc:'#24503a',vis:'#50ff90'}),
LKKING=lk({top:'suit',tc:'#4a1a6a',in:'#e8c050',neon:'#ff40c0',tr:'#241030',ol:'#0c0414',shoe:'#e8c050',hat:'crown',hs:'long',hc:'silver',face:'beard',coat:1});
//@ LKSW t2k9a8
const LKSW=lk({top:'vest',tc:'#14161e',in:'#2a2e3c',neon:'#ff3040',tr:'#0e1016',ol:'#020206',shoe:'#23262e',hat:'full',hatc:'#1c202c',vis:'#ff3040'});
//@ copLook 1vaxvrr
const copLook=c=>c.hu?c.lk||(c.lk=hunterLook(c.id)):c.sw?LKSW:c.cg?LKCG:c.sn?(c.pg?LKPG:LKSN):c.pg?LKPG:LKCOP;
//@ drawCop lrqv31
function drawCop(c){const sx=Math.round(c.x-camX),sy=Math.round(c.y-camY),L=copLook(c);
if(c.dead){const a=c.dt>26?Math.max(0,(30-c.dt)/4):1;bloodPool(c,c.dt,a);drawRig(c,L,{noArm:1,a});thudCheck(c,c.dt,.4);return}
if(c.hurt>0&&(t*24|0)%2){easePose(c);return}drawRig(c,L,{gun:c.tk||c.back||c.wk||c.brw>t||c.atk||pl.detained===c?null:gunSpec(c.grid||WEAP.pistol.grid)});if(c.ko>0){thudCheck(c,2-c.ko,.3);stars(c);return}
if(c.hostile){R(g,sx,sy-46,2,5,'#ff3030');R(g,sx,sy-40,2,2,'#ff3030')}{const mh=c.mh||(c.sn?60:50);if(c.hp<mh){R(g,sx-8,sy-50,16,2,'#3a1010');R(g,sx-8,sy-50,Math.round(16*Math.max(0,c.hp)/mh),2,'#e03030')}}}
//@ drawCiv 1h2v7dk
function drawCiv(v){if(v.dead){const a=v.dt>26?Math.max(0,(30-v.dt)/4):1;bloodPool(v,v.dt,a);drawRig(v,v.L,{noArm:1,a});thudCheck(v,v.dt,.4);return}if(v.hurt>0&&(t*24|0)%2){easePose(v);return}drawRig(v,v.L);if(v.ko>0)stars(v)}
//@ ARMT bgx9zc
const ARMT=['scrap','bronze','steel','carbon','titan','wraith'],ARMS=['head','chest','legs','boots'],ARMN={scrap:'Scrap',bronze:'Bronze',steel:'Steel',carbon:'Carbon',titan:'Titan',wraith:'Blackout'},ARMP={head:'Helmet',chest:'Chestplate',legs:'Legplates',boots:'Boots'};
//@ ARMD 1gob1zj
const ARMD={scrap:.15,bronze:.26,steel:.38,carbon:.48,titan:.6,wraith:.78},ARMW={head:.25,chest:.4,legs:.2,boots:.15},ARMG={scrap:20,bronze:60,steel:140,carbon:380},ARMF={head:1,chest:1.6,legs:1.2,boots:.8},ARMCOL={scrap:'#ffb040',bronze:'#d88460',steel:'#d4d6dc',carbon:'#20e8ff',titan:'#ff4cf0',wraith:'#a66bff'};
//@ armPrice ejbevk
const armPrice=(a,s)=>Math.round(ARMG[a]*ARMF[s]/5)*5,armName=(a,s)=>ARMN[a]+' '+ARMP[s];
//@ OWNA laekpa
const OWNA=new Set();
//@ saveArm z92dlo
function saveArm(){try{localStorage.setItem('geneva_armor',JSON.stringify({own:[...OWNA],on:GEAR}))}catch(e){}}
//@ armorDef jwsv6j
function armorDef(){let d=0;for(const s of ARMS)if(GEAR[s])d+=ARMD[GEAR[s]]*ARMW[s];if(GEAR.head&&ARMS.every(s=>GEAR[s]===GEAR.head))d+=.04;return d}
//@ LEGG vm6fab
const LEGG=["KKKKKKKKKK","KBBAAAAAAK","KAAACCAAAK","KBAK..KBAK","KVAK..KVAK","KAAK..KAAK","KAAK..KAAK","KACK..KACK","KKKK..KKKK"],BOOTG=["KKKK..KKKK..","KBAK..KBAK..","KVAK..KVAK..","KAAK..KAAK..","KAAAK.KAAAK.","KAAAAKKAAAAK","KCCCCKKCCCCK","KKKKKKKKKKKK"];
//@ WPAL2 1asek35
const WPAL2={K:'#000000',C:'#1c1c1c',A:'#2b2b2b',B:'#4b4a4b',V:'#8b8b8b'};
//@ armIcon 1wax1p
const armIcon=(a,s)=>memo('ic'+a+s,()=>{const T0=TIER[a],src=s==='head'?(a==='wraith'?pxPart(HATG.wraith,WRPAL):pxPart(HATG[{scrap:'cap',bronze:'helm',steel:'helm',carbon:'full',titan:'crest'}[a]],T0)):s==='chest'?(a==='wraith'?pxPart(WTOR,WTPAL):pxPart(a==='titan'||a==='carbon'?PLG2:PLG,T0)):pxPart(s==='legs'?LEGG:BOOTG,a==='wraith'?WPAL2:T0);
const c=document.createElement('canvas');c.width=src.width+2;c.height=src.height+2;const x=c.getContext('2d'),sil=document.createElement('canvas');sil.width=src.width;sil.height=src.height;const q=sil.getContext('2d');q.drawImage(src,0,0);q.globalCompositeOperation='source-in';q.fillStyle=ARMCOL[a];q.fillRect(0,0,99,99);
for(const [dx,dy] of [[0,1],[2,1],[1,0],[1,2]])x.drawImage(sil,dx,dy);x.drawImage(src,1,1);c.sil=sil;return c});
