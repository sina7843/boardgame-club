# othello (اتللو) v2: BGA layout on the live page (CP3, prepared offline 2026-11-29; live run pending «Chrome OK»)

Rule 2, sources and shell are as in `../backgammon/REPORT.md`.
- **Design target:** [«میز بازی‌ها: گروه‌ها ۱» › 2. اتللو (گروه الف)](https://claude.ai/artifact/WtuLGubzzb81pLzevU1sP8#page-othello) (CP2 passed; board centred).
- **Zones:** `../../frames/group-a/bga-zones.md`, CP2 row «othello».
- **Reference:** BGA Reversi 954109120 («ref/bga-capture/reversi/» (فایل کارگاه طراحی؛ در این زیپ نیست)).
- **Live table:** the tutorial `/tables/9c4e7d32-d8b3-408b-9bff-f520c1812573` («workers/group-a/tables.json» (فایل کارگاه طراحی؛ در این زیپ نیست)). It renders in `GameView`, not framed, with `DockSlot` inline (`Table.tsx:744`).

## 1. Files
`fit-proof.css` (after `../../frames/gd-shell.css` + `../../frames/ga-board.css`), `config.js`, `fit-proof.css` (built by `node group-a-v2/tools/chunk.js othello`), and `data/` (filled at the Chrome turn). Lint: othello 26 classes, 0 missing.

## 2. Zone table (BGA or reference → ours on the live DOM)
| | BGA / reference | live DOM today (tutorial) | how (proof) | code |
| --- | --- | --- | --- | --- |
| A | top bar 62 + instruction 52 | `.tbl-top` game bar + `.tbl-dock` row | merged bar (shared, SH1/SH2) | SH1, SH2 |
| B | board 520 fixed, centred | `svg.oth-board` capped at 720 (`renderer.css:14,51`) | `var(--fp-board)` = max(520, min(free column, (100vh − bar − 48))), centred; zoom column at its left (shared) | OT1, B1 |
| C | disc counts in the panels | `.oth__score` (sides + share bar) above the board (`renderer.tsx:77-86`) | moved to the top of the rail (config `moves`) | OT2 |
| D | – | `.oth__note` pass note under the board | kept (a status line, short) | – |
| H | log | `.tbl-moves` | the only feed, max 300 px (shared) | SH3 |
| I | – | tutorial card | foot of the rail, collapsed (shared) | SH5 |

## 3. Measurements

**Live run 2026-11-30** (Claude in Chrome, Metiow, this tutorial table; one timestamped line per size in `data/live-2026-11-30.txt`; matrix `../../frames/group-a/MATRIX.md`):

```
2026-11-30T01:41:27+03:30 before 2560x1215 page 1234 board 720x720 sticky false => PASS
2026-11-30T01:41:54+03:30 after 2560x1215 page 1215 board 1111x1111 sticky true pop inline-end => PASS
2026-11-30T01:42:16+03:30 before 1920x1080 page 1259 board 720x720 => PASS | after 1920x1080 page 1080 board 976x976 sticky true pop inline-end => PASS
2026-11-30T01:42:40+03:30 before 1440x900 page 1259 board 720x720 => PASS | after 1440x900 page 900 board 796x796 sticky true pop inline-end => PASS
2026-11-30T01:43:10+03:30 after 768x1024 [board] page 1128 board 727x727 => PASS | [players] => PASS; after 390x844 [board] page 844 board 364x364 => PASS | [players] => PASS. GAME DONE: all PASS
```
To fill at the Chrome turn with `await __gdAll('othello')`. Expected (artboards): 1131 / 996 / 816 square at 2560×1215 / 1920 / 1440; 760 / 382 at 768 / 390 (BGA 520 fixed). The board is whole on the first screen at every desktop size.


**Re-check fix (2026-11-30, offline):**
- **Finding:** the leader's re-check saw `spill 1: div.oth-side--w over div.oth__score by 61px` at every desktop size. It was a real spill, not just box geometry. The renderer's score grid has two columns (`renderer.css:4`: `1fr 1fr`, `margin-inline: auto`), and in the 240 px rail each side gets about 106 px, less than its content. The white side then pushed out past the score block, and the block itself grew to 256 px, wider than the rail.
- **Fix:** in `fit-proof.css`, `.fp-othello .tbl-rail .oth__score { grid-template-columns: minmax(0, 1fr); inline-size: auto; margin-inline: 0 }`. In the rail the two sides now stack, one per row, at full rail width, like BGA's panels.
- **Verified offline:** a headless render of the real `renderer.css` plus the proof CSS in a 240 px rail. Before: white side 173 px wide, 42 px spill with a short name (61 px live with the tutorial name), block 256 px. After: both sides 224 px, spill 0, block 240 × 125. The rail is 240 at every desktop size, so this covers 2560, 1920 and 1440.
- Lint: 0 missing; chunks rebuilt.

## 5. What the proof can't do in CSS (code only)
Per-player stats inside each rail card (the proof moves the renderer's own row into the rail). High-resolution art is on the owner's GPT list.

## 6. Code changes
### 6.1 Shell
As in `../backgammon/REPORT.md` §6.1 (SH1–SH15; SH6 = GameView BGA variant for real and tutorial tables). B1 (ZoomBoard controls as a column at the board's left) is shared: `../backgammon/REPORT.md` §6.2.

### 6.2 Code changes, file:line (`games/othello/src/`)
| # | where | today | change |
| --- | --- | --- | --- |
| OT1 | `renderer.css:14,51` (`.oth-board`) | `max-inline-size: min(720px, var(--gf-b))` | `inline-size: max(520px, min(<free column>, 100dvh − bar − 48px)); max-inline-size: none`; phone 100 % |
| OT2 | `renderer.tsx:77-86` (`.oth__score`), `renderer.css:4` | counts row above the board when not framed; a 2-column grid (`1fr 1fr`, `margin-inline: auto`) | in the BGA layout, the counts go into each player's rail card (`RailSlot`); no row above the board. Until then, in the rail the score grid is one column at full width (`grid-template-columns: minmax(0,1fr); margin-inline: 0`), so the two sides stack and nothing spills (re-check fix) |

### 6.3 Assets delivered (owner's second GPT batch, 2026-11-29)
- **Delivered:** `othello-black-disc.png` 128x128, `othello-board.png` 1400x1400, `othello-white-disc.png` 128x128.
- **Not in the batch (kept as is):** none.
- **Checked offline:** the artboards were re-rendered with these files and re-measured on port 9661 (`group-a-v2/work/assets-v2-measure.txt`). The grid and pieces line up, the boards are unchanged in size (≥ BGA at every desktop size), and the measures are clean. Side-by-sides are regenerated in صفحهٔ همان بازی روی بوم (جدول Canvas map در `design/HANDOFF-ALL.md`).
- **Live chunks:** unchanged and still valid. The proof sizes and moves DOM nodes by class; it never names an image file.

| # | where | today | change |
| --- | --- | --- | --- |
| OT-A1 | `games/othello/src/art/` | the v1 art (low resolution) | copy the delivered files from `GPT-ASSETS/OUT/othello/` over the same names (3 files). Same names and the same aspect ratios, drawn to the site's coordinates («OUT/SOURCES.md» (فایل کارگاه طراحی؛ در این زیپ نیست)), so no geometry or import change except the rows below |
