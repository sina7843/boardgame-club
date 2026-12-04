# line-three (دوز) v2: BGA layout on the live page (CP3, prepared offline 2026-11-29; live run pending «Chrome OK»)

Rule 2, sources and shell are as in `../backgammon/REPORT.md`.
- **Design target:** [«میز بازی‌ها: گروه‌ها ۱» › 6. دوز (گروه الف)](https://claude.ai/artifact/WtuLGubzzb81pLzevU1sP8#page-line-three) (CP2 passed; board centred).
- **Zones:** `../../frames/group-a/bga-zones.md`, CP2 row «line-three».
- **Reference:** closest captured: BGA Reversi (Line Three is not on BGA; README: Ultimate Tic Tac Toe / Gomoku, not captured).
- **Live table:** the tutorial `/tables/2329441b-aa05-4b71-bfc5-a90918e0fe6d` («workers/group-a/tables.json» (فایل کارگاه طراحی؛ در این زیپ نیست)). It renders in `GameView`, not framed, with `DockSlot` inline (`Table.tsx:744`).

## 1. Files
`fit-proof.css` (after `../../frames/gd-shell.css` + `../../frames/ga-board.css`), `config.js`, `fit-proof.css` (built by `node group-a-v2/tools/chunk.js line-three`), and `data/` (filled at the Chrome turn). Lint: line-three 27 classes, 0 missing.

## 2. Zone table (BGA or reference → ours on the live DOM)
| | BGA / reference | live DOM today (tutorial) | how (proof) | code |
| --- | --- | --- | --- | --- |
| A | top bar 62 + instruction 52 | `.tbl-top` game bar + `.tbl-dock` row | merged bar (shared, SH1/SH2) | SH1, SH2 |
| B | one fixed board, centred (Reversi) | `.lt__board` `min(100%, calc(var(--gf-b, 572px) × 372/420))` (`renderer.css:5-7`); no ZoomBoard | `var(--fp-board)` with aspect 372/420, centred | LT1 |
| C | symbols / score in the panels | only through `RailSlot` when framed; the tutorial rail has the DS player cards | unchanged (the rail cards) | – |
| D | – | ActionBar with «یک خانه خالی را بزنید» under the board (`renderer.tsx:85-89`) | hidden (the bar's status says it) | LT2 |
| H | log | `.tbl-moves` | the only feed, max 300 px (shared) | SH3 |
| I | – | tutorial card | foot of the rail, collapsed (shared) | SH5 |

## 3. Measurements

**Live run 2026-11-30** (Claude in Chrome, Metiow, this tutorial table; one timestamped line per size in `data/live-2026-11-30.txt`; matrix `../../frames/group-a/MATRIX.md`):

```
2026-11-30T01:48:37+03:30 before 2560x1215 page 1215 board 507x572 => PASS | after 2560x1215 page 1259 board 984x1111 sticky true pop inline-end => PASS
2026-11-30T01:49:05+03:30 before 1920x1080 page 1122 board 507x572 => PASS | after 1920x1080 page 1124 board 864x976 sticky true pop inline-end => PASS
2026-11-30T01:49:29+03:30 before 1440x900 page 1122 board 507x572 => PASS | after 1440x900 page 944 board 705x796 sticky true pop inline-start => PASS
2026-11-30T01:49:57+03:30 after 768x1024 [board] page 1224 board 727x821 => PASS | [players] => PASS; after 390x844 [board] page 844 board 364x411 => PASS | [players] => PASS. GAME DONE: all PASS
```
To fill at the Chrome turn with `await __gdAll('line-three')`. Expected (artboards): 1002 / 882 / 723 wide (× 420/372 tall) at 2560×1215 / 1920 / 1440; 760 / 382 at 768 / 390 (floor 520 = Reversi). The board is whole on the first screen at every desktop size.

## 5. What the proof can't do in CSS (code only)
Per-player stats inside each rail card (the proof moves the renderer's own row into the rail). High-resolution art is on the owner's GPT list.

## 6. Code changes
### 6.1 Shell
As in `../backgammon/REPORT.md` §6.1 (SH1–SH15; SH6 = GameView BGA variant for real and tutorial tables). B1 (ZoomBoard controls as a column at the board's left) is shared: `../backgammon/REPORT.md` §6.2.

### 6.2 Code changes, file:line (`games/line-three/src/`)
| # | where | today | change |
| --- | --- | --- | --- |
| LT1 | `renderer.css:5-7` (`.lt__board`) | capped by `--gf-b` (572) and, in the frame, by the stage height | `inline-size: max(520px, min(<free column>, (100dvh − bar − 48px) × 372/420))`; phone 100 % |
| LT2 | `renderer.tsx:85-89` | ActionBar hint under the board | drop it in the BGA layout |

### 6.3 Assets delivered (owner's second GPT batch, 2026-11-29)
- **Delivered:** `line-three-board.png` 1395x1575.
- **Not in the batch (kept as is):** X / O marks (160 px, fine).
- **Checked offline:** the artboards were re-rendered with these files and re-measured on port 9661 (`group-a-v2/work/assets-v2-measure.txt`). The grid and pieces line up, the boards are unchanged in size (≥ BGA at every desktop size), and the measures are clean. Side-by-sides are regenerated in صفحهٔ همان بازی روی بوم (جدول Canvas map در `design/HANDOFF-ALL.md`).
- **Live chunks:** unchanged and still valid. The proof sizes and moves DOM nodes by class; it never names an image file.

| # | where | today | change |
| --- | --- | --- | --- |
| LT-A1 | `games/line-three/src/art/` | the v1 art (low resolution) | copy the delivered files from `GPT-ASSETS/OUT/line-three/` over the same names (1 files). Same names and the same aspect ratios, drawn to the site's coordinates («OUT/SOURCES.md» (فایل کارگاه طراحی؛ در این زیپ نیست)), so no geometry or import change except the rows below |
