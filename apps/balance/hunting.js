// Animals of the forest and fish: health, damage, worth. Keep the "//@" lines as they are.
//@ FSP bmuepu
const FSP={perch:{n:'Perche',lo:15,hi:38,k:1.25,ppk:6,c:['#6a7a3a','#d8b850','#d05020'],w:{h:30,l:22,r:4},pow:.9,jit:.5},
roach:{n:'Gardon',lo:14,hi:32,k:1.1,ppk:3,c:['#7a8a90','#d0d8d8','#c03020'],w:{h:24,l:10,r:6},pow:.6,jit:.35},
bream:{n:'Brème',lo:28,hi:62,k:1.6,ppk:2,c:['#7a6a3a','#c8b080','#5a4a28'],w:{h:14,l:6},pow:.8,jit:.3},
tench:{n:'Tanche',lo:24,hi:52,k:1.5,ppk:4,c:['#3a5a2a','#9aa848','#c06020'],w:{h:10,l:3},pow:.9,jit:.3},
carp:{n:'Carpe',lo:40,hi:92,k:1.7,ppk:3,c:['#8a6a2a','#e0b858','#6a4018'],w:{h:9,l:4},pow:1.4,jit:.35},
fera:{n:'Féra',lo:30,hi:56,k:1.0,ppk:9,c:['#8a9aa8','#e8eef4','#5a6a78'],w:{l:20,d:16},pow:1,jit:.55},
trout:{n:'Truite lacustre',lo:35,hi:85,k:1.15,ppk:10,c:['#6a6a5a','#e0d0a8','#a02a20'],w:{l:8,d:12,r:20},pow:1.5,jit:.75},
char:{n:'Omble chevalier',lo:30,hi:62,k:1.1,ppk:14,c:['#4a5a6a','#e87a44','#f0e0c0'],w:{d:12},pow:1.3,jit:.7},
pike:{n:'Brochet',lo:50,hi:125,k:.75,ppk:5,c:['#4a6a3a','#d0d888','#2a3a20'],w:{h:5,l:8,d:4},pow:1.7,jit:.85},
burbot:{n:'Lotte',lo:30,hi:72,k:.9,ppk:8,c:['#5a4a2a','#b0985e','#3a2a18'],w:{d:9},pow:1.1,jit:.4},
eel:{n:'Anguille',lo:50,hi:105,k:.25,ppk:12,c:['#3a3a2a','#9a9a62','#22221a'],w:{h:3,r:12},pow:1.2,jit:.95,eel:1},
grayling:{n:'Ombre',lo:28,hi:50,k:1.0,ppk:11,c:['#6a7088','#c8d0e0','#8a3a6a'],w:{r:12},pow:1,jit:.6},
silure:{n:'Silure',lo:90,hi:220,k:.9,ppk:4,c:['#3a3a34','#8a8a78','#1e1e1a'],w:{d:2,h:1},pow:2.3,jit:.5},
gold:{n:'Perche dorée',lo:20,hi:40,k:1.25,ppk:60,c:['#e8b020','#fff080','#c03020'],w:{l:1,h:.5},pow:1.3,jit:1},
boot:{n:'Vieille botte',lo:28,hi:30,k:.4,ppk:1,c:['#3a2a1e','#5a4030','#2a1e14'],w:{h:2,l:1,r:1},pow:.3,jit:.05,junk:1}};
//@ GAME t2q72l
const GAME=[],BAGG=[],GMK={hare:{hp:18,v:18,n:'HARE',run:235,hw:6,h:8,hx:5,hy:7,hr:3},fox:{hp:45,v:70,n:'FOX',run:205,hw:10,h:11,hx:11,hy:10,hr:4},deer:{hp:90,v:55,n:'DEER',run:190,hw:12,h:21,hx:14,hy:26,hr:6},stag:{hp:150,v:110,n:'STAG',run:180,hw:14,h:25,hx:16,hy:32,hr:7},
boar:{hp:210,v:80,n:'BOAR',run:235,hw:13,h:16,hx:13,hy:9,hr:6,dmg:46,pass:1,eye:'#ff4030'},wolf:{hp:180,v:160,n:'WOLF',run:265,hw:15,h:18,hx:17,hy:18,hr:6,dmg:52,pass:1,eye:'#ffc040'},bear:{hp:420,v:320,n:'BEAR',run:220,hw:22,h:27,hx:22,hy:19,hr:8,dmg:88,pass:2,eye:'#ff9a30'},hollow:{hp:780,v:900,n:'THE HOLLOW',run:230,hw:11,h:52,hx:9,hy:53,hr:8,dmg:105,pass:2,eye:'#58f0ff'}};
//@ hitGame 1a4ldy
function hitGame(b){const y=b.y+(b.dz||0),a=gameAt(b.x,y);if(!a)return false;const Q=GMK[a.k],h=headOf(a),head=Math.hypot(b.x-h.x,y-h.y)<Q.hr+2.5,ch=a.ev&&a.st==='charge',dm=Math.round((b.dmg||10)*(head?ch?3:2:ch?.7:1));a.hp-=dm;a.hits++;a.hurt=.15;ZO=0;TX.push({x:a.x,y:a.y+a.dz-Q.h-14,s:'-'+dm,l:.8,c:head?'#ff6040':'#ffe0a0'});
for(let k=0;k<(head?14:7);k++)P.push({x:b.x,y,vx:(Math.random()-.5)*80+Math.sign(b.vx)*(head?50:0),vy:-30-Math.random()*60,g:320,l:.5,m:.5,s0:2,s1:2,c:'#a01818',a:1});
if(a.hp<=0){a.dead=1;a.dt=0;a.q=a.hits===1?1.3:1;const m=Math.round(Math.abs(a.x-pl.x)/8);if(ch){CIN.hit=1.15;SHK=Math.max(SHK,.3)}else TX.push({x:a.x,y:a.y+a.dz-44,s:Q.n+(a.hits===1?' · CLEAN SHOT':''),l:2,c:'#ffd040'});if(a.ev){a.ev=0;evEnd(110)}msg=(a.k==='hollow'?'The Hollow is':Q.n.charAt(0)+Q.n.slice(1).toLowerCase())+' down at '+m+' m';msgT=2.4}
else if(ch){a.stg=head?.55:.16;a.vx*=head?.1:.6;if(head)CIN.hit=.35;if(head&&(b.dmg||0)>=100&&a.hp<Q.hp*.55){a.st='away';a.tm=9;a.ax=pl.x>a.x?-1:1;if(a.k==='hollow')WL.hh=a.hp;evEnd(70);msg=a.k==='hollow'?'It reels back into the dark':'It breaks off and runs';msgT=2.4}}
else if(!a.ev)gameFlee(a,pl.x);return true}
