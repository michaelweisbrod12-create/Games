// The fishing village on Alki shore: clay, driftwood and thatch, with cables, panels and thin lights. Also the icebreaker in the port. Keep the "//@" lines as they are.
//@ VCL new
const VCL=[['#c9a988','#a98768','#7c5f52','#543f42'],['#b9a294','#98806f','#6d5a58','#4a3d44'],['#c2b09a','#9f8c7c','#746460','#4d4348']];
//@ clayHut new
// a house of clay: x = left edge, w wide, h high, set on the street. d = where the door is (0 to 1), look = colour
function clayHut(x,w,h,d,look,o={}){const G=GY*T,P=VCL[look],cx=x+w/2,hw=r=>w/2*Math.pow(Math.max(0,1-Math.pow(r/h,o.p||2.7)),1/(o.p||2.7));
for(let r=0;r<h;r++){const a=Math.max(1,Math.round(hw(r))),y=G-1-r,j=hsh(x,r>>2,980)%3-1;for(let i=-a;i<a;i+=2){const u=(i+a)/(2*a)+(hsh(x+i>>1,y,979)%100-50)*.0016,v=hsh(x+i>>2,y>>1,981)%9,q=u<.1?1:u<.36?0:u<.66?1:u<.88?2:3;R(m,cx+i,y,2,1,shade(P[q],(v<2?-7:v>7?6:0)+j-Math.round((1-r/h)*10)))}R(m,cx-a,y,1,1,P[2])}
// rings where one day's clay ended, cracks, washed-out plaster, damp foot
for(let r=22;r<h-8;r+=19){const a=hw(r)-2;for(let i=-a;i<a;i+=3)if(hsh(x+i|0,r,982)%4)R(m,cx+i,G-r+Math.round(Math.sin((i+a)/(2*a)*Math.PI)*2),3,1,P[2])}
for(let i=0;i<w/16;i++){const r=14+hsh(x,i,983)%Math.max(1,h-34),a=hw(r)-8;if(a<6)continue;let q=cx-a+hsh(x,i,984)%Math.max(1,2*a|0);for(let k=0;k<9;k++){R(m,q,G-r+k,1,1,P[3]);q+=hsh(q|0,k,985)%3-1}if(i%2)for(let k=0;k<5;k++)R(m,q-6+hsh(k,i,986)%3,G-r-6+k*2,9-k,2,shade(P[2],-6))}
for(let i=-w/2+2;i<w/2-2;i+=3){const l=3+hsh(x+i|0,3,987)%7;m.globalAlpha=.5;R(m,cx+i,G-l,3,l,'#3a3438');m.globalAlpha=1;if(hsh(x+i|0,4,987)%3===0)R(m,cx+i,G-l,2,2,'#4a6a50')}
// roof beams poking out
if(h>60)for(const s of [-1,1])for(let i=0;i<3;i++){const r=h*.62,a=hw(r)*(.96-i*.24);R(m,cx+s*a-3,G-r-i,6,4,'#4a3430');R(m,cx+s*a-3,G-r-i,6,1,'#7a5a48');R(m,cx+s*a-2,G-r+4-i,5,3,P[3])}
// round windows sunk into the wall
for(const [u,v,c,s=5] of o.win||[]){const X=Math.round(x+w*u),Y=Math.round(G-h*v);disc(m,X,Y,s+3,P[3]);disc(m,X+1,Y+1,s+2,P[0]);disc(m,X,Y,s+1,'#241a20');disc(m,X,Y,s,c);R(m,X-s,Y,s*2+1,1,'#241a20');R(m,X-1,Y-s+1,2,2,'#ffffff');WINL.push({x:X,y:Y,c});neonL(X,Y,s*4,s*4,c,.35)}
if(d!=null){const X=Math.round(x+w*d),n='#38e8ff';// deep doorway, steel door, light panel
for(let r=0;r<40;r++){const a=r<26?14:Math.round(Math.sqrt(Math.max(0,196-(r-26)**2)));if(a<1)continue;R(m,X-a-4,G-1-r-(r>25?3:0),a*2+8,1,P[0]);R(m,X-a-2,G-1-r-(r>25?1:0),a*2+4,1,P[3])}for(let r=0;r<39;r++){const a=r<26?12:Math.round(Math.sqrt(Math.max(0,150-(r-26)**2)));if(a<1)continue;R(m,X-a,G-1-r,a*2,1,r%9===0?'#2a3040':r<14?'#6a6a78':'#7c7c8c');R(m,X-a,G-1-r,2,1,'#9a9aac');R(m,X+a-3,G-1-r,3,1,'#4c4c5c')}R(m,X-1,G-38,2,38,'#2a3040');R(m,X-9,G-24,5,3,'#ffd08a');R(m,X+4,G-24,5,3,'#ffd08a');R(m,X+18,G-26,5,9,'#1a1c28');R(m,X+19,G-25,3,2,n);R(m,X+19,G-22,1,1,'#ff5a4a');R(m,X+21,G-22,1,1,'#2affa0');R(m,X-16,G-2,32,2,'#6a5850');neonL(X,G-20,30,26,'#ffb868',.35,0,{rf:1});LAMPS.push({x:X,y:G-46,c:'#ffc080'});R(m,X-3,G-48,7,3,'#3a3038');R(m,X-2,G-45,5,2,'#fff0c8')}}
//@ vMast new
// a mast that catches water out of the fog, with rings and a tank
function vMast(x,h,s=0){const G=GY*T;R(m,x-6,G-12,13,12,'#4a4650');R(m,x-6,G-12,13,2,'#7a7480');R(m,x-4,G-8,3,4,'#38e8ff');R(m,x-1,G-h,3,h-12,'#8a8490');R(m,x-1,G-h,1,h-12,'#b8b0b4');for(let i=0;i<4;i++){const y=G-h+8+i*13,w=9-i;R(m,x-w,y,w*2+1,2,'#a89c98');R(m,x-w,y+2,w*2+1,1,'#4a4248');for(const d of [-w,w])R(m,x+d,y-4,1,6,'#8a8490')}R(m,x,G-h-9,1,9,'#b8b0b4');BLK.push({x,y:G-h-10});for(let i=0;i<h-20;i+=3)R(m,x+2+((i/3|0)%2),G-h+16+i,1,2,s?'#a04a3a':'#2a2a38')}
//@ vNet new
function vNet(x0,y0,x1,y1,l,c='#7a8a80'){const n=x1-x0;for(let i=0;i<=n;i++){const u=i/n,y=y0+(y1-y0)*u+Math.sin(u*Math.PI)*6,q=l*(.7+.3*Math.sin(u*7+x0));R(m,x0+i,Math.round(y),1,1,'#4a3a34');for(let k=0;k<q;k++)if((i+k)%6===0||(i-k+600)%6===0)R(m,x0+i,Math.round(y+k),1,1,c);if(i%14===5){disc(m,x0+i,Math.round(y+q),2,'#e07a3a');if(i%28===5){R(m,x0+i,Math.round(y+q),1,1,'#8ff0ff');neonL(x0+i,y+q,10,10,'#38e8ff',.35)}}}}
//@ vWire new
const vWire=(x0,y0,x1,y1,s,li)=>{const n=x1-x0;for(let i=0;i<=n;i++){const u=i/n,y=Math.round(y0+(y1-y0)*u+Math.sin(u*Math.PI)*s);R(m,x0+i,y,1,1,'#1c1820');if(li&&i%22===11){R(m,x0+i-1,y+1,3,3,'#ffd89a');neonL(x0+i,y+3,13,13,'#ffb060',.45)}}};
//@ vThatch new
// a steep roof of reed, cx = middle, y = eaves
function vThatch(cx,y,w,h){for(let r=0;r<h;r++){const u=r/h,a=Math.round((w/2)*(1-Math.pow(u,.8))+3);for(let i=-a;i<a;i+=2){const v=hsh(cx+i,(y-r)>>2,988)%6;R(m,cx+i,y-r,2,1,['#8a7048','#7a6040','#96794e','#6a5238','#80663f','#a0855a'][v])}R(m,cx+a-Math.max(2,a*.35),y-r,Math.max(2,a*.35),1,'#5a4634')}for(let i=-w/2-3;i<w/2+3;i+=2)R(m,cx+i,y,1,2+hsh(cx+i|0,1,989)%6,i%4?'#6a5238':'#8a7048');for(const r of [h*.3,h*.62]){const a=Math.round((w/2)*(1-Math.pow(r/h,.8))+3);R(m,cx-a,y-r,a*2,2,'#4a3628')}R(m,cx-5,y-h-2,10,4,'#5a4634');for(const s of [-1,1])for(let i=0;i<10;i++)R(m,cx+s*i*.7-1,y-h-i,2,1,'#4a3628')}
//@ villageLoft new
// the big house: workshop below, smuggler and armor above
function villageLoft(b){const X=b.x*T,Wp=b.w*T,G=GY*T,dX=X+b.d*T+8;b.nc='#ffb060';
clayHut(X+4,Wp-8,150,null,0,{p:3.2,win:[[.17,.6,'#ffc070',7],[.38,.62,'#ffc070',6],[.62,.62,'#7ae0ff',6],[.83,.6,'#ffc070',7],[.14,.24,'#ffb050',6],[.86,.24,'#7ae0ff',6]]});
// wooden gallery all round, held by driftwood
{const y=G-74;for(let i=0;i<Wp+12;i+=7)R(m,X-6+i,y,6,5,['#6a4c3a','#5a3f32','#765642'][hsh(X+i,1,990)%3]);R(m,X-6,y+5,Wp+12,2,'#2a1e20');for(const q of [X+6,X+62,X+Wp-66,X+Wp-10]){for(let i=0;i<70;i++)R(m,q+Math.round(Math.sin(i*.09+q)*1.5),y+6+i,5,1,i%9<2?'#4a3630':'#6a4e3e')}for(let i=0;i<Wp+12;i+=12)R(m,X-6+i,y-14,2,14,'#5a3f32');R(m,X-6,y-15,Wp+12,2,'#7a5a46');vNet(X+8,y-12,X+58,y-13,16);vNet(X+Wp-60,y-13,X+Wp-8,y-12,16,'#8a7a90');for(let i=0;i<Wp;i+=2)if(hsh(X+i,2,990)%3===0)R(m,X+i,y+7,1,2+hsh(X+i,3,990)%5,'#4a6a50')}
// reed cap with a steel spine and panels of light cloth
vThatch(X+Wp/2,G-138,132,42);R(m,X+Wp-52,G-176,2,40,'#8a8490');R(m,X+Wp-60,G-172,18,2,'#a89c98');R(m,X+Wp-57,G-164,12,2,'#a89c98');BLK.push({x:X+Wp-51,y:G-178});{const x=X+34,y=G-146;for(let r=-9;r<=9;r++){const w=Math.sqrt(81-r*r)*.7;R(m,x-w,y+r,w+2,1,r<0?'#b0a6a0':'#847a7a')}R(m,x+2,y,8,1,'#c8beb8');R(m,x+9,y-1,2,3,'#ff5a4a');R(m,x-3,y+8,3,10,'#5a5058')}
// the workshop gate: tall steel leaf in clay, cables hanging down beside it
for(let r=0;r<60;r++){const a=r<40?32:Math.round(Math.sqrt(Math.max(0,1024-((r-40)*1.6)**2)));R(m,dX-a-5,G-1-r-3,a*2+10,1,VCL[0][0]);R(m,dX-a-3,G-1-r-1,a*2+6,1,VCL[0][3])}for(let r=0;r<58;r++){const a=r<40?30:Math.round(Math.sqrt(Math.max(0,900-((r-40)*1.6)**2)));R(m,dX-a,G-1-r,a*2,1,r%12===0?'#23262f':'#565868');R(m,dX-a,G-1-r,2,1,'#8a8a9a')}
R(m,dX-13,G-37,26,37,'#1a1c26');R(m,dX-11,G-35,22,35,'#787888');R(m,dX-1,G-35,2,35,'#1a1c26');R(m,dX-8,G-26,5,4,'#ffd08a');R(m,dX+4,G-26,5,4,'#ffd08a');R(m,dX-12,G-36,24,1,'#ffb060');R(m,dX+16,G-24,5,9,'#1a1c28');R(m,dX+17,G-23,3,2,'#38e8ff');neonL(dX,G-20,36,32,'#ffb060',.5,0,{rf:1});for(const q of [-24,22])for(let i=0;i<4;i++)R(m,dX+q,G-44+i*9,4,1,'#38e8ff');
for(let i=0;i<4;i++)for(let k=0;k<62;k++)R(m,dX+38+i*3+Math.round(Math.sin(k*.08+i)*1.5),G-68+k,1,1,['#1c1820','#7a3a30','#1c1820','#2a5a6a'][i]);
{const s='NET LOFT',w=pfw(s,2),x=dX-(w>>1),y=G-92;for(let i=0;i<w+18;i++)R(m,x-9+i,y-6+Math.round(Math.sin(i*.09)),1,21,i%9===0?'#4a3630':'#6a4e3e');signW(s,x,y,'#ffc878',2);neonL(dX,y+5,w*.7,20,'#ffb060',.5)}
for(const [q,c] of [[X+22,'#6a5a50'],[X+Wp-50,'#5a4a48']]){R(m,q,G-13,16,13,c);R(m,q,G-13,16,2,shade(c,30));for(let i=2;i<16;i+=4)R(m,q+i,G-11,1,11,shade(c,-20))}LAMPS.push({x:dX-44,y:G-58,c:'#ffc080'},{x:dX+46,y:G-58,c:'#ffc080'})}
HWS.fx2=villageLoft;HWS.look='village';
//@ village new
// everything else of the village, from the water's edge to the hangar
function village(){const G=GY*T,X=961*T;
// boulders and footings at the water
for(let x=X;x<967*T;x+=4){const h=10+hsh(x,7)%14;R(m,x,G+T,4,h+60,hsh(x,8)%2?'#4b4d67':'#3f4057')}
// far row, darker and smaller
for(const [q,w,h] of [[66,54,44],[176,70,56],[470,60,52],[548,52,40],[640,76,60],[770,56,46]]){const a=X+q;for(let r=0;r<h;r++){const z=w/2*Math.pow(Math.max(0,1-Math.pow(r/h,2.5)),.4);R(m,a+w/2-z,G-1-r,z*2,1,shade('#54465a',-(h-r)*.2|0));R(m,a+w/2-z,G-1-r,3,1,'#6e5c6c')}for(const u of [.3,.62]){R(m,a+w*u,G-h*.55,4,5,'#ffb868');WINL.push({x:a+w*u+2,y:G-h*.55+2,c:'#ffb050'})}R(m,a+w/2,G-h-14,1,14,'#54465a')}
// hut on stilts over the water, with its landing
{const x=X-52;for(const q of [2,34,66,98])for(let i=0;i<64;i++)R(m,x+q+Math.round(Math.sin(i*.06+q)*1.4),G-26+i,5,1,i>26?'#2c3444':i%8<2?'#4a3630':'#6a4e3e');for(let i=0;i<8;i++){R(m,x+6+i*4,G+4-i*4,3,1,'#5a4036');R(m,x+62+i*4,G-24+i*4,3,1,'#5a4036')}for(let i=0;i<118;i+=8)R(m,x-6+i,G-30,7,5,['#6a4c3a','#5a3f32','#765642'][hsh(i,1,991)%3]);R(m,x-6,G-25,118,2,'#2a1e20');
const a=x+20,w=78;for(let i=0;i<w;i++){const v=hsh(i>>2,3,991)%3;R(m,a+i,G-70,1,40,i%8===7?'#3a2a28':['#7a5c48','#6a4e3e','#846450'][v])}for(let i=0;i<w;i+=16)R(m,a+i,G-70,3,40,'#4a3630');R(m,a+10,G-60,16,13,'#2a1e20');R(m,a+11,G-59,14,11,'#ffc070');R(m,a+17,G-59,2,11,'#2a1e20');WINL.push({x:a+18,y:G-54,c:'#ffb050'});neonL(a+18,G-54,28,22,'#ffb050',.4);R(m,a+48,G-62,18,32,'#1e1a24');R(m,a+50,G-60,14,30,'#6a6a78');R(m,a+56,G-60,1,30,'#2a3040');R(m,a+52,G-50,4,3,'#7ae0ff');R(m,a+68,G-54,4,8,'#1a1c28');R(m,a+69,G-53,2,2,'#2affa0');vThatch(a+w/2,G-70,w+22,40);R(m,a+w-6,G-122,1,30,'#8a8490');R(m,a+w-10,G-118,9,1,'#8a8490');BLK.push({x:a+w-6,y:G-123});vNet(x-4,G-28,x+18,G-28,20);for(let i=0;i<5;i++)R(m,x-6,G-44+i*3,1,3,'#5a3f32');R(m,x-7,G-46,3,18,'#5a3f32');LAMPS.push({x:x-5,y:G-48,c:'#ffc080'});R(m,x-8,G-51,5,5,'#ffe0a0')}
clayHut(X+76,86,66,.42,1,{win:[[.16,.5,'#ffc070',4],[.76,.5,'#7ae0ff',5]]});vWire(X+46,G-88,X+118,G-68,8,1);
// fish on racks, dried by a row of heat lamps
{const x=X+176;for(const q of [0,50]){R(m,x+q,G-44,3,44,'#5a3f32');for(let i=0;i<12;i++){R(m,x+q-i*.5,G-12+i,2,1,'#5a3f32');R(m,x+q+2+i*.5,G-12+i,2,1,'#5a3f32')}}for(const y of [42,27]){R(m,x-5,G-y,64,2,'#7a5a46');for(let i=0;i<7;i++){const q=x+3+i*7,c=['#c8a08a','#b08a7a','#9ab0c0'][hsh(i,y,992)%3];R(m,q,G-y+2,1,2,'#2a1e20');R(m,q-1,G-y+4,3,7,c);R(m,q-1,G-y+4,1,7,shade(c,30));R(m,q-2,G-y+10,5,2,shade(c,-20))}}R(m,x-3,G-48,60,2,'#4a4650');for(let i=0;i<4;i++){R(m,x+4+i*14,G-46,7,1,'#ff9a5a');neonL(x+7+i*14,G-42,12,12,'#ff8a4a',.35)}}
vMast(X+168,84);vWire(X+168,G-80,X+248,G-100,9,1);
// the keel-up boat that became a home
{const x=X+474,w=104,B2='#3c4c5c';for(let i=0;i<w;i+=9)for(let r=0;r<2;r++){R(m,x+i+(r%2)*4,G-7-r*7,8,6,['#6a6470','#5a5560','#76707a'][hsh(i,r,993)%3])}for(let r=0;r<52;r++){const u=r/52,a=Math.round((w/2+6)*Math.sqrt(1-u*u));for(let i=-a;i<a;i+=2){const c=r%8===7?'#26313e':r<14?'#7a4238':B2;R(m,x+w/2+i,G-15-r,2,1,shade(c,(i<-a*.4?14:i>a*.5?-14:0)+(hsh(x+i,r>>2,994)%5)*2-4))}}R(m,x+w/2-46,G-69,92,3,'#5a3f32');for(let i=0;i<w;i+=2)if(hsh(i,4,994)%3===0)R(m,x+i,G-16-hsh(i,5,994)%9,2,3,'#4a6a50');
for(const u of [.2,.8]){const q=x+w*u|0;disc(m,q,G-34,6,'#8a7a6a');disc(m,q,G-34,4,'#ffc878');R(m,q-4,G-34,9,1,'#4a3a34');WINL.push({x:q,y:G-34,c:'#ffb050'});neonL(q,G-34,20,18,'#ffb050',.4)}const d=x+w/2|0;R(m,d-14,G-40,28,40,'#5a3f32');R(m,d-11,G-37,22,37,'#22202a');R(m,d-9,G-35,18,35,'#7a7a8a');for(let i=0;i<4;i++)R(m,d-9,G-28+i*8,18,1,'#4a4c5a');R(m,d-3,G-31,6,5,'#7ae0ff');R(m,d+16,G-26,4,8,'#1a1c28');R(m,d+17,G-25,2,2,'#ffb060');neonL(d,G-24,26,24,'#7ae0ff',.35,0,{rf:1});R(m,x+16,G-84,2,24,'#8a8490');for(let i=0;i<4;i++)R(m,x+10+i,G-82+i*4,14-i*2,1,'#a89c98');ptxt(m,'KA-7',x+64,G-48,'#c8d0dc')}
vWire(X+454,G-84,X+596,G-66,10,1);
// fire pit with logs, and a boat of the quiet kind hovering on its cushion
{const x=FIRE.x;R(m,x-1,G-14,3,14,'#3a3038');R(m,x-11,G-5,23,5,'#5a5560');for(let i=-10;i<11;i+=5)R(m,x+i,G-7,4,3,'#76707a');R(m,x-7,G-17,15,4,'#3a3038');R(m,x-7,G-17,15,1,'#8a7a78');for(const q of [-40,24]){R(m,x+q,G-8,20,6,'#5a3f32');R(m,x+q,G-8,20,1,'#8a6a50');disc(m,x+q,G-5,3,'#a07a58')}}
{const x=X+584,y=G-14;for(let r=0;r<12;r++)R(m,x+r*1.5,y-12+r,50-r*2.4,1,r<2?'#c86a3a':r<7?'#8a8478':'#5a5650');R(m,x+30,y-18,12,6,'#3a4458');R(m,x+31,y-17,8,3,'#8ae8ff');R(m,x+4,y-16,7,5,'#5a5650');R(m,x+3,y-15,2,3,'#8ae8ff');for(let i=0;i<4;i++)R(m,x+10+i*8,y+1,5,1,'#8af0ff');neonL(x+24,y+5,40,12,'#38e8ff',.55)}
// two huts under one cloth, the fish stall between them
clayHut(X+684,74,72,.6,2,{win:[[.24,.52,'#ffc070',5]]});clayHut(X+768,66,56,.66,0,{win:[[.24,.5,'#7ae0ff',4]]});
{const x0=X+676,x1=X+786;for(let i=0;i<=x1-x0;i++){const u=i/(x1-x0),y=Math.round(G-62+Math.sin(u*Math.PI)*7);if(i>54&&i<104)continue}const x=X+746;for(const q of [0,34])R(m,x+q,G-50,2,50,'#5a3f32');for(let i=0;i<46;i++){const y=G-54+Math.round(Math.sin(i/45*Math.PI)*4);R(m,x-5+i,y,1,6,(i/6|0)%2?'#a85a3a':'#c8b08a');R(m,x-5+i,y+6,1,i%6<4?2:0,'#7a3f2c')}R(m,x-1,G-18,38,18,'#5a3f32');R(m,x-1,G-18,38,2,'#8a6a50');R(m,x+1,G-23,34,5,'#3a5a78');for(let i=0;i<6;i++){R(m,x+3+i*5,G-24+i%2,4,2,['#c8d8e8','#e08a7a','#9ab8d0'][i%3])}R(m,x+1,G-19,34,1,'#8af0ff');neonL(x+18,G-24,32,16,'#38e8ff',.35);R(m,x+15,G-46,5,2,'#ffe0a0');LAMPS.push({x:x+17,y:G-44,c:'#ffc080'})}
vMast(X+674,96,1);vWire(X+596,G-66,X+674,G-88,9,1);vWire(X+674,G-88,X+806,G-86,12,1);
// the way out: ribs of a whale, bound with cable, a light at the top
{const x=X+800;for(const s of [-1,1])for(let r=0;r<88;r++){const u=r/88,q=Math.round(x+20+s*(24*Math.cos(u*1.45)));R(m,q-3,G-r,6-(u*3|0),1,s<0?'#d8ccb8':'#a89c90');R(m,q-3,G-r,1,1,'#f4ead8');if(r%17<3)R(m,q-4,G-r,7,1,'#5a3a34')}R(m,x+16,G-92,9,8,'#3a3038');R(m,x+18,G-90,5,4,'#8af0ff');neonL(x+20,G-88,30,26,'#38e8ff',.6);const s='ALKI',w=pfw(s,2);R(m,x+20-(w>>1)-4,G-78,w+8,15,'#5a3f32');signW(s,x+20-(w>>1),G-75,'#ffd8a0',2);vNet(x+2,G-60,x+38,G-60,6)}
// baskets, floats, crates, sea grass
for(const [q,k] of [[168,0],[232,1],[466,0],[556,1],[624,0],[670,1],[838,0]]){const x=X+q;if(k){R(m,x,G-11,14,11,'#6a4e3e');for(let i=1;i<14;i+=3)R(m,x+i,G-10,1,10,'#4a3630');R(m,x-1,G-12,16,2,'#8a6a50');for(let i=0;i<3;i++)R(m,x+2+i*4,G-14,3,2,'#b8c8d8')}else{for(const [a,b2,c] of [[3,-3,'#e07a3a'],[9,-3,'#3a7a8a'],[6,-8,'#d8b050']]){disc(m,x+a,G+b2,3,c);R(m,x+a-1,G+b2-2,2,1,'#ffffff')}}}
for(let x=X+2;x<1012*T;x+=5)if(hsh(x,6,995)%4===0){const h=3+hsh(x,7,995)%6;R(m,x,G-h,1,h,'#4a6a50');R(m,x+2,G-h+2,1,h-2,'#5a7a5a')}}
//@ iceShip new
// the icebreaker: one long block of raw concrete and steel, bow to the right
function iceShip(){const W=736,H=330,c=document.createElement('canvas');c.width=W;c.height=H;const x=c.getContext('2d'),wl=H-24,L=[],K={l:'#a5a8b4',a:'#838796',b:'#666a7a',c:'#4a4d5c',d:'#30323f',k:'#14151d'},dk=wl-66;
const slab=(X,Y,w,h,s=0)=>{for(let i=0;i<w;i+=2)for(let y=0;y<h;y+=3){const v=hsh(X+i>>2,Y+y,996)%12;R(x,X+i,Y+y,Math.min(2,w-i),Math.min(3,h-y),shade(K.b,s+(v<2?-6:v>9?6:0)-Math.round(y/h*16)))}for(let y=11;y<h;y+=11)R(x,X,Y+y,w,1,shade(K.b,s-22));for(let i=26;i<w;i+=26)R(x,X+i,Y,1,h,shade(K.b,s-15));for(let y=5;y<h;y+=11)for(let i=13;i<w;i+=26)R(x,X+i,Y+y,2,2,shade(K.b,s-30));R(x,X,Y,w,2,K.l);R(x,X,Y,2,h,K.a);R(x,X+w-3,Y,3,h,K.d);for(let i=0;i<w/9;i++){const q=X+3+hsh(X,i,997)%Math.max(1,w-6),l=6+hsh(Y,i,997)%Math.max(4,Math.min(26,h-4));x.globalAlpha=.35;R(x,q,Y+2,1,Math.min(l,h-2),K.k);x.globalAlpha=1}},
slot=(X,Y,w,h,lit)=>{R(x,X-1,Y-2,w+2,h+3,K.k);R(x,X-1,Y+h,w+2,1,K.l);if(lit){for(let i=0;i<w;i++)R(x,X+i,Y,1,h,i%13===12?K.k:shade(lit,i%26<13?0:-14));R(x,X,Y,w,1,'#ffffff');for(let i=12;i<w;i+=36)L.push({x:X+i,y:Y+h/2,r:9})}else R(x,X,Y,w,h,'#1e2734')},under=(X,Y,w,h=6)=>{x.globalAlpha=.5;R(x,X,Y,w,h,K.k);x.globalAlpha=1};
// hull: sheer side, a bow cut back below so that it can ride up on the ice, a thick belt
for(let y=dk;y<=wl+3;y++){const u=(y-dk)/(wl+3-dk),xl=6+Math.round(u*8),xr=Math.round(u<.42?W-6-u*30:W-19-Math.pow((u-.42)/.58,1.25)*92),belt=y>wl-26;for(let q=xl;q<xr;q+=2){const v=hsh(q>>2,y>>1,998)%14;R(x,q,y,Math.min(2,xr-q),1,shade(y>wl?'#23222e':belt?'#5a3436':K.c,(v<2?-6:v>11?7:0)+(q>xr-90?Math.round((q-xr+90)/7):0)-Math.round(u*8)))}R(x,xl,y,2,1,K.b);R(x,xr-3,y,3,1,belt?'#9a5a50':K.l)}
// foam along the water, and the hull once more, broken, in the water
for(let q=6;q<W-96;q+=3){const v=hsh(q,1,975)%5;R(x,q,wl+2+v%2,3,1,v?'#cfe4f4':'#7ab0d8')}for(let y=wl+5;y<H;y+=2)for(let q=14;q<W-112;q+=7){const v=hsh(q,y,976)%6;if(v<4){x.globalAlpha=.5*(1-(y-wl)/26);R(x,q+v,y,6,1,v%2?'#2a2030':K.d);x.globalAlpha=1}}
for(let i=20;i<W-60;i+=34){R(x,i,dk+4,1,wl-dk-32,K.d);R(x,i+1,dk+4,1,wl-dk-32,K.b)}for(const y of [dk+16,dk+34])R(x,12,y,W-50,1,K.d);R(x,14,wl-28,W-66,3,K.k);R(x,14,wl-29,W-64,1,K.a);for(let i=24;i<W-120;i+=18)R(x,i,wl-22,2,2,'#7a4a46');for(let i=0;i<30;i++){const q=30+hsh(i,1,999)%(W-150);for(let k=0;k<6+hsh(i,2,999)%16;k++)R(x,q,wl-25+k,1,1,'#3a2228')}for(let q=20;q<W-140;q+=3){const h=1+hsh(q,3,999)%4;R(x,q,wl+1-h,3,h,'#c8d8ec')}
for(let i=0;i<9;i++)slot(70+i*56,dk+22,18,3,i%3===1?null:'#ffcf90');{const s='EMERALD',w=pfw(s,3);ptxt(x,s,W-w-74,dk+8,K.k,3);ptxt(x,s,W-w-75,dk+7,'#d8dce8',3)}
R(x,4,dk-4,W-12,5,K.a);R(x,4,dk-4,W-12,1,K.l);for(let i=8;i<150;i+=8){R(x,i,dk-14,1,10,K.b)}R(x,8,dk-14,144,1,K.a);
// foredeck: anchor block, blunt crane, breakwater
slab(W-92,dk-20,46,16,4);R(x,W-60,dk-26,10,6,K.d);for(let i=0;i<46;i++)R(x,W-150+i*.5,dk-4-i,26-i*.5,1,i%6?K.b:K.c);{const bx=W-128,by=dk-50;for(let i=0;i<108;i++){R(x,bx-i,by-i*.42,2,11-i*.05,i%12<2?K.c:K.a);R(x,bx-i,by-i*.42,2,1,K.l)}R(x,bx-8,by-8,24,18,K.b);R(x,bx-8,by-8,24,2,K.l);R(x,bx+1,by-3,9,5,'#8ae8ff');L.push({x:bx+5,y:by,r:8});for(let i=0;i<34;i++)R(x,bx-106,by-44+i,1,1,K.k);R(x,bx-110,by-10,9,6,K.d)}
// the superstructure: heavy blocks, each one jutting out over the one below
slab(168,dk-44,300,42,-4);for(let i=0;i<10;i++)slot(182+i*28,dk-32,16,12,[0,1,0,1,1,0,1,0,1,1][i]?'#ffc880':null);
slab(196,dk-84,226,34,6);under(196,dk-50,226,6);slot(208,dk-72,200,7,'#ffd8a0');
slab(150,dk-114,150,30,-2);under(150,dk-84,46,30);for(let i=0;i<5;i++)slot(162+i*27,dk-104,9,14,i%2?'#9adcff':null);
// bridge: a slab laid across, one unbroken window
slab(300,dk-134,196,42,10);under(300,dk-92,122,6);under(424,dk-92,70,3);for(let i=0;i<40;i++)R(x,424,dk-92+i,Math.max(0,44-i*1.1),1,shade(K.c,-i/3|0));slot(312,dk-122,184,13,'#a8ecff');for(let i=0;i<6;i++)L.push({x:330+i*30,y:dk-116,r:15});
// monolith with thin lines of light
for(let y=0;y<112;y++){const a=226+Math.round(y*.03),w=54+Math.round(y*.12);R(x,a,dk-226+y,w,1,shade(K.b,(y%11===10?-18:0)+6-Math.round(y/9)));R(x,a,dk-226+y,3,1,K.l);R(x,a+w-12,dk-226+y,12,1,K.c)}R(x,226,dk-226,54,2,'#c0c4d0');for(const q of [240,247])R(x,q,dk-214,1,92,'#ffd8a0');L.push({x:244,y:dk-190,r:14},{x:244,y:dk-150,r:14});
// mast and radar on the bridge
for(let y=0;y<62;y++){R(x,384-(y*.08|0),dk-196+y,8+(y*.16|0),1,y%9?K.c:K.a)}R(x,364,dk-178,48,5,K.b);R(x,364,dk-178,48,1,K.l);R(x,372,dk-200,32,6,K.a);R(x,372,dk-200,32,1,'#e0e4f0');R(x,387,dk-224,2,24,K.a);R(x,386,dk-226,4,3,'#ff5a4a');L.push({x:388,y:dk-225,r:12});
// flight deck aft on one great fin
R(x,18,dk-58,136,8,K.b);R(x,18,dk-58,136,2,K.l);for(let i=0;i<46;i++)R(x,86-i*.6,dk-50+i,40+i*.6,1,shade(K.c,-i/4|0));for(let i=22;i<150;i+=16){R(x,i,dk-60,5,2,'#ffb050');L.push({x:i+2,y:dk-60,r:6})}under(18,dk-50,136,3);
// lifeboats: two hard orange capsules in deep niches
for(const q of [430,436]){if(q===436)continue;R(x,q,dk-74,40,24,K.k);R(x,q+4,dk-68,32,13,'#d8703a');R(x,q+4,dk-68,32,3,'#f0a070');R(x,q+10,dk-64,18,3,'#2a2430');R(x,q+8,dk-76,2,8,K.a);R(x,q+30,dk-76,2,8,K.a)}
return{c,L,S:[],wl}}
