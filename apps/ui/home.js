// Wardrobe, mirror and kitchen, with their buttons. Keep the "//@" lines as they are.
//@ UIB 1m36ba6
const UIB=[];
//@ ubtn 17dc9aw
function ubtn(x,y,w,h,f,on){UIB.push({x,y,w,h,f});const hv=mx>=x&&mx<x+w&&my>=y&&my<y+h;R(g,x,y,w,h,on?'#38e8ff':hv?'#3c34a0':'#232050');R(g,x,y,w,1,'#4a3aa0');R(g,x,y+h-1,w,1,'#101121');return hv}
//@ uiClick 8pjxx4
function uiClick(x,y){for(const b of UIB)if(x>=b.x&&x<b.x+b.w&&y>=b.y&&y<b.y+b.h){b.f();return}}
//@ cyRow 1orol23
function cyRow(lab,y,names,cur,set){txt(lab,124,y+4,'#8fd8ff');const n=names.length,go=d=>()=>{set((cur+d+n)%n);saveLook()};ubtn(214,y,14,15,go(-1),false);txt('<',218,y+4,'#fff');R(g,230,y,98,15,'#141826');txt(names[cur],279,y+4,'#e8f0ff','center');ubtn(330,y,14,15,go(1),false);txt('>',334,y+4,'#fff')}
//@ swRow 1vs8v03
function swRow(lab,y,cols,cur,set){txt(lab,124,y+4,'#8fd8ff');const w=Math.min(18,130/cols.length|0);cols.forEach((c,i)=>{const x=214+i*w;ubtn(x,y,w-2,15,()=>{set(i);saveLook()},i===cur);R(g,x+2,y+2,w-6,11,c)})}
//@ PVC 1o4bfap
const PVC=document.createElement('canvas');
//@ PVC+1 zm9ylm
PVC.width=40;
//@ PVC+2 ko9ehj
PVC.height=44;
//@ pvx 1iq0pad
const pvx=PVC.getContext('2d'),PVO={x:0,y:0,face:1,ground:true,vx:0,vy:0,walk:0,ang:0};
//@ rigShot 5wceh
function rigShot(L,o=PVO,opt={noShadow:1}){const G0=g,cx=camX,cy=camY;pvx.clearRect(0,0,40,44);g=pvx;camX=-18;camY=-41;const x0=o.x,y0=o.y;o.x=0;o.y=0;drawRig(o,L,opt);o.x=x0;o.y=y0;g=G0;camX=cx;camY=cy;return PVC}
//@ preview 701xg2
function preview(x,y){R(g,x-8,y-8,76,140,'#0a0c16');for(let i=0;i<9;i++)R(g,x-8,y+104-i*i,76,1,'#1c1440');R(g,x-8,y-8,76,1,'#8045ff');R(g,x-8,y+131,76,1,'#38e8ff');const sm=g.imageSmoothingEnabled;g.imageSmoothingEnabled=false;g.drawImage(rigShot(MYL),6,3,28,40,x-12,y+2,84,120);g.imageSmoothingEnabled=sm}
//@ drawAptUI 14i4r54
function drawAptUI(){if(aptUI==='map'){drawMap();return}UIB.length=0;g.font='8px "Press Start 2P", monospace';g.globalAlpha=.6;R(g,0,0,VW,VH,'#000');g.globalAlpha=1;panel(32,12,320,194);
if(aptUI==='ward'||aptUI==='armor'){txt('WARDROBE',42,20,'#b48cff');preview(46,46);const ar=aptUI==='armor';ubtn(158,16,86,15,()=>{aptUI='ward'},false);ubtn(253,16,86,15,()=>{aptUI='armor'},false);txt('Clothes',201,20,ar?'#8f96c8':'#38e8ff','center');txt('Armor',296,20,ar?'#38e8ff':'#8f96c8','center');R(g,ar?253:158,30,86,1,'#38e8ff')}
if(aptUI==='armor'){drawArmWard();if(ARMH)ptxt(g,OWNA.has(ARMH.join(':'))?armName(...ARMH)+' · STOPS '+Math.round(ARMD[ARMH[0]]*ARMW[ARMH[1]]*100)+'%':armName(...ARMH)+': '+armHint(...ARMH),42,181,ARMCOL[ARMH[0]]);else ptxt(g,padTxt('ARMOUR '+Math.round(armorDef()*100)+'% · CLICK A PIECE TO PUT IT ON OR TAKE IT OFF · POINT AT A ? FOR A CLUE'),42,181,'#a4a8d8')}
else if(aptUI==='ward'){
cyRow('Top',36,TOPN,LOOK.top,i=>LOOK.top=i);swRow('Colour',54,TOPC,LOOK.tc,i=>LOOK.tc=i);cyRow('Long coat',72,['NO','YES'],LOOK.coat,i=>LOOK.coat=i);swRow('Trousers',90,TRSC,LOOK.tr,i=>LOOK.tr=i);swRow('Shoes',108,SHOEC,LOOK.shoe,i=>LOOK.shoe=i);cyRow('Headwear',126,HATLN,LOOK.hat,i=>LOOK.hat=i);swRow('Neon',144,NEONC,LOOK.neon,i=>LOOK.neon=i)}
else if(aptUI==='mirror'){txt('MIRROR',VW/2,20,'#b48cff','center');preview(46,46);
swRow('Skin',36,SKINC.map(c=>c[1]),LOOK.sk,i=>LOOK.sk=i);cyRow('Hair',58,HAIRL.map(n=>n.toUpperCase()),LOOK.hs,i=>LOOK.hs=i);swRow('Hair dye',80,HAIRCL.map(k=>HAIRC[k][2]),LOOK.hc,i=>LOOK.hc=i);swRow('Eyes',102,['#24222e','#2a5ab0','#2d675b','#cb1576','#20e8ff'],LOOK.eye,i=>LOOK.eye=i);cyRow('Face',124,FACEL,LOOK.face,i=>LOOK.face=i)}
else if(aptUI==='cook'){txt('KITCHEN STOVE',VW/2,20,'#8ff0ff','center');RCP.forEach((r,i)=>{const y=34+i*29,ok=r.need.every(([id,n])=>ingN(id)>=n);slotDraw(44,y,{id:r.o,n:1},false);txt(WEAP[r.o].name,78,y+3,ok?'#e6ecff':'#8f96c8');
let x=78;for(const [id,n] of r.need){const have=ingN(id),s2=n+' '+ingName(id)+'  HAVE '+have;ptxt(g,s2,x,y+17,have>=n?'#62cdb3':'#ea56a5');x+=pfw(s2)+10}
ubtn(290,y+5,52,16,()=>cook(r),false);txt('COOK',316,y+9,ok?'#8ff0ff':'#4a4d66','center')});ptxt(g,'FISH COME FROM YOUR CREEL. OTHER INGREDIENTS FROM YOUR BAG AND THE CHEST',44,182,'#a4a8d8')}
ubtn(VW/2-34,188,68,14,()=>{aptUI=null},false);txt('Done',VW/2,191,'#fff','center')}
