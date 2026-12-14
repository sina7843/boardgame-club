/* Group D2 v2 fit proof (CP3), shared by all 11 games. Runs from the top page (https://boardgameverse.ir/robots.txt)
 * against the same-origin audit iframe; the site's CSP forbids inline scripts in the iframe, so everything here is
 * called from the top page: gdFitProof(iframeWindow, cssText, cfg). Needs window.bgvPlaceLayer (TM chunk 08b-place).
 * Per game only the CSS and a config object differ (games/<slug>/config.js): no per-game JS.
 *  A. shell: merged top bar (dock = status + clock + tutorial buttons overlaid in the game bar's free middle, like TM),
 *     tutorial card moved to the top of the rail and collapsed to its title + «بیشتر ▾», rail sticky only when it fits;
 *  B. hover: card previews in a portal on <body>, position fixed, --z-pop, bgvPlaceLayer + translate:none + __fixLeft;
 *  C. config-driven DOM moves (BGA zone order across containers), board tagging for the audit, phone tabs.
 * ES5 style (no template strings), each part <= 3 KB so it pastes in one go. */
window.__fixLeft = window.__fixLeft || function (el, want) { el.style.left = want + 'px'; var dx = el.getBoundingClientRect().left - want; if (Math.abs(dx) > 0.5) el.style.left = (want - dx) + 'px'; };
window.__gdA = function (W, D, H) {
  function barBox() {
    var gb = D.querySelector('.bgv-gamebar'); if (!gb) return;
    var g = gb.getBoundingClientRect(), rtl = W.getComputedStyle(H).direction === 'rtl';
    var title = gb.querySelector('.bgv-gamebar__title'), back = gb.querySelector(':scope > .bgv-btn'), acts = gb.querySelector('.bgv-gamebar__actions');
    var tw = 0; if (title) Array.from(title.children).forEach(function (c) { var r = D.createRange(); r.selectNodeContents(c); tw = Math.max(tw, r.getBoundingClientRect().width); });
    var bw = back ? back.getBoundingClientRect().width + 12 : 0;
    var s = rtl ? g.right - bw - tw - 20 : g.left + bw + tw + 20;
    var e = acts ? (rtl ? acts.getBoundingClientRect().right + 12 : acts.getBoundingClientRect().left - 12) : (rtl ? g.left : g.right);
    H.style.setProperty('--fp-bar-t', g.top + 'px'); H.style.setProperty('--fp-bar-h', g.height + 'px');
    H.style.setProperty('--fp-bar-s', (rtl ? W.innerWidth - s : s) + 'px'); H.style.setProperty('--fp-bar-e', (rtl ? e : W.innerWidth - e) + 'px');
  }
  function railSticky() {
    var r = D.querySelector('.tbl-rail'), t = D.querySelector('.tbl-top'); if (!r) return;
    H.classList.remove('fp-rail-sticky');
    var top = t ? t.getBoundingClientRect().height + 12 : 72;
    if (W.innerWidth >= 900 && r.scrollHeight + top + 12 <= W.innerHeight) H.classList.add('fp-rail-sticky');
  }
  function tutorial() {
    var c = D.querySelector('.tbl-tutorial'), r = D.querySelector('.tbl-rail'); if (!c || !r) return;
    if (W.innerWidth >= 900 && c.parentElement !== r) r.appendChild(c); /* foot of the rail (SH5) */
    c.setAttribute('data-scroll-ok', '');
    if (!c.querySelector('.fp-tut-more')) {
      var b = D.createElement('button'); b.type = 'button'; b.className = 'fp-tut-more'; b.textContent = 'بیشتر ▾'; b.setAttribute('aria-expanded', 'false');
      b.onclick = function () { var o = c.classList.toggle('fp-tut-open'); b.setAttribute('aria-expanded', o ? 'true' : 'false'); b.textContent = o ? 'کمتر ▴' : 'بیشتر ▾'; railSticky(); };
      c.appendChild(b);
    }
  }
  return { barBox: barBox, railSticky: railSticky, tutorial: tutorial };
};
//--chunk--
window.__gdB = function (W, D, cfg) {
  if (!W.bgvPlaceLayer) W.bgvPlaceLayer = window.bgvPlaceLayer;
  var pop = null, cur = null;
  function hide() { if (pop) pop.remove(); pop = null; cur = null; }
  function show(t) {
    hide(); cur = t; pop = D.createElement('div'); pop.className = 'gd-pop'; pop.setAttribute('role', 'tooltip'); pop.dataset.layer = 'hover';
    var img = cfg.zoomClone ? null : (t.tagName === 'IMG' ? t : t.querySelector('img'));
    var c = img ? img.cloneNode(true) : t.cloneNode(true); c.removeAttribute('width'); c.removeAttribute('height'); c.classList.add('gd-pop__c');
    pop.style.setProperty('--zoom-w', (cfg.zoomW || 320) + 'px'); pop.appendChild(c);
    var cap = t.getAttribute('aria-label') || (img && img.alt); if (cap) { var p = D.createElement('p'); p.className = 'gd-pop__cap'; p.textContent = cap; pop.appendChild(p); }
    D.body.appendChild(pop);
    var go = function () { if (pop) W.bgvPlaceLayer(pop, t, { prefer: ['inline-end', 'inline-start', 'top', 'bottom'] }); };
    var place0 = W.bgvPlaceLayer;
    if (!W.__gdPlaceWrapped) { W.bgvPlaceLayer = function (l, tr, o) { l.style.translate = 'none'; l.style.transform = 'none'; var r = place0(l, tr, o); window.__fixLeft.call(null, l, Math.round(r.x)); return r; }; W.__gdPlaceWrapped = true; }
    go(); pop.querySelectorAll('img').forEach(function (i) { if (!i.complete) i.addEventListener('load', go); });
    if (W.ResizeObserver) new W.ResizeObserver(go).observe(pop);
  }
  if (cfg.hover) {
    D.addEventListener('pointerover', function (e) { var t = e.target.closest(cfg.hover); if (t && t !== cur) show(t); else if (!t && cur) hide(); });
    D.addEventListener('focusin', function (e) { var t = e.target.closest(cfg.hover); if (t) show(t); });
    W.addEventListener('scroll', hide, { passive: true });
  }
  return { show: show, hide: hide };
};
//--chunk--
window.__gdC = function (W, D, H, cfg) {
  function moves() { (cfg.moves || []).forEach(function (m) { var el = D.querySelector(m[0]), to = D.querySelector(m[1]); if (el && to && el.parentElement !== to) { if (m[2] === 'first') to.insertBefore(el, to.firstChild); else to.appendChild(el); } }); }
  function tag() { if (cfg.board) D.querySelectorAll(cfg.board).forEach(function (b) { b.setAttribute('data-fit-board', ''); }); }
  function tabs() {
    if (!cfg.tabs || W.innerWidth >= 900) return; var top = D.querySelector('.tbl-top'); if (!top || D.querySelector('.fp-tabs')) return;
    var bar = D.createElement('div'); bar.className = 'fp-tabs'; bar.setAttribute('role', 'tablist');
    cfg.tabs.forEach(function (t, i) { var b = D.createElement('button'); b.type = 'button'; b.setAttribute('role', 'tab'); b.textContent = t[0]; b.onclick = function () { pick(i); }; bar.appendChild(b); });
    top.appendChild(bar);
    function pick(k) {
      Array.from(bar.children).forEach(function (b, i) { b.setAttribute('aria-selected', i === k ? 'true' : 'false'); });
      var show = cfg.tabs[k][1]; var all = {}; cfg.tabs.forEach(function (t) { t[1].forEach(function (s) { all[s] = 1; }); });
      Object.keys(all).forEach(function (s) { D.querySelectorAll(s).forEach(function (e) { e.classList.toggle('fp-tab-off', show.indexOf(s) < 0); }); });
      W.scrollTo(0, 0);
    }
    W.__gdTab = pick; pick(0);
  }
  return { moves: moves, tag: tag, tabs: tabs };
};
window.gdFitProof = function (W, css, cfg) {
  var D = W.document, H = D.documentElement;
  var st = D.getElementById('fp-gd'); if (!st) { st = D.createElement('style'); st.id = 'fp-gd'; D.head.appendChild(st); } st.textContent = css;
  H.classList.add('fp-gd', 'fp-' + cfg.slug);
  var a = window.__gdA(W, D, H), c = window.__gdC(W, D, H, cfg);
  c.moves(); c.tag(); a.tutorial(); c.tabs(); a.barBox(); a.railSticky();
  var b = window.__gdB(W, D, cfg);
  var t = 0; var re = function () { clearTimeout(t); t = setTimeout(function () { c.moves(); c.tag(); a.barBox(); a.railSticky(); }, 120); };
  W.addEventListener('resize', re); if (W.ResizeObserver) new W.ResizeObserver(re).observe(D.body);
  W.__gdFitProof = { show: b.show, hide: b.hide, a: a, c: c };
  return 'fp ' + cfg.slug;
};
