# Carcassonne (کارکاسون) v2: BGA layout on the live page (CP3, 2026-11-29)

**Rule 2 (owner, 2026-11-27): exactly like BGA.**
- The page scrolls.
- No component scrolls inside itself; the log feed is the only exception.
- Nothing is shrunk to fit one screen.
- Cards are at least the reference's size.
- One merged top bar.
- No card overlaps another.

**Design target:** [«میز بازی‌ها: گروه‌ها ۱» › 28. کارکاسون (گروه د۱)](https://claude.ai/artifact/WtuLGubzzb81pLzevU1sP8#page-carcassonne) (CP2 passed). Sizes: `../../frames/group-d1/CP2.md`; frame: `../../frames/group-d1/bga-zones.md` §0.
**Structural reference:** BGA Carcassonne («ref/bga-capture/carcassonne/» (فایل کارگاه طراحی؛ در این زیپ نیست)).
**Live table:** the tutorial `/tables/eeb97f8d-2417-49cd-b042-b77af3da47cc`, measured in Claude in Chrome as Metiow (harness on robots.txt, pastes of 3 KB or less, one tab, paced 2.5 s).
- The tutorial shows GameView.
- Real tables will use the same view (SH6, option A).

## 1. Files
| file | what |
| --- | --- |
| `fit-proof.css` | the game's layout, scoped to `html.fp-carcassonne` (desktop ≥ 900, tablet/phone tabs < 900) |
| `fit-proof.js` | `FP_CFG['carcassonne']`: board selector, hover-zoom selector, tabs, zones and cards to measure |
| `../_shell/fit-proof-shell.{css,js}` | the group frame shared by all 11 games (§6.1) |
| `fit-proof.css` + «../_packed/» (فایل کارگاه طراحی؛ در این زیپ نیست) | the same code as pastes of 3 KB or less; order in «../LIVE-RUN.md» (فایل کارگاه طراحی؛ در این زیپ نیست) |
| «replica/» (فایل کارگاه طراحی؛ در این زیپ نیست) | offline results on the real renderer + engine (`group-d1-v2/replica/`), measure.json + PNGs |
| `live/SUMMARY.md` | the live numbers (§3) |
| `NOTES-proof.md` | the proof author's notes: replica test lines, zones, code rows, deviations, art |

## 2. Zone table (CP2 / reference → live DOM)
| CP2 zone | Live selector | How the proof does it |
|---|---|---|
| ONE map surface (brown, fills the column) | `.cc` | grid (LTR) with the CP2 brown gradient, min-height 100vh − 136 |
| Board centred, tiles 96 (100 at 2560) | `.cc__map` / `.cc__grid` / `.cc-cell` | `--fp-base: var(--cell)` on the map, `--cell: calc(base × 1.5)` on the grid (× 1.5625 at ≥ 2150 container): +/− still work. Map overflow/max-height cleared (no inner scroll); `overflow-x:auto` kept only for a late-game map wider than the column |
| Tiles left + tile to place + rotate (right side) | `.cc__drawn` (`small` counter, `.cc__drawn-tile`, rotate button) | parchment plate in column 3, counter first, tile 128 px; at 1440 a row plate (tile 96) in a strip above the board |
| Hint («N جای مجاز…») | `.cc > .turn` (TurnIndicator) | restyled as a parchment plate under the tile plate (beside it at 1440) |
| Follower choice + confirm | `.cc__follow` (mounts after a spot is clicked) | plate under the hint, column 3; checked by clicking a spot: lands beside the board, not over it |
| Control column, right edge | `.cc__zoom` | column 4, vertical, + above − |
| Rail panels / log | shell rail | in-felt duplicates `.cc__players` and `.cc__news` hidden |
| Tablet/phone «نقشه» | same nodes | flex: hint, tile plate, chips, whole board, zoom row. Tiles 80 on tablet; on phone `--fp-cc-fit` = map width ÷ (columns × 64), from `after()` (column count parsed from the grid's inline `repeat(N,…)`, observer keeps it current) → 48 px at this step |
| «بازیکنان» | shell | automatic |

## 3. Measurements, live
Format: size[-tab] B(efore)/A(fter) page · flags (s = rail sticky) · audit fails · [covered, clipped, overlap, spill, offBoard, offX] · hover [tested, bad] · cards [w, h, count, overlaps].
Format: size[-tab] B/A page flags fails n[covered,clipped,overlap,spill,offBoard,offX] hover cards board
```
1920x1080 B 1920x1080     f: 0,0,0,0,0,0 hvnull {"tile":[64,64,8,0]} b646,222,320,320
2560x1215 A 2560x1215   s  f: 0,0,0,0,0,0 hvnull {"tile":[100,100,8,0]} b872,113,500,500
1920x1080 A 1920x1080   s  f: 0,0,0,0,0,0 hvnull {"tile":[96,96,8,0]} b562,113,480,480
1440x900 A 1440x900   s  f: 0,0,0,0,0,0 hvnull {"tile":[96,96,8,0]} b322,253,480,480
768x1024 A 753x1195     f: 0,0,0,0,0,0 hvnull {"tile":[80,80,8,0]} b192,600,400,400
768x1024-players A 768x1024     f:boardFits (no board in this tab)
390x844 A 375x1078     f:boardFits (board whole, below the fold) 0,0,0,0,0,0 {"tile":[57,57,8,0]} b61,600,283,283
390x844-players A 390x844     f:boardFits (no board in this tab)
```
Tiles 96/100 (BGA 89) at desktop; no hover zoom in the target (BGA has none). Live fix: `__bgvBoardSel` must be copied into the frame window (runner patched).


Offline replica numbers (same proof, tutorial step from NOTES (a)): «replica/measure.json» (فایل کارگاه طراحی؛ در این زیپ نیست).

## 4. Images
- **Replica shots:** `replica/<size>[-tab].png` and «-full.png» (تصویر در این زیپ نیست؛ متن کافی است). Live screenshots time out in the extension, so the visual reference is the replica plus the CP2 artboards.
- **Target:** صفحهٔ همان بازی روی بوم (جدول Canvas map در `design/HANDOFF-ALL.md`).

## 5. Remaining deviations from CP2 (what CSS could not do)
- No ◎ / ⛶ zoom buttons, single rotate button, rotate button is the dark theme's grey secondary (renderer).
- Bar holds only «نوبت شماست» + tutorial buttons; the hint sits on the surface as a plate instead of in the bar.
- Rail panels show «N سرباز» instead of the meeple row.
- The tutorial board is small (14 tiles at step 3), so the surface is mostly empty brown; layout matches the CP2 zones.
- Page is 16 px taller than the viewport at desktop (shell: screen padding), as in Catan.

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

### 6.2 Carcassonne, file:line
Repo: `E:/AI/Claude/bgv-fit/repo` (identical to the `665b380` copies for this game).

| file:line | today | change |
|---|---|---|
| renderer.tsx:88 | unframed (tutorial/GameView) zoom starts at 1 → 64 px tiles | start at 1.5 on desktop (96 px; 1.5625 ≥ 2400 px → 100), 1.25 on tablet; on phone fit the board to the width |
| renderer.css:28 | `.cc__map { overflow:auto; max-block-size:min(62vh,34rem) }` → the map scrolls inside itself | no max-height, `overflow: visible` (keep a horizontal scroll only when the map is wider than the column) |
| renderer.tsx:208 | column count only inside the inline `gridTemplateColumns` | also publish it as `--cols` (e.g. `style={{ …, ['--cols']: maxX-minX+1 }}`) so CSS can fit the board without JS |
| renderer.tsx:188 | TurnIndicator (status/hint) drawn in the felt when not framed | send the hint to the merged top bar (GameView dock prompt) — the bar only says «نوبت شماست» today |
| renderer.tsx:190-199 | `.cc__players` rendered whenever not framed: repeats the rail | do not render when a rail exists (GameView passes a RailSlot) |
| renderer.tsx:201-205 | `.cc__news` (score news) repeats the rail log | same: skip when the rail log exists |
| renderer.tsx:177-187 | rotate / confirm / meeple tray go to the DockSlot only when framed; tutorial GameView passes `DockSlotHost value={null}` | put «بی‌پیاده» and «تأیید جا» in the merged bar as on CP2; CSS cannot move them out of `.cc__follow` |
| renderer.tsx:226, 231 | follower chips and «گذاشتن کاشی» appear only after a spot is chosen, inside `.cc__follow` | CP2: «بی‌پیاده» + «تأیید جا» in the bar, the segment chips stay beside the tile plate |
| renderer.tsx:212-215 | zoom: − and + only, − first | + , −, «وسط نقشه» (centre on origin), «تمام‌صفحه» as on CP2/BGA |
| renderer.tsx:220-221 | one «چرخاندن ↻» button; counter is a small line inside the tile box | CP2: separate «N کاشی مانده» plate; two rotate buttons (⟲ ⟳) under the tile; hint «N جای مجاز روی نقشه نقطه‌چین شده است» |
| renderer.css:55 | `.cc__drawn-tile` 3.8 rem (60 px) | 128 px desktop, 96 at 1440, 80 tablet |
| rules.ts:285 | HUD stat label «سرباز» | «پیاده» (the term used in CP2 and the rest of the game UI says پیرو; pick one) and a 7-meeple row in the panel as on CP2 |

## 7. Open
- Game art the CP2 target uses that the site doesn't ship (for the owner's GPT list):

- Per-tile pictures `assets/games/carcassonne/tiles/<id>.png` (72 files, BGA second edition with variants); the site ships the 24-type sprite `art/tiles.webp`.
- Meeples in red and black (`meeples/meeple-2-*`, `meeple-3-*`) and all four poses (`-1..-3`); the site ships blue, green, yellow only («cc-m-b/g/y.png» (تصویر در این زیپ نیست؛ متن کافی است); red = hue-shifted yellow, purple = hue-shifted blue).
- «tile-back-icon.png» (تصویر در این زیپ نیست؛ متن کافی است) (the site's `cc-back.png` is a near equivalent).
