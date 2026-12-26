// Armor sets: protection, prices, names, what is owned, the icons. Keep the "//@" lines as they are.
//@ ARMT bgx9zc
const ARMT=['scrap','bronze','steel','carbon','titan','wraith'],ARMS=['head','chest','legs','boots'],ARMN={scrap:'Scrap',bronze:'Bronze',steel:'Steel',carbon:'Carbon',titan:'Titan',wraith:'Blackout'},ARMP={head:'Helmet',chest:'Chestplate',legs:'Legplates',boots:'Boots'};
//@ ARMD 1gob1zj
const ARMD={scrap:.15,bronze:.26,steel:.38,carbon:.48,titan:.6,wraith:.78},ARMW={head:.25,chest:.4,legs:.2,boots:.15},ARMG={scrap:20,bronze:60,steel:140,carbon:380},ARMF={head:1,chest:1.6,legs:1.2,boots:.8},ARMCOL={scrap:'#ffb040',bronze:'#d88460',steel:'#d4d6dc',carbon:'#20e8ff',titan:'#ff4cf0',wraith:'#a66bff'};
//@ armPrice ejbevk
const armPrice=(a,s)=>Math.round(ARMG[a]*ARMF[s]/5)*5,armName=(a,s)=>ARMN[a]+' '+ARMP[s];
//@ OWNA laekpa
const OWNA=new Set();
//@ OWNA+1 1ri1jnv
try{const q=JSON.parse(localStorage.getItem('geneva_armor')||'null');if(q){for(const k of q.own||[]){const [a,s]=k.split(':');if(ARMT.includes(a)&&ARMS.includes(s))OWNA.add(k)}for(const s of ARMS)if(q.on&&OWNA.has(q.on[s]+':'+s))GEAR[s]=q.on[s]}}catch(e){}
//@ saveArm uxw0sn
function saveArm(){try{localStorage.setItem('geneva_armor',JSON.stringify({own:[...OWNA],on:CO.cur?CO.S[0].gear:GEAR}))}catch(e){}}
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
