/* Gaia Project v2 — proof JS that goes with fit-proof.css (what the renderer must do in code; REPORT.md §6.2).
 * gaiaV2Proof(win, tab): run on the table window (harness iframe or the page). Needs bgvPlaceLayer (audit/inject.js).
 * Desktop (≥900) only, idempotent:
 *  1. --board-ratio (map aspect from .gp-map inline style) and --gp2-rowratio (research 1838/1972 + map) on .gp,
 *     --gp2-top = top of the research | map row, so the row fits the first screen when it can (never under BGA).
 *  2. BGA's 3 tabs (.gp2-tabs) before the research | map row; data-gp2-tab on .gp drives the CSS.
 *  3. Round strip after the row, built from the scoring board's own tiles (current round + next two, final tiles)
 *     and the free boosters — read-only, no new art.
 *  4. Merged top bar: .gp-actbar moves into .bgv-gamebar (code: render the bar into the gamebar slot via portal);
 *     «تبدیل‌ها ▾» button toggles the free conversions.
 *  5. Tips (lessons from the first Gaia pass): every .gp-tip goes to a portal with bgvPlaceLayer, `translate: none`
 *     (the site centres .gp-tip with translate: -50%), measured WHILE SHOWN, re-placed on ResizeObserver and image load. */
function gaiaV2Proof(win, tab = 'map') {
  const d = win.document, gp = d.querySelector('.gp');
  if (!gp) return { ok: false, why: 'no .gp' };
  const desk = win.innerWidth >= 900;
  const RA = 1838 / 1972;
  const map = d.querySelector('.gp-map');
  let ratio = 1.293;
  if (map) { const ar = (map.style.aspectRatio || '').split('/').map(Number); if (ar.length === 2 && ar[0] > 0 && ar[1] > 0) ratio = ar[0] / ar[1]; }
  gp.style.setProperty('--board-ratio', ratio.toFixed(4));
  gp.style.setProperty('--gp2-rowratio', (RA + ratio).toFixed(4));
  const out = { ok: true, desk, ratio: +ratio.toFixed(3) };
  // phone (≤ 760, the renderer's phone mode): open the map at fit, reserve the fixed dock's height (re-check F3)
  if (win.innerWidth <= 760) {
    // once per map element: the renderer remounts the map (zoom back to 200 %) each time its tab opens; code: useState(1)
    if (map && map.style.width !== '100%' && !map.__gp2fit) { map.__gp2fit = 1; d.querySelector('.gp-zoom button[aria-label="جا شدن"]')?.click(); }
    const dock = d.querySelector('.gp-bottom');
    const setDock = () => gp.style.setProperty('--gp2-dock-h', Math.ceil(dock?.getBoundingClientRect().height || 0) + 'px');
    setDock(); if (dock && win.ResizeObserver && !gp.__gp2dock) { gp.__gp2dock = new win.ResizeObserver(setDock); gp.__gp2dock.observe(dock); }
    // no tip portal on phone: the renderer hides tips there and copies the tapped piece's tip into its zoom dock
    return Object.assign(out, { phone: true, mapW: map?.style.width });
  }
  // tablet (761–899) gets BGA's tabs, the stacked tab 1 and the strip; the merged top bar is desktop only (≥ 900)

  // 2. tabs
  const top = gp.querySelector(':scope > section.gp-top');
  let tabs = gp.querySelector(':scope > .gp2-tabs');
  if (!tabs) {
    tabs = d.createElement('nav'); tabs.className = 'gp2-tabs'; tabs.setAttribute('role', 'tablist'); tabs.setAttribute('aria-label', 'بخش‌های میز');
    for (const [k, l] of [['map', 'نقشه و صفحهٔ پژوهش'], ['factions', 'صفحه‌های جناح'], ['scoring', 'امتیاز دورها و بوسترها']]) {
      const b = d.createElement('button'); b.type = 'button'; b.setAttribute('role', 'tab'); b.dataset.tab = k; b.textContent = l;
      b.addEventListener('click', () => setTab(k)); tabs.appendChild(b);
    }
    gp.insertBefore(tabs, top || gp.querySelector(':scope > section'));
  }
  const setTab = (k) => { gp.dataset.gp2Tab = k; for (const b of tabs.children) b.setAttribute('aria-selected', String(b.dataset.tab === k)); };
  setTab(tab);

  // 3. round strip
  gp.querySelector(':scope > .gp2-strip')?.remove();
  const round = +(gp.dataset.round || 0);
  const rnd = [...gp.querySelectorAll('[data-gp-board="scoring"] [data-gp-piece="rnd"]')].sort((a, b) => a.dataset.slot - b.dataset.slot);
  const face = (el) => el.querySelector('.gp-tip img')?.getAttribute('src') || el.querySelector('img')?.getAttribute('src');
  const fig = (src, alt, now) => `<figure${now ? ' class="is-now"' : ''}><img src="${src}" alt="${alt.replace(/"/g, '&quot;')}" decoding="async">${now ? `<figcaption>${now}</figcaption>` : ''}</figure>`;
  const fa = (n) => String(n).replace(/\d/g, (x) => '۰۱۲۳۴۵۶۷۸۹'[x]);
  const cur = Math.max(1, round || 1);
  const rounds = rnd.filter((el) => +el.dataset.slot + 1 >= cur).slice(0, 3)
    .map((el) => fig(face(el), el.getAttribute('aria-label') || '', +el.dataset.slot + 1 === cur ? `دور ${fa(cur)}` : '')).join('');
  const fins = [...gp.querySelectorAll('[data-gp-board="scoring"] [data-gp-piece="fin"]')].map((el) => fig(face(el), el.getAttribute('aria-label') || '')).join('');
  const free = [...gp.querySelectorAll('[data-gp-board="boosters"] [data-gp-piece="booster"]:not(.is-taken)')]
    .map((el) => fig(el.querySelector(':scope > img')?.getAttribute('src'), el.getAttribute('aria-label') || '')).join('');
  if (top && (rounds || fins || free)) {
    const s = d.createElement('div'); s.className = 'gp2-strip'; s.dataset.zone = 'rounds'; s.setAttribute('role', 'group');
    s.setAttribute('aria-label', 'خلاصهٔ دورها؛ نسخهٔ کامل در زبانهٔ امتیاز دورها');
    s.innerHTML = (rounds ? `<div class="gp2-strip__grp"><b>امتیاز دور</b><div class="gp2-strip__imgs">${rounds}</div></div>` : '')
      + (fins ? `<div class="gp2-strip__grp"><b>امتیاز پایانی</b><div class="gp2-strip__imgs">${fins}</div></div>` : '')
      + (free ? `<div class="gp2-strip__grp"><b>بوسترهای آزاد</b><div class="gp2-strip__imgs">${free}</div></div>` : '');
    top.after(s);
  }

  // 4. merged top bar (desktop only)
  const bar = d.querySelector('.gp-actbar'), gb = d.querySelector('.bgv-gamebar');
  if (!desk) return Object.assign(out, { tab: gp.dataset.gp2Tab, strip: !!gp.querySelector('.gp2-strip'), tablet: true }, tipsProof(win));
  if (bar && gb && bar.parentElement !== gb) {
    const title = gb.querySelector('.bgv-gamebar__title');
    gb.classList.add('gp2-merged');
    (title ? title.after(bar) : gb.prepend(bar));
  }
  // the instruction sentence may ellipsize in the merged row (1440): intended, so data-clip-ok + full text as title (§7)
  const say = bar?.querySelector('.gp-actbar__say');
  if (say && bar.parentElement === gb) { say.dataset.clipOk = ''; say.title = say.textContent.trim(); }
  const freeRow = bar?.querySelector('.gp-free');
  if (bar && freeRow && !bar.querySelector('.gp2-convbtn')) {
    const b = d.createElement('button'); b.type = 'button'; b.className = 'bgv-btn bgv-btn--ghost bgv-btn--sm gp2-convbtn';
    b.setAttribute('aria-haspopup', 'true'); b.setAttribute('aria-expanded', 'false'); b.textContent = 'تبدیل‌ها ▾';
    b.addEventListener('click', () => { const o = bar.classList.toggle('gp2-convopen'); b.setAttribute('aria-expanded', String(o)); });
    (bar.querySelector('.gp-main') || bar.querySelector('.gp-actbar__row1')).after(b);
  }

  // 1b. the row's top edge, for the first-screen cap
  // measured from the tab strip (always shown); the row itself may be hidden by another tab (then its top reads 0)
  const setTop = () => { const r = tabs.getBoundingClientRect(); if (r.height) gp.style.setProperty('--gp2-top', Math.round(r.bottom + win.scrollY + 8 + 12) + 'px'); };
  // measure after layout settles too (live: the first synchronous read can land before the tab strip is laid out)
  setTop(); win.requestAnimationFrame(() => win.requestAnimationFrame(setTop)); win.setTimeout(setTop, 400);
  if (win.ResizeObserver && !gp.__gp2ro) { gp.__gp2ro = new win.ResizeObserver(setTop); gp.__gp2ro.observe(gb || gp); }

  return Object.assign(out, { tab: gp.dataset.gp2Tab, strip: !!gp.querySelector('.gp2-strip'), merged: bar?.parentElement === gb }, tipsProof(win));
}

function tipsProof(win) {
  const d = win.document;
  const tips = [...d.querySelectorAll('.gp-tip')];
  const place = (tip, trig) => {
    const hid = win.getComputedStyle(tip).display === 'none';
    if (hid) tip.style.setProperty('display', 'grid');
    tip.style.setProperty('translate', 'none');
    try { (win.bgvPlaceLayer || bgvPlaceLayer)(tip, trig); } catch (e) { /* trigger gone */ }
    if (hid) tip.style.removeProperty('display');
  };
  // ONE shared observer, batched per frame, hidden tips skipped (a per-tip observer that toggles the tip's display can feed
  // itself; the live run on the owner's Chrome froze the tab after three passes — guard against it)
  const due = new Set(); let qt = 0;
  const flush = () => { qt = 0; for (const t of due) place(t, t.__gpTrigger); due.clear(); };
  const later = (t) => { due.add(t); if (!qt) qt = win.requestAnimationFrame(flush); };
  if (win.ResizeObserver && !d.__gp2tipRO) d.__gp2tipRO = new win.ResizeObserver((es) => { for (const e of es) if (e.contentRect.width && e.contentRect.height) later(e.target); });
  for (const tip of tips) {
    const trig = tip.__gpTrigger || (tip.__gpTrigger = tip.parentElement);
    if (trig && !trig.id) trig.id = 'gp-tt-' + Math.random().toString(36).slice(2, 8); // portal keeps data-trigger → QA finds the trigger
    place(tip, trig);
    if (d.__gp2tipRO && !tip.__gpObs) { tip.__gpObs = 1; d.__gp2tipRO.observe(tip); }
    for (const img of tip.querySelectorAll('img')) if (!img.complete) { img.addEventListener('load', () => later(tip), { once: true }); img.addEventListener('error', () => later(tip), { once: true }); }
  }
  let q = 0;
  const all = () => { if (q) return; q = win.requestAnimationFrame(() => { q = 0; for (const t of tips) place(t, t.__gpTrigger); }); };
  if (win.ResizeObserver && !d.__gp2tipro) { d.__gp2tipro = new win.ResizeObserver(all); for (const s of ['.gp', '.gp-actbar', '.gp-map', '[data-gp-board=research]']) { const e = d.querySelector(s); if (e) d.__gp2tipro.observe(e); } }
  return { tips: tips.length };
}
if (typeof window !== 'undefined') { window.gaiaV2Proof = gaiaV2Proof; window.gaiaTipsProof = tipsProof; }
