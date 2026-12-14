# santorini (سانتورینی) v2: BGA layout on the live page (CP3, prepared offline 2026-11-29; live run pending «Chrome OK»)

Rule 2, sources and shell are as in `../backgammon/REPORT.md`.
- **Design target:** [«میز بازی‌ها: گروه‌ها ۱» › 7. سانتورینی (گروه الف)](https://claude.ai/artifact/WtuLGubzzb81pLzevU1sP8#page-santorini) (CP2 passed; board centred).
- **Zones:** `../../frames/group-a/bga-zones.md`, CP2 row «santorini».
- **Reference:** BGA Santorini 954242040 («ref/bga-capture/santorini/» (فایل کارگاه طراحی؛ در این زیپ نیست)): one 3D sea scene across the column, island ≈660×510 at 1920; god cards only in the panels.
- **Live table:** the tutorial `/tables/de0fc8df-16f4-4d15-a9d8-db6ff02ca304` («workers/group-a/tables.json» (فایل کارگاه طراحی؛ در این زیپ نیست)). It renders in `GameView`, not framed, with `DockSlot` inline (`Table.tsx:744`).

## 1. Files
`fit-proof.css` (after `../../frames/gd-shell.css` + `../../frames/ga-board.css`), `config.js`, `fit-proof.css` (built by `node group-a-v2/tools/chunk.js santorini`), and `data/` (filled at the Chrome turn). Lint: santorini 30 classes, 0 missing.

## 2. Zone table (BGA or reference → ours on the live DOM)
| | BGA / reference | live DOM today (tutorial) | how (proof) | code |
| --- | --- | --- | --- | --- |
| A | top bar 62 + instruction 52 | `.tbl-top` game bar + `.tbl-dock` row | merged bar (shared, SH1/SH2) | SH1, SH2 |
| B | sea scene across the column, island ≈660 centred | `svg.sto-board` capped (`renderer.css:10`) | the island by `var(--fp-board)` (floor 660), centred on a CSS gradient sea across `.zb` (leader-approved) | SA1, SA2 |
| C | god cards in the panels | `.sto__bar` (two side pills) and `.sto__supply` (block counts) above the board (`renderer.tsx:89-107`) | moved to the top of the rail; our live game has no god powers | SA3 |
| D | – | `.sto__actions` «انتخاب دوباره» under the board (`:154-156`) | moved into the dock = the merged bar | SA4 |
| H | log | `.tbl-moves` | the only feed, max 300 px (shared) | SH3 |
| I | – | tutorial card | foot of the rail, collapsed (shared) | SH5 |

## 3. Measurements

**Live run 2026-11-30** (Claude in Chrome, Metiow, this tutorial table; one timestamped line per size in `data/live-2026-11-30.txt`; matrix `../../frames/group-a/MATRIX.md`):

```
2026-11-30T01:50:25+03:30 before 2560x1215 page 1346 board 672x700 workers 77 => PASS | after 2560x1215 page 1215 board 1066x1111 workers 123 sticky true pop inline-end => PASS
2026-11-30T01:50:48+03:30 before 1920x1080 page 1371 board 672x700 => PASS | after 1920x1080 page 1080 board 937x976 workers 108 sticky true pop inline-end => PASS
2026-11-30T01:51:36+03:30 before 1440x900 page 1371 board 672x700 => PASS | after 1440x900 page 900 board 764x796 workers 88 sticky true pop inline-end => PASS
2026-11-30T01:52:07+03:30 after 768x1024 [island] page 1169 board 727x758 => PASS | [players] => PASS; after 390x844 [island] page 844 board 364x379 => PASS | [players] => PASS. GAME DONE: all PASS
```
To fill at the Chrome turn with `await __gdAll('santorini')`. Expected (artboards): island 1085 / 956 / 783 wide at 2560×1215 / 1920 / 1440 on a sea stage across the column; 760 / 382 at 768 / 390 (BGA ≈660 at 1920). The board is whole on the first screen at every desktop size.

## 5. What the proof can't do in CSS (code only)
Per-player stats inside each rail card (the proof moves the renderer's own row into the rail). High-resolution art is on the owner's GPT list.

## 6. Code changes
### 6.1 Shell
As in `../backgammon/REPORT.md` §6.1 (SH1–SH15; SH6 = GameView BGA variant for real and tutorial tables). B1 (ZoomBoard controls as a column at the board's left) is shared: `../backgammon/REPORT.md` §6.2.

### 6.2 Code changes, file:line (`games/santorini/src/`)
| # | where | today | change |
| --- | --- | --- | --- |
| SA1 | `renderer.css` (the board box) | the board on the felt | the board box becomes a full-width sea stage (gradient), the island centred in it |
| SA2 | `renderer.css:10` (`.sto-board`) | capped by `--gf-b` | `inline-size: max(660px, min(<free column>, (100dvh − bar − 48px) × 712/742))` |
| SA3 | `renderer.tsx:89-107` | sides + supply rows above the board | workers, highest level and block supply in the rail cards (`RailSlot`) |
| SA4 | `renderer.tsx:154-156` | tutorial: actions inline | bar slot in tutorials too (SH1) |

### 6.3 Assets delivered (owner's second GPT batch, 2026-11-29)
- **Delivered:** `santorini-island.png` 1450x1511.
- **Not in the batch (kept as is):** workers, dome and towers (160–352 px, fine).
- **Checked offline:** the artboards were re-rendered with these files and re-measured on port 9661 (`group-a-v2/work/assets-v2-measure.txt`). The grid and pieces line up, the boards are unchanged in size (≥ BGA at every desktop size), and the measures are clean. Side-by-sides are regenerated in صفحهٔ همان بازی روی بوم (جدول Canvas map در `design/HANDOFF-ALL.md`).
- **Live chunks:** unchanged and still valid. The proof sizes and moves DOM nodes by class; it never names an image file.

| # | where | today | change |
| --- | --- | --- | --- |
| SA-A1 | `games/santorini/src/art/` | the v1 art (low resolution) | copy the delivered files from `GPT-ASSETS/OUT/santorini/` over the same names (1 files). Same names and the same aspect ratios, drawn to the site's coordinates («OUT/SOURCES.md» (فایل کارگاه طراحی؛ در این زیپ نیست)), so no geometry or import change except the rows below |
