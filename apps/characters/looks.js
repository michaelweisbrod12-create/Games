// Who wears what: the player, passers-by, police, guards, hunters. Keep the "//@" lines as they are.
//@ HAC 21c2ye
const HAC=['scrap','carbon','steel','bronze','scrap','titan'];
//@ hunterLook awjwml
function hunterLook(i){const h=k=>hsh(i,k,811),A=HAC[i%HAC.length],bare=i%4===1;return lk({top:['jacket','vest','jacket','shirt'][i%4],tc:['#4a3a2a','#3a4030','#5a3024','#2e3436','#4a4034'][h(1)%5],in:'#1a1c26',coat:i%3===0?1:0,tr:['#3a3226','#2b2e2a','#3c2c28'][h(2)%3],ol:'#0c0a10',shoe:'#2a221e',hat:[null,'beanie','hood',null,'cap','hood'][i%6],hatc:['#5a2a20','#33402c','#3a332a'][h(3)%3],vis:'#ff4030',neon:['#ff6a2a','#ff3040','#ffb040'][h(4)%3],sk:h(5)%5,hs:HAIRL[h(6)%HAIRL.length],hc:['brown','black','silver','red','brown'][h(7)%5],face:i%5===3?'stache':'beard',eye:i%2?'#ff3030':'#20e8ff',bare:bare?1:0,arm:{head:i%7===5?'scrap':null,chest:bare?'scrap':A,legs:i%3?A:'scrap',boots:i%2?'steel':'scrap'}})}
//@ lk 73mbvv
const lk=o=>Object.assign({hs:'messy',hc:'brown',sk:0,top:'shirt',tc:'#656565',in:'#c8ccd8',neon:'#8045ff',tr:'#2b2b2b',ol:'#00002e',shoe:'#a6a6a6',hat:null,hatc:'#3a3f52',vis:'#38e8ff',bare:0,coat:0,arm:{}},o);
//@ TOPS 5a0hll
const TOPS=['shirt','jacket','neon','vest','suit'],TOPN=['SWEATER','JACKET','NEON SUIT','TECH VEST','SUIT'],TOPC=['#656565','#2a2e3a','#3a2a5a','#1e4a5a','#5a1e3a','#7a2a1e','#6a5a2a','#20382e','#a8acb8'];
//@ TRSC jvh80
const TRSC=['#2b2b2b','#1e2440','#3a2a44','#2a3a34','#4a3a2a','#5a5c68'],SHOEC=['#a6a6a6','#3a3a42','#ff3d7a','#38e8ff','#c8a030'],HATL=[null,'cap','beanie','hood','visor','phones'],HATLN=['NONE','CAP','BEANIE','HOOD','VISOR','HEADSET'];
//@ HAIRL 1k34050
const HAIRL=Object.keys(HAIRG),HAIRCL=Object.keys(HAIRC),NEONC=['#8045ff','#38e8ff','#ff3d9a','#54f08c','#ffb040','#ff3040'],FACEL=['NONE','STUBBLE','BEARD'];
//@ LOOK cpeluu
let LOOK={top:0,tc:0,coat:0,tr:0,shoe:0,hat:0,neon:0,sk:0,hs:0,hc:0,eye:0,face:0};
//@ LOOK+1 56e68t
try{const q=JSON.parse(localStorage.getItem('geneva_look2')||'null');if(q)LOOK={...LOOK,...q}}catch(e){}
//@ buildLook zunubc
function buildLook(){const L=LOOK;MYL=lk({top:TOPS[L.top],tc:TOPC[L.tc],coat:L.coat,tr:TRSC[L.tr],ol:L.tr?shade(TRSC[L.tr],-34):'#00002e',shoe:SHOEC[L.shoe],hat:HATL[L.hat],hatc:shade(TOPC[L.tc],L.tc===8?-90:10),vis:NEONC[L.neon],neon:NEONC[L.neon],sk:L.sk,hs:HAIRL[L.hs],hc:HAIRCL[L.hc],eye:['#24222e','#2a5ab0','#2a7a4a','#c02040','#20e8ff'][L.eye],face:[null,'stache','beard'][L.face],arm:GEAR})}
//@ mkLook 9mghx6
function mkLook(i){const h=k=>hsh(i,k,91),hat=[null,null,null,null,'cap','beanie','hood','visor','phones',null][h(1)%10],nc=NEONC[h(2)%6];return lk({top:TOPS[h(3)%5],tc:TOPC[1+h(4)%8],coat:h(5)%5===0?1:0,tr:TRSC[h(6)%6],ol:'#0c0a1c',shoe:SHOEC[h(7)%5],hat,hatc:TOPC[1+h(8)%7],vis:nc,neon:nc,sk:h(9)%5,hs:HAIRL[h(10)%HAIRL.length],hc:HAIRCL[h(11)%HAIRCL.length],face:h(12)%6===0?'beard':h(12)%6===1?'stache':null,bare:h(13)%6===0?1:0,in:['#c8ccd8','#1a1c26',nc][h(14)%3]})}
//@ LKCOP 42mokw
const LKCOP=lk({top:'wedge',tc:'#1a2444',neon:'#38a0ff',tr:'#141a2c',ol:'#05060e',hat:'wedge',hatc:'police',vis:'#ff3050',arm:{chest:'police',legs:'police',boots:'police'}}),LKSN=lk({top:'vest',tc:'#2a3238',in:'#4a5a5a',neon:'#ff3040',tr:'#1c2226',ol:'#05060e',shoe:'#3a3f42',hat:'hood',hatc:'#323c42',coat:1}),
// the Space Needle: security, and the lookouts with rifles
LKPG=lk({top:'needle',tc:'#3a4452',neon:'#20d8ff',tr:'#222a35',ol:'#0a0e14',hat:'needle',hatc:'needle',vis:'#14607c',arm:{chest:'needle',legs:'needle',boots:'needle'}}),
LKPN=lk({top:'needle',tc:'#3a4452',neon:'#20d8ff',tr:'#222a35',ol:'#0a0e14',hat:'needle',hatc:'needle',vis:'#c87818',coat:1,arm:{chest:'needle',boots:'needle'}});
//@ LKSW 1foruuq
const LKSW=lk({top:'wedge',tc:'#12141c',neon:'#ff3040',tr:'#0c0e14',ol:'#05060e',hat:'wedge',hatc:'swat',vis:'#ff3040',arm:{chest:'swat',legs:'swat',boots:'swat'}});
//@/
// The opening scene. The Empire's airship: the captain, his high-level guards, soldiers and deckhands
//@ LKCAPT 1kzwiqf
const LKCAPT=lk({top:'captain',tc:'#1f1a2a',in:'#c8ccd8',neon:'#a050ff',tr:'#14111c',ol:'#040308',shoe:'#2c253a',hat:'captain',hatc:'captain',vis:'#a050ff',hs:'swept',hc:'silver',face:'beard',eye:'#7a30e0',coat:1,arm:{chest:'captain',boots:'captain'}}),
LKHIGH=lk({top:'high',tc:'#241e34',neon:'#a050ff',tr:'#100c18',ol:'#040308',hat:'high',hatc:'high',vis:'#a050ff',coat:1,arm:{chest:'high',legs:'high',boots:'high'}}),
LKCREW=lk({top:'crew',tc:'#2c2838',neon:'#a050ff',tr:'#1c1826',ol:'#06050a',hat:'crew',hatc:'crew',vis:'#a050ff',arm:{chest:'crew',boots:'crew'}}),
LKDECK=lk({top:'jacket',tc:'#3a3446',in:'#8a52d8',neon:'#a050ff',tr:'#262230',ol:'#06050a',shoe:'#4a4456',hat:'side',hatc:'#3a3446',vis:'#a050ff',hs:'buzz',hc:'black',sk:1});
//@/
// the player in the opening: his own face and hair, in the uniform of the Empire. torn = after the fall:
// cap and shoulder pieces gone, sleeves and knees ripped, the lights dead, a cut on the cheek
//@ uniformLook w7w1t0
function uniformLook(torn){const L=MYL,U={...L,top:'uniform',tc:'#2e2740',neon:'#a050ff',tr:'#1e1a2a',ol:'#06050a',hat:'side',hatc:'#3a3150',vis:'#a050ff',coat:0,bare:0,arm:{chest:'uniform',boots:'uniform'}};if(!torn)return U;
const S=SKINC[L.sk],k=L.sk,T0=TIER.uniform;TIER['torn'+k]??={...T0,A:'#342d42',B:'#5e5672',M:'#463e56',C:'#342d42',V:'#4a3a60',N:'#4a3a60',S:S[1],s:S[3],j:'#342d42',l:'#5e5672'};TIER['tornarm'+k]??={...TIER['torn'+k],A:S[1],N:S[3]};TIER['tornleg'+k]??={...T0,A:'#2a2436',B:'#3e364e',C:S[3],V:S[1]};
return{...U,top:'torn',tc:'#342d42',tr:'#2a2436',hat:null,cut:1,arm:{chest:'tornarm'+k,legs:'tornleg'+k,boots:'torn'+k}}}
//@/
// the friend in the opening: who it is is not decided, so the look gives nothing away
//@ LKFRND g1hq1h
const LKFRND=lk({top:'shirt',tc:'#4a4440',in:'#4a4440',neon:'#4a4440',tr:'#2c2826',ol:'#0a0808',shoe:'#3a3430',hat:'hood',hatc:'#46403c',vis:'#46403c',face:'mask',coat:1});
//@/
// rebel pilots: worn leather, fur collar, goggles, orange. The same number is always the same pilot
//@ rebelLook k9uy75
function rebelLook(i){const h=k=>hsh(i,k,677);return lk({top:'flight',tc:['#7a4a2c','#5c5a34','#8a5a30','#4a5a5c','#6a3a2c'][i%5],in:['#e8d8b8','#d0c0a0','#c8b490'][h(1)%3],neon:'#ff8a2a',tr:['#4a4030','#3c4034','#4a3a34'][h(2)%3],ol:'#120c08',shoe:'#5a3c28',hat:'flyer',hatc:['#6a4028','#4c3a2c','#7a5030','#54442e'][i%4],vis:['#ff9a30','#ffc860','#ff7a30'][i%3],sk:[1,3,0,4,2][i%5],hs:['messy','buzz','bob'][h(4)%3],hc:['brown','silver','red','black'][i*3%4],face:[null,'beard',null,'stache'][i%4]})}
//@/
// rebels who board the airship: the leather of the pilots with a plate and a bandolier. The same number is always the same person
//@ boardLook 1w9y36v
function boardLook(i){const h=k=>hsh(i,k,751);return{...rebelLook(i+20),top:'raid',tc:['#6a4a30','#54563a','#4c5658','#744630'][i%4],in:['#8c8478','#9a8a6c'][h(1)%2],hat:['wrap','goggs','flyer','beanie'][i%4],hatc:['#7a5a3c','#5a5c40','#66605a'][h(2)%3],face:i%2?null:'mask',arm:{legs:'scrap',boots:'scrap'}}}
//@/
// the crew of the gun deck: i%5 is the job (gunner, loader, mechanic, medic, deckhand), the rest gives face and skin. The same number is always the same person
//@ deckLook bvzg6d
function deckLook(i){const h=k=>hsh(i,k,757),j=i%5,a={hs:['buzz','messy','bob','buzz'][h(1)%4],hc:['black','brown','red','silver'][h(2)%4],sk:h(3)%5,face:[null,'beard',null,'stache',null][h(4)%5]};
return j===4?{...LKDECK,...a}:lk({...a,top:['flak','rig','overall','medic'][j],tc:['#3a3348','#5a5470','#4a4458','#a8a0c4'][j],in:['#5e5478','#2e2a3a','#2e2840','#6a6088'][j],neon:'#a050ff',tr:['#1e1a2a','#2a2636','#2e2840','#3a3450'][j],ol:'#06050a',shoe:'#4a4456',hat:['muffs','goggs',h(5)%2?'goggs':'cap','side'][j],hatc:['#3a3348','#2e2a3a','#3a3446','#8a82a8'][j],vis:'#a050ff',bare:j===1?1:0})}
//@/
// who runs where on the gun deck of the opening: i for deckLook, back and forth between a and b at speed v, w = seconds they stop there
//@ DKCREW 12mndwz
const DKCREW=[{i:1,a:150,b:470,v:92,w:1.4},{i:2,a:330,b:120,v:78,w:2.6},{i:4,a:640,b:1010,v:96,w:.9},{i:6,a:980,b:620,v:88,w:1.6},{i:3,a:420,b:760,v:104,w:3},{i:9,a:860,b:200,v:110,w:2.2},{i:7,a:700,b:900,v:70,w:3.4}];
//@/
// the fishing village: handmade clothes, washed out by sun and salt, with old electronics on them. The same number is always the same person
//@ fisherLook ia29s3
function fisherLook(i){const h=k=>hsh(i,k,733);return lk({top:['smock','poncho','smock','poncho','shirt'][i%5],tc:['#b8a284','#8a7a68','#6f8488','#a07a5a','#94907c'][h(1)%5],in:['#c89a3c','#4e6a70','#8a5a3c'][h(2)%3],neon:['#38d0b8','#ffb040'][i%2],tr:['#5a5044','#46505a','#6a5c48'][h(3)%3],ol:'#17130f',shoe:'#4a3a2c',hat:['rain','wrap','hood','rain',null,'beanie'][i%6],hatc:['#b89a60','#a08c70','#7c8a8a','#c0aa7c'][h(4)%4],vis:['#38d0b8','#ffb040'][i%2],sk:[1,3,0,2,4][i%5],hs:HAIRL[h(5)%HAIRL.length],hc:['brown','silver','black','red'][h(6)%4],face:['beard',null,'stache',null,null][h(7)%5],bare:i%5===4?1:0})}
//@/
// the watch of the fishing village: the same people with a poncho, a covered face and plates made of scrap
//@ watchLook gd4s9f
function watchLook(i){const h=k=>hsh(i,k,739);return lk({top:'poncho',tc:['#7a6a54','#5c6a68','#86604a'][i%3],in:['#c8b48c','#a89878'][h(2)%2],neon:'#38d0b8',tr:'#3e3830',ol:'#14100c',shoe:'#4a3a2c',hat:i%4===2?'hood':'wrap',hatc:['#a08c70','#8a7c68','#7c8a8a'][(i+h(4)%2)%3],vis:'#38d0b8',face:'mask',sk:h(5)%5,coat:h(6)%2,arm:{legs:'scrap',boots:'scrap'}})}
//@ copLook 1hf4k54
const copLook=c=>c.hu?c.lk||(c.lk=hunterLook(c.id)):c.sw?LKSW:c.cg?c.lk||(c.lk=watchLook(c.ox|0)):c.sn?(c.pg?LKPN:LKSN):c.pg?LKPG:LKCOP;
