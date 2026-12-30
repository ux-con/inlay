// Pause for everything on this page that moves by itself. A demo asks window.pageStill the way it would ask the browser
// about Reduce Motion, so a pause and that setting look the same to it. Load this before the demos.
(() => {
  const asked = matchMedia('(prefers-reduced-motion: reduce)'), still = new EventTarget();
  let held = false;
  Object.defineProperties(still, { matches: { get: () => asked.matches || held }, held: { get: () => held && !asked.matches } });
  window.pageStill = still;
  const keys = [...document.querySelectorAll('[data-hold]')];
  function show() { for (const k of keys) { if (!k.dataset.done) k.hidden = asked.matches; k.textContent = held ? 'Play' : 'Pause'; } }
  for (const k of keys) k.addEventListener('click', () => { held = !held; show(); still.dispatchEvent(new Event('change')); });
  asked.addEventListener('change', () => { show(); still.dispatchEvent(new Event('change')); });
  show();
})();
