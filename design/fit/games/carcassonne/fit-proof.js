/* Carcassonne proof config for d1FitProof (games/_shell/fit-proof-shell.js). after(): under 900 px the board is fitted to the
 * tab width: column count from the grid's inline repeat(N, ...), width from .cc__map; kept current by an observer (vars only). */
window.FP_CFG = window.FP_CFG || {};
window.__bgvBoardSel = (window.__bgvBoardSel || []).concat(['.cc__grid']); /* tells audit v2.1 which element is the board */
window.FP_CFG.carcassonne = { slug: 'carcassonne', ready: '.cc__grid',
  tabs: [{ id: 'map', label: 'نقشه' }],
  zones: { surface: '.cc', board: '.cc__grid', drawn: '.cc__drawn', zoombtns: '.cc__zoom', hint: '.cc > .turn' },
  cards: { tile: '.cc-cell--tile' },
  after: function (W) {
    var D = W.document, H = D.documentElement;
    function fit() { var g = D.querySelector('.cc__grid'), map = D.querySelector('.cc__map'); if (!g || !map) return;
      var m = /repeat\((\d+)/.exec(g.style.gridTemplateColumns || ''), n = m ? +m[1] : 7, w = map.clientWidth; if (w < 50) return; /* hidden tab: keep the last value */
      H.style.setProperty('--fp-cc-cols', n); H.style.setProperty('--fp-cc-fit', Math.min(1.25, (w - 2) / (n * 64)).toFixed(3)); }
    fit();
    if (!W.__fpCcMo && W.MutationObserver) { var root = D.querySelector('.cc'); if (root) { W.__fpCcMo = new W.MutationObserver(fit); W.__fpCcMo.observe(root, { subtree: true, attributes: true, attributeFilter: ['style'] }); }
      D.addEventListener('click', function () { W.setTimeout(fit, 60); }); }
  } };
