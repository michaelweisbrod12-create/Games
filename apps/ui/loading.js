// The loading screen between two scenes. Keep the "//@" lines as they are.
//@ drawLoad 1fxyy96
function drawLoad(W,H){if(!LOAD)return;const q=LOAD.t,a=q<.3?q/.3:q>1.3?Math.max(0,1-(q-1.3)/.4):1,HSc=W/384;g.save();g.scale(HSc,HSc);g.globalAlpha=a;R(g,0,0,384,216,'#07060a');
if(a>.5){g.globalAlpha=Math.min(1,(a-.5)*2);const S=SEC[LOAD.to],cx=192,cy=92,rot=q*3.2;for(let i=0;i<12;i++){const an=rot+i*Math.PI/6;R(g,Math.round(cx+Math.cos(an)*15)-2,Math.round(cy+Math.sin(an)*15)-2,4,4,'#7a5cff')}disc(g,cx,cy,13,'#7a5cff');disc(g,cx,cy,9,'#07060a');disc(g,cx,cy,4,'#393f6c');
for(let i=0;i<8;i++){const an=-rot*1.6+i*Math.PI/4;R(g,Math.round(cx+28+Math.cos(an)*8)-1,Math.round(cy+10+Math.sin(an)*8)-1,3,3,'#393f6c')}disc(g,cx+28,cy+10,6,'#393f6c');disc(g,cx+28,cy+10,3,'#07060a');
txt(S.n.toUpperCase(),cx,cy+30,'#8ff0ff','center');txt(LOAD.hd||(LOAD.to>LOAD.from?'heading east':'heading west'),cx,cy+42,'#5c5f80','center');R(g,cx-60,cy+56,120,4,'#151622');R(g,cx-60,cy+56,Math.round(120*Math.min(1,q/1.3)),4,'#7a5cff');
for(let i=0;i<5;i++){const u=(q*.8+i/5)%1;g.globalAlpha=(1-u)*.35*a;disc(g,Math.round(cx-2+Math.sin(i*2+q)*6),Math.round(cy-18-u*40),Math.round(2+u*6),'#5f6284')}}
g.globalAlpha=1;g.restore()}
