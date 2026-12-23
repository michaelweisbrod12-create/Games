// The five long canvases the city is painted on, and how to switch between them (wTo, mTo). Keep the "//@" lines as they are.
//@ wc 1r7gj5s
const wc=document.createElement('canvas');
//@ wc+1 ztlfy1
wc.width=OW*T;
//@ wc+2 q6dme5
wc.height=MH*T;
//@ wc2 1pyinm
const wc2=document.createElement('canvas');
//@ wc2+1 toldab
wc2.width=(OX3-OW)*T;
//@ wc2+2 12xwoxr
wc2.height=(GY+10)*T;
//@ wc3 1h2psab
const wc3=document.createElement('canvas');
//@ wc3+1 1tupnbt
wc3.width=(OX4-OX3)*T;
//@ wc3+2 17l102q
wc3.height=wc2.height;
//@ m3 1al8u33
const m3=wc3.getContext('2d');
//@ m3+1 k5mjb6
m3.translate(-OX3*T,0);
//@ wc4 ul78j8
const wc4=document.createElement('canvas');
//@ wc4+1 4bynjs
wc4.width=(OX5-OX4)*T;
//@ wc4+2 qpt2px
wc4.height=wc2.height;
//@ m4 1bkug9b
const m4=wc4.getContext('2d');
//@ m4+1 6h8bc2
m4.translate(-OX4*T,0);
//@ wc5 1fjnblh
const wc5=document.createElement('canvas');
//@ wc5+1 ns7o0x
wc5.width=(HWT0-OX5)*T;
//@ wc5+2 r4rt5w
wc5.height=wc2.height;
//@ m5 bb32a7
const m5=wc5.getContext('2d');
//@ m5+1 sg8h36
m5.translate(-OX5*T,0);
//@ m1 76krae
const m1=wc.getContext('2d'),m2=wc2.getContext('2d');
//@ m1+1 5drusf
m2.translate(-OW*T,0);
//@ m 1bruv8v
let m=m1;
//@ mTo 1108rdu
const mTo=k=>{m=k===4?m5:k===3?m4:k===2?m3:k?m2:m1},wTo=x=>mTo(x>=OX5?4:x>=OX4?3:x>=OX3?2:x>=OW?1:0);
