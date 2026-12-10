// Ideas, on every Meaningless site (Connor, 2026-12-09). Built by scripts/build-ideas.py into each site's ideas.js:
// don't edit a built copy. The inbox is the Worker in ideas-inbox/ at /api/ideas on the page's own host.
//
//   <form class="ideas" data-ideas …>        meaningless.industries/ideas/: sent without leaving the page
//   <div data-ideas-for="flux" data-ideas-name="Flux">…fallback link…</div>
//                                            an app page: becomes "Got an idea for Flux?" and a short form
//
// Without JavaScript the full form still posts (the inbox answers with a plain page) and an app page keeps its link.
(() => {
  const CSS = ":root { --ideas: 1; } .ideas { display: grid; gap: 1.75rem; max-width: 44rem; margin-top: clamp(1.5rem, 4vw, 2.5rem); position: relative; } .ideas fieldset { border: 0; margin: 0; padding: 0; min-width: 0; } .ideas legend, .ideas .field { display: block; font-weight: 800; margin: 0 0 .6rem; padding: 0; } .ideas .hint { display: block; font-weight: 400; font-size: .95rem; opacity: .75; margin-top: .15rem; } .ideas .kinds { display: grid; gap: .5rem; } @media (min-width: 40rem) { .ideas .kinds { grid-template-columns: 1fr 1fr; } } .ideas .kinds label { display: flex; gap: .8rem; align-items: flex-start; border: 2px solid; padding: .8rem .9rem; cursor: pointer; line-height: 1.35; } .ideas .kinds label:has(:checked) { box-shadow: inset 0 0 0 2px currentColor; } .ideas .kinds small { display: block; font-size: .9rem; opacity: .75; } .ideas .kinds input { appearance: none; -webkit-appearance: none; flex: none; width: 1.1rem; height: 1.1rem; margin: .15rem 0 0; border: .28rem solid; border-radius: 0; background: transparent; color: inherit; } .ideas .kinds input:checked { background: currentColor; } .ideas input[type=\"text\"], .ideas input[type=\"email\"], .ideas textarea { display: block; width: 100%; font: inherit; color: inherit; background: transparent; border: 2px solid; border-radius: 0; padding: .75rem .85rem; } .ideas textarea { min-height: 10rem; resize: vertical; } .ideas ::placeholder { color: inherit; opacity: .5; } .ideas .pair { display: grid; gap: 1.75rem; } @media (min-width: 40rem) { .ideas .pair { grid-template-columns: 1fr 1fr; } } .ideas button { justify-self: start; font: 800 1.05rem/1 var(--body); color: var(--paper); background: var(--ink); border: 2px solid var(--ink); border-radius: 0; padding: 1rem 1.4rem; cursor: pointer; } .band.ink .ideas button { color: var(--ink); background: var(--paper); border-color: var(--paper); } .ideas button:hover { text-decoration: underline; text-underline-offset: .22em; } .ideas button[disabled] { opacity: .55; cursor: progress; } .ideas .said { font-weight: 600; margin: 0; min-height: 1.55em; } .ideas .trap { position: absolute; left: -10000px; width: 1px; height: 1px; overflow: hidden; } .ideas .fine { font-size: .95rem; opacity: .75; margin: 0; } .split .ask .lede { margin-bottom: 1.25rem; }";
  if (!getComputedStyle(document.documentElement).getPropertyValue('--ideas').trim()) {
    const st = document.createElement('style'); st.textContent = CSS; document.head.appendChild(st);
  }
  const opened = Date.now();

  function wire(form) {
    const status = form.querySelector('.said'), button = form.querySelector('button[type="submit"]');
    form.addEventListener('submit', async (e) => {
      e.preventDefault();
      if (!form.reportValidity()) return;
      const data = Object.fromEntries(new FormData(form));
      data.page = location.pathname; data.t = opened;
      button.disabled = true; status.textContent = 'Sending…';
      try {
        const r = await fetch('/api/ideas', { method: 'POST', credentials: 'same-origin',
          headers: { 'content-type': 'application/json', accept: 'application/json' }, body: JSON.stringify(data) });
        let j = {}; try { j = await r.json(); } catch {}
        if (r.ok) {
          status.textContent = 'Sent. Thank you, we’ll read it soon.';
          form.querySelectorAll('textarea, input[type="text"], input[type="email"]').forEach((f) => { if (f.name !== 'website') f.value = ''; });
        } else status.textContent = j.message || 'That didn’t send. Try again in a moment.';
      } catch { status.textContent = 'That didn’t send: check your connection and try again.'; }
      button.disabled = false;
    });
  }

  // An app page: a short form in place of its link.
  function mount(el) {
    const id = el.dataset.ideasFor, name = el.dataset.ideasName || 'this app', n = Math.random().toString(36).slice(2, 7);
    el.innerHTML = `
      <h2 class="section-title" id="ideas-h-${n}">Got an idea for ${name}?</h2>
      <p>A feature, a fix or a whole new app. Tell us, and it comes straight to the people who make ${name}.</p>
      <form class="ideas" data-ideas action="/api/ideas" method="post" aria-labelledby="ideas-h-${n}">
        <div><label class="field" for="idea-${n}">The idea</label>
          <textarea id="idea-${n}" name="idea" required minlength="10" maxlength="4000" placeholder="What would make ${name} better?"></textarea></div>
        <div><label class="field" for="email-${n}">Email <span class="hint">Optional, only if you’d like a reply</span></label>
          <input id="email-${n}" name="email" type="email" maxlength="254" autocomplete="email"></div>
        <div class="trap" aria-hidden="true"><label for="website-${n}">Leave this empty</label><input id="website-${n}" name="website" type="text" tabindex="-1" autocomplete="off"></div>
        <input type="hidden" name="kind" value="make"><input type="hidden" name="about" value="${id}">
        <button type="submit">Send the idea</button>
        <p class="said" role="status" aria-live="polite"></p>
        <p class="fine">We keep what you send, and your email only to reply. Nothing else about you. <a href="https://meaningless.industries/legal/#ideas">How ideas are kept</a> · <a href="https://meaningless.industries/ideas/">Ideas for anything else</a></p>
      </form>`;
  }

  const go = () => {
    document.querySelectorAll('[data-ideas-for]').forEach(mount);
    document.querySelectorAll('form[data-ideas]').forEach(wire);
  };
  document.readyState === 'loading' ? document.addEventListener('DOMContentLoaded', go) : go();
})();
