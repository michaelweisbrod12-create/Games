// Who wears what: the player, passers-by, police, guards, the king, hunters. Keep the "//@" lines as they are.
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
//@ LKCOP 1kg2ewx
const LKCOP=lk({top:'wedge',tc:'#1a2444',neon:'#38a0ff',tr:'#141a2c',ol:'#05060e',hat:'wedge',hatc:'police',vis:'#ff3050',arm:{chest:'police',legs:'police',boots:'police'}}),LKSN=lk({top:'vest',tc:'#2a3238',in:'#4a5a5a',neon:'#ff3040',tr:'#1c2226',ol:'#05060e',shoe:'#3a3f42',hat:'hood',hatc:'#323c42',coat:1}),
LKPG=lk({top:'suit',tc:'#7a1424',in:'#e8c050',neon:'#ffd040',tr:'#1c1420',ol:'#0a0408',shoe:'#c8a030',hat:'full',hatc:'#8a1c2c',vis:'#ffd040',coat:1}),LKCG=lk({top:'neon',tc:'#1c3a2c',neon:'#50ff90',tr:'#18241e',ol:'#040a06',shoe:'#4a5a50',hat:'crest',hatc:'#24503a',vis:'#50ff90'}),
LKKING=lk({top:'suit',tc:'#4a1a6a',in:'#e8c050',neon:'#ff40c0',tr:'#241030',ol:'#0c0414',shoe:'#e8c050',hat:'crown',hs:'long',hc:'silver',face:'beard',coat:1});
//@ LKSW t2k9a8
const LKSW=lk({top:'wedge',tc:'#12141c',neon:'#ff3040',tr:'#0c0e14',ol:'#05060e',hat:'wedge',hatc:'swat',vis:'#ff3040',arm:{chest:'swat',legs:'swat',boots:'swat'}});
//@ copLook 1vaxvrr
const copLook=c=>c.hu?c.lk||(c.lk=hunterLook(c.id)):c.sw?LKSW:c.cg?LKCG:c.sn?(c.pg?LKPG:LKSN):c.pg?LKPG:LKCOP;
