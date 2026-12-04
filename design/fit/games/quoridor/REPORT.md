# quoridor (کوریدور) v2: BGA layout on the live page (CP3, prepared offline 2026-11-29; live run pending «Chrome OK»)

Rule 2, sources and shell are as in `../backgammon/REPORT.md`.
- **Design target:** [«میز بازی‌ها: گروه‌ها ۱» › 10. کوریدور (گروه الف)](https://claude.ai/artifact/WtuLGubzzb81pLzevU1sP8#page-quoridor) (CP2 passed; board centred).
- **Zones:** `../../frames/group-a/bga-zones.md`, CP2 row «quoridor».
- **Reference:** BGA Quoridor 953584800 («ref/bga-capture/quoridor/» (فایل کارگاه طراحی؛ در این زیپ نیست)).
- **Live table:** the tutorial `/tables/61752fab-07bf-46a9-8b2b-3014c21e75bb` («workers/group-a/tables.json» (فایل کارگاه طراحی؛ در این زیپ نیست)). It renders in `GameView`, not framed, with `DockSlot` inline (`Table.tsx:744`).

## 1. Files
`fit-proof.css` (after `../../frames/gd-shell.css` + `../../frames/ga-board.css`), `config.js`, `fit-proof.css` (built by `node group-a-v2/tools/chunk.js quoridor`), and `data/` (filled at the Chrome turn). Lint: quoridor 28 classes, 0 missing.

## 2. Zone table (BGA or reference → ours on the live DOM)
| | BGA / reference | live DOM today (tutorial) | how (proof) | code |
| --- | --- | --- | --- | --- |
| A | top bar 62 + instruction 52 | `.tbl-top` game bar + `.tbl-dock` row | merged bar (shared, SH1/SH2) | SH1, SH2 |
| B | board 628×603 fixed, centred | `svg.qd-board`, `min(100%, var(--gf-b, 760px))` (`renderer.css:14`) | `var(--fp-board)`, centred; zoom column left (shared) | QD1, B1 |
| C | walls left + goal arrow in the panels | `ul.qd__players` above the board (`renderer.tsx:127-138`) | moved to the top of the rail | QD2 |
| D | no buttons (fences placed on the grooves) | `.qd__tools` segmented «مهره / دیوار افقی / دیوار عمودی» under the board (`:96-104`, `:208`) | moved into the dock = the merged bar; the «R» key hint hidden there | QD3 |
| H | log | `.tbl-moves` | the only feed, max 300 px (shared) | SH3 |
| I | – | tutorial card | foot of the rail, collapsed (shared) | SH5 |

## 3. Measurements

**Live run 2026-11-30** (Claude in Chrome, Metiow, this tutorial table; one timestamped line per size in `data/live-2026-11-30.txt`; matrix `../../frames/group-a/MATRIX.md`):

```
2026-11-30T01:43:33+03:30 before 2560x1215 page 1300 board 760x730 => PASS | after 2560x1215 page 1215 board 1157x1111 sticky true pop inline-end => PASS
2026-11-30T01:43:55+03:30 before 1920x1080 page 1300 board 760x730 => PASS | after 1920x1080 page 1080 board 1016x976 sticky true (no hover target shown this run) => PASS
2026-11-30T01:44:19+03:30 before 1440x900 page 1351 board 760x730 => PASS | after 1440x900 page 900 board 829x796 sticky true pop inline-end => PASS
2026-11-30T01:44:47+03:30 after 768x1024 [board] page 1153 board 727x698 => PASS | [players] => PASS; after 390x844 [board] page 844 board 364x350 => PASS | [players] => PASS. GAME DONE: all PASS
```
To fill at the Chrome turn with `await __gdAll('quoridor')`. Expected (artboards): 1178 / 1037 / 850 wide at 2560×1215 / 1920 / 1440; 760 / 382 at 768 / 390 (BGA 628×603 fixed). The board is whole on the first screen at every desktop size.

## 5. What the proof can't do in CSS (code only)
Per-player stats inside each rail card (the proof moves the renderer's own row into the rail). High-resolution art is on the owner's GPT list.

## 6. Code changes
### 6.1 Shell
As in `../backgammon/REPORT.md` §6.1 (SH1–SH15; SH6 = GameView BGA variant for real and tutorial tables). B1 (ZoomBoard controls as a column at the board's left) is shared: `../backgammon/REPORT.md` §6.2.

### 6.2 Code changes, file:line (`games/quoridor/src/`)
| # | where | today | change |
| --- | --- | --- | --- |
| QD1 | `renderer.css:14` (`.qd-board`) | `inline-size: min(100%, var(--gf-b, 760px))` | `inline-size: max(628px, min(<free column>, (100dvh − bar − 48px) × 1.041))`; phone 100 % |
| QD2 | `renderer.tsx:127-138` (`.qd__players`) | players row above the board | walls left + steps to goal in each rail card (`RailSlot`) |
| QD3 | `renderer.tsx:208` (`tools`) | `framed ? <DockSlot> : tools` — inline in tutorials | in the BGA layout always into the bar slot (`BarSlot`, SH1); the keyboard hint moves to the tooltip |

### 6.3 Assets delivered (owner's second GPT batch, 2026-11-29)
- **Delivered:** `quoridor-board.png` 1508x1447, `quoridor-pawn-brown.png` 160x160, `quoridor-pawn-gold.png` 160x160, `quoridor-pawn-green.png` 160x160, `quoridor-pawn-red.png` 160x160, `quoridor-wall-h.png` 315x27, `quoridor-wall-v.png` 27x315.
- **Not in the batch (kept as is):** none.
- **Checked offline:** the artboards were re-rendered with these files and re-measured on port 9661 (`group-a-v2/work/assets-v2-measure.txt`). The grid and pieces line up, the boards are unchanged in size (≥ BGA at every desktop size), and the measures are clean. Side-by-sides are regenerated in صفحهٔ همان بازی روی بوم (جدول Canvas map در `design/HANDOFF-ALL.md`).
- **Live chunks:** unchanged and still valid. The proof sizes and moves DOM nodes by class; it never names an image file.

| # | where | today | change |
| --- | --- | --- | --- |
| QD-A1 | `games/quoridor/src/art/` | the v1 art (low resolution) | copy the delivered files from `GPT-ASSETS/OUT/quoridor/` over the same names (7 files). Same names and the same aspect ratios, drawn to the site's coordinates («OUT/SOURCES.md» (فایل کارگاه طراحی؛ در این زیپ نیست)), so no geometry or import change except the rows below |
