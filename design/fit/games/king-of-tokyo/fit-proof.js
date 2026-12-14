/* King of Tokyo proof config for d1FitProof (games/_shell/fit-proof-shell.js). Hover zoom on the shop and kept cards. */
window.FP_CFG = window.FP_CFG || {};
window.__bgvBoardSel = (window.__bgvBoardSel || []).concat(['.kt__arena']); /* tells audit v2.1 which element is the board (Tokyo) */
window.FP_CFG['king-of-tokyo'] = { slug: 'king-of-tokyo', ready: '.kt__arena', zoom: '.kt-buy .kt-card, .kt-mon__kept small', zoomScale: 1.6,
  tabs: [{ id: 'tokyo', label: 'توکیو و تاس' }, { id: 'monsters', label: 'هیولاها' }],
  zones: { table: '.kt', status: '.kt > .turn', dice: '.kt__dice', shop: '.kt__market', tokyo: '.kt__arena', me: '.kt-mon--me', boards: '.kt__monsters' },
  cards: { shop: '.kt-buy', kept: '.kt-mon__kept small', boards: '.kt-mon' } };
