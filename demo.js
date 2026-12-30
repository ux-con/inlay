// A small live Inlay in the page: mock windows tiled into the panes of a drawn layout. Drag across
// the display to mark out a new pane (it is cut from the panes under it, and the focused window
// moves into it); tap a window to focus it; or pick a layout with the buttons, which the keyboard
// reaches too. Until someone does any of that, it moves through the layouts on its own.
// Draws only while on screen; holds still (no glide, no tour) when the reader asks for reduced
// motion. Plain JS, no libraries; matches mesh.meaningless.software's demo.js.
(() => {
  const canvas = document.getElementById("inlay-demo");
  if (!canvas || !canvas.getContext) return;
  const ctx = canvas.getContext("2d");
  const still = window.pageStill || matchMedia("(prefers-reduced-motion: reduce)");
  const buttons = [...document.querySelectorAll("[data-layout]")];

  const COLS = 6, ROWS = 4, MAX = 10, GAP = 6;
  const PAPER = "245,243,235", CLOVER = "#7fcf55", VIOLET = "#9b46f0";
  const NAMES = ["Editor", "Browser", "Mail", "Music", "Notes", "Terminal", "Calendar", "Chat", "Photos", "Maps"];
  // Layouts in cells of a 6 × 4 grid: [x, y, w, h].
  const LAYOUTS = {
    main: [[0, 0, 4, 4], [4, 0, 2, 2], [4, 2, 2, 2]],
    columns: [[0, 0, 2, 4], [2, 0, 2, 4], [4, 0, 2, 4]],
    centered: [[1, 0, 4, 4], [0, 0, 1, 4], [5, 0, 1, 4]],
    grid: [[0, 0, 2, 2], [2, 0, 2, 2], [4, 0, 2, 2], [0, 2, 2, 2], [2, 2, 2, 2], [4, 2, 2, 2]],
  };
  const TOUR = ["main", "columns", "grid", "centered"];

  let w = 0, h = 0, dpr = 1, area = { x: 0, y: 0, w: 0, h: 0 };
  let zones = [], wins = [], focused = null, nextName = 0;
  let drag = null, visible = true, frame = 0, last = 0, touched = false, tourAt = 0, tourTimer = 0;

  // ---- geometry -------------------------------------------------------------------------
  const cellW = () => area.w / COLS, cellH = () => area.h / ROWS;
  const px = ([x, y, cw, ch]) => ({
    x: area.x + x * cellW() + GAP / 2, y: area.y + y * cellH() + GAP / 2,
    w: cw * cellW() - GAP, h: ch * cellH() - GAP,
  });
  const cellAt = (p) => [
    Math.max(0, Math.min(COLS - 1, Math.floor((p.x - area.x) / cellW()))),
    Math.max(0, Math.min(ROWS - 1, Math.floor((p.y - area.y) / cellH()))),
  ];
  const span = (a, b) => {
    const x = Math.min(a[0], b[0]), y = Math.min(a[1], b[1]);
    return [x, y, Math.abs(a[0] - b[0]) + 1, Math.abs(a[1] - b[1]) + 1];
  };
  // A pane minus the drawn one: up to four rectangles (above, below, left, right of the overlap).
  function subtract(z, r) {
    const [zx, zy, zw, zh] = z, [rx, ry, rw, rh] = r;
    const ox = Math.max(zx, rx), oy = Math.max(zy, ry), ox2 = Math.min(zx + zw, rx + rw), oy2 = Math.min(zy + zh, ry + rh);
    if (ox >= ox2 || oy >= oy2) return [z];
    const out = [];
    if (oy > zy) out.push([zx, zy, zw, oy - zy]);
    if (oy2 < zy + zh) out.push([zx, oy2, zw, zy + zh - oy2]);
    if (ox > zx) out.push([zx, oy, ox - zx, oy2 - oy]);
    if (ox2 < zx + zw) out.push([ox2, oy, zx + zw - ox2, oy2 - oy]);
    return out;
  }
  const centre = (r) => ({ x: r.x + r.w / 2, y: r.y + r.h / 2 });

  // ---- windows into panes -----------------------------------------------------------------
  // Each pane takes the nearest window not yet placed (biggest pane first), so windows move as
  // little as they can; a drawn pane takes the focused window. Spare windows leave to the shelf
  // at the right edge; missing ones open small in the middle of their pane.
  function assign(next, drawn) {
    zones = next;
    const order = zones.map((z, i) => i).sort((a, b) => zones[b][2] * zones[b][3] - zones[a][2] * zones[a][3]);
    if (drawn != null) order.splice(order.indexOf(drawn), 1), order.unshift(drawn);
    const free = wins.filter((v) => !v.leaving);
    for (const i of order) {
      const t = px(zones[i]), c = centre(t);
      let pick = null;
      if (i === drawn && focused && free.includes(focused)) pick = focused;
      if (!pick) {
        let best = Infinity;
        for (const v of free) { const d = Math.hypot(centre(v.at).x - c.x, centre(v.at).y - c.y); if (d < best) best = d, pick = v; }
      }
      if (pick) free.splice(free.indexOf(pick), 1);
      else {
        pick = { name: NAMES[nextName++ % NAMES.length], at: { x: c.x - 8, y: c.y - 6, w: 16, h: 12 }, alpha: 0 };
        wins.push(pick);
      }
      pick.zone = i; pick.to = t; pick.leaving = false;
    }
    for (const v of free) { v.leaving = true; v.zone = -1; v.to = { x: area.x + area.w + 10, y: v.at.y + v.at.h / 2 - 6, w: 16, h: 12 }; }
    if (!focused || focused.leaving) focused = wins.find((v) => !v.leaving && v.zone === order[0]) || null;
    if (still.matches) settleNow();
    start();
  }
  function settleNow() {
    wins = wins.filter((v) => !v.leaving);
    for (const v of wins) v.at = { ...v.to }, v.alpha = 1;
  }
  function pick(name, byUser) {
    if (byUser) stopTour();
    tourAt = TOUR.indexOf(name);
    assign(LAYOUTS[name].map((z) => [...z]));
    for (const b of buttons) b.setAttribute("aria-pressed", String(b.dataset.layout === name));
  }
  function markCustom() { for (const b of buttons) b.setAttribute("aria-pressed", "false"); }

  // ---- drawing ------------------------------------------------------------------------------
  function rounded(r, rad) { ctx.beginPath(); ctx.roundRect(r.x, r.y, Math.max(0, r.w), Math.max(0, r.h), rad); }
  function drawWindow(v) {
    const r = v.at, rad = Math.min(7, r.w / 4, r.h / 4), on = v === focused && !v.leaving;
    ctx.globalAlpha = v.alpha;
    rounded(r, rad);
    if (on) {
      const g = ctx.createLinearGradient(r.x, r.y, r.x + r.w, r.y + r.h);
      g.addColorStop(0, CLOVER); g.addColorStop(1, VIOLET);
      ctx.fillStyle = g;
    } else ctx.fillStyle = "#2b2b27";
    ctx.fill();
    const bar = Math.min(20, Math.max(0, r.h * 0.22));
    if (bar > 8 && r.w > 26) {
      ctx.save(); rounded(r, rad); ctx.clip();
      ctx.fillStyle = on ? "rgba(22,22,20,.16)" : "rgba(" + PAPER + ",.06)";
      ctx.fillRect(r.x, r.y, r.w, bar);
      ctx.fillStyle = on ? "rgba(22,22,20,.45)" : "rgba(" + PAPER + ",.28)";
      for (let k = 0; k < 3; k++) { ctx.beginPath(); ctx.arc(r.x + 9 + k * 8, r.y + bar / 2, 2.4, 0, Math.PI * 2); ctx.fill(); }
      if (r.w > 92 && bar > 14) {
        ctx.font = "600 11px Archivo, Arial, sans-serif"; ctx.textBaseline = "middle";
        ctx.fillStyle = on ? "#161614" : "rgba(" + PAPER + ",.82)";
        ctx.fillText(v.name, r.x + 36, r.y + bar / 2 + 0.5, r.w - 44);
      }
      // Content lines, so it reads as a window.
      ctx.fillStyle = on ? "rgba(22,22,20,.18)" : "rgba(" + PAPER + ",.07)";
      for (let y = r.y + bar + 10, k = 0; y + 5 < r.y + r.h - 6 && k < 8; y += 13, k++)
        ctx.fillRect(r.x + 10, y, Math.max(0, (r.w - 20) * (k % 3 === 2 ? 0.55 : 0.85)), 5);
      ctx.restore();
    }
    if (on) { ctx.lineWidth = 2; ctx.strokeStyle = CLOVER; rounded({ x: r.x - 3, y: r.y - 3, w: r.w + 6, h: r.h + 6 }, rad + 3); ctx.stroke(); }
    ctx.globalAlpha = 1;
  }
  function draw() {
    ctx.clearRect(0, 0, w, h);
    // The display: a quiet frame with a menu bar.
    const screen = { x: 1, y: 1, w: w - 2, h: h - 2 };
    rounded(screen, 10); ctx.fillStyle = "#1e1e1b"; ctx.fill();
    ctx.lineWidth = 1; ctx.strokeStyle = "rgba(" + PAPER + ",.22)"; ctx.stroke();
    ctx.fillStyle = "rgba(" + PAPER + ",.07)"; ctx.fillRect(screen.x + 1, screen.y + 1, screen.w - 2, 12);
    for (const v of wins) if (v !== focused) drawWindow(v);
    if (focused) drawWindow(focused);
    if (drag && drag.moved) {
      const r = px(span(drag.from, drag.to));
      ctx.setLineDash([7, 5]); ctx.lineWidth = 2; ctx.strokeStyle = drag.tooMany ? "rgba(" + PAPER + ",.55)" : CLOVER;
      rounded(r, 7); ctx.stroke(); ctx.setLineDash([]);
    }
  }

  // ---- motion -------------------------------------------------------------------------------
  function step(dt) {
    const k = still.matches ? 1 : 1 - Math.exp(-dt * 11);
    let moving = false;
    for (const v of wins) {
      for (const p of ["x", "y", "w", "h"]) { v.at[p] += (v.to[p] - v.at[p]) * k; if (Math.abs(v.to[p] - v.at[p]) > 0.25) moving = true; }
      const a = v.leaving ? 0 : 1;
      v.alpha += (a - v.alpha) * k; if (Math.abs(a - v.alpha) > 0.01) moving = true;
    }
    wins = wins.filter((v) => !(v.leaving && v.alpha < 0.02));
    if (focused && !wins.includes(focused)) focused = null;
    return moving;
  }
  function loop(now) {
    frame = 0;
    const dt = Math.min(0.05, (now - (last || now)) / 1000); last = now;
    const moving = step(dt);
    draw();
    if (visible && (moving || drag)) frame = requestAnimationFrame(loop); else last = 0;
  }
  function start() { if (!frame && visible) frame = requestAnimationFrame(loop); }

  // The tour: through the layouts every few seconds until the reader does something.
  function scheduleTour() {
    clearTimeout(tourTimer);
    if (touched || still.matches || !visible) return;
    tourTimer = setTimeout(() => { pick(TOUR[(tourAt + 1) % TOUR.length], false); scheduleTour(); }, 3200);
  }
  function stopTour() {
    touched = true; clearTimeout(tourTimer);
    const k = document.querySelector("[data-hold]"); if (k) { k.dataset.done = 1; k.hidden = true; }   // nothing moves by itself any more
  }
  still.addEventListener("change", scheduleTour);

  // ---- input --------------------------------------------------------------------------------
  const toLocal = (e) => { const r = canvas.getBoundingClientRect(); return { x: e.clientX - r.left, y: e.clientY - r.top }; };
  canvas.addEventListener("pointerdown", (e) => {
    if (e.button !== 0) return;
    stopTour();
    const p = toLocal(e);
    drag = { start: p, from: cellAt(p), to: cellAt(p), moved: false, tooMany: false };
    try { canvas.setPointerCapture(e.pointerId); } catch {}
    start();
  });
  canvas.addEventListener("pointermove", (e) => {
    if (!drag) return;
    const p = toLocal(e);
    if (!drag.moved && Math.hypot(p.x - drag.start.x, p.y - drag.start.y) > 8) drag.moved = true;
    drag.to = cellAt(p);
    if (drag.moved) { const r = span(drag.from, drag.to); drag.tooMany = zones.flatMap((z) => subtract(z, r)).length + 1 > MAX; }
    start();
  });
  canvas.addEventListener("pointerup", (e) => {
    if (!drag) return;
    const d = drag; drag = null;
    if (d.moved) {
      const r = span(d.from, d.to);
      const rest = zones.flatMap((z) => subtract(z, r));
      if (rest.length + 1 <= MAX) { markCustom(); assign([...rest, r], rest.length); }
    } else {
      const p = toLocal(e);
      const hit = [...wins].reverse().find((v) => !v.leaving && p.x >= v.at.x && p.x <= v.at.x + v.at.w && p.y >= v.at.y && p.y <= v.at.y + v.at.h);
      if (hit) focused = hit;
    }
    start();
  });
  canvas.addEventListener("pointercancel", () => { drag = null; start(); });
  for (const b of buttons) b.addEventListener("click", () => pick(b.dataset.layout, true));

  // ---- size and visibility ------------------------------------------------------------------
  function layout() {
    const r = canvas.getBoundingClientRect();
    dpr = Math.min(window.devicePixelRatio || 1, 2);
    w = r.width; h = r.height;
    canvas.width = Math.round(w * dpr); canvas.height = Math.round(h * dpr);
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    const pad = w < 520 ? 8 : 12;
    area = { x: pad, y: 14 + pad, w: w - pad * 2, h: h - 14 - pad * 2 };
    for (const v of wins) if (v.zone >= 0) v.to = px(zones[v.zone]);
    settleNow(); // a resize jumps, it doesn't glide
    draw();
  }
  if (!CanvasRenderingContext2D.prototype.roundRect) // older Safari
    CanvasRenderingContext2D.prototype.roundRect = function (x, y, rw, rh) { this.rect(x, y, rw, rh); };

  new IntersectionObserver(([en]) => { visible = en.isIntersecting; if (visible) { start(); scheduleTour(); } else clearTimeout(tourTimer); }).observe(canvas);
  new ResizeObserver(layout).observe(canvas);
  still.addEventListener("change", () => { if (still.matches) { clearTimeout(tourTimer); settleNow(); draw(); } else scheduleTour(); });
  if (document.fonts) document.fonts.ready.then(() => draw());
  layout();
  pick("main", false);
  settleNow(); draw();
  scheduleTour();
})();
