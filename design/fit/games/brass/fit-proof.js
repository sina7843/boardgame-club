/* Brass v2 fit proof, JS half. Installed from the top page into the table window W (the harness iframe cannot eval under
 * the site CSP): bgvBrassFitProof(W). Needs bgvPlaceLayer (audit/hover-place.js) on the top page.
 * Proof only: what it does by measuring and cloning, the code does with slots, portals and real components (REPORT.md §6.2).
 *  1. C, one top row: the status bar (.br-bar, position:fixed by fit-proof.css) is laid into the GameBar's free middle,
 *     between the title text and the table buttons. Code: a BarSlot portal into GameBar, like RailSlot.
 *  2. Map-box margins: the left card (link costs + wild piles, read from the board's piles) and the right card (own mat
 *     overview = a clone of my rail panel's next-tile row + a button that opens the real mat dialog). Code: two small
 *     components in renderer.tsx fed from `view`.
 *  3. Tutorial card: left in its own grid row (pinning it to the rail cut the panels; code: GLOBAL-SPEC §2 puts it in the rail).
 *  4. Hover tip of the board (.br-tip): a portal clone on <body>, position fixed, z --z-pop, placed by bgvPlaceLayer,
 *     transform AND translate reset, re-placed on resize and when its images load (Gaia lesson). */
function bgvBrassFitProof(W, placeLayer = (typeof bgvPlaceLayer !== 'undefined' ? bgvPlaceLayer : null)) {
  const D = W.document, scr = D.querySelector('.tbl-screen--brass');
  if (!scr) return { ok: false, why: 'no .tbl-screen--brass' };
  const R = (e) => e && e.getBoundingClientRect();
  const desk = () => W.innerWidth >= 900;
  const fa = (D.documentElement.lang || 'fa') !== 'en';
  const t = (a, b) => (fa ? a : b);
  const num = (n) => (fa ? String(n).replace(/[0-9]/g, (c) => '۰۱۲۳۴۵۶۷۸۹'[c]) : String(n));

  function layout() {
    if (!desk()) return;
    const gb = D.querySelector('.tbl-top .bgv-gamebar') || D.querySelector('.bgv-gamebar');
    const title = gb && gb.querySelector('.bgv-gamebar__title'), acts = gb && gb.querySelector('.bgv-gamebar__actions');
    if (gb && title && acts) {
      const tr = [...title.querySelectorAll('*')].filter((c) => !c.children.length && c.textContent.trim()).reduce((r, c) => { const b = R(c); return b.width ? { l: Math.min(r.l, b.left), r: Math.max(r.r, b.right) } : r; }, { l: 1e9, r: -1e9 });
      const g = R(gb), a = R(acts);
      const rtl = W.getComputedStyle(gb).direction === 'rtl';
      const l = rtl ? a.right + 12 : tr.r + 12, r = rtl ? tr.l - 12 : a.left - 12;
      scr.style.setProperty('--fp-bar-top', Math.round(g.top) + 'px');
      scr.style.setProperty('--fp-bar-l', Math.round(l) + 'px');
      scr.style.setProperty('--fp-bar-w', Math.max(200, Math.round(r - l)) + 'px');
      // an RTL page's scrollbar shifts a fixed box's `left`: measure and correct (TM's __fixLeft)
      const bar = D.querySelector('.tbl-screen--brass .br-bar');
      if (bar && W.getComputedStyle(bar).position === 'fixed') {
        bar.style.left = Math.round(l) + 'px';
        const dx = bar.getBoundingClientRect().left - Math.round(l);
        if (Math.abs(dx) > 0.5) bar.style.left = (Math.round(l) - dx) + 'px';
      }
      // F5: give way by width. Measure with the full bar first, then collapse if any control spills past the box.
      if (bar && W.getComputedStyle(bar).position === 'fixed') {
        scr.classList.remove('fp-bar-tight');
        const box = bar.getBoundingClientRect(), pad = 8;
        const spill = [...bar.querySelectorAll('.bgv-btn, .br-bar__text, .br-clock, .bgv-turn')].some((k) => { const b = k.getBoundingClientRect(); return b.width > 0 && (b.left < box.left + pad || b.right > box.right - pad); });
        scr.classList.toggle('fp-bar-tight', spill || bar.scrollWidth > bar.clientWidth + 1);
      }
    }
    // rail (leader 2026-11-27): sticky only when it fits the viewport under the top row, static otherwise (panels never cut)
    const rail = D.querySelector('.tbl-screen--brass > .tbl-rail');
    if (rail && gb) rail.classList.toggle('fp-rail-sticky', rail.scrollHeight + R(gb).bottom + 24 <= W.innerHeight);
  }

  // ---- map-box margin cards (proof-only DOM, outside React's nodes: appended to the map zone) ----
  function cards() {
    const zone = D.querySelector('.tbl-screen--brass .br-mapzone');
    if (!zone || !desk()) return;
    const era = D.querySelector('.br')?.dataset.era || 'canal';
    let left = zone.querySelector(':scope > .fp-left');
    if (!left) { left = D.createElement('section'); left.className = 'fp-card fp-left'; left.setAttribute('aria-label', t('هزینهٔ مسیر و کارت‌های آزاد', 'Link costs and wild cards')); zone.appendChild(left); }
    const piles = [...zone.querySelectorAll('.br-pile b')].map((b) => b.textContent.trim());
    left.innerHTML = `<h3>${t('هزینهٔ ساخت مسیر', 'Link cost')}</h3>
      <span class="fp-lk${era === 'canal' ? ' is-on' : ''}">${t('کانال', 'Canal')}<b>£${num(3)}</b></span>
      <span class="fp-lk${era === 'rail' ? ' is-on' : ''}">${t('یک ریل', '1 rail')}<b>£${num(5)} + ${t('زغال', 'coal')}</b></span>
      <span class="fp-lk${era === 'rail' ? ' is-on' : ''}">${t('دو ریل', '2 rails')}<b>£${num(15)} + ${num(2)} ${t('زغال', 'coal')} + ${t('آبجو', 'beer')}</b></span>
      ${piles.length >= 3 ? `<h3>${t('کارت آزاد', 'Wild cards')}</h3><span class="fp-lk is-on">${t('شهر', 'Location')}<b>${piles[1]}</b></span><span class="fp-lk is-on">${t('صنعت', 'Industry')}<b>${piles[2]}</b></span>` : ''}`;
    let right = zone.querySelector(':scope > .fp-right');
    const mine = D.querySelector('.tbl-rail .bgv-pcard.is-you .br-ntiles') || D.querySelector('.br-pl--me .br-ntiles');
    if (!right) { right = D.createElement('section'); right.className = 'fp-card fp-right'; right.setAttribute('aria-label', t('صفحهٔ صنعت شما', 'Your industry mat')); zone.appendChild(right); }
    right.innerHTML = `<h3>${t('صفحهٔ صنعت شما', 'Your industry mat')}<small>${t('کاشی بعدی هر صنعت', 'next tile of each industry')}</small></h3>`;
    if (mine) { const cl = mine.cloneNode(true); cl.querySelectorAll('li[title]').forEach((li) => { const s = D.createElement('small'); s.textContent = li.title; li.appendChild(s); }); right.appendChild(cl); }
    const btn = D.createElement('button'); btn.type = 'button'; btn.className = 'bgv-btn bgv-btn--secondary bgv-btn--sm fp-full'; btn.textContent = t('صفحهٔ کامل', 'Full mat');
    btn.addEventListener('click', () => { const real = D.querySelector('.tbl-rail .bgv-pcard.is-you .br-matbtn, .br-pl--me .br-matbtn'); if (real) real.click(); });
    right.appendChild(btn);
  }

  // ---- hover tip of the board as a portal ----
  let pop = null, trig = null;
  const place = () => {
    if (!pop || !trig || !placeLayer) return;
    pop.style.translate = 'none'; pop.style.transform = 'none';
    placeLayer(pop, trig, { prefer: ['top', 'inline-start', 'inline-end', 'bottom'] });
  };
  const close = () => { if (pop) pop.remove(); pop = null; trig = null; };
  function open(target) {
    const tip = D.querySelector('.tbl-screen--brass .br-board .br-tip'); if (!tip) return;
    close();
    trig = target;
    if (!trig.id) trig.id = 'fp-trig-' + Math.random().toString(36).slice(2, 8);
    pop = tip.cloneNode(true);
    pop.classList.add('br', 'fp-pop');
    pop.setAttribute('dir', D.documentElement.dir || 'rtl');
    Object.assign(pop.style, { visibility: 'visible', position: 'fixed', left: '0', top: '0', inset: 'auto', translate: 'none', transform: 'none', zIndex: 'var(--z-pop, 55)', pointerEvents: 'none' });
    D.body.appendChild(pop);
    place();
    pop.querySelectorAll('img').forEach((i) => { if (!i.complete) i.addEventListener('load', place, { once: true }); });
  }
  if (!W.__fpBrassBound) {
    W.__fpBrassBound = true;
    D.addEventListener('pointerover', (e) => { if (!desk()) return; const h = e.target.closest && e.target.closest('.tbl-screen--brass .br-board .br-slot, .tbl-screen--brass .br-board .br-tile'); if (h && h !== trig) W.requestAnimationFrame(() => open(h)); });
    D.addEventListener('pointerout', (e) => { const h = e.target.closest && e.target.closest('.br-slot, .br-tile'); if (h && !h.contains(e.relatedTarget)) close(); });
    W.addEventListener('scroll', close, { passive: true });
    W.addEventListener('resize', () => { layout(); place(); });
    new W.ResizeObserver(() => { layout(); place(); }).observe(scr);
    // content changes (an action picked: aria-pressed, Back appears) re-run the width check; cards are re-added if React drops them
    let raf = 0;
    new W.MutationObserver(() => { if (!scr.querySelector('.br-mapzone > .fp-right')) cards(); if (!raf) raf = W.requestAnimationFrame(() => { raf = 0; layout(); }); }).observe(scr, { childList: true, subtree: true, attributes: true, attributeFilter: ['aria-pressed', 'disabled'] });
  }
  layout();
  cards();
  // test hooks for the audit / screenshots
  W.__fpOpenTip = () => { const s = D.querySelector('.tbl-screen--brass .br-board .br-slot') || D.querySelector('.tbl-screen--brass .br-board .br-tile'); if (s) { open(s); return pop && pop.getBoundingClientRect().toJSON(); } return null; };
  W.__fpCloseTip = close;
  return { ok: true };
}
if (typeof window !== 'undefined') window.bgvBrassFitProof = bgvBrassFitProof;
