// The ways between them: alleys, crossings, highway exits, ends of streets, the bus. Keep the "//@" lines as they are.
//@ CDS v5uvlo
const CDS={cx:6600,y:28,rx:102,ry:30,ax:64,ay:18,xs:6480};
//@ XC 1nuva47
const XC=[{s:0,cx:6326,to:10,k:'town',n:'FIFTH AVENUE',c:'#38e8ff',p:0,x0:386,rt:1},{s:3,cx:1560*T+8,to:11,k:'slum',n:'RAINIER AVENUE',c:'#ff3fb4',p:11}],XHW=42;
//@ BUSX 1n08kcz
const BUSX={17:66,18:66,19:66,20:128,21:80};
//@ ALE 1o6ntt4
const ALE=[];
//@ ALE+1 776vaj
{const S=i=>SEC[i].x0,j=(s1,x1,s2,x2)=>{const a={s:s1,x:(S(s1)+x1)*T+8,d:'dn'},b={s:s2,x:(S(s2)+x2)*T+8,d:'up'};a.to=b;b.to=a;ALE.push(a,b)};
j(6,34,8,43);j(6,129,7,43);j(8,81,3,53);j(9,129,7,213);j(7,236,14,117);j(14,62,0,300);j(3,33,4,100);j(3,100,4,167);j(4,186,5,186);ALE.push({s:5,x:(S(5)+100)*T+8,d:'dn',closed:1},{s:0,x:CDS.cx,d:'dn',xd:1,to:{s:12,x:S(12)*T+40,d:'lr'}});{const a={s:12,x:AEP,d:'up',to:{s:13,x:AE0*T+44,d:'lr'}};ALE.push(a)}for(const q of XC){ALE.push({s:q.s,x:q.cx,d:'up',xc:q,to:{s:q.to,x:q.rt?SEC[q.to].x1*T-40:S(q.to)*T+40,d:'lr'}});ALE.push({s:q.s,x:q.cx,d:'dn',xd:1,to:{s:16,x:q.s?S(16)*T+40:SEC[16].x1*T-40,d:'lr'}})}}
//@ HEX 1os5bt6
const HEX=[{s:17,d:10500},{s:18,d:21000},{s:19,d:33400}].map((e,i)=>({...e,i,cx:HX1-e.d})),RPL=400,RPH=[46,74],EXL=1900,MGL=1500;
//@ ENDS 1l0n2oj
const ENDS={'11+':[15,-1],'15-':[11,1],'15+':[14,-1],'14-':[15,1],'14+':[10,-1],'10-':[14,1],'16-':{xc:1},'16+':{xc:0},'17-':{hw:0,d:-1},'17+':{hw:0,d:1},'18-':{hw:1,d:-1},'18+':{hw:1,d:1},'19-':{hw:2,d:-1},'19+':{hw:2,d:1},'20+':{hw:-1},'20-':[21,1],'21-':[23,1,'up the mountain road'],'23+':[21,-1,'down into Port Angeles'],'23-':[24,1],'24+':[23,-1],'24-':[25,1],'25+':[24,-1],'21+':[20,-1]};
