// Stacks, alone and with the family. Several windows share one pane; the ones waiting show their edges either side, each
// a step wider, as in Inlay (StackDepth.swift). Point at an edge and it slides out; click and it comes to the front.
// Drag a window by a finger or the mouse: onto another's middle stacks them, at an edge it tiles there. With Loom, the
// ones behind stand 20 mm deeper each and the floating one 25 mm nearer, in true perspective from your eye (the pointer, a
// finger or the Lean slider stands in for it; on Loom's page, your own head through the camera). With Flick, let go mid-swing: it glides, then tiles beside where it lands.
(() => {
  const stage = document.querySelector('.stage');
  if (!stage || !window.PointerEvent) return;
  const say = document.querySelector('.stage-say'), land = stage.querySelector('.landing');
  const lean = document.querySelector('.lean'), slider = lean.querySelector('input');
  const still = matchMedia('(prefers-reduced-motion: reduce)');
  const always = stage.dataset.start === 'loom'; // Loom's own page: always on
  const on = { loom: always, flick: false, pick: false };
  const GAP = 8, FRICTION = 4.4, BOUNCE = 0.3;
  let EYE = always ? 480 : 600, camera = false, leaned = 0, leanAt = 0;
  let W = 0, H = 0, cols, focus, eye = { x: 0, y: 0 }, goal = { x: 0, y: 0 }, raf = 0, moving = null;
  const mid = (v, a, b) => Math.min(Math.max(v, a), b);

  const INSIDE = { Timer: '<b>4:59</b>', Browser: '<div class="win-lines"></div>', Mail: '<ul class="in-list"><li>Re: Re: Re: Nothing</li><li>Your receipt for air</li><li>Meeting about meetings</li></ul>',
    Notes: '<ul class="in-list"><li>Milk</li><li>Bread</li><li>Meaning (optional)</li></ul>', Music: '<div class="in-bars"></div>', Calendar: '<div class="in-days"></div>' };
  const make = (name) => {
    const el = document.createElement('div');
    el.className = 'pane';
    el.innerHTML = `<div class="win"><div class="win-bar"><span class="win-name">${name}</span></div>${INSIDE[name]}<span class="spine l" hidden>${name[0]}</span><span class="spine r" hidden>${name[0]}</span></div>`;
    stage.insertBefore(el, land);
    return { name, el, win: el.firstChild, bar: el.querySelector('.win-bar'), x: 0, y: 0, w: 0, h: 0, depth: 0, side: 0 };
  };
  const all = Object.fromEntries(['Browser', 'Notes', 'Music', 'Mail', 'Calendar'].map((n) => [n, make(n)]));
  const float = make('Timer'); float.el.classList.add('float'); float.depth = -25;
  const pill = document.createElement('span');
  pill.className = 'pill';
  pill.innerHTML = '<button type="button" data-turn="-1" aria-label="Previous in stack">‹</button><span class="pill-n"></span><button type="button" data-turn="1" aria-label="Next in stack">›</button><button type="button" data-pop>Pop out</button>';
  const pills = new Map(); // one per stack, made as they're needed

  // A pane holds an item: its windows in a fixed order, and which is in front.
  const item = (...names) => ({ wins: names.map((n) => all[n]), f: 0 });
  const front = (it) => it.wins[it.f];
  const waiting = (it) => it.wins.slice(1).map((_, i) => it.wins[(it.f + i + 1) % it.wins.length]);
  const items = () => cols.flat();
  const holder = (w) => items().find((it) => it.wins.includes(w));
  function reset() { cols = [[item('Browser', 'Notes', 'Music')], [item('Mail'), item('Calendar')]]; focus = all.Browser; float.x = W * 0.6; float.y = H * 0.56; }

  function put(w, r) { w.x = r.x; w.y = r.y; w.w = r.w; w.h = r.h; w.el.style.transform = `translate(${r.x}px, ${r.y}px)`; w.el.style.width = r.w + 'px'; w.el.style.height = r.h + 'px'; }
  function layout(jump) {
    if (!W) return;
    // A column holding a stack gets the room it needs.
    const weigh = cols.map((c) => (c.some((it) => it.wins.length > 1) ? 1.6 : 1)), sum = weigh.reduce((a, b) => a + b, 0);
    let x = GAP;
    cols.forEach((c, i) => {
      const cw = ((W - GAP * (cols.length + 1)) * weigh[i]) / sum, ch = (H - GAP * (c.length + 1)) / c.length;
      c.forEach((it, j) => {
        it.pane = { x, y: GAP + j * (ch + GAP), w: cw, h: ch };
        const back = waiting(it), k = Math.min(3, back.length), step = Math.min(on.loom ? 12 : 20, (cw * 0.08) / Math.max(1, k) * 1.6);
        it.wins.forEach((w) => {
          const n = w === front(it) ? 0 : back.indexOf(w) + 1, inset = step * Math.max(0, k - n);
          w.el.className = 'pane' + (jump || still.matches ? '' : ' move') + (n ? ' behind' : ' front') + (w === focus ? ' on' : '');
          w.el.style.zIndex = (it.wins.includes(focus) ? 40 : 20) - n;
          w.depth = n * 20; w.side = 0; w.el.style.visibility = n > 3 ? 'hidden' : '';
          for (const s of w.el.querySelectorAll('.spine')) { s.hidden = !n; s.style.width = Math.max(10, step) + 'px'; }
          put(w, { x: it.pane.x + inset, y: it.pane.y, w: cw - inset * 2, h: ch });
        });
        const had = pills.get(it);
        if (it.wins.length > 1) {
          const p = had || pill.cloneNode(true); pills.set(it, p); p.item = it;
          p.querySelector('.pill-n').textContent = it.wins.length;
          const inside = p.contains(document.activeElement) && document.activeElement;
          if (p.parentNode !== front(it).bar) { front(it).bar.append(p); if (inside) inside.focus({ preventScroll: true }); }
        }
      });
      x += cw + GAP;
    });
    for (const [it, p] of pills) if (!items().includes(it) || it.wins.length < 2) { p.remove(); pills.delete(it); }
    const fw = Math.min(170, W * 0.36);
    float.el.style.zIndex = 60;
    put(float, { x: mid(float.x, 0, W - fw), y: mid(float.y, 0, H - 92), w: fw, h: 92 });
    depth();
  }

  // Where a thing d millimetres behind the glass shows, from your eye: it follows you, the deeper the further.
  function depth() {
    const mm = Math.max(W / 340, 2);
    for (const w of [...Object.values(all), float]) {
      const k = on.loom && w !== moving ? (w.depth / (EYE + w.depth)) * mm : 0;
      w.win.style.transform = `translate(${(eye.x * k + w.side * (w.pull || 14)).toFixed(2)}px, ${(eye.y * k).toFixed(2)}px)`;
    }
  }
  function look(t) {
    raf = 0;
    const k = still.matches ? 1 : 0.2;
    eye.x += (goal.x - eye.x) * k; eye.y += (goal.y - eye.y) * k; pick(t); depth();
    if (Math.hypot(goal.x - eye.x, goal.y - eye.y) > 0.3 || (on.pick && leaned && leaned !== -1)) raf = requestAnimationFrame(look);
  }
  // Pick by leaning (Inlay's own, off until you ask): lean far to a side and a waiting window slides out there, the next
  // one further over; hold it a little over a second and it comes to the front. Then sit back before the next.
  function pick(t) {
    if (!on.pick || hold || glideId) return;
    const it = items().find((q) => q.wins.length > 1); if (!it) return;
    const far = Math.abs(eye.x), back = waiting(it).slice(0, 3), n = far > 190 ? 3 : far > 145 ? 2 : far > 95 ? 1 : 0, want = back[Math.min(n, back.length) - 1];
    if (far < 40 && leaned === -1) leaned = 0;
    for (const w of back) { const out = leaned !== -1 && w === want; w.side = out ? Math.sign(eye.x) : 0; w.pull = out ? 14 + Math.min(1, (t - leanAt) / 1200) * 46 : 14; w.el.classList.toggle('out', out); }
    if (leaned === -1) return;
    if (want !== leaned) { leaned = want || 0; leanAt = t; }
    else if (want && t - leanAt > 1200) { leaned = -1; bring(want); tell(`${want.name}, picked by leaning. Sit back, then lean for another.`); }
  }
  function lookFrom(x, y) { goal = { x, y }; if (!raf) raf = requestAnimationFrame(look); }

  const words = () => (always ? (on.flick ? 'Lean around the stack, then throw a window across it. Inlay tiles it where it lands.' : on.pick ? 'Lean well over to one side and hold. The window that slides out comes to the front.' : 'Move across it and look behind the stack. Press an edge to bring that window forward.')
    : on.loom && on.flick ? 'All three: lean around the stack, then throw a window across it.'
    : on.loom ? 'With Loom: move, and the windows behind lean out to meet you. On your Mac, it follows your head.'
    : on.flick ? 'With Flick: grab a window and let go mid-swing. Inlay tiles it where it lands.'
    : 'Try it: press an edge of the stack, page with the arrows, or drag one window onto another.');
  const tell = (t) => { say.textContent = t; };

  function bring(w) { const it = holder(w); it.f = it.wins.indexOf(w); focus = w; layout(); tell(`${w.name} is in front.`); }
  function take(it) { cols = cols.map((c) => c.filter((q) => q !== it)).filter((c) => c.length); }
  function popOut(it) {
    if (cols.length >= (W < 520 ? 3 : 4)) { tell('No room for another column here. Stack something first.'); return; }
    const w = front(it), i = cols.findIndex((c) => c.includes(it));
    it.wins.splice(it.f, 1); it.f %= it.wins.length;
    cols.splice(i + 1, 0, [{ wins: [w], f: 0 }]); focus = w; layout(); tell(`${w.name} has a pane of its own.`);
  }

  // What letting go at p would do to the item in hand: over a middle, stack; over an edge, tile there.
  function zone(p, it, sidesOnly) {
    const spots = items().filter((q) => q !== it);
    const over = spots.find((q) => p.x >= q.pane.x && p.x <= q.pane.x + q.pane.w && p.y >= q.pane.y && p.y <= q.pane.y + q.pane.h);
    if (!over) return null;
    const r = over.pane, u = (p.x - r.x) / r.w, v = (p.y - r.y) / r.h, c = cols.find((k) => k.includes(over));
    const room = cols.filter((k) => !(k.length === 1 && k[0] === it)).length < (W < 520 ? 3 : 4);
    const beside = (left) => (room ? { kind: left ? 'left' : 'right', over, label: 'Beside', r: { x: left ? r.x : r.x + r.w / 2, y: GAP, w: r.w / 2, h: H - GAP * 2 } } : { kind: 'none', label: 'No room', r });
    if (sidesOnly) return beside(u < 0.5);
    if (u < 0.2 || u > 0.8) return beside(u < 0.2);
    if ((v < 0.22 || v > 0.78) && c.filter((q) => q !== it).length < 3) return { kind: v < 0.22 ? 'above' : 'below', over, label: v < 0.22 ? 'Above' : 'Below', r: { x: r.x, y: v < 0.22 ? r.y : r.y + r.h / 2, w: r.w, h: r.h / 2 } };
    return { kind: 'stack', over, label: `Stack with ${front(over).name}`, r };
  }
  function drop(it, z) {
    if (!z || z.kind === 'none') { layout(); tell(z ? 'No room there, so it went home.' : words()); return; }
    take(it);
    const i = cols.findIndex((c) => c.includes(z.over)), c = cols[i], name = front(it).name;
    if (z.kind === 'stack') {
      const w = front(it); z.over.wins.splice(z.over.f, 0, ...it.wins); z.over.f = z.over.wins.indexOf(w);
      tell(`${name} is stacked. ${z.over.wins.length} windows, one place.`);
    } else if (z.kind === 'left' || z.kind === 'right') { cols.splice(i + (z.kind === 'right' ? 1 : 0), 0, [it]); tell(`${name} is tiled beside.`); }
    else { c.splice(c.indexOf(z.over) + (z.kind === 'below' ? 1 : 0), 0, it); tell(`${name} is tiled ${z.kind}.`); }
    layout();
  }
  function outline(z) {
    land.hidden = !z; if (!z) return;
    land.style.transform = `translate(${z.r.x}px, ${z.r.y}px)`; land.style.width = z.r.w + 'px'; land.style.height = z.r.h + 'px'; land.style.zIndex = 90; land.textContent = z.label;
  }

  // One pointer or finger at a time works the stage.
  let hold = null, glideId = 0;
  const at = (e) => { const r = stage.getBoundingClientRect(); return { t: e.timeStamp / 1000, x: e.clientX - r.left, y: e.clientY - r.top }; };
  const hit = (e) => { const el = e.target.closest('.pane'); return el && [...Object.values(all), float].find((w) => w.el === el); };
  stage.addEventListener('pointerdown', (e) => {
    if (e.button !== 0 || hold || glideId || e.target.closest('button')) return;
    const w = hit(e), p = at(e);
    stage.setPointerCapture(e.pointerId);
    hold = { id: e.pointerId, w, p, track: [p], x: w ? w.x : 0, y: w ? w.y : 0, moved: false };
    if (w && w.el.classList.contains('behind')) { w.side = p.x > w.x + w.w / 2 ? 1 : -1; w.el.classList.add('out'); depth(); }
  });
  stage.addEventListener('pointermove', (e) => {
    const p = at(e);
    if (on.loom && !camera && !(hold && hold.moved)) { slider.value = mid(((p.x / W) * 2 - 1) * 100, -100, 100); lookFrom(((p.x / W) * 2 - 1) * 250, ((p.y / H) * 2 - 1) * 130); }
    if (!hold) {
      // Point at an edge and it slides out, like a page you thumb.
      const w = hit(e);
      for (const o of Object.values(all)) {
        const side = o === w && o.el.classList.contains('behind') ? (p.x > o.x + o.w / 2 ? 1 : -1) : 0;
        if (o.side !== side) { o.side = side; o.el.classList.toggle('out', !!side); depth(); }
      }
      return;
    }
    if (e.pointerId !== hold.id || !hold.w) return;
    hold.track.push(p); if (hold.track.length > 40) hold.track.splice(0, 20);
    const dx = p.x - hold.p.x, dy = p.y - hold.p.y, w = hold.w;
    if (!hold.moved) {
      if (Math.hypot(dx, dy) < 8 || w.el.classList.contains('behind')) return;
      hold.moved = true; moving = w; w.el.classList.remove('move'); w.el.classList.add('held'); w.el.style.zIndex = 80;
      if (w !== float) { focus = w; hold.it = holder(w); for (const o of hold.it.wins) if (o !== w) o.el.style.visibility = 'hidden'; }
      depth();
    }
    w.el.style.transform = `translate(${hold.x + dx}px, ${hold.y + dy}px)`;
    if (w !== float) outline(zone(p, hold.it));
  });
  function lift(e, keep) {
    if (!hold || e.pointerId !== hold.id) return;
    const h = hold, p = at(e), w = h.w; hold = null; moving = null; outline(null);
    for (const o of Object.values(all)) o.el.classList.remove('out');
    if (!w) return;
    if (!h.moved) { if (w !== float && keep) bring(w); else layout(); return; }
    w.el.classList.remove('held');
    const x = h.x + p.x - h.p.x, y = h.y + p.y - h.p.y;
    if (w === float) { float.x = x; float.y = y; layout(); return; }
    if (!keep) { layout(); return; }
    const recent = h.track.filter((q) => q.t > p.t - 0.08), a = recent[0];
    const dt = a ? p.t - a.t : 0, vx = dt > 0.012 ? (p.x - a.x) / dt : 0, vy = dt > 0.012 ? (p.y - a.y) / dt : 0;
    const s = mid(W / 1440, 0.4, 1.2);
    if (on.flick && Math.hypot(vx, vy) > 775 * s) fly(h.it, w, x, y, vx, vy); else drop(h.it, zone(p, h.it));
  }
  stage.addEventListener('pointerup', (e) => lift(e, true));
  stage.addEventListener('pointercancel', (e) => lift(e, false));
  stage.addEventListener('pointerleave', () => { if (hold) return; for (const o of Object.values(all)) { o.side = 0; o.el.classList.remove('out'); } if (on.loom && !camera) { slider.value = 0; lookFrom(0, 0); } depth(); });

  // Flick's glide (its Desk feel), then Inlay beside where it comes to rest: never stacked, never swapped.
  function fly(it, w, x, y, vx, vy) {
    let last = 0; w.el.style.zIndex = 80;
    const step = (dt) => {
      const d = Math.exp(-FRICTION * dt); x += (vx * (1 - d)) / FRICTION; y += (vy * (1 - d)) / FRICTION; vx *= d; vy *= d;
      if ((x < 0 && vx < 0) || (x > W - w.w && vx > 0)) { vx *= -BOUNCE; x = mid(x, 0, W - w.w); }
      if ((y < 0 && vy < 0) || (y > H - w.h && vy > 0)) { vy *= -BOUNCE; y = mid(y, 0, H - w.h); }
    };
    const rest = () => { glideId = 0; const c = { x: x + w.w / 2, y: y + w.h / 2 }; const z = zone(c, it, true) || nearest(c, it); drop(it, z); };
    if (still.matches) { for (let i = 0; i < 600; i++) step(1 / 240); rest(); return; }
    tell(`${front(it).name}: away.`);
    const go = (t) => {
      const dt = Math.min(0.05, (t - (last || t)) / 1000); last = t; step(dt);
      w.el.style.transform = `translate(${x}px, ${y}px)`;
      if (Math.hypot(vx, vy) > 40) glideId = requestAnimationFrame(go); else rest();
    };
    glideId = requestAnimationFrame(go);
  }
  function nearest(c, it) {
    if (c.x > it.pane.x && c.x < it.pane.x + it.pane.w) return null; // it came to rest over its own place
    let best = null, d = Infinity;
    for (const q of items()) if (q !== it) { const p = { x: mid(c.x, q.pane.x + 1, q.pane.x + q.pane.w - 1), y: mid(c.y, q.pane.y + 1, q.pane.y + q.pane.h - 1) }, e = Math.hypot(p.x - c.x, p.y - c.y); if (e < d) { d = e; best = p; } }
    return best && zone(best, it, true);
  }

  stage.addEventListener('click', (e) => {
    const b = e.target.closest('.pill button'); if (!b) return;
    const it = b.closest('.pill').item;
    if (b.dataset.pop !== undefined) popOut(it);
    else { const n = it.wins.length; bring(it.wins[(it.f + Number(b.dataset.turn) + n) % n]); }
  });
  for (const b of document.querySelectorAll('[data-with]')) b.addEventListener('click', () => {
    const k = b.dataset.with; on[k] = !on[k]; b.setAttribute('aria-pressed', String(on[k]));
    leaned = 0; for (const w of Object.values(all)) w.pull = 14;
    lean.hidden = !on.loom; if (!on.loom) { eye = { x: 0, y: 0 }; goal = { x: 0, y: 0 }; slider.value = 0; }
    layout(); tell(words());
    if (k === 'loom' && on.loom) { slider.value = 60; lookFrom(150, 0); }
  });
  slider.addEventListener('input', () => lookFrom(slider.value * 2.5, 0));
  addEventListener('loom-eye', (e) => {
    const was = camera; camera = !!e.detail; lean.hidden = camera || !on.loom;
    if (camera) { EYE = mid(e.detail.z, 250, 1200); lookFrom(mid(e.detail.x, -300, 300), mid(e.detail.y, -200, 200)); }
    else if (was) { EYE = always ? 480 : 600; lookFrom(0, 0); }
  });
  lean.hidden = !on.loom;
  document.querySelector('[data-again]').addEventListener('click', () => {
    cancelAnimationFrame(glideId); glideId = 0; hold = null; moving = null; outline(null);   // a window still in the air lands nowhere
    reset(); leaned = 0; layout(); tell(words()); });

  new ResizeObserver(() => {
    const fx = W ? stage.clientWidth / W : 0, fy = H ? stage.clientHeight / H : 0;
    W = stage.clientWidth; H = stage.clientHeight;
    if (!fx) reset(); else { float.x *= fx; float.y *= fy; }
    layout(true);
  }).observe(stage);
  tell(words());
})();
