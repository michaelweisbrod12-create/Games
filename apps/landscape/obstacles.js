// Where crates, carts, benches and trash cans stand. Keep the "//@" lines as they are.
//@ OBS hcdkcb
const OBS=[],OK={crate:[16,16,60],barrels:[26,18,80],cart:[40,20,100],stall:[48,18,120],crates2:[20,30,90],sandbag:[30,14,140],kiosk:[24,36,150],column:[14,44,200],boiler:[28,30,180],pipes:[34,14,160],bench:[30,12,60],planter:[26,14,90],mailbox:[12,22,120],trunks:[24,22,70],barricade:[32,20,90],hay:[28,18,70],coalcart:[36,22,140],booth:[16,38,160],gears:[30,30,220],fountain:[22,25,200],automaton:[22,28,160],can:[14,23,400]};
//@ canPlace or8z49
function canPlace(x0,x1){if(x0<12*T||(x1>418*T&&x0<964*T)||x1>1438*T)return false;if(x1>211*T&&x0<254*T)return false;if(x1>154*T&&x0<162*T)return false;if(x0<24*T&&x1>16*T)return false;if(x1>136*T-12&&x0<136*T+28)return false;
for(const b of B){const dx=(b.x+b.d)*T+8;if(x1>dx-16&&x0<dx+16)return false}for(const c of COPS)if(x1>c.ox-16&&x0<c.ox+16)return false;
for(let tx=Math.floor(x0/T);tx<=Math.floor((x1-1)/T);tx++)if(O(tx,GY)!==STREET)return false;for(const o of OBS)if(x1>o.x0-10&&x0<o.x1+10)return false;return true}
//@ addObs 18ijlph
function addObs(k,x0){const [w,h,hp]=OK[k];x0=Math.round(x0);if(!canPlace(x0,x0+w))return false;OBS.push({k,x0,x1:x0+w,h,hp,max:hp,dz:11,sd:OBS.length*7+3});return true}
//@ addObs+1 r85aul
for(const [a,b2] of [[60,77],[163,176],[268,283]])for(let x=a*T;x<b2*T;){if(hsh(x,5)%2===0&&addObs('cart',x))x+=OK.cart[0]+70;else x+=24}
//@ addObs+2 cb0fcn
{const KL=['crate','barrels','crates2','sandbag','kiosk','column','boiler','pipes','bench','planter','mailbox','trunks','barricade','hay','coalcart','booth','gears','fountain','automaton','crate','barrels','sandbag'];let n=0;for(let x=26*T;x<418*T;){const k=KL[hsh(n,9,4)%KL.length];if(addObs(k,x)){n++;x+=OK[k][0]+14+hsh(x,8)%40}else x+=6}}
//@ drawCan 164fuf9
function drawCan(o,x,b){const up=o.op>0?Math.min(1,o.op*5):0,l=Math.round(5*up);R(g,x+1,b-18,12,18,'#141014');R(g,x+2,b-17,10,16,'#343a66');R(g,x+2,b-17,3,16,'#4c5488');R(g,x+10,b-17,2,16,'#262a4c');for(let i=0;i<4;i++)R(g,x+3+i*2+(i>1?1:0),b-15,1,12,i<2?'#5c659c':'#2a2f55');R(g,x+2,b-4,10,1,'#20233f');
R(g,x+4,b-13,6,6,'#0c1a24');R(g,x+5,b-12,1,3,'#2affc0');R(g,x+8,b-12,1,3,'#2affc0');R(g,x+6,b-12,2,1,'#2affc0');R(g,x+6,b-9,2,1,'#2affc0');
R(g,x+2,b-19,10,2,'#0a0a14');if(l){for(let i=0;i<12;i++)R(g,x+1+i,b-21-Math.round(l*i/11),1,3,i<2?'#141014':'#5c659c')}else{R(g,x,b-22,14,4,'#141014');R(g,x+1,b-21,12,2,'#5c659c');R(g,x+1,b-21,12,1,'#7a84bc')}R(g,x+5,b-23-l,4,1,'#38e8ff')}
//@ KD 16l65to
const KD={crate:[7,'k','#565f96'],barrels:[6,'k','#3f4680'],cart:[6,'k','#4a5088'],stall:[6,'w','#4a5088'],crates2:[7,'k','#5c659c'],sandbag:[6,'k','#6a73a8'],kiosk:[6,'w','#4d7d73'],column:[6,'k','#6a6f92'],boiler:[6,'w','#8a5cff'],pipes:[6,'k','#6a6c92'],bench:[5,'w','#434980'],planter:[6,'k','#3a7466'],mailbox:[5,'w','#7be8f8'],trunks:[6,'k','#3a4070'],barricade:[4,'k','#2a93ac'],hay:[7,'k','#68dff4'],coalcart:[6,'k','#30313f'],booth:[6,'w','#54408a'],gears:[4,'w','#5a55a8'],fountain:[6,'w','#7d82aa'],automaton:[6,'w','#7c80a6'],can:[4,'k','#4c5488']},KRND={barrels:[[0,13],[13,13]],column:[[0,14]],fountain:[[0,22]]};
