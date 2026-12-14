# go (گو) v2: BGA layout on the live page (CP3, prepared offline 2026-11-29; live run pending «Chrome OK»)

Rule 2, sources and shell are as in `../backgammon/REPORT.md`.
- **Design target:** [«میز بازی‌ها: گروه‌ها ۱» › 11. گو (گروه الف)](https://claude.ai/artifact/WtuLGubzzb81pLzevU1sP8#page-go) (CP2 passed; board centred).
- **Zones:** `../../frames/group-a/bga-zones.md`, CP2 row «go».
- **Reference:** closest captured: BGA Reversi (Classic Go had no live table).
- **Live table:** the tutorial `/tables/3402a4c7-db78-49c4-b5da-96b3405bc31e` («workers/group-a/tables.json» (فایل کارگاه طراحی؛ در این زیپ نیست)). It renders in `GameView`, not framed, with `DockSlot` inline (`Table.tsx:744`).

## 1. Files
`fit-proof.css` (after `../../frames/gd-shell.css` + `../../frames/ga-board.css`), `config.js`, `fit-proof.css` (built by `node group-a-v2/tools/chunk.js go`), and `data/` (filled at the Chrome turn). Lint: go 27 classes, 0 missing.

## 2. Zone table (BGA or reference → ours on the live DOM)
| | BGA / reference | live DOM today (tutorial) | how (proof) | code |
| --- | --- | --- | --- | --- |
| A | top bar 62 + instruction 52 | `.tbl-top` game bar + `.tbl-dock` row | merged bar (shared, SH1/SH2) | SH1, SH2 |
| B | fixed square board, centred (Reversi) | `svg.go-board` capped at 760 (`renderer.css:16`) | `var(--fp-board)`, centred; zoom column left | GO1, B1 |
| C | counts in the panels | `.go__bar` (captures, komi, score) above the board (`renderer.tsx:90-100`) | moved to the top of the rail | GO2 |
| D | pass in the instruction strip | `.go__actions` (pass / accept / resume) under the board (`:140`) | moved into the dock = the merged bar | GO3 |
| H | log | `.tbl-moves` | the only feed, max 300 px (shared) | SH3 |
| I | – | tutorial card | foot of the rail, collapsed (shared) | SH5 |

## 3. Measurements

**Live run 2026-11-30** (Claude in Chrome, Metiow, this tutorial table; one timestamped line per size in `data/live-2026-11-30.txt`; matrix `../../frames/group-a/MATRIX.md`):

```
2026-11-30T01:45:10+03:30 before 2560x1215 page 1411 board 760x760 => PASS | after 2560x1215 page 1215 board 1111x1111 sticky true pop inline-end => PASS
2026-11-30T01:45:33+03:30 before 1920x1080 page 1411 board 760x760 => PASS | after 1920x1080 page 1080 board 976x976 sticky true pop inline-end => PASS
2026-11-30T01:45:57+03:30 before 1440x900 page 1436 board 760x760 => PASS | after 1440x900 page 900 board 796x796 sticky true pop inline-end => PASS
2026-11-30T01:46:26+03:30 after 768x1024 [board] page 1182 board 727x727 => PASS | [players] => PASS; after 390x844 [board] page 844 board 364x364 => PASS | [players] => PASS. GAME DONE: all PASS
```
To fill at the Chrome turn with `await __gdAll('go')`. Expected (artboards): 1131 / 996 / 816 square at 2560×1215 / 1920 / 1440; 760 / 382 at 768 / 390 (Reversi 520). The tutorial is 9×9 (`definition.ts:70`); the box is the same for every n. The board is whole on the first screen at every desktop size.

## 5. What the proof can't do in CSS (code only)
Per-player stats inside each rail card (the proof moves the renderer's own row into the rail). High-resolution art is on the owner's GPT list.

## 6. Code changes
### 6.1 Shell
As in `../backgammon/REPORT.md` §6.1 (SH1–SH15; SH6 = GameView BGA variant for real and tutorial tables). B1 (ZoomBoard controls as a column at the board's left) is shared: `../backgammon/REPORT.md` §6.2.

### 6.2 Code changes, file:line (`games/go/src/`)
| # | where | today | change |
| --- | --- | --- | --- |
| GO1 | `renderer.css:16` (`.go-board`) | `max-inline-size: min(760px, var(--gf-b))` | `inline-size: max(520px, min(<free column>, 100dvh − bar − 48px)); max-inline-size: none` |
| GO2 | `renderer.tsx:90-100` (`.go__bar`) | sides row above the board | captures / komi / score in each rail card |
| GO3 | `renderer.tsx:89,140` | tutorial: pass button inline under the board | bar slot in tutorials too (SH1) |

### 6.3 Assets delivered (owner's second GPT batch, 2026-11-29)
- **Delivered:** `go-black.png` 160x160, `go-board-13c.png` 1460x1568, `go-board-19.png` 1460x1576, `go-board-9.png` 1460x1558, `go-white.png` 160x160.
- **Not in the batch (kept as is):** `ko`, `last`, `terr-black/white` markers (not in the batch).
- **Checked offline:** the artboards were re-rendered with these files and re-measured on port 9661 (`group-a-v2/work/assets-v2-measure.txt`). The grid and pieces line up, the boards are unchanged in size (≥ BGA at every desktop size), and the measures are clean. Side-by-sides are regenerated in صفحهٔ همان بازی روی بوم (جدول Canvas map در `design/HANDOFF-ALL.md`).
- **Live chunks:** unchanged and still valid. The proof sizes and moves DOM nodes by class; it never names an image file.

| # | where | today | change |
| --- | --- | --- | --- |
| GO-A1 | `games/go/src/art/` | the v1 art (low resolution) | copy the delivered files from `GPT-ASSETS/OUT/go/` over the same names (5 files). Same names and the same aspect ratios, drawn to the site's coordinates («OUT/SOURCES.md» (فایل کارگاه طراحی؛ در این زیپ نیست)), so no geometry or import change except the rows below |
