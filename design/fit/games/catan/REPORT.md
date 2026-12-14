# Catan v2: BGA layout on the live page (CP3)

**Status:** proven live at every size (§3.2); tutorial table 49481650…

**Rule 2 (owner, 2026-11-27): exactly like BGA.**
- The page scrolls.
- No component scrolls inside itself; the log feed is the only exception.
- Nothing is shrunk to fit one screen.
- Cards are at least BGA's size.
- There is one merged top bar.
- No card overlaps another.

**References:**
- **Design target:** [«میز بازی‌ها: گروه‌ها ۱» › 27. کاتان (گروه د۱)](https://claude.ai/artifact/WtuLGubzzb81pLzevU1sP8#page-catan) (CP1 and CP2 passed). Zone map: `../../frames/group-d1/bga-zones.md` §1; per-size table: `../../frames/group-d1/CP2.md`.
- **BGA reference:** BGA CATAN, «ref/bga-capture/catan/» (فایل کارگاه طراحی؛ در این زیپ نیست), plus BGA `catan.css` for the player-only zones.
- **Live table:** the Catan tutorial, `/tables/49481650-a293-4b56-acc2-4e343cf03b4f`. Tutorials show the generic `GameView`; real games show `FrameView` (§6.3).

## 1. Files

| file | what |
| --- | --- |
| `fit-proof.css` | Catan's layout, scoped to `html.fp-catan`: one sea surface, island centred, helpers beside it, hand row under the island, 1440 layout, tablet/phone tabs |
| `fit-proof.js` | the config for the shared proof (`FP_CFG.catan`): board selector, hover-zoom selector, tabs, zones and cards to measure |
| `../_shell/fit-proof-shell.{css,js}` | the group frame (shared by all 11): merged bar, rail 240 sticky only when it fits, tutorial card in the rail, hover portal (`bgvPlaceLayer`, `translate: none`, `__fixLeft`), phone tabs |
| `fit-proof.css` + «../_live/» (فایل کارگاه طراحی؛ در این زیپ نیست) | the same code in pastes of 3 KB or less («../LIVE-RUN.md» (فایل کارگاه طراحی؛ در این زیپ نیست)) |
| «replica/» (فایل کارگاه طراحی؛ در این زیپ نیست) | offline results: `measure.json`, `<size>[-tab].png` (first screen) and «-full.png» (تصویر در این زیپ نیست؛ متن کافی است) |

## 2. Zone table (BGA → ours on the live DOM)

| | BGA | ours, live DOM | how (proof) | code (§6.2) |
| --- | --- | --- | --- | --- |
| A | top bar + instruction line | `.tbl-top` sticky; `.tbl-dock` (status, Back/Skip tutorial) laid into the game bar's free middle | shell: `position: fixed` with `--fp-bar-*` measured by JS | SH1 |
| B | map surface `#map_container` | `.ct` becomes one grid on a sea gradient; `.ct-main`, `.ct-side`, `.ct__meta` use `display: contents` | CSS grid + `grid-auto-flow: dense` | C2 |
| C | island, centred, hex 140 at 1920 | `.ct-board-wrap` in the middle column, `inline-size = hex × 6.154`: hex 120 / 146 / 166 by column width; the 720 cap is removed | CSS (`@container` on `.tbl-stage`) | C3 |
| D | dev deck top-left, trade box | `.ct-deck`, `.ct-bank` and the turn number top-left; the build, trade and offer panels below them | CSS | C2 |
| E | dice top-right, own stock, costs card | `.ct-dice` top-right; `.ct-supply` and `.ct-costcard` are lifted out of the `.ct-players` duplicate with `display: contents` | CSS | C4 |
| F | hand `#cat_playerhand` (resource + dev stacks, 126×189) | `.ct-hand` as a full row under the island; `.ct-card` and `.ct-dev` at 130×200, wrapping, no overlap | CSS | C5 |
| G | player panels + log in the rail 240 | `.tbl-rail` 240, sticky only when it fits; the `.ct-players` list and the `.ct-log` duplicate are hidden | shell + CSS | SH3, SH4, SH5 |
| S1 | (BGA tooltip) | hover zoom of hand cards in a portal on `<body>`, `--z-pop` | shell JS | SH7, SH8 |
| T | mobile: one column | tabs «نقشه» · «دست من» · «بازیکنان» under the sticky bar | shell JS + CSS | C9 |

## 3. Measurements

### 3.1 Replica (offline, real renderer + engine, tutorial step 3)

| size | page | inner scroll | audit fails | covered / clipped / overlap / spill | hover | hand cards | notes |
| --- | --- | --- | --- | --- | --- | --- | --- |
| 2560×1215 | 2560×1478 | none | none | 0 / 0 / 0 / 0 | – | 132×208 ×5, 0 overlaps | hex 166 |
| 1920×1080 | 1920×1392 | none | none | 0 / 0 / 0 / 0 | 1 tested, 0 bad | 132×208 ×5 | island 898 px (hex 146), rail sticky, bar fits |
| 1440×900 | 1440×2015 | none | none | 0 / 0 / 0 / 0 | – | 132×208 ×5 | island left, helpers in one column |
| 768 «نقشه» / «دست من» / «بازیکنان» | 1572 / 1679 / 1040 | none | `boardFits` only (the board is whole, below the tabs) | 0 | 1 / 0 (hand) | 110×174 | |
| 390 «نقشه» / «دست من» / «بازیکنان» | 1206 / 2229 / 860 | none | `boardFits` only | 0 | 1 / 0 (hand) | 110×174 | no sideways overflow |

The chunked paste path (`replica/chunktest.cjs catan`) gives the same numbers as the direct run.

### 3.2 Live (2026-11-29, Claude in Chrome)
| size / tab | page | inner | audit fails | covered,clipped,overlap,spill,offBoard,offX | hover | cards (w×h ×n, overlaps) | board |
|---|---|---|---|---|---|---|---|
| 1920 before | 1905×1588 | 0 | – | 0,0,0,0,0,0 | – | hand 112×185 ×5 | 875 wide |
| 2560 | 2545×1740 | 0 | none | 0,0,0,0,0,0 | 1/0 | hand 148×228 ×5, dev 148×228, 0 | 1022 (hex 166) |
| 1920 | 1905×1562 | 0 | none | 0,0,0,0,0,0 | 1/0 | hand 130×200 ×5, dev 130×200, 0 | 898 (hex 146) |
| 1440 | 1425×1464 | 0 | none | 0,0,0,0,0,0 | 1/0 | 130×200, 0 | 738 (hex 120) |
| 768 «نقشه» | 753×1548 | 0 | boardFits (whole, below the fold) | 0 | – | – | 679 |
| 768 «دست من» | 753×1323 | 0 | boardFits (no board in this tab) | 0 | 1/0 | 108×166 ×5, 0 | – |
| 768 «بازیکنان» | 768×1024 | 0 | boardFits (no board in this tab) | 0 | – | – | – |
| 390 «نقشه» | 375×1132 | 0 | boardFits (whole, below the fold) | 0 | – | – | 301 |
| 390 «دست من» | 375×1600 | 0 | boardFits (no board in this tab) | 0 | 1/0 | 108×166 ×5, 0 | – |
| 390 «بازیکنان» | 390×844 | 0 | boardFits (no board in this tab) | 0 | – | – | – |
Bar never overflows (desktop), rail sticky at all desktop sizes, no sideways overflow. Fixed during the run: rail names wrap (shell), dev help text in the hover, 148×228 cards at 2560 (container is .ct, threshold 2100).


## 4. Images
- «replica/1920x1080-full.png» (تصویر در این زیپ نیست؛ متن کافی است), «replica/2560x1215-full.png» (تصویر در این زیپ نیست؛ متن کافی است), «replica/1440x900-full.png» (تصویر در این زیپ نیست؛ متن کافی است), «replica/390-tabs.png» (تصویر در این زیپ نیست؛ متن کافی است).
- The design target is in صفحهٔ همان بازی روی بوم (جدول Canvas map در `design/HANDOFF-ALL.md`).

## 5. What the proof could not do in CSS (code only)
- **Merged bar:** done as an overlay (`position: fixed` over the game bar), not as one DOM row.
- **Tutorial card in the rail:** done with a proof-owned clone; the real card stays hidden in the dock.
- **Dev-card art:** the card faces in the hand show the renderer's `DEV_ART` at 118×150 inside the 130×200 card. The full printed card (`ready to use/development-cards`) needs a markup change (C5).
- **Real games:** they use `FrameView`, which the tutorial can't show (§6.3).

## 6. Code changes

### 6.1 Shared (group frame, CODE-CHANGES v2)
The proof's shell part (`../_shell/fit-proof-shell.{css,js}`) shows these SH items on the live page; group D adds no new shell item.

| SH | what group D needs (GLOBAL-SPEC v3) | proven live by |
| --- | --- | --- |
| SH1 | one merged top bar (56–64 px): game bar + status + this turn's buttons in one row, `.tbl-top` sticky | the dock laid into the game bar's free middle (`--fp-bar-*`); `bar` never overflowed at 1440 |
| SH3 | rail 240 for group D | `grid-template-columns: 240px minmax(0,1fr)` |
| SH4 | rail `overflow: visible`, sticky only when it fits; the log (`.tbl-moves`) is the only feed | `.fp-sticky` toggled by measurement (sticky at every desktop size in these tutorials) |
| SH5 | tutorial card collapsed at the foot of the rail (title + «بیشتر ▾», opens to at most 33dvh) | proof-owned clone in the rail, `order: 99` |
| SH6 | real group D tables render in GameView's BGA variant (`BGA_LAYOUT`, option A, `../../frames/group-d2/SHELL-6.1.md`) | the tutorial's GameView is the proven DOM |
| SH7 | hover layer in a portal on `<body>`, `--z-pop`, placed by `bgvPlaceLayer`, `translate: none` + `transform: none`, re-placed on resize/scroll/image load | `hv [1,0]` where the game has a zoom |
| SH8 | RTL: `position: fixed; left` corrected (`__fixLeft`) | in the hover placement |
| SH9 | gutters: phone 6 px table padding, 4 px felt (found live: a 313 px stage at 375) | shell phone block |
| SH11 | rail names wrap in 240 (found live: «Metiow» clipped) | shell |
| SH13 | one breakpoint, 899 px | the proof's media queries |

### 6.2 Catan, file:line
Repo: `E:/AI/Claude/bgv-fit/repo` (the main snapshot used for every fit pass; identical to v1's `665b380` copies for this game).

| # | file:line | today | change |
| --- | --- | --- | --- |
| C2 | `games/catan/src/renderer.tsx:408` (`.ct__meta`), `:459` (`.ct-main`), `:465` (`.ct-side`); `renderer.css:57-58` (`.ct-main` 2-column grid from 1100) | a meta line, then board and side panels in two columns | one surface `.ct { display: grid; grid-template-columns: 1fr auto 1fr }` on a sea background: deck, bank and the action panels on the left; dice, own stock and costs on the right; the board in the middle. At a column under 1300 px the board goes left and the helpers go into one column on its right. |
| C3 | `renderer.css:61` (`.ct-board { max-inline-size: 720px }`) and `renderer.tsx:461` (`<ZoomBoard>`) | island capped at 720 | `.ct-board-wrap { inline-size: calc(var(--ct-hex) * 6.154) }` with `--ct-hex` 120 / 146 / 166 (column < 1500 / ≥ 1500 / ≥ 2150), at least BGA's 117 / 140 / 158; remove the cap |
| C4 | `renderer.tsx:415` (`{!framed && <ul className="ct-players">`) and `:204` (`ct-costcard` inside it) | an in-felt player list duplicating the rail; costs card inside my player row | desktop: drop `.ct-players` (the rail has it). Render `<CostCard />` and my supply (`.ct-supply`) in the surface's right column. |
| C5 | `renderer.tsx:551-600` (`.ct-hand`, `.ct-cards`, `.ct-devs`); `renderer.css:149-166` (`.ct-cards` 5-column grid, `.ct-dev` 56 px art in a row) | resource tiles in a 5-column grid of the side column; dev cards as rows with 56 px art | `.ct-hand` is a full-width row **under the island** (owner decision, CP1). Resource cards 130×200, one per resource with ×n; dev cards 130×200 with the printed face (`ready to use/development-cards/development-<id>.png`), ×n, «تازه», playable ones ringed, plus «بازی». Wrap, no overlap. Phones 110×174. |
| C5b | `renderer.tsx:609` (`.ct-log`, `{!framed &&}`) | an events list in the felt | drop on desktop (duplicate of the rail log) |
| C9 | phone: `renderer.tsx` (new tab state) | one column | tabs «نقشه» (island at full width + deck, dice, costs) · «دست من» (hand, trade, build) · «بازیکنان» |

### 6.3 Real games
The leader chose option A (SH6): real Catan tables render in GameView's BGA variant, so the proven DOM is the real one. The notes below apply only if FrameView were kept.
Real Catan tables render `FrameView` (`Table.tsx:849`; `.tbl-gf` `position: fixed; inset: 0; overflow: hidden`, `table.css:246`; `--gf-b` capped at 688, `table.css:~290`; `.ct--framed` rules, `renderer.css:240-293`). For the same BGA layout there:
- `.tbl-gf` becomes a scrolling page (`position: static`, no `overflow: hidden`), with the rail at 240 instead of 380 (`table.css:255`);
- the 688 cap goes;
- the `.ct--framed` rules (`renderer.css:240-293`) take the §6.2 layout.

No bot table exists for Catan, so this view could not be measured.

## 7. Open
2. Dev-card faces at full size need C5's markup.
3. `FrameView` (§6.3) can only be checked once a real table can be watched.
