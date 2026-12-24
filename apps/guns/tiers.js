// The five tiers a gun can have: names, colors, what they do, how often each one drops, and the glow. New, not in the demo yet. Keep the "//@" lines as they are.
// A gun carries its tier as `tier`, 0 to 4. Without one it is Common, which has exactly the numbers in weapons.js.
// dmg, spr, rel = damage, aim error and reload time compared with Common; odds = how many of 100 dropped guns have this tier.
//@ GTR 16r2q7l
const GTR=[{name:'Common',col:'#b4b8c4',dmg:1,spr:1,rel:1,odds:50},
{name:'Uncommon',col:'#3ddc5a',dmg:1.12,spr:.92,rel:.94,odds:27},
{name:'Rare',col:'#3f8cff',dmg:1.25,spr:.84,rel:.88,odds:14},
{name:'Epic',col:'#b04cff',dmg:1.4,spr:.76,rel:.8,odds:7},
{name:'Legendary',col:'#ffc02e',dmg:1.6,spr:.68,rel:.7,odds:2}];
//@ isGun p5dozg
const isGun=it=>!!(it&&WEAP[it.id].mag);
//@ tierOf 2cq32n
const tierOf=it=>it&&it.tier||0;
//@ tierRoll 9kxyrq
function tierRoll(){let n=Math.random()*GTR.reduce((s,q)=>s+q.odds,0);for(let i=0;i<GTR.length;i++)if((n-=GTR[i].odds)<0)return i;return 0}
//@ HALO 1t899dq
const HALO=new Map(),HALP=7;
//@ haloPic 1d6lxw7
function haloPic(img,k){let m=HALO.get(img);if(!m)HALO.set(img,m=[]);if(m[k])return m[k];const w=img.width+HALP*2,h=img.height+HALP*2,mk=()=>{const c=document.createElement('canvas');c.width=w;c.height=h;return c},sil=mk(),q=sil.getContext('2d'),out=mk(),o=out.getContext('2d');
q.drawImage(img,HALP,HALP);q.globalCompositeOperation='source-in';R(q,0,0,w,h,GTR[k].col);
// rings around the shape of the gun: solid right next to it, fading outwards
for(let d=5;d>0;d--){const ring=mk(),c=ring.getContext('2d'),n=d<2?4:d*8;for(let i=0;i<n;i++){const a=i/n*Math.PI*2;c.drawImage(sil,Math.round(Math.cos(a)*d),Math.round(Math.sin(a)*d))}o.globalAlpha=d<2?1:.12+.05*(5-d);o.drawImage(ring,0,0)}
return m[k]=out}
//@ tierGlow 17fhq8f
function tierGlow(img,x,y,k,rot=0){const w=img.width,h=img.height,p=.5+.5*Math.sin(t*2.6+x*.01);glow(x,y,w*.75+9+k*2,GTR[k].col,.3+.09*k+.14*p);g.save();g.translate(Math.round(x),Math.round(y));if(rot)g.rotate(rot);g.globalAlpha=.75+.25*p;g.drawImage(haloPic(img,k),-(w>>1)-HALP,-(h>>1)-HALP);g.globalAlpha=1;g.drawImage(img,-(w>>1),-(h>>1));g.restore()}
//@ gunByGrid er56h9
const gunByGrid=gr=>Object.keys(WEAP).find(id=>WEAP[id].mag&&WEAP[id].grid===gr);
//@ lootGun k8jxpn
function lootGun(o,id,k=tierRoll()){const W=WEAP[id];GND.push({id,n:1,tier:k,mag:Math.ceil(W.mag*(.3+Math.random()*.5)),x:o.x+o.face*8,y:o.y-21,vx:o.face*(40+Math.random()*40),vy:-110-Math.random()*30,r:0,vr:o.face*(9+Math.random()*6),dz:o.dz||0,in:gKey(),rest:0,gy:o.ground===false?null:o.y,bin:0,l:90});
// too many things around: the oldest gun of an enemy goes first, before anything you put down yourself
if(GND.length>60)GND.splice(Math.max(0,GND.findIndex(q=>q.l!==undefined)),1)}
