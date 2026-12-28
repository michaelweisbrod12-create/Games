// Pause menu, controls and settings. Keep the "//@" lines as they are.
//@ paused pe8gmb
let paused=false,menuPg='main',menuSel=0;
//@ SET 1nadeyq
const SET={hud:'medium',pixel:false,dev:false,rumble:true};
//@ HUDSZ 7cg3vr
const HUDSZ={small:2.6,medium:2,large:1.5};
//@ hudS iqccdh
let hudS=HUDSZ[SET.hud]||2;
//@ setDev 1eiuqov
function setDev(on){dvOpen=false;if(on)realGold=gold;else gold=realGold;SET.dev=on;saveSet();devTick()}
//@ devTick 1vh48c5
function devTick(){if(!SET.dev)return;gold=999999;pl.fuel=FUEL;for(const q of HB)if(q&&WEAP[q.id].mag)q.mag=magCap(q)}
//@ saveSet yum892
function saveSet(){try{localStorage.setItem('geneva.settings',JSON.stringify(SET))}catch(e){}}
//@ isFS ayat57
const isFS=()=>!!document.fullscreenElement;
//@ toggleFS 18qosqt
function toggleFS(){try{if(isFS())document.exitFullscreen();else{const p=document.documentElement.requestFullscreen();if(p&&p.catch)p.catch(()=>{msg='Fullscreen is blocked here. Try F11';msgT=2})}}catch(e){msg='Fullscreen is blocked here. Try F11';msgT=2}}
//@ CTRL ubq9ia
const CTRL=[['A / D','Move'],['W / S','Sidewalk, road, climb'],['E','Enter doors, car, alley'],['Space','Jump'],['Ctrl while running','Slide, then crouch'],['Space in the air','Jetpack on or off'],['WASD with the jetpack','Fly, no key hovers'],['Mouse','Aim'],['Click','Fire, punch or stab'],['Aim high','Hit the face'],['Ctrl + aim high','Uppercut'],['Aim low','Kick, or stomp'],['Right-click','Aim down sights'],['Shift','Run'],['Ctrl or C','Crouch, dodge punches'],['R','Reload'],['Q','Drop it, or trash can'],['1-9 / wheel','Pick item'],['M','Map of the city'],['E at a stall','Trade'],['E at the airport desk','Choose your plane'],['E at the plane','Board or exit'],['WASD in the plane','Turn the nose that way'],['Right-click in it','Stall turn'],['Click or Space in it','Fire'],['G while flying','Landing gear'],['Shift while flying','Afterburner, burns 5x'],['A D W S in the hoverjet','Fly, set height'],['A D W S in the car','Drive, brake, lanes'],['Shift + back in the car','Reverse'],['Space in the car','Handbrake, drift'],['Wheel in the car','Set the speed'],['WASD in water','Swim strokes'],['Space at the surface','Climb out'],['Esc, then Two players','Play as two'],['F','Fullscreen'],['Esc','This menu']];
//@/
// the same list for a controller, shown when you use one
//@ CTRLP 1272stm
const CTRLP=[['Left stick','Walk, push fully to run'],['Stick up / down','Sidewalk, road, climb'],['Right stick','Aim'],['RT','Fire, punch or stab'],['LT','Aim down sights'],['A','Jump'],['A in the air','Jetpack on or off'],['LB or B','Crouch, slide in a run'],['X','Reload'],['Y','Doors, cars, shops'],['D-pad left / right','Pick item, scope zoom'],['D-pad down','Drop it, or trash can'],['Right stick click','Scope or iron sights'],['RT in the car','Gas'],['LT in the car','Brake, then reverse'],['Left stick in it','Lanes, or turn round'],['A in the car','Handbrake, drift'],['RB in the car','Fire'],['D-pad up / down in it','Set the speed'],['Left stick in the plane','Turn the nose that way'],['RT in the plane','Fire'],['LT in the plane','Stall turn'],['A in the plane','Afterburner, burns 5x'],['X in the plane','Landing gear'],['A in a menu','Choose'],['B in a menu','Back'],['LB / RB in a menu','Other tab'],['Right stick in a menu','Move the arrow'],['Start on a 2nd controller','Join as player 2'],['Start','Pause menu'],['Back','This list']];
//@ ctrlL 1iqw2i
const ctrlL=()=>aimMode==='pad'?CTRLP:CTRL;
//@ quitGame urn1t8
function quitGame(){if(/\/geneva\/?(index\.html)?$/.test(location.pathname))location.href='../';else location.reload()}
//@ menuItems 1b4qpop
function menuItems(){if(menuPg==='main')return[['Resume',()=>{paused=false}],['Controls',()=>{menuPg='controls';menuSel=0}],['Settings',()=>{menuPg='settings';menuSel=0}],...(OSC.on?[]:[['Map',()=>{paused=false;mapOpen()}]]),...(OSC.on&&OSC.nr>=0?[['Skip the opening',()=>{paused=false;osEnd()}]]:[]),...(OSC.on?[]:[CO.on?['Player 2 leaves',coLeave]:['Two players',coWait]]),['Quit',quitGame]];
if(menuPg==='settings')return[['Fullscreen: '+(isFS()?'On':'Off'),toggleFS],['HUD size: '+SET.hud[0].toUpperCase()+SET.hud.slice(1),()=>{const o=['small','medium','large'];SET.hud=o[(o.indexOf(SET.hud)+1)%3];hudS=HUDSZ[SET.hud];saveSet();fit()}],['Pixel-perfect scaling: '+(SET.pixel?'On':'Off'),()=>{SET.pixel=!SET.pixel;saveSet();fit()}],['Controller rumble: '+(SET.rumble?'On':'Off'),()=>{SET.rumble=!SET.rumble;saveSet();padShake(.6,200)}],['Dev mode: '+(SET.dev?'On':'Off'),()=>setDev(!SET.dev)],['Back',()=>{menuPg='main';menuSel=2}]];
return[['Back',()=>{menuPg='main';menuSel=1}]]}
//@ menuRects 1nzjkuw
function menuRects(){const W=HUDC.width,H=HUDC.height,it=menuItems(),bw=240,bh=18,gap=6;const y0=menuPg==='controls'?H/2+ctrlL().length*5+8:H/2-it.length*(bh+gap)/2+12;return it.map((q,i)=>({x:Math.round(W/2-bw/2),y:Math.round(y0+i*(bh+gap)),w:bw,h:bh,q}))}
//@ openMenu at5kaa
function openMenu(){if(paused)return;paused=true;menuPg='main';menuSel=0;mdown=false;rdown=false;for(const k in K)K[k]=0}
//@ menuKey 13xcdxo
function menuKey(code){const it=menuItems(),n=it.length;if(code==='KeyW'||code==='ArrowUp')menuSel=(menuSel+n-1)%n;else if(code==='KeyS'||code==='ArrowDown')menuSel=(menuSel+1)%n;else if(code==='Enter'||code==='Space'||code==='KeyE')it[Math.min(menuSel,n-1)][1]()}
//@ menuClick 129i83q
function menuClick(e){const r=cv.getBoundingClientRect(),x=(e.clientX-r.left)/r.width*HUDC.width,y=(e.clientY-r.top)/r.height*HUDC.height;for(const b of menuRects())if(x>=b.x&&x<b.x+b.w&&y>=b.y&&y<b.y+b.h){b.q[1]();return}}
//@ drawPause 169m5rd
function drawPause(W,H){g.globalAlpha=.62;R(g,0,0,W,H,'#050608');g.globalAlpha=1;g.font='8px "Press Start 2P", monospace';
const hx=mx*hudS,hy=my*hudS,rs=menuRects();
if(menuPg==='controls'){const L=ctrlL(),top=H/2-L.length*5-30;panel(W/2-216,top-8,410,L.length*10+70);txt(L===CTRL?'CONTROLS':'CONTROLLER',W/2,top,'#8ff0ff','center');
L.forEach(([k,d],i)=>{const y=top+20+i*10;txt(k,W/2-8,y,'#ffd040','right');txt(d,W/2+8,y,'#e6ecff')})}
else{const top=rs[0].y-34;panel(W/2-140,top-10,280,rs.length*24+50);txt(menuPg==='main'?'PAUSED':'SETTINGS',W/2,top,'#8ff0ff','center')}
rs.forEach((b,i)=>{const hov=hx>=b.x&&hx<b.x+b.w&&hy>=b.y&&hy<b.y+b.h;if(hov&&(hx!==drawPause.lx||hy!==drawPause.ly))menuSel=i;const on=menuSel===i;R(g,b.x,b.y,b.w,b.h,on?'#4a3aa0':'#1c1a3c');R(g,b.x,b.y,b.w,1,on?'#a2ebfd':'#2c2e48');txt(b.q[0],W/2,b.y+5,on?'#ffffff':'#97e8fc','center')});
drawPause.lx=hx;drawPause.ly=hy;if(menuPg==='main')txt(padTxt('Esc to resume'),W/2,rs[rs.length-1].y+28,'#8f96c8','center');
const cx=hx|0,cy=hy|0;for(let i=0;i<8;i++)R(g,cx,cy+i,Math.max(1,Math.ceil(i*.6)),1,'#ffffff');R(g,cx,cy,1,9,'#141014')}
