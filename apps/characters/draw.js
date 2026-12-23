// Drawing people: police, passers-by, guests in clubs and restaurants. Keep the "//@" lines as they are.
//@ drawFolk 1eqsbld
function drawFolk(b){for(const v of b.folk){v.L=v.L||Object.assign(mkLook(v.sd),v.lk||{});if(v.dance){v.y=v.oy-Math.abs(Math.sin(t*5.2+v.sd))*3;if(((t*1.3+v.sd)%3)<.02)v.face*=-1;v.ang=v.face>0?Math.sin(t*5.2+v.sd)*.9:Math.PI-Math.sin(t*5.2+v.sd)*.9}drawCiv(v)}}
//@ drawCop lrqv31
function drawCop(c){const sx=Math.round(c.x-camX),sy=Math.round(c.y-camY),L=copLook(c);
if(c.dead){const a=c.dt>26?Math.max(0,(30-c.dt)/4):1;bloodPool(c,c.dt,a);drawRig(c,L,{noArm:1,a});thudCheck(c,c.dt,.4);return}
if(c.hurt>0&&(t*24|0)%2){easePose(c);return}drawRig(c,L,{gun:c.tk||c.back||c.wk||c.brw>t||c.atk||pl.detained===c?null:gunSpec(c.grid||WEAP.pistol.grid)});if(c.ko>0){thudCheck(c,2-c.ko,.3);stars(c);return}
if(c.hostile){R(g,sx,sy-46,2,5,'#ff3030');R(g,sx,sy-40,2,2,'#ff3030')}{const mh=c.mh||(c.sn?60:50);if(c.hp<mh){R(g,sx-8,sy-50,16,2,'#3a1010');R(g,sx-8,sy-50,Math.round(16*Math.max(0,c.hp)/mh),2,'#e03030')}}}
//@ drawCiv 1h2v7dk
function drawCiv(v){if(v.dead){const a=v.dt>26?Math.max(0,(30-v.dt)/4):1;bloodPool(v,v.dt,a);drawRig(v,v.L,{noArm:1,a});thudCheck(v,v.dt,.4);return}if(v.hurt>0&&(t*24|0)%2){easePose(v);return}drawRig(v,v.L);if(v.ko>0)stars(v)}
