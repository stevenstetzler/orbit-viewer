/**
 * The "Credits" link at the bottom-left of the sidebar and the popup it opens:
 * the sources, credits and reuse terms (textureCredits.js) for the textured
 * bodies on the page right now. Used by the /<body>/ and /<body>/trajectory/
 * templates. Everything is built with textContent/DOM nodes, never innerHTML.
 */
import { TEXTURE_CREDITS, CREDIT_GROUPS, FULL_CREDITS_URL } from './textureCredits.js';

const CSS = `
  #sidebar { padding-bottom: 56px; }
  .creditsBar { position: fixed; left: 0; bottom: 0; box-sizing: border-box; padding: 10px 16px;
    background: #0b0e17; border-top: 1px solid #1c2230; border-right: 1px solid #1c2230; z-index: 50; font-size: 12px; }
  .creditsBar a { color: #7fb2ff; text-decoration: underline; cursor: pointer; }
  .creditsBackdrop { position: fixed; inset: 0; background: rgba(0, 0, 0, 0.65); z-index: 1000;
    display: flex; align-items: center; justify-content: center; padding: 16px; box-sizing: border-box; }
  .creditsPanel { background: #0b0e17; color: #cdd4e0; border: 1px solid #1c2230; border-radius: 8px;
    width: 100%; max-width: 760px; max-height: 88vh; overflow-y: auto; padding: 16px 18px; box-sizing: border-box;
    font: 13px/1.5 system-ui, sans-serif; }
  .creditsPanel h2 { margin: 0 0 4px; font-size: 16px; color: #fff; text-transform: none; letter-spacing: 0; }
  .creditsPanel .intro { margin: 0 0 12px; color: #8892a6; }
  .creditsPanel .closeBtn { float: right; background: #1c2230; color: #cdd4e0; border: none; border-radius: 4px;
    padding: 3px 10px; font: inherit; cursor: pointer; }
  .creditsPanel section { border-top: 1px solid #1c2230; padding: 10px 0; }
  .creditsPanel h3 { margin: 0 0 4px; font-size: 14px; color: #fff; }
  .creditsPanel h3 .file { color: #626c80; font-weight: normal; font-size: 12px; margin-left: 6px; }
  .creditsPanel dl { margin: 0; display: grid; grid-template-columns: 7.5em 1fr; gap: 2px 10px; }
  .creditsPanel dt { color: #8892a6; }
  .creditsPanel dd { margin: 0; min-width: 0; overflow-wrap: anywhere; }
  .creditsPanel ul { margin: 0; padding-left: 18px; }
  .creditsPanel details { margin-top: 6px; color: #8892a6; }
  .creditsPanel a { color: #7fb2ff; }
  .creditsPanel .terms { color: #8892a6; margin: 4px 0 0; }
`;

let styleAdded = false;
function addStyle() {
  if (styleAdded) return;
  const style = document.createElement('style');
  style.textContent = CSS;
  document.head.appendChild(style);
  styleAdded = true;
}

/** `text` with any http(s) URLs turned into links, appended to `parent`. */
function appendLinked(parent, text) {
  for (const part of text.split(/(https?:\/\/[^\s)]+)/)) {
    if (/^https?:\/\//.test(part)) {
      const a = document.createElement('a');
      a.href = part; a.textContent = part; a.target = '_blank'; a.rel = 'noopener noreferrer';
      parent.appendChild(a);
    } else if (part) {
      parent.appendChild(document.createTextNode(part));
    }
  }
}

function el(tag, props = {}, ...children) {
  const node = document.createElement(tag);
  Object.assign(node, props);
  for (const c of children) node.append(c);
  return node;
}
function link(href, text) {
  return el('a', { href, textContent: text, target: '_blank', rel: 'noopener noreferrer' });
}

function entrySection(c) {
  const dl = el('dl');
  const row = (label, content) => { dl.append(el('dt', { textContent: label }), content); };
  const dd = (...nodes) => el('dd', {}, ...nodes);
  row('Image', dd(link(c.page, c.title)));
  if (c.download) row('Downloaded from', dd(link(c.download, c.download)));
  const credit = el('dd'); appendLinked(credit, c.credit); row('Credit', credit);
  const sec = el('section', {}, el('h3', { textContent: c.name }, el('span', { className: 'file', textContent: 'textures/' + c.file })), dl);
  if (c.terms.length) {
    const t = el('ul');
    for (const x of c.terms) { const li = el('li'); appendLinked(li, x); t.append(li); }
    row('Terms', el('dd', {}, t));
  }
  if (c.notes.length) {
    const n = el('ul');
    for (const x of c.notes) n.append(el('li', { textContent: x }));
    row('Changes / notes', el('dd', {}, n));
  }
  if (c.refs.length) {
    const r = el('ul');
    for (const x of c.refs) { const li = el('li'); appendLinked(li, x); r.append(li); }
    sec.append(el('details', {}, el('summary', { textContent: `Suggested references (${c.refs.length})` }), r));
  }
  return sec;
}

/**
 * @param {HTMLElement} sidebar - the left info pane
 * @param {() => Array<{bodyId: number}>} getBodies - the bodies on the page right now
 */
export function mountCreditsLink(sidebar, getBodies) {
  addStyle();
  const bar = el('div', { className: 'creditsBar' });
  const open = el('a', { href: '#credits', textContent: 'Credits', role: 'button' });
  bar.append(open);
  document.body.appendChild(bar);
  const sizeBar = () => { bar.style.width = sidebar.getBoundingClientRect().width + 'px'; };
  sizeBar();
  if (window.ResizeObserver) new ResizeObserver(sizeBar).observe(sidebar);
  window.addEventListener('resize', sizeBar);

  let backdrop = null;
  function close() {
    backdrop?.remove();
    backdrop = null;
    document.removeEventListener('keydown', onKey);
  }
  function onKey(e) { if (e.key === 'Escape') close(); }

  function show() {
    close();
    const seen = new Set();
    const entries = [];
    for (const b of getBodies()) {
      const c = TEXTURE_CREDITS[b.bodyId];
      if (c && !seen.has(c.file)) { seen.add(c.file); entries.push(c); }
    }
    const panel = el('div', { className: 'creditsPanel', role: 'dialog' });
    panel.setAttribute('aria-label', 'Image credits');
    panel.append(el('button', { className: 'closeBtn', type: 'button', textContent: 'Close', onclick: close }),
      el('h2', { textContent: 'Image sources and credits' }));
    if (entries.length === 0) {
      panel.append(el('p', { className: 'intro', textContent: 'No surface images are shown on this page yet.' }));
    } else {
      panel.append(el('p', { className: 'intro', textContent: `Surface images drawn on this page (${entries.length}):` }));
      for (const c of entries) panel.append(entrySection(c));
      const groups = [...new Set(entries.map((c) => c.group).filter(Boolean))];
      if (groups.length) {
        const g = el('section', {}, el('h3', { textContent: 'Reuse terms' }));
        for (const key of groups) {
          const info = CREDIT_GROUPS[key];
          g.append(el('p', { className: 'terms' }, el('strong', { textContent: info.label + ': ' }), info.text + ' ', link(info.url, 'source')));
        }
        panel.append(g);
      }
    }
    panel.append(el('p', { className: 'terms' }, 'Full credits, processing notes and open licensing questions: ', link(FULL_CREDITS_URL, 'textures/CREDITS.md'), '.'));
    backdrop = el('div', { className: 'creditsBackdrop' }, panel);
    backdrop.addEventListener('click', (e) => { if (e.target === backdrop) close(); });
    document.body.appendChild(backdrop);
    document.addEventListener('keydown', onKey);
    panel.querySelector('.closeBtn').focus();
  }
  open.addEventListener('click', (e) => { e.preventDefault(); show(); });
  return { show, close };
}
