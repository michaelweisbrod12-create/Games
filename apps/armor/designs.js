// The gallery of armor that is not in the game yet. Nothing in this file reaches the demo: a set goes in only after Michael picks it (see GUIDE.md).
// points = share of the damage a full set takes away. from = an idea where to get it. color = its color in lists.
// head and chest are pictures, one letter is one pixel, looking to the right. head: up to 13 wide and 14 high, the last row is the chin.
// chest: 16 wide, the torso is columns 5 to 11 and rows 4 to 10, the shoulders sit left and right of it.
// pal = the colors of the letters. Legs and boots are drawn by the game itself and use K C A B V, the sleeves use A C j l N.
const DESIGNS = {
  ranger: { name: 'Ranger', points: 20, color: '#9ab46a', from: 'Hunting camp', about: 'Oiled leather and a hood with a night lens',
    pal: { K: '#14160e', C: '#2c3320', A: '#465232', B: '#66754a', V: '#b8ff5a', G: '#8a6238', j: '#5c4026', l: '#8a6238', t: '#6a4a2c', w: '#523820', v: '#8f8a72', N: '#b8ff5a' },
    head: ['....KKKKK....', '..KKBBBAAKK..', '.KBBBAAAAAAK.', '.KBBAAAAAAAAK', 'KBBAAACCCCCKK', 'KBAACKKKKKKKK', 'KBAACKKVVVVK.', 'KBAACKKKKKKK.', 'KBAAACK......', '.KAAACKGGGGK.', '.KCAAACKGGK..', '..KKCCCKKK...'],
    chest: ['', '..BBBB....BBB.', '.BAAAAA..AAAAB', '.AAAACA..ACAAA', '..CCvttttttC..', '.....tvttttt', '.....ttvttwt', '.....wttvtww', '.....GGGGvGG', '.....twwttvt', '.....tttttwt'] },
  flyer: { name: 'Flyer', points: 23, color: '#ff9a5a', from: 'Airport', about: 'Padded flight suit with goggles and an air mask',
    pal: { K: '#1c0f0a', C: '#5a3018', A: '#8a4c26', B: '#b06a38', V: '#7af0ff', G: '#d8c8a0', W: '#ffffff', j: '#d8c8a0', l: '#fff4d8', t: '#d8662a', w: '#a84a1c', v: '#2a2c36', N: '#7af0ff' },
    head: ['...KKKKKK....', '..KBBBAAAK...', '.KBBAAAAAAK..', '.KBAAAAAAACK.', '.KKKKKGGGGGGK', '.KAAKKGVWVWVG', '.KAAACGVVVVVG', '.KAGACKGGGGGK', '.KAAACK.KvvvK', '.KCAACK.KvvvK', '..KCCK...KvK.', '...KK....vv..'],
    chest: ['', '..jjj......jj.', '.jljjj....jljj', '.jjjjj.vv.jjjj', '.....tvvtttt', '.....tvtttNt', '.....tvGGGtt', '.....tvtttwt', '.....vvvvvvv', '.....tttttwt', '.....twttttt'] },
  diver: { name: 'Diver', points: 32, color: '#e8b04a', from: 'Lake bed', about: 'Brass diving helmet and weighted plates',
    pal: { K: '#241404', C: '#7a4c14', A: '#b87a24', B: '#f0c060', V: '#5affd8', G: '#e8f0e0', j: '#b87a24', l: '#f0c060', t: '#2c5a5c', w: '#1c4042', v: '#b87a24', N: '#5affd8' },
    head: ['.....KKK.....', '....KBBAK....', '..KKKKKKKKK..', '.KBBBAAAAAAK.', 'KBBAAAKKKKKCK', 'KBAAAKBBBBBKK', 'KBAKAKBVVVBK.', 'KAKGKKBVGVBK.', 'KAAKAKBVVVBK.', 'KCAAAKBBBBBKK', '.KCAAAKKKKKK.', 'KKKKKKKKKKKKK', 'KBAABAABAABAK', 'KKKKKKKKKKKKK'],
    chest: ['', '', '.jjjj.....jjjj', 'jljjjj...jjljj', '.jjtvvvvvvtjj.', '.....tvlvvvt', '.....tvvNvvt', '.....twvvvwt', '.....ttttttt', '.....jljwjlj', '.....ttttttt'] },
  riot: { name: 'Riot', points: 43, color: '#5a9cff', from: 'Police special unit', about: 'Police plates with a clear full-face shield',
    pal: { K: '#04060e', C: '#101a34', A: '#1e2e58', B: '#3a5490', V: '#8cc8ff', G: '#ff3050', W: '#e8f6ff', j: '#1e2e58', l: '#5a7cc0', t: '#16213e', w: '#0e1730', v: '#3a5490', N: '#e8f6ff', r: '#ff3050' },
    head: ['...KKKKKKK...', '..KBBBBAAAK..', '.KBBAAAAAACK.', '.KBAAAAAAAACK', '.KGGGGGGGGGGK', '.KAAAAKKKKKKK', '.KAAAKVWVVVVK', '.KAAAKVVWVVVK', '.KCAAKVVVWVVK', '.KCAAKVVVVVVK', '..KCCKVVVVVK.', '...KKKKKKKK..'],
    chest: ['', '.jjjjj....jjjj', 'jlljjjj..jjllj', 'jjjjjjj..jjjjj', '.jjjvvvvvvvjj.', '.....vNNNNNv', '.....vwwwwwv', '.....tvvvvvt', '.....twwtwwt', '.....rrrrrrr', '.....twwtwwt'] },
  royal: { name: 'Royal Guard', points: 51, color: '#ff5a6a', from: 'Palais Royal', about: 'Crimson parade plate with a gold plume',
    pal: { K: '#1e0408', C: '#5c0e1c', A: '#a01c30', B: '#d84458', V: '#ffe07a', G: '#e8b83a', W: '#fff4c8', j: '#e8b83a', l: '#fff4c8', t: '#a01c30', w: '#76142a', v: '#e8b83a', N: '#ffe07a' },
    head: ['..WGGGG......', '.WGGGGGGG....', 'WGGKKKKKGG...', 'GGKBBBAAAKG..', 'GKBBAAAAAAK..', 'GKBAAAAAAAGK.', 'GKGGGGGGGGGGK', '.KAAKKKKKKKKK', '.KAAKVVKVVVK.', '.KAAAKKKGKKK.', '.KCAAAAKGKAK.', '..KCAAAKGKCK.', '...KKCCKKKK..', '.....KKK.....'],
    chest: ['', '..jjjj....jjj.', '.jlljjj..jjllj', '.GAAAGj..jGAAG', '..GAGvvvvvGAG.', '.....vtttttv', '.....tvtGtvt', '.....ttGWGtt', '.....wtvGvtw', '.....vvvvvvv', '.....wtwtwtw'] },
  glacier: { name: 'Glacier', points: 55, color: '#9ae8ff', from: 'Mountains above Sion', about: 'White alpine plate with spikes of ice',
    pal: { K: '#0e2034', C: '#6a90b0', A: '#c4dcec', B: '#ffffff', V: '#2ab8ff', G: '#7ae4ff', j: '#c4dcec', l: '#ffffff', t: '#d4e6f2', w: '#94b8d0', v: '#7ae4ff', N: '#2ab8ff' },
    head: ['.G.......G...', '.GG..G..GG...', '.KGGGGGGGK...', '..KBBBBAAAK..', '.KBBBAAAAACK.', '.KBBAAAAAAAK.', 'KBBAAAAAAAACK', 'KBAAKKKKKKKKK', 'KBAKVVVGVVVK.', 'KAAAKKVVVKK..', 'KCAAAAKKKAAK.', '.KCAACCACACK.', '..KKCCCCCKK..', '....KKKKK....'],
    chest: ['G...G.....G..G', 'GG.GG.....GGGG', '.jjjjj...jjjjj', 'jlljjjj.jjlljj', '.jwjttttttwjj.', '.....ttlttwt', '.....tvtttvt', '.....wtvtvtw', '.....ttwvwtt', '.....wtttttw', '.....twwwwwt'] },
  ronin: { name: 'Ronin', points: 67, color: '#ff4a8a', from: 'Win it in Les Pâquis', about: 'Layered plates, a horned crest and a neon war mask',
    pal: { K: '#0c0410', C: '#2a1030', A: '#44184a', B: '#7a2e7c', V: '#ff3a7a', G: '#ffc84a', W: '#fff0c0', j: '#44184a', l: '#ff3a7a', t: '#34123a', w: '#220a28', v: '#ff3a7a', N: '#ff3a7a' },
    head: ['GG........GG.', '.GG......GG..', '..GGG..GGG...', '...KGGWGK....', '..KBBGGAAK...', '.KBBAAAAAAK..', '.KBAAAAAAAAK.', 'KKKKKKKKKKKKK', 'KBAKVVKKVVVK.', 'BAAKKAAAAKKK.', 'KKKKKVVKVVK..', 'BAACKAVVVAK..', 'KKKKCKKKKK...'],
    chest: ['', '.jjjjj...jjjj.', '.lllll...lllll', 'jjjjjjj.jjjjjj', 'lllllttttllll.', 'jjjjjtGGGtjjj', '.....tGtGttt', '.....vvvvvvv', '.....ttttttt', '.....vvvvvvv', '.....GwwwwwG'] },
  reactor: { name: 'Reactor', points: 72, color: '#ff8a2a', from: 'Sewers under the old town', about: 'Sealed black plate around a burning core',
    pal: { K: '#000000', C: '#141414', A: '#26262a', B: '#4a4a52', V: '#ff7a1a', G: '#ffb040', W: '#fff0c8', j: '#26262a', l: '#ff7a1a', t: '#1e1e22', w: '#121214', v: '#4a4a52', N: '#ff7a1a' },
    head: ['...KKKKKKKK..', '..KBBBAAAAAK.', '.KBBAAAAAAACK', '.KBAAAKKKKKKK', 'KKAAAKKVKKKKK', 'KVKAAKVVVVVVK', 'KVKAAKKVKKKKK', 'KVKAAAKKKVKVK', 'KKAAAAAAKVKVK', '.KCAAAACKVKVK', '.KKCCCCCKKKK.', '..KKKKKKKKK..'],
    chest: ['.KKKK......KKK', 'KBBBAK....KBBK', 'KBAAAAK..KAAAK', 'KAVVAAK..KAVVK', '.KAAKvvvvvKAK.', '.....tvVVvtt', '.....tVGWGVt', '.....tVWWWVt', '.....tVGWGVt', '.....tvVVVvt', '.....wtvvvtw'] },
};
