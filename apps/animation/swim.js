// Swimming. Keep the "//@" lines as they are.
//@ drawSwimmer 1mksj6a
function drawSwimmer(){const u=pl.sph??1;pl.swA=pl.sidle?.5+.25*Math.sin(t*3.2):u<.18?1-u/.18:Math.min(1,(u-.18)/.6)**.7;const f=pl.sface||pl.face||1,ang=pl.sa??-Math.PI/2,a2=(f>0?ang:Math.PI-ang)+Math.PI/2,fc=pl.face;pl.face=f;drawRig(pl,MYL,{noShadow:1,rot:a2,lift:-7});pl.face=fc}
