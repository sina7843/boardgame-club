/* Catan proof config for d1FitProof (games/_shell/fit-proof-shell.js). */
window.FP_CFG = window.FP_CFG || {};
window.FP_CFG.catan = { slug: 'catan', ready: '.ct-board', zoom: '.ct-hand .ct-card, .ct-hand .ct-dev', zoomScale: 1.8,
  tabs: [{ id: 'map', label: 'نقشه' }, { id: 'hand', label: 'دست من' }],
  zones: { surface: '.ct', island: '.ct-board-wrap', hand: '.ct-hand', costs: '.ct-costcard', dice: '.ct-dice', deck: '.ct-deck' },
  cards: { hand: '.ct-hand .ct-card', dev: '.ct-hand .ct-dev' } };
