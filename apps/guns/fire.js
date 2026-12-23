// Pulling the trigger, every step: firing, reloading, spread, kick, muzzle flash, the shell. What tonics and repair kits do is in the Consumables app. A stretch of update in the demo. The function around it is only for this app. Keep the "//@" lines as they are.
function fireStep(dt, fire, hx, hy) {
//@ update:fire b1j3pj
if(!pl.plane){const cur=HB[sel],Wp=cur?WEAP[cur.id]:null,am=attMods(cur);pl.grid=Wp&&!Wp.isAmmo?gridFor(cur):HAND;
if(pl.reloading>0){if(sel!==pl.relSlot||!cur||pl.dying>0)pl.reloading=0;else{pl.reloading-=dt;if(pl.reloading<=0){pl.reloading=0;finishReload()}}}
if(wantReload){wantReload=false;startReload()}
if(FS&&(!Wp||!Wp.rod||inside||pl.swim))FS=null;if(!Wp||Wp.isAmmo||Wp.knife){if(fire&&cd<=0)meleeStart(!!Wp&&!!Wp.knife)}else if(Wp.rod){fishTick(fire,prevFire,dt)}else if(Wp.tonic){/*@ update:use */}
else if(pl.reloading>0||cur&&cur.jam){}else if(fire&&cd<=0&&Wp.mag&&magOf(cur)<=0){cd=.25;if(reserveOf(Wp.ammo)>0)startReload();else{msg='Out of '+WEAP[Wp.ammo].name;msgT=1}}
else if(fire&&cd<=0){cd=Wp.cd;if(Wp.mag&&!SET.dev)cur.mag=magOf(cur)-1;if(Wp.mag&&!pl.car&&magOf(cur)>0&&Math.random()<jamOdds(Wp)*JMO)jamSet(cur);pl.kick=1;pl.sinceShot=0;const spr=aimErr(Wp)*am.spr;pl.inst=Math.min(1,pl.inst+(Wp.kickI||0));pl.spread=Math.min(Wp.maxB,(pl.spread||0)+Wp.bloom*am.spr);
const mz=pl.car?12:Wp.muzzle+am.mz,mp=pl.car?null:pl.mzp,ox=mp?mp.x:hx+Math.cos(pl.ang)*mz,oy=mp?mp.y:hy+Math.sin(pl.ang)*mz;
const FA=[];for(let n=0;n<Wp.pellets;n++){const ba=SC.on&&Wp.scope?scAng(ox,oy):pl.ang+(Math.random()*2-1)*(spr+Wp.base*(1-.35*(pl.ads||0)))*(Wp.pellets>1?1:Math.sqrt(Math.random()));const sh={x:ox,y:oy,vx:Math.cos(ba)*Wp.speed,vy:Math.sin(ba)*Wp.speed,l:Wp.life*(Wp.pellets>1?.8+Math.random()*.4:1),dmg:Wp.dmg,c:Wp.col,ln:!Wp.scope&&onLines(),hv:Wp.scope};FA.push(ba);if(pl.duck&&pl.dkT!=null){sh.ig=CVR.filter(c=>c.over).map(c=>c.o);const st=crouchBlock(ba,hy,ox,oy);if(st){sh.x=st.x;sh.y=st.y;coverHit(sh);continue}}{const d=dzOf(pl),q=boxSeg(pl.x,hy+d,ox,oy+d,d);if(q){sh.x=q.x;sh.y=q.y-d;sh.dz=d;coverHit(sh);continue}}BUL.push(sh)}
FL.push({x:ox,y:oy,a:FA.length>1?pl.ang:FA[0],as:FA,sp:Wp.speed,pw:clamp(Math.sqrt(Wp.dmg*Wp.pellets/10)*(Wp.speed/700),.6,2.4)*(am.sil?.3:1),l:Wp.flash||.07});if(!inside){for(const c of COPS)if(!c.dead&&(canSee(c)||(!am.sil&&Math.hypot(c.x-pl.x,c.y-pl.y)<260))){if(!wanted)crime(14,26);if(!c.hostile)c.cd=Math.max(c.cd||0,.35+Math.random()*1.1);c.hostile=true}if(Wp.scope){SC.rk=26*zoom;SHK=Math.max(SHK,SC.on?0:.12)}if(!am.sil){GUNT=0;GUNX=pl.x;GNT=0;GNX=pl.x;heatShot()}for(const v of CIV)if(!v.vendor&&!v.dead&&!v.gone&&Math.abs(v.x-pl.x)<(am.sil?70:420))scare(v,{p:5,f:!am.sil,x:pl.x})}if(Wp.shell){const ex=hx+Math.cos(pl.ang)*7,ey=hy+Math.sin(pl.ang)*7-1;SHL.push({x:ex,y:ey,vx:-pl.face*(45+Math.random()*45)+pl.vx*.5,vy:-(90+Math.random()*60),r:Math.random()*6,vr:(Math.random()<.5?-1:1)*(14+Math.random()*10),t:Wp.shell,l:5,rest:0});if(SHL.length>60)SHL.shift()}puff(ox,oy,2,'#c8c0b8',20)}
}
//@/
}
