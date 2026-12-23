// The bar while a fish is on the line. Keep the "//@" lines as they are.
//@ drawFight m6cbnh
function drawFight(){const S=FS;if(!S||S.st!=='fight')return;const BH=110,X=Math.round(clamp(pl.x-camX+30,10,VW-60)),Y=Math.round(VH/2-BH/2-6);
panel(X-4,Y-8,44,BH+16);R(g,X,Y,22,BH,'#0e2a3a');for(let yy=Y+4;yy<Y+BH;yy+=9)R(g,X+1,yy,20,1,'#14384a');R(g,X-2,Y-2,26,2,'#7a5cff');R(g,X-2,Y+BH,26,2,'#7a5cff');
const zy=Y+BH-S.zp-S.zh;R(g,X+1,zy,20,S.zh,S.inZ?'#50bca5':'#3d8274');R(g,X+1,zy,20,1,'#a5f5e4');R(g,X+1,zy+S.zh-1,20,1,'#2c5a50');R(g,X,zy,1,S.zh,'#7a5cff');R(g,X+21,zy,1,S.zh,'#7a5cff');
drawFishIcon(g,S.f.sp,X+11,Y+BH-S.fp,12);
R(g,X+27,Y,8,BH,'#141014');const ph=Math.round((BH-2)*clamp(S.pr,0,1));R(g,X+28,Y+BH-1-ph,6,ph,S.pr<.3?'#dd2386':S.pr<.7?'#24d8f4':'#55bca5');R(g,X+28,Y+BH-1-ph,6,1,'#ffffff');
ptxt(g,'HOLD',X-1,Y+BH+10,'#8ff0ff');}
