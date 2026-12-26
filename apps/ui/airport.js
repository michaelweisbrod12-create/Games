// Airport check-in and the aero shop. Keep the "//@" lines as they are.
//@ openDesk 1u0tq1p
function openDesk(c){const ids=Object.keys(AESLOT).sort((a,b)=>OWNED.has(b)-OWNED.has(a)||AESLOT[a]-AESLOT[b]);mdown=false;shopOpen={desk:1,c,ids,sel:Math.max(0,ids.indexOf(PTYPE)),tabs:['desk'],tab:0,mx,my}}
//@ deskPick 1xae9z2
function deskPick(i){const S=shopOpen,k=S.ids[i];if(!k)return;S.sel=i;const q=PTYPES[k],n=bayNo(k);
if(!OWNED.has(k)){S.say='That one is not yours yet. The Aero Shop next door sells it.';return}
if(k===PTYPE&&inBay()){S.say='Your '+q.n+' is already waiting in the hangar.';return}
PTYPE=k;savePlanes();resetPlane();const x=aeBay();Object.assign(plane,{x,gx:x+10,ap:1});shopOpen=null;prevUse=prevJump=true;TX.push({x:S.c.x+4,y:GY*T-62,s:'HANGAR, GOOD FLIGHT!',l:2.2,c:'#8ff0ff'});msg='Checked in: '+q.n+' waits in the hangar';msgT=3.4}
//@ DKR 18usgf8
const DKR={x:42,y:4,w:300,h:208},dkRow=i=>DKR.y+34+i*22;
//@ deskHit lykurd
function deskHit(x,y){if(x>=DKR.x+DKR.w-76&&x<DKR.x+DKR.w-8&&y>=DKR.y+DKR.h-19&&y<DKR.y+DKR.h-3)return 'close';if(x>=DKR.x+8&&x<DKR.x+DKR.w-8)for(let i=0;i<shopOpen.ids.length;i++)if(y>=dkRow(i)&&y<dkRow(i)+21)return{row:i};return null}
//@ drawDesk 1xwdof5
function drawDesk(){const S=shopOpen,D=DKR,h=deskHit(mx,my);if(S.mx!==mx||S.my!==my){S.mx=mx;S.my=my;if(h&&h.row>=0)S.sel=h.row}
g.globalAlpha=.6;R(g,0,0,VW,VH,'#000');g.globalAlpha=1;panel(D.x,D.y,D.w,D.h);txt('Check-in',D.x+10,D.y+7,'#8ff0ff');ptxt(g,'SEA-TAC AIRPORT',D.x+D.w-10-pfw('SEA-TAC AIRPORT'),D.y+9,'#ff3fb4');
ptxt(g,(S.say||'Good day! Choose the plane you want to take out.'),D.x+10,D.y+22,S.say?'#ffd98a':'#c8d0f8');
S.ids.forEach((k,i)=>{const y=dkRow(i),q=PTYPES[k],own=OWNED.has(k),on=S.sel===i,up=k===PTYPE&&inBay();R(g,D.x+8,y,D.w-16,21,on?'#262058':'#15152c');if(on){R(g,D.x+8,y,2,21,'#38e8ff');R(g,D.x+8,y+20,D.w-16,1,'#8045ff')}
g.globalAlpha=own?1:.35;drawPlaneIcon(k,D.x+30,y+10);txt(q.n,D.x+52,y+3,'#e6ecff');ptxt(g,(own?Math.round(PFU[k])+'/'+planeTank(k)+' L · ':'')+(q.opt.hov?'HOVERS LOW':(q.opt.boat?'FLOATS · ':'')+Math.round(planeSim(k).top)+' KM/H · UP TO '+num(Math.round(planeSim(k).ceil/100)*100)+' M'),D.x+52,y+14,'#8f96c8');g.globalAlpha=1;
const bx=D.x+D.w-76;R(g,bx,y+3,64,15,up?'#1d2b28':!own?'#181828':on?'#4a3aa0':'#232050');txt(up?'Ready':own?'Check in':'Locked',bx+32,y+7,up?'#7abeaf':own?'#ffffff':'#52577d','center')});
ptxt(g,padTxt('W S CHOOSE · E CHECK IN · ESC LEAVE'),D.x+10,D.y+D.h-12,'#8f96c8');R(g,D.x+D.w-76,D.y+D.h-19,68,15,h==='close'?'#4a3aa0':'#232050');txt('Leave',D.x+D.w-42,D.y+D.h-15,'#fff','center');}
//@ dkPad 18v5yes
let dkPad=0;
//@ deskPad m7ztp6
function deskPad(gp){const S=shopOpen;if(!gp||!S||!S.desk)return;const bt=i=>gp.buttons[i]&&gp.buttons[i].pressed,v=bt(12)||gp.axes[1]<-.5?1:bt(13)||gp.axes[1]>.5?2:bt(0)?3:0;if(v&&v!==dkPad){const n=S.ids.length;if(v===3)deskPick(S.sel);else S.sel=(S.sel+(v===1?n-1:1))%n}dkPad=v}
//@ drawAirShop 17im2ws
function drawAirShop(X,Y,D,rx,row,mv){const S=shopOpen;[['Planes',0],['Parts',1]].forEach(([n,k],i)=>gpBtn(X+8+i*87,Y+19,85,14,()=>{S.own=k;S.sel=0;S.say=''},{t:n,on:S.own===k,c:S.own===k?'#ffffff':'#8f96c8'}));let k,u2=null;
if(!S.own){PLL.forEach((id,i)=>{const q=PTYPES[id],y=Y+36+i*19,own=OWNED.has(id);row(i,y,19,()=>{S.sel=i});txt(q.n,X+13,y+2,'#e6ecff');ptxt(g,q.d.toUpperCase(),X+13,y+12,'#8f96c8');const s=own?'YOURS':num(q.price);ptxt(g,s,X+176-pfw(s),y+12,own?'#7abeaf':gold>=q.price?'#ffd040':'#8a6a50')});k=PLL[S.sel];if(OWNED.has(k))S.pk=k}
else{k=S.pk;const L=airOwn();ptxt(g,PTYPES[k].n.toUpperCase(),X+14,Y+38,'#8ff0ff');if(L.length>1){const s='Q  NEXT PLANE';ptxt(g,s,X+176-pfw(s),Y+38,'#ffcc30');GPB.push({x:X+100,y:Y+34,w:80,h:11,f:()=>airNext()})}
UPAK.forEach((u,i)=>{const U=UPA[u],n=PUP[k][u],y=Y+47+i*21,no=PTYPES[k].opt.hov&&!'tgf'.includes(u);row(i,y,21,()=>{if(S.sel===i&&!mv)fitPlane(k,u);S.sel=i});txt(U.n,X+14,y+2,no?'#52577d':'#e6ecff');if(!no)for(let q=0;q<3;q++){R(g,X+98+q*13,y+2,11,7,q<n?'#2affc0':u==='f'&&q<PFO[k]?'#1c6a5a':'#26284c');if(q===n)R(g,X+98+q*13,y+8,11,1,'#ffcc30')}
const p=upaPrice(k,u),s=no?'-':n>2?u==='f'?'BIGGEST':'BEST':p?num(p):'YOURS';ptxt(g,s,X+176-pfw(s),y+3,n>2?'#2affc0':gold>=p?'#ffd040':'#8a6a50');ptxt(g,no?'NOT FOR THE HOVERJET':n>2?U.tn[3].toUpperCase()+' FITTED':U.tn[n+1].toUpperCase()+'  '+U.pc[n]+' '+U.u,X+14,y+13,'#8f96c8')});const u=UPAK[S.sel];if(u&&PUP[k][u]<3)u2={...PUP[k],[u]:PUP[k][u]+1}}
const q=PTYPES[k];txt(S.own&&u2?UPA[UPAK[S.sel]].tn[PUP[k][UPAK[S.sel]]+1]:q.n,rx+83,Y+22,'#ffffff','center');R(g,rx,Y+34,168,52,'#101a3c');for(let i=0;i<52;i++)R(g,rx,Y+34+i,168,1,shade('#101a3c',Math.round(i*.7)));for(let i=0;i<5;i++){const x=rx+((i*47+400-t*(6+i*3))%190+190)%190-20,y=Y+39+i*10;g.save();g.beginPath();g.rect(rx,Y+34,168,52);g.clip();g.globalAlpha=.35;R(g,x,y,26,3,'#c8d4ff');R(g,x+4,y-2,16,2,'#c8d4ff');g.restore()}
{const im=PIC[k]||(drawPlaneIcon(k,-99,-99),PIC[k]),s=g.imageSmoothingEnabled;g.imageSmoothingEnabled=false;g.drawImage(im,rx+27,Y+28+Math.round(Math.sin(t*1.6)*2),115,67);g.imageSmoothingEnabled=s}planeStats(rx,Y+92,k,u2);
if(!S.own){const own=OWNED.has(k);gpBtn(rx,Y+157,168,17,()=>buyPlane(k),{t:own?'Yours':'Buy  '+num(q.price),off:own,c:gold>=q.price?'#ffd040':'#a07a60'})}else{const u=UPAK[S.sel],no=q.opt.hov&&!'tgf'.includes(u),best=PUP[k][u]>2,dn=u==='f'&&PUP[k].f>0;if(dn)gpBtn(rx+88,Y+157,80,17,()=>tankDown(),{t:'Smaller',c:'#88e0cb'});gpBtn(rx,Y+157,dn?84:168,17,()=>fitPlane(k,u),{t:no?'Not for this one':best?dn?'Biggest':'Best part fitted':'Fit it  '+num(upaPrice(k,u)),off:no||best,c:'#ffd040'})}
return S.own?UPAK[S.sel]==='f'&&PUP[S.pk].f?'R PUTS A SMALLER TANK BACK, FREE':'TOP SPEED AND ALTITUDE WITH THE LANDING GEAR UP':'THIN AIR UP HIGH CARRIES LESS. BETTER WINGS FLY HIGHER.'}
