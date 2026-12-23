// Police styles to choose from. Only used here: nothing in this file goes into the demo until one is picked.
// Heads and chests are drawn on the full 20 by 14 field of headPart and torsoPart, facing right. One letter per pixel:
// K outline, C dark, A middle, B light, H bright edge, V visor, W visor shine, D visor shadow, N neon, Y badge or buckle.
const POLHEAD = {
wedge: ["", "...KKKKK", "..KHHHHHKKK", "..KBBBBBHHHKK", "..KABBBBBBBHHKK", "..KAAABBBBBBBBHKK", "..KAAAAAAAAAABBBHK", "..KCAAKKKKKKKKKKKKK", "..KCAAKVVVVVVVVWWK", "..KCCAAKKKKKKKKKKK", "...KCAABBBBBBBK", "...KCCAAAAAAAK", "...KCCCCCCCCK", "...KKKKKKKKK"],
block: ["","....KKKKKKKKKK","...KHHHHHHHHHHK","...KBBBBBBBBBBK","...KAABBBBBBBBK","...KAAKKKKKKKKKK","...KAAKVVVVVVVWK","...KAAKVVVVVVVWK","...KNAKKKKKKVVKK","...KNAABBBBKVVK","...KAAAAAABKVVK","...KCCAAAAAKVKK","...KCCCCCCCKKK","....KKKKKKKK"],
fin: ["KKKK", "KNNHKKKK", ".KKNNHHHKKK", "..KKKNNNHHHKK", "..KBBKKKNNNHHKK", "..KABBBBKKKNNHHK", "..KAAABBBBBKKNNHK", "..KAAAABBBBBBKKNK", "..KAAAKKKKKKKKKKKK", "..KCAKVVVVVVVVVWK", "..KCAAKKKKKKKKKK", "..KCAAAAK", "...KCCAAAK", "....KKKKKK"],
cap: ["..........KKKKK", ".......KKKHHHHHK", "....KKKBBBBBBBHK", "..KKBBBBBBBBYYBK", "..KKAAAAAAAAYYAK", "...KNNNNNNNNNNNKK", "....KKKKKKKKKKKKKKK", ".....KK", ".....KKKKKKKKKKK", "......KVVVVVVVWK", "......KKKKKKKKK"],
prism: ["", "....KKKKKKKKK", "...KHHHHHHHHHK", "..KBBBBBBBBBBHK", "..KBBKKKKKKKKKKK", "..KBBKWWWWVVVVVDK", "..KABBKWWVVVVVDDDK", "..KABBKWVVVVVDDDDDK", "..KAABBKVVVVDDDDDK", "..KAABBKVVVDDDDDK", "..KCAABBKVDDDDDK", "..KCCAAABKDDDDK", "...KCCCCAAKKKK", "....KKKKKKK"],
jackal: ["KK", "KHKK", ".KHHKK", ".KBHHHKKKKKK", "..KBBHHHHHHHKKK", "..KABBBBBBBBHHHKK", "..KAAKKBBBBBBBBHHKK", "..KAAKVKKKBBBBBBBHHK", "..KCAAKWVVVKKAABBBBK", "..KCAAAKKKKKAAAANNNK", "..KCCAAAAAAAAAKKKKK", "...KCCCCAAAAKK", "...KKCCCCCCCK", ".....KKKKKKK"]};
const POLBODY = {
wedge: ["","......KKKKKKK","....KKBBBBBBHKK","...KBBBBBBBBBHHK","...KAABBBBBBBBHHK","...KAAABBNNBBBBHK","....KAAAANNNABBK","....KCAAAANNNAK",".....KCAAAANNK",".....KCCAAAAAK",".....KDDDDYYDK",".....KKKKKKKKK"],
block: ["","....KKKKKKKKKKK","...KHHHHHHHHHHHK","...KBBBBBBBBBBBK","...KABBKKKKKKBBK","...KAABKNNNNKBBK","...KAAAKKKKKKABK","...KAAAAAAAAAAAK","...KCKKKCKKKCKCK","...KCKAKCKAKCKCK","...KCKKKCKKKCKYK","....KKKKKKKKKKK"],
fin: ["","......KKKKKK","....KKBBBBHHKK","...KBBBBBBBBHHK","...KAKBBBBBBKHK","...KAAKBBBBKBBK","....KAAKNNKABK","....KCAAKKAAAK",".....KCAAAAAK",".....KCKKKKCK",".....KDDDDYDK",".....KKKKKKKK"],
cap: ["....KK.....KKK","....KBKKKKKBHK","....KBBKWWKBHK","...KBBBBKWKBBHK","...KABBBBKKBBHK","...KAABBBKNBBBK","...KAAABBKNBBK","....KAAAAKNAAK","....KCAAAKNAAK","....KKKKKKYYKK","....KCAAAKAAAK","....KCCAAKAAAK","....KKKKKKKKKK"],
prism: ["","......KKKKKK","....KKHHBBBBKK","...KHHHHKBBBBAK","...KHHHKNKBBBAAK","...KBHKNVNKBAAAK","....KBBKNKAAACK","....KABBKAAACK",".....KABAAACK",".....KCAAACCK",".....KDDDYDDK",".....KKKKKKKK"],
jackal: ["....KK.......KK","....KBKKKKKKKHK","...KBBBBBBBBHHK","...KAKKKBBKKKHK","...KABBBKKBBBBK","...KAKKKAAKKKBK","....KAAAKKAAAK","....KCKKAAKKAK",".....KCANNAAK",".....KCCAAAAK",".....KDDDYDDK",".....KKKKKKKK"]};
// colors: helmet and armor from one base color, then visor and neon. trim: the shoulder pads. cloth: under the armor.
const POLICE = [
  { id: 'wedge', name: 'Wedge', note: 'Helmet folded to a point like a stealth jet, one thin slit', col: '#2c4070', vis: '#ff3050', neon: '#38a0ff', trim: '#1b2a50', cloth: '#1a2444', tr: '#141a2c' },
  { id: 'block', name: 'Block', note: 'Square, heavy helmet with a T-shaped visor, flat plates', col: '#3a4a6c', vis: '#58d0ff', neon: '#ff3050', trim: '#26324e', cloth: '#1c243a', tr: '#161a28' },
  { id: 'fin', name: 'Fin', note: 'Blade along the top, sharp cheek guards, mouth and chin visible', col: '#26407c', vis: '#ff3050', neon: '#58b8ff', trim: '#5a78b8', cloth: '#182650', tr: '#141a2c' },
  { id: 'cap', name: 'Peaked cap', note: 'No helmet: sharp cap, visor glasses, long coat with a raised collar', col: '#28386a', vis: '#38c0ff', neon: '#38a0ff', trim: '#c8a030', cloth: '#22305c', tr: '#12182c', coat: 1, soft: 1 },
  { id: 'prism', name: 'Prism', note: 'The whole face is a pane of cut glass, chest plate folded like a gem', col: '#34508c', vis: '#38c8f0', neon: '#a0f0ff', trim: '#223868', cloth: '#1a2848', tr: '#141a2c' },
  { id: 'jackal', name: 'Jackal', note: 'Swept-back spike, slanted eye and a long snout with an air filter', col: '#303c5e', vis: '#ffb030', neon: '#ff8030', trim: '#202a46', cloth: '#1a2036', tr: '#12151f' },
];
const POLBLACK = { col: '#262a38', vis: '#ff3040', neon: '#ff3040', trim: '#14161e', cloth: '#12141c', tr: '#0c0e14' }; // the special unit of every style
const polPal = p => ({ K: '#05060e', C: shade(p.col, -26), A: shade(p.col, -8), B: shade(p.col, 14), H: shade(p.col, 62), V: p.vis, W: shade(p.vis, 90), D: shade(p.vis, -90), N: p.neon, Y: '#e8c050' });
function polLook(p, special) {
  const q = special ? { ...p, ...POLBLACK } : p, k = 'pol-' + p.id + (special ? '-s' : ''), P = polPal(q);
  TIER[k] = { K: P.K, C: q.cloth, A: q.soft ? q.cloth : P.A, B: P.H, V: q.neon, G: P.C, j: q.trim, l: P.H, t: P.A, w: P.B, v: P.C, N: q.neon };
  return lk({ top: 'vest', tc: q.cloth, in: q.cloth, neon: q.neon, tr: q.tr, ol: P.K, shoe: '#3a3f52', hs: 'buzz', hc: 'black', coat: q.coat || 0, pol: { id: p.id, k, P }, arm: { chest: k, legs: q.soft ? null : k, boots: k } });
}
// the two functions of the game, with the new pictures added
const headPart0 = headPart, torsoPart0 = torsoPart;
headPart = L => !L.pol || L.arm.head ? headPart0(L) : memo('h' + L.pol.k, () => {
  const c = headPart0({ ...L, pol: null, hat: null, arm: {} }), n = document.createElement('canvas'), x = n.getContext('2d'); n.width = 20; n.height = 14;
  if (L.pol.id === 'fin' || L.pol.id === 'cap') x.drawImage(c, 0, 11, 20, 3, 0, 11, 20, 3); // the lower half of the face shows
  x.drawImage(pxPart(POLHEAD[L.pol.id], L.pol.P), 0, 0); return n });
torsoPart = L => !L.pol || L.arm.chest !== L.pol.k ? torsoPart0(L) : memo('t' + L.pol.k, () => {
  const n = document.createElement('canvas'); n.width = 20; n.height = 14; n.getContext('2d').drawImage(pxPart(POLBODY[L.pol.id], { ...L.pol.P, D: '#0c0e18' }), 0, 0); return n });
