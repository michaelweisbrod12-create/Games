// The pictures of "Spawns and waves": what shows up and when, worked out from the numbers in the boxes with the same rules as the game.
// Each picture gets n(key), the number now in the box with that key (or id) in catalog.js, in the unit of the game.
import { el } from '../base/boot.js';
const pct = x => x * 100 + '%', sec = s => s < 90 ? `${s < 10 ? Math.round(s * 10) / 10 : Math.round(s)} s` : `${Math.floor(Math.round(s) / 60)}:${String(Math.round(s) % 60).padStart(2, '0')} min`, many = (n, a, b = a + 's') => `${n} ${n === 1 ? a : b}`, HEAT = [1, 2, 3, 4, 5];
const span = (a, b) => b > a ? `${sec(a)} to ${sec(b)}` : sec(a);
// what is picked above a picture stays picked while numbers change
const picked = { where: 0, kill: 1, again: 0, noise: 0 };
const choose = (id, label, options, redraw) => { const s = el('select', {}, ...options.map((o, i) => el('option', { textContent: o, value: i }))); s.value = picked[id]; s.onchange = () => { picked[id] = +s.value; redraw() }; return el('label', {}, label + ' ', s) };

// rows on one time line. row: { name, note, marks }. mark: { at, from, to } a moment, with the time it can fall in, or { start, end } a stretch
function line(max, step, rows, show = sec) {
  const x = v => pct(Math.min(1, v / max)), ticks = []; for (let v = 0; v <= max + 1e-6; v += step) ticks.push(v);
  const grid = () => ticks.map(v => { const i = el('i', { className: 'grid' }); i.style.left = x(v); return i });
  let done = 0; // bars that run into each other are drawn as one
  const mark = m => { const out = [], put = (cls, a, b, text = '') => { const i = el('i', { className: cls, textContent: text, title: m.title || '' }); i.style.left = x(a); if (b !== undefined) i.style.width = pct(Math.max(0, Math.min(max, b) - a) / max); out.push(i) };
    if (m.start !== undefined) { if (m.start < max) put('stretch' + (m.soft ? ' soft' : ''), m.start, m.end, m.text) } else if (m.at <= max) { const a = Math.max(m.from, done); if (m.to > a) { put('may', a, m.to); done = m.to } put('at', m.at); if (m.text) put('say', m.at, undefined, m.text) }
    return out };
  return el('div', { className: 'scroll' }, el('div', { className: 'line' }, ...rows.flatMap(r => [el('div', { className: 'who' }, r.name, r.note ? el('small', { textContent: r.note }) : ''), el('div', { className: 'track' }, ...grid(), ...(done = 0, r.marks.flatMap(mark)))]),
    el('div'), el('div', { className: 'ticks' }, ...ticks.map(v => { const s = el('span', { textContent: show(v) }); s.style.left = x(v); return s }))));
}
const KIND = { hare: ['Hare', 1], fox: ['Fox', 2], deer: ['Deer', 3], stag: ['Stag', 4], boar: ['Boar', 1], wolf: ['Wolf', 2], bear: ['Bear', 3], hollow: ['The Hollow', 4] };
const legend = (name, ...ks) => el('div', { className: 'key' }, name, ...ks.map(k => el('span', {}, el('i', { className: 'c' + KIND[k][1] }), KIND[k][0])));
const share = parts => el('div', { className: 'share' }, ...parts.filter(([, p]) => p > 0).map(([k, p]) => { const i = el('i', { className: 'c' + KIND[k][1], textContent: p >= .12 ? Math.round(p * 100) + '%' : '', title: `${KIND[k][0]} ${Math.round(p * 100)}%` }); i.style.flexGrow = p; return i }));
// from the limits of a die to the share of each animal
const dice = (names, limits) => { let low = 0; return names.map((k, i) => { const top = i < limits.length ? Math.min(1, Math.max(low, limits[i])) : 1, p = top - low; low = top; return [k, p] }) };

// police waves until `end`. heat(t) = the level at that time. Same rules as crime, polTick and sendWave.
export function waves(n, heat, { town, kill, again }, end) {
  const out = []; let a = n('first'), b = a + n('firstMore'), alive = 0, cars = 0;
  for (let i = 0; i < 400 && a <= end; i++) {
    const at = (a + b) / 2, l = heat(at), miss = Math.min(n('most'), n('NEED.' + l) + again) - alive;
    const c = town ? Math.max(0, Math.min(Math.ceil(miss / n('crew')), n('cars') + (l > 4), n('CARMAX.' + l) + (again > 1) - cars)) : 0, men = miss <= 0 ? 0 : town ? c * n('crew') : Math.min(miss, n('foot') + (l > 3));
    if (men > 0) { out.push({ at, from: a, to: b, cars: c, men }); cars += c; if (!kill) alive += men }
    const wait = Math.max(1, n('gap') - n('sooner') * l); a += wait; b += wait + n('gapMore');
  }
  return out;
}
const police = (n, redraw) => {
  const o = { town: !picked.where, kill: !!picked.kill, again: Math.min(picked.again, n('crime: Math.min(§,HREP+1)')) }, end = 300, rising = t => Math.min(5, 2 + Math.floor(n('rise') * t / 20 + 1e-9));
  const marks = L => { const near = Math.min(...L.slice(1).map((w, i) => w.at - L[i].at)), text = near < 36 ? (c, m) => near < 9 ? '' : String(o.town ? c : m) : (c, m) => o.town ? many(c, 'car') : many(m, 'officer'); return L.map(w => ({ ...w, text: text(w.cars, w.men), title: `${o.town ? many(w.cars, 'police car') + ', ' : ''}${many(w.men, 'officer')}, ${span(w.from, w.to)} after the crime` })) };
  const total = L => { const m = L.reduce((s, w) => s + w.men, 0), last = L.at(-1); return !m ? 'nobody comes' : `${many(m, 'officer')} in 5 min${last && last.to < end - 70 ? ', then no more' : ''}` };
  const rows = HEAT.map(l => { const L = waves(n, () => l, o, end); return { name: 'Heat ' + l, note: total(L), marks: marks(L) } });
  const up = []; for (let t = 0, l = 2; t < end;) { const next = l < 5 && n('rise') > 0 ? Math.min(end, (l - 1) * 20 / n('rise')) : end; up.push({ start: t, end: next, text: next - t > 12 ? 'Heat ' + l : '', title: `Heat ${l} from ${sec(t)}` }); t = next; l++ }
  const L = waves(n, rising, o, end); rows.push({ name: 'If they see you all the time', note: 'heat rises by itself', marks: up }, { name: 'Waves then', note: total(L), marks: marks(L) });
  const blocks = []; for (let t = n('block'); t <= end; t += n('blockGap')) blocks.push({ at: t }); rows.push({ name: 'Roadblocks', note: `driving fast, from heat ${n('blockHeat')}`, marks: blocks });
  return [el('div', { className: 'bar' }, choose('where', 'Where', ['Old town, they come by car', 'Other streets, they come on foot'], redraw), choose('kill', 'You', ['take nobody down', 'take everyone down before the next wave'], redraw), choose('again', 'Wanted before, in the last minutes', ['never', 'once', 'twice', '3 times', '4 times'], redraw)),
    line(end, 30, rows), el('p', { textContent: `A dot is the average moment, the bar behind it is when the wave can come. ${o.town && o.kill ? 'In the old town the empty police cars stay and count, so the waves end once all cars of that heat are there.' : 'Shooting and hitting people raises the heat faster than shown.'}` })];
};
const low = n => {
  const w = n('warn'), planes = ['air1', 'air2', 'air3'].filter(k => n(k) <= 100).length + n('extra'), P = Array.from({ length: Math.min(planes, 40) }, (_, i) => ({ at: w + i * n('swarm') })), M = []; let a = w, b = w; while (a <= 15 && M.length < 200) { M.push({ at: (a + b) / 2, from: a, to: b }); a += n('missile'); b += n('missile') + n('missileMore') }
  return [line(15, 1, [{ name: 'Warning', note: sec(w), marks: [{ start: 0, end: w }] }, { name: 'Police planes', note: many(planes, 'plane'), marks: P }, { name: 'Airship', note: n('zep') <= 100 ? 'after the last plane' : 'never comes', marks: n('zep') <= 100 ? [{ at: w + planes * n('swarm') }] : [] }, { name: 'Missiles', note: `one every ${span(n('missile'), n('missile') + n('missileMore'))}`, marks: M }]), el('p', { textContent: 'If you stay below the clouds. Shot down planes are replaced.' })];
};
const air = n => {
  const at = ['air1', 'air2', 'air3'].map(n).sort((a, b) => a - b), P = at.map((h, i) => ({ start: h, end: at[i + 1] ?? 100, text: many(i + 1, 'plane') })).filter(m => m.end > m.start || m.start === 100);
  return [line(100, 10, [{ name: 'Police planes', note: `${sec(n('airGap'))} apart`, marks: P }, { name: 'Airship', note: 'one at a time', marks: [{ start: n('zep'), end: 100, text: '1 airship' }] }, { name: 'They fly away', note: 'all of them', marks: [{ start: 0, end: n('airLeave') }] }], v => v ? String(v) : 'Air heat 0')];
};
const forest = (n, redraw) => {
  const end = 4000, noise = ['still', 'calm', '', 'walk', 'run', 'shot'][picked.noise], loud = noise ? n(noise) : 1, clamp = x => Math.max(0, Math.min(1, x)), cuts = [0, ...new Set([n('ev1'), n('ev2'), n('ev3')].map(x => Math.min(end, x)))].sort((a, b) => a - b).concat(end).filter((x, i, L) => !i || x > L[i - 1]);
  const rows = cuts.slice(0, -1).map((from, i) => { const to = cuts[i + 1], u = (from + to) / 2, d = clamp(u / Math.max(1, n('deepAt'))), rate = (1 / n('edge') + (1 / n('deep') - 1 / n('edge')) * d) * loud, cap = n('cap') + (u > n('cap2')) + (u > n('cap3')) + (picked.noise === 0);
    const quick = n('evBase') + u / n('evPer'), ev = u < n('ev1') ? [['boar', 1]] : u < n('ev2') ? dice(['boar', 'wolf'], [n('ev2boar')]) : u < n('ev3') ? dice(['boar', 'wolf', 'bear'], [n('ev3boar'), n('ev3wolf')]) : dice(['wolf', 'bear', 'hollow'], [n('ev4wolf'), n('ev4bear')]), none = u <= n('evFrom');
    return el('tr', {}, el('th', { scope: 'row' }, `${from * 2} to ${to * 2} m`), el('td', {}, 'about ' + sec(1 / rate), el('small', { textContent: `${cap} at most` })), el('td', { className: 'wide' }, share(dice(['hare', 'fox', 'deer', 'stag'], ['hare', 'fox', 'deer'].map(k => n(k) - n(k + 'Deep') * d)))), el('td', {}, none ? 'never' : span(n('ev') / quick, (n('ev') + n('evMore')) / quick), none ? '' : el('small', { textContent: `first after ${sec(n('evFirst') / quick)}` })), el('td', { className: 'wide' }, none ? '' : share(ev))) });
  return [el('div', { className: 'bar' }, choose('noise', 'You are', ['standing or sneaking for a while', 'standing or sneaking for a short time', 'standing, just stopped', 'walking', 'running', 'standing, just after a shot'], redraw)), legend('Animals', 'hare', 'fox', 'deer', 'stag'), legend('Dangerous animals', 'boar', 'wolf', 'bear', 'hollow'),
    el('div', { className: 'scroll' }, el('table', {}, el('thead', {}, el('tr', {}, ...['Depth in the forest', 'Next animal', 'Which one', 'Next dangerous one', 'Which one'].map(t => el('th', { scope: 'col', textContent: t })))), el('tbody', {}, ...rows))), el('p', { textContent: 'Worked out for the middle of each stretch. No other animals come while a dangerous one is there.' })];
};
const streets = n => {
  const end = 1200, avg = k => n(k) + n(k + 'More') / 2, S = [], P = []; for (let a = n('storm1'); a <= end && S.length < 200; a += avg('storm') + avg('dry')) S.push({ start: a, end: a + avg('storm') }); for (let a = n('patrol1'); a <= end && P.length < 600; a += avg('patrol')) P.push({ at: a });
  const every = k => span(n(k), n(k) + n(k + 'More'));
  return [line(end, 120, [{ name: 'Storm', note: `lasts ${every('storm')}`, marks: S }, { name: 'Police car drives past', note: `every ${every('patrol')}`, marks: P }], s => `${s / 60} min`), el('p', { textContent: `The first 20 minutes of a new game, with average times and no crime. At a crossing a car comes from each side every ${every('cross')}. When you fish, one comes after ${every('fish')} and bites ${every('bite')} later.` })];
};
const back = n => { const L = [['Police officers', 'backCop'], ['Passers-by', 'backCiv'], ['Castle guards', 'backGuard'], ['Hunters', 'backHunter']], top = Math.max(...L.map(([, k]) => n(k))), step = [5, 10, 15, 30, 60, 120, 300, 600].find(s => top / s <= 8) ?? Math.ceil(top / 8); return [line(Math.ceil(top / step) * step, step, L.map(([name, k]) => ({ name, note: `after ${sec(n(k))}`, marks: [{ start: 0, end: n(k) }] })))] };

const ALL = { police, low, air, forest, streets, back };
// a picture that can be drawn again: q.redraw() after a number changed
export function picture(id, n) { const box = el('div', { className: 'pic' }); box.redraw = () => { const f = box.contains(document.activeElement) ? [...box.querySelectorAll('select')].indexOf(document.activeElement) : -1, x = [...box.querySelectorAll('.scroll')].map(s => s.scrollLeft); box.replaceChildren(...ALL[id](n, box.redraw)); box.querySelectorAll('.scroll').forEach((s, i) => { s.scrollLeft = x[i] || 0 }); if (f >= 0) box.querySelectorAll('select')[f].focus() }; box.redraw(); return box }
