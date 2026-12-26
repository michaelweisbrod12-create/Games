// Chest and bag, the slots, which menu is open, the mouse pointer. Keep the "//@" lines as they are.
//@ drawMenus 4v0a0c
function drawMenus(){if(chestOpen){g.globalAlpha=.6;R(g,0,0,VW,VH,'#000');g.globalAlpha=1;panel(VW/2-140,14,280,196);txt(CB.n,VW/2,22,'#8ff0ff','center');
const hv=chestHit(mx,my);CB.a.forEach((it,i)=>slotDraw(CSX(i),CSY(i),it,hv&&hv.A===CB.a&&hv.i===i));
txt('YOUR BAG',VW/2,133,'#8ff0ff','center');HB.forEach((it,i)=>slotDraw(HBX(i),HBY,it,hv&&hv.A===HB&&hv.i===i));
txt(padTxt(CB.gun?'guns only. shift-click moves':'shift-click: quick move'),VW/2,174,CB.no>t?'#ff8a70':'#a4a8d8','center');R(g,VW/2-34,186,68,16,hv==='close'?'#4a3aa0':'#232050');txt('Done',VW/2,190,'#fff','center');
const hit=hv&&hv.A?hv.A[hv.i]:null;if(hit&&!held)txt(WEAP[hit.id].name+(WEAP[hit.id].mag?'  '+magOf(hit)+'/'+magCap(hit):''),VW/2,123,'#e6ecff','center');
if(held)itemDraw(held,(mx|0)+4,(my|0)+4)}
if(shopOpen)drawShop();if(FS&&FS.st==='fight'&&!shopOpen)drawFight();
if(wsOpen)drawWS();if(aptUI)drawAptUI()}
//@ clickSlot 1217h12
function clickSlot(A,i,shift){const BX=CB.a,other=A===BX?HB:BX;if(shift?A===HB&&!gunFit(A[i]):A===BX&&!gunFit(held))return;
if(shift){if(A[i]){const it={...A[i]};addTo(other,it);A[i]=it.n>0?it:null}return}
if(!held){held=A[i];A[i]=null}else if(!A[i]){A[i]=held;held=null}
else if(A[i].id===held.id&&A[i].n<MAXS(held.id)){const k=Math.min(held.n,MAXS(held.id)-A[i].n);A[i].n+=k;held.n-=k;if(held.n<=0)held=null}
else{const tmp=A[i];A[i]=held;held=tmp}}
//@ CSX gmpd1t
const CSX=i=>VW/2-70+(i%5)*28,CSY=i=>38+(i/5|0)*28,HBX=i=>VW/2-126+i*28,HBY=144;
//@ chestHit n2bjnk
function chestHit(x,y){for(let i=0;i<CB.a.length;i++)if(x>=CSX(i)&&x<CSX(i)+26&&y>=CSY(i)&&y<CSY(i)+26)return {A:CB.a,i};for(let i=0;i<HB.length;i++)if(x>=HBX(i)&&x<HBX(i)+26&&y>=HBY&&y<HBY+26)return {A:HB,i};if(x>=VW/2-34&&x<VW/2+34&&y>=186&&y<202)return 'close';return null}
//@ itemDraw xu4u6i
function itemDraw(it,cx,cy){const gr=WEAP[it.id].grid,w=(gr[0].length-6)*2,h=gr.length*2;drawIcon(it.id,cx-(w>>1),cy-(h>>1),2);if(it.n>1)txt(String(it.n),cx+3,cy+3,'#fff')}
//@ slotDraw 1wz9q7z
function slotDraw(x,y,it,hi){R(g,x,y,26,26,hi?'#232050':'#15152c');R(g,x,y,26,1,'#4a3aa0');R(g,x,y+25,26,1,'#4a3aa0');R(g,x,y,1,26,'#4a3aa0');R(g,x+25,y,1,26,'#4a3aa0');if(it)itemDraw(it,x+13,y+13)}
//@ PNTR 1sboj18
const PNTR=['#','##','#+#','#++#','#+++#','#++++#','#+++++#','#++++++#','#+++++++#','#++++####','#+#++#','##.#++#','#...#++#','....###'];
//@ menuOn 6emuec
const menuOn=()=>paused||chestOpen||!!shopOpen||wsOpen||!!aptUI;
//@ drawPointer 1qshbys
function drawPointer(s){if(!menuOn()||aimMode==='pad'&&!PAD.ptr)return;const x=Math.round(mx*s),y=Math.round(my*s);for(let j=0;j<PNTR.length;j++){const r=PNTR[j];for(let i=0;i<r.length;i++)if(r[i]!=='.')R(g,x+i,y+j,1,1,r[i]==='#'?'#0a0a16':'#ffffff')}}
//@ CBH 1yo13ku
const CBH={get a(){return CS},n:'STORAGE LOCKER'};
//@ CB 1w02gnl
let CB=CBH,VDO=0,VDC=null;
