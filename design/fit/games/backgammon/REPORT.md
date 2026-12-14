# Backgammon (تخته‌نرد) v2: BGA layout on the live page (CP3, prepared offline 2026-11-29; live run pending «Chrome OK»)

**Rule 2 (owner, 2026-11-27): exactly like BGA.**
- The page scrolls.
- No component scrolls inside itself; the log feed is the only exception.
- Nothing is shrunk to fit one screen.
- The board is at least BGA's size.
- There is one merged top bar.

**Sources**
- **Design target:** [«میز بازی‌ها: گروه‌ها ۱» › 5. تخته‌نرد (گروه الف)](https://claude.ai/artifact/WtuLGubzzb81pLzevU1sP8#page-backgammon) (CP1 and CP2 passed; board centred).
- **Zones:** `../../frames/group-a/bga-zones.md` §2 and the CP2 row «Backgammon».
- **BGA reference:** «ref/bga-capture/backgammon/» (فایل کارگاه طراحی؛ در این زیپ نیست) (live table 955049250, captured 2026-11-28).

**Live table:** the tutorial `/tables/7547f44a-9ebf-4b55-b345-d991b98e4ac8` (from «workers/group-a/tables.json» (فایل کارگاه طراحی؛ در این زیپ نیست)), as Metiow in the owner's Chrome.
- Tutorials render in `GameView` without the BGA variant (`Table.tsx:701`, renderer at `:744`).
- Inside `GameView` the renderer is not framed (`useInFrame()` is null), so it draws its own players row (`.bgm__players`).
- `DockSlot` renders its buttons inline (`DockSlotHost value={g.tutorial ? null : toDock}`, `Table.tsx:744`).
- Real tables use `FrameView` duel today; SH6 (GameView BGA variant for both) is a code item (leader, CP1).

## 1. Files
| file | what |
| --- | --- |
| `fit-proof.css` | the game part, scoped to `html.fp-backgammon`. It comes after the shared parts: `../../frames/gd-shell.css` (group D's live-proven shell: rail 240, merged bar, tutorial card collapsed at the rail foot, rail sticky only when it fits, hover portal, phone tabs) and `../../frames/ga-board.css` (group A: zoom column at the board's left, the board rule `--fp-board`). |
| `config.js` | the table path; the board and zones the runner must find (a run that finds none FAILS); DOM moves; hover sources; phone tabs |
| `fit-proof.css` | the pastes, each 3 KB or less. `00-ORDER.md` gives the order: TM's generic chunks 01–08b, then `20-…29-…` here. Built by `node group-a-v2/tools/chunk.js backgammon` (syntax-checked). |
| `data/` | the live measurements (written at the Chrome turn) |

Lint: `node group-a-v2/tools/lint.js backgammon` finds all 31 classes used by the proof in the live code (0 missing).

## 2. Zone table (BGA → ours on the live DOM)
| | BGA (capture @1920) | live DOM today (tutorial) | how (proof) | code (§6.2) |
| --- | --- | --- | --- | --- |
| A | top bar 62 + instruction 52 | `.tbl-top` game bar + `.tbl-dock` row under the felt (status, tutorial buttons) | merged bar: the dock is laid over the game bar's free middle (shared, SH1/SH2) | SH1, SH2 |
| B | zoom column (+ / −) on the board's left edge | `.zb__controls`, a row above the board (`zoom.css:8`) | a column left of the board (`ga-board.css`) | B1 |
| C | drawn board 726×536, fixed | `svg.bgm-board`, `max-inline-size: min(980px, var(--gf-b))` (`renderer.css:17`) | `inline-size: var(--fp-board)` = max(726, min(free column, (100vh − bar − 48) × 1.354)); centred | B2 |
| D | dice, cube, tray on the board | the same (SVG) | unchanged | – |
| E | pip count, match score in the panels | `.bgm__players` pills above the board | moved to the top of the rail as one compact block (config `moves`) | B3 (render pip / off / cube in each player's rail card) |
| F | roll / undo / confirm in the instruction strip | `.bgm__actions` inline under the board (tutorial) | moved into the dock = the merged bar (config `moves`) | B4 |
| G | – | `.bgm__help` line | hidden (the bar's status says it) | B5 |
| H | log | `.tbl-moves` | the only feed, max 300 px (shared) | SH3 |
| I | – | tutorial card | foot of the rail, collapsed (shared) | SH5 |

## 3. Measurements

**Live run 2026-11-30** (Claude in Chrome, Metiow, this tutorial table; one timestamped line per size in `data/live-2026-11-30.txt`; matrix `../../frames/group-a/MATRIX.md`):

```
2026-11-30T01:38:09+03:30 before 2560x1215 page 1305 board 980x724 sticky false => PASS
2026-11-30T01:38:32+03:30 after 2560x1215 page 1215 board 1505x1111 players 3@224x35 sticky true pop inline-end => PASS
2026-11-30T01:38:54+03:30 before 1920x1080 page 1331 board 980x724 sticky false => PASS
2026-11-30T01:39:16+03:30 after 1920x1080 page 1080 board 1322x976 players 3@224x35 sticky true pop inline-end => PASS
2026-11-30T01:39:42+03:30 before 1440x900 page 1382 board 980x724 sticky false => PASS
2026-11-30T01:40:10+03:30 after 1440x900 page 900 board 1029x760 players 3@224x35 sticky true pop inline-end => PASS
2026-11-30T01:40:33+03:30 after 768x1024 [board] page 1024 board 742x548 => PASS | [players] page 1024 => PASS
2026-11-30T01:41:04+03:30 after 390x844 [board] page 844 board 364x269 => PASS | [players] page 844 => PASS. GAME DONE: all PASS
```
To be filled at the Chrome turn: `await __gdAll('backgammon')` gives before and after at 2560×1215, 1920×1080 and 1440×900, then the 768 and 390 tabs. Expected (artboards): board 1532 / 1349 / 1105 wide at 2560×1215 / 1920 / 1440, whole on the first screen; 760 / 382 at 768 / 390.

## 4. Images
`data/` at the Chrome turn (extension screenshots time out; data plus artboards is accepted, leader note for TM).

## 5. What the proof can't do in CSS (code only)
- Pip, borne off and cube per player inside each player's rail card (the proof moves the renderer's own players row into the rail instead).
- High-resolution board and pieces: the owner's GPT list.

## 6. Code changes
### 6.1 Shell (CODE-CHANGES v2 SH numbers; the same as group D)
SH1 + SH2 merged bar · SH3 + SH4 + SH11 rail 240 · SH5 tutorial at the rail foot · SH6 GameView BGA variant for real and tutorial tables (group A is in `FrameView` duel today, `Table.tsx:1484`) · SH7 + SH8 hover portal · SH9 + SH10 + SH13–SH15 gutters, grid rows, phone tabs. Full wording: «workers/group-d2-v2/cp3/games/splendor/REPORT.md» (فایل کارگاه طراحی؛ در این زیپ نیست) §6.1.

### 6.2 Code changes, file:line (`games/backgammon/src/`, ZoomBoard in `packages/ui/src/`)
| # | where | today | change |
| --- | --- | --- | --- |
| B1 | `packages/ui/src/zoom.css:2,8` (`.zb`, `.zb__controls`) | controls in a row above the board | for BGA-layout games: `.zb` is a centred LTR grid `auto auto`; `.zb__controls` is a column at the board's left edge (desktop only) |
| B2 | `renderer.css:17` (`.bgm-board`) | `max-inline-size: min(980px, var(--gf-b))` (v1 cap, 720–760 px live) | `inline-size: max(726px, min(<free column>, (100dvh − bar − 48px) × 1.354)); max-inline-size: none`; phone and tablet 100 % |
| B3 | `renderer.tsx:174-190` (`.bgm__players`) | players row above the board when not framed | in the BGA layout, render pip / borne off / cube through `RailSlot` into each player's card (or skip the row and let the rail card show them) |
| B4 | `renderer.tsx` `.bgm__actions` + `Table.tsx:744` | tutorials pass `DockSlotHost value={null}`, so the buttons sit under the board | pass the bar slot in tutorials too (`BarSlot`, SH1), so roll / undo / confirm are in the merged bar |
| B5 | `renderer.tsx` `.bgm__help` | help line under the board | drop it in the BGA layout (the bar's status says it) |

### 6.3 Assets delivered (owner's second GPT batch, 2026-11-29)
- **Delivered:** `backgammon-board.png` 1814x1575, `backgammon-checker-red.png` 128x128, `backgammon-checker-white.png` 128x128, `backgammon-cube-16.png` 128x128, `backgammon-cube-2.png` 128x128, `backgammon-cube-32.png` 128x128, `backgammon-cube-4.png` 128x128, `backgammon-cube-64.png` 128x128, `backgammon-cube-8.png` 128x128, `backgammon-numbers-13to24.png` 1134x66, `backgammon-numbers-1to12.png` 1124x66, `backgammon-possible.png` 128x128.
- **Not in the batch (kept as is):** dice faces and the `off-red/white` tray slabs (not in the batch); `cube-1` is no longer used (the cube starts on 64).
- **Checked offline:** the artboards were re-rendered with these files and re-measured on port 9661 (`group-a-v2/work/assets-v2-measure.txt`). The grid and pieces line up, the boards are unchanged in size (≥ BGA at every desktop size), and the measures are clean. Side-by-sides are regenerated in صفحهٔ همان بازی روی بوم (جدول Canvas map در `design/HANDOFF-ALL.md`).
- **Live chunks:** unchanged and still valid. The proof sizes and moves DOM nodes by class; it never names an image file.

| # | where | today | change |
| --- | --- | --- | --- |
| BG-A1 | `games/backgammon/src/art/` | the v1 art (low resolution) | copy the delivered files from `GPT-ASSETS/OUT/backgammon/` over the same names (12 files). Same names and the same aspect ratios, drawn to the site's coordinates («OUT/SOURCES.md» (فایل کارگاه طراحی؛ در این زیپ نیست)), so no geometry or import change except the rows below |
| BG6 | `renderer.tsx:12-13`, `:287` | cube art for faces 1 and 2 only; higher faces are a plain square | import `backgammon-cube-{4,8,16,32,64}.png` and map the value to its face. **Leader decision (2026-11-29): the cube starts on 64**, as a physical doubling cube does (value 1 → «cube-64.png» (تصویر در این زیپ نیست؛ متن کافی است)); no face «1» is needed and «cube-1.png» (تصویر در این زیپ نیست؛ متن کافی است) is dropped |
| BG7 | `renderer.tsx:214` (landing marker) | `backgammon-possible.png` 16 px drawn at 25 | the delivered marker is 128 px; same name, no code change |

## 7. Open
- The live tutorial may have no doubling cube (`view.rules.cube`); then the cube hover target is absent, and the runner records no portal for it.
