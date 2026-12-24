// Clothes and armor of the upper body, and torsoPart, which puts it together. Keep the "//@" lines as they are.
//@ WRPAL 630gpm
const WRPAL={a:'#000000',b:'#2b2b2b',c:'#787878',d:'#959595',e:'#a6a6a6',f:'#868686',g:'#24222e'};
//@ TORG 1pbzrc
const TORG={shirt:["..LLLLLL..",".LLLLLLLL.",".LLLLLLLL.","KLLLLLLLMK","KLMLLLLLMK","KLLLLLMLMK","KMLLLLLMDK","KMMLLLLMDK","KDMMLMMDDK","KYDYDYDDYK"],
jacket:["..LLWWLL..",".LLLWWLLL.",".LLLWWLLL.","KLLMWWMLLK","KLLMWWMLLK","KLLMWWMLMK","KMLMWWMLDK","KMLMWWMLDK","KDMDDDDMDK","KYDYDYDDYK"],
neon:["..LLLLLL..",".LLNLLNLL.",".LLNLLNLL.","KLLNLLNLMK","KLLLNNLLMK","KLLLLLMLMK","KMLLLLLMDK","KNNNNNNNNK","KDMMLMMDDK","KYDYDYDDYK"],
vest:["..DLLLLD..",".WDLLLLDW.",".WDLLLLDW.","KWDNLLNDWK","KWDLLLLDWK","KWDLLLLDMK","KMDNLLNDDK","KMDLLLLDDK","KDMMLMMDDK","KYDYDYDDYK"],
suit:["..LWWWWL..",".LLLWNLLL.",".LLLWNLLL.","KLLLLNLLMK","KLLMLLLLMK","KLLLLLMLMK","KMLLLLLMDK","KMMLLLLMDK","KDMMLMMDDK","KDDDDDDDDK"],
poncho:["..WWWWWW..",".LLWWWWLL.","KLLLWWLLLK","KLLLLLLLLK","KLMLLLLMLK","KNLNNLNNLK","KLNLLNLLNK","KMLLLLLLMK","KDMLLLLMDK",".KDDDDDDK."],
smock:["..LLLLLL..",".LWLLLLWL.",".LWWLLWWL.","KLWWWWWWMK","KLWNWWWWMK","KMWNWWWWMK","KMWWWWWWDK","KMWWWWYWDK","KDWWWWWWDK","KDDDDDDDDK"],
flight:["..WWWWWW..",".LWWWWWWL.",".LLLWWLLL.","KLDLLLLDLK","KLLDLLDLMK","KLLLDDLLMK","KMLDLLDLDK","KMDLLLLDDK","KDNNYYNNDK","KYDYDYDDYK"],
// the crew of the airship's gun deck, and the rebels who board it
flak:["..DNLLND..",".WWNLLNWW.",".WWDNNDWW.","KWLDNNDLWK","KLLDDDDLMK","KLWWDDWWMK","KMWWDDWWDK","KMLLDDLMDK","KDDDYYDDDK","KDDDDDDDDK"],
rig:["..LNLLNL..",".LLNLLNLL.",".LLLNNLLL.","KLLLNNLLMK","KLLNLLNLMK","KLNLLLLNMK","KMLLLLLMDK","KDDDYYDDDK","KDWWDDWWDK","KDWWDDWWDK"],
overall:["..LWLLWL..",".LLWLLWLL.",".LLWWWWLL.","KLLWNWWLMK","KLLWWWWLMK","KLMWWWWLMK","KMMWWWWMDK","KDDDYDDWDK","KDWWDDWWDK","KDWWDDWWDK"],
medic:["..LLWWLL..",".LLLWWLLL.",".LLLWWNLL.","KLLLWNNNMK","KLLLLLNLMK","KLLLLLLLMK","KMLLLLLMDK","KNNNNNNNNK","KMLLDLLMDK","KMLLDLLMDK"],
raid:["..WWLLWW..",".LWWLLWYL.",".LLLLLYNL.","KLDDDYNDLK","KLDWYNWDMK","KLDYNWWDMK","KMYNDDDDDK","KYNLLLLMDK","KDNNYYNNDK","KYDYDYDDYK"],
// from here on: on the full 20 by 14 field of torsoPart, in the colors of TIER (see TORF)
wedge:["","......KKKKKKK","....KKMMMMMMBKK","...KMMMMMMMMMBBK","...KAAMMMMMMMMBBK","...KAAAMMNNMMMMBK","....KAAAANNNAMMK","....KCAAAANNNAK",".....KCAAAANNK",".....KCCAAAAAK",".....KDDDDYYDK",".....KKKKKKKKK"],
needle:["","......KKKKKKK","...KKKBBBBBBKKK","..KBBMMMMMMMMBBK","..KMMMMMMMMMMMMK","...KAMMMNMMMMMK","....KAMMNMMMMK","....KAAMNNMMMK","....KKAAANMMKK","....KCKKKKKCK","....KDDDYYDDK","....KKKKKKKKK"],
high:["","......KKKKKKK","...KKKBBBBBBKKK","..KBBKMMMMMMKBBK","..KMMKMMNNMMKMMK","...KKAMNVVNMBKK","....KAAMNNMMK","....KCAAAAAAK","....KCKKKKKCK","....KCAAAAACK","....KDDDYYDDK","....KKKKKKKKK"],
// the player's own imperial uniform, and what the fall leaves of it (S, s = skin)
uniform:["......KKKKKK","......KMMMBK","....KKKMNNBKKK","...KMMMKNNKMMBK","...KAMMMKNKMMBK","...KAMYMMNYMMBK","...KKAMMMNMMMK","....KAYMMNYMMK","....KAAMMNMMK","....KKKKKKYYKK","....KAAAKNMMK","....KCAAKAAMK","....KKKKKKKKK"],
torn:["","......KK..KK","....KKKMSSKKK","...KMMMKSSSKMBK","...KAMMKKSSKMMK","...KASSKMNSKMBK","...KKSSsKMKMMMK","....KAKKMMsKMK","....KAAMMKSSKK","....KKKYKKKSKK","....KAAKK.KMK","....KCK....KK","....KK"],
captain:["....KK.....KKK","....KMKKKKKMBK","....KMMKNNKMBK","...KMMMMKNKMMBK","...KAMMMMKKMMBK","...KAAMMMKYMYMK","...KAAAMMKNMMK","....KAAAAKYAAK","....KCAAAKNAAK","....KKKKKKYYKK","....KCAAAKAAAK","....KCCAAKAAAK","....KKKKKKKKKK"],
crew:["","......KKKKKKK","....KKBBBBBBKK","...KBMMMMMMMBBK","...KMMMMMMMMMMK","...KKKKKMKKKKKK","....KAAKNKAAAK","....KAAKNKAAAK","....KCAKNKAAAK","....KCCAKAAAAK","....KDDDYDDDK","....KKKKKKKKK"]};
//@ TORF 19z4zzx
const TORF={wedge:1,uniform:1,torn:1,needle:1,high:1,captain:1,crew:1};
//@ PLG q5jb50
const PLG=["...j.........","..jlj......hj","..jjj......joj","...j.j.....jjj",".....tttttt",".....tvtwtvt",".....wwwtwwt",".....ttttttt",".....twwtwwt",".....ttwtwtt",".....tttttt"];
//@ PLG2 10q1llp
const PLG2=["..jjj......jjj",".jjljj....jjlj",".jjjjj....jjjj","..jjtttttttjj",".....tNNtNNt",".....ttttttt",".....wwwNwww",".....ttttttt",".....twwNwwt",".....ttNNNtt",".....ttttttt"];
//@ WTOR 1yek5tn
const WTOR=["..aaaadcaeacaada.","....aaaceabadeda.","..aaabbcebacbca..","...aacbdcbabbba..","....adcaaabaaaaa.","...aaddbbbabbbba.","...aacbaaaeaaaba.","....abbaeaaaeaba.","....abbaaaaaaaba.","....aabafcacfaba.",".....aaaaaaaaaa.."];
//@ WTPAL 17v3ez5
const WTPAL={a:'#000000',b:'#2b2b2b',c:'#232323',d:'#272727',e:'#adadad',f:'#4b4a4b'};
//@ TIER iai89y
const TIER={scrap:{K:'#1c1410',C:'#3a2a20',A:'#5e4632',B:'#7a5e44',V:'#ffb040',G:'#8a8078',j:'#3a2e26',l:'#1c1612',t:'#6a5038',w:'#54402e',v:'#8a8078',N:'#ffb040'},
bronze:{K:'#2a120a',C:'#7a3a24',A:'#b86144',B:'#d88460',V:'#ffd070',G:'#a3340f',j:'#7a3a24',l:'#272527',t:'#b86144',w:'#ba4923',v:'#a3340f',N:'#ffd070'},
steel:{K:'#22242a',C:'#6a6e78',A:'#adadad',B:'#d4d6dc',V:'#9ae8ff',G:'#8b8b8b',j:'#7a3a24',l:'#272527',t:'#adadad',w:'#9b9b9b',v:'#8b8b8b',N:'#9ae8ff'},
carbon:{K:'#05070c',C:'#141a24',A:'#232c3a',B:'#3a4860',V:'#20e8ff',G:'#20e8ff',j:'#1a222e',l:'#20e8ff',t:'#28323f',w:'#1a222c',v:'#20e8ff',N:'#20e8ff'},
titan:{K:'#10081e',C:'#3a2c5c',A:'#5c4a8a',B:'#8c78c4',V:'#ff4cf0',G:'#c050ff',j:'#3e2e66',l:'#ff4cf0',t:'#64529a',w:'#4a3a78',v:'#c050ff',N:'#ff4cf0'},
// police officers and their special unit: colors of helmet, vest, shoulders, legs and boots
police:{K:'#05060e',C:'#1a2444',A:'#243868',B:'#6a7eae',M:'#3a4e7e',V:'#38a0ff',G:'#122656',j:'#1b2a50',l:'#6a7eae',t:'#243868',w:'#3a4e7e',v:'#122656',N:'#38a0ff'},
swat:{K:'#05060e',C:'#12141c',A:'#1e2230',B:'#646876',M:'#343846',V:'#ff3040',G:'#0c101e',j:'#14161e',l:'#646876',t:'#1e2230',w:'#343846',v:'#0c101e',N:'#ff3040'},
// the security of the Space Needle: pale armor over a dark suit, cyan lights
needle:{K:'#0e131b',C:'#2c3542',A:'#a4afbd',B:'#ffffff',M:'#d3dbe4',V:'#20d8ff',G:'#2c3542',j:'#e8eef4',l:'#20d8ff',t:'#a4afbd',w:'#d3dbe4',v:'#2c3542',N:'#20d8ff'},
// the Empire's airship: near-black violet with purple lights. high = high-level guards
high:{K:'#040308',C:'#14101e',A:'#241e34',B:'#8478a4',M:'#3a3150',V:'#a050ff',G:'#14101e',j:'#4a3e68',l:'#c090ff',t:'#241e34',w:'#3a3150',v:'#14101e',N:'#a050ff'},
uniform:{K:'#06050a',C:'#262034',A:'#2e2740',B:'#7a6e98',M:'#443a5c',V:'#a050ff',G:'#262034',j:'#8a80a8',l:'#d8d0ec',t:'#2e2740',w:'#443a5c',v:'#262034',N:'#a050ff'},
captain:{K:'#040308',C:'#15111d',A:'#1f1a2a',B:'#6a5f84',M:'#2c253a',V:'#a050ff',G:'#15111d',j:'#c8ccd8',l:'#ffffff',t:'#1f1a2a',w:'#2c253a',v:'#15111d',N:'#a050ff'},
crew:{K:'#06050a',C:'#24202e',A:'#332e40',B:'#7a7390',M:'#484258',V:'#a050ff',G:'#24202e',j:'#2a2636',l:'#7a7390',t:'#332e40',w:'#484258',v:'#24202e',N:'#a050ff'}};
//@ torsoPart 12mmooy
function torsoPart(L){const a=L.arm.chest,k='t'+[L.top,L.tc,L.in,L.neon,a||''].join('|');return memo(k,()=>{const c=document.createElement('canvas');c.width=20;c.height=14;const x=c.getContext('2d');
if(a==='wraith'){x.drawImage(pxPart(WTOR,WTPAL),0,2);return c}
if(TORF[L.top]){x.drawImage(pxPart(TORG[L.top],{...TIER[L.top==='torn'?a.replace('arm',''):a],D:'#0c0e18',Y:'#e8c050'}),0,0);return c}
const pal={L:L.tc,M:shade(L.tc,-9),D:shade(L.tc,-24),K:shade(L.tc,-44),W:L.in,N:L.neon,Y:'#6a6020'};x.drawImage(pxPart(TORG[L.top],pal),5,2);
if(a)x.drawImage(pxPart(a==='titan'||a==='carbon'?PLG2:PLG,TIER[a]),2,0);return c})}
