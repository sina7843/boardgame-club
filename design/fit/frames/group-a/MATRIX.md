# Group A v2: CP3 live matrix (2026-11-30, Claude in Chrome, Metiow, the 11 tutorial tables)

**Every game passes rule 2 at every size after the proof: 110 of 110 runs.**
- **What a run checks:** no inner scroll except the log; the board whole once scrolled to and not covered; no covered controls, clipped text, overlap, sideways overflow or off-board parts; the hover layer on top; the configured board found.
- **Phone and tablet:** the tab bar stays on screen after scrolling to the bottom, in every game.
- **Hover:** every preview opened was portalled on `<body>` with `translate: none`: 29 previews, 0 bad.
- **Raw lines:** `games/<slug>/data/live-2026-11-30.txt`, one timestamped line after every size (anti-stall rule).
- **Harness:** the site's CSP blocks `eval`, so C2's compressed bundle couldn't run. Instead, TM chunks 01–08b and gd-proof/gd-run went in as plain pastes, and the CSS and configs came as a gzip+base64 data bundle read with `JSON.parse` (each part checksum-verified). Every run was started without awaiting and read back in a short call.

Board px after the proof, BGA or reference in brackets; «before» is the live page today.

| game | 2560×1215 | 1920×1080 | 1440×900 | 768 tabs | 390 tabs | before (live today) |
| --- | --- | --- | --- | --- | --- | --- |
| Backgammon | PASS: 1505×1111, page 1215 (726) | PASS: 1322×976, page 1080 | PASS: 1029×760, page 900 | PASS ×2: 742×548 | PASS ×2: 364×269 | 980×724 at every size (v1 cap) |
| Othello | PASS: 1111 (520) | PASS: 976 | PASS: 796 | PASS ×2: 727 | PASS ×2: 364 | 720 |
| Quoridor | PASS: 1157×1111 (628) | PASS: 1016×976 | PASS: 829×796 | PASS ×2: 727×698 | PASS ×2: 364×350 | 760×730 |
| Go | PASS: 1111 (Reversi 520) | PASS: 976 | PASS: 796 | PASS ×2: 727 | PASS ×2: 364 | 760 |
| Checkers | PASS: 1111, page 1227 (≈636) | PASS: 976, page 1092 | PASS: 796, page 912 | PASS ×2: 727 | PASS ×2: 349 | 720 |
| Line Three | PASS: 984×1111, page 1259 (Reversi 520) | PASS: 864×976 | PASS: 705×796 | PASS ×2: 727×821 | PASS ×2: 364×411 | 507×572 |
| Santorini | PASS: 1066×1111, workers 123 (≈660) | PASS: 937×976, workers 108 | PASS: 764×796 | PASS ×2: 727×758 | PASS ×2: 364×379 | 672×700, workers 77 |
| Hive | PASS: 1778×1111, tiles 319\* | PASS: 1509×943, tiles 271\* | PASS: 1029×643, tiles 185 | PASS ×2: 727, reserve 54 | PASS ×2: 349, reserve 54 | 760×683, tiles 196 |
| Abalone | PASS: 1189×1111 (Reversi 520) | PASS: 1044×976 | PASS: 852×796 | PASS ×2: 727×680 | PASS ×2: 364×340 | 720×673 |
| Onitama | PASS: cards 260 (mine 260×172) | PASS: board 976, cards 220 | PASS: board 665 (628), cards 170, both of your cards end at y 553 | PASS ×2: cards 218–236 | PASS ×2: cards 105–110\*\* | cards 126 |
| Tak | PASS: 1111 (Quoridor 628) | PASS: 976 | PASS: 796 | PASS ×2: 727 | PASS ×2: 349 | 720 |

**Rail:** 240 everywhere, sticky at every desktop size.

## Notes for the code (none fails rule 2)
- **\* Hive:** the live renderer fits its view to the hive, so a young hive shows 271–319 px tiles in the 1.6 box. **HV3** (minimum view width = board ÷ 1.22, hexes ≈98 px) is the code fix, already approved.
- **\*\* Onitama, phone:** the renderer's own phone rules (`renderer.css:15-30`) keep the cards at 105–110 px against 169 in the artboard. **ON2** in code should give the phone cards 2 per row at full width.
- **Onitama, 1440:** the live board is 665 (artboard 724), because the live column is narrower than the artboard's. It is above the 628 reference, and both of your cards are on the first screen.
- **Hover not opened:** Checkers never opened one, because the tutorial has no captured pieces yet, so its hover target is empty. Quoridor didn't open one at 1920 in this run; it did at 2560 and 1440.
- **Small page overflow:** Checkers (+12 px) and Line Three (+44 px at each desktop size) run past one screen; page scroll is allowed, and the board is whole.
