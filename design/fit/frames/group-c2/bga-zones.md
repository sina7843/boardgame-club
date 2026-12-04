# Group C part 2, v2: BGA zones → our zones (CP1, 2026-11-28)

Worker: `bgv-groupc2-v2 (opus)`. Binding: `REDESIGN-BGA.md` (rules 1–6, leader notes, Phase 2) and `GLOBAL-SPEC.md` v3.1.
- **CP1 scope:** the group frame, plus Sushi Go as the representative game.
- **v1 («workers/group-c2/» (فایل کارگاه طراحی؛ در این زیپ نیست))** is used only for asset paths, tutorial table ids (`TABLES-CREATED.md`) and code lines. None of its layout is reused: no stepped zoom, no `--fit-k`, no `container-type: size`, no hand fan.

## 1. Group frame (all 11 games)

The frame is D2's passed frame («tools/frame.js» (فایل کارگاه طراحی؛ در این زیپ نیست), copied as is, live-proven in D2 CP3). Each game module supplies only its game column, panel rows, log and tabs.

| BGA | Ours | Rule |
| --- | --- | --- |
| `#topbar` (62) + instruction line + page title strip (52) | **one merged top bar** `.gd-top`, 60 px, sticky: back, game name + Latin name, status «نوبت شماست: …», round chip, clock, rules / chat / leave / ⋮ | one bar ✓ |
| game column, page scrolls | `.gd-game`, free flow, `container-type: inline-size` only | page scroll ✓, no component scrolls inside itself |
| right rail 240: one panel per player + log | `.gd-rail` 240: **tutorial collapsed** (title + «بیشتر ▾»), one panel per player (82 px), log feed (the only inner scroll) | rail 240 ✓, **sticky only when it fits** (measured) |
| hover previews | `.gd-pop`: portal on `<body>`, fixed, `--z-pop`, `bgvPlaceLayer` + `translate: none` + `__fixLeft` | ✓ (hover artboard at CP2) |
| mobile: one long column | sticky top bar + tab bar (one header), players strip, BGA-order tabs, nothing scrolls inside a tab | CP2 |
| real and tutorial table | GameView BGA variant `tbl-screen--bga tbl-screen--<game>` (SH6 / GLOBAL-SPEC §0.8) | CP3 |

## 2. Reference per game (please veto early)

| Game | BGA reference | BGA behaviour (from «ref/bga-capture» (فایل کارگاه طراحی؛ در این زیپ نیست)) | Our main zones (planned) |
| --- | --- | --- | --- |
| **Sushi Go** | 954529520, 4p | fixed 905 block: hand strip on top, one 187 px row per player, deck in the left margin; cards ≈90×133 | §3 below |
| 6 nimmt! | 954509921, 6p | fixed row board 496×448 (4 rows × 6 slots), card 66×102; hand board under it (player only) | 4 rows + bull-head penalty column, hand row under the board, own penalty pile |
| Sea Salt & Paper | 954499314, 2p | fixed zoom-wrapper 1209×984: centre block (2 discard piles + deck), per-player table (hand row + played duos), cards 149×208 | same: opponent table / centre piles / own table + hand |
| Point Salad | 954539342, 2p | fixed 680 px player column (point-card row over veggie row per player) + 330 px market column (3 piles × 2 veggies); card 100×140 | market column + one tableau band per player |
| The Crew | 954519721, 4p | 4 corner player areas 402×147, mission book + trick mat centre row, task-token grid under; card 84×132 | same compass layout: corners + centre trick, own hand row at the bottom |
| Scout | **not on BGA** → README: climbing/shedding type; measured analogue `the-crew/` (corners + centre) + `sushi-go/` (hand strip) | – | centre «show» set + opponents' boxes around, hand strip (order fixed, both ways up) |
| Sealed Bids | **not on BGA** → «For Sale» (`for-sale/`: properties band + one bid box per player) | – | prize band + bid boxes per player + hand of bid cards |
| Set | **not on BGA** → market-grid type; analogue `sea-salt-paper/` centre block / `point-salad/` market | – | 12-card grid (3×4, +3 when stuck) centre, found sets per player in panels |
| The Mind | **not on BGA** → «Hanabi» (`hanabi/`) / The Crew: shared centre pile + hands | – | centre pile + lives/stars, own hand row, others' card counts |
| Uno | **not on BGA** → shedding type: `six-nimmt/` hand board + `lost-cities/` deck + discard | – | draw + discard piles centre, opponents' boxes (count) around, hand row |
| Skull | on BGA but **no live table** → `sea-salt-paper/` (face-down per-player tables) + `love-letter/` (boxes around a centre) | – | mats around the bid banner, own discs row |

## 3. Sushi Go at 1920×1080

**Sources**
- **BGA:** «ref/bga-capture/sushi-go/» (فایل کارگاه طراحی؛ در این زیپ نیست) (spectator, 4 players). `zones.json` has only the generic zones, so the block rects come from `NOTES.md` and the PNG (wrapper 905 at x 386, rows 187).
- **Ours:** `design/fit/games/sushi-go/artboards/sushi-go-v2-1920x1080.html`, built by `tools/build.js sushi-go` from «tools/games/sushi-go.js» (فایل کارگاه طراحی؛ در این زیپ نیست). Measures in «work/m/sushi-go-v2-1920x1080.json» (فایل کارگاه طراحی؛ در این زیپ نیست) (+ «-full.png» (تصویر در این زیپ نیست؛ متن کافی است), page 1371).
- **Side-by-side:** صفحهٔ همان بازی روی بوم (جدول Canvas map در `design/HANDOFF-ALL.md`) (BGA left, ours right, 1:1, first screen). Blue = measured, dashed amber = player-only (derived), green = ours. Also `compare/cp2-sushi-go-{1440x900,2560x1215}-sbs.png` as a quick check.

**Structure.** BGA's game column is one fixed block centred in the column: hand strip on the conveyor belt at the top, then one «X's played cards» row per player on the mat, each ending in a pudding fridge (×n); the deck and «Round n/3» sit in the left margin at the level of the first player row. Ours keeps the same physical order (grid LTR, text RTL; not mirrored).

| # | BGA zone | BGA rect (x,y,w,h) | Ours | Our rect | Match |
| --- | --- | --- | --- | --- | --- |
| 1 | top bar + instruction line + title strip | 0,0,1920,62 + 2,75,1673,52 | merged top bar (status, round chip, clock) | 0,0,1920,60 | one bar ✓ |
| 2 | **hand strip** (player only; empty for a spectator) | 386,132,905,187, cards ≈90×133 | hand on the mat: cards **124×180** + Persian name and scoring caption under each; click to pick | 360,72,1092,307 | **+38 %** card ✓ |
| 3 | deck + round (left margin, at row 1) | 256,337,120,185 | «دور ۲ از ۳», deck chip «۴۴ کارت در دسته», «نوبت ۴ از ۸» | 216,389,132,220 | ✓ |
| 4 | **played cards, one row per player** | 386,337,905,778 (4 × 187), cards ≈90×133 | 4 rows on the mat, cards **110×159**, header: name, picked flag, this round's points, maki rolls | 360,389,1092,969 | **+22 %** card ✓ |
| 5 | pudding fridge per row (×n) | right end of each row, ≈95×125 | pudding icon + ×n at the row's end (92 wide) | in each row | ✓ |
| 6 | nigiri on wasabi | the nigiri lies on the wasabi, offset down | same (offset 38 px) + «×۳» badge; the row reserves the extra height | mina's row | see open point 2 |
| 7 | player panels (53 each at 4p) | 1680,153,240,230 | tutorial collapsed (62) + 4 panels (82: total, puddings, this round, rolls) | 1668,72 → 496 | rail 240 ✓ |
| 8 | log | 1680,413,240,1014 | log feed | 1668,504,240,341 | the only inner scroll |

**Card size rule:** one fixed size per width tier, never below BGA's 90×133, never scaled to fit. Block width = 8 cards + fridge (a 4-player hand); if a 2-player hand of 10 does not fit, the row wraps.

| size | tableau card (BGA ≈90×133) | hand card | block | page | rail |
| --- | --- | --- | --- | --- | --- |
| 2560×1215 | 128×185 | 144×209 | 1236 | 1504 | sticky |
| 1920×1080 | 110×159 | 124×180 | 1092 | 1371 | sticky |
| 1440×900 | 104×151 | 112×162 | 1020 | 1318 | sticky |

**Measured on all three artboards:** inner scrollers 0 (log excluded), card overlaps 0 (the wasabi stack is `data-overlap-ok`), out of frame 0, top bar no overflow, no broken images, no sideways overflow.

**First screen at 1920:** hand, own row, Nilufar's row and the top of Reza's row. BGA (spectator) shows 3.6 rows because it has no hand; Sara's row is one scroll away, as BGA's 4th row is.

**Phone and tablet (CP2 plan):** tabs «دست من | بشقاب‌ها | بازیکنان». Phone: 3 hand cards per row (≈106 wide at 390) and 4 tableau cards per row (≈80); BGA's phone cards are 33–48 px, which we will not copy. Tablet: 5 hand cards per row, tableau at 110.

## 4. Open points for the leader

1. **Missing art (owner list, nothing drawn):**
   - Sushi Go **card back** (deck shown as an HTML chip with the count);
   - **maki 1** and **salmon nigiri** cards (never delivered; the live renderer shows a text tile). The mock uses delivered kinds only;
   - **pudding fridge** (BGA's slot art; we use the delivered pudding icon + ×n).
2. **Nigiri on wasabi overlap.** The game puts the nigiri on its wasabi and BGA draws it stacked, so ours does too (`data-overlap-ok`, excluded from the overlap count). Alternative: nigiri beside the wasabi with a «×۳» badge (no overlap). Which one?
3. **Row order for a seated player.** BGA's capture is a spectator view. Ours puts your own row first, right under the hand, then the others in seat order (derived).
4. **Card captions.** Hand cards carry the Persian name and scoring rule under the art (from the live renderer's `NOTE`), because the printed English label on the art is ≈6 px. Tableau cards have no caption; hover shows the card at 300 px with the rule.
5. **Reference table §2:** please confirm the substitutes for Scout, Sealed Bids, Set, The Mind, Uno and Skull before CP2.

## 5. Files
- «tools/frame.js» (فایل کارگاه طراحی؛ در این زیپ نیست) (D2 frame), «tools/games/sushi-go.js» (فایل کارگاه طراحی؛ در این زیپ نیست), «tools/build.js» (فایل کارگاه طراحی؛ در این زیپ نیست), «tools/measure.js» (فایل کارگاه طراحی؛ در این زیپ نیست) + «tools/cdp.js» (فایل کارگاه طراحی؛ در این زیپ نیست) (own profile «work/_chrome» (فایل کارگاه طراحی؛ در این زیپ نیست), port 9476), «tools/boxes.js» (فایل کارگاه طراحی؛ در این زیپ نیست) + «tools/sbs.py» (فایل کارگاه طراحی؛ در این زیپ نیست).
- `artboards/project/sushi-go/sushi-go-v2-{2560x1215,1920x1080,1440x900}.html`; art in «artboards/project/assets/sushi-go/» (فایل کارگاه طراحی؛ در این زیپ نیست) (copied from the live repo `games/sushi-go/src/art`).


---

# CP2: all 11 games, all sizes (2026-11-29)

The leader passed CP1 with these decisions: missing art goes on the owner's GPT list; the nigiri stacked on its wasabi stays (`data-overlap-ok`); your own row comes first; the stand-ins in §2 are confirmed.

## Files
- **Side-by-sides (BGA or its stand-in on the left, ours on the right, 1:1, zone boxes):** `compare/cp2-<slug>-{2560x1215,1920x1080,1440x900}-sbs.png`, 33 files.
- **Tablet and phone tabs (whole pages, 1:1):** `compare/cp2-<slug>-{768x1024,390x844}-tabs.png`, 22 files.
- **Per game:** zone table, card-size table, page height and open points in `work/<slug>-zones.md` (Sushi Go: §3 above); missing art in `work/<slug>-assets.md`, merged in **`OWNER-ASSETS.md`**.
- **Artboards:** `artboards/project/<slug>/<slug>-v2-<w>x<h>[-tab][-hover].html` (10 sizes and tabs + a 1920 hover artboard per game).
- **Measures:** `work/m/*.json` + «.png» (تصویر در این زیپ نیست؛ متن کافی است) (first screen) + «-full.png» (تصویر در این زیپ نیست؛ متن کافی است); the one-pass re-measure of all 11 games is in «work/cp2-remeasure.txt» (فایل کارگاه طراحی؛ در این زیپ نیست).
- **Builders:** «tools/frame.js» (فایل کارگاه طراحی؛ در این زیپ نیست) (D2 frame, unchanged) + `tools/games/<slug>.js`.

## Per game at 1920 (ours vs reference card px; phone = 390)

| Game | Reference | Structure (ours, BGA order) | Cards 1920: ours (ref) | Phone cards | Tabs |
| --- | --- | --- | --- | --- | --- |
| Sushi Go | BGA 954529520 | hand strip → one row per player → pudding at the row's end; deck in the left margin | tableau 110×159, hand 124×180 (90×133) | hand 98, tableau 76 | دست من · بشقاب‌ها · بازیکنان |
| 6 nimmt! | BGA 954509921 | row board (4 rows, bull slots) left, hand board right (as in the capture) | rows 92×142, hand 104×161 (66×102) | rows 67×103 (one line), hand 74 | ردیف‌ها و دست · بازیکنان |
| Sea Salt & Paper | BGA 954499314 | centre (deck + 2 discards + pick) left, player tables stacked right; side by side at 2560 as on BGA | 160×223 (149×208) | 98–106 | per work file |
| Point Salad | BGA 954539342 | player columns (point cards over veggie piles) + market column | 120×163 (100×140) | 106×144 | per work file |
| The Crew | BGA 954519721 (Planet Nine, the live edition) | 4 corner areas, mission book + trick mat centre, hand below, token grid under | trick/hand 110×173 (84×132), tasks 84×130 (≈60×96) | trick 120, hand 74, tasks 78 | per work file |
| Uno | stand-in 6 nimmt! + Lost Cities piles | opponents' boxes (wrapping) → draw + discard centre → hand row | hand 132×184, piles 150×209 (113×177) | hand 74, piles 119 | per work file |
| Scout | stand-in The Crew + Sushi Go hand strip | 4 corner boxes, round book + centre show, hand strip | show/hand 112×162 (84×132) | 77×111 | per work file |
| Sealed Bids | stand-in For Sale | prize band (5 plaques) + round box, one bid box per player (3 per row), own tokens | plaques 160×79 native, chips 60 (60) | tokens 93, plaques 149 | per work file |
| Set | stand-in Point Salad (market grid) | found sets per player left, 3×4 table grid right | table 150×186, found 114×141 (100×140) | 99 / 107 | per work file |
| The Mind | stand-in Hanabi | teammates' face-down hands on 3 sides, level row + lives/stars centre, own hand bottom, played cards bottom-left | hand + top card 150×201 (81×232) | 96–98 | per work file |
| Skull | stand-in Love Letter | opponents' mats top, bid banner centre, own mat + discs bottom, bid strip | discs 120, mats 296 (hand card 114×156) | discs 120 | per work file |

Every game measured with no scroll inside any component (log excepted), no card overlap outside `data-overlap-ok`, nothing out of frame, no sideways overflow, no top-bar overflow, no broken images, tabs visible at the bottom of every phone/tablet tab, hover 25/25 on top and not covering its trigger.

`data-overlap-ok` (the game stacks and BGA draws it the same way): Sushi Go nigiri on wasabi (passed at CP1); Point Salad veggie piles cascade as on BGA, with the count under each pile.

## Open points for the leader
1. **6 nimmt!:** the hand board sits right of the rows, as in BGA's capture (my §2 said "under"). On phone the rows stay one line at 67×103 (BGA's desktop size); alternative: wrap each row 3 + 3 at about 112 px.
2. **The Crew:** BGA shows no hand to spectators; ours sits in the empty centre of the bottom row (first screen at every desktop size). The token grid lands just below the fold at 1920.
3. **Uno:** 4 players mocked; the opponents' grid wraps by design for up to 10 (live supports 10), not built as an artboard.
4. **Scout:** the bottom number is drawn upright with a ⇅ mark, not upside down as on the physical card.
5. **Sealed Bids:** the plaques are landscape art (For Sale's are portrait cards), kept at native size. The prize track reads left to right (round 1 at the left). Right to left instead?
6. **The Mind:** the level's played cards are laid side by side in order instead of one pile (no overlap); the delivered back is square, cropped to card shape.
7. **Skull:** each stack is laid out disc by disc with the top disc ringed in gold (no BGA pile to copy); the disc art colours do not match the rail's seat colours (only Reza's teal).
8. **Art:** many games only have part of the deck as printed faces (Sea Salt & Paper 15 of 55, Scout 13 of 44, Point Salad 6 point cards). The mocks use delivered art or the live renderer's HTML cards; the owner list is `OWNER-ASSETS.md`.

## CP2 passed (leader, 2026-11-29): follow-ups done
- **Uno, 10 players:** «tools/games/uno-10p.js» (فایل کارگاه طراحی؛ در این زیپ نیست) (the same module, built with 9 opponents). Artboards «artboards/project/uno-10p/» (فایل کارگاه طراحی؛ در این زیپ نیست) at 2560×1215, 1920, 1440, 768 and 390.
  - Desktop: the opponents' grid wraps to 5 + 4 at 1920, with all 9 visible (صفحهٔ همان بازی روی بوم (جدول Canvas map در `design/HANDOFF-ALL.md`)).
  - Tablet: 3 per row.
  - Phone: the sticky players strip lists all 10 (name, score, cards, «اونو!»), so the duplicate boxes are dropped there (`compare/cp2-uno-10p-{390x844,768x1024}-tabs.png`).
  - The rail is static (10 panels don't fit 1080). Every artboard measures ok.
- **Sealed Bids:** the prize track, the bid rows and your token row read right to left (round 1 at the right).
- **Skull:**
  - every disc wears its owner's seat colour (the rail panel's colour), with a thin outline so Sara's cream shows;
  - the top disc keeps the gold ring outside it;
  - the bid numbers read right to left.
- 6 nimmt! phone rows stay one line at 67×103. The Crew, Scout and The Mind are unchanged, as approved.
