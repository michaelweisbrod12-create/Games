// An older pine tree. The demo has two functions with this name and uses the newer one (in tiles.js). Keep the "//@" lines as they are.
//@ pine 1hjutnz
function pine(c,x,base,h,col,hl){R(c,x,base-4,2,4,'#1a1410');const tiers=4+(h>60?1:0),th=h/tiers;for(let y=3;y<h;y++){const ti=(y-3)%th/th,w=Math.max(0,(h-y)*.36*(.55+.45*(1-ti)));R(c,Math.round(x+1-w),base-y,Math.round(w*2)+1,1,col);if(w>1)R(c,Math.round(x+1-w),base-y,1,1,hl)}R(c,x,base-h,2,2,col)}
