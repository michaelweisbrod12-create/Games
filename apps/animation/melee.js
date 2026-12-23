// Punches, kicks and knife: timing and poses. Keep the "//@" lines as they are.
//@ ATK wo9tfz
const ATK={jab:{d:.24,h:.4,r:25},cross:{d:.27,h:.42,r:26},body:{d:.26,h:.42,r:25},upper:{d:.44,h:.42,r:24},kick:{d:.42,h:.45,r:30},stomp:{d:.46,h:.5,r:22},khi:{d:.32,h:.42,r:38,kn:1},kmid:{d:.32,h:.42,r:38,kn:1},klo:{d:.34,h:.44,r:36,kn:1},kst:{d:.5,h:.5,r:26,kn:1}};
//@ startAtk 1y1547k
function startAtk(o,k,w=.04){o.atk={k,t:0,w,d:ATK[k].d,done:0};o.guardT=1.4+w}
//@ aimHgt 1d0mc5h
const aimHgt=()=>{const p=Math.asin(clamp(Math.sin(pl.ang),-1,1));return p<-.27?1:p>.3?-1:0};
//@ holdsKnife 1zgrlh
const holdsKnife=()=>{const it=HB[sel];return !!(it&&WEAP[it.id].knife)};
//@ atkTick 1m9c3fi
function atkTick(o,dt){const a=o.atk;if(!a)return;if(o.dead||o.ko>0||o===pl&&(pl.dying>0||pl.car||pl.ej||pl.plane)){o.atk=null;return}a.t+=dt;if(!a.done&&a.t>=a.w+a.d*ATK[a.k].h){a.done=1;ZO=dzOf(o);o===pl?landPl(a.k):landNpc(o,a.k);ZO=0}if(a.t>=a.w+a.d)o.atk=null}
//@ atkE 1gfdzb2
function atkE(a){const x=a.t-a.w,h=ATK[a.k].h*a.d;if(x<0)return -Math.sin(Math.min(1,a.t/a.w)*Math.PI/2);if(x<h){const k=x/h;return -1+2*k*k*(3-2*k)}const k=(x-h)/(a.d-h);return k<.3?1:1-(k-.3)/.7}
//@ mixP 7k8wri
const mixP=(p,o,k)=>{for(const i in o)p[i]+=(o[i]-p[i])*k;return p};
//@ atkPose 7h3ipd
function atkPose(o,p0){const a=o.atk,e=atkE(a),p=p0.slice(),u=Math.max(0,e),w=Math.max(0,-e),k=a.k;
if(k==='jab'||k==='body'){const g=k==='body'&&!(o===pl&&pl.hiP)?1.3:1.85;mixP(p,{7:.75,8:1.9,9:.8,10:1.9},1);p[1]+=.16*u-.08*w;p[7]+=(g-.75)*u-.5*w;p[8]-=1.85*u;if(!o.duck){p[3]+=.35*u;p[5]-=.3*u}}
else if(k==='cross'){const g=o===pl&&!pl.hiP?1.35:1.85;mixP(p,{7:.85,8:1.9,9:.7,10:1.9},1);p[1]+=.28*u-.16*w;p[9]+=(g-.6)*u-.7*w;p[10]-=1.85*u;if(!o.duck){p[3]+=.5*u;p[4]+=.2*u;p[5]-=.5*u}}
else if(k==='upper'){mixP(p,{7:.3,8:1.7,9:.8,10:1.9},1);p[1]+=.3*w-.18*u;p[2]-=.15*u;p[7]+=2.15*u-.7*w;p[8]-=1.1*u;mixP(p,{3:1.1,4:1.4,5:-.1,6:1.2},w*.9);if(u){mixP(p,{3:.12,4:.05,5:-.32,6:.1},u);p[0]+=2.4*u}}
else if(k==='kick'){mixP(p,{7:.4,8:1.7,9:-.4,10:1.2},1);p[1]+=-.3*u-.05*w;mixP(p,{3:.75,4:1.7,5:-.05,6:.15},w);mixP(p,{3:1.0,4:.02,5:-.12,6:.12},u)}
else if(k==='stomp'){mixP(p,{7:1.1,8:.9,9:-.9,10:.8},1);p[1]+=.05*w+.22*u;mixP(p,{3:1.55,4:1.75,5:-.05,6:.1},w);mixP(p,{3:.34,4:.1,5:-.2,6:.35},u)}
else if(k==='khi'){p[1]+=.22*u-.14*w;p[7]=1.3+1.5*w+.55*u;p[8]=.9*w+.05;p[9]=-.7*u+.5;p[10]=1.2;if(!o.duck){p[3]+=.45*u;p[5]-=.4*u}}
else if(k==='kmid'){p[1]+=.26*u-.12*w;p[7]=1.0-1.5*w+.6*u;p[8]=.9-.8*u;p[9]=-.8*u+.4;p[10]=1.1;if(!o.duck){p[3]+=.55*u;p[4]+=.3*u;p[5]-=.45*u}}
else if(k==='klo'){p[1]+=.42*u+.1*w;p[7]=.35+.75*u-1.1*w;p[8]=.15;p[9]=-.7;p[10]=.9;mixP(p,{3:1.05,4:1.4,5:-.25,6:1.0},Math.max(u,w*.6))}
else{p[1]+=.5*u+.1*w;p[7]=1.15*u+2.5*w+.1;p[8]=.25;p[9]=.7;p[10]=.9;mixP(p,{3:1.2,4:1.55,5:-.1,6:1.3},Math.max(u,.35*w))}
return p}
//@ bladeA 1a6kxg
const bladeA=o=>{const a=o.atk;if(!a||!ATK[a.k].kn)return .62;const e=atkE(a);return a.k==='kst'?1.45-.5*Math.max(0,-e):a.k==='khi'?-.9*Math.max(0,-e)-.05:a.k==='klo'?.55-.2*e:.3*Math.max(0,-e)};
//@ slashLights f5wpjp
function slashLights(){const a=pl.atk;if(!a||!ATK[a.k].kn||pl.car||pl.plane||a.k==='kst')return;const x=a.t-a.w,h=ATK[a.k].h*a.d;if(x<h*.45)return;const q=clamp((x-h*.45)/(a.d-h*.45),0,1),[s,z]=a.k==='khi'?[-2.0,.12]:a.k==='klo'?[-.1,1.2]:[-1.15,.45],f=pl.face,cx=pl.x-camX+f*3,cy=pl.y+dzOf(pl)-(a.k==='klo'?17:a.k==='khi'?25:21)+(pl.duck?6:0)-camY,a1=s+(z-s)*Math.min(1,q*1.8),a0=Math.max(s,a1-1.7),fd=q>.5?1-(q-.5)/.5:1,seen=new Set();
for(let v=a0;v<=a1;v+=.03){const k=(v-a0)/Math.max(.01,a1-a0),w=1+4.5*k;for(let r=0;r<w;r++){const X=Math.round(cx+f*Math.cos(v)*(25-r)),Y=Math.round(cy+Math.sin(v)*(25-r)),id=X*999+Y;if(seen.has(id))continue;seen.add(id);g.globalAlpha=(.15+.8*k)*fd*(r<1.5?1:.55);R(g,X,Y,1,1,r<1.5?'#ffffff':r<3?'#bcd8ff':'#6aa0ff')}}g.globalAlpha=1;glow(cx+f*Math.cos(a1)*23,cy+Math.sin(a1)*23,14,'#6ab0ff',.4*fd)}
