// Runs the live game (geneva/index.html) inside a dashboard window.
// The game file is fetched as it is and never changed here: every app always tests the current master demo,
// plus the edited pieces in that app's own game.js.
import { pieces, named } from './pieces.js';

const ROOT = new URL('../../', import.meta.url);
const START = "let last=performance.now(),slowT=0;";

const get = async path => { const r = await fetch(new URL(path, ROOT), { cache: 'no-cache' }); if (!r.ok) throw new Error(path + ' ' + r.status); return r.text() };
// the pieces of an app that differ from the demo. A mini game (with an app.json) keeps them in several files, the others in game.js.
export const changedIn = async id => {
  const has = async f => { try { return await get(f) } catch (e) { if (/ 404$/.test(e.message)) return null; throw e } };
  const app = await has(`apps/${id}/app.json`), a = app && JSON.parse(app), files = a ? [...a.files, ...(a.extra || [])].filter(f => !f.startsWith('../') && !(a.borrowed || []).includes(f)) : ['game.js'];
  return (await Promise.all(files.map(f => has(`apps/${id}/${f}`)))).flatMap(s => s ? pieces(s).filter(p => p.changed) : []);
};

let acornJs;
const acorn = () => acornJs ||= new Promise((ok, no) => { const s = document.createElement('script'); s.src = new URL('apps/vendor/acorn.js', ROOT); s.onload = () => ok(self.acorn); s.onerror = no; document.head.append(s) });

async function applyPieces(html, list) {
  if (!list.length) return html;
  const a = await acorn(), i = html.lastIndexOf('<script>') + 8, j = html.indexOf('</script>', i), js = html.slice(i, j);
  const at = new Map();
  for (const [name, n] of named(a.parse(js, { ecmaVersion: 'latest' }).body[0].body)) if (name) at.set(name, n);
  let out = js;
  for (const p of list.map(p => ({ ...p, n: at.get(p.name) })).filter(p => p.n).sort((x, y) => y.n.start - x.n.start)) out = out.slice(0, p.n.start) + p.text + out.slice(p.n.end);
  return html.slice(0, i) + out + html.slice(j);
}

// the demo window is 9 by 3, the game draws 16 by 9: widen its view instead of leaving black bars
const WIDE = [
  ['const VW=384,VH=216', 'const VW=648,VH=216'], ['VGC.width=768;', 'VGC.width=VW*2;'],
  ['HUDC.width/384', 'HUDC.width/VW'], ['c.clearRect(0,0,384,216)', 'c.clearRect(0,0,VW,VH)'], ['c.fillRect(0,0,384,216)', 'c.fillRect(0,0,VW,VH)'],
  ['HSc=W/384;g.save();g.scale(HSc,HSc);g.globalAlpha=a;', "HSc=H/216;g.save();g.globalAlpha=a;R(g,0,0,W,H,'#07060a');g.translate((W-384*HSc)/2,0);g.scale(HSc,HSc);"],
];
const WIDEJS = `{const d=(VW-384)/2,a=drawAptUI,u=uiClick;drawAptUI=()=>{g.globalAlpha=.6;R(g,0,0,d,VH,'#000');g.globalAlpha=1;mx-=d;g.save();g.translate(d,0);a();g.restore();mx+=d};uiClick=(x,y)=>u(x-d,y)}\n`;

// a test area must never touch the saved game: it gets a storage of its own that ends with the page
const SANDBOX = `<script>{const m=new Map();Object.defineProperty(window,'localStorage',{configurable:true,value:{getItem:k=>m.has(k)?m.get(k):null,setItem:(k,v)=>{m.set(k,String(v))},removeItem:k=>{m.delete(k)},clear:()=>m.clear(),key:i=>[...m.keys()][i]??null,get length(){return m.size}}})}</script>`;

export async function gameHTML({ wide = false, app = null } = {}) {
  let html = await get('geneva/index.html');
  if (app) html = await applyPieces(html, await changedIn(app));
  let inject = '';
  if (wide) {
    if (!html.includes(WIDE[0][0])) return null;
    for (const [a, b] of WIDE) html = html.split(a).join(b);
    inject = WIDEJS;
  }
  if (app) {
    if (html.split(START).length !== 2) throw new Error('The game code changed and the test area can no longer hook into it.');
    html = html.replace('const plX=()=>', () => 'let plX=()=>'); // the edges of the flying area, so the test area can set its own
    inject += await get('apps/lib/stage.js') + '\nwindow.lab=lab;\n';
    html = html.replace('<head>', () => '<head>' + SANDBOX);
  }
  html = html.replace(START, () => inject + START);
  return html.replace('<head>', () => `<head><base href="${new URL('geneva/', ROOT)}">`);
}

// puts the game into an iframe; resolves with the test tools (window.lab) for an app
export async function mount(frame, opts) {
  const html = await gameHTML(opts);
  if (html === null) { frame.src = new URL('geneva/', ROOT); return null }
  await new Promise(ok => { frame.addEventListener('load', ok, { once: true }); frame.srcdoc = html });
  const lab = frame.contentWindow.lab;
  if (opts.app && !lab) throw new Error('The game did not start.');
  return lab;
}
