// Jumping to one of those places. Keep the "//@" lines as they are.
//@ dvGo 1rugkrp
function dvGo([n,s,x,f]){const drv=pl.car&&!pl.trn&&!CAR.dead&&!f&&hasRoad(s);dvClear();pl.trn=null;if(pl.plane){pl.plane=false;resetPlane()}if(pl.car&&!drv){pl.car=false;parkCar()}
if(f)f();else{inside=null;curSec=s;const X=(SEC[s].x0+x)*T+8;if(drv){Object.assign(CAR,{gar:0,x:X,ly:laneY(2),lane:2,dir:1,turn:1,vx:0,vl:0,w:null,yw:null,perp:0,ut:null});pl.x=X;pl.dz=0}else{placeIn(X,gAt(X));pl.dz=9}camX=Math.round(clamp(X-VWz/2,SEC[s].x0*T,SEC[s].x1*T-VWz))}fade=1;pl.grace=5;msg=n;msgT=1.6;if(curSec===HWS2){if(pl.car)carOn(-1,laneY(0),200);hwOn()}else if(HWC!==null)hwOff()}
