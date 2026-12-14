window.__GD_CFG = window.__GD_CFG || {};
window.__GD_CFG['hive'] = { slug: 'hive', path: '/tables/a8b777f2-0380-479f-958d-7216b86dc433',
  board: '.hv-board', hover: '.hv-reserve__item', zoomClone: true, zoomW: 130,
  cards: { board: '.hv-board', reserve: '.hv-reserve__item', tiles: '.hv-tile' }, need: ['board', 'reserve'],
  zones: { top: '.tbl-top', dock: '.tbl-dock', board: '.zb', zoom: '.zb__controls', rail: '.tbl-rail', log: '.tbl-moves' },
  moves: [['.hv > .hv-reserve--small', '.tbl-rail', 'first'], ['.hv > .hv-reserve:not(.hv-reserve--small)', '.tbl-rail', 'first']],
  /* moves run at every width, so on phone the reserves live in the rail: the board tab shows the felt AND the rail
     (the shell orders the rail after the felt, so the reserves sit right under the board); the second tab is the rail alone */
  tabs: [['کندو', ['.tbl-felt', '.tbl-rail']], ['بازیکنان', ['.tbl-rail']]] };
