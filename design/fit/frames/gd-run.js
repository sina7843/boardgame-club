/* CP3 runner for group D2 (paste after TM generic chunks 01..08b, gd-proof, the game's CSS and config).
 * __gdRun(slug, w, h, after) -> compact summary; full results in window.__GD[slug][key]. Rule 2: page scroll allowed;
 * any component scrolling inside itself (except the log feed) FAILS; boards must be whole once scrolled to; a run that
 * finds none of the configured board / cards / zones FAILS (the audit must be able to fail). */
window.__GD = window.__GD || {};
window.__gdReady = async function (f, sel, timeout) {
  timeout = timeout || 30000; var t0 = Date.now(), at = 0, last = '';
  while (Date.now() - t0 < timeout) {
    try { var d = f.contentDocument;
      if (d && d.readyState === 'complete' && d.querySelector('.tbl-stage')) { at = at || Date.now();
        var ok = Array.from(d.images).every(function (i) { return i.complete; }), b = sel && d.querySelector(sel), r = b && b.getBoundingClientRect(), sig = r ? Math.round(r.width) + 'x' + Math.round(r.height) : '';
        if (ok && r && r.width > 40 && sig === last) { await __wait(600); return true; }
        if (ok && !b && Date.now() - at > 4000) return true; last = sig; } } catch (e) {}
    await __wait(400); }
  return false;
};
window.__gdAudit = function (W, cfg) {
  var D = W.document, src = cfg.hoverSrc ? Array.from(D.querySelectorAll(cfg.hoverSrc)) : [];
  src.forEach(function (z) { z.dataset.fpHide = z.style.display; z.style.display = 'none'; });
  var still = D.createElement('style'); still.textContent = '*,*::before,*::after{animation:none !important;transition:none !important}'; D.head.appendChild(still); /* measure the resting layout (tutorial hint pulses) */
  var r = bgvFitAuditInstall(W)(); still.remove(); src.forEach(function (z) { z.style.display = z.dataset.fpHide || ''; }); return r;
};
window.__gdQ = function (W, D, s) { var e = D.querySelector(s); if (!e) return null; var x = e.getBoundingClientRect(); return x.width ? [x.left, x.top + W.scrollY, x.width, x.height].map(Math.round) : null; };
window.__gdCw = function (D, s) { var e = Array.from(D.querySelectorAll(s)).filter(function (x) { return x.getBoundingClientRect().width > 0; }); return e.length ? e.length + '@' + Math.round(e[0].getBoundingClientRect().width) + 'x' + Math.round(e[0].getBoundingClientRect().height) : null; };
//--chunk--
window.__gdCollect = async function (cfg, W, D, after, ok, tab) {
  W.scrollTo(0, 0); await __wait(150); var r = __gdAudit(W, cfg);
  var q = function (x) { return __gdQ(W, D, x); }, cw = function (x) { return __gdCw(D, x); };
  var zones = {}, cards = {}, missing = [];
  Object.keys(cfg.zones || {}).forEach(function (k) { zones[k] = q(cfg.zones[k]); });
  Object.keys(cfg.cards || {}).forEach(function (k) { cards[k] = cw(cfg.cards[k]); if ((cfg.need || []).indexOf(k) >= 0 && !cards[k] && !tab) missing.push(k); });
  var pv = D.querySelector('.gd-pop'), portal = null;
  if (pv) { var p = pv.getBoundingClientRect(); portal = { rect: [p.left, p.top, p.width, p.height].map(Math.round), side: pv.dataset.side, translate: W.getComputedStyle(pv).translate, onBody: pv.parentElement === D.body }; }
  var bs = null, b = cfg.board && !(cfg.boardDesk && W.innerWidth < 900) && Array.from(D.querySelectorAll(cfg.board)).filter(function (x) { return x.getBoundingClientRect().width > 0; })[0];
  if (b) { var hh = (D.querySelector('.tbl-top') || D.body).getBoundingClientRect().height + 16; W.scrollTo(0, Math.max(0, b.getBoundingClientRect().top + W.scrollY - Math.min(hh, 200))); await __wait(400); var r2 = __gdAudit(W, cfg); bs = r2.boards && r2.boards[0] || null; W.scrollTo(0, 0); await __wait(200); }
  else if (cfg.board && !tab) missing.push('board');
  var inner = r.scroll.inner.filter(function (s) { return !(cfg.logRx ? new RegExp(cfg.logRx) : /log|tbl-moves/).test(s.el); });
  var o = { vp: W.innerWidth + 'x' + W.innerHeight, tab: tab || null, after: !!after, ready: ok, page: [D.scrollingElement.scrollWidth, D.scrollingElement.scrollHeight], zones: zones, cards: cards, missing: missing, portal: portal,
    railSticky: D.documentElement.classList.contains('fp-rail-sticky'), tabsVisible: (function () { var t = D.querySelector('.fp-tabs'); if (!t) return null; W.scrollTo(0, D.scrollingElement.scrollHeight); var x = t.getBoundingClientRect(); W.scrollTo(0, 0); return x.top >= 0 && x.bottom <= W.innerHeight; })(),
    rule2: { noInnerScroll: inner.length === 0, innerScrollers: inner.slice(0, 6), boardWhole: !b || !!(bs && bs.visibleFrac >= 0.99 && bs.obstructed <= 0.01), noCovered: r.coveredN === 0, noClipped: r.clippedN === 0, noOverlap: r.overlapN === 0 && r.zoneOverlap.length === 0, noHorizontal: r.scroll.pageH <= 1 && r.horiz.offX === 0, hoverOnTop: r.layerBadN === 0, noOffBoard: r.offBoardN === 0, found: missing.length === 0 },
    detail: { covered: r.covered.slice(0, 3), clipped: r.clipped.slice(0, 3), overlap: r.overlap.slice(0, 3), zoneOverlap: r.zoneOverlap.slice(0, 3), offX: r.horiz.samples, layerBad: r.layerBad.slice(0, 2), board: bs && { rect: bs.rect, vis: bs.visibleFrac, obstructed: bs.obstructed, by: bs.obstructedBy } } };
  o.rule2.pass = Object.keys(o.rule2).every(function (k) { return k === 'innerScrollers' || o.rule2[k] === true; });
  return o;
};
//--chunk--
window.__gdRun = async function (slug, w, h, after) {
  var cfg = window.__GD_CFG[slug]; window.__GD[slug] = window.__GD[slug] || {};
  var gap = 2500 - (Date.now() - (window.__lastRun || 0)); if (gap > 0) await __wait(gap); window.__lastRun = Date.now();
  var f = await __frame(cfg.path, w, h); var ok = await __gdReady(f, cfg.board); var W = f.contentWindow, D = W.document;
  if (after) { gdFitProof(W, window.__FPCSS, cfg); await __wait(1200); W.scrollTo(0, 0); await __wait(400); var hc = cfg.hover && Array.from(D.querySelectorAll(cfg.hover)).filter(function (x) { return x.getBoundingClientRect().width > 0; })[0]; if (hc && w >= 900) { W.__gdFitProof.show(hc); await __wait(400); } }
  var res = [];
  if (after && w < 900 && cfg.tabs && W.__gdTab) { for (var i = 0; i < cfg.tabs.length; i++) { W.__gdTab(i); await __wait(900); res.push(await __gdCollect(cfg, W, D, after, ok, cfg.tabs[i][0])); } }
  else res.push(await __gdCollect(cfg, W, D, after, ok, null));
  res.forEach(function (o) { window.__GD[slug][(after ? 'after-' : 'before-') + w + 'x' + h + (o.tab ? '-' + o.tab : '')] = o; });
  return res.map(function (o) { var bad = Object.keys(o.rule2).filter(function (k) { return k !== 'innerScrollers' && k !== 'pass' && o.rule2[k] !== true; }); return (after ? 'after ' : 'before ') + o.vp + (o.tab ? ' [' + o.tab + ']' : '') + ' page ' + o.page[1] + ' cards ' + JSON.stringify(o.cards) + ' sticky ' + o.railSticky + (o.portal ? ' pop ' + o.portal.side : '') + ' => ' + (o.rule2.pass ? 'PASS' : 'FAIL ' + bad.join(',') + (o.missing.length ? ' missing:' + o.missing : '') + (o.rule2.innerScrollers.length ? ' inner:' + o.rule2.innerScrollers.map(function (s) { return s.el; }).join('|') : '')); }).join('\n');
};
window.__gdAll = async function (slug) {
  var S = [[2560, 1215], [1920, 1080], [1440, 900]], out = [];
  for (var i = 0; i < S.length; i++) { out.push(await __gdRun(slug, S[i][0], S[i][1], false)); out.push(await __gdRun(slug, S[i][0], S[i][1], true)); }
  out.push(await __gdRun(slug, 768, 1024, true)); out.push(await __gdRun(slug, 390, 844, true));
  var f = document.getElementById('__fitf'); if (f) f.remove();
  return out.join('\n');
};
