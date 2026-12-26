// Choosing an upgrade: five cards (UPR.cards), and the bar that fills. New, not in the demo yet. Keep the "//@" lines as they are.
// While UPC is set the game stands still. Mouse, W and S with E, or 1 to 5 choose, Esc waits for later: the same cards come back.
//@ UPC new
let UPC=null,upAt=0,upWait=[];
//@ upOpen new
function upOpen(){const L=upLeft();if(!(UPP>0)||!L.length)return;const ok=upWait.length&&upWait.every(u=>L.includes(u));if(!ok){for(let i=L.length-1;i>0;i--){const j=Math.random()*(i+1)|0;[L[i],L[j]]=[L[j],L[i]]}upWait=L.slice(0,UPR.cards)}UPC=upWait;upAt=0;msgT=0;mdown=false;rdown=false}
//@ upTake new
function upTake(i){const u=UPC&&UPC[i];if(!u)return;const m=upMax();UPL.push(u.id);UPP--;UPC=null;upWait=[];upFit();pl.hp=Math.max(1,Math.min(upMax(),pl.hp+Math.max(0,upMax()-m)));saveUp();msg=u.n;msgT=1.6;for(const k in K)K[k]=0}
//@ upKey new
function upKey(code){const n=UPC.length;if(code==='KeyW'||code==='ArrowUp')upAt=(upAt+n-1)%n;else if(code==='KeyS'||code==='ArrowDown')upAt=(upAt+1)%n;else if(code==='Enter'||code==='KeyE')upTake(upAt);else if(/^Digit[1-9]$/.test(code))upTake(code[5]-1);else if(code==='Escape'||code==='KeyU')UPC=null}
//@ upRects new
function upRects(W,H){const h=46,w=280,y0=Math.round(H/2-(UPC.length*(h+4)-4)/2+6);return UPC.map((u,i)=>({x:Math.round(W/2-w/2),y:y0+i*(h+4),w,h}))}
// x and y in the measure of the HUD
//@ upClick new
function upClick(x,y,W,H){upRects(W,H).forEach((r,i)=>{if(UPC&&x>=r.x&&x<r.x+r.w&&y>=r.y&&y<r.y+r.h)upTake(i)})}
//@ upDraw new
function upDraw(W,H,hx,hy){const big=(s,x,y,c)=>{g.save();g.translate(x,y);g.scale(1.5,1.5);ptxt(g,s,0,0,c);g.restore()};g.globalAlpha=.68;R(g,0,0,W,H,'#0b0918');g.globalAlpha=1;const rs=upRects(W,H);txt('CHOOSE AN UPGRADE',W/2,rs[0].y-30,'#8ff0ff','center');
if(hx!==upDraw.x||hy!==upDraw.y){upDraw.x=hx;upDraw.y=hy;rs.forEach((r,i)=>{if(hx>=r.x&&hx<r.x+r.w&&hy>=r.y&&hy<r.y+r.h)upAt=i})}
rs.forEach((r,i)=>{const u=UPC[i],on=i===upAt,n=upCount(u.id),m=u.max||3;R(g,r.x,r.y,r.w,r.h,on?'#8045ff':'#2d2856');R(g,r.x+1,r.y+1,r.w-2,r.h-2,on?'#241b52':'#15122b');if(on)R(g,r.x+1,r.y+1,4,r.h-2,'#8045ff');
txt(u.n,r.x+14,r.y+6,on?'#ffffff':'#c8d0f8');big(u.good,r.x+14,r.y+20,'#5cf07a');if(u.bad)big(u.bad,r.x+14,r.y+33,'#ff6a70');
for(let k=0;k<m;k++)R(g,r.x+r.w-12-(m-1-k)*9,r.y+7,6,6,k<n?'#ffd040':k===n&&on?'#8ff0ff':'#3a3568')});
const y=rs[rs.length-1].y+rs[0].h+10;txt('1 to '+rs.length+' or click    Esc later',W/2,y,'#8f96c8','center')}
// The bar under the health, w wide, and the hint when a choice waits
//@ upBar new
function upBar(x,y,w){if(!upLeft().length)return;R(g,x,y,w,3,'#16222e');R(g,x,y,Math.round(w*(UPP>0?1:Math.min(1,UPX/upNeed()))),3,'#ffd040');if(UPP>0)txt('U  Choose an upgrade'+(UPP>1?' ('+UPP+')':''),x,y+8,(t*2|0)%2?'#ffd040':'#fff0b0')}
