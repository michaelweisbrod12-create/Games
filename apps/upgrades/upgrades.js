// The upgrades: what they are called, what is good and bad about them, what they change, and how fast you get them. New, not in the demo yet. Keep the "//@" lines as they are.
// They come from the Rounds mode of the arcade (UPGRADES in ../arcade/rules.js), with health, armor and rounds as shares, because guns and health are bigger here.
// f changes s. Multiplied, 1 at the start: dmg damage, rate shots a second, mag rounds, load reload time, err how far shots miss, take damage you take, size, run.
// Added, 0 at the start: hp health (.3 = 30%), shots bullets a shot, boom radius of the explosion, heal share of your damage, burst. max = how often you can take it, 3 if it is missing.
//@ UPG new
const UPG=[{id:'steady',n:'STEADY HANDS',good:'35% LESS SPREAD',f:s=>{s.err*=.65}},
{id:'barrel',n:'SNIPER BARREL',good:'60% LESS SPREAD',bad:'20% SLOWER FIRE',f:s=>{s.err*=.4;s.rate*=.8}},
{id:'hollow',n:'HOLLOW POINTS',good:'25% MORE DAMAGE',f:s=>{s.dmg*=1.25}},
{id:'heavy',n:'HEAVY ROUNDS',good:'50% MORE DAMAGE',bad:'20% SLOWER FIRE',f:s=>{s.dmg*=1.5;s.rate*=.8}},
{id:'glass',n:'GLASS CANNON',good:'80% MORE DAMAGE',bad:'30% LESS HEALTH',max:2,f:s=>{s.dmg*=1.8;s.hp-=.3}},
{id:'light',n:'LIGHT TRIGGER',good:'20% FASTER FIRE',f:s=>{s.rate*=1.2}},
{id:'hair',n:'HAIR TRIGGER',good:'45% FASTER FIRE',bad:'30% MORE SPREAD',f:s=>{s.rate*=1.45;s.err*=1.3}},
{id:'hose',n:'BULLET HOSE',good:'80% FASTER FIRE',bad:'25% LESS DAMAGE',max:2,f:s=>{s.rate*=1.8;s.dmg*=.75}},
{id:'bigmag',n:'BIG MAGAZINE',good:'50% MORE ROUNDS',f:s=>{s.mag*=1.5}},
{id:'drum',n:'DRUM MAGAZINE',good:'TWICE THE ROUNDS',bad:'35% SLOWER RELOAD',max:2,f:s=>{s.mag*=2;s.load*=1.35}},
{id:'quick',n:'QUICK HANDS',good:'30% FASTER RELOAD',f:s=>{s.load*=.7}},
{id:'loader',n:'SPEED LOADER',good:'55% FASTER RELOAD',bad:'20% FEWER ROUNDS',max:2,f:s=>{s.load*=.45;s.mag*=.8}},
{id:'vest',n:'PADDED VEST',good:'20% LESS DAMAGE TAKEN',f:s=>{s.take*=.8}},
{id:'plate',n:'PLATE ARMOR',good:'35% LESS DAMAGE TAKEN',bad:'12% SLOWER ON FOOT',max:2,f:s=>{s.take*=.65;s.run*=.88}},
{id:'jugger',n:'JUGGERNAUT',good:'30% LESS DAMAGE TAKEN, 35% MORE HEALTH',bad:'15% BIGGER',max:2,f:s=>{s.take*=.7;s.hp+=.35;s.size*=1.15}},
{id:'small',n:'SMALL FRAME',good:'12% SMALLER',max:2,f:s=>{s.size*=.88}},
{id:'pocket',n:'POCKET SIZE',good:'28% SMALLER',bad:'20% LESS HEALTH',max:1,f:s=>{s.size*=.72;s.hp-=.2}},
{id:'twin',n:'TWIN BARREL',good:'ONE MORE BULLET A SHOT',bad:'35% LESS DAMAGE EACH',max:2,f:s=>{s.shots++;s.dmg*=.65}},
{id:'burst',n:'BURST KIT',good:'THREE SHOTS A PULL',bad:'LONG PAUSE AFTER IT',max:1,f:s=>{s.burst=3}},
{id:'boom',n:'EXPLOSIVE TIPS',good:'SHOTS EXPLODE',bad:'30% SLOWER FIRE',max:2,f:s=>{s.boom+=26;s.rate*=.7}},
{id:'drain',n:'LIFE DRAIN',good:'HEALS 25% OF YOUR DAMAGE',bad:'10% LESS DAMAGE',max:2,f:s=>{s.heal+=.25;s.dmg*=.9}},
{id:'shoes',n:'RUNNING SHOES',good:'15% FASTER ON FOOT',f:s=>{s.run*=1.15}}];
// Earning them. Beaten enemies fill a bar: 3 for the first upgrade, one more for each after that. Then U opens `cards` of them to choose from.
//@ UPR new
const UPR={first:3,more:1,cards:3};
// What you have: ids of the upgrades taken, enemies beaten since the last one, choices waiting
//@ UPL new
let UPL=[],UPX=0,UPP=0;
//@ UPL+1 new
try{const q=JSON.parse(localStorage.getItem('geneva_ups')||'null');if(q){UPL=(q.own||[]).filter(k=>UPG.some(u=>u.id===k));UPX=Math.max(0,q.x|0);UPP=Math.max(0,q.p|0)}}catch(e){}
//@ saveUp new
function saveUp(){try{localStorage.setItem('geneva_ups',JSON.stringify({own:UPL,x:UPX,p:UPP}))}catch(e){}}
//@ upCount new
const upCount=id=>UPL.filter(k=>k===id).length;
//@ upLeft new
const upLeft=()=>UPG.filter(u=>upCount(u.id)<(u.max||3));
//@ upNeed new
const upNeed=()=>UPR.first+UPR.more*(UPL.length+UPP);
