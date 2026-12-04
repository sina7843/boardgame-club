# Group A, v2: BGA zones → our zones (CP1, 2026-11-29)

Worker: `bgv-groupa-v2 (opus)`. Binding: `REDESIGN-BGA.md` (rules 1–6, leader notes, Phase 2) and `GLOBAL-SPEC.md` v3.1.
- **CP1 scope:** the group frame, plus Backgammon as the representative game.
- **v1 («workers/group-a/» (فایل کارگاه طراحی؛ در این زیپ نیست))** is used only for asset paths, tutorial ids (`tables.json`) and the live renderer code. None of its layout is reused: no `FrameView` duel, no `--gf-b`, no opponent and own strips around the board.
- **Chess is excluded** (chess.com, v1.3 stands).

## 0. BGA reference for Backgammon (new capture)

README listed Backgammon as **not capturable**: BGA's loader asks `<version>/js/lodash.js`, which BGA answers 404 for logged-out viewers, so `backgammon.js` throws («Error loading the game»).
- I found a live table by HTTP scan (955049250, 2p, «3 points match»).
- I captured it with «tools/bga_cap2.js» (فایل کارگاه طراحی؛ در این زیپ نیست). That script serves the one missing file from lodash 4.17.21 (cdnjs) and hides BGA's loader mask and its three «loading…» strips.
- What is left on screen is BGA's own DOM: board, dice, cube, panels, menu footer.
- **Caveat (\* in the side-by-side title):** the load is degraded. The log never loaded (empty), and the 768/390 shots were taken after the match ended.
- **Where it is:** «ref/bga-capture/backgammon/» (فایل کارگاه طراحی؛ در این زیپ نیست) (shared; the old «not capturable» note was kept as `NOTES-2026-11-27-failed.md`). There is a README line too.

**BGA Backgammon structure (desktop, identical at 1440/1920/2560):**
- top bar 62 and instruction strip 52;
- game column: the **drawn board ≈726×536, FIXED, anchored at the LEFT of the column**. `#bg_board` is 806×700 and includes a 40 px zoom column (+ / −) on the board's left edge.
  - 24 points of 44×226;
  - the **doubling cube** on the bar, the **dice** inside the half of the player to move, and the **bear-off tray** on the right edge of the board;
  - a spectator options strip (numbers, theme) of 42 px above it;
  - the menu footer floats to the right of the board, and the rest of the column is empty;
- rail 240: two panels of 109 px (name, ★, clock, «3 points match», **pip count**, **match score**), then the log;
- mobile: rail on top, then the board **806 wide at 768 and 425 at 390, both wider than the screen** (BGA overflows sideways).

## 1. Group frame (all 11 games)

«tools/frame.js» (فایل کارگاه طراحی؛ در این زیپ نیست) is copied from group D2's passed frame. Each game module supplies only its game column, panels, chips and log.

| BGA | Ours | Rule |
| --- | --- | --- |
| `#topbar` (62) + instruction strip (52) | **one merged top bar** `.gd-top`, 60 px, sticky: back, game name + Latin name, status, clock, the turn's buttons (roll, undo, confirm), then rules / chat / leave / ⋮ | leader decision (one bar) |
| game column, page scrolls | `.gd-game`, free flow, `container-type: inline-size` only (never `size`) | page scroll allowed; no component scrolls inside itself |
| right rail 240: spectator box, one panel per player, log | `.gd-rail` 240: one panel per player → log feed → **tutorial card last, collapsed** (title + «بیشتر ▾»), as in GLOBAL-SPEC §0.7 / SH5. **Change from D2's frame:** D2 put the tutorial first. | rail 240; **sticky only when it fits** (measured script) |
| hover | `.gd-pop`: portal on `<body>`, fixed, `--z-pop`, `bgvPlaceLayer` + `translate: none` + `__fixLeft` | measured: 25/25 on top, trigger not covered |
| mobile: one long column | the top bar and tab bar are ONE sticky header; players strip; tabs «تخته \| بازیکنان»; nothing scrolls inside a tab | tab bar visible at the bottom of each tab (measured) |
| real and tutorial tables | `GameView` BGA variant `tbl-screen--bga tbl-screen--<game>` (SH6). Group A is on the `FrameView` duel frame today, so CP3 needs SH6 | GLOBAL-SPEC §0.8 |

**Board rule for the group** (this fixes v1's 720–760 px cap and its 1440 scroll):
- `inline-size: max(<BGA board>, min(<free column width>, (100vh − 84px) × <aspect>))` with `aspect-ratio`;
- 84 = top bar 60 + gap 12 + bottom padding 12, so the board is whole on the first screen, and the page is exactly one screen tall on desktop;
- the board is never smaller than BGA's, and never shrunk to fit. On tablet and phone it is whole at full width (4 px gutters).

## 2. Backgammon at 1920×1080

> **Superseded at CP1 pass:** the board is now **centred** in the game column (leader decision). The left-anchored description and rects below are the CP1 state; the CP2 measures are in the CP2 section.

**Sources**
- **BGA:** «ref/bga-capture/backgammon/1920x1080.png» (تصویر در این زیپ نیست؛ متن کافی است) + `zones.json`.
- **Ours:** `artboards/project/backgammon/backgammon-v2-1920x1080.html`, built by `tools/build.js backgammon` and «tools/games/backgammon.js» (فایل کارگاه طراحی؛ در این زیپ نیست). Measures are in «work/m/» (فایل کارگاه طراحی؛ در این زیپ نیست).
- **Side-by-side:** صفحهٔ همان بازی روی بوم (جدول Canvas map در `design/HANDOFF-ALL.md`), BGA left, ours right, 1:1. Blue = measured, dashed amber = not loaded (log), green = ours.
- **Previews for CP2:** صفحهٔ همان بازی روی بوم (جدول Canvas map در `design/HANDOFF-ALL.md`) and صفحهٔ همان بازی روی بوم (جدول Canvas map در `design/HANDOFF-ALL.md`).

**Board geometry** is the live renderer's (`games/backgammon/src/renderer.tsx`): SVG viewBox 726×536, board PNG 806×700 at −40, the same point, bar and tray maths. That is BGA's own drawn-board size, so the artboard maps one to one onto the live DOM in CP3.

| # | BGA zone | BGA rect @1920 (x,y,w,h) | Ours | Our rect | Match |
| --- | --- | --- | --- | --- | --- |
| 1 | top bar + instruction strip | 0,0,1905,62 + 2,75,1658,52 | merged top bar: status «۶ بازی شد؛ حالا ۳ را بازی کنید», clock, «برگرداندن حرکت», «ثبت حرکت» | 0,0,1920,60 | one bar ✓ |
| 2 | spectator options strip (numbers / theme) | ≈2,132,425,42 (measured at 390; same strip on desktop) | moved to ⋮ (no extra row above the board) | – | moved |
| 3 | zoom column + / − on the board's left edge | 2,≈200,40,90 | zoom column + / − / whole, 44 px, left of the board, never over it | 12,72,44,150 | ✓ |
| 4 | **drawn board** (24 points 44×226) | 42,173,**726×536** | **board 1349×996**, whole, no inner scroll; points ≈82 wide | 68,72,1349,996 | **1.86× BGA** ✓ |
| 5 | dice (in the mover's half) | 40×40 each | the renderer's dice, in the viewer's right half; the used die dims | on the board | ✓ |
| 6 | doubling cube on the bar | 50×50 | cube art on the bar (`backgammon-cube-1.png`) | on the board | ✓ |
| 7 | bear-off tray (right edge) | part of the board art | same art, slabs per checker borne off | on the board | ✓ |
| 8 | menu footer (game name, how to play…) | 808,537,852,82 | rules button in the top bar | – | moved |
| 9 | player panels (pip count, match score, clock) | 1665,153,240,224 | 2 panels: checker chip, name, colour + clock, score «از ۳», pip (hover explains it), borne off; the cube stays on the board, as on BGA | 1668,72,240,≈180 | rail 240 ✓ |
| 10 | log (did not load in the capture) | under the panels | log feed (the only inner scroll) | 1668,≈262,240,341 | ✓ |
| 11 | – | – | tutorial card collapsed, at the foot of the rail | 1668,≈612 | GLOBAL-SPEC §0.7 |

**Measured on our artboards (all 8):**

| size | board (BGA drawn 726×536 at every desktop size) | page height | rail | checks |
| --- | --- | --- | --- | --- |
| 2560×1440 | 1837×1356 | 1440 | sticky | clean |
| 2560×1215 | 1532×1131 | 1215 | sticky | clean |
| 1920×1080 | 1349×996 | 1080 | sticky | clean (hover 25/25 on top) |
| 1440×900 | 1105×816 | **900 (no scroll; the v1 bug is gone)** | sticky | clean |
| 768×1024 board / players tabs | 760×561, whole (BGA 806, cut by the screen) | 1024 / 1024 | – | clean, tabs visible |
| 390×844 board / players tabs | 382×282, whole (BGA 425, overflows sideways) | 844 / 844 | – | clean, tabs visible; title wraps, not cut |

«Clean» means:
- no inner scroll (log feed excepted);
- nothing out of the frame. Overlap: `measure.js` counts only `[data-card]` overlaps, and Backgammon has no `[data-card]`, so that column is empty here. For CP2, pieces and zones get tagged so the overlap check means something in group A;
- the top bar doesn't overflow and the status isn't clipped;
- no sideways page overflow and no broken images.

## 3. BGA reference per game (plan for CP2)

| Game | BGA reference | BGA behaviour | Our main zones (planned) |
| --- | --- | --- | --- |
| Backgammon | **captured** 955049250 (this CP) | drawn board 726×536 fixed, left-anchored | §2 |
| Othello | Reversi `reversi/` | board 520 fixed, centred, nothing else in the column | board (≥ 520) centred; disc counts in the panels |
| Quoridor | `quoridor/` | board 628×603 fixed, centred | board; fence count + goal arrow in the panels |
| Santorini | `santorini/` | the whole column is one 3D scene (1673×834 @1920), island ≈660×510; god cards only in the panels | island stage across the column; god power in the panels |
| Checkers | **no capture** (the live table 955049132 ended before the capture). v1 kept a BGA spectator shot: «workers/group-a/shots/bga-checkers-2560x1215.jpg» (تصویر در این زیپ نیست؛ متن کافی است) (board ≈636 fixed, centred, captured-piece stack at the right) | fixed, centred | board + captured stack at its side |
| Go | **no capture** (`classicgo`). Closest captured: Reversi (fixed square board, centred) | – | board; captures and komi in the panels |
| Hive | **no capture**. v1 REPORT: BGA Hive fills the zone, reserve pieces in each player panel (seen live 953550088) | full column | play surface across the column; reserves in the panels (or a reserve strip if panels can't hold them) |
| Abalone | **no capture**. Closest: Reversi / Quoridor (fixed board, centred) | – | board; pushed-off count in the panels |
| Onitama | **no capture**. Closest: Quoridor (5×5 board) + the cards as Santorini's god cards | – | board + both players' move cards and the spare card beside it |
| Tak | **not on BGA**; README: Hex / Pente (not captured). Closest captured: Quoridor (square board, centred, stock in panels) | – | board; stones and capstones left in the panels |
| Line Three | **not on BGA**; README: Ultimate Tic Tac Toe / Gomoku (not captured). Closest captured: Reversi | – | board centred |

## 4. Open points for the leader (CP1; all answered at the CP1 pass: centre the board, art on the owner's list, options to ⋮, live match score, SH6)

1. **Board position.** BGA's board is drawn at the left of the game column, and the menu footer floats beside it. The load was degraded, so this could be a layout that never finished. I followed the capture and **left-anchored** the board, without mirroring. At 1920 that leaves 239 px free on the right; at 2560, 696 px. Should the board be centred instead, as Reversi and Quoridor are?
2. **Art resolution (owner asset list).** The board PNG has a 726 px drawn area, and the checker, cube and marker PNGs are 50 px. Filling the stage scales them 1.5× (1440) to 2.5× (2560×1440). They are scaled smoothly, as with TTR's train cards. For the owner (via GPT, never generated by us), a high-resolution set:
   - board ≥ 1600×1180 drawn area (2× the 806×700 sheet);
   - checkers, cube faces 1/2/4/8/16/32/64 and the landing marker at ≥ 128 px;
   - the point-number strips at 2×.
   - Cube faces above 2 don't exist today; the renderer draws a plain square for them.
3. **Spectator options strip.** BGA's «Display numbers / Theme» row goes into ⋮, so the board starts right under the top bar.
4. **Match score.** BGA shows «3 points match». Our panels show score «از ۳» as a mock; the live view has `win.points` but I haven't confirmed that matches exist. CP3 will show whatever the live view has.
5. **Shell.** Group A tables run in `FrameView` duel today. CP3 needs SH6 (the `GameView` BGA variant for real and tutorial tables), as in group D.

## 5. Files

- «tools/frame.js» (فایل کارگاه طراحی؛ در این زیپ نیست): group frame (D2's, with the tutorial moved to the rail foot).
- «tools/games/backgammon.js» (فایل کارگاه طراحی؛ در این زیپ نیست): Backgammon game column, panels, chips and log.
- «tools/build.js» (فایل کارگاه طراحی؛ در این زیپ نیست), «tools/measure.js» (فایل کارگاه طراحی؛ در این زیپ نیست), «tools/cdp.js» (فایل کارگاه طراحی؛ در این زیپ نیست): headless Chrome with its own profile, now on port 9661 (moved 2026-11-29: Windows reserves 9403–9602 here; earlier runs used 9483/9563/9564). `measure.js` also records the board rect.
- «tools/sum.js» (فایل کارگاه طراحی؛ در این زیپ نیست), «tools/boxes.js» (فایل کارگاه طراحی؛ در این زیپ نیست), «tools/sbs.py» (فایل کارگاه طراحی؛ در این زیپ نیست), «tools/tabs.py» (فایل کارگاه طراحی؛ در این زیپ نیست).
- «tools/bga_cap2.js» (فایل کارگاه طراحی؛ در این زیپ نیست), «tools/bga_find2.js» (فایل کارگاه طراحی؛ در این زیپ نیست), «tools/bga_probe2.js» (فایل کارگاه طراحی؛ در این زیپ نیست): the BGA capture with the lodash workaround.
- `artboards/project/backgammon/*.html`: 2560×1440, 2560×1215, 1920×1080 (+ hover), 1440×900, and the 768 / 390 board and players tabs.
- «artboards/project/assets/backgammon/» (فایل کارگاه طراحی؛ در این زیپ نیست): art copied from `bgv-fit/repo/design/games/group-a/art/backgammon`.
- صفحهٔ همان بازی روی بوم (جدول Canvas map در `design/HANDOFF-ALL.md`), plus the 2560 and 1440 previews.


---

# CP2: all 11 games, all sizes (2026-11-29)

CP1 passed (leader, 2026-11-29). Decisions applied:
- **centre** the play group in the game column for every group A game (Backgammon was re-centred);
- the high-resolution Backgammon art is on the owner's GPT list, and is scaled smoothly until then;
- spectator options go to ⋮;
- the match score shows whatever the live view has (checked at CP3);
- SH6 for real and tutorial tables;
- Checkers uses the nearest captured abstract, named.

**Shared board rule** («tools/games/_board.js» (فایل کارگاه طراحی؛ در این زیپ نیست), used by every game except Backgammon, which keeps its CP1 module with the same rule):
- one centred group: zoom column | board | optional side column;
- board width = `max(BGA board, min(free column width, (100vh − 84) × aspect))`, using `aspect-ratio` only;
- tablet and phone: the board is whole at full width, the zoom row is under it, and the side column becomes a strip under that.

**Measure upgrades for CP2:**
- `measure.js` now also reports **zone overlaps**: any two `[data-zone]` boxes that intersect where neither contains the other.
- It runs per game (`_m_<game>.js`) on its own port, and `cdp.js` refuses to attach to a port that is already in use. Port collision with group C1 on 9483: re-measured on 9563, with identical numbers.

## Files
- **Side-by-sides (BGA left, ours right, 1:1):** `compare/cp2-<game>-{2560x1215,1920x1080,1440x900}-sbs.png`.
- **Tablet and phone tab sheets:** `compare/cp2-<game>-{768x1024,390x844}-tabs.png`.
- **Artboards:** `artboards/project/<game>/` (6 desktop and tab files plus a 1920 hover artboard per game).
- **Measures:** `work/m/*.json` and `work/m-<game>.txt`.

## Per game: Backgammon, Othello, Quoridor, Go, Checkers, Line Three

| game | BGA reference | BGA board | our zones | board ours (px): 2560×1440 / 2560×1215 / 1920 / 1440 / 768 / 390 |
| --- | --- | --- | --- | --- |
| Backgammon | **captured** 955049250 | drawn 726×536 fixed | zoom \| board (dice, cube, tray on it); pip, borne off and score in the panels; roll / undo / confirm in the top bar | 1837 / 1532 / 1349 / 1105 / 760 / 382 wide (BGA 726; 806 and 425 overflow at 768 and 390) |
| Othello | Reversi 954109120 | 520 fixed, centred | board only; disc counts and the number of legal moves in the panels | 1356 / 1131 / 996 / 816 / 760 / 382 (BGA 520, 520 at 768, 273 at 390) |
| Quoridor | Quoridor 953584800 | 628×603 fixed, centred | board only; walls left + goal arrow in the panels; pawn colours follow the live `PAWN_SRC` order (you = seat 0, red) | 1412 / 1178 / 1037 / 850 / 760 / 382 wide (BGA 628, 628 at 768, 395 at 390) |
| Go | closest captured: Reversi (Classic Go had no live table) | 520 (Reversi) | 19×19 board (the worst case for stone size; the tutorial is 9×9 per `definition.ts`, and the board box is the same size for every n); captures and komi in the panels; «پاس» in the top bar | 1356 / 1131 / 996 / 816 / 760 / 382 |
| Checkers | closest captured: Reversi. Mock fixed after review: the shown step is now the forced capture (your man jumps the king), matching the top-bar text. The v1 BGA shot (953554192) shows a board ≈636 centred with the captured pile beside it | ≈636 | board \| side column with both captured piles (BGA's pile); pieces left and kings in the panels; «انتخاب دوباره» in the top bar | 1356 / 1131 / 996 / 816 / 760 / 382; piles 110 wide beside the board, a strip under it on phone |
| Line Three | closest captured: Reversi (not on BGA) | 520 (Reversi) | board art 372×420 (shelf included); series score in the panels | 1201 / 1002 / 882 / 723 / 760 / 382 wide |

Desktop pages are exactly one screen tall at every size (2560×1440 → 1440, 2560×1215 → 1215, 1920 → 1080, 1440 → 900). The rail is sticky at every desktop size.

Tablet and phone:
- The board tab may scroll between whole zones: Othello 1046, Go 1057, Checkers 1125 and Line Three 1144 at 768. That page scroll is allowed.
- The tab bar stays visible.

**Checks, every game and size (54 artboards in this half):**
- inner scroll: none (log feed excepted);
- zone overlaps: 0;
- card overlaps: n/a (no `[data-card]` in these games);
- out of frame: 0;
- top bar: no overflow, status not clipped;
- no sideways overflow, no broken images;
- hover: 25/25 on top and not covering its trigger, in all 6 games.

**Looked at (my six):**
- every 1920 first screen;
- 1440 for Backgammon, Othello and Quoridor;
- the phone board tab for Backgammon and Checkers;
- the 768 tabs for Backgammon.
- Checkers pieces sit on the same squares as v1's shot of the live table («workers/group-a/shots/checkers-1920.png» (تصویر در این زیپ نیست؛ متن کافی است)).

## Owner asset list (via GPT; we generate nothing)
- **Backgammon:** the high-res set is already on the leader's list.
- **Board art upscaled 1.6–2.6×** at 1920–2560. The same smooth-scale rule applies until higher-resolution versions exist:
  - Othello board (523 px PNG);
  - Quoridor board 628×603;
  - Checkers board 524 px;
  - Go board 19×19 at 740×799;
  - Line Three board 372×420.
- **Pieces (50–62 px PNGs shown at 80–130 px):**
  - Othello discs 56;
  - Quoridor pawns 50 and walls 105×9;
  - Checkers men and kings 62;
  - Go stones 55.
  - Line Three marks (160) are fine.


## Per game: Santorini, Hive, Abalone, Onitama, Tak (built by my forked worker on port 9564; checked and fixed by me)

| game | BGA reference used | BGA behaviour | our zones | ours px: 2560×1215 / 1920 / 1440 / 768 / 390 (BGA) |
| --- | --- | --- | --- | --- |
| Santorini | **captured** `santorini/` (954242040) | one 3D sea scene across the whole column; island ≈660×510 @1920 (scales with the scene: 2313×1083 @2560); god cards only in the rail panels; at 390 the scene is 548 wide (overflows sideways) | sea stage across the whole column (CSS radial gradient, no art), island art centred in it; zoom on the sea; panels: workers, highest level, the shared block supply (hover explains it). Our live game has **no god powers** | island 1085×1131 / 956×996 / 783×816 / 760×792 / 382×398 (≈915 / 660 / ≈520 / – / overflows) |
| Hive | **no capture** (only Quoridor's page chrome is used in the side-by-side). v1 REPORT: BGA Hive fills the column, reserves in each player panel (953550088) | play surface = whole column; reserves in panels | full-column play surface (aspect 1.6); **reserves in the rail panels** (yours are buttons, 36 px icons + counts; the picked bug is outlined, legal spots lit on the surface). Phone/tablet: the surface square, then your reserve (54 px) and the opponent's under it | surface 1810×1131 / 1588×993 / 1108×693 / 760² / 382²; hex ≈98 px at every desktop size, ≈43 px at 390 |
| Abalone | **closest captured: Reversi** (no live BGA Abalone table) | board 520 fixed, centred; counts only in panels | board centred; panels: ejected-marble tray (6 dots, hover explains it) and marbles on the board; move arrows from the renderer | board 1210×1131 / 1066×996 / 873×816 / 760×710 / 382×357 (Reversi 520 / 520 / 520 / 520 / 273) |
| Onitama | **closest captured: Quoridor** (no live BGA Onitama table) | board 628×603 fixed, centred | board + **side column of move cards** in one centred group: the opponent's two (upside down), the spare card with «بعد از حرکت شما به نیلوفر می‌رسد», your two. Hover shows a card at its native 471 px. Phone/tablet: board, then the three card groups at full width | board 1131 / 996 / **724** / 760 / 382 (628 / 628 / 628 / 628 / 395); cards 260×172 / 220×148 / **170×100** (leader CP2 decision: at 1440 the whole card column, both of your cards included, is on the first screen; cards 2 per row, the board gives way to 724, still above the 628 reference; the page is 900 tall) / 314×203 / 169×118 |
| Tak | **closest captured: Quoridor** (not on BGA; README's Hex/Pente aren't captured) | board 628×603 fixed, centred; stock only in panels | board centred; panels: stones and capstone left (hover explains the capstone), flats on top as the score; top bar: stone kind (flat, wall, capstone) | board 1131 / 996 / 816 / 760 / 382 (628 / 628 / 628 / 628 / 395) |

**Checks:** the same as above, on 45 artboards: all clean. The desktop page is one screen tall in all five. Hover is 25/25 in all five.
**Looked at by me:** the 1920 first screens of Hive, Santorini, Abalone and Tak (at half size); Onitama at 1440 (whole page, after the fix); the Hive and Onitama 390 tab sheets; the Santorini 1920 side-by-side. I also checked that every one of the five boxes files has a BGA board entry. The worker reports looking at every 1920 and 1440 first screen and every phone board tab.
- **Fixed after review:** Onitama at 1440 (board 664 → 816). The full Onitama set was rebuilt and re-measured at every size, tabs included.
- **CP2 pass follow-up (leader):** your move cards are decision data, so at 1440 they must be on the first screen. The cards are 170 px, 2 per row, and the board is 724. Re-measured clean; the 1440 side-by-side is updated.

### Decisions to confirm (leader)
1. **Hive reserve placement.** I followed BGA: reserves in the rail panels, not a strip in the column. The column stays a pure play surface, and the icons are 36 px, which is enough to tap (BGA's are about that size in its panels). On phone and tablet, your reserve sits under the surface at 54 px.
2. **Hive tile size (code note).** The live renderer fits the viewBox to the hive, so on a 1588 px box a young hive would show ~200 px tiles. Proposal: a minimum viewBox width = box width / 1.22, measured with a ResizeObserver, so a hex stays ≈98 px at every desktop size. Phone and tablet keep the renderer's fit.
3. **Onitama card column.** The cards are game content, so they sit beside the board (not in the panels), at 200–260 px: two per row at ≥1600 px; **one column at 1440**, so the board keeps 816 (it was 664 in the first build; I fixed it after review). 768 shows them 2 per row at 314 px, capped at a 640 px row.
4. **Santorini sea stage.** The stage is a CSS gradient behind the whole play group, not art.

### Owner asset needs (via GPT; we generate none)
- **Onitama:** only 7 of the 16 card faces exist (boar, cobra, elephant, frog, mantis, monkey, rabbit); the live renderer draws a plain card for the other 9. The board art is 387×387, shown at 664–1356 px (1.7–3.5× upscale), so a ≥1400 px board is needed. Pieces are 80×70; ≥200 px is needed.
- **Abalone:** the board is 705×659, shown at up to 1451 px (2.1×); marbles are 48 px, shown at up to ~110 px. Needed: board ≥1500 px, marbles ≥128 px.
- **Tak:** the board PNGs are 652, shown at up to 1356 px (2.1×), so ≥1400 is needed. Stones (160 px) are fine.
- **Santorini:** the island is 712×742, shown at up to 1301×1356 (1.8×), so ≥1400 is needed. Towers (312) and workers (160) are fine. No god-power cards exist; the live game doesn't use them.
- **Hive:** tiles are 130 px, shown at ≈170 px (1.3×), which is acceptable. A 256 px set would be cleaner.

## CP2 totals
- 11 games and 99 artboards (8 sizes and tabs plus a 1920 hover each);
- 33 side-by-sides and 22 tab sheets in صفحهٔ همان بازی روی بوم (جدول Canvas map در `design/HANDOFF-ALL.md`);
- all measured clean: no inner scroll except the log, 0 zone overlaps, 0 card overlaps, nothing out of the frame, no sideways overflow, top bar fits, hover on top;
- the board is centred in every game, never below BGA's (or the named closest captured) at **every desktop size**, and whole on the first screen there. On tablet and phone it is whole at full width (760 at 768, 382 at 390). BGA's fixed boards are larger there (Backgammon 806 and 425, Quoridor 395 at 390) only because they overflow the screen sideways.


## Assets delivered: the owner's second GPT batch (2026-11-29)
- **Source:** `GPT-ASSETS/OUT/<slug>/` (notes in «OUT/SOURCES.md» (فایل کارگاه طراحی؛ در این زیپ نیست)). Copied into `artboards/project/assets/<slug>/`; the v1 files are kept in «work/assets-v1/» (فایل کارگاه طراحی؛ در این زیپ نیست) for comparison.
- **What changed in the artboards:** every board and piece in the batch, plus the 9 missing Onitama cards. The Onitama mock now shows «اژدها» (new art) as the spare card, and the log line matches it.
- **Checks:**
  - every file keeps the old aspect ratio and was drawn to the site's coordinates;
  - a 1920 contact sheet confirms grids and pieces line up in all 11 games;
  - all 99 artboards re-measured clean on port 9661 («work/assets-v2-measure.txt» (فایل کارگاه طراحی؛ در این زیپ نیست)), with board sizes unchanged (≥ BGA at every desktop size);
  - all 33 side-by-sides and 22 tab sheets are regenerated.
- **Not in the batch:** Backgammon dice and tray slabs; Go's ko / last / territory markers; Hive's placement markers; Abalone's arrow and selected marble. These are kept as is.
- **Leader decisions (2026-11-29):**
  - The Backgammon cube starts on 64, as a physical doubling cube does, so no face «1» is needed. The artboards now show «cube-64.png» (تصویر در این زیپ نیست؛ متن کافی است) (BG6).
  - The 7 old Onitama cards were redrawn to match the 9 new ones (owner's redo, delivered 2026-11-29 16:21). They are swapped in, so all 16 cards now share one style. Onitama is re-rendered and re-measured clean at every size, its compares are regenerated, and ON4 is updated.
- **Code items:** each CP3 REPORT §6.3 lists the copy into `games/<slug>/src/art/` (same names, so no geometry change) plus Backgammon BG6 (cube faces 2…64) and Onitama ON4 (the 9 new cards in `CARD_ART`).
