/* Terraforming Mars v2 fit proof (CP3): the parts CSS cannot do on the live DOM. Runs from the top page against the
 * same-origin audit iframe (the site's CSP is script-src 'self': no inline scripts or eval inside the iframe):
 * tmFitProof(iframeWindow, cssText). Needs window.bgvPlaceLayer (audit/hover-place.js).
 *  1. merged top bar: measures the game bar's free middle and writes --fp-bar-* (re-measured on resize / mutation);
 *     shortens the status sentence to its first clause (code: the rest goes to an (i), REPORT C1b);
 *  2. 900-1699: «بیشتر ▾» menu for milestone / award / conversions (proxy buttons click the real ones; REPORT C1c);
 *  3. S1: every card preview is cloned into a portal on <body>, position fixed, --z-pop, placed by bgvPlaceLayer
 *     (translate: none and transform: none reset; re-placed on image load, ResizeObserver and window resize; REPORT C2).
 * Written as three small functions so each fits one Claude-in-Chrome paste (live-chunks/). ES5-style, no template strings. */
window.__FPa = function (W, D, H) {
  function barBox() {
    var gb = D.querySelector('.bgv-gamebar'); if (!gb) return;
    var g = gb.getBoundingClientRect();
    var title = gb.querySelector('.bgv-gamebar__title'), back = gb.querySelector(':scope > .bgv-btn'), acts = gb.querySelector('.bgv-gamebar__actions');
    var tw = 0; if (title) Array.from(title.children).forEach(function (c) { var r = D.createRange(); r.selectNodeContents(c); tw = Math.max(tw, r.getBoundingClientRect().width); });
    var rtl = W.getComputedStyle(H).direction === 'rtl';
    var bw = back ? back.getBoundingClientRect().width + 12 : 0;
    var startEdge = rtl ? g.right - bw - tw - 20 : g.left + bw + tw + 20;
    var endEdge = acts ? (rtl ? acts.getBoundingClientRect().right + 12 : acts.getBoundingClientRect().left - 12) : (rtl ? g.left : g.right);
    H.style.setProperty('--fp-bar-t', g.top + 'px'); H.style.setProperty('--fp-bar-h', g.height + 'px');
    H.style.setProperty('--fp-bar-s', (rtl ? W.innerWidth - startEdge : startEdge) + 'px');
    // 900-1699: leave room at the bar's end for «بیشتر ▾» (placed just before «پاس»), so it never covers the game-bar icons
    var moreRoom = W.innerWidth >= 900 && W.innerWidth < 1700 ? 86 : 0;
    H.style.setProperty('--fp-bar-e', (rtl ? endEdge : W.innerWidth - endEdge) + moreRoom + 'px');
  }
  function shortStatus() {
    var t = D.querySelector('.tm-bar__text'); if (!t) return;
    t.childNodes.forEach(function (n) { if (n.nodeType === 3 && /\.\s/.test(n.nodeValue)) n.nodeValue = n.nodeValue.replace(/\.\s[\s\S]*$/, '.'); });
  }
  return { barBox: barBox, shortStatus: shortStatus };
};
window.__FPb = function (W, D) {
  var st = { more: null };
  // «نقطهٔ عطف» (ه + U+0654 or ۀ) and «تأمین جایزه»
  var RX = new RegExp('نقط(هٔ|ۀ) عطف|تأمین جایزه');
  return function moreMenu() {
    var bar = D.querySelector('.tm-bar'); if (!bar) return;
    var btns = Array.from(bar.querySelectorAll('button'));
    btns.forEach(function (b) { if (RX.test(b.textContent) || /convert(Heat|Plants)/.test(b.dataset.act || '')) b.setAttribute('data-fp-more', ''); });
    var narrow = W.innerWidth >= 900 && W.innerWidth < 1700;
    if (!narrow) { if (st.more) st.more.remove(); st.more = null; return; }
    var pass = btns.find(function (b) { return b.dataset.act === 'pass'; }); if (!pass) return;
    if (!st.more) {
      var m = D.createElement('span'); m.className = 'fp-more'; st.more = m;
      m.innerHTML = '<button class="bgv-btn bgv-btn--secondary bgv-btn--sm" type="button" aria-haspopup="menu" aria-expanded="false">بیشتر ▾</button><span class="fp-more__menu" role="menu" hidden></span>';
      D.body.appendChild(m);
      var tog = m.children[0], menu = m.children[1];
      tog.addEventListener('click', function () {
        var open = menu.hidden; menu.hidden = !open; tog.setAttribute('aria-expanded', String(open));
        if (open) menu.replaceChildren.apply(menu, Array.from(D.querySelectorAll('.tm-bar [data-fp-more]')).map(function (b) {
          var p = b.cloneNode(true); p.removeAttribute('data-fp-more'); p.setAttribute('role', 'menuitem');
          p.addEventListener('click', function () { menu.hidden = true; tog.setAttribute('aria-expanded', 'false'); b.click(); }); return p;
        }));
      });
    }
    var r = pass.getBoundingClientRect(), t2 = st.more.firstElementChild;
    st.more.style.top = (r.top + (r.height - 36) / 2) + 'px';
    __fixLeft(st.more, r.left - t2.getBoundingClientRect().width - 8);
  };
};
/* RTL pages put the vertical scrollbar on the LEFT, so position:fixed `left` is measured from x = scrollbar width
 * while getBoundingClientRect() is not (15 px off in Chrome). Set left, measure, correct. Used for «بیشتر» and S1. */
window.__fixLeft = function (el, want) { el.style.left = want + 'px'; var dx = el.getBoundingClientRect().left - want; if (Math.abs(dx) > 0.5) el.style.left = (want - dx) + 'px'; };
if (window.bgvPlaceLayer && !window.__place0) {
  window.__place0 = window.bgvPlaceLayer;
  window.bgvPlaceLayer = function (layer, trigger, opts) { var r = window.__place0(layer, trigger, opts); __fixLeft(layer, Math.round(r.x)); return r; };
}
window.tmFitProof = function (W, css) {
  var D = W.document, H = D.documentElement; H.classList.add('fp-tm');
  if (css && !D.getElementById('__fitcss')) { var s = D.createElement('style'); s.id = '__fitcss'; s.textContent = css; D.head.appendChild(s); }
  var place = window.bgvPlaceLayer, A = __FPa(W, D, H), moreMenu = __FPb(W, D);
  var cur = null, layer = null, ro = null;
  function hide() { if (layer) layer.remove(); if (ro) ro.disconnect(); layer = null; cur = null; }
  function show(card) {
    var z = card.querySelector(':scope > .tm-zoom'); if (!z || !place) return;
    hide(); cur = card;
    if (!card.id) card.id = 'fp-card-' + (card.dataset.id || Math.random().toString(36).slice(2));
    layer = z.cloneNode(true); layer.className = 'tm-zoom is-portal'; layer.removeAttribute('aria-hidden'); layer.setAttribute('role', 'tooltip');
    layer.style.translate = 'none'; layer.style.transform = 'none'; D.body.appendChild(layer);
    var go = function () { if (layer && cur) { layer.style.translate = 'none'; place(layer, cur); } };
    go();
    layer.querySelectorAll('img').forEach(function (i) { if (!i.complete) i.addEventListener('load', go, { once: true }); });
    ro = new W.ResizeObserver(go); ro.observe(layer);
  }
  D.addEventListener('pointerover', function (e) { var c = e.target.closest && e.target.closest('.tm-card'); if (c && c !== cur) show(c); });
  D.addEventListener('pointerout', function (e) { if (cur && !cur.contains(e.relatedTarget)) hide(); });
  D.addEventListener('focusin', function (e) { var c = e.target.closest && e.target.closest('.tm-card'); if (c) show(c); });
  D.addEventListener('focusout', function () { hide(); });
  W.addEventListener('scroll', function () { hide(); }, { passive: true });
  var all = function () { A.shortStatus(); A.barBox(); moreMenu(); if (cur && layer) place(layer, cur); };
  all(); W.addEventListener('resize', all);
  // the shell clock ticks every second: throttle to one pass per frame
  var queued = false;
  new W.MutationObserver(function () { if (queued) return; queued = true; W.requestAnimationFrame(function () { queued = false; all(); }); })
    .observe(D.querySelector('.tbl-screen') || D.body, { childList: true, subtree: true, characterData: true });
  W.__tmFitProof = { all: all, show: show, hide: hide };
  return 'tm fit proof on';
};
