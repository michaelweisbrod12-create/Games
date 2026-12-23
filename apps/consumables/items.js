// Everything you eat, drink, put on a wound or pour out: name, picture, how much it heals, how many fit in one slot. Keep the "//@" lines as they are.
// The first two are stretches of the big list WEAP in the demo, so they stand inside a list here.
Object.assign(WEAP,{
//@ WEAP:food y68sod
apple:{name:'Apple',grid:["......kgk","......rrr","......rrr","......krk"],tonic:1,heal:20,stack:9},
tonic:{name:'Healing Tonic',heal:50,grid:["kkkkk..kk.","cccccskggk","cccccskggk","kkkkk..kk."],tonic:1},
bread:{name:'Baguette',grid:["......kppppppk.","......kpypypypk",".......kppppppk"],tonic:1,heal:25,stack:9},
gruyere:{name:'Gruyère',grid:["......oo....","......oooo..","......o.oooo","......oooo.o","......kkkkkk"],tonic:1,heal:35,stack:9},
choc:{name:'Swiss Chocolate',grid:["......rrbbbb","......rrbkbk","......rrbbbb","......rrbkbk"],tonic:1,heal:15,stack:12},
hotchoc:{name:'Hot Chocolate',grid:["......u.u...","......kbbbk.","......kuuukk","......kuuuk.",".......kkk.."],tonic:1,heal:30,stack:6},
fondue:{name:'Fondue Pot',grid:["........m....","......koooook","......kqqqqqk","......kqqqqqk",".......kqqqk."],tonic:1,heal:90,stack:3},
bandage:{name:'Bandage Roll',grid:["......uuuuu","......uuruu","......urrru","......uuruu","......uuuuu"],tonic:1,heal:30,cure:1,stack:6},
gtonic:{name:'Grand Tonic',grid:["........kk..",".......kyyk.","......kggggk","......kgeggk","......kggggk","......kkkkkk"],tonic:1,heal:999,stack:3},
//@/
//@ WEAP:kit ca7n2m
kit:{name:'Plane Repair Kit',grid:["........mm..",".......m..m.","......rrrrrr","......ryrryr","......rrrrrr"],tonic:1,repair:1,stack:3}
//@/
});
//@ HB+1 1atzu3f
Object.assign(WEAP,{sand:{name:'Sandwich',grid:[".......ppppp.","......ppppppp","......ggrggrg","......yyyyyyy","......ppppppp"],tonic:1,heal:40,stack:6},chips:{name:'Paprika Chips',grid:["......rrrrr","......ryyyr","......rrrrr","......ryryr","......rrrrr"],tonic:1,heal:15,stack:9},nrg:{name:'Volt Drink',grid:[".......mmm","......ttttt","......tyytt","......ttyyt","......ttttt",".......mmm"],tonic:1,heal:30,stack:6},cafe:{name:'Coffee',grid:["......uuuuu.","......uuuuuu","......ubbu.u","......uuuuu.",".......uuu.."],tonic:1,heal:15,stack:6},gcan:{name:'Gas Can',grid:[".......kkk..",".......k.kyy","......rrrrry","......rrkrr.","......rkrkr.","......rrkrr.","......rrrrr."],tonic:1,gcan:1,heal:0,stack:3}});
//@ aptLights+1 1m0z5t2
Object.assign(WEAP,{grill:{name:'Grilled Fish',grid:["........kkkk.","......kkppppk","......kpwpwpk","......kkppppk","........kkkk."],tonic:1,heal:45,stack:6},
soup:{name:'Fish Soup',grid:["......u.u.u.","......kkkkkk","......kqqqqk","......kkqqkk",".......kkkk."],tonic:1,heal:80,stack:4},
tart:{name:'Apple Tart',grid:["......kkkkkkk","......kryrryk","......kpppppk",".......kkkkk."],tonic:1,heal:60,stack:4}});
