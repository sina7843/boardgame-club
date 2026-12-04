# Cryptid (کریپتید) v2: BGA layout on the live page (CP3, 2026-11-29)

**Rule 2 (owner, 2026-11-27): exactly like BGA.**
- The page scrolls.
- No component scrolls inside itself; the log feed is the only exception.
- Nothing is shrunk to fit one screen.
- Cards are at least the reference's size.
- One merged top bar.
- No card overlaps another.

**Design target:** [«میز بازی‌ها: گروه‌ها ۱» › 29. کریپتید (گروه د۱)](https://claude.ai/artifact/WtuLGubzzb81pLzevU1sP8#page-cryptid) (CP2 passed). Sizes: `../../frames/group-d1/CP2.md`; frame: `../../frames/group-d1/bga-zones.md` §0.
**Structural reference:** not on BGA (Turing Machine / Decrypto never captured); nearest captured single-map BGA game: **Carcassonne** («ref/bga-capture/carcassonne/» (فایل کارگاه طراحی؛ در این زیپ نیست)).
**Live table:** the tutorial `/tables/b109b8fe-6fda-402c-905c-ecff2a5d192f`, measured in Claude in Chrome as Metiow (harness on robots.txt, pastes of 3 KB or less, one tab, paced 2.5 s).
- The tutorial shows GameView.
- Real tables will use the same view (SH6, option A).

## 1. Files
| file | what |
| --- | --- |
| `fit-proof.css` | the game's layout, scoped to `html.fp-cryptid` (desktop ≥ 900, tablet/phone tabs < 900) |
| `fit-proof.js` | `FP_CFG['cryptid']`: board selector, hover-zoom selector, tabs, zones and cards to measure |
| `../_shell/fit-proof-shell.{css,js}` | the group frame shared by all 11 games (§6.1) |
| `fit-proof.css` + «../_packed/» (فایل کارگاه طراحی؛ در این زیپ نیست) | the same code as pastes of 3 KB or less; order in «../LIVE-RUN.md» (فایل کارگاه طراحی؛ در این زیپ نیست) |
| «replica/» (فایل کارگاه طراحی؛ در این زیپ نیست) | offline results on the real renderer + engine (`group-d1-v2/replica/`), measure.json + PNGs |
| `live/SUMMARY.md` | the live numbers (§3) |
| `NOTES-proof.md` | the proof author's notes: replica test lines, zones, code rows, deviations, art |

## 2. Zone table (CP2 / reference → live DOM)
| CP2 zone | Live selector | How the proof does it |
|---|---|---|
| Single map surface (moss green) | `.cr` | becomes a flex-wrap surface with the CP2 radial moss gradient |
| Band: secret clue | `.cr-clue` | first in the band (right side), ≥ 440 px wide, clue text at 22 px |
| Band: legend «راهنما» | `.cr-legend` | parchment plate with a CSS-generated «راهنما» heading. It keeps the renderer's 14 items (CP2 shows 5) |
| Bar: status and «پرسیدن / جست‌وجو / از …» | `.cr > .turn`, `.cr-actions`, `.cr-confirm-bar` | CSS can't move them into the bar, so they sit as plates in the band after the legend. The confirm bar holds «ثبت» |
| Whole map 1113 (1240 at 2560) | `.cr-zoom > .zb` (ZoomBoard, `svg.cr-board`) | full row, centred, `inline-size: 1113px` (1240 at a container ≥ 2150; at 1440 the surface padding drops to 4 px so the map keeps 1113). The renderer's 52 rem cap is lifted |
| Zoom buttons (band, left) | `.zb__controls` | stays ZoomBoard's own toolbar, moved to the map's left edge above it (`align-self: flex-start`). Never over the map |
| Notes «یادداشت‌ها» (answers per player) | `.cr-players` | plate under the map, right side, with a CSS heading «یادداشت‌ها · پاسخ‌های هر بازیکن». The rows show the seat colour, discs (maybe) and cubes (no) |
| Rail log | shell rail | `.cr-log` repeats it and scrolls inside itself, so it is hidden |
| Tablet/phone «نقشه» | turn, actions, confirm, map, toolbar | the map runs at the full tab width (714 px tablet, 336 px phone) with the toolbar centred under it |
| Tablet/phone «سرنخ و یادداشت» | clue, legend, notes | stacked at full width |

## 3. Measurements, live
Format: size[-tab] B(efore)/A(fter) page · flags (s = rail sticky) · audit fails · [covered, clipped, overlap, spill, offBoard, offX] · hover [tested, bad] · cards [w, h, count, overlaps].
```
1920x1080 B 1905x1670     f:boardFits 0,0,0,0,0,0 {"map":[832,745,1,0]} b398,407,832,745
2560x1215 A 2545x1663   s  f:boardFits* 0,0,0,0,0,0 {"map":[1240,1110,1,0]} b542,328,1240,1110
1920x1080 A 1905x1549   s  f:boardFits* 0,0,0,0,0,0 {"map":[1113,997,1,0]} b285,328,1113,997
1440x900 A 1425x1548   s  f:boardFits* 0,0,0,0,0,0 {"map":[1027,920,1,0]} b88,404,1027,920
768x1024 A 753x1347     f:boardFits* 0,0,0,0,0,0 {"map":[663,594,1,0]} b60,569,663,594
768x1024-clue / -players A  f:boardFits (no map in this tab) 0,0,0,0,0,0
390x844 A 375x1009     f: 0,0,0,0,0,0 {"map":[285,255,1,0]}
390x844-clue / -players A  f:boardFits (no map in this tab) 0,0,0,0,0,0
```
\* boardFits: the map is whole but taller than the first screen; the page scrolls (leader note, Gaia CP3: not a fail under rule 2).
Deviation: at 1440 the live column is 1059 wide, so the map is 1027 (hex ≈ 83 px; CP2 artboard 1113, reference Carcassonne tile 89). Wider would overflow the column.

**Edited after the live run (proof author, 2026-11-29 03:01):** small fixes; re-checked on the replica at 2560, 1920 and 1440 (and 390 for King of Tokyo). Inner scroll none, overlaps 0, fails only boardFits for a board that is whole but below the fold.


Offline replica numbers (same proof, tutorial step from NOTES (a)): «replica/measure.json» (فایل کارگاه طراحی؛ در این زیپ نیست).

## 4. Images
- **Replica shots:** `replica/<size>[-tab].png` and «-full.png» (تصویر در این زیپ نیست؛ متن کافی است). Live screenshots time out in the extension, so the visual reference is the replica plus the CP2 artboards.
- **Target:** صفحهٔ همان بازی روی بوم (جدول Canvas map در `design/HANDOFF-ALL.md`).

## 5. Remaining deviations from CP2 (what CSS could not do)
- The legend has 14 items instead of 5, which makes it taller (four rows at 1920). Because the clue plate stretches to the same height, the band is about 160 px instead of about 106 px.
- Status and actions are plates in the band, not in the top bar. The bar only says «نوبت شماست».
- The zoom toolbar sits above the map's left edge instead of in the band.
- The tutorial uses 2 players, so notes show 2 rows (CP2: 4).
- The map is the renderer's SVG with terrain art, not CP2's «standard-example-map.png» (تصویر در این زیپ نیست؛ متن کافی است) picture. Hexes are about 93 px at 1920 (CP2 ≈ 90).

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

### 6.2 Cryptid, file:line
Repo: `E:/AI/Claude/bgv-fit/repo` (identical to the `665b380` copies for this game).

| file:line | today | change |
|---|---|---|
| renderer.css:29 | `.cr-zoom { max-inline-size: 52rem }` gives an 832 px map | 1113 px (1240 at ≥ 2400 px wide), 100 % under 900 px |
| renderer.css:71 | `.cr-log ol { max-block-size: 10rem; overflow-y: auto }` scrolls inside itself | drop it; also see the next row |
| renderer.tsx:257-259 | `.cr-log` drawn whenever not framed, repeating the rail log | don't render it when the GameView rail log exists |
| renderer.tsx:132 | TurnIndicator in the felt when not framed | send the status («نوبت شما · پرسیدن» plus the hint) to the merged top bar |
| renderer.tsx:152-170, 172-178 | modes, targets and «ثبت» sit in the felt. The DockSlot path is framed-only (line 172), and the tutorial GameView passes `DockSlotHost value={null}` | CP2 puts «پرسیدن», «جست‌وجو», «از <نام>» and «ثبت» in the merged bar. CSS can't move them |
| renderer.tsx:233-242 | legend lists 14 items (5 terrains, 2 territories, 2 structure kinds, 3–4 colours, disc, cube) | CP2 legend has 5: شاید (دیسک) · نه (مکعب) · کلبه · سنگ · قلمرو حیوان. Terrains are self-evident on the map |
| renderer.tsx:244-255 | `.cr-players` shows «قرمز (شمارهٔ ۱) · N دیسک · N مکعب» | CP2 «یادداشت‌ها»: «<نام>: N شاید، N نه» with the player's disc icon, plus a heading. The proof adds the heading with CSS `content` |
| renderer.tsx:135-140 | the clue is text on parchment.webp | CP2 shows it as a clue card («clue-010.png» (تصویر در این زیپ نیست؛ متن کافی است)). Keep the text version if the owner prefers (see e) |
| renderer.tsx:180 / @bg/ui zoom.css:8 | the ZoomBoard toolbar is − + ⟲, above the board on the right | CP2: − + «کل نقشه» in the band, left side |

## 7. Open
- Game art the CP2 target uses that the site doesn't ship (for the owner's GPT list):

- **Clue cards:** «clue-000/010/030.png» (تصویر در این زیپ نیست؛ متن کافی است). The site draws the clue as text on `parchment.webp`.
- **Map picture:** «standard-example-map.png» (تصویر در این زیپ نیست؛ متن کافی است). The site builds the map from `forest/desert/swamp/mountain/water.webp`.
- **Discs and cubes:** «disc-0..4.png» (تصویر در این زیپ نیست؛ متن کافی است) and «cube-0..4.png» (تصویر در این زیپ نیست؛ متن کافی است), in 5 colours. The site ships 3 colours (`cryptid-disc-b/t/y`, `cryptid-cube-b/t/y`) and tints the rest.
- **Structures:** «blue/green/white/black-shack.png» (تصویر در این زیپ نیست؛ متن کافی است) and «-stone.png» (تصویر در این زیپ نیست؛ متن کافی است). The site draws them as SVG shapes, with `shack.webp` and `stone.webp` as legend icons only.
