# checkers (چکرز) v2: BGA layout on the live page (CP3, prepared offline 2026-11-29; live run pending «Chrome OK»)

Rule 2, sources and shell are as in `../backgammon/REPORT.md`.
- **Design target:** [«میز بازی‌ها: گروه‌ها ۱» › 8. چکرز (گروه الف)](https://claude.ai/artifact/WtuLGubzzb81pLzevU1sP8#page-checkers) (CP2 passed; board centred).
- **Zones:** `../../frames/group-a/bga-zones.md`, CP2 row «checkers».
- **Reference:** closest captured: BGA Reversi; v1 BGA spectator shot 953554192 ([«میز بازی‌ها: گروه‌ها ۱» › 8. چکرز (گروه الف)](https://claude.ai/artifact/WtuLGubzzb81pLzevU1sP8#page-checkers)): board ≈636 centred, captured pile beside it.
- **Live table:** the tutorial `/tables/6ed7f8af-b1b9-4be0-9fe0-7028d780b073` («workers/group-a/tables.json» (فایل کارگاه طراحی؛ در این زیپ نیست)). It renders in `GameView`, not framed, with `DockSlot` inline (`Table.tsx:744`).

## 1. Files
`fit-proof.css` (after `../../frames/gd-shell.css` + `../../frames/ga-board.css`), `config.js`, `fit-proof.css` (built by `node group-a-v2/tools/chunk.js checkers`), and `data/` (filled at the Chrome turn). Lint: checkers 30 classes, 0 missing.

## 2. Zone table (BGA or reference → ours on the live DOM)
| | BGA / reference | live DOM today (tutorial) | how (proof) | code |
| --- | --- | --- | --- | --- |
| A | top bar 62 + instruction 52 | `.tbl-top` game bar + `.tbl-dock` row | merged bar (shared, SH1/SH2) | SH1, SH2 |
| B | board ≈636 fixed, centred | `svg.ck-board` capped at 720 (`renderer.css:19`) | `var(--fp-board)` (side column subtracted), centred with the side | CK1, B1 |
| C | captured pile beside the board | `.ck__bar` (both sides: count, captured pieces, variant) above the board (`renderer.tsx:171-183`) | kept in the felt as the side column right of the board (grid `auto 110px`), one card per side | CK2 |
| D | – | `.ck__actions` (draw offer, accept, «انتخاب دوباره») under the board (`:246-252`) | moved into the dock = the merged bar | CK3 |
| E | log in the rail | `ol.ck__history` (last 8 moves) under the board (`:255`) | hidden; the rail log (`.tbl-moves`) is the feed | CK4 |
| H | log | `.tbl-moves` | the only feed, max 300 px (shared) | SH3 |
| I | – | tutorial card | foot of the rail, collapsed (shared) | SH5 |

## 3. Measurements

**Live run 2026-11-30** (Claude in Chrome, Metiow, this tutorial table; one timestamped line per size in `data/live-2026-11-30.txt`; matrix `../../frames/group-a/MATRIX.md`):

```
2026-11-30T01:46:50+03:30 before 2560x1215 page 1331 board 720x720 => PASS | after 2560x1215 page 1227 (12 px page scroll) board 1111x1111 sticky true (no captured pieces yet, so no hover target) => PASS
2026-11-30T01:47:12+03:30 before 1920x1080 page 1331 board 720x720 => PASS | after 1920x1080 page 1092 board 976x976 sticky true => PASS
2026-11-30T01:47:33+03:30 before 1440x900 page 1357 board 720x720 => PASS | after 1440x900 page 912 board 796x796 sticky true => PASS
2026-11-30T01:48:00+03:30 after 768x1024 [board] page 1211 board 727x727 => PASS | [players] => PASS; after 390x844 [board] page 844 board 349x349 => PASS | [players] => PASS. GAME DONE: all PASS
```
To fill at the Chrome turn with `await __gdAll('checkers')`. Expected (artboards): board 1131 / 996 / 816 at 2560×1215 / 1920 / 1440 with the 110 px side column of both sides + captured pieces; 760 / 382 at 768 / 390, side as a strip under it. The board is whole on the first screen at every desktop size.

## 5. What the proof can't do in CSS (code only)
Per-player stats inside each rail card (the proof moves the renderer's own row into the rail). High-resolution art is on the owner's GPT list.

## 6. Code changes
### 6.1 Shell
As in `../backgammon/REPORT.md` §6.1 (SH1–SH15; SH6 = GameView BGA variant for real and tutorial tables). B1 (ZoomBoard controls as a column at the board's left) is shared: `../backgammon/REPORT.md` §6.2.

### 6.2 Code changes, file:line (`games/checkers/src/`)
| # | where | today | change |
| --- | --- | --- | --- |
| CK1 | `renderer.css:19` (`.ck-board`) | `max-inline-size: min(720px, var(--gf-b))` | `inline-size: max(636px, min(<free column − 122px>, 100dvh − bar − 48px))` |
| CK2 | `renderer.tsx:171-183` + `renderer.css` (`.ck`, `.ck__bar`) | sides row above the board | desktop: `.ck` grid `auto 110px`, the sides as a column beside the board (BGA pile); phone: a strip under it |
| CK3 | `renderer.tsx:170,246` | tutorial: actions inline under the board | bar slot in tutorials too (SH1) |
| CK4 | `renderer.tsx:255` (`.ck__history`) | a second move list under the board | drop it in the BGA layout (the rail log is the feed) |

### 6.3 Assets delivered (owner's second GPT batch, 2026-11-29)
- **Delivered:** `checkers-black-king.png` 128x128, `checkers-black-man.png` 128x128, `checkers-board.png` 1400x1400, `checkers-white-king.png` 128x128, `checkers-white-man.png` 128x128.
- **Not in the batch (kept as is):** none.
- **Checked offline:** the artboards were re-rendered with these files and re-measured on port 9661 (`group-a-v2/work/assets-v2-measure.txt`). The grid and pieces line up, the boards are unchanged in size (≥ BGA at every desktop size), and the measures are clean. Side-by-sides are regenerated in صفحهٔ همان بازی روی بوم (جدول Canvas map در `design/HANDOFF-ALL.md`).
- **Live chunks:** unchanged and still valid. The proof sizes and moves DOM nodes by class; it never names an image file.

| # | where | today | change |
| --- | --- | --- | --- |
| CK-A1 | `games/checkers/src/art/` | the v1 art (low resolution) | copy the delivered files from `GPT-ASSETS/OUT/checkers/` over the same names (5 files). Same names and the same aspect ratios, drawn to the site's coordinates («OUT/SOURCES.md» (فایل کارگاه طراحی؛ در این زیپ نیست)), so no geometry or import change except the rows below |
