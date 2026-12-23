// Copies of code that other apps own. Do not read or edit: `node apps/sync.mjs pull` renews them.
//@ VW dqsqq3
const VW=384,VH=216,T=16,OW=1440,MW=13652,OX3=3188,OX4=3936,OX5=4406,HWT0=5212,MH=56,GY=30,SKYUP=24*T,SWK=14,RT0=GY*T+4+SWK,RH0=44;
//@ seed dr70ar
let seed=1847;
//@ rnd 15ahng0
const rnd=()=>{seed=(Math.imul(seed,1664525)+1013904223)>>>0;return seed/4294967296};
//@ mkR 1c7pvgo
const mkR=s=>()=>{s=(Math.imul(s,1664525)+1013904223)>>>0;return s/4294967296};
//@ pick az8s66
const pick=a=>a[rnd()*a.length|0];
//@ hsh 14vzugp
function hsh(x,y,i=0){let h=(Math.imul(x|0,374761393)+Math.imul(y|0,668265263)+Math.imul(i+1,1442695041))>>>0;h=Math.imul(h^(h>>>13),1274126177);return (h^(h>>>16))>>>0}
//@ R 1ql21ib
const R=(c,x,y,w,h,col)=>{c.fillStyle=col;c.fillRect(x,y,w,h)};
//@ shade 1f5hpn7
function shade(hex,a){const n=parseInt(hex.slice(1),16),cl=v=>Math.max(0,Math.min(255,v));return '#'+((1<<24)|(cl((n>>16)+a)<<16)|(cl(((n>>8)&255)+a)<<8)|cl((n&255)+a)).toString(16).slice(1)}
//@ disc aurls9
function disc(c,cx,cy,r,col){c.fillStyle=col;cx|=0;cy|=0;for(let dy=-r;dy<=r;dy++){const hw=Math.floor(Math.sqrt(r*r-dy*dy)+.5);c.fillRect(cx-hw,cy+dy,hw*2+1,1)}}
//@ clamp 7g6vva
const clamp=(v,a,b)=>v<a?a:v>b?b:v;
//@ SEC 1kprtrx
const SEC=[{x0:0,x1:480,n:'Genève · La Ville'},{x0:480,x1:930,n:'Lac Léman'},{x0:930,x1:1440,n:'Rive de Chillon'},{x0:1440,x1:1700,n:'Les Pâquis'},{x0:1704,x1:1944,n:'Rue de Berne'},{x0:1948,x1:2188,n:'Ruelle du Fond'},{x0:2192,x1:2372,n:'Place du Casino'},{x0:2376,x1:2716,n:'Rue de Lausanne'},{x0:2720,x1:2904,n:'Place Cornavin'},{x0:2908,x1:3184,n:'Domaine de Cologny'},{x0:3192,x1:3342,n:'Rue du Mont-Blanc'},{x0:3346,x1:3496,n:'Rue de Monthoux'},{x0:3500,x1:3640,n:'Parking du Lac'},{x0:3648,x1:3932,n:'Genève Aéroport'},{x0:3944,x1:4094,n:'Rue du Rhône'},{x0:4098,x1:4248,n:'Rue de Carouge'},{x0:4252,x1:4402,n:'Quai des Forces'},{x0:4410,x1:4540,n:'Aigle'},{x0:4544,x1:4674,n:'Saint-Maurice'},{x0:4678,x1:4808,n:'Saillon'},{x0:4812,x1:5072,n:'Sion'},{x0:5076,x1:5206,n:'Sion · Old town'},{x0:5212,x1:8212,n:'Highway A9'},{x0:8220,x1:9640,n:'Route du Corbeau'},{x0:9644,x1:13644,n:'Redwood forest'}],secOf=x=>{const q=x/T;if(q<OW)return q<480?0:q<930?1:2;for(let i=3;i<SEC.length;i++)if(q>=SEC[i].x0&&q<SEC[i].x1)return i;return curSec},LK0=420,LK1=959;
//@ CDS v5uvlo
const CDS={cx:6600,y:28,rx:102,ry:30,ax:64,ay:18,xs:6480};
//@ XC vbcxq5
const XC=[{s:0,cx:6326,to:10,k:'town',n:'RUE DU MONT-BLANC',c:'#38e8ff',p:0,x0:386},{s:3,cx:1560*T+8,to:11,k:'slum',n:'RUE DE MONTHOUX',c:'#ff3fb4',p:11}],XHW=42;
//@ SUR bcdosq
const SUR=['Dufour','Favre','Rochat','Mercier','Bonnet','Girard','Perret','Pictet','Calame','Lullin','Necker','Saussure','Tissot','Brunet','Chappuis','Morel','Vernet','Odier'];
//@ CARM 12mof4b
const CARM={
grillon:{n:'Grillon 4',d:'SMALL, SLOW, YOURS',price:900,top:95,acc:124,dr:.5,gr:[.29,.53,.77,1],br:240,ga:134,gb:268,sh:.42,red:5600,idle:800,pk:.55,hp:400,st:{bd:'#22243c',hi:'#5a6090',nc:'#8f5cff',shape:0,me:1}},
saleve:{n:'Salève Berline',d:'QUIET FAMILY SALOON',price:3500,top:125,acc:140,dr:.45,gr:[.25,.44,.64,.83,1],br:300,ga:152,gb:335,sh:.34,red:6200,idle:750,pk:.52,hp:460,st:{bd:'#1d3b46',hi:'#6fb6c4',nc:'#38e8ff',shape:4}},
mulet:{n:'Mulet Cargo',d:'GUN RACK, CHEST, WORKBENCH',price:7500,top:112,acc:120,dr:.48,gr:[.26,.47,.7,.86,1],br:255,ga:140,gb:285,sh:.4,red:4800,idle:750,pk:.45,hp:640,cargo:1,st:{bd:'#3d4668',hi:'#8d9ad8',nc:'#ffb03a',shape:9}},
taureau:{n:'Taureau V8',d:'LONG HOOD, BIG ENGINE',price:9000,top:158,acc:172,dr:.42,gr:[.3,.52,.76,1],br:335,ga:178,gb:372,sh:.32,red:5800,idle:850,pk:.42,hp:520,st:{bd:'#5a1420',hi:'#d8485a',nc:'#ff5a2a',shape:5,strp:'#f0e6d8'}},
colosse:{n:'Colosse 6x4',d:'SEMI TRUCK, HEAVY AND THIRSTY',price:14000,top:92,acc:150,dr:.6,gr:[.13,.22,.33,.45,.58,.72,.86,1],br:190,ga:190,gb:225,sh:.3,red:2400,idle:600,pk:.4,hp:1100,mass:1,st:{bd:'#7a1f2c',hi:'#e8606a',nc:'#38e8ff',shape:10}},
mistral:{n:'Mistral S',d:'LIGHT SPORTS COUPE',price:21000,top:185,acc:208,dr:.4,gr:[.22,.38,.55,.72,.87,1],br:420,ga:222,gb:462,sh:.22,red:8200,idle:950,pk:.68,hp:420,st:{bd:'#c8a01c',hi:'#ffe86a',nc:'#2affc0',shape:6,lip:1}},
comete:{n:'Comète GT',d:'TWELVE CYLINDERS, ALL NIGHT',price:48000,top:212,acc:250,dr:.36,gr:[.21,.36,.52,.68,.84,1],br:505,ga:270,gb:548,sh:.17,red:7800,idle:850,pk:.6,hp:480,st:{bd:'#1a3f8a',hi:'#7ab0ff',nc:'#ff3fb4',shape:7,lip:1,lb:1}},
zero:{n:'Zéro Absolu',d:'HYPERCAR. ONE OF THREE',price:120000,top:235,acc:330,dr:.3,gr:[.21,.35,.5,.65,.8,.91,1],br:640,ga:352,gb:690,sh:.1,red:9200,idle:1100,pk:.66,hp:520,st:{bd:'#f2f4ff',b2:'#4a2ad0',hi:'#ffffff',nc:'#19f0ff',shape:8,wing:1,lb:1}}};
//@ newCar m42nve
const newCar=id=>({id,up:{t:0,b:0,g:0,w:0,f:0,a:0,s:0},fo:0,wr:0,gas:CARM[id].tank,hp:CARM[id].hp,...(CARM[id].cargo?{guns:[],box:[]}:{})});
//@ CARS 15o94nz
let CARS=[newCar('grillon')],CUR=0,SPOTS=1,GOLD0=null;
//@ NOCAR v5ooiu
const NOCAR=newCar('grillon'),MYC=()=>CARS[CUR]||NOCAR,MYM=()=>CARM[MYC().id],MYST=()=>MYM().st;
//@ DEPT 13xbn33
const DEPT={
trap:{n:'Rifles',t:'Rifles and ammo',c:'#ff8a3a',wp:'#2a2e48',props:['crate'],items:[['hunt',1,480],['a300',6,22],['a300',12,40],['a45',12,14],['shell',5,8]]},
tgrub:{n:'Supplies',t:'Supplies',c:'#ffd0a0',wp:'#2a2e48',props:['crate'],items:[['bandage',2,18],['tonic',1,15],['gruyere',2,16],['hotchoc',1,8]]},
bakery:{small:['plant','barrel'],n:'Bakery',t:'Bakery',c:'#ffb870',wp:'#2a2e48',props:['jars','cheese','basket','jars','plant'],items:[['bread',1,5],['bread',4,18],['sand',1,9]]},
deli:{n:'Deli',t:'Deli',c:'#ffe070',wp:'#2a2e48',props:['cheese'],items:[['gruyere',1,9],['apple',3,3],['fondue',1,24]]},
sweets:{n:'Sweets',t:'Sweets',c:'#ff9ac8',wp:'#2a2e48',props:['jars'],items:[['choc',2,6],['chips',2,6]]},
choco:{small:['plant','painting'],n:'Chocolates',t:'Chocolate',c:'#d8a070',wp:'#1f213a',props:['chocs','jars','chocs','plant'],items:[['choc',2,5],['choc',6,13]]},
hot:{n:'Hot drinks',t:'Hot drinks',c:'#ffb870',wp:'#1f213a',props:['jars'],items:[['hotchoc',1,8],['hotchoc',3,21],['cafe',1,6]]},
pharm:{small:['plant','painting'],n:'Medicine',t:'Medicine',c:'#7af0c0',wp:'#2c403c',props:['bottles','case','bottles','plant'],items:[['bandage',1,10],['bandage',3,27]]},
tonics:{n:'Tonics',t:'Tonics',c:'#a0ffb0',wp:'#2c403c',props:['bottles'],items:[['tonic',1,15],['tonic',3,40],['gtonic',1,45],['nrg',1,9]]},
light:{small:['plant','painting'],n:'Light armor',t:'Light armor',c:'#ffb040',wp:'#2c2748',props:['rack','manikin','rack','painting'],armor:['scrap'],items:[]},
medium:{n:'Medium armor',t:'Medium',c:'#d88460',wp:'#2c2748',props:['manikin'],armor:['bronze'],items:[]},
heavy:{n:'Heavy armor',t:'Heavy',c:'#d4d6dc',wp:'#2c2748',props:['manikin'],armor:['steel'],items:[]},
armc:{small:['crate','painting'],n:'Smuggled armor',t:'Armor',c:'#20e8ff',wp:'#26243c',props:['manikin','crate'],armor:['carbon'],items:[]},
guns:{small:['crate','painting'],n:'Sidearms',t:'Sidearms',c:'#ff9a5a',wp:'#292a39',props:['gunrack','ammo','gunrack','case'],items:[['knife',1,25],['pistol',1,45],['revolver',1,60]]},
longg:{n:'Long guns',t:'Long guns',c:'#ff6a5a',wp:'#292a39',props:['gunrack'],items:[['shotgun',1,90],['rifle',1,180]]},
ammo:{small:['crate','barrel'],n:'Ammunition',t:'Ammo',c:'#ffd040',wp:'#25283c',props:['ammo','jars','ammo','crate'],items:[['a9',12,6],['a45',6,8],['shell',5,8],['a75',5,12],['cell',40,10]]},
atts:{n:'Attachments',t:'Attachments',c:'#c08aff',wp:'#292a39',props:['case'],ws:1,items:[]},
kiosk:{n:'Kiosk',t:'Kiosk',c:'#8ff0ff',wp:'#25283c',props:['jars'],items:[['hotchoc',1,8],['chips',2,6],['nrg',1,9],['choc',2,6]]},
eng:{small:['crate','barrel'],n:'Energy weapons',t:'Energy guns',c:'#8a7aff',wp:'#2f3040',props:['gears','engine','pipes','ammo'],items:[['tesla',1,140],['cell',40,9]]},
tools:{n:'Tools',t:'Tools',c:'#9ab8ff',wp:'#2f3040',props:['pipes'],items:[['kit',1,40],['gcan',1,40]]},
tavern:{small:['barrel','plant'],n:'Bar',t:'Drinks',c:'#ffb870',wp:'#222546',props:['table','barrel','fire','table'],items:[['hotchoc',1,7],['cafe',1,6],['nrg',1,9]]},
kitchen:{n:'Kitchen',t:'Food',c:'#ffe070',wp:'#222546',props:['table'],items:[['fondue',1,20],['bread',1,4],['gruyere',1,8],['apple',3,3]]},
smug:{small:['crate','barrel'],n:'Smuggled ammo',t:'Ammo',c:'#ffd040',wp:'#2a2b3a',props:['crate','ammo','barrel'],items:[['a9',12,5],['a45',6,7],['shell',5,7],['a75',5,10],['cell',40,8]]},
used:{n:'Second hand',t:'Second hand',c:'#ff9a5a',wp:'#2a2b3a',props:['case'],items:[['pistol',1,35],['revolver',1,50],['shotgun',1,78],['tonic',1,14]]},
tackle:{small:['barrel','crate'],n:'Fishing tackle',t:'Tackle',c:'#7ad8ff',wp:'#2e4448',props:['basket','barrel','crate'],items:[['rod',1,25]]},
fishsell:{small:['barrel'],n:'Sell your fish',t:'Sell fish',c:'#88e0cb',sell:1,wp:'#2e4448',props:['barrel'],items:[]},
aero:{small:['crate','painting'],n:'Aviation',t:'Aviation',c:'#9ae8ff',wp:'#2a2b3a',props:['prop','engine'],items:[['P:hyd',1,65000],['P:bou',1,105000],['P:hir',1,160000],['P:lib',1,270000],['P:bat',1,480000],['kit',1,35]]}};
//@ PF jy1ys7
const PF={'%':'101001010100101',A:'010101111101101',B:'110101110101110',C:'011100100100011',D:'110101101101110',E:'111100110100111',F:'111100110100100',G:'011100101101011',H:'101101111101101',I:'111010010010111',J:'001001001101010',K:'101101110101101',L:'100100100100111',O:'010101101101010',P:'110101110100100',Q:'010101101110011',R:'110101110101101',S:'011100010001110',T:'111010010010010',U:'101101101101111',V:'101101101101010',X:'101101010101101',Y:'101101010010010',Z:'111001010100111',
0:'111101101101111',1:'010110010010111',2:'111001111100111',3:'111001011001111',4:'101101111001001',5:'111100111001111',6:'111100111101111',7:'111001010010010',8:'111101111101111',9:'111101111001111',
'&':'010101010101011',"'":'010010000000000','-':'000000111000000','.':'000000000000010',',':'000000000010100','+':'000010111010000','/':'001001010100100',':':'000010000010000','·':'000000010000000','!':'010010010000010'};
//@ PFW a6q92h
const PFW={M:['10001','11011','10101','10001','10001'],N:['1001','1101','1011','1001','1001'],W:['10001','10001','10101','11011','10001']};
//@ PACC 26rvex
const PACC={'É':['E',2],'È':['E',0],'Ê':['E',1],'À':['A',0],'Â':['A',1],'Ô':['O',1],'Ç':['C',-1],'Ü':['U',1]};
//@ pfw 1jzyacm
function pfw(s,sc=1){let w=0;for(const c0 of s.toUpperCase()){const ch=PACC[c0]?PACC[c0][0]:c0;w+=ch===' '?3:PFW[ch]?PFW[ch][0].length+1:4}return Math.max(0,w-1)*sc}
//@ ptxt 1s55yxl
function ptxt(c,s,x,y,col,sc=1){x=Math.round(x);y=Math.round(y);for(const c0 of s.toUpperCase()){const a=PACC[c0],ch=a?a[0]:c0;if(ch===' '){x+=3*sc;continue}const wd=PFW[ch];
if(wd){for(let r=0;r<5;r++)for(let i=0;i<wd[r].length;i++)if(wd[r][i]==='1')R(c,x+i*sc,y+r*sc,sc,sc,col);x+=(wd[0].length+1)*sc;continue}
const gl=PF[ch];if(gl)for(let r=0;r<5;r++)for(let i=0;i<3;i++)if(gl[r*3+i]==='1')R(c,x+i*sc,y+r*sc,sc,sc,col);if(a){if(a[1]<0)R(c,x+sc,y+5*sc,sc,sc,col);else R(c,x+a[1]*sc,y-2*sc,sc,sc,col)}x+=4*sc}}
//@ neonL pp5udk
function neonL(x,y,rx,ry,c,a,fl,o){NL.push(Object.assign({x,y,rx,ry,c,a,fl},o))}
//@ AESLOT ub4zz8
const AESLOT={moi:0,hov:0,hyd:0,bou:0,hir:0,lib:0,bat:0},aeBay=()=>AEH+176;
//@ BUSX 1n08kcz
const BUSX={17:66,18:66,19:66,20:128,21:80};
//@ districtLights 1f1f9s5
function districtLights(){if(curSec<3)return;for(const q of BULB){if(!vis2(q.x,q.y,8))continue;const on=((t*6+q.p)|0)%3!==0;g.globalAlpha=on?.95:.25;R(g,Math.round(q.x-camX),Math.round(q.y-camY),2,2,q.c);g.globalAlpha=1;if(on)glow(q.x-camX+1,q.y-camY+1,q.g,'#ffb040',.5)}
const nk=1-DAYK*.8;for(const q of BEAM)if(vis2(q.x,q.y,260)){const a=-Math.PI/2+Math.sin(t*.5+q.p)*.55,c=Math.cos(a),s=Math.sin(a);for(let i=0;i<16;i++)glow(q.x-camX+c*i*15,q.y-camY+s*i*15,6+i*2.1,'#ffe6b0',.13*nk*(1-i/17))}
}
//@ fireLights 3yznjh
function fireLights(){if(curSec<3)return;for(const q of FIREB)if(vis2(q.x,q.y,80)){const f=.62+.12*Math.sin(t*11+q.x);rayGlow(q.x,q.y-6,52,'#ff7a28',f);gPool(q.x,-DZM+5,56,'#ff7a28',f);glow(q.x-camX,q.y-camY-4,10,'#ffe0a0',.8)}}
//@ covA 1q4xu0k
let covA=1;
//@ NEON jtsxv1
const NEON=['#ff3fb4','#38e8ff','#8f5cff','#2affc0','#ffa83a'],NE2=[],NE3=[],NE4=[],STK=[];
//@ KEEP+2 14zvmiz
{const k=mkCiv(232*T+8,0);Object.assign(k,{king:1,y:10*T,oy:10*T,minX:226*T,maxX:240*T,spd:12})}
//@ GC iom9dw
const GC={};
//@ gspr 1idjy8x
function gspr(col){if(GC[col])return GC[col];const c=document.createElement('canvas');c.width=c.height=64;const x=c.getContext('2d'),gr=x.createRadialGradient(32,32,0,32,32,32);gr.addColorStop(0,col);gr.addColorStop(.3,col+'99');gr.addColorStop(.65,col+'2a');gr.addColorStop(1,col+'00');x.fillStyle=gr;x.fillRect(0,0,64,64);return GC[col]=c}
//@ bgNeon 1syxs8v
function bgNeon(VW,lv){const gs=GY*T-camY,cityA=curSec===0||curSec>2?1:0,C0=(SEC[curSec].x0-(BGO[curSec]||0))*T;if(cityA<=0)return;
const LB={2:[.3,.5,6,CITY2,NE2],3:[.62,.84,0,CITY3,NE3],4:[.88,.96,0,CITY4,NE4]}[lv],ox=-(camX-C0)*LB[0],bb=Math.round(150+(gs-150)*LB[1])-LB[2],H=LB[3].height;
for(const q of STK){if(q.l!==lv)continue;const x0=q.x+ox;if(x0<-40||x0>VW+40)continue;const y0=bb-(H-q.y);
for(let i=0;i<5;i++){const u=((t*.25+i/5+q.x*.013)%1),px=x0+u*u*26*q.s+Math.sin(t+i+q.x)*2,py=y0-u*40*q.s,rr=(2+u*7)*q.s;g.globalAlpha=(1-u)*.28*cityA;disc(g,Math.round(px),Math.round(py),Math.round(rr),lv===4?'#4a4470':'#5a5084')}}g.globalAlpha=1;
for(const n of LB[4]){const x=n.x+ox;if(x<-30||x>VW+30)continue;let a=lv===2?.7:lv===4?.6+.08*Math.sin(t*9+n.x):.75;if(n.blink&&((t*1.3+n.x)%2)>=1)continue;if(n.fl&&Math.sin(t*23+n.x)>.6&&Math.sin(t*3.1+n.x*.7)>0)a=.08;glow(x,bb-(H-n.y),n.r,n.c,a*cityA)}}
//@ glow 1pluhan
function glow(x,y,r,col,a){if(a<=0)return;g.globalAlpha=Math.min(1,a);g.drawImage(gspr(col),x-r,y-r,r*2,r*2);g.globalAlpha=1}
//@ glowE 2r9nqy
function glowE(x,y,rx,ry,col,a){g.globalAlpha=Math.min(1,a);g.drawImage(gspr(col),x-rx,y-ry,rx*2,ry*2);g.globalAlpha=1}
//@ hands 1nh9zfo
function hands(cx,cy,r,sq=1){const d=new Date(),mi=d.getMinutes()+d.getSeconds()/60,ho=(d.getHours()%12)+mi/60;
const line=(a,len,col)=>{for(let s=0;s<=len;s++)R(g,Math.round(cx+Math.cos(a)*s),Math.round(cy+Math.sin(a)*s*sq),1,1,col)};
line(ho/12*Math.PI*2-Math.PI/2,Math.max(2,r*.5|0),'#e8faff');line(mi/60*Math.PI*2-Math.PI/2,Math.max(3,r*.8|0),'#e8faff')}
//@ gear 1870pt7
function gear(cx,cy,a){disc(g,cx,cy,5,'#394174');for(let i=0;i<8;i++){const an=a+i*Math.PI/4;R(g,Math.round(cx+Math.cos(an)*6)-1,Math.round(cy+Math.sin(an)*6)-1,3,3,'#7a5cff')}disc(g,cx,cy,2,'#151622')}
//@ LAKEX pmj43n
const LAKEX=480*T,HANG=1024*T,PW=13;
//@ TOPY cf63uj
const TOPY=new Float32Array(MW);
//@ gAt bm7s1k
const gAt=px=>px>=NX0?GY*T-GH(px):TOPY[clamp(Math.floor(px/T),0,MW-1)];
//@ vis2 uljehj
const vis2=(x,y,mg=40)=>x>camX-mg&&x<camX+VWz+mg&&y>camY-mg&&y<camY+VHz+mg;
//@ BUFS ibzlg6
const BUFS=[448,640,900,1732],bufCv=(L,w,h)=>{let i=0;while(i<3&&BUFS[i]<w)i++;let c=L[i];if(!c){c=L[i]=document.createElement('canvas');c.width=BUFS[i];c.height=Math.ceil(BUFS[i]*.5626)+4;c.k=c.getContext('2d')}return c};
//@ PMET xjvyi7
const PMET=2,AHS=8500/PMET,SKYTOP=12500,PGE=80,altOf=y=>GY*T-PW-y,airD=h=>Math.exp(-Math.max(0,h)/AHS);
//@ PTYPE 83dsrh
let PTYPE='moi';
//@ ASH 12ia2uu
const ASH={"big":{"w":501,"h":133,"pad":16,"sc":1,"E":[[174,100,9],[366,98,9],[496,76,8]],"N":[[264,2],[302,12],[490,46],[490,106]],"src":"data:image/png;base64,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","top":[112,29,29,28,28,28,28,28,28,28,28,28,28,28,28,28,27,27,27,27,27,27,27,27,27,27,27,27,26,26,26,26,26,26,26,26,26,26,26,26,25,25,25,25,25,25,25,25,25,25,25,25,24,24,24,24,24,24,24,24,24,24,24,24,23,23,23,23,23,23,23,23,23,23,23,23,22,22,22,22,22,22,22,22,22,22,22,21,21,21,21,21,21,21,21,21,21,21,21,20,20,20,20,20,20,20,20,20,20,20,20,19,19,19,19,19,19,19,19,19,19,19,19,18,18,18,18,18,18,18,18,18,18,18,18,17,17,17,17,17,17,17,17,17,17,17,17,16,16,16,16,16,16,16,16,16,16,17,17,17,17,17,17,17,17,18,18,18,18,18,18,18,18,19,19,19,19,19,19,19,19,20,20,20,20,20,20,20,20,20,20,20,21,21,21,21,21,22,22,22,22,22,22,22,22,23,23,23,23,23,23,23,23,24,24,24,24,24,24,24,24,25,25,25,25,25,25,24,24,24,24,23,23,23,22,22,22,22,21]},"mid":{"w":225,"h":70,"pad":16,"sc":0.44,"E":[[78,53,4],[162,52,4],[220,42,4]],"N":[[117,9],[134,12],[217,29],[217,56]],"src":"data:image/png;base64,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"}};
//@ ASH+1 cnuncf
for(const k in ASH){const A=ASH[k],im=new Image();A.c=document.createElement('canvas');A.c.width=A.w;A.c.height=A.h;im.onload=()=>A.c.getContext('2d').drawImage(im,0,0);im.src=A.src}
//@ RSHX 28dcz3
const RSHX=232*T+8-250,RSHY=-72,RTOP=ASH.big.top;
//@ ln 14xpiuv
function ln(x0,y0,x1,y1,col){const n=Math.max(1,Math.ceil(Math.max(Math.abs(x1-x0),Math.abs(y1-y0))));for(let i=0;i<=n;i++)R(g,Math.round(x0+(x1-x0)*i/n),Math.round(y0+(y1-y0)*i/n),1,1,col)}
//@ LIT 110yyb6
const LIT=document.createElement('canvas'),litg=LIT.getContext('2d'),mkCv=(w,h)=>{const c=document.createElement('canvas');c.width=w;c.height=h;return c},LI2=mkCv(8,8),li2=LI2.getContext('2d');
//@ OLSB lqm8s2
const OLSB=[];
//@ OLS nhsanv
let OLS=null,olg=null;
//@ LTK 19efokf
let LTK=2,LITQ=1;
//@ litOpen u2jyna
function litOpen(c,VW,VH){LTK=LIT.width/VW;c.setTransform(1,0,0,1,0,0);c.globalCompositeOperation='source-over';c.globalAlpha=1;c.clearRect(0,0,LIT.width,LIT.height);c.setTransform(LTK,0,0,LTK,0,0);c.globalCompositeOperation='lighter';c.imageSmoothingEnabled=true;return c}
//@ streetLayer 15a2n0z
function streetLayer(VW,VH,f){const G=g;OLS=bufCv(OLSB,VW*WN,VH*WN);olg=OLS.k;olg.imageSmoothingEnabled=false;olg.setTransform(WN,0,0,WN,0,0);olg.globalAlpha=1;olg.globalCompositeOperation='source-over';olg.clearRect(0,0,VW+2,VH+2);g=olg;f();g=G;g.drawImage(OLS,0,0,VW*WN,VH*WN,0,0,VW,VH)}
//@ cutOut 2bid2y
const cutOut=(cv,x,y,w,h,a)=>{const s=g.imageSmoothingEnabled;g.imageSmoothingEnabled=false;g.globalCompositeOperation='destination-out';g.globalAlpha=a;const n=cv===OLS?WN:1;g.drawImage(cv,0,0,w*n,h*n,x,y,w,h);g.globalAlpha=1;g.globalCompositeOperation='lighter';g.imageSmoothingEnabled=s};
//@ RDI 1xz3unf
const RDI=[],RDC=[],RDW=[];
//@ rdN 1dm4ppy
let rdN=0,rdW=0;
//@ GRC 1kz86pi
const GRC=[];
//@ groundScene 10vrjz4
function groundScene(){GRC.length=0;const put=(o,x,l,hx,hl)=>GRC.push({o,x0:x-hx,x1:x+hx,l0:l-hl,l1:l+hl}),x0=camX-220,x1=camX+VWz+220;
if(hasRoad(curSec))for(const c of [...allCars(),...(curSec===12?lotCars():[])]){if(c.x<x0||c.x>x1)continue;const y=c.yw??(c.me&&pl.trn?pl.trn.yaw:c.perp>.08?90*c.perp:0),a=y*Math.PI/180,co=Math.abs(Math.cos(a)),si=Math.abs(Math.sin(a)),k=c.k||1;put(c,c.x,c.ly,(26*co+11*si)*k,(26*si+11*co)*XIN*k)}
if(TRK&&hasRoad(curSec))put(TRK,TRK.x,TRK.ly,30,3);for(const q of PPL)if(q.g)put(q.o,q.x,q.l,q.flat?13:3.4,1.1);
if(curSec===0||curSec>2)for(const o of OBS)if(o.x1>x0&&o.x0<x1)GRC.push({o,obs:1,x0:o.x0,x1:o.x1,l0:o.dz-KD[o.k][0]-DZM,l1:o.dz-DZM})}
//@ gRay jm61ez
function gRay(ox,ol,c,s,R,L){let d=R,o=null;for(const q of L){let a=0,b=d;if(Math.abs(c)<1e-6){if(ox<q.x0||ox>q.x1)continue}else{const u=(q.x0-ox)/c,v=(q.x1-ox)/c;a=Math.max(a,Math.min(u,v));b=Math.min(b,Math.max(u,v))}if(Math.abs(s)<1e-6){if(ol<q.l0||ol>q.l1)continue}else{const u=(q.l0-ol)/s,v=(q.l1-ol)/s;a=Math.max(a,Math.min(u,v));b=Math.min(b,Math.max(u,v))}if(a<=b&&a<d){d=a;o=q}}return{d,o}}
//@ gFan 1s3tpey
function gFan(ox,ol,a0,a1,R,n,skip){const c0=(a0+a1)/2,L=GRC.filter(q=>q.o!==skip&&q.x1>ox-R&&q.x0<ox+R&&q.l1>ol-R*XIN&&q.l0<ol+R*XIN&&!(ox>q.x0&&ox<q.x1&&ol>q.l0&&ol<q.l1)),A=[];for(let i=0;i<=n;i++)A.push(a0+(a1-a0)*i/n);
for(const q of L)for(const x of [q.x0,q.x1])for(const l of [q.l0,q.l1]){let a=Math.atan2((l-ol)/XIN,x-ox);while(a<c0-Math.PI)a+=2*Math.PI;while(a>c0+Math.PI)a-=2*Math.PI;for(const e of [-.004,.004])if(a+e>a0&&a+e<a1)A.push(a+e)}
A.sort((x,y)=>x-y);return A.map(a=>{const c=Math.cos(a),s=Math.sin(a)*XIN,r=gRay(ox,ol,c,s,R,L);if(s<0&&ol+s*r.d<-DZM-.5){r.d=Math.max(0,(-DZM-.5-ol)/s);r.o=null}return{a,c,s,d:r.d,o:r.o}})}
//@ LGR xs16ji
const LGR=new Map();
//@ fallOff 1rm1gi0
function fallOff(col,k){const id=k+col;let q=LGR.get(id);if(q)return q;q=litg.createRadialGradient(0,0,0,0,0,1);const S=k==='b'?[[0,'ff'],[.12,'d8'],[.35,'82'],[.65,'38'],[.88,'0e'],[1,'00']]:[[0,'ff'],[.12,'d0'],[.3,'84'],[.55,'3c'],[.8,'10'],[1,'00']];for(const [u,a] of S)q.addColorStop(u,col+a);LGR.set(id,q);return q}
//@ gFill olfqeo
function gFill(ox,ol,R,F,col,a,k,full){if(F.length<2||a<=0)return;const Y=RY(ox)+ol-camY,sy=XIN*R;g.save();g.translate(ox-camX,Y);g.scale(R,sy);g.beginPath();if(!full)g.moveTo(0,0);let st=0;for(const r of F){const x=r.c*r.d,y=(RY(ox+x)-RY(ox)+r.s*r.d)/sy;st++||!full?g.lineTo(x/R,y):g.moveTo(x/R,y)}g.closePath();g.fillStyle=fallOff(col,k);g.globalAlpha=Math.min(1,a);g.fill();g.restore();g.globalAlpha=1}
//@ RY 1u2mt8
const RY=x=>roadTop(x);
//@ gPool apq071
function gPool(ox,ol,R,col,a,skip){const F=gFan(ox,ol,-Math.PI,Math.PI,R,40,skip);if(!F.some(r=>r.o)){gFill(ox,ol,R,F,col,a,'r',1);return}gFill(ox,ol,R,F.map(r=>r.o?{...r,d:r.s<0?Math.min(R,(-DZM-.5-ol)/r.s):R}:r),col,a*.35,'r',1);gFill(ox,ol,R,F,col,a*.65,'r',1)}
//@ PPL gx5be4
const PPL=[];
//@ bodyHit 10b9l44
const bodyHit=(q,x,y)=>{const u=q.b-y,d=Math.abs(x-q.x);return u>=0&&u<=q.h&&(q.flat?d<14:u>q.h-9?d<4.3:u>12?d<4.6:d<3.2)};
//@ airList 1xg5jzj
function airList(x,y,R,obs=1,ppl=1){const L=[];if(ppl)for(const q of PPL)if(q.x1>x-R&&q.x0<x+R&&q.y1>y-R&&q.y0<y+R&&!bodyHit(q,x,y))L.push(q);
if(obs&&!inside&&!inPal&&(curSec===0||curSec>2))for(const o of OBS){const ax=o.x0-OAX,ay=GY*T+o.dz-OAH;if(o.x1+6<x-R||o.x0-6>x+R||GY*T+o.dz<y-R||GY*T+o.dz-o.h-8>y+R)continue;const A=obsArt(o),q={o,A,ax,ay,x0:o.x0-5,x1:o.x1+5,y0:GY*T+o.dz-o.h-9,y1:GY*T+o.dz};if(!boxHitPx(q,x,y))L.push(q)}return L}
//@ boxHitPx 99qkf2
const boxHitPx=(q,x,y)=>{const u=Math.floor(x)-q.ax,v=Math.floor(y)-q.ay;return v>=0&&v<OAH&&u>=0&&u<q.A.W&&!!q.A.m[v*q.A.W+u]};
//@ aRay e3dgtp
function aRay(ox,oy,c,s,R,L){let d=R;for(const q of L){let a=0,b=d;if(Math.abs(c)<1e-6){if(ox<q.x0||ox>q.x1)continue}else{const u=(q.x0-ox)/c,v=(q.x1-ox)/c;a=Math.max(a,Math.min(u,v));b=Math.min(b,Math.max(u,v))}if(Math.abs(s)<1e-6){if(oy<q.y0||oy>q.y1)continue}else{const u=(q.y0-oy)/s,v=(q.y1-oy)/s;a=Math.max(a,Math.min(u,v));b=Math.min(b,Math.max(u,v))}
for(let e=a;e<=b;e+=1.5)if(q.A?boxHitPx(q,ox+c*e,oy+s*e):bodyHit(q,ox+c*e,oy+s*e)){d=Math.min(d,e+(q.A?4:3));break}}return d}
//@ aFan 1bxqs4z
function aFan(ox,oy,R,L){const A=[],n=L.length?36:20;for(let i=0;i<n;i++)A.push(-Math.PI+i/n*2*Math.PI);
for(const q of L){const m=Math.atan2((q.y0+q.y1)/2-oy,(q.x0+q.x1)/2-ox);let lo=0,hi=0;for(const x of [q.x0,q.x1])for(const y of [q.y0,q.y1]){let a=Math.atan2(y-oy,x-ox)-m;if(a>Math.PI)a-=2*Math.PI;if(a<-Math.PI)a+=2*Math.PI;lo=Math.min(lo,a);hi=Math.max(hi,a)}const k=Math.min(26,Math.max(8,Math.ceil((hi-lo)*30)));for(let i=0;i<=k;i++){let a=m+lo-.01+(hi-lo+.02)*i/k;if(a>Math.PI)a-=2*Math.PI;if(a<-Math.PI)a+=2*Math.PI;A.push(a)}}
A.sort((a,b)=>a-b);return A.map(a=>{const c=Math.cos(a),s=Math.sin(a);return[c,s,aRay(ox,oy,c,s,R,L)]})}
//@ rayGlow c33d77
function rayGlow(x,y,R,col,a,L){L=L||airList(x,y,R);if(!L.length){g.save();g.translate(x-camX,y-camY);g.scale(R,R);g.fillStyle=fallOff(col,'r');g.globalAlpha=Math.min(1,a);g.beginPath();g.arc(0,0,1,0,7);g.fill();g.restore();g.globalAlpha=1;return}const J=[[-1.6,0],[1.6,.6]];g.fillStyle=fallOff(col,'r');g.save();g.translate(x-camX,y-camY);g.scale(R,R);g.globalAlpha=Math.min(1,a*.3);g.beginPath();g.arc(0,0,1,0,7);g.fill();g.restore();a*=.7;for(const [u,v] of J){const F=aFan(x+u,y+v,R,L);g.save();g.translate(x-camX,y-camY);g.scale(R,R);g.beginPath();F.forEach((r,i)=>{const X=(u+r[0]*r[2])/R,Y=(v+r[1]*r[2])/R;i?g.lineTo(X,Y):g.moveTo(X,Y)});g.closePath();g.globalAlpha=Math.min(1,a/J.length);g.fill();g.restore()}g.globalAlpha=1}
//@ LSP 10ducx2
const LSP=new Map(),LSS=3;
//@ lspN 1pw01pf
let lspN=-1;
//@ LAR 1xwpcht
const LAR=50,LGRR=52;
//@ lampParts v2basv
function lampParts(l,c,f=1){const st=!l.u&&l.fy===undefined&&(curSec===0||curSec>2)&&l.y>GY*T-110&&l.y<GY*T;rayGlow(l.x,l.y,l.u?30:LAR,c,.62*f);if(st)gPool(l.x,-DZM+4,LGRR,c,.62*f);else if(!l.u)glowE(l.x-camX,(l.fy||GY*T)-camY,36,7,c,.5*f)}
//@ lampSprite 1s4f7gd
function lampSprite(l,i,c){if(lspN!==OBS.length){LSP.clear();lspN=OBS.length}let q=LSP.get(i);if(q){LSP.delete(i);LSP.set(i,q);return q}const x0=Math.floor(l.x)-56,y0=Math.floor(l.y)-52,w=112,h=Math.max(104,(l.fy||GY*T)+30-y0>220?104:(l.fy||GY*T)+30-y0),cv=mkCv(w*LSS,h*LSS),k=cv.getContext('2d'),G=g,cx=camX,cy=camY,P0=PPL.splice(0),G0=GRC.splice(0);for(const o of G0)if(o.obs)GRC.push(o);
k.setTransform(LSS,0,0,LSS,0,0);k.globalCompositeOperation='lighter';g=k;camX=x0;camY=y0;try{lampParts(l,c)}finally{g=G;camX=cx;camY=cy;PPL.push(...P0);GRC.length=0;GRC.push(...G0)}q={cv,x0,y0,w,h};LSP.set(i,q);if(LSP.size>36)LSP.delete(LSP.keys().next().value);return q}
//@ lampLights 4al1m8
function lampLights(){for(let i=0;i<LAMPS.length;i++){const l=LAMPS[i];if(!vis2(l.x,l.y,60)||(l.u&&covA>.5)||(l.pal&&!inPal))continue;const f=(.93+.07*Math.sin(t*11+i*3.1))*(l.u?1:LF),c=l.c||(l.u===2?'#2affc0':l.u?'#ff5ac0':'#a07aff');
const near=PPL.some(q=>Math.abs(q.x-l.x)<56&&q.y1>l.y-50&&q.y0<l.y+80);if(near)lampParts(l,c,f);else{const q=lampSprite(l,i,c);g.globalAlpha=Math.min(1,f);g.drawImage(q.cv,q.x0-camX,q.y0-camY,q.w,q.h)}g.globalAlpha=1;glow(l.x-camX,l.y-camY,l.c?5:7,'#f4f6ff',l.c?.7:.8)}}
//@ signalHeads 18tgfst
function signalHeads(){const q=xHere();if(!q)return;const X=q.cx-camX,Y=GY*T-camY;if(X<-120||X>VWz+120)return;const l=xMain(q),c=XCOL[l],sb=xSide(q),b=XCOL[sb],pu=l==='y'?.8+.2*Math.sin(t*14):1;for(const s of [-1,1]){const hx=X+s*50+(s<0?-13:14),hy=Y-69+(l==='r'?0:l==='y'?7:14),h2=Y-47+(sb==='r'?0:sb==='y'?4:8);glow(hx,hy,20,c,.8*pu);glow(hx,hy,6,'#ffffff',.6);glowE(hx,Y+2,26,6,c,.4);glow(X+s*50+(s<0?5:-5),h2,10,b,.75)}}
//@ onRd 1evzi73
const onRd=()=>!inside&&covA>=.5&&hasRoad(curSec);
//@ frontCut 166uakn
function frontCut(){const s=g.imageSmoothingEnabled;g.imageSmoothingEnabled=false;g.globalCompositeOperation='destination-out';drawDnAlleys();drawAirFront();g.globalCompositeOperation='lighter';g.globalAlpha=1;g.imageSmoothingEnabled=s}
//@ TOD xgehqk
let TOD=19.6,DAY=1,DAYK=1,DUSK=0,LF=.3,aptUI=null,WFXO=-1;
//@ STM l661q6
const STM={on:0,k:0,cd:200,dur:0,fl:0,bolt:null};
//@ lerpC 1ck9omj
const lerpC=(a,b,k)=>{k=clamp(k,0,1);const A=parseInt(a.slice(1),16),B=parseInt(b.slice(1),16),f=s=>Math.round(((A>>s)&255)+((((B>>s)&255)-((A>>s)&255))*k));return '#'+((1<<24)|(f(16)<<16)|(f(8)<<8)|f(0)).toString(16).slice(1)};
//@ dayKOf 1myvn6p
const dayKOf=h=>h<5||h>=21?0:h<7?(h-5)/2:h<18?1:1-(h-18)/3;
//@ duskOf 1mfdtyo
const duskOf=h=>Math.max(0,1-Math.abs(h-6)/1.5,1-Math.abs(h-19.5)/1.6);
//@ DAYS zt6exc
const DAYS=['#3c56a4','#4a62ae','#5a6eb6','#6e7cbe','#848ac6','#9c9acc','#b4a8d0','#ccb6d2','#e0c4d4'],NIGHTS=['#07061a','#0a0820','#0e0b28','#130e32','#1a123e','#24184a','#321f58','#442664','#58306e'];
//@ SKCK 1y35ijt
let SKCK='',SKCV=null,AMBK='',AMBV='#8084b8';
//@ skyCols 3g0bki
function skyCols(sky,hiS){const key=Math.round(TOD*30)+'|'+Math.round(STM.k*30);if(key===SKCK)return SKCV;SKCK=key;
const s=sky.map((c,i)=>lerpC(lerpC(lerpC(NIGHTS[i],DAYS[i],DAYK),c,DUSK*.9),lerpC('#4a5060','#6a7080',i/8),STM.k*.75)),h=hiS.map(c=>lerpC(lerpC(c,'#34489a',DAYK*.85),'#3a4050',STM.k*.6));
SKCV={s,h,c:lerpC(lerpC('#f2ece0','#4a4e66',(1-DAYK)*.7),'#5a5e6e',STM.k)};return SKCV}
//@ ambNow b90s6n
function ambNow(){const key=Math.round(TOD*30)+'|'+Math.round(STM.k*30);if(key===AMBK)return AMBV;AMBK=key;
let a=lerpC('#7470ae','#dcdaec',DAYK);a=lerpC(a,'#8a78b8',DUSK*.85);a=lerpC(a,'#5c6078',STM.k*.5);AMBV=a;return a}
//@ drawCelestial rrvoe3
function drawCelestial(VW,VH,groundS){const hb=Math.round(150+(groundS-150)*.3)-16,arc=Math.max(30,hb-24);
const na=(1-DAYK)*(1-STM.k);if(na>.04)for(let i=0;i<80;i++){const x=((hsh(i,3,77)%1400-camX*.01)%VW+VW)%VW|0,y=(hsh(i,4,77)%Math.max(8,hb-6))-(camY<0?camY*.05:0)|0;if(y<0||y>=VH)continue;g.globalAlpha=na*(Math.sin(t*1.7+i*2.3)>-.4?1:.45);R(g,x,y,1,1,i%5?'#e8ecff':'#ffe8c0')}g.globalAlpha=1;
const body=(u,r,col,moon)=>{if(u<0||u>1)return;const x=Math.round(VW*(.1+.8*u)),y=Math.round(hb-10-Math.sin(Math.PI*u)*arc);if(y>VH+r)return;g.globalAlpha=(1-STM.k*.85)*.35;disc(g,x,y,r+3,moon?'#c8d0e8':'#fff0c0');g.globalAlpha=1-STM.k*.85;disc(g,x,y,r,col);if(moon){R(g,x-2,y-1,2,2,'#b8b4a4');R(g,x+2,y+2,1,1,'#b8b4a4');R(g,x+1,y-3,1,1,'#c8c4b4')}g.globalAlpha=1};
body((TOD-5.5)/13.5,7,lerpC('#fff4c8','#ff9a50',DUSK),0);body(((TOD-18.5+24)%24)/12,5,'#ece8d8',1);
if(STM.k>.05){g.globalAlpha=STM.k*.9;for(let i=0;i<16;i++){const x=Math.round(((i*72-camX*.12+t*7)%1150+1150)%1150-110),y=Math.round(4+hsh(i,9,3)%46-(camY<0?camY*.15:0));R(g,x,y,96,10,'#4a4e5c');R(g,x+10,y-5,70,6,'#555a68');R(g,x+4,y+10,86,3,'#3e4250')}g.globalAlpha=1}}
//@ skyLights 1ghtk28
function skyLights(VW,VH){if(covA<.5)return;
if(STM.fl>0){g.globalAlpha=STM.fl*.32;R(g,0,0,VW,VH,'#c8d4ff');g.globalAlpha=1;if(STM.fl>.55&&STM.bolt){const rr=mkR(STM.bolt.sd);let x=STM.bolt.x-camX,y=-camY<0?0:0;const yb=Math.min(VH,GY*T-camY);g.globalAlpha=STM.fl;while(y<yb){const nx=x+(rr()*6-3|0);for(let k=0;k<6;k++)R(g,Math.round(x+(nx-x)*k/6),y+k,1,1,'#ffffff');x=nx;y+=6}g.globalAlpha=1;glow(STM.bolt.x-camX,20,60,'#c8d4ff',STM.fl*.6)}}}
//@ RPTS ce4yhc
const RPTS=[[0,0],[306,0],[314,1],[322,2],[332,3],[346,4],[357,4],[367,3],[375,2],[382,1],[388,0],[2000,0]];
//@ roadLv nfn2yz
function roadLv(x){if(x>=NX0)return GH(x)/T;const tx=x/T;for(let i=0;i+1<RPTS.length;i++){const [a,ha]=RPTS[i],[b,hb]=RPTS[i+1];if(tx>=a&&tx<=b){const k=(tx-a)/(b-a),e=k*k*(3-2*k);return ha+(hb-ha)*(.35*k+.65*e)}}return 0}
//@ roadTop 1dw5rnm
const roadTop=x=>(GY-roadLv(x))*T+4+SWK;
//@ CSTY i8b1t3
const CSTY=[{bd:'#3a2450',hi:'#8a5ab0',nc:'#ff3fb4',shape:0},{bd:'#1c3a48',hi:'#5aa0b8',nc:'#38e8ff',shape:1},{bd:'#4a3a18',hi:'#d8a840',nc:'#ffb03a',shape:2,taxi:1},{bd:'#3a1c24',hi:'#b05a68',nc:'#ff4a4a',shape:0},{bd:'#20402e',hi:'#5ab080',nc:'#2affa0',shape:3},{bd:'#33364c',hi:'#9aa0c4',nc:'#8f8cff',shape:1},{bd:'#262a44',hi:'#6a78b8',nc:'#5a8cff',shape:3},{bd:'#402c1c',hi:'#c08858',nc:'#ff8a3a',shape:2}];
//@ CSHP 1t01huz
const CSHP=[{hd:[-4,5],p:[[-27,-13],[-25,-17],[-14,-19],[-9,-26],[3,-26],[13,-17],[25,-12],[28,-8]],g:[-12,11],h:0},{p:[[-27,-14],[-26,-29],[8,-29],[19,-18],[26,-14],[28,-8]],g:[-2,16],h:7},{p:[[-27,-12],[-26,-17],[-15,-18],[-9,-27],[7,-27],[15,-18],[26,-15],[28,-8]],g:[-12,13],h:0},{p:[[-26,-13],[-24,-20],[-19,-27],[5,-27],[15,-18],[25,-14],[28,-8]],g:[-18,13],h:0},{p:[[-27,-14],[-26,-18],[-17,-19],[-11,-26],[6,-26],[15,-18],[26,-15],[28,-8]],g:[-13,12],h:0,hd:[-2,7]},{p:[[-27,-14],[-26,-18],[-19,-18.4],[-13,-25],[-2,-25],[7,-18],[25,-16.4],[28,-9]],g:[-14,4],h:0,hd:[-8,5]},{p:[[-27,-13],[-25,-17],[-19,-18.6],[-9,-24.4],[1,-24.4],[12,-16.4],[24,-12.5],[28,-7]],g:[-13,10],h:0,b:13.6,hd:[-5,5]},{p:[[-27,-13],[-25,-16.4],[-17,-18],[-8,-23.6],[2,-23.6],[13,-15.4],[25,-11.5],[28,-6.5]],g:[-12,11],h:0,b:13.2,hd:[-4,5]},{p:[[-27,-12],[-26,-15],[-15,-16],[-6,-22.4],[4,-22.4],[15,-14.4],[25,-9.4],[28,-6]],g:[-11,13],h:0,b:12.8,hd:[-1,5]},{p:[[-27,-14],[-27,-33],[-25,-35],[5,-35],[12,-31],[20,-19],[26,-15],[28,-8]],g:[5,15],h:0,hd:[4,6]},{p:[[-27,-14],[-6,-14],[-5.5,-41],[-4,-44],[5,-44],[8,-41],[11.5,-26],[26,-23],[28,-10]],g:[1,9],h:0,b:21,hd:[1,6],hy:28}];
//@ DZM 1bqmyl5
const DZM=18,ALEN=200;
//@ onWalk tejpr5
const onWalk=()=>!inside&&!inPal&&!pl.plane&&!pl.car&&!pl.climb&&!pl.swim&&!pl.wk&&!pl.ej&&(curSec===0&&pl.x<RD1*T||curSec>2);
//@ SCF 1b58vem
let SCF={t:-1,L:[]},LOTC=null;
//@ lotCars yekf71
function lotCars(){if(LOTC)return LOTC;LOTC=[];for(let r=0;r<2;r++)for(let i=0;i<LTN;i++)if(i%14!==13&&bayBusy(i,r))LOTC.push({x:bayX(i),ly:LTY[r],perp:1,dir:1,turn:1,vx:0,hp:1e9,max:1e9,lot:1,st:CSTY[hsh(i,r,181)%8]});return LOTC}
//@ GDO 1x19e1u
let GDO=0;
//@ FILL 13bqtoq
let FILL=null;
//@ pumpCar 1ab9ui9
const pumpCar=()=>{if(CAR.gar||CAR.dead||pl.car||CAR.ly>4||!CARS.length)return null;return PUMPS.find(p=>p.k==='car'&&p.s===curSec&&Math.abs(CAR.x-p.x)<46)||null},capX=()=>CAR.x-CAR.dir*21;
//@ garLights h3mhhn
function garLights(){if(inside||!DRVD.some(d=>d.s===curSec)||covA<.5)return;const X=gdX()-camX,Y=GY*T-camY;if(GDO>.05){glowE(X,Y-4,40,16,'#bfe8ff',.5*GDO);glow(X,Y-GRH+8,26,'#d8f4ff',.45*GDO);if((t*3|0)%2)glow(X+GRW/2+2,Y-GRH-7,16,'#ffb03a',.8)}glowE(X,Y-GRH-3,46,6,'#7a5cff',.45);if(pl.trn&&pl.trn.gar&&!pl.trn.in&&CAR.ly<8){const y=CAR.b-camY;for(const q of [-9,9])glow(X+q+(CAR.x-gdX()),y-7,9,'#d8f6ff',.8);glowE(X+(CAR.x-gdX()),y+12,24,9,'#9ae4ff',.4)}}
//@ ALE 1o6ntt4
const ALE=[];
//@ nearEdge 2zls8
const nearEdge=s=>s===24?FDZ+16:hasRoad(s)?48+SWK:23;
//@ AT 1hhie7k
let AT=null;
//@ alleyLights 10qzu47
function alleyLights(){if(inside)return;for(const e of ALE){if(e.s!==curSec||!vis2(e.x,GY*T,200))continue;const X=e.x-camX;if(e.d==='dn'){if(e.closed||e.xd)continue;const Y=GY*T+nearEdge(e.s)-camY;glow(X,Y-2,40,'#1fa8e8',.42+.06*Math.sin(t*2.3));for(const q of [-44,45]){glow(X+q,Y+25,26,'#ffb860',.55);glowE(X+q*.7,Y+46,22,10,'#ffb860',.35)}for(const q of [-27,26])glow(X+q,Y-(q<0?32:27),7,'#9ae0ff',.6)}else{glowE(X,GY*T-4-camY,34,8,'#ffc890',.3)}}}
//@ LPA 2tuy6u
const LPA=120,LPR=Math.PI*66,LPL=LPA*2+LPR,LPX=70,ss3=k=>{k=clamp(k,0,1);return k*k*(3-2*k)};
//@ LT0 1067mcp
const LT0=SEC[12].x0+54,LTB=30,LTN=43,LTX=LT0*T+30,LTY=[8,58],bayX=i=>LTX+i*LTB+15,bayBusy=(i,r)=>i<0||i>=LTN||hsh(i,r,171)%100<58||i%14===13;
//@ CDP 1gfgcnz
let CDP=null,LOTP=null;
//@ C3 xaw919
const C3=new Map(),C3W=76,C3H=64,C3X=38,C3Y=48,C3Z=.27;
//@ car3d yejaob
function car3d(S,yaw,on,glass,nw){S=S||MYST();const st=((Math.round(yaw/7.5)%48)+48)%48,key=S.bd+(S.b2||'')+S.nc+S.shape+(S.me?'m':'')+(S.taxi?'t':'')+(S.pol?'p':'')+'|'+st+(on?'b':'')+(glass?'g':'')+(nw?'w':'');let cv=C3.get(key);if(cv)return cv;
cv=document.createElement('canvas');cv.width=C3W;cv.height=C3H;const c=cv.getContext('2d'),im=c.createImageData(C3W,C3H),D=im.data,sh=CSHP[S.shape],P0=sh.p,th=st*7.5*Math.PI/180,co=Math.cos(th),si=Math.sin(th);
const top=l=>{if(l<P0[0][0])return -P0[0][1]*.8;for(let i=0;i+1<P0.length;i++)if(l<=P0[i+1][0]){const k=(l-P0[i][0])/(P0[i+1][0]-P0[i][0]);return -(P0[i][1]+(P0[i+1][1]-P0[i][1])*k)*.8}return 6.4};
const STR=S.strp&&hexA(S.strp),van=S.shape===1||S.shape===9,sem=S.shape===10,WHS=sem?[15,-15,-3.6]:[15,-15],peak=Math.min(...P0.map(p=>p[1]))*-.8,BELT=sh.b||14.2,b2=S.b2&&hexA(S.b2),b1=hexA(S.bd),h1=hexA(S.hi),hx=q=>hexA(q),bd=hx(S.bd),hi=hx(S.hi),nc=hx(S.nc),lit=(q,k)=>q.map(v=>v+k),WH=[230,235,255],BK=[11,11,18],GL=[27,60,92],GS=[122,216,248];
const rf0=van?-27:P0.find(p=>-p[1]*.8>=peak-.4)[0],rf1=[...P0].reverse().find(p=>-p[1]*.8>=peak-.4)[0];
const cols=[];for(let l=-27;l<=28;l+=.5)for(let w=-12;w<=12;w+=.5){if((l>26.4||l<-25.6)&&Math.abs(w)>10.8)continue;cols.push([l,w,-l*si+w*co])}cols.sort((a,b)=>a[2]-b[2]);
const put=(x,y,q)=>{x|=0;y|=0;if(x<0||y<0||x>=C3W||y>=C3H)return;const i=(y*C3W+x)*4;D[i]=clamp(q[0],0,255);D[i+1]=clamp(q[1],0,255);D[i+2]=clamp(q[2],0,255);D[i+3]=255};
for(const [l,w,z] of cols){if(b2)for(let i=0;i<3;i++){const k=clamp((9-l)/34,0,1);bd[i]=b1[i]+(b2[i]-b1[i])*k;hi[i]=h1[i]+(b2[i]+60-h1[i])*k}const aw=Math.abs(w),H0=top(l),cab=H0>BELT+.6,cw=van?11.2:sem?10.8:9.6-(H0-BELT)*.12,full=!cab||aw<=cw,H=full?H0:BELT,x=C3X+l*co+w*si,yb=C3Y+z*C3Z,edge=aw>=11.4||(l>26.2||l<-25.4)&&aw>=10.2,wd=aw>9.4?Math.min(...WHS.map(q=>Math.abs(l-q))):99;if(sem&&l>=-8.5&&l<=-6.5&&aw>=7.6&&aw<=9.4)for(let h=6;h<42;h++)put(x,yb-h,h>39?BK:l<-7.5?[120,130,170]:[214,222,250]);if(sem&&l<-6&&aw>7&&wd>=6)continue;
for(let h=wd<6?0:3;h<=H;h++){const t1=h>H-1,wr=wd<7?Math.hypot(wd,h-5):99;let q;if(sem&&l<-6&&aw>7&&h>10.4)break;
if(nw&&w>-7&&wr<=5.4){if(h<3)continue;q=BK}else if(wr<=5.4)q=edge?(wr<1.2?[255,255,255]:wr<2.4?[20,16,20]:wr<3.5?nc:[42,42,48]):BK;else if(h<3)continue;else if(wr<=6.6&&edge)q=BK;
else if(sem&&l<-6)q=l<=-26&&h>=7&&h<=9&&aw>3.5?(on?[255,42,32]:[176,34,72]):t1?(Math.hypot(l+17,w)<5?[70,76,110]:[44,48,74]):h>8?[34,37,58]:[22,24,38];else if(sem&&l>=25&&h>8&&aw<6.4)q=h%2?[196,206,240]:[40,44,66];
else if(l>=25){q=t1?lit(bd,12):lit(bd,-6);if(h>=5&&h<=8&&aw>5.6&&aw<10.8)q=aw>9.8||aw<6.4?[154,234,255]:[240,252,255];else if(h>=3&&h<=6&&aw<4.6)q=h%2?BK:[40,44,66];else if(h<=4)q=nc}
else if(l<=-25){q=t1?lit(bd,16):lit(bd,-10);if(van&&h>12&&aw>1&&aw<9&&h<20)q=GL;if(h>=8&&h<=10&&aw>4.6&&aw<11)q=on?(h===9?[255,224,208]:[255,42,32]):[176,34,72];else if(h>=5&&h<=7&&aw<3.2)q=S.pol?[28,44,120]:WH;else if(h<=4)q=nc}
else if(cab&&full&&h>BELT){const sd=aw>=cw-.6,gl=l>=sh.g[0]&&l<=sh.g[1];
if(t1&&l>=rf0&&l<=rf1)q=S.pol?WH:lit(bd,aw<cw-1.2?22:44);
else if(l>rf1||l<rf0&&!van){q=aw>cw-1.1?lit(hi,-10):l>rf1?((l*2+w|0)%9<2&&w<4&&w>-7?GS:lit(GL,10)):GL}
else if(sem&&sd)q=gl&&h>22&&h<32&&Math.abs(l-1)>.4?(h>29?GS:GL):h===20||h===33?nc:l<0&&(l*2|0)%5===0?lit(bd,-14):lit(bd,8);else if(sd)q=gl&&Math.abs(l+3)>.8&&h<H-1.4?(h>H-3?GS:GL):lit(bd,6);else q=lit(bd,8)}
else if(edge){q=h>=6&&h<8&&!S.pol?(h<7?nc:lit(bd,-18)):h>10?lit(bd,8):h<5?lit(bd,-22):bd;if(S.pol&&l>-13&&l<14&&h>4)q=h>=7&&h<9&&Math.abs(l)<9&&(l*2|0)%3?[28,44,120]:WH;if(Math.abs(l-2)<.4&&h>6)q=lit(bd,-22);if(t1)q=lit(hi,-6)}
else{q=lit(bd,l>13?14:l<-14?6:2);if(aw>10)q=lit(hi,-14);if(l>13&&Math.abs(aw-4)<.6)q=lit(bd,-14);if(S.pol&&aw<3)q=WH}
if(S.strp&&t1&&aw>.9&&aw<3.6&&(!cab||l>=rf0&&l<=rf1)&&Math.abs(l)<25)q=STR;if(S.lb&&l<=-25&&h===9)q=on?[255,60,50]:[210,30,70];if(S.lb&&l>=25&&h===6&&aw<11)q=[240,252,255];if(glass&&l>rf1&&cab&&(l*3+w*5|0)%4<2)q=[190,226,244];
put(x,yb-h,q)}
if(l>=-3&&l<=0&&aw<=8&&cab)if(S.pol)for(let h=0;h<3;h++)put(x,yb-H-h-1,h<1||aw<.8?BK:w<0?[122,28,44]:[28,52,136]);else if(S.taxi&&aw<5)for(let h=0;h<4;h++)put(x,yb-H-h-1,h>0&&h<3&&aw<4?[255,224,138]:BK);
if(S.wing&&l>=-27&&l<=-22.5&&aw<=11.8){for(let h=aw>10.8?12:aw>6&&aw<7.6&&l<-23.5?12:17;h<(aw>10.8?20:19);h++)put(x,yb-h,h===18&&aw<=10.8?nc:aw>10.8?[24,20,60]:[40,34,90])}else if(S.lip&&l>=-26.5&&l<=-24&&aw<=10.5)for(let h=H+1;h<H+3;h++)put(x,yb-h,h>H+1.5?hi:BK);if(S.me&&l>=-26.5&&l<=-22.5&&aw<=11.5)for(let h=aw>7&&aw<9?0:3;h<5;h++)put(x,C3Y+z*C3Z-13-h,h>3?hi:BK)}
c.putImageData(im,0,0);// dark outline
{const o=document.createElement('canvas');o.width=C3W;o.height=C3H;const k=o.getContext('2d');for(const [a,b] of [[1,0],[-1,0],[0,-1],[0,1]])k.drawImage(cv,a,b);k.globalCompositeOperation='source-in';k.fillStyle='#07070f';k.fillRect(0,0,C3W,C3H);k.globalCompositeOperation='source-over';k.drawImage(cv,0,0);cv=o}
C3.set(key,cv);return cv}
//@ drawCar3 44op7y
function drawCar3(c,yaw,X,Y,k=1){const a=yaw*Math.PI/180,hx=Math.round((27*Math.abs(Math.cos(a))+12*Math.abs(Math.sin(a)))*k),hy=Math.max(2,Math.round((27*Math.abs(Math.sin(a))+12*Math.abs(Math.cos(a)))*C3Z*k));g.globalAlpha=.4;for(let i=-hy;i<=hy;i+=1){const w=Math.round(hx*Math.sqrt(1-(i/(hy+1))**2*.7));R(g,X-w,Math.round(Y+i),w*2,1,'#000')}g.globalAlpha=1;
const im=car3d(c.st,yaw,c.brk>.3||c.dead&&0,c.glass);g.drawImage(im,Math.round(X-C3X*k),Math.round(Y-C3Y*k),Math.round(C3W*k),Math.round(C3H*k));
if(c.st&&c.st.pol&&siren(c)){const p=(t*7|0)%2,H=(27*.8+2)*k;R(g,Math.round(X+(p?-7:1)*k),Math.round(Y-H),Math.round(6*k),2,p?'#ff4050':'#5a90ff')}}
//@ XT 1ro1gld
const XT=[9,11,12,19,21,22],xMain=q=>q.p<XT[0]?'g':q.p<XT[1]?'y':'r',xSide=q=>q.p<XT[2]||q.p>=XT[4]?'r':q.p<XT[3]?'g':'y',XCOL={g:'#2aff7a',y:'#ffb020',r:'#ff2a30'},XDIM={g:'#0d3a22',y:'#3e2c0c',r:'#3e1016'},XIN=.27,XSL=60;
//@ hasRoad 151seeq
const hasRoad=s=>s===0||s>0&&!!RSC[s],xHere=()=>XC.find(q=>q.s===curSec);
//@ hasRoad+1 1h5253i
for(const q of XC){q.cars=[];q.next=[1,3]}
//@ HWS2 1nz0qk6
const HWS2=22,HX0=SEC[22].x0*T,HX1=SEC[22].x1*T,HWL=HX1-HX0;
//@ HEX 1os5bt6
const HEX=[{s:17,d:10500},{s:18,d:21000},{s:19,d:33400}].map((e,i)=>({...e,i,cx:HX1-e.d})),RPL=400,RPH=[46,74],EXL=1900,MGL=1500;
//@ hwLights 1x0ynko
function hwLights(){if(curSec!==HWS2||inside)return;const G=GY*T-camY;for(const [a,b,n] of HWZ){if(n!=='tunnel')continue;const x0=Math.max(camX-60,HX1-b),x1=Math.min(camX+VWz+60,HX1-a);for(let x=Math.ceil(x0/92)*92;x<x1;x+=92){const X=x-camX;glowE(X,G-78,60,26,'#ffb050',.7);glowE(X,G+34,64,34,'#ff9a3a',.42);glow(X,G-82,12,'#fff0d0',.8)}}
for(let x=Math.ceil(camX/240)*240;x<camX+VWz;x+=240){glow(x+11-camX,G+33,5,'#ffb03a',.5)}
for(const s of hwSigns())if(s.k!=='bar'&&vis2(s.x,GY*T-60,100))glowE(s.x-camX,s.k==='gore'?G-14:s.k==='lim'?G-46:G-72,s.k==='lim'?16:s.k==='gore'?26:60,s.k==='gore'?12:22,s.k==='lim'?'#ffd0d0':'#4affb0',.22);
for(const e of HEX)if(vis2(e.cx,GY*T,120)){glow(e.cx-camX,G+54,40,'#ff3fb4',.3)}
for(let d=2000;d<HWL;d+=4000)if(vis2(HX1-d,GY*T,60))glow(HX1-d-camX,G-37,16,'#ffb050',.7);
if(ALP&&DAYK<.7)for(let i=0;i<5;i++){const x=(((i*430-camX*.012)%2150)+2150)%2150;if((t+i*.4)%2<.25&&x<VWz)glow(x,G*.3-60+i*9,5,'#ff3050',.9)}}
//@ forAmb xeonva
function forAmb(a){if(curSec!==24||inside)return a;const k=Math.round(FDL(camX+VWz/2)*60)/60,key=a+k;if(key===AMBFK)return AMBF;AMBFK=key;const n=parseInt(a.slice(1),16),f=[lerp1(1,DAYK>.4?.37:.55,k),lerp1(1,DAYK>.4?.49:.65,k),lerp1(1,DAYK>.4?.5:.68,k)];return AMBF='#'+[n>>16&255,n>>8&255,n&255].map((v,i)=>Math.round(v*f[i]).toString(16).padStart(2,'0')).join('')}
//@ lerp1 16zsvxu
const lerp1=(a,b,k)=>a+(b-a)*k;
//@ wildLights 1gginfa
function wildLights(){if(curSec<23||inside)return;if(curSec===24){const col=['#ffe2a0','#ffaa82','#96b4ff'][shCol()],A=shA();
// light on the ground where a shaft lands, and the shaft itself once more, falling over whoever stands in it
const o=g.globalCompositeOperation;for(const q of WSH){const x=q.x-camX;if(x<-300||x>VWz+320)continue;const y=GY*T-GH(q.x)+24-camY,k=A*q.a*(.75+.25*Math.sin(t*.4+q.p));glowE(x,y,q.w*.95,15,col,.42*k);const L=Math.min(y+20,420),c=WLA.S[shCol()];g.globalAlpha=.2*k;g.save();g.transform(1,0,-.42,1,x-q.w/2+L*.42,y-L);g.drawImage(c,0,0,q.w,L);g.restore();
for(let i=0;i<4;i++){const u=((t*.03+hsh(i,q.x|0,898)%100/100)%1),X=x+Math.sin(t*.5+i*2)*q.w*.4+(1-u)*60,Y=y-(1-u)*130;g.globalAlpha=.7*k*Math.sin(u*Math.PI);R(g,Math.round(X),Math.round(Y),1,1,'#fff4d0')}}g.globalAlpha=1;g.globalCompositeOperation=o;
const DK0=Math.min(DAYK,1-.95*FDL(camX+VWz/2));
// mushrooms light the dark parts; and something out there looks back at you
{const dk=clamp(1-DK0*.9,.12,1);for(const q of MUSH)if(q.x>camX-40&&q.x<camX+VWz+40){const y=GY*T-GH(q.x)+q.dz-6-camY;glow(q.x-camX,y,17+q.n*3,q.c,.42*dk*(.85+.15*Math.sin(t*1.3+q.i)));glowE(q.x-camX,y+6,26,5,q.c,.22*dk)}
const e=EVT;if(e&&!e.dead&&vis2(e.x,e.y,40)&&(e.st==='omen'||e.st==='stalk')&&(t*.7+e.x)%3.1>.14){const h=headOf(e),X=Math.round(h.x-camX),Y=Math.round(h.y-camY),c=GMK[e.k].eye;for(const o of [0,4]){glow(X+o-2,Y,5,c,.75);R(g,X+o-2,Y,2,1,c);R(g,X+o-2,Y,1,1,'#ffffff')}}
if(e&&e.k==='hollow'&&!e.dead&&vis2(e.x,e.y,60)){const h=headOf(e);glow(h.x-camX,h.y-18-camY,20,'#58f0ff',.3)}}
if(DK0<.6)for(let i=Math.floor(camX/70);i<(camX+VWz)/70;i++){const x=i*70+hsh(i,1,899)%60+Math.sin(t*.6+i)*14,y=GY*T-GH(x)-14-hsh(i,2,899)%50+Math.sin(t*.9+i*2)*7,f=Math.max(0,Math.sin(t*2+i*3));if(f>.2){glow(x-camX,y-camY,6,'#d8ff70',.7*f*(1-DK0));R(g,Math.round(x-camX),Math.round(y-camY),1,1,'#f4ffc0')}}
for(const q of WCH.keys());}
else{const G0=GY*T-GH(CMX+600)+3;if(camX<CMX+CMW)for(const l of CMPL){const x=CMX+l.x-camX,y=G0+l.y-camY;if(x<-80||x>VWz+80)continue;if(l.e)glowE(x,y,l.r,14,l.c,l.a*LF);else glow(x,y,l.r,l.c,l.a*LF);if(l.p)gPool(CMX+l.x,-DZM+6,54,l.c,.5*LF)}
for(let x=Math.ceil(camX/192)*192;x<camX+VWz;x+=192)if(x>CMX+CMW)glow(x-camX,GY*T-GH(x)+65-camY,4,'#ff7a3a',.5*LF)}
for(const c of HUS)if(c.hostile&&!c.dead&&c.aim>.15&&c.sec===curSec&&c.mzp){const k=c.aim/1.05;glow(c.mzp.x-camX,c.mzp.y+c.dz-camY,3+7*k,'#ff5020',.4+.6*k)}}
//@ seg k7aahp
function seg(c,x0,y0,x1,y1,w,col){c.fillStyle=col;const dx=x1-x0,dy=y1-y0;if(Math.abs(dy)>=Math.abs(dx)){const a=dy<0?-1:1,n=Math.max(1,Math.round(Math.abs(dy)));for(let i=0;i<=n;i++)c.fillRect(Math.round(x0+dx*i/n-w/2),Math.round(y0)+a*i,w,1)}
else{const a=dx<0?-1:1,n=Math.max(1,Math.round(Math.abs(dx)));for(let i=0;i<=n;i++)c.fillRect(Math.round(x0)+a*i,Math.round(y0+dy*i/n-w/2),1,w)}}
//@ HGR 1bxjkwu
const HGR={cross:['...###...','...###...','...###...','#########','#########','#########','...###...','...###...','...###...'],swiss:['###########','####...####','####...####','#.........#','#.........#','#.........#','####...####','####...####','###########'],
cup:['.#..#..#..','..#..#..#.','..........','########..','#......###','#......#.#','#......###','#......#..','.######...'],choc:['##########','#..#..#..#','#..#..#..#','##########','#..#..#..#','#..#..#..#','##########'],aim:['....#....','..#####..','.#..#..#.','.#.....#.','###.#.###','.#.....#.','.#..#..#.','..#####..','....#....'],
cog:['...##...','.#.##.#.','..####..','###..###','###..###','..####..','.#.##.#.','...##...'],fish:['.....###....','...#######.#','..##.######.','.##########.','..#########.','...#######.#','.....###....'],pear:['.....#...','....#.##.','...###...','..#####..','..#####..','.#######.','.#######.','.#######.','..#####..']};
//@ drawHolos ebw8ca
function drawHolos(){for(const h of HOLO){if(!vis2(h.x,h.y,60))continue;const gr=HGR[h.k],w=gr[0].length,H=gr.length,S=2.4,sq=Math.cos(t*1.1+h.x),fk=Math.sin(t*31+h.x)>.93?.35:1,x=h.x-camX,y=h.y-camY+Math.sin(t*1.6+h.x)*2;
for(let i=0;i<H;i++)for(let k=0;k<w;k++){if(gr[i][k]!=='#')continue;const px=(k-w/2+.5)*S*sq,py=(i-H/2)*S;g.globalAlpha=fk*(.62+.2*Math.sin(t*6-i));R(g,Math.round(x+px-1),Math.round(y+py),Math.max(1,Math.round(S*Math.abs(sq))),2,h.c)}
g.globalAlpha=1;glow(x,y,34,h.c,.42*fk);for(let i=0;i<9;i++){g.globalAlpha=.16*(1-i/9)*fk;const hw=2+i*1.3;R(g,Math.round(x-hw),Math.round(y+H*S/2+13-i*1.4),Math.round(hw*2),1,h.c)}g.globalAlpha=1}}
//@ neonLights 2vyxpt
function neonLights(){const nk=.62+.38*(1-DAYK);for(let i=0;i<NL.length;i++){const n=NL[i];if(n.x+n.rx<camX||n.x-n.rx>camX+VWz||n.y+n.ry<camY-20||n.y-n.ry>camY+VHz+20||(n.pal&&inPal)||(n.ug&&covA>.5))continue;let a=n.a*nk*(.93+.07*Math.sin(t*7+i*1.7));if(n.fl&&Math.sin(t*23+n.x)>.6&&Math.sin(t*3.1+n.x*.7)>0)a*=.15;glowE(n.x-camX,n.y-camY,n.rx,n.ry,n.c,a);
if(n.rf&&covA>.5&&(curSec===0&&n.x<300*T||curSec>2)){const ry=GY*T+11-camY;glowE(n.x-camX,ry,Math.min(26,n.rx),9,n.c,a*.8);glowE(n.x-camX,ry+2,5,12,n.c,a*.9)}}
g.imageSmoothingEnabled=false;for(const q of SGN){if(q.x+q.w<camX||q.x>camX+VWz||q.y<camY-12||q.y>camY+VHz)continue;if(q.fl&&Math.sin(t*23+q.sx+4)>.6&&Math.sin(t*3.1+(q.sx+4)*.7)>0)continue;g.globalAlpha=.85;ptxt(g,q.s,q.x-camX,q.y-camY,q.c,q.sc);g.globalAlpha=1}g.imageSmoothingEnabled=true;
for(const q of BLK)if(vis2(q.x,q.y,20)&&((t*.9+q.x*.013)%1)<.5){R(g,Math.round(q.x-camX),Math.round(q.y-camY),1,1,'#ff5060');glow(q.x-camX,q.y-camY,9,'#ff3050',.9)}
if(!inside)for(const o of OBS){const L=OBL[o.k];if(!L||o.x1<camX-20||o.x0>camX+VWz+20)continue;glow(o.x0+L[0]-camX,GY*T+(o.dz||0)+L[1]-camY,L[2],L[3],.5*nk)}}
//@ OBL lnd91j
const OBL={kiosk:[12,-19,22,'#38e8ff'],column:[7,-22,22,'#ff3fb4'],boiler:[14,-15,18,'#2affc0'],mailbox:[6,-14,15,'#ff3fb4'],booth:[8,-22,22,'#8f5cff'],coalcart:[18,-10,14,'#ffa83a'],cart:[20,-20,20,'#ffa83a'],barrels:[13,-9,13,'#2affc0'],fountain:[11,-18,18,'#38e8ff'],gears:[15,-15,16,'#8f5cff'],planter:[13,-13,13,'#ff3fb4'],hay:[14,-9,12,'#38e8ff'],automaton:[11,-20,9,'#ff3f5a'],barricade:[16,-11,14,'#ffa83a']};
