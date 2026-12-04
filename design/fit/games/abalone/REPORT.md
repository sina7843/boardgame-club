# abalone (آبالون) v2: BGA layout on the live page (CP3, prepared offline 2026-11-29; live run pending «Chrome OK»)

Rule 2, sources and shell are as in `../backgammon/REPORT.md`.
- **Design target:** [«میز بازی‌ها: گروه‌ها ۱» › 1. آبالون (گروه الف)](https://claude.ai/artifact/WtuLGubzzb81pLzevU1sP8#page-abalone) (CP2 passed; board centred).
- **Zones:** `../../frames/group-a/bga-zones.md`, CP2 row «abalone».
- **Reference:** closest captured: BGA Reversi 954109120 (no live BGA Abalone table).
- **Live table:** the tutorial `/tables/7c837d3d-a5e0-42f9-9c63-37c08f17e6e7` («workers/group-a/tables.json» (فایل کارگاه طراحی؛ در این زیپ نیست)). It renders in `GameView`, not framed, with `DockSlot` inline (`Table.tsx:744`).

## 1. Files
`fit-proof.css` (after `../../frames/gd-shell.css` + `../../frames/ga-board.css`), `config.js`, `fit-proof.css` (built by `node group-a-v2/tools/chunk.js abalone`), and `data/` (filled at the Chrome turn). Lint: abalone 28 classes, 0 missing.

## 2. Zone table (BGA or reference → ours on the live DOM)
| | BGA / reference | live DOM today (tutorial) | how (proof) | code |
| --- | --- | --- | --- | --- |
| A | top bar 62 + instruction 52 | `.tbl-top` game bar + `.tbl-dock` row | merged bar (shared, SH1/SH2) | SH1, SH2 |
| B | one fixed board, centred (Reversi) | `svg.abl-board` capped (`renderer.css:16`) | `var(--fp-board)` with aspect 705/659, centred; zoom column left | AB1, B1 |
| C | counts in the panels | `.abl__bar` (sides with the pushed-off tray) above the board (`renderer.tsx:118-126`) | moved to the top of the rail | AB2 |
| D | – | `.abl__actions` under the board (`:180-182`) | moved into the dock = the merged bar | AB3 |
| H | log | `.tbl-moves` | the only feed, max 300 px (shared) | SH3 |
| I | – | tutorial card | foot of the rail, collapsed (shared) | SH5 |

## 3. Measurements

**Live run 2026-11-30** (Claude in Chrome, Metiow, this tutorial table; one timestamped line per size in `data/live-2026-11-30.txt`; matrix `../../frames/group-a/MATRIX.md`):

```
2026-11-30T01:54:20+03:30 before 2560x1215 page 1235 board 720x673 => PASS | after 2560x1215 page 1215 board 1189x1111 sides 2@224x35 sticky true pop inline-end => PASS
2026-11-30T01:54:48+03:30 before 1920x1080 page 1260 board 720x673 => PASS | after 1920x1080 page 1080 board 1044x976 sticky true pop inline-end => PASS
2026-11-30T01:55:13+03:30 before 1440x900 page 1286 board 720x673 => PASS | after 1440x900 page 900 board 852x796 sticky true pop inline-end => PASS
2026-11-30T01:55:46+03:30 after 768x1024 [board] page 1090 board 727x680 => PASS | [players] => PASS; after 390x844 [board] page 844 board 364x340 => PASS | [players] => PASS. GAME DONE: all PASS
```
To fill at the Chrome turn with `await __gdAll('abalone')`. Expected (artboards): board 1210 / 1066 / 873 wide at 2560×1215 / 1920 / 1440; 760 / 382 at 768 / 390 (Reversi 520). The board is whole on the first screen at every desktop size.

## 5. What the proof can't do in CSS (code only)
Per-player stats inside each rail card (the proof moves the renderer's own row into the rail). High-resolution art is on the owner's GPT list.

## 6. Code changes
### 6.1 Shell
As in `../backgammon/REPORT.md` §6.1 (SH1–SH15; SH6 = GameView BGA variant for real and tutorial tables). B1 (ZoomBoard controls as a column at the board's left) is shared: `../backgammon/REPORT.md` §6.2.

### 6.2 Code changes, file:line (`games/abalone/src/`)
| # | where | today | change |
| --- | --- | --- | --- |
| AB1 | `renderer.css:16` (`.abl-board`) | capped by `--gf-b` | `inline-size: max(520px, min(<free column>, (100dvh − bar − 48px) × 705/659))` |
| AB2 | `renderer.tsx:118-126` | sides row above the board | pushed-off tray + marbles on the board in each rail card |
| AB3 | `renderer.tsx:180-182` | tutorial: actions inline | bar slot in tutorials too (SH1) |

### 6.3 Assets delivered (owner's second GPT batch, 2026-11-29)
- **Delivered:** `abalone-black-marble.png` 128x128, `abalone-board.png` 1551x1450, `abalone-white-marble.png` 128x128.
- **Not in the batch (kept as is):** `move-arrow`, `selected-marble` (not in the batch).
- **Checked offline:** the artboards were re-rendered with these files and re-measured on port 9661 (`group-a-v2/work/assets-v2-measure.txt`). The grid and pieces line up, the boards are unchanged in size (≥ BGA at every desktop size), and the measures are clean. Side-by-sides are regenerated in صفحهٔ همان بازی روی بوم (جدول Canvas map در `design/HANDOFF-ALL.md`).
- **Live chunks:** unchanged and still valid. The proof sizes and moves DOM nodes by class; it never names an image file.

| # | where | today | change |
| --- | --- | --- | --- |
| AB-A1 | `games/abalone/src/art/` | the v1 art (low resolution) | copy the delivered files from `GPT-ASSETS/OUT/abalone/` over the same names (3 files). Same names and the same aspect ratios, drawn to the site's coordinates («OUT/SOURCES.md» (فایل کارگاه طراحی؛ در این زیپ نیست)), so no geometry or import change except the rows below |
