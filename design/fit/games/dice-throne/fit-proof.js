/* Dice Throne proof config for d1FitProof (games/_shell/fit-proof-shell.js). Hover zooms a die (the boards are already
 * full size; their ability hotspots are buttons). */
window.FP_CFG = window.FP_CFG || {};
window.FP_CFG['dice-throne'] = { slug: 'dice-throne', ready: '.dt-board--mine', zoom: '.dt-dice .dt-die, .dt-defdice .dt-die', zoomScale: 2,
  tabs: [{ id: 'fight', label: 'نبرد' }, { id: 'rival', label: 'حریف' }],
  zones: { dice: '.dt-tray', opp: '.dt-board--opp', combat: '.dt-log', mine: '.dt-board--mine', board: '.dt-board--mine .dt-b' },
  cards: { dice: '.dt-dice .dt-die', boards: '.dt-b' } };
