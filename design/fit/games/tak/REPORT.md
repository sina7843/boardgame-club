# tak (تاک) v2: BGA layout on the live page (CP3, prepared offline 2026-11-29; live run pending «Chrome OK»)

Rule 2, sources and shell are as in `../backgammon/REPORT.md`.
- **Design target:** [«میز بازی‌ها: گروه‌ها ۱» › 4. تاک (گروه الف)](https://claude.ai/artifact/WtuLGubzzb81pLzevU1sP8#page-tak) (CP2 passed; board centred).
- **Zones:** `../../frames/group-a/bga-zones.md`, CP2 row «tak».
- **Reference:** closest captured: BGA Quoridor 953584800 (Tak is not on BGA; README: Hex / Pente, not captured).
- **Live table:** the tutorial `/tables/f336aca3-b952-43a4-bed5-a3780302b6a3` («workers/group-a/tables.json» (فایل کارگاه طراحی؛ در این زیپ نیست)). It renders in `GameView`, not framed, with `DockSlot` inline (`Table.tsx:744`).

## 1. Files
`fit-proof.css` (after `../../frames/gd-shell.css` + `../../frames/ga-board.css`), `config.js`, `fit-proof.css` (built by `node group-a-v2/tools/chunk.js tak`), and `data/` (filled at the Chrome turn). Lint: tak 32 classes, 0 missing.

## 2. Zone table (BGA or reference → ours on the live DOM)
| | BGA / reference | live DOM today (tutorial) | how (proof) | code |
| --- | --- | --- | --- | --- |
| A | top bar 62 + instruction 52 | `.tbl-top` game bar + `.tbl-dock` row | merged bar (shared, SH1/SH2) | SH1, SH2 |
| B | board 628 fixed, centred (Quoridor) | `svg.tak-board` capped (`renderer.css:10`) | `var(--fp-board)`, centred; zoom column left | TK1, B1 |
| C | stock in the panels | `.tak__bar` (stones / capstones left) above the board (`renderer.tsx:170-178`) | moved to the top of the rail | TK2 |
| D | – | `.tak__tools` (stone kind, lift count, cancel) under the board (`:137-157`, placed at `:204`) | moved into the dock = the merged bar | TK3 |
| H | log | `.tbl-moves` | the only feed, max 300 px (shared) | SH3 |
| I | – | tutorial card | foot of the rail, collapsed (shared) | SH5 |

## 3. Measurements

**Live run 2026-11-30** (Claude in Chrome, Metiow, this tutorial table; one timestamped line per size in `data/live-2026-11-30.txt`; matrix `../../frames/group-a/MATRIX.md`):

```
2026-11-30T01:58:23+03:30 before 2560x1215 page 1334 board 720x720 => PASS | after 2560x1215 page 1215 board 1111x1111 kind buttons in bar sticky true pop inline-end => PASS
2026-11-30T01:58:46+03:30 before 1920x1080 page 1360 board 720x720 => PASS | after 1920x1080 page 1080 board 976x976 sticky true pop inline-end => PASS
2026-11-30T01:59:10+03:30 before 1440x900 page 1385 board 720x720 => PASS | after 1440x900 page 900 board 796x796 sticky true pop inline-end => PASS
2026-11-30T01:59:43+03:30 after 768x1024 [board] page 1182 board 727x727 => PASS | [players] => PASS; after 390x844 [board] page 852 board 349x349 => PASS | [players] => PASS. GAME DONE: all PASS
```
To fill at the Chrome turn with `await __gdAll('tak')`. Expected (artboards): board 1131 / 996 / 816 at 2560×1215 / 1920 / 1440; 760 / 382 at 768 / 390 (Quoridor 628). The board is whole on the first screen at every desktop size.

## 5. What the proof can't do in CSS (code only)
Per-player stats inside each rail card (the proof moves the renderer's own row into the rail). High-resolution art is on the owner's GPT list.

## 6. Code changes
### 6.1 Shell
As in `../backgammon/REPORT.md` §6.1 (SH1–SH15; SH6 = GameView BGA variant for real and tutorial tables). B1 (ZoomBoard controls as a column at the board's left) is shared: `../backgammon/REPORT.md` §6.2.

### 6.2 Code changes, file:line (`games/tak/src/`)
| # | where | today | change |
| --- | --- | --- | --- |
| TK1 | `renderer.css:10` (`.tak-board`) | capped by `--gf-b` | `inline-size: max(628px, min(<free column>, 100dvh − bar − 48px))` |
| TK2 | `renderer.tsx:170-178` | sides row above the board | stones, capstone and flats in each rail card |
| TK3 | `renderer.tsx:137-157`, `:204` | tutorial: tools inline | bar slot in tutorials too (SH1) |

### 6.3 Assets delivered (owner's second GPT batch, 2026-11-29)
- **Delivered:** `tak-board-4.png` 1440x1440, `tak-board-5.png` 1440x1440, `tak-board-6.png` 1440x1440.
- **Not in the batch (kept as is):** stones (160 px, fine).
- **Checked offline:** the artboards were re-rendered with these files and re-measured on port 9661 (`group-a-v2/work/assets-v2-measure.txt`). The grid and pieces line up, the boards are unchanged in size (≥ BGA at every desktop size), and the measures are clean. Side-by-sides are regenerated in صفحهٔ همان بازی روی بوم (جدول Canvas map در `design/HANDOFF-ALL.md`).
- **Live chunks:** unchanged and still valid. The proof sizes and moves DOM nodes by class; it never names an image file.

| # | where | today | change |
| --- | --- | --- | --- |
| TK-A1 | `games/tak/src/art/` | the v1 art (low resolution) | copy the delivered files from `GPT-ASSETS/OUT/tak/` over the same names (3 files). Same names and the same aspect ratios, drawn to the site's coordinates («OUT/SOURCES.md» (فایل کارگاه طراحی؛ در این زیپ نیست)), so no geometry or import change except the rows below |
