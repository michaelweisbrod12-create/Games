// A small map that the game no longer shows. Keep the "//@" lines as they are.
//@ MINI rx02hh
const MINI=layer(OW/2,MH/2,(c)=>{const col={0:null,1:'#2c2e49',2:'#5c5f80',3:'#2b6a9a',4:'#454b7e',5:'#343861',6:'#5f6284',7:'#14151c',8:'#2b6a9a',9:'#7e87be',10:'#4b5174'};
for(let y=0;y<MH;y+=2)for(let x=0;x<OW;x+=2){const o=O(x,y);if(o===AIR){if(y>GY)R(c,x/2,y/2,1,1,'#1b132b')}else R(c,x/2,y/2,1,1,col[o])}
for(const b of B)if(b.x<OW)R(c,b.x/2,b.top/2,b.w/2,(GY-b.top)/2,b.roof)});
