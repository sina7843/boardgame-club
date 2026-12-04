/* Cryptid proof config for d1FitProof (games/_shell/fit-proof-shell.js). The map is a ZoomBoard (.zb__viewport is the
 * audit's board); no hover zoom in the CP2 target. */
window.FP_CFG = window.FP_CFG || {};
window.FP_CFG.cryptid = { slug: 'cryptid', ready: '.cr-board',
  tabs: [{ id: 'map', label: 'نقشه' }, { id: 'clue', label: 'سرنخ و یادداشت' }],
  zones: { surface: '.cr', clue: '.cr-clue', legend: '.cr-legend', map: '.cr-zoom .zb__viewport', notes: '.cr-players', actions: '.cr-actions', hint: '.cr > .turn' },
  cards: { map: '.cr-zoom .zb__viewport' } };
