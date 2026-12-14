# onitama (اونیتاما) v2: BGA layout on the live page (CP3, prepared offline 2026-11-29; live run pending «Chrome OK»)

Rule 2, sources and shell are as in `../backgammon/REPORT.md`.
- **Design target:** [«میز بازی‌ها: گروه‌ها ۱» › 3. اونیتاما (گروه الف)](https://claude.ai/artifact/WtuLGubzzb81pLzevU1sP8#page-onitama) (CP2 passed; board centred).
- **Zones:** `../../frames/group-a/bga-zones.md`, CP2 row «onitama».
- **Reference:** closest captured: BGA Quoridor 953584800 (board 628×603 fixed, centred); no live BGA Onitama table.
- **Live table:** the tutorial `/tables/fb0b56d0-5af4-4e54-8fc9-0e7dbce515b3` («workers/group-a/tables.json» (فایل کارگاه طراحی؛ در این زیپ نیست)). It renders in `GameView`, not framed, with `DockSlot` inline (`Table.tsx:744`).

## 1. Files
`fit-proof.css` (after `../../frames/gd-shell.css` + `../../frames/ga-board.css`), `config.js`, `fit-proof.css` (built by `node group-a-v2/tools/chunk.js onitama`), and `data/` (filled at the Chrome turn). Lint: onitama 35 classes, 0 missing.

## 2. Zone table (BGA or reference → ours on the live DOM)
| | BGA / reference | live DOM today (tutorial) | how (proof) | code |
| --- | --- | --- | --- | --- |
| A | top bar 62 + instruction 52 | `.tbl-top` game bar + `.tbl-dock` row | merged bar (shared, SH1/SH2) | SH1, SH2 |
| B | board 628 fixed, centred (Quoridor) | `svg.oni-board` in `.oni__middle` (`renderer.css:11`, `:82`) | `var(--fp-board)` minus the card column, centred; zoom column left | ON1 |
| C | cards beside the board (game content) | `.oni__hand--them`, `.oni__side`, `.oni__hand--mine`, `.oni__choice` around the board (`renderer.tsx:107-172`) | no moves: a grid places them as one card column beside the board (theirs, spare, yours, then the choice buttons); `.oni__middle` becomes `display: contents` | ON2 |
| D | card width | `--cw` from `--gf-b` (`renderer.css:2`) | `--cw` 220 / 260 (≥2400) / 170 (<1600) | ON3 |
| H | log | `.tbl-moves` | the only feed, max 300 px (shared) | SH3 |
| I | – | tutorial card | foot of the rail, collapsed (shared) | SH5 |

## 3. Measurements

**Live run 2026-11-30** (Claude in Chrome, Metiow, this tutorial table; one timestamped line per size in `data/live-2026-11-30.txt`; matrix `../../frames/group-a/MATRIX.md`):

```
2026-11-30T01:56:39+03:30 before 2560x1215 page 1215 cards 126x74 (mine 126x93) => PASS | after 2560x1215 page 1215 cards 260x152 (mine 260x172, 6th = hover clone) sticky true pop inline-end => PASS
2026-11-30T01:57:05+03:30 before 1920x1080 page 1080 cards 126x74 => PASS | after 1920x1080 page 1080 board 976x976 cards 220x129 (mine 220x148) sticky true pop inline-end => PASS
2026-11-30T01:57:29+03:30 before 1440x900 page 1077 cards 126x74 => PASS | after 1440x900 page 900 board 665x665 (>= 628 ref; artboard 724) cards 170x100, your 2 cards end at y 553 (first screen) sticky true pop inline-end => PASS
2026-11-30T01:58:00+03:30 after 768x1024 [board+cards] page 1429 cards 218x128 (mine 236x157) => PASS | [players] => PASS; after 390x844 [board+cards] page 915 cards 105x61 (mine 110x84; artboard 169: renderer phone rules renderer.css:15-30 win; ON2 code note) => PASS | [players] => PASS. GAME DONE: all PASS
```
To fill at the Chrome turn with `await __gdAll('onitama')`. Expected (artboards): board 1131 / 996 / 724 at 2560×1215 / 1920 / 1440 with the card column beside it (cards 260 / 220 / 170, 2 per row; at 1440 the whole column, both of your cards included, is on the first screen: leader decision); 760 / 382 at 768 / 390, cards under the board. The board is whole on the first screen at every desktop size.

## 5. What the proof can't do in CSS (code only)
Per-player stats inside each rail card (the proof moves the renderer's own row into the rail). High-resolution art is on the owner's GPT list.

## 6. Code changes
### 6.1 Shell
As in `../backgammon/REPORT.md` §6.1 (SH1–SH15; SH6 = GameView BGA variant for real and tutorial tables). B1 (ZoomBoard controls as a column at the board's left) is shared: `../backgammon/REPORT.md` §6.2.

### 6.2 Code changes, file:line (`games/onitama/src/`)
| # | where | today | change |
| --- | --- | --- | --- |
| ON1 | `renderer.css:11`, `:82` (`.oni-board`) | capped by `--gf-b` | `inline-size: max(628px, min(<free column − card column>, 100dvh − bar − 48px))` |
| ON2 | `renderer.css:2-9`, `renderer.tsx:107-172` | hands above and below, the spare beside the board | desktop: one grid of board + card column (theirs, spare, yours, choice); phone: cards under the board, 2 per row |
| ON3 | `renderer.css:2` (`--cw`) | derived from `--gf-b` | 220 at 1920, 260 at ≥2400, 170 under 1600 (both of your cards on the first screen at 1440) |

### 6.3 Assets delivered (owner's second GPT batch, 2026-11-29)
- **Delivered:** `onitama-blue-master.png` 240x210, `onitama-blue-student.png` 240x210, `onitama-board.png` 1450x1450, `onitama-card-boar.png` 471x276, `onitama-card-cobra.png` 471x276, `onitama-card-crab.png` 471x276, `onitama-card-crane.png` 471x276, `onitama-card-dragon.png` 471x276, `onitama-card-eel.png` 471x276, `onitama-card-elephant.png` 471x276, `onitama-card-frog.png` 471x276, `onitama-card-goose.png` 471x276, `onitama-card-horse.png` 471x276, `onitama-card-mantis.png` 471x276, `onitama-card-monkey.png` 471x276, `onitama-card-ox.png` 471x276, `onitama-card-rabbit.png` 471x276, `onitama-card-rooster.png` 471x276, `onitama-card-tiger.png` 471x276, `onitama-red-master.png` 240x210, `onitama-red-student.png` 240x210.
- **Not in the batch (kept as is):** none: the board, 4 pieces and all 16 cards are covered, in one style.
- **Checked offline:** the artboards were re-rendered with these files and re-measured on port 9661 (`group-a-v2/work/assets-v2-measure.txt`). The grid and pieces line up, the boards are unchanged in size (≥ BGA at every desktop size), and the measures are clean. Side-by-sides are regenerated in صفحهٔ همان بازی روی بوم (جدول Canvas map در `design/HANDOFF-ALL.md`).
- **Live chunks:** unchanged and still valid. The proof sizes and moves DOM nodes by class; it never names an image file.

| # | where | today | change |
| --- | --- | --- | --- |
| ON-A1 | `games/onitama/src/art/` | the v1 art (low resolution) | copy the delivered files from `GPT-ASSETS/OUT/onitama/` over the same names (21 files). Same names and the same aspect ratios, drawn to the site's coordinates («OUT/SOURCES.md» (فایل کارگاه طراحی؛ در این زیپ نیست)), so no geometry or import change except the rows below |
| ON4 | `renderer.tsx:13-22` (`CARD_ART`) | 7 of the 16 cards have art; the other 9 draw a plain card | import the 9 new faces (`crab, crane, dragon, eel, goose, horse, ox, rooster, tiger`) and add them to `CARD_ART`; the plain-card fallback then never shows. **All 16 cards now match:** the 7 v1 cards (boar, cobra, elephant, frog, mantis, monkey, rabbit) were redrawn in the new style (owner's redo, delivered 2026-11-29 16:21, same names, 471×276). Copy all 16 files over `games/onitama/src/art/` |
