/* Azul proof config for d1FitProof (games/_shell/fit-proof-shell.js). No hover zoom in the CP2 target (tiles are read at size). */
window.FP_CFG = window.FP_CFG || {};
window.__bgvBoardSel = (window.__bgvBoardSel || []).concat(['.az-board--me .az-pb']); /* tells audit v2.1 which element is the board (your board) */
window.FP_CFG.azul = { slug: 'azul', ready: '.az__market',
  tabs: [{ id: 'factories', label: 'کارخانه‌ها' }, { id: 'mine', label: 'صفحهٔ من' }, { id: 'others', label: 'حریفان' }],
  zones: { surface: '.az', round: '.az__round', factories: '.az__market', centre: '.az-center', me: '.az-board--me', mine: '.az-board--me .az-pb', hint: '.az > .turn' },
  cards: { factory: '.az-factory', factorytile: '.az-factory .az-tile', board: '.az-pb', walltile: '.az-board--me .az-wall .az-tile' } };
