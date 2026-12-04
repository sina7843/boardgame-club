/* Citadels proof config for d1FitProof (games/_shell/fit-proof-shell.js). Zoom selectors skip what the active tab hides. */
window.FP_CFG = window.FP_CFG || {};
(function () {
  var R = '.fp-citadels:not([data-fp-tab=mine]):not([data-fp-tab=cities]) ', M = '.fp-citadels:not([data-fp-tab=cities]) ', C = '.fp-citadels:not([data-fp-tab=mine]) ';
  window.FP_CFG.citadels = { slug: 'citadels', ready: '.ct2__cities',
    zoom: R + '.ct2-slot .ct2-ch, ' + R + '.ct2__pool .ct2-ch, ' + M + '.ct2__bar .ct2-d, ' + M + '.ct2__hand .ct2-d, ' + M + '.ct2-city--me .ct2-d, ' + C + '.ct2-city:not(.ct2-city--me) .ct2-d', zoomScale: 1.6,
    tabs: [{ id: 'round', label: 'شخصیت‌ها' }, { id: 'mine', label: 'دست و شهر من' }, { id: 'cities', label: 'شهرها' }],
    zones: { track: '.ct2__track', mine: '.ct2__mine', hand: '.ct2__hand', city: '.ct2-city--me', others: '.ct2-city:not(.ct2-city--me)' },
    cards: { chars: '.ct2__track .ct2-ch', hand: '.ct2__hand .ct2-d', cities: '.ct2-city__row .ct2-d' } };
})();
