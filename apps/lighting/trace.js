// The traced light. Runs on the graphics card (WebGL 2). Lamps, signs and headlights are traced through the PICTURES of people, cars and crates, not through boxes.
// Every frame: lxOpen starts, the light functions hand in their lights with lxAdd, lxRun traces them and lays the result over the light canvas.
// Without a graphics card the game falls back to the older light (rays in air.js and ground.js). Keep the "//@" lines as they are.
//@ LX new
// q = quality (3 fine, 2, 1 coarse, 0 = older light). on = this picture is traced. L = lights of this picture
const LX={q:3,on:0,L:[],gl:null,bad:0,W:0,H:0,t0:0,slow:0,n:0,H2:[{},{}],amb:'#ffffff',B:[[],[],[],[]]};
//@ lxAdd new
// one light. x, y in the world, z = how far it stands in front of the wall (0 to 18 pavement, from 18 road), R = reach, a = strength.
// o.w = half its width (signs). o.dir = [x, up, away from you] and o.half = angle make it a beam, o.flat = a beam in the plane of the picture. o.fog = how much it shows in the air
function lxAdd(x,y,z,R,c,a,o){if(a<=.01||R<4)return;const X=x-camX,Y=y-camY;if(X<-R||X>LX.W+R||Y<-R||Y>LX.H+R)return;const n=parseInt(c.slice(1,7),16),p=v=>(v/255)**1.3;LX.L.push({x:X,y:Y,z,R,c:[p(n>>16&255),p(n>>8&255),p(n&255)],a,w:0,fog:1,s:a*R,...o})}
//@ lxSrc new
// the programs for the graphics card. Sizes are in pixels of the game, y runs down. P = place in space: x, height above the ground, depth.
const lxSrc=(()=>{const head=`#version 300 es
precision highp float;precision highp int;
uniform sampler2D tZ,tO,tG,tA,tE,tD,tF,tR,tI,tP;uniform vec2 uW,uAs,uEs,uDs,uFs,uRs,uIs;uniform float uT,uRd,uNight;uniform vec3 uAmb;uniform vec2 uCam;uniform float uFg;
const float XIN=.27;
vec4 zAt(vec2 p){if(p.x<0.||p.y<0.||p.x>=uW.x||p.y>=uW.y)return vec4(0);return texelFetch(tZ,ivec2(p),0);}
float gAt(float x){return uFg>-1e6?uFg: texelFetch(tG,ivec2(clamp(x,0.,uW.x-1.)*.5,0),0).r;}
// a picture point that belongs to a thing: r = depth, g = thickness, b = solid through and through
bool thing(vec4 q){return q.a>.6&&q.r+q.b>.001;}
float zOf(vec4 q){return q.r*127.5;}float thOf(vec4 q){return q.b>.9?999.:q.g*63.75;}
// kind: 0 sky, 1 wall, 2 ground, 3 thing, 4 near side
int surf(vec2 p,out vec3 P,out float th){vec4 q=zAt(p);float g=gAt(p.x);th=0.;if(thing(q)){float z=zOf(q);th=min(thOf(q),30.);P=vec3(p.x,g+z-p.y,(z+min(th,4.))/XIN);return 3;}
if(p.y<g){P=vec3(p.x,g-p.y,0);return q.a>.3?1:0;}float z=p.y-g;if(z<uRd){P=vec3(p.x,0,z/XIN);return 2;}P=vec3(p.x,uRd-z,uRd/XIN);return 4;}
float ign(vec2 p){return fract(52.9829189*fract(dot(p,vec2(.06711056,.00583715))));}
// how much light gets from P to L: walk along the ray and look at each step whether a thing of that depth has a picture point there
float march(vec3 P,vec3 L,float self,float n0,float jit){vec3 d=L-P;float ln=length(vec2(d.x,d.y-d.z*XIN)),o=0.,l=jit*1.8,end=ln-4.;
for(float i=0.;i<n0;i++){if(l>end)break;float s=l/ln;vec3 Q=P+d*s;float z=Q.z*XIN;vec2 u=vec2(Q.x,gAt(Q.x)+z-Q.y);if(texelFetch(tO,ivec2(clamp(u,vec2(0),uW-1.)*.125),0).r<.5){l+=7.;continue;}l+=1.9;vec4 q=zAt(u);if(!thing(q))continue;float zo=zOf(q),e=abs(z-zo);if(e>thOf(q)+.6)continue;if(self>=0.&&abs(zo-self)<.7&&q.b<.9){o=max(o,l>8.?.62:.2);continue;}return 0.;}return 1.-o;}
vec2 hash2(vec2 p){p=fract(p*vec2(.1031,.1030));p+=dot(p,p.yx+33.33);return fract((p.xx+p.yx)*p.yx);}
float vn(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(hash2(i).x,hash2(i+vec2(1,0)).x,f.x),mix(hash2(i+vec2(0,1)).x,hash2(i+vec2(1,1)).x,f.x),f.y);}
vec3 alb(vec2 p){return min(texelFetch(tA,ivec2(clamp(p,vec2(0),uW-.01)*uAs.x),0).rgb/uAmb,1.);}
float lum(vec3 c){return dot(c,vec3(.3,.59,.11));}
`,light=`uniform vec3 uL,uC,uDir;uniform vec4 uO;uniform float uR,uFlat,uD0;
// x = reach and beam at P, L = the nearest point of the lamp
float fall(vec3 P,out vec3 L){L=vec3(uL.x+clamp(P.x-uL.x,-uO.x,uO.x),uL.y,uL.z);vec3 d=L-P;if(uFlat>.5)d.z*=.35;float r=length(d);float w=clamp(1.-pow(r/uR,3.),0.,1.);float k=w*w/(1.+pow(r/(uR*.24),2.)*1.6);
if(uO.y>0.){vec3 v=uFlat>.5?vec3(P.xy-uL.xy,0):P-uL;float l=length(v);float c=dot(v/max(l,.01),uDir);float a=acos(clamp(c,-1.,1.));k=w*w*smoothstep(uO.y*1.12,uO.y*.55,a)*step(uD0,l)/(1.+pow(r/(uR*.55),2.));}return k;}
`,vs=`#version 300 es
uniform vec4 uBox;void main(){vec2 p=vec2(gl_VertexID&1,gl_VertexID>>1);gl_Position=vec4(mix(uBox.xy,uBox.zw,p)*2.-1.,0,1);}`;
return{vs,
// light that falls on surfaces
direct:head+light+`uniform float uSc;out vec4 o;void main(){vec2 f=gl_FragCoord.xy/uSc,p=floor(f)+.5;vec3 P,L;float th;int k=surf(p,P,th);if(k==0)discard;P.x=f.x;float a=fall(P,L);if(a<.012)discard;
float A0=lum(alb(p)),bx=lum(alb(p+vec2(1,0)))-lum(alb(p-vec2(1,0))),by=lum(alb(p+vec2(0,1)))-lum(alb(p-vec2(0,1)));vec3 d=normalize(L-P),N=k==2?vec3(0,1,0):normalize(vec3(-bx*1.6,by*1.6,1));
if(k==3){float l=float(thing(zAt(p-vec2(2,0)))),r=float(thing(zAt(p+vec2(2,0)))),u=float(thing(zAt(p-vec2(0,2))));N=normalize(N+vec3((l-r)*1.1,(1.-u)*1.3,0));}
float nl=max(dot(N,d),0.);nl=k==3?.34+.8*nl:k==2?(uO.y>0.?max(nl,.42):.12+nl):k==4?.3*nl+.1:.25+.75*nl;if(uFlat>.5)nl=.8;
float j=ign(gl_FragCoord.xy);vec3 T=L+vec3((j-.5)*4.,(fract(j*7.3)-.5)*4.,0);float s=march(P+(k==3?vec3(0):N*.6),T,k==3?zOf(zAt(p)):-1.,uO.w,fract(j*3.7+.13));o=vec4(uC*a*nl*s,0);}`,
// light in the air between, for fog and beams. It is traced in the plane of the lamp
air:head+light+`uniform float uSc;out vec4 o;void main(){vec2 p=gl_FragCoord.xy/uSc;float g=gAt(p.x),z=uL.z*XIN;vec3 P=vec3(p.x,g+z-p.y,uL.z),L;if(P.y<-3.)discard;if(uO.y>0.&&uFlat<.5){P.z=uL.z+(p.x-uL.x)/(abs(uDir.x)<.05?1e5:uDir.x)*uDir.z;P.y=gAt(p.x)+P.z*XIN-p.y;if(P.y<-1.)discard;}
float a=fall(P,L);if(a<.012)discard;vec4 q=zAt(p);if(thing(q)&&zOf(q)-thOf(q)>z+3.)a*=.35;float s=march(P,L,-1.,uO.w*.7,ign(gl_FragCoord.xy));o=vec4(uC*a*s*uO.z,0);}`,
// where are things at all: one point per 8 by 8 pixels, a little wider than they are
occ:head+`out vec4 o;void main(){vec2 c=floor(gl_FragCoord.xy)*8.;float m=0.;for(int i=0;i<64;i++){vec2 p=c+vec2(i&7,i>>3)*3.-6.;m=max(m,float(thing(zAt(p+.5))));}o=vec4(m);}`,
// sun or moon: only the shadow is kept
sun:head+`uniform float uSc,uK;uniform vec3 uDir;out vec4 o;void main(){vec2 p=gl_FragCoord.xy/uSc;vec3 P;float th;int k=surf(floor(p)+.5,P,th);if(k==0||k==4){o=vec4(0);return;}P.x=p.x;float self=k==3?zOf(zAt(p)):-1.;float s=march(P+(k==2?vec3(0,.7,0):vec3(0,0,.7)),P+uDir*110.,self,30.,ign(gl_FragCoord.xy));o=vec4(0,0,0,(1.-s)*uK);}`,
// what every spot of the picture sends out: lit surfaces, bright paint, glowing signs and the light that has already bounced
send:head+`uniform vec2 uOut,uMv;out vec4 o;void main(){vec2 p=gl_FragCoord.xy/uOut*uW;vec3 a=vec3(0);float m=0.;for(int i=0;i<4;i++){vec2 q=p+vec2(float(i&1)-.5,float(i>>1)-.5);a+=alb(q)*.25;m+=thing(zAt(q))?.25:0.;}
vec3 P;float th;int k=surf(p,P,th);vec3 e=texture(tE,p*uEs).rgb,d=texture(tD,p*uDs).rgb;vec2 q=(p+uMv)*uIs;vec3 b=(uMv.x>1e5||q.x<0.||q.y<0.)?vec3(0):texture(tP,q).rgb;float l=lum(a);vec3 glow=a*smoothstep(.42,.95,max(a.r,max(a.g,a.b)))*(k==0?.1:1.)*uNight*1.1;
o=vec4(min(a*(d*1.3+b*.9)+e*1.5+glow,vec3(6)),k==3?1.:m*.6);}`,
// gather: 16 rays from each spot, each reads what it passes, and a thing in the way stops it
gather:head+`uniform vec2 uOut;uniform float uMix;uniform vec2 uMv;out vec4 o;void main(){vec2 p=gl_FragCoord.xy/uOut*uW;vec3 s=vec3(0);float ao=0.;float own=textureLod(tR,p*uRs,0.).a;for(int i=0;i<16;i++){float an=(float(i)+.5)*.3926991;vec2 d=vec2(cos(an),sin(an));float T=1.,r=2.5;for(int j=0;j<9;j++){float dr=r*.62;vec2 q=p+d*(r+dr*.5);if(q.x<0.||q.y<0.||q.x>uW.x||q.y>uW.y)break;vec4 c=textureLod(tR,q*uRs,clamp(log2(r*.2),0.,5.));
float w=26.*r*dr/pow(r*r+676.,1.5);s+=T*c.rgb*w;if(j<4)ao+=c.a*(1.-own)*(j<2?.16:.07);T*=1.-clamp(c.a-own*float(j<2),0.,1.)*min(1.,dr*.22);r+=dr;}}
vec4 n=vec4(s/16.*1.9,ao/16.);vec2 q=(p+uMv)*uIs;if(uMv.x<1e5&&q.x>0.&&q.y>0.)n=mix(texture(tP,q),n,uMix);o=n;}`,
// the sun of the opening: haze and shafts only where the way to the sun is free, a bright rim on the ridge in front of it
rays:head+`uniform vec2 uOut,uS;uniform float uK;out vec4 o;float m(vec2 p){return p.x<0.||p.y<0.||p.x>=uW.x||p.y>=uW.y?0.:smoothstep(.45,.75,texture(tZ,p*uAs).a);}
void main(){vec2 p=vec2(gl_FragCoord.x,uOut.y-gl_FragCoord.y)/uOut*uW,d=uS-p;float r=length(d),j=ign(gl_FragCoord.xy),v=0.,vis=0.;for(int i=0;i<24;i++){float a=float(i)*2.4,q=sqrt((float(i)+.5)/24.)*17.;vis+=1.-m(uS+vec2(cos(a),sin(a))*q);}vis/=24.;
float T=1.;for(int i=0;i<44;i++){float s=(float(i)+j)/44.;float k=1.-m(p+d*s);v+=k*(.35+.65*s);T=min(T,k+.0);}v/=44.*.675;float an=atan(d.y,d.x),own=m(p);
float beam=pow(.5+.5*sin(an*11.+sin(an*5.+uT*.05)*2.+uT*.06),2.)*(.7+.3*sin(an*31.-uT*.045));float open=pow(v,1.6);
vec3 c=vec3(1.,.78,.5)*(.55*exp(-r/120.)*open+.85*exp(-r/260.)*open*beam)+vec3(1.,.93,.78)*(1.-own)*(.5*exp(-r/34.)*(.4+.6*vis)+1.1*exp(-pow(r/19.,4.)));
vec2 n=d/max(r,.01);float rim=own*(1.-m(p+n*1.6))*exp(-r/130.);float rim2=own*(1.-m(p+n*4.5))*exp(-r/90.);c+=vec3(1.,.86,.62)*(rim*.75+rim2*.22);c+=vec3(1.,.9,.7)*vis*vis*(.35*exp(-r/60.)+.22*exp(-abs(d.y)/2.5-abs(d.x)/150.));o=vec4(min(c*uK*1.5,1.),1);}`,
// all together
last:head+`uniform vec2 uOut;uniform float uFog,uRoom,uFlash,uDark,uDy;out vec4 o;void main(){vec2 f=vec2(gl_FragCoord.x,uOut.y-(gl_FragCoord.y-uDy))/uOut*uW,p=floor(f)+.5;vec3 P;float th;int k=surf(p,P,th);vec4 z0=zAt(p);
// smooth out the grain of the rays, but never across an edge
vec4 D=vec4(0);float n=0.;for(int i=0;i<9;i++){vec2 q=f+vec2(float(i%3)-1.,float(i/3)-1.)*.75;vec4 z=zAt(q);float w=(thing(z)==thing(z0)&&abs(z.r-z0.r)<.01?1.:.002)*((q.y<gAt(q.x))==(p.y<gAt(p.x))?1.:.02)*(i==4?2.:1.);D+=texture(tD,q*uDs)*w;n+=w;}D/=n;D.rgb/=1.+.5*lum(D.rgb);
vec4 I=vec4(0);for(int i=0;i<4;i++)I+=texture(tI,(f+vec2(float(i&1)*4.-2.,float(i>>1)*4.-2.))*uIs)*.25;vec3 F=vec3(0);for(int i=0;i<4;i++)F+=texture(tF,(f+vec2(float(i&1)*2.-1.,float(i>>1)*2.-1.))*uFs).rgb*.25;
vec3 A=texelFetch(tA,ivec2(clamp(f,vec2(0),uW-.01)*uAs.x),0).rgb,a=min(A/uAmb,1.);vec3 lit=k==0?vec3(0):(a*.93+.035)*(D.rgb*1.9+I.rgb*.8);
// corners: where the wall meets the ground, and close to things that stand there
float ao=0.;if(uRoom<.5&&k==1)ao+=.3*exp(-P.y/5.);if(k==2)ao+=.34*exp(-P.z*XIN/2.2);if(k==1||k==2)ao+=min(.55,I.a*1.5);float dark=clamp(1.-(1.-clamp(ao,0.,.7))*(1.-D.a*.5),0.,.8);if(uDark>.5){o=vec4(vec3(1.-dark),1);return;}
// fog: drifting banks, thicker near the ground, and dust that lights up in a beam
vec2 w=f+uCam;float h=max(0.,P.y),fg=vn(w*vec2(.011,.03)+vec2(uT*.09,0))*.6+vn(w*vec2(.03,.07)-vec2(uT*.16,uT*.02))*.4;float den=(.35+.9*fg)*(uRoom>.5?.55:.55+.75*exp(-h/42.))*uFog;
vec3 fog=F*den*.5+I.rgb*den*.06+uAmb*vec3(.10,.10,.15)*den*(k==0?.12:.09)*(uRoom>.5?.3:1.);
vec2 c=floor(w/22.),mo=hash2(c),mp=(c+.5+.42*vec2(sin(uT*(.2+mo.x*.4)+mo.y*40.),cos(uT*(.15+mo.y*.35)+mo.x*40.)))*22.;float mt=smoothstep(1.1,.2,length(w-mp))*step(.45,mo.x)*(.5+.5*sin(uT*(1.+mo.y)+mo.x*30.));fog+=(F*1.5+I.rgb*.25)*mt*min(uFog,1.3);
// bright paint and lit windows shine by themselves, a lamp adds little there. Then a soft top, so nothing burns out
vec3 B=A*(1.-dark),e=texture(tE,f*uEs).rgb,tot=B+lit*(1.-.9*smoothstep(.25,.62,max(A.r,max(A.g,A.b))))+fog*(1.-.6*smoothstep(.4,.9,lum(A)))+a*uFlash+e*(1.-.75*smoothstep(.25,.65,lum(A)));float m=max(tot.r,max(tot.g,tot.b));if(m>.72){float n2=.72+.3*(1.-exp(-(m-.72)/.45));tot=mix(tot*n2/m,vec3(n2),smoothstep(.9,2.6,m)*.45);}vec3 add=tot-B;
o=vec4(clamp(add,0.,1.),1);}`}})();
//@ lxInit new
// opens the graphics card, once. No card, or only a slow stand-in for one: the older light stays
function lxInit(){if(LX.gl||LX.bad)return!!LX.gl;try{const c=mkCv(8,8),gl=c.getContext('webgl2',{alpha:false,antialias:false,depth:false,powerPreference:'high-performance',failIfMajorPerformanceCaveat:!self.LXSOFT});if(!gl||!(gl.getExtension('EXT_color_buffer_float')||gl.getExtension('EXT_color_buffer_half_float')))throw 0;gl.getExtension('OES_texture_half_float_linear');
const sh=(k,s)=>{const q=gl.createShader(k);gl.shaderSource(q,s);gl.compileShader(q);return q},P={},vs=sh(gl.VERTEX_SHADER,lxSrc.vs);for(const k in lxSrc)if(k!=='vs'){const p=gl.createProgram();gl.attachShader(p,vs);const f=sh(gl.FRAGMENT_SHADER,lxSrc[k]);gl.attachShader(p,f);gl.linkProgram(p);if(!gl.getProgramParameter(p,gl.LINK_STATUS))throw Error(k+': '+gl.getShaderInfoLog(f));p.u=new Proxy({},{get:(o,n)=>n in o?o[n]:o[n]=gl.getUniformLocation(p,n)});P[k]=p}
const tex=(lin,mip)=>{const q=gl.createTexture();gl.bindTexture(gl.TEXTURE_2D,q);for(const [a,b] of [[gl.TEXTURE_MIN_FILTER,mip?gl.LINEAR_MIPMAP_LINEAR:lin?gl.LINEAR:gl.NEAREST],[gl.TEXTURE_MAG_FILTER,lin?gl.LINEAR:gl.NEAREST],[gl.TEXTURE_WRAP_S,gl.CLAMP_TO_EDGE],[gl.TEXTURE_WRAP_T,gl.CLAMP_TO_EDGE]])gl.texParameteri(gl.TEXTURE_2D,a,b);return q};
const buf=mip=>({t:tex(1,mip),f:gl.createFramebuffer(),w:0,h:0});
Object.assign(LX,{gl,c,P,T:{Z:tex(0),G:tex(0),A:tex(0),E:tex(1)},D:buf(),F:buf(),O:buf(),R:buf(1),H2:[0,1].map(()=>({a:buf(),b:buf(),x:1e9,y:0,W:0}))});gl.bindVertexArray(gl.createVertexArray());gl.disable(gl.DEPTH_TEST);c.addEventListener('webglcontextlost',()=>{LX.gl=null;LX.bad=1;LX.on=0});return true}catch(e){LX.bad=1;if(e)console.warn('LIGHT '+(e.message||e));return false}}
//@ lxOpen new
// a new picture. Called from litOpen when the light canvas opens
function lxOpen(W,H){LX.L.length=0;LX.on=0;LX.front=null;LX.kind=lxKind();if(!LX.kind||LX.q<1||!lxInit())return;LX.on=1;LX.W=W;LX.H=H;
// too slow for a while: coarser, and in the end the older light
const n=performance.now(),d=n-LX.t0;LX.t0=n;if(d>4&&d<120&&!(LX.half&&LX.n&1)){LX.slow=Math.max(0,LX.slow+(d>21.5?d:-d*1.5));if(LX.slow>1800){LX.slow=0;LX.q--}}}
//@ lxTint new
// everything the picture src has gets one color: depth, thickness, solid. Goes onto the depth picture k
function lxTint(k,src,sx,sy,w,h,x,y,W,H,z,th,solid){const b=bufCv(LX.B[1],W,H),q=b.k;q.setTransform(1,0,0,1,0,0);q.imageSmoothingEnabled=false;q.globalCompositeOperation='copy';q.drawImage(src,sx,sy,w,h,0,0,W,H);q.globalCompositeOperation='source-in';q.fillStyle=`rgb(${Math.max(1,Math.min(255,Math.round(z*2)))},${Math.min(255,Math.round(th*4))},${solid?255:0})`;q.fillRect(0,0,W,H);k.drawImage(b,0,0,W,H,x,y,W,H)}
//@ lxDepth new
// the depth picture: which picture point belongs to which thing, and how far in front of the wall it stands. Made from the drawn pictures of people, crates and cars
function lxDepth(W,H){const b=bufCv(LX.B[0],W,H),k=b.k;k.setTransform(1,0,0,1,0,0);k.globalCompositeOperation='source-over';k.globalAlpha=1;k.imageSmoothingEnabled=false;k.clearRect(0,0,b.width,b.height);lxWall(k,W,H);const street=LX.kind==='street';
if(OLS){lxTint(k,OLS,0,0,W*WN,H*WN,0,0,W,H,9,4);const L=[];for(const q of PPL)if(q.g&&!q.flat)L.push([q.x0-7,q.y0-7,q.x1+7,q.y1+1,dzOf(q.o),3]);if(street&&(curSec===0||curSec>2))for(const o of OBS)L.push([o.x0-3,GY*T+(o.dz||0)-o.h-6,o.x1+3,GY*T+(o.dz||0)+1,o.dz||0,6]);
L.sort((a,b)=>a[4]-b[4]);for(const [x0,y0,x1,y1,z,th] of L){const a=Math.max(0,Math.floor(x0-camX)),c=Math.max(0,Math.floor(y0-camY)),w=Math.min(W,Math.ceil(x1-camX))-a,h=Math.min(H,Math.ceil(y1-camY))-c;if(w>0&&h>0)lxTint(k,OLS,a*WN,c*WN,w*WN,h*WN,a,c,w,h,z,th)}}
if(street)for(const q of RDI){const o=q.c,w=o.lot||o.fk||o.isl,yw=o.xq?90:o.yw??(o.me&&pl.trn?pl.trn.yaw:o.perp>.08?90*o.perp:0),si=Math.abs(Math.sin(yw*Math.PI/180)),K=o.k||1,z=o.xq||o.me&&pl.trn?Math.max(1,(o.xq?o.b:CAR.b)-GY*T):DZM+dly(o);lxTint(k,q.q,0,0,q.w,q.h,q.x,q.y,q.w,q.h,clamp(z,1,126),o.wk||q.o===pl?2.5:o.fk===drawTruck?4:w?2:(3+5*si)*K)}
if(LX.front)lxTint(k,LX.front,0,0,W,H,0,0,W,H,100,20,1);return b}
//@ lxRun new
// trace: surfaces, air, bounced light, all together. The result goes onto the light canvas, the dark corners and sun shadows onto the picture itself
function lxRun(){if(!LX.on||g!==litg)return;LX.on=0;const gl=LX.gl,{W,H,P,T:X}=LX,Q=LX.q,rs=Math.min(1,900/W),K=(Q>2?1.75:Q>1?1.4:1)*rs,street=LX.kind==='street',zb=lxDepth(W,H);
const G=LX.G&&LX.G.length>=W/2+2?LX.G:LX.G=new Float32Array(900);for(let i=0;i<=W/2+1;i++)G[i]=lxGround(camX+i*2)-camY;
const flat=G.subarray(0,W/2+1).every(v=>v===G[0]);gl.pixelStorei(gl.UNPACK_ALIGNMENT,4);const up=(t,s,pm)=>{gl.bindTexture(gl.TEXTURE_2D,t);gl.pixelStorei(gl.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!!pm);gl.texImage2D(gl.TEXTURE_2D,0,gl.RGBA,gl.RGBA,gl.UNSIGNED_BYTE,s)};up(X.A,WB,1);up(X.E,LIT,1);up(X.Z,zb,0);gl.bindTexture(gl.TEXTURE_2D,X.G);gl.pixelStorei(gl.UNPACK_PREMULTIPLY_ALPHA_WEBGL,false);gl.texImage2D(gl.TEXTURE_2D,0,gl.R32F,900,1,0,gl.RED,gl.FLOAT,G);
const size=(b,w,h,mip)=>{w=Math.ceil(w);h=Math.ceil(h);if(b.w<w||b.h<h||b.w>w*2.6){b.w=Math.ceil(w/64)*64;b.h=Math.ceil(h/64)*64;gl.bindTexture(gl.TEXTURE_2D,b.t);gl.texImage2D(gl.TEXTURE_2D,0,gl.RGBA16F,b.w,b.h,0,gl.RGBA,gl.HALF_FLOAT,null);gl.bindFramebuffer(gl.FRAMEBUFFER,b.f);gl.framebufferTexture2D(gl.FRAMEBUFFER,gl.COLOR_ATTACHMENT0,gl.TEXTURE_2D,b.t,0);gl.clearColor(0,0,0,0);gl.clear(gl.COLOR_BUFFER_BIT);if(mip)gl.generateMipmap(gl.TEXTURE_2D);b.n=1}b.vw=w;b.vh=h;return b};
const hi=LX.half?+(CO.x>0):0,h2=LX.H2[hi],gw=W/4*Math.min(1,rs*1.4),gh=H/4*Math.min(1,rs*1.4),D=size(LX.D,W*K,H*K),F=size(LX.F,W*rs*(Q>1?1:.5),H*rs*(Q>1?1:.5)),R1=size(LX.R,W/2*rs,H/2*rs,1),old=h2.a,I=size(h2.b,gw,gh);if(!old.w)size(old,gw,gh);const fresh=old.n||Math.abs(h2.W-W)>1||Math.abs(camX-h2.x)>90||Math.abs(camY-h2.y)>90;old.n=I.n=0;
const am=parseInt((LX.amb||'#ffffff').slice(1),16),amb=[am>>16&255,am>>8&255,am&255].map(v=>Math.max(.2,v/255)),fogK=lxFog(),night=clamp(1.15-DAYK*.95,.12,1);
const U=(p,o)=>{for(const n in o){const v=o[n],l=p.u[n];if(l===null)continue;Array.isArray(v)?gl['uniform'+v.length+'f'](l,...v):gl.uniform1f(l,v)}};
const use=(p,o,dst)=>{gl.useProgram(p);let i=0;for(const [n,t] of [['tZ',X.Z],['tO',dst===LX.O?null:LX.O.t],['tG',X.G],['tA',X.A],['tE',X.E],['tD',dst===D?null:D.t],['tF',dst===F?null:F.t],['tR',dst===R1?null:R1.t],['tI',dst===I?null:I.t],['tP',old.t]]){const l=p.u[n];if(l!==null){gl.activeTexture(gl.TEXTURE0+i);gl.bindTexture(gl.TEXTURE_2D,t);gl.uniform1i(l,i++)}}
U(p,{uW:[W,H],uAs:[WN,WN],uEs:[LTK/LIT.width,LTK/LIT.height],uDs:[D.vw/W/D.w,D.vh/H/D.h],uFs:[F.vw/W/F.w,F.vh/H/F.h],uRs:[R1.vw/W/R1.w,R1.vh/H/R1.h],uIs:[I.vw/W/I.w,I.vh/H/I.h],uT:t%1e4,uRd:street?74:1e6,uFg:flat?G[0]:-1e7,uNight:night,uAmb:amb,uCam:[camX%65536,camY],uBox:[0,0,1,1],...o})},to=(b,w,h)=>{gl.bindFramebuffer(gl.FRAMEBUFFER,b?b.f:null);gl.viewport(0,0,w||b.vw,h||b.vh)},quad=()=>gl.drawArrays(gl.TRIANGLE_STRIP,0,4);
to(size(LX.O,W/8,H/8));use(P.occ,{},LX.O);quad();
// the strongest lights first
const L=LX.L.sort((a,b)=>b.s-a.s).slice(0,Q>2?26:Q>1?18:12),steps=Q>2?34:Q>1?24:16;LX.n1=L.length;
for(const [b,pr] of [[D,P.direct],[F,P.air]]){to(b);gl.disable(gl.BLEND);gl.clearColor(0,0,0,0);gl.clear(gl.COLOR_BUFFER_BIT);gl.enable(gl.BLEND);gl.blendFunc(gl.ONE,gl.ONE);use(pr,{uSc:b.vw/W},b);
for(const l of L){const gy=G[clamp(l.x/2|0,0,W/2|0)],r=l.R+(l.w||0),x0=clamp((l.x-r)/W,0,1),x1=clamp((l.x+r)/W,0,1),y0=clamp((l.y-l.R)/H,0,1),y1=clamp((l.y+l.R)/H,0,1);if(x1<=x0||y1<=y0||b===F&&!l.fog)continue;U(pr,{uL:[l.x,gy+l.z-l.y,l.z/.27],uC:l.c.map(v=>v*l.a),uDir:l.dir||[1,0,0],uO:[l.w||0,l.half||0,l.fog,steps],uR:l.R,uFlat:l.flat?1:0,uD0:l.d0||0,uBox:[x0,y0,x1,y1]});quad()}}
const sun=lxSun();if(sun){to(D);use(P.sun,{uSc:D.vw/W,uDir:sun.d,uK:sun.k},D);quad()}gl.disable(gl.BLEND);
const mv=fresh?[1e6,0]:[camX-h2.x,camY-h2.y];to(R1);use(P.send,{uOut:[R1.vw,R1.vh],uMv:mv},R1);quad();gl.bindTexture(gl.TEXTURE_2D,R1.t);gl.generateMipmap(gl.TEXTURE_2D);
to(I);use(P.gather,{uOut:[I.vw,I.vh],uMv:mv,uMix:.45},I);quad();[h2.a,h2.b]=[I,old];h2.x=camX;h2.y=camY;h2.W=W;
const lw=Math.round(W*LTK),lh=Math.round(H*LTK),c=LX.c,dw=Math.min(lw,Math.ceil(W)),dh=Math.round(dw*H/W);if(c.width<lw||c.height<lh+dh||c.width>lw*2.5){c.width=lw;c.height=lh+dh}
to(null,lw,lh);gl.viewport(0,dh,lw,lh);const all={uOut:[lw,lh],uDy:dh,uFog:fogK,uRoom:street?0:1,uFlash:STM.fl*.5*(LX.kind==='street'),uDark:0};use(P.last,all);quad();gl.viewport(0,0,dw,dh);use(P.last,{...all,uOut:[dw,dh],uDy:0,uDark:1});quad();
g.save();g.setTransform(1,0,0,1,0,0);g.globalAlpha=1;g.globalCompositeOperation='source-over';g.drawImage(c,0,c.height-dh-lh,lw,lh,0,0,lw,lh);g.restore();
const k=WB.k;k.save();k.setTransform(1,0,0,1,0,0);k.globalAlpha=1;k.globalCompositeOperation='multiply';k.imageSmoothingEnabled=true;k.drawImage(c,0,c.height-dh,dw,dh,0,0,W*WN,H*WN);k.restore();LX.n++}
//@ lxRays new
// the sun of the opening. m = picture of what stands in front of it (the mountains). false: no graphics card
function lxRays(x,y,k,W,H,m){if(!m||LX.q<1||!lxInit())return false;const gl=LX.gl,p=LX.P.rays,c=LX.c,w=Math.min(800,Math.round(W*LTK)),h=Math.round(w*H/W),u=p.u;if(c.width<w||c.height<h){c.width=Math.max(c.width,w);c.height=Math.max(c.height,h)}
gl.activeTexture(gl.TEXTURE0);gl.bindTexture(gl.TEXTURE_2D,LX.T.Z);gl.pixelStorei(gl.UNPACK_PREMULTIPLY_ALPHA_WEBGL,false);gl.texImage2D(gl.TEXTURE_2D,0,gl.RGBA,gl.RGBA,gl.UNSIGNED_BYTE,m);gl.useProgram(p);gl.uniform1i(u.tZ,0);gl.uniform2f(u.uW,W,H);gl.uniform2f(u.uAs,1/m.width,1/m.height);gl.uniform2f(u.uOut,w,h);gl.uniform2f(u.uS,x,y);gl.uniform1f(u.uK,k);gl.uniform1f(u.uT,t%1e4);gl.uniform4f(u.uBox,0,0,1,1);
gl.bindFramebuffer(gl.FRAMEBUFFER,null);gl.viewport(0,0,w,h);gl.disable(gl.BLEND);gl.drawArrays(gl.TRIANGLE_STRIP,0,4);g.drawImage(c,0,c.height-h,w,h,0,0,W,H);lxShade(m,W,H);return true}
