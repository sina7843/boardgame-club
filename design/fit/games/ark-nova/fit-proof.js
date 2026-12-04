/* Ark Nova v2 fit proof, JS half. Installed from the top page into the table window W (the harness iframe cannot eval
 * under the site CSP): bgvArkNovaFitProof(W). Needs bgvPlaceLayer (audit/hover-place.js) on the top page.
 * Proof only: what it does by moving and measuring, the code does in JSX (REPORT.md §6.2).
 *  1. Desktop (>= 900): BGA's two columns. .an-main gets .fp-cols; .fp-colL = display + zoo section (icon row, zoo board,
 *     action cards); .fp-colM = association block + hand + played cards (moved out of the zoo section).
 *     Code: two wrapper <div>s in the renderer's return, <Played> rendered in the middle column.
 *  2. --fp-card = the display card's width, so hand cards are display size (BGA's hand setting "above played cards").
 *  3. Tablet/phone (< 900): 4 tabs over BGA's zones. The renderer's 3 tabs are relabelled and a 4th «کارت‌های من» is
 *     added; .an[data-fp-tab] drives fit-proof.css. Code: 4 entries in the tabs array + data-tab values.
 *  4. Hover card zoom: the in-place .an-zoom is hidden; a portal clone on <body> (position fixed, z --z-pop) is placed next
 *     to the hovered card with bgvPlaceLayer, translate AND transform reset, re-placed on resize, scroll and image load.
 *     Code: createPortal(zoom, document.body) + bgvPlaceLayer in a layout effect. */
function bgvArkNovaFitProof(W, placeLayer = (typeof bgvPlaceLayer !== 'undefined' ? bgvPlaceLayer : null)) {
  const D = W.document, scr = D.querySelector('.tbl-screen--ark-nova'), an = D.querySelector('.tbl-screen--ark-nova .an');
  if (!scr || !an) return { ok: false, why: 'no .tbl-screen--ark-nova .an' };
  const desk = () => W.innerWidth >= 900;
  const main = an.querySelector('.an-main');
  const out = { ok: true, moved: [] };

  // ---- 1 + 2: desktop columns ----
  function columns() {
    if (!desk() || main.classList.contains('fp-cols')) return;
    const boards = [...main.querySelectorAll(':scope > .an-t-boards')];
    const disp = boards.find((b) => !b.querySelector('.an-bab')), cons = boards.find((b) => b.querySelector('.an-bab'));
    const hand = main.querySelector(':scope > .an-handzone'), zoo = main.querySelector(':scope > .an-zoo');
    const played = zoo && zoo.querySelector(':scope > .an-played');
    const L = D.createElement('div'), M = D.createElement('div');
    L.className = 'fp-colL'; L.dataset.zone = 'board'; M.className = 'fp-colM'; M.dataset.zone = 'tableau';
    const bar = main.querySelector(':scope > .an-bar');
    main.insertBefore(L, bar ? bar.nextSibling : main.firstChild); main.insertBefore(M, L.nextSibling);
    if (disp) { disp.classList.add('fp-disp'); L.appendChild(disp); out.moved.push('display'); }
    if (zoo) { L.appendChild(zoo); out.moved.push('zoo'); }
    if (cons) { cons.classList.add('fp-cons'); M.appendChild(cons); out.moved.push('association'); }
    if (hand) { M.appendChild(hand); out.moved.push('hand'); }
    if (played) { played.classList.add('bgv-felt'); M.appendChild(played); out.moved.push('played'); }
    main.classList.add('fp-cols');
  }
  function cardSize() {
    const c = an.querySelector('.fp-disp .an-folder .an-card');
    if (c) an.style.setProperty('--fp-card', Math.round(c.getBoundingClientRect().width) + 'px');
  }

  // ---- 3: phone / tablet tabs ----
  const TABS = { zoo: ['table', 'میز و باغ‌وحش'], boards: ['assoc', 'انجمن'], players: ['players', 'بازیکنان'] };
  function tabs() {
    const bar = an.querySelector('.an-tabs');
    if (desk() || !bar || bar.querySelector('[data-fp-tab="cards"]')) return;
    const btns = [...bar.querySelectorAll('button[role="tab"]')];
    const keyOf = (b) => (/بورد/.test(b.textContent) ? 'boards' : /بازیکن/.test(b.textContent) ? 'players' : 'zoo');
    const set = (k) => { an.dataset.fpTab = k; bar.querySelectorAll('button[role="tab"]').forEach((b) => b.setAttribute('aria-selected', String(b.dataset.fpTab === k))); };
    btns.forEach((b) => { const [k, label] = TABS[keyOf(b)]; b.dataset.fpTab = k; b.textContent = label; b.addEventListener('click', () => set(k)); });
    const c = D.createElement('button');
    c.type = 'button'; c.setAttribute('role', 'tab'); c.dataset.fpTab = 'cards'; c.textContent = 'کارت‌های من';
    c.addEventListener('click', () => set('cards'));
    const pl = btns.find((b) => b.dataset.fpTab === 'players');
    bar.insertBefore(c, pl || null);
    set(TABS[keyOf(btns.find((b) => b.getAttribute('aria-selected') === 'true') || btns[0])][0]);
  }

  // ---- 4: hover card zoom as a portal ----
  let pop = null, trig = null;
  const place = () => {
    if (!pop || !trig || !placeLayer) return;
    pop.style.translate = 'none'; pop.style.transform = 'none';
    placeLayer(pop, trig, { prefer: ['inline-end', 'inline-start', 'top', 'bottom'] });
  };
  const close = () => { if (pop) pop.remove(); pop = null; };
  function sync() {
    const z = an.querySelector(':scope > .an-zoom');
    if (!z || !desk()) { close(); return; }
    close();
    pop = z.cloneNode(true);
    pop.classList.add('fp-pop'); pop.setAttribute('dir', 'rtl'); pop.setAttribute('role', 'tooltip');
    Object.assign(pop.style, { display: 'grid', position: 'fixed', inset: 'auto', left: '0', top: '0', translate: 'none', transform: 'none', zIndex: 'var(--z-pop, 55)', pointerEvents: 'none' });
    if (!trig) trig = an.querySelector('.an-card');
    if (!trig.id) trig.id = 'fp-trig-' + Math.random().toString(36).slice(2, 8);
    D.body.appendChild(pop);
    place();
    pop.querySelectorAll('img').forEach((i) => { if (!i.complete) i.addEventListener('load', place, { once: true }); });
  }

  if (!W.__fpAnBound) {
    W.__fpAnBound = true;
    D.addEventListener('mouseover', (e) => { const t = e.target.closest && e.target.closest('.tbl-screen--ark-nova .an-card, .tbl-screen--ark-nova .an-pbot'); if (t) trig = t; }, true);
    new W.MutationObserver(sync).observe(an, { childList: true });
    W.addEventListener('scroll', place, { passive: true });
    W.addEventListener('resize', () => { columns(); cardSize(); tabs(); place(); });
    new W.ResizeObserver(() => { cardSize(); place(); }).observe(an);
  }
  columns(); cardSize(); tabs();
  // test hooks for the audit and screenshots
  W.__fpOpenTip = (sel = '.fp-colM .an-handcard .an-card') => {
    const t = D.querySelector(sel); if (!t) return null;
    t.scrollIntoView({ block: 'center' });
    trig = t; t.dispatchEvent(new W.MouseEvent('mouseover', { bubbles: true, relatedTarget: D.body }));
    return new Promise((r) => setTimeout(() => r(pop && pop.getBoundingClientRect().toJSON()), 400));
  };
  W.__fpCloseTip = () => { const t = trig; if (t) t.dispatchEvent(new W.MouseEvent('mouseout', { bubbles: true, relatedTarget: D.body })); close(); };
  W.__fpTab = (k) => { const b = D.querySelector(`.an-tabs [data-fp-tab="${k}"]`); if (b) b.click(); return an.dataset.fpTab; };
  return out;
}
if (typeof window !== 'undefined') window.bgvArkNovaFitProof = bgvArkNovaFitProof;
