// What the player starts with, and health. Keep the "//@" lines as they are.
//@ pl h308zp
const pl={inst:1,hp:150,armor:0,hurt:0,x:SPAWNX,y:GY*T,vx:0,vy:0,ground:false,climb:false,face:1,walk:0,ang:0};
//@ regen lfc361
function regen(dt){if(pl.dying>0||pl.hp<=0||pl.hp>=MAXHP)return;pl.hp=Math.min(MAXHP,pl.hp+REGEN*dt)}
//@ hurtPlayer 19ibplj
function hurtPlayer(z='body',base=10){if(pl.dying>0)return;const cr=Math.random()<.1,pd=Math.max(1,Math.round((cr?2:1)*ZM[z]*base*(1-armorDef())));if(z==='legs')pl.slow=5*(1-(ARMD[GEAR.legs]||0));if(armorDef()>.12)for(let i=0;i<4;i++)P.push({x:pl.x+(Math.random()-.5)*10,y:pl.y-10-Math.random()*20,vx:(Math.random()-.5)*120,vy:-Math.random()*90,g:300,l:.3,m:.3,s0:1,s1:1,c:'#ffe0b0',a:1,add:1});pl.hp=Math.max(0,pl.hp-pd);pl.hurt=.4;TX.push({x:pl.x+6,y:pl.y-39,s:'-'+pd,l:.8,c:'#ff7060'});if(cr&&Math.random()<(ARMD[GEAR.head]||0)*1.15)TX.push({x:pl.x,y:pl.y-44,s:'HELMET HELD',l:1.2,c:'#8ff0ff'});else if(cr){pl.ko=2;pl.thud=0;pl.cover=null;TX.push({x:pl.x,y:pl.y-44,s:'CRITICAL KO!',l:1.2,c:'#ff5040'})}if(pl.hp<=0){pl.hp=0;pl.ko=0;pl.cover=null;pl.dying=2.2;pl.thud=0;dropDebris(pl,null,pl.grid,2.2);msg='ARRESTED';msgT=2.2}}
