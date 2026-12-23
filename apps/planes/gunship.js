// The police gunship that comes when the police want you badly: a flat, angular machine on two turning engine pods.
// It took the place of the old police airship. Keep the "//@" lines as they are.
//@ GNS new
// points measured from its middle, nose to the right: searchlight, gun, engine pods, blue and red lights
const GNS={w:176,h:80,lamp:[13,15],gun:[-9,16],pods:[[-46,8],[40,8]],lights:[[-22,-17],[-14,-17],[-6,-17]]};
//@ paintGunship new
function paintGunship(c,P,o,k){const {Q,L,hull,blade,can,intake,eye,slits}=k,rp=P.ramp,OL='#07070f';
// far fin and stub wing, then twin fins at the back
blade([[-50,-6],[-62,-22],[-70,-22],[-66,-4]],4,P.nc,1,2);blade([[34,-4],[20,-15],[8,-15],[10,-4]],4,P.nc,1,2);
hull([[-68,-4],[-50,-9],[-26,-15],[2,-15],[22,-12],[44,-7],[68,3]],[[-68,3],[-48,8],[-22,12],[20,13],[46,11],[60,8],[68,5]],13);
// cockpit: a low band of dark glass under a heavy brow
can(26,50,-5,9,38);hull([[-30,-17],[-22,-20],[0,-20],[14,-15]],[[-30,-14],[-22,-13],[0,-13],[14,-13]],9);
// armour plates, vents and the light line that runs along the body
L(-66,0,-24,-2,OL);L(-24,-2,26,-2,OL);L(26,-2,64,4,OL);for(let x=-60;x<24;x++)if(x%14)Q(x,4,1,1,P.nc);L(-24,-14,-24,10,rp[4]);L(4,-14,8,11,rp[4]);L(-23,-13,-23,10,rp[1]);slits(-58,-4,5);intake(18,-9,16,5);
for(let i=0;i<4;i++){Q(48+i*3,6,2,3,OL);Q(48+i*3,7,1,1,P.nc2)}eye(61,3);Q(66,4,7,1,rp[1]);
// belly: gun ring and searchlight box
Q(-19,13,20,3,OL);Q(-18,13,18,1,rp[3]);Q(7,12,12,5,OL);Q(8,12,10,3,rp[2]);Q(14,13,4,3,'#fff6d0');
// engine pods
for(const [px,py] of GNS.pods){hull([[px-17,py-6],[px-11,py-9],[px+10,py-9],[px+17,py-3]],[[px-17,py+4],[px-11,py+7],[px+11,py+7],[px+17,py+4]],7);Q(px-12,py+8,24,3,OL);for(let i=0;i<5;i++)Q(px-11+i*5,py+8,3,2,o.pv>0?'#e0fbff':rp[3]);Q(px-8,py-4,16,1,P.nc);Q(px-8,py-1,16,3,OL);for(let i=0;i<5;i++)Q(px-7+i*3,py-1,2,2,rp[4])}
blade([[-48,-6],[-60,-26],[-69,-26],[-68,-2]],2,P.nc,1,2);L(-50,-9,-61,-25,rp[0]);Q(-65,-20,4,8,P.nc2);Q(-64,-19,2,6,'#ffffff');
if(o.hit>0){c.globalCompositeOperation='source-atop';c.globalAlpha=.6;c.fillStyle='#ffffff';c.fillRect(0,0,c.canvas.width,c.canvas.height);c.globalAlpha=1;c.globalCompositeOperation='source-over'}}
//@ gunPic new
const GNC={},gunPic=hit=>GNC[hit]=GNC[hit]||(()=>{const c=document.createElement('canvas');c.width=GNS.w;c.height=GNS.h;paintPlane(c.getContext('2d'),POLP,{gs:1,fly:1,pv:40,pilot:1,hit});return c})();
//@ inGunship new
const inGunship=(z,dx,dy)=>{const x=dx*z.f;return Math.abs(x)<66&&dy>-16+Math.abs(x)*.14&&dy<14||x>-70&&x<-48&&dy>-26&&dy<4};
//@ drawGunship new
function drawGunship(z){const f=z.f,x=Math.round(z.x-camX),y=Math.round(z.y-camY),tilt=clamp(z.vx*.0022,-.14,.14);g.save();g.translate(x,y);g.rotate((z.rot||0)+tilt);
if(!z.dead)for(const [px,py] of GNS.pods)drawJet(px*f,py+11,Math.PI/2-tilt*2,20,9,.75);
g.save();g.scale(f,1);g.drawImage(gunPic(z.hit>0?1:0),-GNS.w/2,-GNS.h/2);g.restore();
const bl=(t*5|0)%2;GNS.lights.forEach(([lx,ly],i)=>{R(g,lx*f-3,ly-5,6,2,(i+bl)%2?'#ff3050':'#3a8cff')});R(g,(f>0?-20:-8),-9,27,8,'#07070f');ptxt(g,'POLICE',f>0?-18:-6,-7,'#e6ecff');
{const gx=GNS.gun[0]*f,gy=GNS.gun[1],a=z.ga-(z.rot||0)-tilt,c=Math.cos(a),s=Math.sin(a);for(const d of [-1.5,1.5])for(let e=2;e<16;e++)R(g,Math.round(gx+c*e-s*d),Math.round(gy+s*e+c*d),2,2,e>13?'#07070f':'#5a5b7e');disc(g,gx,gy,4,'#07070f');disc(g,gx,gy,3,'#74759a')}
g.restore();if(!z.dead&&z.hp<z.max){R(g,x-30,y-46,60,3,'#2a0a1e');R(g,x-30,y-46,Math.round(60*z.hp/z.max),3,'#ff3f8a')}}
//@ updGunship new
function updGunship(z,dt,T0){z.prop=(z.prop||0)+dt*30;
if(z.dead){z.vy+=150*dt;z.y+=z.vy*dt;z.x+=z.vx*dt*.5;z.rot+=dt*.5*z.f;for(let i=0;i<3;i++)if(Math.random()<dt*20)P.push({x:z.x+(Math.random()-.5)*90,y:z.y+(Math.random()-.5)*20,vx:(Math.random()-.5)*20,vy:-40-Math.random()*30,g:0,l:.5,m:.5,s0:1,s1:1,c:Math.random()<.5?'#ff8a30':'#ffd070',a:1,add:1});
if(Math.random()<dt*14)P.push({x:z.x+(Math.random()-.5)*100,y:z.y-10,vx:(Math.random()-.5)*10,vy:-18,g:0,l:2,m:2,s0:3,s1:10,c:'#2a2420',a:.55});
if(z.y>=gAt(z.x)-22){boom(z.x,z.y,2);boom(z.x-34,z.y+4,1);boom(z.x+34,z.y+4,1);COIN.push({x:z.x,y:gAt(z.x)-14,vy:-150,n:40,l:60,rest:0});z.gone=1}return}
const tx=z.leave?(T0.x<z.x?z.x+600:z.x-600):T0.x;z.vx+=(clamp((tx-z.x)*.4,-64,64)-z.vx)*Math.min(1,dt*1.1);z.x+=z.vx*dt;if(Math.abs(z.vx)>4)z.f=Math.sign(z.vx);
const ty=clamp(T0.y-110,60,Math.min(200,gAt(z.x)-130));z.y+=(clamp(ty-z.y,-34,34)+Math.sin(z.prop*.06)*5)*dt;if(z.leave&&Math.abs(z.x-T0.x)>900)z.gone=1;
const sx=z.x+z.f*GNS.lamp[0],sy=z.y+GNS.lamp[1];z.la+=angD(Math.atan2(T0.y-sy,T0.x-sx),z.la)*Math.min(1,dt*1.5);
const gxp=z.x+z.f*GNS.gun[0],gyp=z.y+GNS.gun[1];z.ga+=angD(Math.atan2(T0.y-gyp,T0.x-gxp),z.ga)*Math.min(1,dt*3);const dist=Math.hypot(T0.x-gxp,T0.y-gyp);z.cd-=dt;
if(!z.leave&&canShootAt()&&dist<440&&z.cd<=0&&z.burst<=0){z.burst=3;z.bt=0}
if(z.burst>0){z.bt-=dt;if(z.bt<=0){z.burst--;z.bt=.16;const ba=z.ga+wob(.12),bx=gxp+Math.cos(ba)*15,by=gyp+Math.sin(ba)*15;EB.push({x:bx,y:by,vx:Math.cos(ba)*620,vy:Math.sin(ba)*620,l:1.2,dmg:15,c:'#ff8a3a',c2:'#ffd0a0'});FL.push({x:bx,y:by,a:ba,l:.06});if(z.burst===0)z.cd=2.4}}
if(z.hp<z.max*.5&&Math.random()<dt*8)P.push({x:z.x+(Math.random()-.5)*80,y:z.y-8,vx:(Math.random()-.5)*10,vy:-14,g:0,l:2,m:2,s0:2,s1:8,c:'#3a3430',a:.5})}
