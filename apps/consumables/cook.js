// Cooking at the kitchen stove: the recipes, what is in the bag and the chest, and taking it out. The menu itself is home.js in User Interface. Keep the "//@" lines as they are.
//@ ingN 10va1sr
const ingN=id=>id==='F'?CREEL.length:[...HB,...CS].reduce((a,q)=>a+(q&&q.id===id?q.n:0),0);
//@ ingName 1kd0bt
const ingName=id=>id==='F'?'FISH':WEAP[id].name.toUpperCase().replace('È','E');
//@ RCP 18xedgj
const RCP=[{o:'fondue',need:[['gruyere',2],['bread',1]]},{o:'grill',need:[['F',1]]},{o:'soup',need:[['F',2],['bread',1]]},{o:'tart',need:[['apple',3],['bread',1]]},{o:'hotchoc',need:[['choc',1]]}];
//@ ingTake 17nwdk3
function ingTake(id,n){if(id==='F'){for(let k=0;k<n;k++){let bi=0;for(let i=1;i<CREEL.length;i++)if(CREEL[i].kg<CREEL[bi].kg)bi=i;CREEL.splice(bi,1)}return}
for(const A of [CS,HB])for(let i=0;i<A.length&&n>0;i++){const q=A[i];if(q&&q.id===id){const k=Math.min(n,q.n);q.n-=k;n-=k;if(q.n<=0)A[i]=null}}}
//@ roomFor 1x937qx
const roomFor=id=>[HB,CS].some(A=>A.some(q=>!q||q.id===id&&q.n<MAXS(id)));
//@ cook 1o77gby
function cook(r){if(!r.need.every(([id,n])=>ingN(id)>=n)){msg='Missing ingredients';msgT=1.2;return}if(!roomFor(r.o)){msg='No room in your bag or chest';msgT=1.4;return}
for(const [id,n] of r.need)ingTake(id,n);const it={id:r.o,n:1};if(!addTo(HB,it))addTo(CS,it);puff(APX*T+318,APFY-36,8,'#e8e0d0',30);msg='Cooked: '+WEAP[r.o].name;msgT=1.4}
