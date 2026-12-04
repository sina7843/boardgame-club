# Group B v2: CP3 live matrix (2026-11-29, Claude in Chrome, Metiow, the v1 tutorial tables, all still active)

**After the proof, every game passes rule 2 at every size and in every tablet and phone tab.** The one exception is the accepted Risk 2560×1215 flag (leader decision below).
- **Checks per run:** no inner scroll except the log; the board whole once scrolled to and not covered; no covered controls, clipped text, overlap, sideways overflow or off-board parts; the hover layer on top; configured cards and zones found.
- **Phone and tablet:** the tab bar stays on screen after scrolling to the bottom (every tab).
- **Raw lines:** `games/<slug>/data/live-2026-11-29.txt`. **Details:** each `games/<slug>/REPORT.md` §3.
- **Harness:** gzip+base64 bundle («tools/zharness.js» (فایل کارگاه طراحی؛ در این زیپ نیست), 6 pastes + decode + a top-level eval), game CSS via `tools/zpaste.js <slug>`; one tab, runs ≥ 2.5 s apart, animations paused, scrolled to the top.

Main component px after the proof (reference px in brackets).

| game | 2560×1215 | 1920×1080 | 1440×900 | 768 tabs | 390 tabs | before (live today) |
| --- | --- | --- | --- | --- | --- | --- |
| Ludo | PASS: board 1095 (BGA 700) | PASS: board 960 (700), first screen | PASS: board 741 (700) | PASS ×2: board 727 (700) | PASS ×2: board 373 (385) | board 560 at every desktop size |
| Snakes & Ladders | PASS: board 989 (v1 BGA 609) | PASS: board 854, tray on the first screen | PASS: board 674, tray on the first screen | PASS ×2: board 727 | PASS ×2: board 373 (370) | board 600 |
| Amlak | PASS: board 1109 (Ludo 700) | PASS: board 974 | PASS: board 705 | PASS ×3: board 727 | PASS ×3: board 373 (385) | board 660 |
| Camel Up | PASS: track 1594×923 (art 772×447) | PASS: track 1249×723, bets on the first screen | PASS: track 772×447 | PASS ×3: track 742×430 | PASS ×3: track 373×216 | FAIL boardWhole + overlap |
| Yahtzee | PASS: tray 730×150 (= BGA), sheet 2285 (2247), rows 54 (45) | PASS: sheet 1645 (1620) | PASS: sheet 1165 (1150) | PASS ×2: tray 727, sheet 727 (731) | PASS ×2: tray 373×77 (385×79), sheet 373 (370) | FAIL boardWhole (tray under the fold) |
| Battleship | PASS: target 573, own 375 | PASS: target 503 (BGA 441), own 329 (288) | PASS: target 442 (441), own 289 (288) | PASS ×3: cells 64 | PASS ×3: target 364, cells 32 (≈ 21) | charts 564 side by side |
| Risk | **flag accepted**: map 2299×1332 (SW 2313×1230), taller than the window, vis 0.85; all other checks pass | PASS: map 1659×961 (SW 1673×890) | PASS: map 1179×683 (1193×635) | PASS ×3: map 727×421 (766×407) | PASS ×3: map 373×216 (388×206) | map 995×577, FAIL |

**Rail:** 240 everywhere, sticky at every desktop size (2 tutorial players).

**Hover:** previews portalled on `<body>`, `translate: none`, placed by `bgvPlaceLayer` + `__fixLeft`, side inline-end, on top: Camel Up (stacks, bet tiles) and Risk (cards). The Ludo, Snakes & Ladders, Yahtzee and Battleship tutorials have no hover source in the live DOM (code items in each REPORT); Amlak's deed preview had no deed on screen at this tutorial step.

## Fixes made during the live run (all saved in the files)
**Shared shell (`shared/gd-shell.css`):**
- `:50`: the phone/tablet tab rule is now `html.fp-gd body .fp-tab-off.fp-tab-off`. Before, a game proof's own `display: … !important` on a tabbed zone (Ludo `.ld-main`) won, so the board also showed in the players tab.
- `:44`: the live phone rail is a 3-column grid, which squeezed the move log to 118 px. Its lines collided, failing Battleship's players tab (`noOverlap`). The rail is now a wrapping flex row, with the log and tutorial card full width. Every game's tablet and phone tabs were re-run after this fix: all PASS.

**Games:**
- **Snakes & Ladders:** the live page hides `ul.sl-players` (computed `display: none`, with no matching rule in the repo checkout, so the deploy differs). The proof forces BGA's pawn strip under the tray (`fit-proof.css:21`).
- **Amlak, Camel Up, Risk:** the phone board is bled over the 8 + 4 px gutters. It was 349 at 390; now 373.
- **Risk:** with `--fp-g: 2px` the row gap under the sticky bar was 2 px, so the bar overhung the felt and rail by 4 px (`noOverlap` at every desktop size). Now `row-gap: 12px` with 2 px column gutters (`fit-proof.css:33`).

## Leader decisions for the run (2026-11-29)
- **Risk 2560×1215:** the map at BGA's width (2299 wide, 1332 tall) is taller than the 1215 window, so `boardWhole` is flagged there. Accepted: under rule 2 a whole board below the fold is not a fail, and BGA's Small World map is cut there too.
- **Risk width:** 14 px under BGA's width at 1920, because of the harness iframe's classic scrollbar. Reported only (core item: `scrollbar-gutter` / overlay scrollbar). The same 15 px explains the phone boards at 373 instead of 385–388.
- **Yahtzee:** 2 px gutters on this game, so the sheet reaches BGA's width.
- **Tutorials:** all seven v1 tutorial tables were still active (checked with `/api/tables/<id>` before each game), so no new tutorial was needed.
