/* El Dorado proof config for d1FitProof (games/_shell/fit-proof-shell.js). Zoom selectors skip what the active tab hides. */
window.FP_CFG = window.FP_CFG || {};
window.FP_CFG['el-dorado'] = { slug: 'el-dorado', ready: '.ed-board',
  zoom: '.fp-el-dorado:not([data-fp-tab=map]):not([data-fp-tab=market]) .ed-hand .ed-card, .fp-el-dorado:not([data-fp-tab=map]):not([data-fp-tab=mine]) .ed-market .ed-card', zoomScale: 1.8,
  tabs: [{ id: 'map', label: 'نقشه' }, { id: 'market', label: 'بازار' }, { id: 'mine', label: 'دست من' }],
  zones: { map: '.ed-board', market: '.ed-market', mine: '.ed-me', hand: '.ed-hand' },
  cards: { market: '.ed-market .ed-card', hand: '.ed-hand .ed-card' } };
