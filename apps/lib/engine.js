// For the dashboard: runs the live game (geneva/index.html) in its wide window, and finds out which apps have changes.
// The game file is fetched as it is and never changed here.
import { pieces } from './pieces.js';
import { sent, withNumbers } from './numbers.js';

const ROOT = new URL('../../', import.meta.url);
const START = "let last=performance.now(),slowT=0;";

const get = async path => { const r = await fetch(new URL(path, ROOT), { cache: 'no-cache' }); if (!r.ok) throw new Error(path + ' ' + r.status); return r.text() };
// the pieces of an app that differ from the demo. Its app.json names the files. Story has none yet.
export const changedIn = async id => {
  const has = async f => { try { return await get(f) } catch (e) { if (/ 404$/.test(e.message)) return null; throw e } };
  const app = await has(`apps/${id}/app.json`), a = app && JSON.parse(app), files = a ? [...a.files, ...(a.extra || [])].filter(f => !f.startsWith('../') && !(a.borrowed || []).includes(f)) : [];
  return (await Promise.all(files.map(f => has(`apps/${id}/${f}`)))).flatMap(s => s ? pieces(s).filter(p => p.changed) : []);
};

// the demo window is 9 by 3, the game draws 16 by 9: widen its view instead of leaving black bars
const WIDE = [
  ['const VW=384,VH=216', 'const VW=648,VH=216'], ['VGC.width=768;', 'VGC.width=VW*2;'],
  ['HUDC.width/384', 'HUDC.width/VW'], ['c.clearRect(0,0,384,216)', 'c.clearRect(0,0,VW,VH)'], ['c.fillRect(0,0,384,216)', 'c.fillRect(0,0,VW,VH)'],
  ['HSc=W/384;g.save();g.scale(HSc,HSc);g.globalAlpha=a;', "HSc=H/216;g.save();g.globalAlpha=a;R(g,0,0,W,H,'#07060a');g.translate((W-384*HSc)/2,0);g.scale(HSc,HSc);"],
];
const WIDEJS = `{const d=(VW-384)/2,a=drawAptUI,u=uiClick;drawAptUI=()=>{g.globalAlpha=.6;R(g,0,0,d,VH,'#000');g.globalAlpha=1;mx-=d;g.save();g.translate(d,0);a();g.restore();mx+=d};uiClick=(x,y)=>u(x-d,y)}\n`;

// puts the game into an iframe, with a wide view if wanted, and with the numbers sent from the Balance app
export async function mount(frame, wide = true) {
  let html = await get('geneva/index.html'); const mine = sent();
  if (Object.keys(mine).length) html = await withNumbers(html, mine);
  if (wide && html.includes(WIDE[0][0]) && html.includes(START)) { for (const [a, b] of WIDE) html = html.split(a).join(b); html = html.replace(START, () => WIDEJS + START) }
  html = html.replace('<head>', () => `<head><base href="${new URL('geneva/', ROOT)}">`);
  await new Promise(ok => { frame.addEventListener('load', ok, { once: true }); frame.srcdoc = html });
}
