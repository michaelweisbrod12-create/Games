// What every app page shares: the game window, the list under it and the note about changes that are not in the demo yet.
import { mount, changedIn } from './engine.js';
export const $ = s => document.querySelector(s);
export const el = (tag, o = {}, ...kids) => { const n = Object.assign(document.createElement(tag), o); n.append(...kids); return n };
export const APP = location.pathname.replace(/\/(index\.html)?$/, '').split('/').pop();

export async function start(frame, note) {
  try {
    const ch = await changedIn(APP);
    if (ch.length) $('header').after(el('p', { className: 'changes', textContent: 'Changed here, not in the demo yet: ' + ch.map(p => p.name).join(', ') }));
    const lab = await mount(frame, { app: APP });
    await new Promise(ok => setTimeout(ok, 300));
    return lab;
  } catch (e) { if (note) { note.hidden = false; note.textContent = 'The game could not start here. ' + e.message } throw e }
}
// a game window with a list to pick from
export async function player({ items, pick, first = 0, ready }) {
  const frame = $('.stage iframe'), note = $('.load'), lab = await start(frame, note), list = $('.list'), L = items(lab);
  L.forEach((q, i) => {
    const b = el('button', { type: 'button' });
    if (q.pic) b.append(el('img', { src: q.pic, alt: '' }));
    b.append(q.name); if (q.note) b.append(el('small', { textContent: q.note }));
    b.setAttribute('aria-pressed', false);
    b.onclick = () => { for (const o of list.children) o.setAttribute('aria-pressed', o === b); pick(lab, q); frame.contentWindow.focus(); frame.contentWindow.document.getElementById('c').focus({ preventScroll: true }) };
    list.append(b);
  });
  if (ready) ready(lab);
  list.children[first].click(); note.hidden = true; window.lab = lab;
  return lab;
}
