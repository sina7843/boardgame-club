# Ark Nova v2: BGA zone map (CP1)

Date: 2026-11-27 · worker `bgv-arknova-v2` · rule set: `REDESIGN-BGA.md` rule 2 as clarified on 2026-11-27. **Exactly like BGA:** the page may scroll, no component scrolls inside itself, nothing is shrunk to fit one screen, and every card is at least BGA's size at the same window size.

**Sources**
- **BGA:** «ref/bga-capture/ark-nova/» (فایل کارگاه طراحی؛ در این زیپ نیست) (table 954072311, spectator, 2 players, Map A). Rects come from `zones.json`; the image is «1920x1080.png» (تصویر در این زیپ نیست؛ متن کافی است).
- **Played cards:** the capture table has none in play. Their size comes from the owner's shot «ref/owner-review-1126/06» (فایل کارگاه طراحی؛ در این زیپ نیست) (2560 window: 154 px wide), and the capture shows that BGA's played sections are a fixed 318 px (2 cards) at every desktop size, so about 150 px per card.
- **Ours:** `artboards/AN2-1920x1080.html`, built by `gen/build.js` with the tutorial state (Map 6, 4 players, real card and board images from the canvas assets). It was measured with `getBoundingClientRect` by `gen/render.js`, output in صفحهٔ همان بازی روی بوم (جدول Canvas map در `design/HANDOFF-ALL.md`).

## 1. Zone table at 1920×1080 (page coordinates, px)

| # | BGA zone (selector) | What it holds | BGA x,y,w,h | Visible on BGA? | Ours | Ours x,y,w,h | Size vs BGA |
|---|---|---|---|---|---|---|---|
| 8 | status line (`#page-title`, under BGA's own 62 px site bar) | turn prompt and buttons | 0,75,1675,52 | always, at the top | status bar `an-bar` above the game area, BGV gamebar above it | 6,68,1662,55 | same |
| 1 | `#cards-pool` + reputation track (`#board-pool` 917×258) | 6 display folders, reputation track with its bonuses | 0,142,917,258 | top, left column | display row + reputation track | 6,129,910,257 | card 128×179 vs **128×178** |
| 4 | icon summary row (inside the player-board wrapper) | counts of the zoo's 15 icons | ≈7,402,910,40 | between display and map | `an-isum` row | 6,392,910,42 | same |
| 3 | `[id^=zoo-map-]` | zoo board: notebook (name, ‹ › zoo switch), worker and building tracks, map, partner-zoo column (pink) and university column (blue) | 7,444,910,603 | left column, one zoo at a time | zoo board, notebook arrows ‹ › switch zoos as on BGA | 6,440,910,586 | same width (910). Height is 97% because our board image is 1405/905 and BGA's element is 1.509 |
| 6 | `[id^=action-cards-]` | the 5 action cards in slots 1 to 5 | 2,1054,917,223 | **below the fold** | action-card row under the map | 6,1042,910,222 | card 149×208 vs **149×207** |
| 2 | `#association-board-container` | conservation track (80) → played conservation projects (79) → association board with partner zoos and universities (193) → base projects (73) | 922,142,745,429 | top, middle column | same 4 rows in the same order | 922,129,746,457 | board 746 wide (BGA 745). Base project 160×70 vs BGA 485/3 ≈ 162×73 |
| 5 | `[id^=player-board-cards-]` | played animals \| played sponsors, 2 columns each, growing downward | 909,571,761,706 | **mostly below the fold** | hand row (BGA option «hand above played cards»), then animals \| sponsors, 2 columns each | 922,592,746,1021 | played card **150×209** (BGA ≈150) |
| 7 | `#right-side` | game info (round, break, deck), player panels with icon counts, log | 1680,75,240,… | right rail, scrolls with the page | rail 240: break/deck, 4 compact panels (resources, action order, 15 icon counts), log as a feed | 1674,68,240,1419 | same width |

Page height: BGA's game area ends at about 1300 (document 2242 with the footer). **Ours: 1618**, because a 4-player rail and a hand row sit above the played cards.

Scroll check: `innerScroll: []` (the log is excluded because it is a feed), `overflowX: []`, nothing in the rail overflows. The page scrolls; no component does.

## 2. Card sizes (rule 3: ours ≥ BGA at the same window)

| Card | BGA 1920 | Ours 1920 | BGA 2560×1215 | BGA 1440×900 |
|---|---|---|---|---|
| Display | 128×178 | **128×179** ✓ | 177×247 | 91×127 |
| Action | 149×207 | **149×208** ✓ | 206×286 | 106×147 |
| Played (animals, sponsors) | ≈150 wide, fixed | **150×209** ✓ | ≈154 | ≈150 |
| Base project (compact) | ≈162×73 | **160×70** (−1%) | ≈224×101 | ≈115×52 |
| Hand | floating, not measured | **128×179** (display size) | n/a | n/a |

## 3. Geometry per size (planned for CP2, taken from BGA)

Left column = BGA map width. Middle column = what's left after a 240 rail. Cards come from the floors above.

| Size | Left (map) | Middle | Rail | BGA map w×h | BGA association w | BGA doc height |
|---|---|---|---|---|---|---|
| 2560×1215 | 1260 | ≈1030 | 240 | 1260×834 | 1031 | 2242 |
| 1920×1080 | 910 | 746 | 240 | 910×603 | 745 | 2242 |
| 1440×900 | 648 | ≈530 | 240 | 648×429 | 531 | 2242 |

At 1440 the middle column is about 530 wide. The played sections (2 × 318) then no longer fit side by side, and **BGA itself stacks them** (animals above sponsors at 1440: `played animals` y 487, `played sponsors` y 737). We'll do the same.

## 4. Decisions (all four accepted by the leader at the CP1 pass on 2026-11-27: rail 240, hand above played cards, 2 + 2 columns, English names with Persian on hover)

1. **Rail is 240 (BGA), not 300 (GLOBAL-SPEC for Ark Nova).** Left 910 + middle 745 + rail 300 doesn't fit in 1920 at BGA size. Keeping 300 would shrink the association board or the map, which rule 2 forbids.
2. **Hand.** BGA's default is a floating, collapsible hand that takes no space. We use BGA's own setting «hand above played cards». The cards are display size (128 at 1920) and wrap to a second row with no overlap or fan. That row also holds the 2 final-scoring cards. Alternative: put it below the played cards (also a BGA setting).
3. **Played-card sections are a fixed 2 + 2 columns as on BGA.** Tutorial: 5 animals make 3 rows and 2 sponsors make 1. Late game, the area grows down the page and never scrolls inside.
4. **Card names stay in English on the art, as BGA shows them.** Hovering a card shows its Persian name and text (portal on `--z-pop`). A Persian name strip under each card would add about 18 px per row; it's optional.
5. **What changed from the rejected page.**
   - Display cards: about 76 (84 px folder) → 128 px (BGA 128).
   - Hand cards: 56 → 128.
   - Played cards: 84 → 150 (BGA 150).
   - Action cards: at most 640/5 ≈ 120 → 149 (BGA 149).
   - Association board: inner scroll → shown complete at 746 px.
   - Map: was beside the association board; now at BGA's place, under the display, 910 wide.
   - Partner zoos and universities: visible on the board's pink and blue column and on the association board.

## 5. Files
- Side-by-side: [«میز بازی‌ها» › ۵. آرک نوا](https://claude.ai/artifact/NhRomGy1qHDxcE3QoYedhU#page-ark-nova), half-size preview [«میز بازی‌ها» › ۵. آرک نوا](https://claude.ai/artifact/NhRomGy1qHDxcE3QoYedhU#page-ark-nova). BGA viewport on the left, ours on the right at the same scale, zones numbered as in table 1.
- Ours, whole page: [«میز بازی‌ها» › ۵. آرک نوا](https://claude.ai/artifact/NhRomGy1qHDxcE3QoYedhU#page-ark-nova). Viewport only: [«میز بازی‌ها» › ۵. آرک نوا](https://claude.ai/artifact/NhRomGy1qHDxcE3QoYedhU#page-ark-nova). Measurements: صفحهٔ همان بازی روی بوم (جدول Canvas map در `design/HANDOFF-ALL.md`).
- Artboard: `artboards/AN2-1920x1080.html`. Generators: `gen/build.js`, `gen/render.js`, `gen/compare.py`.

---

# CP2: every size (2026-11-27)

Same builder (`gen/build.js`) and the same zones. At each size the geometry comes from BGA's capture for that width. 2560×1440 isn't in the capture, so it uses the 2560×1215 columns (BGA's columns depend on width only).

## 7. Desktop, measured (page coordinates, px; ours vs BGA)

| Size | Zoo board (w×h, top) | Action row top | Association (w×h) | Display | Action | Played | Base project | Page height | Inner scroll |
|---|---|---|---|---|---|---|---|---|---|
| 2560×1215 | 1260×812 @525 (BGA 1260×834 @559) | 1354 (1399) | 1032×649 (1031×593) | 177×247 (177×247) | 206×288 (206×286) | 154×215 (≈154) | 246×108 (≈224×101) | 1973 (BGA 2242 with footer) | none |
| 2560×1440 | same as 1215 | 1354 | 1032×649 | 177×247 | 206×288 | 154×215 | 246×108 | 1973 | none |
| 1920×1080 | 910×586 @440 (910×603 @444) | 1042 (1054) | 746×472 (745×429) | 128×179 (128×178) | 149×208 (149×207) | 150×209 (≈150) | 178×78 (≈162×73) | 1634 | none |
| 1440×900 | 648×417 @406 (648×429 @357) | 839 (794) | 532×339 (531×305) | 91×127 (91×127) | 106×148 (106×147) | 150×209 (≈150) | 127×56 (≈115×52) | 1647 | none |

- **Owner's 27" window (2560×1215).** Display, association board and map start in the first screen as on BGA («ref/owner-bga/arknova-bga-27in.webp» (تصویر در این زیپ نیست؛ متن کافی است), «ref/owner-review-1126/06» (فایل کارگاه طراحی؛ در این زیپ نیست)). The action cards are below the fold at y 1354 (BGA 1399), and the played cards continue below too, as in the owner's `07`.
- **1440.**
  - The status line wraps to two rows (Persian text plus the X-token selector), so zones start about 45 px lower than BGA's.
  - The played sections stack (animals above sponsors), as BGA does at this width.
  - Hand cards are display-size, 91 wide, 5 per row.
- **Checks at every desktop size:** `innerScroll: []`, `overflowX: []`, nothing in the rail overflows, no horizontal page scroll.

## 8. Tablet 768×1024 and phone 390×844: tabs

BGA has no tabs here. It shrinks the desktop page (display card 58×81 on a tablet, 56×78 on a phone; action card 68×94 and 65×91) and puts the player panels on top. Ours keeps BGA's zones and order but splits them into 4 tabs, so the cards stay readable:

| Tab | Holds (BGA zones) | Tablet 768 | Phone 390 |
|---|---|---|---|
| Always on top | gamebar, 4 player chips (BGA's top panels, compact), status bar, tab bar (`bgv-seg--block`, sticky) | yes | yes |
| 1 «میز و باغ‌وحش» | display + reputation, icon row, zoo board (partner zoos, universities), action cards | display 113×157 in one row of 6; board 752×484; actions 142×198 | display 116×162, 3 per row; board 378×243; actions 68×95 (BGA 65×91), tap to enlarge |
| 2 «انجمن» | conservation track, played projects, association board (complete), base projects | board 752 wide; base projects 182×80 in a row of 4 | board 378 wide; base projects 186×82, 2 × 2 |
| 3 «کارت‌های من» | hand (display size), played animals \| sponsors, 2 columns of 150 | hand 128, played 150×209, sections side by side | hand 107 (3 per row), played 150×209, sections stacked |
| 4 «بازیکن‌ها» | break/deck, 4 full player panels, log | panels in 3 columns | panels in 1 column |

The page scrolls only between whole zones. No section scrolls inside itself, and there's no horizontal scroll (`sw` = viewport width in every tab).

## 9. CP2 files (صفحهٔ همان بازی روی بوم (جدول Canvas map در `design/HANDOFF-ALL.md`))
- Side-by-sides, BGA viewport left and ours right, zones numbered as in table 1:
  - «CP2-side-by-side-2560x1215.png» (تصویر در این زیپ نیست؛ متن کافی است)
  - «CP2-side-by-side-1920x1080.png» (تصویر در این زیپ نیست؛ متن کافی است)
  - «CP2-side-by-side-1440x900.png» (تصویر در این زیپ نیست؛ متن کافی است)
  - each has a «-half.jpg» (تصویر در این زیپ نیست؛ متن کافی است) preview.
- Our whole pages: «AN2-2560x1215-full.png» (تصویر در این زیپ نیست؛ متن کافی است), «AN2-2560x1440-full.png» (تصویر در این زیپ نیست؛ متن کافی است), «AN2-1920x1080-full.png» (تصویر در این زیپ نیست؛ متن کافی است), «AN2-1440x900-full.png» (تصویر در این زیپ نیست؛ متن کافی است). Viewport shots are `AN2-<size>.png`; measurements are `AN2-<size>.json`.
- Tabs: «CP2-tabs-768x1024.png» (تصویر در این زیپ نیست؛ متن کافی است) and «CP2-tabs-390x844.png» (تصویر در این زیپ نیست؛ متن کافی است) (4 tabs each, full page, red line at the first-screen fold). Per-tab renders are `AN2-<size>-<tab>-full.png`.
- Artboards: `artboards/AN2-<size>.html` and `artboards/AN2-<size>-<tab>.html`.
