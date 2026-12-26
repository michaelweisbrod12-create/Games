// Game controllers. The controller presses the keys and mouse buttons the game already knows, so cars, planes, shops and so on need no code of their own.
// What a button does depends on where you are: see padPlay (on foot, car, plane, opening scene) and padMenu. Keep the "//@" lines as they are.
//@/
// ix = how far you walk, -1 to 1 (0 = the keys decide). ax ay = right stick. ptr = the arrow shows in a menu. now, was = buttons this step and the one before, mute = held since before the place changed
//@ mkPad 1vpilcy
const mkPad=()=>({id:-1,ctx:'',first:{},now:{},was:{},rep:{},mute:{},held:{},lx:0,ly:0,ax:0,ay:0,ix:0,ptr:0,snap:0,idle:9,hp:0,shk:0,kick:0});
//@/
// each of two players has one
//@ PAD a3m7h5
let PAD=mkPad();
//@/
// a key or a mouse move by hand takes the game back from the controller
//@ PAD+1 1wjyftb
addEventListener('keydown',e=>{if(e.isTrusted)aimMode='mouse'},true);
//@/
// a controller the browser has no layout for: the first button you press counts as A
//@ PAD+2 stfh5u
addEventListener('gamepadconnected',e=>{const std=e.gamepad.mapping==='standard';msg=std?'Controller connected':'Press A on the controller';msgT=std?1.6:5});
//@/
// a stick without its slack in the middle
//@ padDead ntgynn
const padDead=(x,y,d)=>{const l=Math.hypot(x,y);if(l<d)return[0,0];const k=Math.min(1,(l-d)/(.95-d))/l;return[x*k,y*k]};
//@/
// du dd dl dr = the D-pad alone, up down left right = the D-pad or the left stick, for menus
//@ padRead ryivnf
function padRead(p){const f=PAD.first[p.index]||0,raw=i=>{const q=p.buttons[i];return !!q&&(q.pressed||q.value>.4)},b=i=>raw(!f?i:i===0?f:i===f?0:i),[lx,ly]=padDead(p.axes[0]||0,p.axes[1]||0,.2),[ax,ay]=padDead(p.axes[2]||0,p.axes[3]||0,.25);
Object.assign(PAD,{lx,ly,ax,ay});const u=Math.abs(ly)>=Math.abs(lx);return{a:b(0),b:b(1),x:b(2),y:b(3),lb:b(4),rb:b(5),lt:b(6),rt:b(7),back:b(8),start:b(9),l3:b(10),r3:b(11),du:b(12),dd:b(13),dl:b(14),dr:b(15),up:b(12)||u&&ly<-.5,down:b(13)||u&&ly>.5,left:b(14)||!u&&lx<-.5,right:b(15)||!u&&lx>.5}}
//@/
// on = held, hit = pressed just now, nudge = the same, and again and again while held
//@ padOn 18pzpxe
const padOn=k=>!!PAD.now[k]&&!PAD.mute[k],padHit=k=>padOn(k)&&!PAD.was[k],padNudge=k=>{const r=PAD.rep[k];if(padHit(k))return true;if(r>.4){PAD.rep[k]=.29;return true}return false};
//@/
// presses and lets go of keys. Fire and Aim are the two mouse buttons
//@ padKey x8f3w8
function padKey(c,on){if(!!PAD.held[c]===!!on)return;PAD.held[c]=on?1:0;if(c==='Fire')mdown=!!on;else if(c==='Aim')rdown=!!on;else cv.dispatchEvent(new KeyboardEvent(on?'keydown':'keyup',{code:c,bubbles:true,cancelable:true}))}
//@ padTap 1ovv3ej
const padTap=c=>{padKey(c,1);padKey(c,0)},padFree=()=>{for(const c in PAD.held)padKey(c,0);PAD.ix=0};
//@/
// a click where the arrow is. shift = the quick move in a chest
//@ padClick mbe3ji
function padClick(shift){const r=cv.getBoundingClientRect();cv.dispatchEvent(new MouseEvent('mousedown',{clientX:r.left+mx/VW*r.width,clientY:r.top+my/VH*r.height,button:0,shiftKey:!!shift,bubbles:true,cancelable:true}));mdown=false;PAD.snap=3}
//@ padShake tyizrw
function padShake(a,ms){if(SET.rumble===false)return;const p=(navigator.getGamepads?[...navigator.getGamepads()]:[]).find(q=>q&&q.index===PAD.id),v=p&&p.vibrationActuator;if(v&&v.playEffect)v.playEffect('dual-rumble',{duration:ms,strongMagnitude:clamp(a,0,1),weakMagnitude:clamp(a*.7,0,1)}).catch(()=>{})}
//@/
// where you are. While the next street loads, nothing changes
//@ padWhere 1w66zhr
function padWhere(){if(paused)return'pause';if(OSC.on)return OSC.nr<0?'title':'scene';if(aptUI)return'apt';if(wsOpen)return'bench';if(shopOpen)return shopOpen.gp?'gp':shopOpen.desk?'desk':'shop';if(chestOpen)return'chest';if(LOAD||AT)return PAD.ctx||'foot';return JAM?'jam':pl.car?'car':pl.plane?'plane':'foot'}
//@ padMenus 11p228i
const padMenus=['pause','title','apt','bench','gp','desk','shop','chest'],padNav=['apt','bench','shop','chest'];
//@/
// every step, before anything reads the keys
//@ padTick e037ds
function padTick(dt){let L=[];try{L=navigator.getGamepads?[...navigator.getGamepads()].filter(p=>p&&p.connected!==false):[]}catch(e){}
L=coPads(L,dt);
const wild=p=>p.buttons.findIndex(q=>q.pressed||q.value>.4);
for(const p of L){const b=wild(p);if(b<0)continue;if(p.mapping!=='standard'&&PAD.first[p.index]===undefined)PAD.first[p.index]=b;PAD.id=p.index}
let p=L.find(q=>q.index===PAD.id);if(!p){p=L.find(q=>Math.hypot(q.axes[0]||0,q.axes[1]||0)>.35||Math.hypot(q.axes[2]||0,q.axes[3]||0)>.35);if(p)PAD.id=p.index}
// pulled out or empty in the middle of the game: stop and wait
if(!p){if(PAD.id>=0){PAD.id=-1;padFree();PAD.now={};if(aimMode==='pad'){aimMode='mouse';mx=VW/2;my=VH/2;openMenu()}}return}
PAD.was=PAD.now;PAD.now=padRead(p);for(const k in PAD.mute)if(!PAD.now[k])delete PAD.mute[k];for(const k of ['up','down','left','right','du','dd'])PAD.rep[k]=padOn(k)?(PAD.rep[k]??0)+dt:undefined;
const busy=Object.values(PAD.now).some(Boolean)||Math.hypot(PAD.lx,PAD.ly)>.15||Math.hypot(PAD.ax,PAD.ay)>.1;
if(aimMode!=='pad'){if(!busy){padFree();return}aimMode='pad';PAD.ctx='';padAim=Math.cos(pl.ang||0)<0?Math.PI:0}
const c=padWhere();if(c!==PAD.ctx){const m=padMenus.includes(c);padFree();if(PAD.ctx)for(const k in PAD.now)if(PAD.now[k])PAD.mute[k]=1;if(m){mx=my=-99;PAD.snap=padNav.includes(c)?3:0}PAD.ptr=0;PAD.ctx=c}
if(padMenus.includes(c))padMenu(c,dt);else padPlay(c,dt);
const hp=pl.hp-PAD.hp,k=pl.plane?plane.kick||0:pl.kick||0;if(hp<-1)padShake(.25-hp/50,170);else if(SHK>PAD.shk+.1)padShake(.3+SHK,220);else if(mdown&&k>PAD.kick+.5)padShake(.3,60);PAD.hp=pl.hp;PAD.shk=SHK;PAD.kick=k}
//@/
// the next thing in the bag. Empty places count once: your bare hands
//@ padItem zhmqgv
function padItem(d){const n=HB.length,e=HB.findIndex(q=>!q);for(let i=0,k=sel;i<n;i++){k=(k+d+n)%n;if(HB[k]||k===e&&HB[sel]){sel=k;return}}}
//@ padPlay l25l3
function padPlay(c,dt){const {lx,ly,ax,ay}=PAD,al=Math.hypot(ax,ay),l=Math.hypot(lx,ly);PAD.ix=0;if(padHit('start')){padTap('Escape');return}
if(padHit('back')){if(c==='scene')padTap('Enter');else{openMenu();menuPg='controls'}return}
if(c==='jam'){for(const [b,k] of [['a','KeyF'],['b','KeyR'],['x','KeyQ'],['y','KeyE']])if(padHit(b))padTap(k);return}
padKey('KeyE',padOn('y'));const keys=(a,d,w,s)=>{padKey('KeyA',a);padKey('KeyD',d);padKey('KeyW',w);padKey('KeyS',s)};
if(c==='car'){// right trigger = gas, left trigger = brake, then backwards. The stick drives too, and turns round
const f=padOn('rt')?1:padOn('lt')?-1:0,ix=f*CAR.dir||(Math.abs(lx)>.4?Math.sign(lx):0);keys(ix<0,ix>0,ly<-.5,ly>.5);padKey('ShiftLeft',f<0);padKey('Space',padOn('a')||padOn('lb'));padKey('Fire',padOn('rb'));if(padHit('x'))padTap('KeyR');
if(padNudge('du'))setCarSpeed(CSET+5);if(padNudge('dd'))setCarSpeed(CSET-5);if(padHit('dl'))padItem(-1);if(padHit('dr'))padItem(1)}
else if(c==='plane'){// eight directions, like the keys
const s=l>.35?.38*l:9;keys(lx<-s,lx>s,ly<-s,ly>s);padKey('Fire',padOn('rt'));padKey('Aim',padOn('lt'));padKey('ShiftLeft',padOn('a')||padOn('lb'));if(padHit('x'))padTap('KeyG')}
else{// on foot. Pushed all the way the stick runs. Up and down count only when they are meant, so that you do not drift off the pavement
const fly=pl.glide||pl.swim||pl.climb,v=fly?Math.abs(ly)>.35:Math.abs(ly)>.5&&Math.abs(ly)>Math.abs(lx)*.7,h=Math.abs(lx)>.2&&(fly||Math.abs(lx)>Math.abs(ly)*.4);keys(h&&lx<0,h&&lx>0,v&&ly<0,v&&ly>0);if(h)PAD.ix=clamp(lx/.8,-1,1);
padKey('ShiftLeft',l>.93||padOn('l3'));padKey('Space',padOn('a'));padKey('ControlLeft',padOn('lb')||padOn('b'));padKey('Fire',padOn('rt'));padKey('Aim',padOn('lt'));if(c==='foot'){if(padHit('x'))padTap('KeyR');if(padHit('r3'))padTap('KeyC');
if(SC.on){if(padHit('du')||padHit('dr')||padHit('rb'))scopeWheel(-1);if(padHit('dd')||padHit('dl'))scopeWheel(1)}else{if(padHit('dl'))padItem(-1);if(padHit('dr')||padHit('rb'))padItem(1);if(padHit('dd'))padTap('KeyQ')}}}
if(c==='scene'&&OSC.man){mx=clamp(mx+ax*230*dt,4,VW-4);my=clamp(my+ay*230*dt,4,VH-4);return}// at a big gun the stick moves the sight
// the right stick aims. Let go of it, and after a moment you look where you walk
PAD.idle=al>.1||mdown||rdown?0:PAD.idle+dt;if(al>.1)padAim=Math.atan2(ay,ax);else if(PAD.idle>.45){if(c==='car')padAim=CAR.dir<0?Math.PI:0;else if(Math.abs(lx)>.3)padAim=lx<0?Math.PI:0}
mx=clamp((pl.x-camX)/zoom+Math.cos(padAim)*70,0,VW);my=clamp((pl.y+(pl.dz||0)-18-camY)/zoom+Math.sin(padAim)*70,0,VH)}
//@/
// what can be clicked in the open menu: the middle of each button. Asks the menu's own "what is here" at many points, so a new button needs nothing here
//@ padSpots 1jkf5l4
function padSpots(){if(aptUI)return UIB.map(b=>({x0:b.x,x1:b.x+b.w,y0:b.y,y1:b.y+b.h,x:b.x+b.w/2,y:b.y+b.h/2}));
const hit=wsOpen?wsHit:shopOpen?shopHit:chestHit,ids=new Map(),id=o=>{if(!ids.has(o))ids.set(o,ids.size);return ids.get(o)},M=new Map();
for(let y=2;y<VH;y+=4)for(let x=2;x<VW;x+=4){const h=hit(x,y);if(!h)continue;const k=typeof h==='string'?h:Object.entries(h).map(([a,b])=>a+(typeof b==='object'||typeof b==='function'?id(b):b)).join(),q=M.get(k);if(q){q.x1=Math.max(q.x1,x+2);q.y1=y+2;q.x0=Math.min(q.x0,x-2)}else M.set(k,{x0:x-2,x1:x+2,y0:y-2,y1:y+2})}
return [...M.values()].map(q=>({...q,x:(q.x0+q.x1)/2,y:(q.y0+q.y1)/2}))}
//@/
// the arrow jumps to the next button that way. Without a way: onto the nearest button, or the first one of a menu that just opened
//@ padMove 112oc23
function padMove(dx,dy){const L=padSpots();if(!L.length)return;let b=null,bd=1e9;const on=L.find(q=>mx>=q.x0&&mx<q.x1&&my>=q.y0&&my<q.y1);if(!dx&&!dy&&on)return;
if(!dx&&!dy&&mx<0){const M=L.filter(q=>q.y>36&&q.y<184);b=(M.length?M:L).sort((a,b)=>Math.abs(a.y-b.y)>6?a.y-b.y:a.x-b.x)[0]}
else{const X=on?on.x:mx,Y=on?on.y:my,row=dx&&L.some(q=>q!==on&&(q.x-X)*dx>4&&Math.abs(q.y-Y)<7);for(const q of L){if(q===on||row&&Math.abs(q.y-Y)>=7)continue;const u=(q.x-X)*dx+(q.y-Y)*dy,w=Math.abs((q.x-X)*dy)+Math.abs((q.y-Y)*dx);if(dx||dy){if(u<4||dx&&w>u*2+8)continue}const d=dx||dy?u+w*(dy?.6:3):Math.hypot(q.x-X,q.y-Y);if(d<bd){bd=d;b=q}}}
if(b){mx=b.x;my=b.y;PAD.ptr=1}}
//@ padMenu 1ct0f0c
function padMenu(c,dt){const S=shopOpen,ways=[['up','KeyW',0,-1],['down','KeyS',0,1],['left','KeyA',-1,0],['right','KeyD',1,0]];
if(padHit('b')||padHit('start')){if(c==='title')padTap('Escape');else if(c==='pause'&&padHit('start'))paused=false;else padTap('Escape');return}
// the right stick moves the arrow freely in every menu
if(c!=='pause'&&c!=='title'&&Math.hypot(PAD.ax,PAD.ay)>.1){if(mx<0){mx=VW/2;my=VH/2}mx=clamp(mx+PAD.ax*190*dt,2,VW-2);my=clamp(my+PAD.ay*190*dt,2,VH-2);PAD.ptr=1}
if(!padNav.includes(c)){// lists that know the keys
for(const [k,key] of ways)if(padNudge(k)){if(PAD.ptr){PAD.ptr=0;mx=my=-99}padTap(key)}
if(padHit('a')){if(PAD.ptr)padClick();else padTap(c==='pause'||c==='title'?'Enter':'KeyE')}
if(c==='gp'){const gas=S.gp==='gas'&&!S.own;if(padHit('x'))padTap('KeyQ');if(padHit('y'))padTap('KeyR');if(padHit('lb'))padTap(gas?'Minus':'KeyA');if(padHit('rb'))padTap(gas?'Equal':'KeyD')}return}
if(PAD.snap>0&&--PAD.snap===0)padMove(0,0);
for(const [k,,dx,dy] of ways)if(padNudge(k))padMove(dx,dy);if(padHit('a')&&PAD.ptr)padClick();
if(c==='chest'){if(padHit('x'))padClick(1);if(padHit('y')&&!held)for(let i=0;i<CB.a.length;i++)clickSlot(CB.a,i,1)}
const d=padHit('rb')?1:padHit('lb')?-1:0;if(d&&(c==='shop'||c==='apt')){if(c==='shop')padTap(d>0?'KeyD':'KeyA');else if(aptUI==='ward'||aptUI==='armor')aptUI=aptUI==='ward'?'armor':'ward';else return;mx=my=-99;PAD.ptr=0;PAD.snap=3}}
//@/
// the words of a hint for the controller: "E  Exit" becomes "Y  Exit"
//@ PADW 1alzam5
const PADW={menu:{'A D':'Left right','W S':'Up down',E:'A',ESC:'B',Esc:'B',R:'Y'},car:{'A D':'Left stick','W S':'Stick up down',W:'Stick up',S:'Stick down',A:'Stick left',D:'Stick right',E:'Y',Space:'A',Esc:'Start'},plane:{WASD:'Left stick','A D':'Left right','W S':'Up down',W:'Up',S:'Down',A:'Left',D:'Right',E:'Y',Space:'RT',Shift:'A',G:'X','Right click':'LT',Esc:'Start'},foot:{WASD:'Left stick','A D':'Left stick','W S':'Up down',W:'Up',S:'Down',A:'Left',D:'Right',E:'Y',Q:'D-pad down',C:'Right stick click',Space:'A',Shift:'Stick all the way',Esc:'Start'}};
//@/
// whole phrases that do not follow that pattern
//@ PADS qfagnq
const PADS=[['A D drive · Shift + back reverses · W S lanes · Space handbrake · E out','RT drives · LT brakes, reverses · Stick changes lanes · A handbrake · Y out'],['A and D to walk, hold Shift to run.','Left stick to walk, all the way to run.'],['take over with E','take over with Y'],['E to take over','Y to take over'],['Aim with the mouse, hold the button to fire','Aim with the right stick, hold RT to fire'],['with the left button','with RT'],['Left button to shoot, C to duck','RT to shoot, LB to duck'],['W or E','Stick up or Y'],['A and D to','Left stick to'],['Enter skips this part','Back skips this part'],['MASH  A / D','MASH  LEFT / RIGHT'],['shift-click: quick move','X: quick move   Y: take all'],['guns only. shift-click moves','guns only. X moves   Y: take all'],['TYPE A NUMBER','LB RB CHANGE IT'],['TIME WITH E','TIME WITH Y'],['EAT IT WITH A CLICK','EAT IT WITH RT'],['CLICK NEXT TO YOUR CAR','PRESS RT NEXT TO YOUR CAR'],['A D or tabs switch','LB RB switch'],['E or Esc to leave','B to leave'],['CLICK A PIECE','PICK A PIECE'],['Click it again','Pick it again'],['Crawl with A D W S','Crawl with the left stick']];
//@ padTxt xezq9j
function padTxt(s){if(aimMode!=='pad'||!s)return s;for(const [a,b] of PADS)if(s.includes(a))return s.replace(a,b);const c=PAD.ctx,W=PADW[padMenus.includes(c)?'menu':PADW[c]?c:'foot'];
return s.replace(/(^|\s{2,}|· |: |\b(?:hold|then|and) )(WASD|A D|W S|Right click|Space|Shift|E(?:SC|sc)?|[QWSADGCR])(?=[\s,:]|$)/gi,(m,a,k,i)=>{if(k==='A'&&s.substr(i+m.length,2)!=='  ')return m;return W[k]?a+W[k]:m})}
