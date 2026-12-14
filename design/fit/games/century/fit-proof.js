/* Century proof config for d1FitProof (games/_shell/fit-proof-shell.js). */
window.FP_CFG = window.FP_CFG || {};
window.FP_CFG.century = { slug: 'century', ready: '.ct__market', zoom: '.fp-century:not([data-fp-tab=mine]) .ct-slot > .ct-order, .fp-century:not([data-fp-tab=mine]) .ct__market .ct-card, .ct__hand .ct-card, .ct__played .ct-card', zoomScale: 1.8,
  tabs: [{ id: 'market', label: 'بازار' }, { id: 'mine', label: 'کاروان و دست' }],
  zones: { orders: '.ct__orders', market: '.ct__market', caravan: '.ct-pl--me', hand: '.ct__me' },
  cards: { orders: '.ct__orders .ct-order', market: '.ct__market .ct-card', hand: '.ct__hand .ct-card, .ct__played .ct-card' } };
