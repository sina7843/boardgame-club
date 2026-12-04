/* Heat proof config for d1FitProof (games/_shell/fit-proof-shell.js). The circuit is a ZoomBoard (.zb__viewport is the
 * audit's board); hand cards are read at 225×363, so there is no hover zoom (none in the CP2 target either). */
window.FP_CFG = window.FP_CFG || {};
window.FP_CFG.heat = { slug: 'heat', ready: '.ht-track',
  tabs: [{ id: 'track', label: 'مسیر' }, { id: 'mine', label: 'داشبورد من' }, { id: 'rivals', label: 'رقیب‌ها' }],
  zones: { surface: '.ht', facts: '.ht__bar', order: '.ht__racers', circuit: '.ht__board .zb__viewport', dash: '.ht__cockpit', hand: '.ht__hand', hint: '.ht > .turn' },
  cards: { hand: '.ht__hand .ht-slot', racer: '.ht-racer' } };
