// The guns of the Empire guards: numbers, art, purple tracers. New, not in the demo yet. Keep the "//@" lines as they are.
//@ laserLights+1 1uvb936
Object.assign(ACOL,{J:'#0c0c14',K:'#262737',L:'#343549',M:'#535472',N:'#757698',P:'#9a62ff',Q:'#d9c4ff'});
//@ EMPT 8d6w9x
const EMPT=['#ffffff','#f0e6ff','#d9c4ff','#b98cff','#9a62ff','#7a3ff0','#5a28c0','#3c1a86'];
//@ EMPW immfyn
const EMPW={erifle:{name:'Empire Rifle',muzzle:16,cd:.12,dmg:16,speed:820,life:.6,bloom:.035,maxB:.24,base:0,pellets:1,col:'#9a62ff',trc:EMPT,shell:3,acc:.09,kickI:.08,ammo:'cell',mag:30,reload:2},
epistol:{name:'Empire Sidearm',muzzle:14,cd:.28,dmg:14,speed:680,life:.6,bloom:.05,maxB:.28,base:0,pellets:1,col:'#9a62ff',trc:EMPT,shell:1,acc:.09,kickI:.15,ammo:'a9',mag:10,reload:1.3}};
//@ EMPG 1qd7o4s
const EMPG={erifle:{g:["...JJJJJJJJJ................","..JMNNNNNNPJJ...............","JJJJJJJJJJJJJJJJJJJJJJ......","JNMMMMMMMMMMMMMMMMMMMNJJJJJJ","JLKKLLPQPQPQPLLLLKKKKMNNNNNJ","JLKKKKKKKKKKKKKKKKKLLJJJJJJJ","JLKJJJJLKJJLKKKJJJJJJ.......","JLJ...JLKJJLKKJ..DDDV.......","JJ....JLLJ.JLKKJ............","......JJJJ..JJJJ............"],gx:7,gy:7,f:[17,6],m:[28,4],l:[20,7]},
epistol:{g:["..JJJJJJJJJJ.","JJNMMMMMMMMJJ","JLLLPQPQLLNNJ","JJKKKKKKKJJJJ",".JLKJJJJJJ...",".JLKJDDDV....","JLLKJ........","JJJJJ........"],gx:3,gy:4,m:[13,2],l:[8,5]}};
//@ EMPG+1 52egg3
for(const id in EMPW){const W=WEAP[id]=EMPW[id],G=GUNART[id]=EMPG[id];W.grid=G.g.map(r=>'......'+r);W.grid.gun=G;W.muzzle=G.m[0]-G.gx+(G.f?5:9)}
