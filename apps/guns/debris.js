// Dropped guns and pieces. Keep the "//@" lines as they are.
//@ DEB 3o18ht
const DEB=[],GCV=new Map();
//@ dropDebris 1akpq4l
function dropDebris(o,hat,gr,life){dropGold(o);if(hat)DEB.push({x:o.x-o.face*2,y:o.y-24,vx:-o.face*(30+Math.random()*30),vy:-110-Math.random()*30,r:0,vr:-o.face*(7+Math.random()*5),img:hat,ox:6,oy:3,l:life,rest:0});
// an enemy's gun lies there to be picked up, yours only falls with you and stays yours
const id=gr===0||gr===HAND?null:gunByGrid(gr||WEAP.pistol.grid);if(id&&o!==pl){lootGun(o,id);return}
if(gr!==0&&gr!==HAND)DEB.push({x:o.x+o.face*8,y:o.y-21,vx:o.face*(40+Math.random()*40),vy:-80-Math.random()*30,r:o.ang||0,vr:o.face*(9+Math.random()*6),img:gunCanvas(gr||WEAP.pistol.grid),ox:0,oy:2,l:life,rest:0})}
