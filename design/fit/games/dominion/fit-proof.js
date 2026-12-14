/* Dominion proof config for d1FitProof (games/_shell/fit-proof-shell.js). Zoom selectors skip what the active tab hides. */
window.FP_CFG = window.FP_CFG || {};
window.FP_CFG.dominion = { slug: 'dominion', ready: '.dm__supply',
  zoom: '.fp-dominion:not([data-fp-tab=mine]) .dm-pile .dm-p, .dm__hand .dm-p, .dm__play .dm-p', zoomScale: 1.8,
  tabs: [{ id: 'supply', label: 'ذخیره' }, { id: 'mine', label: 'دست و دسته' }],
  zones: { supply: '.dm__supply', kingdom: '.dm-king', base: '.dm-base', counters: '.dm__row', piles: '.dm-player--me', hand: '.dm__hand', inPlay: '.dm__play' },
  cards: { supply: '.dm-pile .dm-p', hand: '.dm__hand .dm-p', inPlay: '.dm__play .dm-p' } };
