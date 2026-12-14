# King of Tokyo (پادشاه توکیو) v2: BGA layout on the live page (CP3, 2026-11-29)

**Rule 2 (owner, 2026-11-27): exactly like BGA.**
- The page scrolls.
- No component scrolls inside itself; the log feed is the only exception.
- Nothing is shrunk to fit one screen.
- Cards are at least the reference's size.
- One merged top bar.
- No card overlaps another.

**Design target:** [«میز بازی‌ها: گروه‌ها ۱» › 26. پادشاه توکیو (گروه د۱)](https://claude.ai/artifact/WtuLGubzzb81pLzevU1sP8#page-king-of-tokyo) (CP2 passed). Sizes: `../../frames/group-d1/CP2.md`; frame: `../../frames/group-d1/bga-zones.md` §0.
**Structural reference:** BGA King of Tokyo («ref/bga-capture/king-of-tokyo/» (فایل کارگاه طراحی؛ در این زیپ نیست)).
**Live table:** the tutorial `/tables/2a0e4e25-d6b8-4489-9cad-33bf9f252a5c`, measured in Claude in Chrome as Metiow (harness on robots.txt, pastes of 3 KB or less, one tab, paced 2.5 s).
- The tutorial shows GameView.
- Real tables will use the same view (SH6, option A).

## 1. Files
| file | what |
| --- | --- |
| `fit-proof.css` | the game's layout, scoped to `html.fp-king-of-tokyo` (desktop ≥ 900, tablet/phone tabs < 900) |
| `fit-proof.js` | `FP_CFG['king-of-tokyo']`: board selector, hover-zoom selector, tabs, zones and cards to measure |
| `../_shell/fit-proof-shell.{css,js}` | the group frame shared by all 11 games (§6.1) |
| `fit-proof.css` + «../_packed/» (فایل کارگاه طراحی؛ در این زیپ نیست) | the same code as pastes of 3 KB or less; order in «../LIVE-RUN.md» (فایل کارگاه طراحی؛ در این زیپ نیست) |
| «replica/» (فایل کارگاه طراحی؛ در این زیپ نیست) | offline results on the real renderer + engine (`group-d1-v2/replica/`), measure.json + PNGs |
| `live/SUMMARY.md` | the live numbers (§3) |
| `NOTES-proof.md` | the proof author's notes: replica test lines, zones, code rows, deviations, art |

## 2. Zone table (CP2 / reference → live DOM)
| CP2 zone | Live selector | How the proof does it |
|---|---|---|
| Dice strip (white card under the bar): «تاس‌های شما», 6 dice, summary, roll buttons | `.kt > .turn`, `.kt__dice`, `.kt__bar` (both bars) | Row 1 of a 3-column LTR grid. The white strip is the grid's `::before`; status sits on the right, dice 60 px in the middle, buttons on the left. «پایان نوبت» and «کارت‌های تازه» go there too |
| Table surface | `.kt` | `::after` spans rows 2 to the end as a blue surface. The CP2 «tokyo-arena.jpg» (تصویر در این زیپ نیست؛ متن کافی است) city picture is not shipped, so it is a gradient |
| Player tables, 440 wide, me top-left | `.kt__monsters > .kt-mon` (ul made `display: contents`) | nth-child 1 → column 1, 2 → column 3, 3 → column 1 below, 4+ → column 3 below. Boards are 440×235 (dials 6.6 rem, portrait 8.4 rem) |
| Kept cards 174×185 | `.kt-mon__kept small` | Styled as 174×185 keep cards: the name, plus the effect via `content: attr(title)` |
| Card shop: deck and 3 face-up cards 174×185 | `.kt__market`, `.kt-buy`, `.kt__pile` | Middle column, row 3, as a white-translucent plate with a CSS heading «فروشگاه کارت». The pile sits beside the heading; buyable cards get an amber outline |
| Tokyo 420×400 | `.kt__arena` | Middle column under the shop, 420 px |
| 1440: wrap to 2 columns | same | `@container (max-width: 1539px)`: players on the left (me, then the opponent stacked), shop and Tokyo on the right |
| Hover | `.kt-buy .kt-card, .kt-mon__kept small` | Shell portal ×1.6, tested (`layers` 1, `layerBad` 0) |
| Tablet/phone «توکیو و تاس» | turn, dice, bars, shop, Tokyo | Flex column in that order. Shop cards stay 174×185 on tablet; 2 columns of 136×170 on phone (≤ 600); dice shrink to fit 6 in a row |
| Tablet/phone «هیولاها» | `.kt__monsters` | Stacked boards |

## 3. Measurements, live
Format: size[-tab] B(efore)/A(fter) page · flags (s = rail sticky) · audit fails · [covered, clipped, overlap, spill, offBoard, offX] · hover [tested, bad] · cards [w, h, count, overlaps].
```
1920x1080 B 1905x1125  f:noOffBoard 0,0,0,0,1,0 {"shop":[163,96,3,0],"boards":[416,224,2,0]} Tokyo 224
2560x1215 A 2560x1215 s f: 0,0,0,0,0,0 hv1,0 {"shop":[174,185,3,0],"boards":[440,235,2,0]} Tokyo 420
1920x1080 A 1905x1139 s f: 0,0,0,0,0,0 hv1,0 {"shop":[174,185,3,0],"boards":[440,235,2,0]} Tokyo 420 (whole in the first screen)
1440x900 A 1425x1139 s f:boardFits* 0 hv1,0 same cards; Tokyo whole, its lower part below 900 (as on BGA, whose table is 1275 tall at 1440)
768x1024 «توکیو و تاس» A 753x1456 f:boardFits* 0 hv1,0 {"shop":[136,170,3,0]}
768x1024 «هیولاها» A 753x1028 f:boardFits (no Tokyo in this tab) 0 {"boards":[440,208,2,0]}
390x844 «توکیو و تاس» A 375x1517 f:boardFits* 0 hv1,0 {"shop":[136,170,3,0]} Tokyo 301
390x844 «هیولاها» A 375x1015 f:boardFits (no Tokyo) 0 {"boards":[301,208,2,0]}
```
Before: shop cards were 163×96 (wide, short) and Tokyo 224 px, with one piece off the board. After: shop and kept cards 174×185 (BGA 132×185) and Tokyo 420 (BGA board 420×400).
\* whole, below the fold; the page scrolls.

**Edited after the live run (proof author, 2026-11-29 03:01):** small fixes; re-checked on the replica at 2560, 1920 and 1440 (and 390 for King of Tokyo). Inner scroll none, overlaps 0, fails only boardFits for a board that is whole but below the fold.


Offline replica numbers (same proof, tutorial step from NOTES (a)): «replica/measure.json» (فایل کارگاه طراحی؛ در این زیپ نیست).

## 4. Images
- **Replica shots:** `replica/<size>[-tab].png` and «-full.png» (تصویر در این زیپ نیست؛ متن کافی است). Live screenshots time out in the extension, so the visual reference is the replica plus the CP2 artboards.
- **Target:** صفحهٔ همان بازی روی بوم (جدول Canvas map در `design/HANDOFF-ALL.md`).

## 5. Remaining deviations from CP2 (what CSS could not do)
- The surface is a blue gradient, not the city picture «tokyo-arena.jpg» (تصویر در این زیپ نیست؛ متن کافی است).
- Monster boards are the renderer's dial layout on `mat-monster.webp`, not BGA's printed board picture («bga-monster-board-N.png» (تصویر در این زیپ نیست؛ متن کافی است)) with the VP and health numbers on it.
- The dice strip has no «پرتاب ۲ از ۳» line and no summary. Kept dice are lifted (renderer style) instead of being labelled «نگه‌داشته».
- The shop has no «N کارت در دسته» text, and its swap button sits in the strip.
- The tutorial has 2 players, so only one board per side column. Kept cards never appear in the tutorial.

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

### 6.2 King of Tokyo, file:line
Repo: `E:/AI/Claude/bgv-fit/repo` (identical to the `665b380` copies for this game).

| file:line | today | change |
|---|---|---|
| renderer.tsx:105 | TurnIndicator in the felt when not framed | Status into the merged bar. CP2 shows «نوبت شما · تاس‌ها» plus the hint there, and the dice strip shows «پرتاب ۲ از ۳» plus the running total |
| renderer.tsx:124-139 | One `ul.kt__monsters`: me first and big, the others compact (`.kt-mon--me` only) | Per-player tables of equal size (CP2: BGA monster board 300×235 with the dials on it), each with its kept cards. The proof sizes them all the same with CSS |
| renderer.tsx:136 | Kept cards are name chips (`<small title=…>`) | Render the real `PowerCard` (name, cost, effect) at 174×185, as in the shop. The proof fakes this with `attr(title)` |
| renderer.tsx:141-160 | Dice and the roll / «همین‌ها» bar are separate blocks | One dice strip: «تاس‌های شما · پرتاب N از ۳», dice, summary («تا اینجا: …»), buttons. CP2 also marks kept dice «نگه‌داشته» |
| renderer.tsx:157-158, 178-179 | Buttons wrapped in `DockSlot`, but the tutorial GameView passes `DockSlotHost value={null}`, so they render in the felt | Fine on the tutorial table (the proof puts them in the strip). On live tables the dock gets them: check against CP2 (end turn in the bar, «عوض کردن (۲ انرژی)» in the shop) |
| renderer.tsx:168-174 | Market: 3 cards plus a small pile, no heading | Heading «فروشگاه کارت», deck with «N کارت در دسته» and «عوض کردن (۲ انرژی)» inside the shop |
| renderer.css:18 | `.kt__burst { inset-inline-start: 50%; translate: -50% 0 }` | In RTL this puts the burst 1.5 widths off-centre, so it gets clipped by the arena (audit `offBoard`). Use `left: 50%` (physical) or `inset-inline-start: 50%; translate: 50% 0` in RTL. The proof sets `left: 50%` |
| renderer.css:88, 130 | `.kt__market` columns `minmax(0,1fr)` inside `min(100%, 36rem)` gives 163 px cards | 174×185 desktop (CP2) |
| renderer.css:93 | `.kt-card` has no `box-sizing`, so it overflows its button by 10 px (audit spill) | `box-sizing: border-box` |
| renderer.css:104, 118-119 | Dice 3.3 rem (53 px); arena `min(100%, 24rem, …)` | Dice 60 px, arena 420 px on desktop |

## 7. Open
- Game art the CP2 target uses that the site doesn't ship (for the owner's GPT list):

- «tokyo-arena.jpg» (تصویر در این زیپ نیست؛ متن کافی است) (table background; the site has `kot-board.png` and `bd-city.webp`)
- «bga-monster-board-1..6.png» (تصویر در این زیپ نیست؛ متن کافی است) (the site has `kot-mboard-3..6` only, unused by the renderer) and «bga-monster-figure-1..6.png» (تصویر در این زیپ نیست؛ متن کافی است) (the site has `kot-mfig-4`, `-6`, and the `m-*.webp` portraits)
- Power card art «power-0..22.png» (تصویر در این زیپ نیست؛ متن کافی است) plus «power-back.png» (تصویر در این زیپ نیست؛ متن کافی است) (the site has 8 of them, `kot-power-1/4/6/9/11/14/16/18`, unused; cards are drawn in HTML)
- «energy-cube.png» (تصویر در این زیپ نیست؛ متن کافی است) (the site has `kot-energy.png`)
