// Buying, selling, fitting parts, saving. Needs the shops, so the mini game does not load it. Keep the "//@" lines as they are.
//@ CARS+1 1agorfw
try{const q=JSON.parse(localStorage.getItem('geneva_cars'));if(q&&Array.isArray(q.cars)){const L=q.cars.filter(c=>c&&CARM[c.id]).map(c=>{const n=newCar(c.id);for(const k of UPK)n.up[k]=Math.min(3,Math.max(0,(c.up||{})[k]|0));n.wr=clamp(+c.wr||0,0,.6);n.hp=carHpMax(n);if(c.hp>0)n.hp=Math.min(n.hp,c.hp);n.fo=Math.max(n.up.f,Math.min(3,c.fo|0));n.imp=c.imp?1:0;if(CARM[c.id].cargo){n.guns=c.guns;n.box=c.box}n.gas=c.gas>=0?Math.min(+c.gas,tankL(n)):tankL(n);return n});if(L.length||!q.cars.length){CARS=L;CUR=Math.max(0,Math.min(L.length-1,q.cur|0))}SPOTS=SPOTC.some(s=>s[0]===q.spots)?q.spots:1;while(SPOTS<CARS.length)SPOTS++;if(q.gold>=0)GOLD0=q.gold|0}}catch(e){}
//@ upPrice mqzfkr
const upPrice=(c,k)=>{const n=c.up[k];return n>2||k==='f'&&n<c.fo?0:Math.round(UPG[k].pr[n]*(.8+CARM[c.id].price/15000)/50)*50};
//@ carWorth 1qwwmra
const carWorth=c=>{let v=CARM[c.id].price;for(const k of UPK)for(let i=0;i<c.up[k];i++)v+=Math.round(UPG[k].pr[i]*(.8+CARM[c.id].price/15000)/50)*50;return Math.round(v*.6/10)*10};
//@ saveCars 1w8q0hf
function saveCars(){MYC().hp=Math.max(1,Math.round(CAR.hp>0?CAR.hp:CAR.max*.25));try{localStorage.setItem('geneva_cars',JSON.stringify({cars:CARS,cur:CUR,spots:SPOTS,gold:SET.dev?realGold:gold}))}catch(e){}}
//@ outCar 1329q2w
function outCar(){parkCar();const h=clamp(MYC().hp,1,CAR.max);Object.assign(CAR,{gar:0,x:DLK(),lane:0,ly:8,dir:-1,turn:-1,hp:h,w:null})}
//@ buyCar 1tsh3m7
function buyCar(id){const S=shopOpen,M=CARM[id],r=pl.trn;if(freeSpots()<1){S.say='Garage full. Sell a car or add a spot at Rochat Construction.';return}if(!pay(M.price))return;if(CARS.length&&!(r&&r.foot))MYC().hp=Math.max(1,CAR.hp);
CARS.push(newCar(id));CUR=CARS.length-1;applyCar(true);if(S.drv){r.foot=1;r.out=1}else outCar();S.say='Yours! It stands right outside.'+(CARS.length>1?' Your other car goes home.':'');saveCars()}
//@ sellCar 11y9h53
function sellCar(i){const S=shopOpen,c=CARS[i],r=pl.trn;if(!c){S.say='You have no car to sell.';return}if(c.imp){S.say='That car is at the tow yard. Get it back first.';return}if(cargoFull(c)){S.say='There are still things in the van. Take them out first.';return}const v=carWorth(c),me=i===CUR;gold+=v;CARS.splice(i,1);if(me){CUR=0;applyCar(true);if(S.drv){r.foot=1;r.out=0}else parkCar();CAR.hp=clamp(MYC().hp,1,CAR.max)}else if(i<CUR)CUR--;S.say='Sold the '+CARM[c.id].n+' for '+num(v)+' gold.'+(CARS.length?'':' You are on foot now.');S.sel=clamp(S.sel,0,Math.max(0,CARS.length-1));saveCars()}
//@ fitPart 1o8xvu6
function fitPart(k){const S=shopOpen,c=CARS[S.ci],n=c.up[k];if(k==='fix'){const p=fixPrice(c);if(!p){S.say='Nothing to repair on this one.';return}if(!pay(p))return;c.hp=carHpMax(c);if(S.ci===CUR){CAR.hp=CAR.max;CAR.glass=0;CAR.dead=0}S.say=(c.wr||0)<.005?'Good as new.':'It runs, but old damage stays. Only the body shop by the dealer takes that out.';saveCars();return}
if(n>2){S.say='There is nothing better than that.';return}if(!pay(upPrice(c,k)))return;c.up[k]++;if(k==='f')c.fo=Math.max(c.fo,c.up.f);if(S.ci===CUR)applyCar();saveCars();const r=simCar(c);S.say=UPG[k].tn[n+1]+' fitted.'+(k==='t'&&r.lim>.25||k==='b'&&r.blim?' But the tires cannot take it all, they will smoke!':'')}
//@ fixPrice 1h9r4hm
const fixPrice=c=>{const h=c===MYC()?CAR.hp:c.hp,M=CARM[c.id],mx=carHpMax(c);return h>=mx-.5&&!(c===MYC()&&CAR.glass)?0:Math.round((mx-Math.max(0,h))/M.hp*M.price*.12+M.price*.01+40)};
//@ tankDown i93rql
function tankDown(){const S=shopOpen;if(S.gp==='tune'){const c=CARS[S.ci];if(UPK[S.sel]!=='f'||!c.up.f){S.say='The standard tank is the smallest one.';return}c.up.f--;c.gas=Math.min(c.gas,tankL(c));if(S.ci===CUR)applyCar();saveCars();S.say='Smaller tank fitted. Lighter and quicker.'}
else if(S.gp==='air'&&S.own){const u=PUP[S.pk];if(UPAK[S.sel]!=='f'||!u.f){S.say='The standard tank is the smallest one.';return}u.f--;PFU[S.pk]=Math.min(PFU[S.pk],planeTank(S.pk));savePlanes();S.say='Smaller tank fitted. Lighter, climbs higher.'}}
//@ bigCar 1p2os8l
function bigCar(id,x,y,k){const S=CARM[id].st;R(g,x-62,y+4,124,10,'#1a1c36');R(g,x-62,y+4,124,1,'#38e8ff');glowE(x,y+4,60,14,S.nc,.5);k=Math.min(k,33/carHt({st:S}));drawCar3({st:S,brk:0},(t*26+200)%360,x,y,k)}
