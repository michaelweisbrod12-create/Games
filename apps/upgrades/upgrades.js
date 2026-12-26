// The upgrades: what they are called, what is good and bad about them, what they change, and how fast you get them. New, not in the demo yet. Keep the "//@" lines as they are.
// The first 22 come from the Rounds mode of the arcade (UPGRADES in ../arcade/rules.js), with health, armor and rounds as shares, because guns and health are bigger here.
// The ones with `from` are modeled on the card of that name in the Steam game ROUNDS, see SOURCES.md.
// f changes s. Multiplied, 1 at the start: dmg damage, rate shots a second, mag rounds, load reload time, err how far shots miss, take damage you take, size, run.
// Added, 0 at the start: hp health (.3 = 30%), shots bullets a shot, boom radius of the explosion, heal share of your damage, burst,
// and the special ones: poison, cold, refill, grow, home, bounce, trick, bank, fast, life, late, rush, nerve, clean, stun, leech (effects.js says what they do). max = how often you can take it, 3 if it is missing.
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
{id:'shoes',n:'RUNNING SHOES',good:'15% FASTER ON FOOT',f:s=>{s.run*=1.15}},
{id:'venom',from:'Poison',n:'VENOM ROUNDS',good:'POISON ADDS 60% DAMAGE OVER 3 SECONDS',bad:'15% FEWER ROUNDS',max:2,f:s=>{s.poison+=.6;s.mag*=.85}},
{id:'cold',from:'Cold Bullets',n:'COLD ROUNDS',good:'HITS SLOW ENEMIES FOR 3 SECONDS',bad:'20% SLOWER RELOAD',max:1,f:s=>{s.cold=3;s.load*=1.2}},
{id:'stun',from:'Dazzle',n:'STUN ROUNDS',good:'1 HIT IN 6 KNOCKS ENEMIES DOWN',bad:'15% SLOWER RELOAD',max:2,f:s=>{s.stun+=1/6;s.load*=1.15}},
{id:'refill',from:'Scavenger',n:'SCAVENGER',good:'BEATEN ENEMIES FILL YOUR MAGAZINE',bad:'25% SLOWER RELOAD',max:1,f:s=>{s.refill=1;s.load*=1.25}},
{id:'grow',from:'Grow',n:'GROWING SHOTS',good:'UP TO TWICE THE DAMAGE FAR AWAY',bad:'20% SLOWER RELOAD',max:2,f:s=>{s.grow++;s.load*=1.2}},
{id:'home',from:'Homing',n:'SMART ROUNDS',good:'SHOTS TURN TOWARD ENEMIES',bad:'25% LESS DAMAGE, 20% SLOWER FIRE',max:1,f:s=>{s.home=1;s.dmg*=.75;s.rate*=.8}},
{id:'bounce',from:'Bouncy',n:'RUBBER ROUNDS',good:'2 BOUNCES, 25% MORE DAMAGE',bad:'20% SLOWER RELOAD',max:2,f:s=>{s.bounce+=2;s.dmg*=1.25;s.load*=1.2}},
{id:'trick',from:'Trickster',n:'TRICK SHOT',good:'2 BOUNCES, EACH ADDS 80% DAMAGE',bad:'20% LESS DAMAGE',max:1,f:s=>{s.bounce+=2;s.trick=.8;s.dmg*=.8}},
{id:'bank',from:'Target Bounce',n:'BANK SHOT',good:'1 BOUNCE, THEN IT FLIES AT AN ENEMY',bad:'20% LESS DAMAGE',max:1,f:s=>{s.bounce++;s.bank=1;s.dmg*=.8}},
{id:'fast',from:'Fastball',n:'HIGH VELOCITY',good:'SHOTS FLY 60% FASTER AND FURTHER',bad:'15% SLOWER FIRE',max:1,f:s=>{s.fast=1.6;s.rate*=.85}},
{id:'combine',from:'Combine',n:'BIG CALIBER',good:'TWICE THE DAMAGE',bad:'35% FEWER ROUNDS, 30% SLOWER RELOAD',max:1,f:s=>{s.dmg*=2;s.mag*=.65;s.load*=1.3}},
{id:'life',from:'Phoenix',n:'SECOND LIFE',good:'GET UP AGAIN, ONCE EVERY 2 MINUTES',bad:'25% LESS HEALTH',max:1,f:s=>{s.life=120;s.hp-=.25}},
{id:'late',from:'Decay',n:'SLOW BLEED',good:'DAMAGE REACHES YOU OVER 4 SECONDS',max:1,f:s=>{s.late=4}},
{id:'nerve',from:'Brawler',n:'ADRENALINE',good:'A HIT: 35% LESS DAMAGE TAKEN FOR 3 S',bad:'10% LESS HEALTH',max:1,f:s=>{s.nerve=.35;s.hp-=.1}},
{id:'rush',from:'Taste of Blood',n:'BLOOD RUSH',good:'A HIT: 40% FASTER ON FOOT FOR 3 S',max:1,f:s=>{s.rush=.4}},
{id:'clean',from:'Pristine Perseverance',n:'UNTOUCHED',good:'HALF DAMAGE TAKEN ABOVE 90% HEALTH',max:1,f:s=>{s.clean=.5}},
{id:'leech',from:'Lifestealer',n:'LIFE LEECH',good:'TAKES HEALTH FROM ENEMIES WITHIN 8 M',max:2,f:s=>{s.leech+=5}}];
// Earning them. Beaten enemies fill a bar: 3 for the first upgrade, one more for each after that. Then U opens `cards` of them to choose from.
//@ UPR new
const UPR={first:3,more:1,cards:5};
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
