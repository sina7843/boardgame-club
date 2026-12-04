/* Group D1 v2 shell proof (ES5; each top-level statement stays under 3 KB so the live run can paste it in pieces, no eval).
 * d1FitProof(W, css, cfg):
 *  1. html.fp-d1 + html.fp-<slug>, the CSS (shell + game) in one <style>.
 *  2. Merged bar: measures the game bar's free middle (after the title text, before the actions) -> --fp-bar-* for the dock.
 *  3. Tutorial card: a proof-owned clone of .tbl-tutorial appended to the rail (CSS order -1), collapsed to the title +
 *     «بیشتر ▾»; a MutationObserver keeps the text in sync. React keeps owning the original (hidden), nothing React owns moves.
 *  4. Rail sticky only when it fits the viewport (.fp-sticky).
 *  5. Hover (S1): cfg.zoom selector -> a clone of the card in a portal on <body>, placed with bgvPlaceLayer; translate AND
 *     transform reset; re-placed on image load, ResizeObserver, scroll and resize; RTL left fix (__fixLeft).
 *  6. < 900: a tab bar (cfg.tabs) under the bar; html[data-fp-tab] drives the game CSS. «بازیکنان» = rail + log.
 *  cfg = { slug, zoom: 'selector', zoomScale: 2, tabs: [{id, label}], after: function (W, out) {} } */
window.__fixLeft = function (el, want) { el.style.left = want + 'px'; var dx = el.getBoundingClientRect().left - want; if (Math.abs(dx) > 0.5) el.style.left = (want - dx) + 'px'; };
window.__D1 = window.__D1 || {};
__D1.bar = function (W) {
  var D = W.document, H = D.documentElement, gb = D.querySelector('.tbl-top .bgv-gamebar'), dock = D.querySelector('.tbl-dock'); if (!gb || !dock || W.innerWidth < 900) return;
  var r = gb.getBoundingClientRect(), name = D.querySelector('.tbl-top .bgv-gamebar__name'), act = D.querySelector('.tbl-top .bgv-gamebar__actions');
  var txt = name ? name.firstElementChild : null, last = name ? (name.lastElementChild || txt) : null, ar = act ? act.getBoundingClientRect() : r;
  var rtl = W.getComputedStyle(H).direction === 'rtl', start, end;
  if (rtl) { var tl = Math.min(txt ? txt.getBoundingClientRect().left : r.right, last ? last.getBoundingClientRect().left : r.right); start = r.right - tl + 16; end = ar.right - r.left + 12; }
  else { var tr = Math.max(txt ? txt.getBoundingClientRect().right : r.left, last ? last.getBoundingClientRect().right : r.left); start = tr - r.left + 16; end = r.right - ar.left + 12; }
  H.style.setProperty('--fp-bar-t', r.top + 'px'); H.style.setProperty('--fp-bar-h', r.height + 'px');
  H.style.setProperty('--fp-bar-s', (rtl ? W.innerWidth - r.right + start : r.left + start) + 'px');
  H.style.setProperty('--fp-bar-e', (rtl ? r.left + end : W.innerWidth - r.right + end) + 'px');
};
__D1.tut = function (W, out) {
  var D = W.document, src = D.querySelector('.tbl-dock .tbl-tutorial'), rail = D.querySelector('.tbl-rail'), card = D.querySelector('.fp-tut');
  if (!src || !rail) { if (card) card.remove(); return; }
  if (!card) { card = D.createElement('section'); card.className = 'fp-tut'; card.setAttribute('aria-label', 'آموزش');
    card.innerHTML = '<div class="fp-tut__h"><span aria-hidden="true">🎓</span><b></b><button type="button">بیشتر ▾</button></div><div class="fp-tut__b"></div>';
    card.querySelector('button').addEventListener('click', function () { card.classList.toggle('is-open'); this.textContent = card.classList.contains('is-open') ? 'کمتر ▴' : 'بیشتر ▾'; __D1.sticky(W); });
    if (W.innerWidth < 900) { var felt = D.querySelector('.tbl-felt'); felt.parentNode.insertBefore(card, felt); } else rail.appendChild(card); }
  var b = src.querySelector('b'); card.querySelector('.fp-tut__h b').textContent = b ? b.textContent : 'آموزش';
  var body = card.querySelector('.fp-tut__b'); body.innerHTML = '';
  [].slice.call(src.querySelectorAll('p')).forEach(function (p) { var c = D.createElement('p'); c.textContent = p.textContent; body.appendChild(c); });
};
__D1.sticky = function (W) { var rail = W.document.querySelector('.tbl-rail'); if (!rail) return; rail.classList.remove('fp-sticky'); if (W.innerWidth >= 900 && rail.getBoundingClientRect().height <= W.innerHeight - 96) rail.classList.add('fp-sticky'); };
__D1.tabs = function (W, cfg, out) {
  var D = W.document, H = D.documentElement; if (W.innerWidth >= 900 || !cfg.tabs) { delete H.dataset.fpTab; return; } var t = D.querySelector('.fp-tabs'); /* tab-aware selectors must not stick after a phone-to-desktop resize */
  if (!t) { t = D.createElement('nav'); t.className = 'fp-tabs'; t.setAttribute('role', 'tablist');
    cfg.tabs.concat([{ id: 'players', label: 'بازیکنان' }]).forEach(function (x) { var b = D.createElement('button'); b.type = 'button'; b.setAttribute('role', 'tab'); b.dataset.tab = x.id; b.textContent = x.label;
      b.addEventListener('click', function () { out.tab(x.id); }); t.appendChild(b); });
    var top = D.querySelector('.tbl-top'); top.parentNode.insertBefore(t, top.nextSibling); H.style.setProperty('--fp-top-h', top.getBoundingClientRect().height + 'px'); }
  out.tab(H.dataset.fpTab || cfg.tabs[0].id);
};
__D1.hover = function (W, cfg, out) {
  var D = W.document, layer = null, cur = null, ro = null, place = W.bgvPlaceLayer || window.bgvPlaceLayer;
  function hide() { if (layer) layer.remove(); if (ro) ro.disconnect(); layer = null; cur = null; }
  function put() { if (!layer || !cur || !place) return; layer.style.translate = 'none'; layer.style.transform = 'none'; var r = place(layer, cur, { prefer: ['top', 'inline-end', 'inline-start', 'bottom'] }); __fixLeft(layer, Math.round(r.x)); }
  function show(el) {
    hide(); cur = el; if (!el.id) el.id = 'fp-z-' + Math.random().toString(36).slice(2, 8);
    layer = D.createElement('div'); layer.className = 'fp-pop'; layer.setAttribute('role', 'tooltip');
    var c = el.cloneNode(true), r = el.getBoundingClientRect(), k = cfg.zoomScale || 2; c.removeAttribute('id');
    c.style.cssText = 'inline-size:' + Math.round(r.width * k) + 'px;block-size:' + Math.round(r.height * k) + 'px;max-inline-size:none;translate:none;transform:none;font-size:' + (k * 100) + '%';
    layer.appendChild(c); D.body.appendChild(layer); put();
    [].slice.call(layer.querySelectorAll('img')).forEach(function (i) { i.addEventListener('load', put); });
    if (W.ResizeObserver) { ro = new W.ResizeObserver(put); ro.observe(layer); }
  }
  out.show = show; out.hide = hide; out.put = put;
  if (cfg.zoom && !W.__fpZoomBound) { W.__fpZoomBound = 1;
    D.addEventListener('pointerover', function (e) { var t = e.target.closest && e.target.closest(cfg.zoom); if (t && t !== cur) show(t); });
    D.addEventListener('pointerout', function (e) { if (cur && !cur.contains(e.relatedTarget)) hide(); });
    W.addEventListener('scroll', function () { put(); }, { passive: true }); }
};
window.d1FitProof = function (W, css, cfg) {
  var D = W.document, H = D.documentElement; cfg = cfg || {};
  H.classList.add('fp-d1'); if (cfg.slug) H.classList.add('fp-' + cfg.slug);
  var st = D.getElementById('__fitcss'); if (!st) { st = D.createElement('style'); st.id = '__fitcss'; D.head.appendChild(st); } st.textContent = css || '';
  var out = { ok: true };
  out.tab = function (id) { H.dataset.fpTab = id; [].slice.call(D.querySelectorAll('.fp-tabs button')).forEach(function (b) { b.classList.toggle('is-on', b.dataset.tab === id); b.setAttribute('aria-selected', b.dataset.tab === id); }); W.scrollTo(0, 0); };
  __D1.hover(W, cfg, out);
  function all() { __D1.bar(W); __D1.tut(W, out); __D1.tabs(W, cfg, out); if (cfg.after) cfg.after(W, out); __D1.sticky(W); }
  all(); W.addEventListener('resize', all);
  if (W.MutationObserver && !W.__fpMo) { var src = D.querySelector('.tbl-dock'); if (src) { W.__fpMo = new W.MutationObserver(function () { __D1.tut(W, out); __D1.bar(W); }); W.__fpMo.observe(src, { subtree: true, childList: true, characterData: true }); } }
  if (D.fonts && D.fonts.ready) D.fonts.ready.then(all);
  W.__d1FitProof = out; return out;
};
