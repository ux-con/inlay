// Nobody, Chief Nothing Officer (Connor, 2026-12-08). He lives at the bottom right of every
// Meaningless page, in the footer, so he never covers anything, and he does nothing for long
// stretches. A triple-click sends him into Nowhere and back. The third time, he takes you with him:
// to https://meaningless.industries/nobody/, which nothing links to.
//
// A still placeholder: the 8-bit master's 03 Neutral, from the Nobody kit (Nothing Matters ›
// Nobody, kit.json), drawn as crisp squares in the page's own ink, so he turns white on a dark page.
// Nothing is stored or sent: no cookies, no storage, no requests. Your nothing is yours.
//
// Any element with [data-nobody] gets drawn (the meet page uses one as its period). Pages that
// don't want him in the footer: <body data-nobody-footer="off">.
(() => {
  const ROWS = [
    '...........####..........',
    '.........########........',
    '.......###########.......',
    '......#############......',
    '......####oo##oo###......',
    '..+++#####oo##oo###+++...',
    '.++++#####oo##oo####++++.',
    '++#####################++',
    '+++###################+++',
    '..+++++###########++++...',
    '......+++++++++++++......',
  ];
  const W = ROWS[0].length, H = ROWS.length;
  const MEET = 'https://meaningless.industries/nobody/';
  const here = location.hostname === 'meaningless.industries' && location.pathname.replace(/\/+$/, '') === '/nobody';
  const still = matchMedia('(prefers-reduced-motion: reduce)');

  const css = `
.nobody-home{display:flex;justify-content:flex-end;margin:1.25rem 0 0}
.nobody{--nobody-ink:currentColor;--nobody-eyes:var(--paper,#f5f3eb);all:unset;display:inline-block;cursor:default;line-height:0;-webkit-tap-highlight-color:transparent}
.nobody:focus-visible{outline:2px solid currentColor;outline-offset:6px}
.nobody svg{display:block;width:100%;height:auto;overflow:visible;shape-rendering:crispEdges}
.nobody .body{transition:transform .42s cubic-bezier(.5,0,.75,0)}
.nobody.diving .body{transform:translateY(${H}px)}
.nobody.rising .body{transition:transform .5s cubic-bezier(.2,1.4,.4,1)}
.nobody-home .nobody{width:3.6rem}
@media (min-width:48rem){footer.site{position:relative}.nobody-home{position:absolute;right:0;bottom:2.4rem;margin:0}}
@media (prefers-reduced-motion:reduce){.nobody .body{transition:opacity .2s}.nobody.diving .body{transform:none;opacity:0}}
`;

  function svg() {
    const cells = (ch) => {
      let d = '';
      ROWS.forEach((row, y) => { for (let x = 0; x < W; x++) if (row[x] === ch) d += `M${x} ${y}h1v1h-1z`; });
      return d;
    };
    const id = 'nobody-clip-' + Math.random().toString(36).slice(2, 8);
    // Body under the rim, clipped at the bottom row: diving, he slips down into Nowhere.
    return `<svg viewBox="0 0 ${W} ${H}" aria-hidden="true" focusable="false">
<defs><clipPath id="${id}"><rect x="0" y="-${H}" width="${W}" height="${H * 2}"/></clipPath></defs>
<g clip-path="url(#${id})"><g class="body"><path d="${cells('#')}" fill="var(--nobody-ink)"/><path d="${cells('o')}" fill="var(--nobody-eyes)"/></g></g>
<path d="${cells('+')}" fill="var(--nobody-ink)" opacity=".62"/></svg>`;
  }

  let dives = 0;
  function make(el) {
    el.classList.add('nobody');
    if (el.tagName !== 'BUTTON') { el.setAttribute('role', 'button'); el.tabIndex = 0; }
    el.setAttribute('aria-label', el.getAttribute('aria-label') || 'Nobody');
    el.innerHTML = svg();
    let taps = [], busy = false;
    const activate = () => {
      const now = performance.now();
      taps = taps.filter((t) => now - t < 650).concat(now);
      if (taps.length < 3 || busy) return;
      taps = [];
      busy = true;
      dives += 1;
      el.classList.remove('rising');
      el.classList.add('diving');
      const gone = still.matches ? 220 : 430;
      setTimeout(() => {
        if (dives >= 3 && !here) { location.href = MEET; return; }
        if (dives >= 3) dives = 0;
        setTimeout(() => {
          el.classList.add('rising');
          el.classList.remove('diving');
          setTimeout(() => { el.classList.remove('rising'); busy = false; }, 520);
        }, 650);
      }, gone);
    };
    el.addEventListener('click', activate);
    el.addEventListener('keydown', (e) => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); activate(); } });
  }

  function init() {
    const style = document.createElement('style');
    style.textContent = css;
    document.head.appendChild(style);
    document.querySelectorAll('[data-nobody]').forEach(make);
    const footer = document.querySelector('footer.site');
    if (footer && document.body.dataset.nobodyFooter !== 'off') {
      const home = document.createElement('div');
      home.className = 'nobody-home';
      const b = document.createElement('button');
      b.type = 'button';
      home.appendChild(b);
      footer.appendChild(home);
      make(b);
    }
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init); else init();
})();
