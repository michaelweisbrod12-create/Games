// Which house stands where in the old town, and its shops. How a house is put together (mkB). Keep the "//@" lines as they are.
//@ B 1g1q9pk
const B=[],WINL=[],CH=[],GEARS=[],CLOCKS=[],LAMPS=[],FX=[],NL=[],SGN=[],BLK=[],HOLO=[];
//@ ROOF i81y2v
const ROOF=new Proxy({},{get:()=>['#232545','#2c2348','#1d2a40','#332648','#26243c']});
//@ WALLC stp8mj
const WALLC=['#383d5e','#413b64','#30405a','#473f62','#383856','#3a4866','#4a4468'];
//@ SWALL 2xk1n5
const SWALL={shack:'#2e2c40',bwork:'#363c58',church:'#363c58',hall:'#38405e',tower:'#333a56',bank:'#303a52'};
//@ WP 11ppwmd
const WP={shack:['#22233b','#1d1f32'],bwork:['#2a2b3a'],house:['#3b2b60','#4a5a6a','#32344a'],tavern:['#222546'],workshop:['#343648'],boiler:['#2c2d3d'],clock:['#3a3a5a'],bank:['#2c403c'],shop:['#374e48'],church:['#5f6284'],hall:['#30234d'],tower:['#43465a']};
//@ NM tefeqh
const NM={shack:()=>pick(['Bandit Cabin','The Stash','One-Eye Shack','Rat Nest']),bwork:()=>'Bandit Workshop',house:s=>s+' House',shop:s=>s+' '+pick(['Chocolates','Pharmacy','Books','Clothing','Bakery','Tobacco & Data']),
tavern:()=>pick(['The Chrome Kettle','The Drunk Piston','Rhone Grill','The Neon Pelican','Synth Cafe','Lake Tavern']),
workshop:s=>s+' '+pick(['Workshop','Forge','Foundry','Machine Works']),clock:s=>s+' Watches',bank:s=>s+' Private Bank',
boiler:()=>pick(['Reactor House No. ','Pumping Station No. ','Power Works No. '])+(1+(rnd()*20|0))};
//@ mkB 1ohdcn7
function mkB(x,w,fl,k,n,opt={}){
const n2=fl.length,tot=fl.reduce((a,b)=>a+b,0),gy=opt.gy??GY,top=gy-tot,ih=tot+6,S=tot;
const sr=[S];for(let i=0;i<n2;i++)sr.push(sr[i]-fl[i]); // slab rows, local; sr[n2]=0 roof
const b={gy,i:B.length,x,w,fl,k,n:n||NM[k](pick(SUR)),top,ih,S,sr,noBase:!!opt.noBase,roof:pick(ROOF[k]),wall:SWALL[k]||pick(WALLC),style:opt.style||pick(['pitch','mansard','flat','pitch']),d:w>>1,doors:[],wp:[]};
for(let i=0;i<n2;i++)b.wp.push(pick(WP[k]||WP.house));
const inn=new Uint8Array(w*ih);const I=(lx,ly,v)=>{inn[ly*w+lx]=v};
for(let ly=0;ly<ih;ly++){I(0,ly,1);I(w-1,ly,1)}
for(const r of sr)for(let lx=0;lx<w;lx++)I(lx,r,1);
for(let lx=0;lx<w;lx++)I(lx,S+5,1);
const lad=k2=>k2%2?2:w-3;b.lad=lad;
for(let k2=1;k2<n2;k2++)for(let r=sr[k2];r<sr[k2-1];r++)I(lad(k2),r,4);
if(b.noBase)for(let r=S;r<ih;r++)for(let lx=0;lx<w;lx++)I(lx,r,1);
else for(let r=S;r<=S+4;r++)I(w-3,r,4);
b.inner=inn;
b.doors.push({lx:b.d,row:gy});
for(let lx=0;lx<w;lx++)for(let y=gy+1;y<=gy+5;y++)if(!(b.noBase&&O(x+lx,y)!==EARTH))so(x+lx,y,b.noBase?O(x+lx,y):EARTH);
if(!b.noBase){if(O(x-1,GY+3)===AIR){so(x,GY+2,AIR);so(x,GY+3,AIR);so(x,GY+4,AIR);so(x+1,GY+2,AIR);so(x+1,GY+3,AIR);so(x+1,GY+4,AIR);b.doors.push({lx:1,row:GY+5,cel:1})}
if(O(x+w,GY+3)===AIR){for(const c of[x+w-2,x+w-1])for(let y=GY+2;y<=GY+4;y++)so(c,y,AIR);b.doors.push({lx:w-2,row:GY+5,cel:1})}}
// window slots per floor
b.win=[];for(let k2=0;k2<n2;k2++){const cnt=Math.max(1,Math.floor((w-2)/3)),sp=(w*T-2*T)/cnt,a=[];
for(let i=0;i<cnt;i++){const wx=T+sp*(i+.5)-5|0;if(k2===0&&wx+10>b.d*T-4&&wx<b.d*T+20)continue;if(k2===0&&(wx+10>lad(1)*T&&wx<lad(1)*T+T))continue;a.push(wx)}b.win.push(a)}
B.push(b);return b}
//@ mkB+1 13o3jt7
mkB(98,8,[4,4,4,4],'tower',"Tour de l'Île",{noBase:1,style:'spire'});
//@ mkB+2 1iuxg0u
mkB(120,12,[5,4,4],'hall','City Hall',{style:'mansard'});
//@ mkB+3 bhdyua
mkB(140,18,[8,4,4],'church','Cathédrale Saint-Pierre',{style:'church'});
//@ kindPick 1u4noyp
const kindPick=()=>{const r=rnd();return r<.4?'house':r<.55?'shop':r<.66?'tavern':r<.78?'workshop':r<.88?'clock':r<.94?'bank':'boiler'};
//@ kindPick+1 za3et5
for(const [a,e] of [[16,90],[132,139],[160,175],[206,212],[252,261]]){let cx=a;while(true){const w=8+(rnd()*5|0);if(cx+w>e)break;const nf=2+(rnd()*4|0);mkB(cx,w,Array(nf).fill(4),kindPick());cx+=w+2+(rnd()*3|0)}}
//@ kindPick+2 153misi
for(const [a,b,h] of HILL.slice(1,8)){const w=Math.min(14,b-a+1),nf=2+(hsh(a,3)%3);mkB(a+((b-a+1-w)>>1),w,Array(nf).fill(4),kindPick(),null,{gy:GY-h,noBase:1})}
//@ kindPick+3 w5296z
mkB(398,8,[5,4,4],'boiler','Harbor Office',{noBase:1,style:'mansard'});
//@ kindPick+4 lgllf6
mkB(406,9,[5,5],'workshop','Dock Warehouse',{noBase:1,style:'flat'});
//@ HWS 2eu9xu
const HWS=mkB(976,14,[5,4],'bwork','Castle Workshop',{style:'pitch'});
//@ mkStore 2cy1pc
function mkStore(x,name,floors,o={}){const b=B.find(q=>q.x===x);if(!b)return null;if(name)b.n=name;if(o.k)b.k=o.k;if(o.wall)b.wall=o.wall;if(o.roof)b.roof=o.roof;if(o.style)b.style=o.style;b.sign=o.sign||null;b.aw=o.aw||'#8a1c24';
b.store=floors.map((f,k)=>{if(!f)return null;const e=typeof f==='string'?{d:[f],n:DEPT[f].n}:f;b.wp[k]=DEPT[e.d[0]].wp;return e});return b}
//@ mkStore+1 ugfve0
mkStore(16,'Necker Department Store',[{d:['bakery','deli','sweets'],n:'Food hall'},{d:['pharm','tonics'],n:'Pharmacy'},{d:['light','medium','heavy'],n:'Armor'},{d:['guns','longg','ammo','atts'],n:'Gunsmith'}],{k:'store',wall:'#322f52',roof:'#232545',style:'mansard',sign:'FOOD · PHARMACY · ARMOR · GUNS',aw:'#8a1c24'});
//@ mkStore+2 po81qj
mkStore(32,null,[{d:['pharm','tonics'],n:'Pharmacy'}],{sign:'PHARMACY',aw:'#2a6a4a'});
//@ mkStore+3 100lvxp
mkStore(44,'Rochat Chocolates',[{d:['choco','hot'],n:'Chocolate shop'}],{k:'shop',sign:'CHOCOLATE',aw:'#6a3a22'});
//@ mkStore+4 5943ju
mkStore(77,null,[{d:['ammo','kiosk'],n:'Tobacco & ammo'}],{sign:'TOBACCO & AMMO',aw:'#3a4a6a'});
//@ mkStore+5 1ktr4r7
mkStore(160,'Favre Engineering',[{d:['eng','tools'],n:'Engineer'}],{sign:'ENGINEER',aw:'#4a5a6a'});
//@ mkStore+6 cjuyry
mkStore(252,'Mercier Gunsmith',[{d:['guns','longg','ammo','atts'],n:'Gunsmith'}],{k:'shop',sign:'GUNSMITH',aw:'#3a3a42'});
//@ mkStore+7 tiabx3
mkStore(314,null,[{d:['tavern','kitchen'],n:'Bar'}],{sign:'TAVERN',aw:'#7a4a1e'});
//@ mkStore+8 10naot1
mkStore(976,null,[null,{d:['smug','armc','aero'],n:'Smuggler store'}]);
//@ mkStore+9 18vvhh2
mkStore(406,'Port Fish Market',[{d:['fishsell','tackle'],n:'Fish market'}],{sign:'FISH MARKET',aw:'#2a5a7a'});
//@ ptxt+1 q9sacq
B.sort((a,b)=>a.x-b.x);
//@ ptxt+2 1d8eo7n
B.forEach((b,i)=>b.i=i);
//@ under a7uuaq
const under=x=>B.some(b=>x>=b.x&&x<b.x+b.w);
//@ under+1 1gg8zf8
for(const x of[24,48,72])if(!under(x)&&O(x,GY+3)===AIR)for(let y=GY+5;y<=GY+9;y++)so(x,y,LADDER);
else for(let d=1;d<12;d++){const xx=x+d;if(!under(xx)&&O(xx,GY+3)===AIR){for(let y=GY+5;y<=GY+9;y++)so(xx,y,LADDER);break}}
