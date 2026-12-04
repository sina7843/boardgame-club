/* Blood Rage v2 fit proof, JS half (desktop >= 900). Installed from the top page into the table window W (the harness iframe
 * cannot eval under the site CSP): bgvBloodRageFitProof(W). Needs bgvPlaceLayer (audit/hover-place.js, wrapped with
 * __fixLeft below) on the top page. Live-verified 2026-11-28 at 1440x900 and 1920x1080 (REPORT.md §2).
 * Proof only: what it does by measuring, the code does with slots and portals (REPORT.md §4).
 *  1. D1 top row: the status bar (.bdr-bar, position:fixed by fit-proof.css) is laid into the GameBar's free middle,
 *     between the title TEXT and the table buttons; its left is corrected for the RTL scrollbar (measure, then fix).
 *     Code: a BarSlot portal into GameBar, like RailSlot.
 *  2. Tutorial card (leader rule 2026-11-28, as Ark Nova): collapsed to the step title + «بیشتر ▾»; expanded shows the
 *     step text, at most 33dvh and never more than the room left under the player cards (the text scrolls there, like
 *     the log). Pinned at the foot of the sticky rail when it fits; the rail shrinks by its height (--fp-dock).
 *  3. Hover tips: a portal clone of the card's .bdr-tip on <body>, position fixed, z --z-pop, placed by bgvPlaceLayer,
 *     transform AND translate reset, re-placed on resize, on the screen's ResizeObserver and when its image loads. */

/* RTL pages put the vertical scrollbar on the LEFT, so position:fixed `left` is measured from x = scrollbar width while
 * getBoundingClientRect() is not (15 px in Chrome). Set left, measure, correct. (From tm-v2.) */
window.__fixLeft = function (el, want) { el.style.left = want + 'px'; var dx = el.getBoundingClientRect().left - want; if (Math.abs(dx) > 0.5) el.style.left = (want - dx) + 'px'; };
if (window.bgvPlaceLayer && !window.__place0) {
  window.__place0 = window.bgvPlaceLayer;
  window.bgvPlaceLayer = function (layer, trigger, opts) { var r = window.__place0(layer, trigger, opts); layer.style.translate = 'none'; __fixLeft(layer, Math.round(r.x)); return r; };
}

window.bgvBloodRageFitProof = function (W) {
  const D = W.document, scr = D.querySelector('.tbl-screen--blood-rage');
  if (!scr) return { ok: false, why: 'no .tbl-screen--blood-rage' };
  const R = (e) => e && e.getBoundingClientRect();
  const desk = () => W.innerWidth >= 900;
  // tutorial card toggle «بیشتر ▾ / کمتر ▴» next to the step title
  function tut() {
    const t = D.querySelector('.tbl-screen--blood-rage > .tbl-dock .tbl-tutorial');
    if (!t || t.querySelector('.fp-more')) return;
    const b = D.createElement('button');
    b.type = 'button'; b.className = 'bgv-btn bgv-btn--ghost bgv-btn--sm fp-more'; b.setAttribute('aria-expanded', 'false'); b.textContent = 'بیشتر ▾';
    b.addEventListener('click', () => { const o = t.classList.toggle('fp-open'); b.setAttribute('aria-expanded', String(o)); b.textContent = o ? 'کمتر ▴' : 'بیشتر ▾'; layout(); });
    const h = t.querySelector('#tut-h, b');
    if (h) h.after(b); else t.prepend(b);
  }
  function layout() {
    if (!desk()) { scr.style.removeProperty('--fp-dock'); return; }
    tut();
    // 1. status bar between the title text and the table buttons
    const gb = D.querySelector('.tbl-top .bgv-gamebar') || D.querySelector('.bgv-gamebar');
    const title = gb && gb.querySelector('.bgv-gamebar__title'), acts = gb && gb.querySelector('.bgv-gamebar__actions');
    if (gb && title && acts) {
      const tr = { l: 1e9, r: -1e9 }; const tw = D.createTreeWalker(title, 4); const rg = D.createRange();
      for (let n = tw.nextNode(); n; n = tw.nextNode()) { if (!n.textContent.trim()) continue; rg.selectNodeContents(n); const bb = rg.getBoundingClientRect(); if (bb.width) { tr.l = Math.min(tr.l, bb.left); tr.r = Math.max(tr.r, bb.right); } }
      const g = R(gb), a = R(acts);
      const rtl = W.getComputedStyle(gb).direction === 'rtl';
      const l = rtl ? a.right + 12 : tr.r + 12, r = rtl ? tr.l - 12 : a.left - 12;
      scr.style.setProperty('--fp-bar-top', Math.round(g.top) + 'px');
      scr.style.setProperty('--fp-bar-w', Math.max(200, Math.round(r - l)) + 'px');
      scr.style.setProperty('--fp-bar-l', Math.round(l) + 'px');
      const bar = D.querySelector('.tbl-screen--blood-rage .bdr-bar');
      if (bar) { const dx = R(bar).left - l; if (Math.abs(dx) > 0.5) scr.style.setProperty('--fp-bar-l', Math.round(l - dx) + 'px'); }
    }
    // 2. tutorial card at the foot of the rail, when it fits under the player cards
    const rail = D.querySelector('.tbl-screen--blood-rage > .tbl-rail'), dock = D.querySelector('.tbl-screen--blood-rage > .tbl-dock');
    if (rail && dock) {
      const cardsH = [...rail.children].filter((e) => !e.classList.contains('tbl-moves')).reduce((s, e) => s + e.offsetHeight + 8, 0);
      const t2 = dock.querySelector('.tbl-tutorial');
      if (t2) {
        t2.style.maxBlockSize = '';
        if (t2.classList.contains('fp-open')) {
          const avail = W.innerHeight - R(rail).top - 12 - cardsH - 8, extra = dock.offsetHeight - t2.offsetHeight;
          if (dock.offsetHeight > avail) t2.style.maxBlockSize = Math.max(80, Math.floor(avail - extra)) + 'px';
        }
      }
      const fits = dock.offsetHeight && cardsH + dock.offsetHeight + 8 <= W.innerHeight - R(rail).top - 12;
      if (!fits) { dock.style.position = 'static'; scr.style.removeProperty('--fp-dock'); }
      else {
        const rr = R(rail);
        Object.assign(dock.style, { position: '', right: Math.round(W.innerWidth - rr.right) + 'px', width: Math.round(rr.width) + 'px', bottom: '12px', top: 'auto', left: 'auto', boxSizing: 'border-box' });
        scr.style.setProperty('--fp-dock', (dock.offsetHeight + 8) + 'px');
      }
    }
  }
  // 3. hover tips as a portal
  let pop = null, trig = null;
  const place = () => { if (pop && trig && window.bgvPlaceLayer) window.bgvPlaceLayer(pop, trig, { prefer: ['top', 'inline-start', 'inline-end', 'bottom'] }); };
  const close = () => { if (pop) pop.remove(); pop = null; trig = null; };
  function open(host) {
    const tip = host.querySelector(':scope > .bdr-tip'); if (!tip) return;
    close();
    trig = host.querySelector('.bdr-card, img') || host;
    if (!trig.id) trig.id = 'fp-trig-' + Math.random().toString(36).slice(2, 8);
    pop = tip.cloneNode(true); pop.classList.add('bdr', 'fp-pop'); pop.setAttribute('dir', D.documentElement.dir || 'rtl');
    Object.assign(pop.style, { display: 'grid', position: 'fixed', translate: 'none', transform: 'none', zIndex: 'var(--z-pop, 55)', pointerEvents: 'none' });
    D.body.appendChild(pop); place();
    pop.querySelectorAll('img').forEach((i) => { if (!i.complete) i.addEventListener('load', place, { once: true }); });
  }
  if (!W.__fpBound) {
    W.__fpBound = true;
    D.addEventListener('pointerover', (e) => { if (!desk()) return; const h = e.target.closest && e.target.closest('.tbl-screen--blood-rage .bdr-hcard, .tbl-screen--blood-rage .bdr-slot'); if (h && h !== (trig && trig.closest('.bdr-hcard, .bdr-slot'))) open(h); });
    D.addEventListener('pointerout', (e) => { const h = e.target.closest && e.target.closest('.bdr-hcard, .bdr-slot'); if (h && !h.contains(e.relatedTarget)) close(); });
    D.addEventListener('focusin', (e) => { if (!desk()) return; const h = e.target.closest && e.target.closest('.tbl-screen--blood-rage .bdr-hcard'); if (h) open(h); });
    D.addEventListener('focusout', close);
    W.addEventListener('scroll', close, { passive: true });
    W.addEventListener('resize', () => { layout(); place(); });
    new W.ResizeObserver(() => { layout(); place(); }).observe(scr);
  }
  layout();
  // test hooks for the audit / screenshots
  W.__fpOpenTip = (n = 1) => { const h = D.querySelectorAll('.tbl-screen--blood-rage .bdr-handzone .bdr-hcard')[n]; if (h) open(h); };
  W.__fpCloseTip = close; W.__fpLayout = layout;
  return { ok: true };
};
