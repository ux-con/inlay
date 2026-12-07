// No orphans (Connor, 2026-12-06): join the last two words of every text block with a
// non-breaking space, so a wrap can never leave one word alone on the last line. Runs in every
// browser: text-wrap: pretty (no-orphans.css) shapes the rag but still leaves orphans in Chrome.
(() => {
  const blocks = "p, li, dd, dt, figcaption, blockquote, td, th, label, h1, h2, h3, h4";
  for (const el of document.querySelectorAll(blocks)) {
    const walker = document.createTreeWalker(el, NodeFilter.SHOW_TEXT, {
      acceptNode: (n) => (n.parentElement.closest("pre, code, script, style") ? NodeFilter.FILTER_REJECT : NodeFilter.FILTER_ACCEPT),
    });
    const texts = []; for (let n; (n = walker.nextNode()); ) texts.push(n);
    for (let i = texts.length - 1; i >= 0; i--) {
      const t = texts[i], v = t.nodeValue, trimmed = v.replace(/\s+$/, "");
      const k = trimmed.lastIndexOf(" ");
      if (k > 0) { t.nodeValue = trimmed.slice(0, k) + " " + trimmed.slice(k + 1) + v.slice(trimmed.length); break; }
      if (trimmed.length) {
        // the last word is its own node (a link, bold): bind it to the space before it, in an earlier node
        for (let j = i - 1; j >= 0; j--) {
          const p = texts[j], pv = p.nodeValue, m = pv.match(/ (\s*)$/);
          if (m) { p.nodeValue = pv.slice(0, pv.length - m[0].length) + " "; break; }
          if (pv.trim().length) break;
        }
        break;
      }
    }
  }
})();
