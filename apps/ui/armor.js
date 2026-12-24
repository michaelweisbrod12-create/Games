// Armor cards in the wardrobe and in the shops. Keep the "//@" lines as they are.
//@ armCard 12hxrtd
function armCard(a,s,x,y,w,h,shop){const k=a+':'+s,own=OWNA.has(k),on=GEAR[s]===a,ic=armIcon(a,s),hv=ubtn(x,y,w,h,()=>{if(own){wearArm(a,s,1);return}if(!shop){msg=armHint(a,s);msgT=2.4;return}const p=armPrice(a,s);if(gold<p){msg='Not enough gold';msgT=1.2;return}gold-=p;gainArm(a,s);msg=armName(a,s)+' bought and fitted';msgT=1.6},false);
if(hv)ARMH=[a,s];R(g,x+1,y+1,w-2,h-2,on?'#2c2470':hv?'#262454':'#17172e');const c0=on?'#38e8ff':own?ARMCOL[a]:'#34325e';R(g,x,y,w,1,c0);R(g,x,y+h-1,w,1,c0);R(g,x,y,1,h,c0);R(g,x+w-1,y,1,h,c0);
const big=shop&&h>34,ix=big?x+(w>>1)-(ic.width>>1):x+3,iy=big?y+5:y+((h-ic.height)>>1);if(!own&&!shop){g.globalAlpha=.16;g.drawImage(ic.sil,ix+1,iy+1);g.globalAlpha=1;ptxt(g,'?',x+w-9,y+(h>>1)-2,'#6a68a8')}else g.drawImage(ic,ix,iy);
const lab=on?'ON':own?(big?'OWNED':''):shop?armPrice(a,s)+'G':'';if(lab){const lw=pfw(lab);ptxt(g,lab,big?x+((w-lw)>>1):x+w-lw-3,big?y+h-9:y+h-8,on?'#38e8ff':own?'#8ad08a':gold>=armPrice(a,s)?'#ffd040':'#8a6a50')}}
//@ armHint 1bhvhn6
function armHint(a,s){const p=PICK.find(q=>q.a===a&&q.s===s);return p?p.h:a==='carbon'?'Sold in the fishing village, Armor department':'Sold at Cascade Department Store, 3rd floor'}
//@ armFoot de13us
function armFoot(x,y){if(ARMH){const [a,s]=ARMH,own=OWNA.has(a+':'+s);txt(armName(a,s)+'  '+Math.round(ARMD[a]*ARMW[s]*100)+'%',x,y,ARMCOL[a]);if(!own)ptxt(g,armHint(a,s),x,y+11,'#a4a8d8')}else{txt('Armour '+Math.round(armorDef()*100)+'%',x,y,'#8ff0ff');ptxt(g,'A FULL MATCHING SET GIVES 4% EXTRA',x,y+11,'#a4a8d8')}}
//@ drawArmShop zkeqhb
function drawArmShop(dk){const L=DEPT[dk].armor;ARMH=null;R(g,SHP.x+8,SHP.y+38,82,142,'#0a0c16');R(g,SHP.x+8,SHP.y+38,82,1,'#8045ff');R(g,SHP.x+8,SHP.y+179,82,1,'#38e8ff');g.drawImage(rigShot(MYL),6,3,28,40,SHP.x+7,SHP.y+48,84,120);
L.forEach((a,i)=>ARMS.forEach((s,j)=>armCard(a,s,SHP.x+100+j*61,SHP.y+38+i*(L.length>1?48:56),58,L.length>1?44:52,1)));armFoot(SHP.x+100,SHP.y+SHP.h-20)}
//@ drawArmWard 1ve42xj
function drawArmWard(){ARMH=null;ARMT.forEach((a,i)=>{const y=36+i*24;ptxt(g,ARMN[a],122,y+9,ARMCOL[a]);ARMS.forEach((s,j)=>armCard(a,s,158+j*46,y,43,22,0))})}
