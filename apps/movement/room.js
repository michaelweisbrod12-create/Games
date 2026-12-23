// The camera in rooms. Keep the "//@" lines as they are.
//@ roomCam 7vsj2k
function roomCam(){const b=inside,x0=b.x*T,x1=(b.x+b.w)*T,y0=b.top*T,y1=(b.top+(b.noBase?b.S+1:b.ih))*T;
camX=Math.round(x1-x0>VWz?clamp(camX,x0,x1-VWz):(x0+x1-VWz)/2);camY=Math.round(y1-y0>VHz?clamp(camY,y0,y1-VHz):(y0+y1-VHz)/2)}
