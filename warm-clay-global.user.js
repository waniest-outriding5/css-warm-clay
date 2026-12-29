// ==UserScript==
// @name         Warm Clay: решта сайтів
// @namespace    warm-clay-global
// @version      1.5.0
// @updateURL    https://raw.githubusercontent.com/waniest-outriding5/css-warm-clay/main/warm-clay-global.user.js
// @downloadURL  https://raw.githubusercontent.com/waniest-outriding5/css-warm-clay/main/warm-clay-global.user.js
// @match        *://*/*
// @exclude      *://*.youtube.com/*
// @exclude      *://*.twitch.tv/*
// @exclude      *://monkeytype.com/*
// @exclude      *://*.paypal.com/*
// @exclude      *://*.proton.me/*
// @exclude      *://claude.ai/*
// @noframes
// @run-at       document-end
// @grant        none
// ==/UserScript==

const FONT = '"IBM Plex Sans", system-ui, sans-serif';
const SHADES = ['31,30,29', '38,38,36', '48,48,46', '58,58,55'];
const X = ':not(#_):not(#_)';

const sheet = new CSSStyleSheet();
sheet.replaceSync(`
  :root { color-scheme: dark; }
  html${X}, body${X} { background-color: #262624 !important; }
  *${X}, *${X}::before, *${X}::after {
    color: #faf9f5 !important;
    -webkit-text-fill-color: currentColor !important;
    text-shadow: none !important;
    border-color: #42423e !important;
    transition-property: none !important;
  }
  ::placeholder { color: #b0aea5 !important; }
  a${X}, a${X} * { color: #e89a7d !important; }
  *:not(i, code, pre, code *, pre *, mat-icon, [class*="icon" i], [class*="material" i], [class*="symbols" i], [class*="fa-"])${X} {
    font-family: ${FONT} !important;
  }
  [data-wc-hover]${X} {
    background-color: #3a3a37 !important;
    background-image: none !important;
  }
  .content-list-item${X} { background-color: transparent !important; }
  .content-list-item:hover${X} { background-color: #30302e !important; }
  .content-list-item.selected${X} { background-color: #3a3a37 !important; }
`);

const roots = new WeakSet();
const painted = new WeakSet();
const info = new WeakMap();
const marked = new Set();

function parseBg(style) {
  const match = style.backgroundColor.match(/^rgba?\(([^)]+)\)/);
  if (!match) return null;
  const [r, g, b, a = 1] = match[1].split(',').map(Number);
  const light = (0.2126 * r + 0.7152 * g + 0.0722 * b) / 255;
  const colored = Math.max(r, g, b) - Math.min(r, g, b) > 60;
  return { a, light, colored, key: `${r},${g},${b}` };
}

function parentInfo(el) {
  let node = el;
  while ((node = node.parentElement || node.getRootNode().host)) {
    if (info.has(node)) return info.get(node);
  }
  return { level: 1, key: null };
}

function paint(el) {
  if (el.shadowRoot) setup(el.shadowRoot);
  if (el === document.body) return;
  if (el.matches('img, video, canvas, iframe, svg, svg *, [data-wc-hover], .content-list-item')) return;

  if (painted.has(el)) el.style.removeProperty('background-color');

  const style = getComputedStyle(el);
  const image = style.backgroundImage;
  if (image.includes('gradient') && !image.includes('url(')) {
    el.style.setProperty('background-image', 'none', 'important');
  }

  const bg = parseBg(style);
  if (!bg || bg.a < 0.1) return;

  const parent = parentInfo(el);
  let level = bg.key === parent.key ? parent.level : Math.min(parent.level + 1, 3);
  if (el.matches('nav, aside, [role="navigation"]')) level = 0;
  info.set(el, { level, key: bg.key });

  let rgb = SHADES[level];
  if (el.matches('button, [role="button"], input[type="submit"]')) {
    rgb = bg.colored ? '201,100,66' : SHADES[3];
  }

  el.style.setProperty('background-color', `rgba(${rgb},${bg.a})`, 'important');
  painted.add(el);
}

function paintTree(node) {
  if (node.nodeType === 1) paint(node);
  node.querySelectorAll?.('*').forEach(paint);
}

function check(el) {
  el.removeAttribute('data-wc-hover');
  marked.delete(el);
  if (!el.isConnected || el.style.backgroundColor) return;
  if (el.matches('img, video, canvas, iframe, .content-list-item')) return;

  const style = getComputedStyle(el);
  if (style.backgroundImage.includes('url(')) return;

  const bg = parseBg(style);
  const wrong = bg && bg.a >= 0.05 && (bg.light > 0.35 || bg.light < 0.13);
  if (wrong || style.backgroundImage.includes('gradient')) {
    el.setAttribute('data-wc-hover', '');
    marked.add(el);
  }
}

['pointerover', 'pointerout', 'pointerup', 'focusin', 'focusout', 'keyup'].forEach(type => {
  document.addEventListener(type, event => {
    const path = event.composedPath().slice(0, 8).filter(el =>
      el instanceof HTMLElement &&
      el !== document.body &&
      el !== document.documentElement
    );
    const run = () => new Set([...marked, ...path]).forEach(check);
    setTimeout(run, 0);
    setTimeout(run, 300);
  }, true);
});

function setup(root) {
  if (roots.has(root)) return;
  roots.add(root);
  root.adoptedStyleSheets = [...root.adoptedStyleSheets, sheet];
  paintTree(root === document ? document.body : root);

  new MutationObserver(list => {
    for (const item of list) {
      if (item.type === 'attributes') paint(item.target);
      else item.addedNodes.forEach(paintTree);
    }
  }).observe(root === document ? document.documentElement : root, {
    childList: true,
    subtree: true,
    attributes: true,
    attributeFilter: ['class']
  });
}

setup(document);