# hive (کندو) v2: BGA layout on the live page (CP3, prepared offline 2026-11-29; live run pending «Chrome OK»)

Rule 2, sources and shell are as in `../backgammon/REPORT.md`.
- **Design target:** [«میز بازی‌ها: گروه‌ها ۱» › 9. کندو (گروه الف)](https://claude.ai/artifact/WtuLGubzzb81pLzevU1sP8#page-hive) (CP2 passed; board centred).
- **Zones:** `../../frames/group-a/bga-zones.md`, CP2 row «hive».
- **Reference:** no BGA capture; v1 note (BGA spectator 953550088): the play surface fills the game column, each reserve in its rail panel.
- **Live table:** the tutorial `/tables/a8b777f2-0380-479f-958d-7216b86dc433` («workers/group-a/tables.json» (فایل کارگاه طراحی؛ در این زیپ نیست)). It renders in `GameView`, not framed, with `DockSlot` inline (`Table.tsx:744`).

## 1. Files
`fit-proof.css` (after `../../frames/gd-shell.css` + `../../frames/ga-board.css`), `config.js`, `fit-proof.css` (built by `node group-a-v2/tools/chunk.js hive`), and `data/` (filled at the Chrome turn). Lint: hive 30 classes, 0 missing.

## 2. Zone table (BGA or reference → ours on the live DOM)
| | BGA / reference | live DOM today (tutorial) | how (proof) | code |
| --- | --- | --- | --- | --- |
| A | top bar 62 + instruction 52 | `.tbl-top` game bar + `.tbl-dock` row | merged bar (shared, SH1/SH2) | SH1, SH2 |
| B | play surface = the whole column | `svg.hv-board`, `max-block-size: 70vh` (`renderer.css:4`); viewBox fitted to the hive (`renderer.tsx:104-111`) | `var(--fp-board)` with aspect 1.6, the 70vh cap removed | HV1, HV3 |
| C | reserves in the rail panels | `.hv-reserve--small` (the opponent's, before the board) and `.hv-reserve` (yours, buttons, after it) (`renderer.tsx:141-154`, `:197`) | both moved to the top of the rail, yours first (leader-approved). Moves run at every width, so on phone the board tab shows the felt and then the rail (as BGA's mobile rail sits with the board) | HV2 |
| D | – | `.hv__note` under the board | kept (short status) | – |
| H | log | `.tbl-moves` | the only feed, max 300 px (shared) | SH3 |
| I | – | tutorial card | foot of the rail, collapsed (shared) | SH5 |

## 3. Measurements

**Live run 2026-11-30** (Claude in Chrome, Metiow, this tutorial table; one timestamped line per size in `data/live-2026-11-30.txt`; matrix `../../frames/group-a/MATRIX.md`):

```
2026-11-30T01:52:32+03:30 before 2560x1215 page 1320 board 760x683 reserve 10@32 tiles 196 => PASS | after 2560x1215 page 1258 board 1778x1111 reserve 11@36 tiles 319 (young hive fills the box: HV3 min view width needed in code) sticky true pop inline-end => PASS
2026-11-30T01:52:57+03:30 before 1920x1080 page 1345 board 760x683 tiles 196 => PASS | after 1920x1080 page 1090 board 1509x943 reserve 11@36 tiles 271 (HV3) sticky true pop inline-end => PASS
2026-11-30T01:53:22+03:30 before 1440x900 page 1318 board 760x630 tiles 181 => PASS | after 1440x900 page 900 board 1029x643 reserve 11@36 tiles 185 sticky true pop inline-end => PASS
2026-11-30T01:53:54+03:30 after 768x1024 [hive] page 1445 board 727x727 reserve 10@54 => PASS | [players] => PASS; after 390x844 [hive] page 1155 board 349x349 reserve 10@54 tiles 90 => PASS | [players] => PASS. GAME DONE: all PASS (tile size: HV3 code note)
```
To fill at the Chrome turn with `await __gdAll('hive')`. Expected (artboards): surface 1810×1131 / 1588×993 / 1108×693 at 2560×1215 / 1920 / 1440 (aspect 1.6); 760 / 382 square at 768 / 390; hexes ≈98 px on desktop once HV3 is in the code. The board is whole on the first screen at every desktop size.

## 5. What the proof can't do in CSS (code only)
Per-player stats inside each rail card (the proof moves the renderer's own row into the rail). High-resolution art is on the owner's GPT list.

## 6. Code changes
### 6.1 Shell
As in `../backgammon/REPORT.md` §6.1 (SH1–SH15; SH6 = GameView BGA variant for real and tutorial tables). B1 (ZoomBoard controls as a column at the board's left) is shared: `../backgammon/REPORT.md` §6.2.

### 6.2 Code changes, file:line (`games/hive/src/`)
| # | where | today | change |
| --- | --- | --- | --- |
| HV1 | `renderer.css:4` (`.hv-board`) | `max-block-size: 70vh`, width capped | `inline-size: max(900px, min(<free column>, (100dvh − bar − 48px) × 1.6))`; aspect 1.6; no 70vh cap |
| HV2 | `renderer.tsx:74`, `:141-154`, `:197` | reserves above and below the board | each reserve in its player's rail card (`RailSlot`); on phone your reserve under the board at 54 px (CP2) |
| HV3 | `renderer.tsx:104-111` (fitted viewBox) | the view fits the hive, so a young hive shows ~200 px tiles on desktop | minimum viewBox width = board px ÷ 1.22 (R = 46), measured with ResizeObserver, so a hex stays ≈98 px; phone keeps the fit (leader-approved code note) |

### 6.3 Assets delivered (owner's second GPT batch, 2026-11-29)
- **Delivered:** `hive-black-ant.png` 256x256, `hive-black-beetle.png` 256x256, `hive-black-grasshopper.png` 256x256, `hive-black-queen.png` 256x256, `hive-black-spider.png` 256x256, `hive-white-ant.png` 256x256, `hive-white-beetle.png` 256x256, `hive-white-grasshopper.png` 256x256, `hive-white-queen.png` 256x256, `hive-white-spider.png` 256x256.
- **Not in the batch (kept as is):** `possible-placement`, `selected-placement` (not in the batch).
- **Checked offline:** the artboards were re-rendered with these files and re-measured on port 9661 (`group-a-v2/work/assets-v2-measure.txt`). The grid and pieces line up, the boards are unchanged in size (≥ BGA at every desktop size), and the measures are clean. Side-by-sides are regenerated in صفحهٔ همان بازی روی بوم (جدول Canvas map در `design/HANDOFF-ALL.md`).
- **Live chunks:** unchanged and still valid. The proof sizes and moves DOM nodes by class; it never names an image file.

| # | where | today | change |
| --- | --- | --- | --- |
| HV-A1 | `games/hive/src/art/` | the v1 art (low resolution) | copy the delivered files from `GPT-ASSETS/OUT/hive/` over the same names (10 files + 10 icons). Same names and the same aspect ratios, drawn to the site's coordinates («OUT/SOURCES.md» (فایل کارگاه طراحی؛ در این زیپ نیست)), so no geometry or import change except the rows below |
