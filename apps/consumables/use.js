// What a click does with the thing in your hand: heal, cure a limp, pour the gas can out, repair a car or a plane. A stretch of update in the demo. The function around it is only for this app. Keep the "//@" lines as they are.
function useStep(fire){const cur=HB[sel],Wp=cur&&WEAP[cur.id];if(!Wp||!Wp.tonic)return;
//@ update:use 8ujzjj
if(fire&&!prevFire){let ok=0;
if(Wp.gcan){const cr=!CAR.gar&&!CAR.dead&&!inside&&CARS.length&&Math.abs(pl.x-CAR.x)<40,pn=!inside&&!plane.dead&&!plane.sink&&Math.abs(pl.x-plane.x)<44;if(cr||pn){const k=cr?'car':'air',[a,c]=tankOf(k);if(a<c-1){if(cr)MYC().gas=Math.min(c,a+10);else PFU[PTYPE]=Math.min(c,a+10);ok=1;msg='10 L poured into the tank';msgT=1.8}else{msg='The tank is full';msgT=1.4}}else{msg='Stand next to your car or plane to pour it in';msgT=1.8}}else if(Wp.repair){if(Math.abs(pl.x-CAR.x)<34&&CAR.hp<CAR.max&&!inside&&Math.abs(pl.y-(roadTop(CAR.x)-4))<22){CAR.hp=CAR.max;CAR.dead=0;CAR.glass=0;ok=1;sparks(CAR.x,roadTop(CAR.x)+CAR.ly-12);msg='Car repaired';msgT=1.4}else if(Math.abs(pl.x-plane.x)<40&&Math.abs(pl.y-(plane.y+PW))<20&&!plane.dead&&!plane.sink&&plane.hp<plane.max){plane.hp=plane.max;ok=1;sparks(plane.x,plane.y+6);msg='Plane repaired';msgT=1.4}else if(!msgT){msg=plane.hp>=plane.max?'Your plane is in good shape':'Stand next to your parked plane';msgT=1.2}}
else if(pl.hp<MAXHP||(Wp.cure&&(pl.limp>0||pl.slow>0))){const h=Math.min(MAXHP-pl.hp,Wp.heal);pl.hp+=h;if(Wp.cure){pl.limp=0;pl.slow=0}ok=1;TX.push({x:pl.x,y:pl.y-44,s:'+'+Math.round(h),l:1,c:'#5ae080'});puff(pl.x,pl.y-18,8,'#a0ffb0',40)}
if(ok){cur.n--;if(cur.n<=0)HB[sel]=null}}
//@/
}
