// Painted signs and faces. The game's words use emoji as short names for them; here each emoji becomes its painting.
// The emoji stays as the picture's description, so it still shows if a painting can't load. Saved games keep the emoji.
const ART = { '🧲': 'magnet', '⚡': 'speed', '🛡️': 'shield', '🍄': 'giant', '❄️': 'freeze', '👻': 'ghost', '🍇': 'double', '🦅': 'hawk',
  '🪙': 'coin', '⭐': 'star', '☆': 'star0', '🪜': 'ladder', '🎨': 'paints', '⬆️': 'up', '❔': 'help', '🏠': 'home', '⚙': 'gear', '❤️': 'heart', '🖤': 'heart0', '🔒': 'lock', '🐍': 'snake',
  '🦊': 'fox', '🐼': 'panda', '🦁': 'lion', '🐸': 'frog', '🦄': 'horse', '🐙': 'octopus', '🐯': 'tiger', '🐨': 'koala', '🦖': 'croc', '🐊': 'croc', '🐧': 'penguin', '🐶': 'dog', '🐱': 'cat' };
const FIND = new RegExp(Object.keys(ART).join('|'), 'g'), kept = {};
for (const n of new Set(Object.values(ART))) { const im = kept[n] = new Image(); im.src = 'ui/' + n + '.webp'; } // held on to, so they appear at once
export const pix = t => String(t).replace(FIND, e => `<img class="pic" src="ui/${ART[e]}.webp" alt="${e}" decoding="sync" draggable="false">`);
export const put = (el, t) => { el.innerHTML = pix(t); };
export function paintPage() { // the signs written straight into the page
  const w = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT), list = []; while (w.nextNode()) if (w.currentNode.data.search(FIND) >= 0 && w.currentNode.parentNode.nodeName !== 'SCRIPT') list.push(w.currentNode);
  for (const n of list) { const s = document.createElement('span'); s.innerHTML = pix(n.data); n.replaceWith(...s.childNodes); }
}
export function whenPainted(name, fn) { const im = kept[name]; if (!im) return; if (im.complete && im.naturalWidth) fn(im); else im.addEventListener('load', () => fn(im)); }
