// Swimming. Keep the "//@" lines as they are.
//@ swimStep kcrdbx
function swimStep(dt,ix,iy,jp){if(t-(pl.jumpAt??-9)<.35){pl.vy+=640*dt;pl.vx+=(ix*78-pl.vx)*Math.min(1,dt*8);return}const st=waterTop(pl.x,pl.y-8);
if(!pl.swim){pl.swim=1;pl.sph=1;pl.sp=.2;pl.sa=-Math.PI/2;pl.sface=pl.face;if(pl.vy>100)splash(pl.x,st,Math.min(1.6,pl.vy/260));pl.vy*=.3;pl.vx*=.5}
const atS=pl.y-15<st+3;pl.sp-=dt;pl.sph=Math.min(1.5,(pl.sph??1)+dt/.62);
if(jp&&atS){pl.vy=-290;pl.vx=ix*78;pl.swim=0;pl.jumpAt=t;splash(pl.x,st,.6);return}
if(ix||iy){const ay0=atS&&iy<0?0:iy,L=Math.hypot(ix,ay0)||1,ax=ix/L,ay=ay0/L,V=150,kk=Math.min(1,dt*3.5);pl.vx+=(ax*V-pl.vx)*kk;pl.vy+=(ay*V-pl.vy)*kk}
if((ix||iy)&&pl.sp<=0){const ay0=atS&&iy<0?0:iy,L=Math.hypot(ix,ay0)||1,ax=ix/L,ay=ay0/L;pl.sp=.62;pl.sph=0;
for(let i=0;i<4;i++)BUBS.push({x:pl.x-ax*9+(Math.random()-.5)*6,y:pl.y-11-ay*9+(Math.random()-.5)*6,r:.8+Math.random()*1.6,vy:-14-Math.random()*16,ph:Math.random()*6,l:4});if(atS)RIP.push({x:pl.x,y:st,l:.9,m:.9,s:.5})}
const dr=Math.exp(-2.5*dt);pl.vx*=dr;pl.vy*=dr;pl.vy-=16*dt;
if(pl.y-18<st)pl.vy+=((st+14)-pl.y)*20*dt;if(atS)pl.vy+=Math.sin(t*2.4)*7*dt;
pl.sidle=!(ix||iy)&&Math.hypot(pl.vx,pl.vy)<25;
const s2=Math.hypot(pl.vx,pl.vy),ta=s2>30&&!pl.sidle?Math.atan2(atS?Math.max(0,pl.vy):pl.vy,pl.vx):-Math.PI/2,a0=pl.sa??-Math.PI/2;pl.sa=a0+angD(ta,a0)*Math.min(1,dt*6);
if(Math.abs(pl.vx)>12)pl.sface=Math.sign(pl.vx);else if(ix)pl.sface=ix;
if(!atS&&Math.random()<dt*.9)BUBS.push({x:pl.x+(pl.sface||1)*3,y:pl.y-20,r:.6+Math.random(),vy:-18,ph:Math.random()*6,l:4})}
