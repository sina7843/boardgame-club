# Heat (هیت) v2: BGA layout on the live page (CP3, 2026-11-29)

**Rule 2 (owner, 2026-11-27): exactly like BGA.**
- The page scrolls.
- No component scrolls inside itself; the log feed is the only exception.
- Nothing is shrunk to fit one screen.
- Cards are at least the reference's size.
- One merged top bar.
- No card overlaps another.

**Design target:** [«میز بازی‌ها: گروه‌ها ۱» › 25. هیت (گروه د۱)](https://claude.ai/artifact/WtuLGubzzb81pLzevU1sP8#page-heat) (CP2 passed). Sizes: `../../frames/group-d1/CP2.md`; frame: `../../frames/group-d1/bga-zones.md` §0.
**Structural reference:** BGA Heat: Pedal to the Metal («ref/bga-capture/heat/» (فایل کارگاه طراحی؛ در این زیپ نیست)).
**Live table:** the tutorial `/tables/dddd598c-6d8a-4865-a90b-53160cb4e565`, measured in Claude in Chrome as Metiow (harness on robots.txt, pastes of 3 KB or less, one tab, paced 2.5 s).
- The tutorial shows GameView.
- Real tables will use the same view (SH6, option A).

## 1. Files
| file | what |
| --- | --- |
| `fit-proof.css` | the game's layout, scoped to `html.fp-heat` (desktop ≥ 900, tablet/phone tabs < 900) |
| `fit-proof.js` | `FP_CFG['heat']`: board selector, hover-zoom selector, tabs, zones and cards to measure |
| `../_shell/fit-proof-shell.{css,js}` | the group frame shared by all 11 games (§6.1) |
| `fit-proof.css` + «../_packed/» (فایل کارگاه طراحی؛ در این زیپ نیست) | the same code as pastes of 3 KB or less; order in «../LIVE-RUN.md» (فایل کارگاه طراحی؛ در این زیپ نیست) |
| «replica/» (فایل کارگاه طراحی؛ در این زیپ نیست) | offline results on the real renderer + engine (`group-d1-v2/replica/`), measure.json + PNGs |
| `live/SUMMARY.md` | the live numbers (§3) |
| `NOTES-proof.md` | the proof author's notes: replica test lines, zones, code rows, deviations, art |

## 2. Zone table (CP2 / reference → live DOM)
| CP2 zone | Live selector | How the proof does it |
|---|---|---|
| Circuit block, left: weather / race facts | `.ht__bar` (chips: track, laps, round, weather) | Parchment plate in a 280 px left column, chips stacked, weather icon 40 px |
| Circuit block, left: race order | `ol.ht__racers` («ترتیب مسابقه») | Plate under the facts with a CSS heading. One compact row per racer in race order; rivals show gear, engine, counts and played cards here |
| Circuit 1100 (1240 at 2560, 1031 at 1440; BGA 1031) | `.ht__board` (ZoomBoard) + `svg.ht-track` | Centre column, `inline-size` set to the CP2 width. Its −/+/⟲ toolbar stays above it, never on it |
| Your dashboard (BGA mat 1200×793) | `.ht__cockpit.ht-mat` | Full row under the circuit, 1200 wide. Shifter, engine, deck and discard piles get bigger (deck and discard 96×154) |
| Hand at the bottom, cards 225×363 | `.ht__hand .ht-slot` | 225 px face cards (212 at 1440). They wrap 4 + 3 inside the 1200 mat with no overlap; the plan / end-turn buttons sit under them |
| Status | `.ht > .turn` | Amber plate above your dashboard |
| Rail log | shell | `.ht__log` repeats it, so it is hidden |
| 1440 | same | The circuit takes the full row first, so it is whole in the first screen. Facts and race order sit side by side under it, then the dashboard |
| Tablet/phone «مسیر» / «داشبورد من» / «رقیب‌ها» | tab keys | «مسیر»: facts and circuit at full width. «داشبورد من»: status and dashboard, with 3 cards per row on tablet and 2 on phone. «رقیب‌ها»: the race-order rows |

## 3. Measurements, live
Format: size[-tab] B(efore)/A(fter) page · flags (s = rail sticky) · audit fails · [covered, clipped, overlap, spill, offBoard, offX] · hover [tested, bad] · cards [w, h, count, overlaps].
```
1920x1080 B 1905x2017  f:boardFits 0,0,0,0,0,0 {"hand":[53,85,7,0],"racer":[1457,68,2,0]} circuit 1457×925
2560x1215 A 2545x2153 s f: 0,0,0,0,0,0 {"hand":[225,362,7,0]} circuit 1240×787
1920x1080 A 1905x2064 s f: 0,0,0,0,0,0 {"hand":[225,362,7,0]} circuit 1100×698 (whole in the first screen)
1440x900 A 1425x2201 s f: 0,0,0,0,0,0 {"hand":[212,341,7,0]} circuit 1027×652
768x1024 «مسیر» A 753x1108 f: 0 circuit 683×433
768x1024 «داشبورد من» A 753x2407 f:boardFits (no circuit) 0 {"hand":[225,362,7,0]}
768x1024 «رقیب‌ها» A f:boardFits (no circuit) 0
390x844 «مسیر» A 375x868 f: 0 circuit 305×194
390x844 «داشبورد من» A 375x2807 f:boardFits (no circuit) 0 {"hand":[147,236,7,0]}
390x844 «رقیب‌ها» A 375x856 f:boardFits (no circuit) 0
```
- **Before:** hand cards were 53×85, and the circuit ran 1457 px wide, taller than the screen.
- **After:** cards 225×362 (BGA 225×363) and 212×341 at 1440 (BGA 197×318). The circuit is 1100 / 1240 / 1027 (BGA 1031 at ≥ 1440).
- **To check:** at 1440 the circuit is 1027, 4 px under BGA's 1031.
- **No hover:** the hand is already at BGA's full card size.
- **Deviations:** see NOTES-proof.md (d). Rivals are rows in the race panel, and the circuit is the renderer's SVG.


Offline replica numbers (same proof, tutorial step from NOTES (a)): «replica/measure.json» (فایل کارگاه طراحی؛ در این زیپ نیست).

## 4. Images
- **Replica shots:** `replica/<size>[-tab].png` and «-full.png» (تصویر در این زیپ نیست؛ متن کافی است). Live screenshots time out in the extension, so the visual reference is the replica plus the CP2 artboards.
- **Target:** صفحهٔ همان بازی روی بوم (جدول Canvas map در `design/HANDOFF-ALL.md`).

## 5. Remaining deviations from CP2 (what CSS could not do)
- **No rival dashboard blocks:** rivals are rows in the race-order panel (they do show their played cards and speed). The tutorial has 1 rival; CP2 shows 3.
- **Your dashboard:** it is the renderer's HTML mat, not the BGA mat picture, and is not 793 px tall (it grows with the hand instead).
- **Circuit:** it is the renderer's SVG on grass, not CP2's «circuit-usa.jpg» (تصویر در این زیپ نیست؛ متن کافی است) picture.
- **Weather and status:** there is no weather card plate (only a chip, when there is weather). Status and the gear / confirm buttons are not in the top bar.
- **Legend cars:** not applicable (the engine has none, as CP2 noted).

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

### 6.2 Heat, file:line
Repo: `E:/AI/Claude/bgv-fit/repo` (identical to the `665b380` copies for this game).

| file:line | today | change |
|---|---|---|
| renderer.tsx:312-341 | Rivals are compact rows inside `ol.ht__racers`. Only your own mat exists (`.ht__cockpit`, line 343) | CP2 / BGA show one dashboard block per racer: board art, deck / engine / discard, gear, and played cards («کارت‌های بازی‌شده · سرعت N»). The rival blocks need a per-racer mat (the same component as the cockpit, without the hand). CSS cannot build them, so the proof uses the race-order rows for rivals |
| renderer.tsx:285 | TurnIndicator drawn in the felt when not framed | Status goes into the merged bar. CP2 bar: «برنامه‌ریزی · نوبت همه», the hint, the gear buttons «دنده ۱…۴» and «تأیید (N کارت)» |
| renderer.tsx:397-398, 410 | Plan / end-turn buttons are wrapped in DockSlot, but the tutorial GameView passes `DockSlotHost value={null}`, so they render inside the mat | On the tutorial table they stay in the mat; CP2 puts them in the bar |
| renderer.tsx:287-294 | `.ht__bar` chips are a centred row | CP2: a weather card plate («هوا» + effect) and a «ترتیب مسابقه · دور N از M» list on the left of the circuit |
| renderer.tsx:416-420 | `.ht__log` (last 8 events) drawn when not framed, repeating the rail log | Don't render it when a rail log exists |
| renderer.css:183-185 | Hand cards 3.3 rem (53 px) on desktop | 225×363 at ≥ 1920, 212×342 at 1440 (CP2 / BGA) |
| renderer.css:212 (and 31) | `.ht__hand { flex-wrap: nowrap }` inside the frame | Wrap, no overlap (needed at 225 px) |
| renderer.css:142-143, 159 | Deck / discard piles 1.9×2.6 rem | CP2 piles are card-sized slots on the mat (≈ 112×180) |
| renderer.css:153 | `.ht-pile, .ht-engine { inline-size: 100% }` on padded content-box elements (phone) | Add `box-sizing: border-box`; today they overflow the grid cell and overlap by 6 px (audit `noOverlap`) |
| renderer.css:112 | Mat art `mat-dash.webp` stretched `100% 100%` | CP2 uses the four coloured BGA mats («mat-e52927/376bbe/26a54e/face0d.jpg» (تصویر در این زیپ نیست؛ متن کافی است)) at their 1200×793 ratio |

## 7. Open
- Game art the CP2 target uses that the site doesn't ship (for the owner's GPT list):

- «circuit-usa.jpg» (تصویر در این زیپ نیست؛ متن کافی است) (circuit picture; the site draws the track as SVG, and `ht-board.png` is unused).
- «mat-e52927/376bbe/26a54e/face0d.jpg» (تصویر در این زیپ نیست؛ متن کافی است) (per-colour BGA dashboards; the site has `mat-dash.webp` and `ht-mat.png`).
- «constructor-N-speed-0..5.png» (تصویر در این زیپ نیست؛ متن کافی است) (upgrade / starting cards for speeds 0 and 5; the renderer shows a placeholder for these, renderer.css:176-180).
- «sun.png» (تصویر در این زیپ نیست؛ متن کافی است) (weather card art; the site has `ht-wcard-rain.png` and weather tokens only).
- Cards «heat.png» (تصویر در این زیپ نیست؛ متن کافی است), «stress.png» (تصویر در این زیپ نیست؛ متن کافی است) and «back.png» (تصویر در این زیپ نیست؛ متن کافی است) are near-equivalents of the site's `ht-heat.png`, `ht-stress.png` and the striped CSS back.
