# Group D1 v2, CP2: all 11 games at every size

Worker: `bgv-groupd1-v2 (opus)` · 2026-11-28.
- **Frame:** the frame passed at CP1 (`bga-zones.md` §0).
- **Rules kept from CP1:** the hand row goes under the main component with page scroll; nothing sits over the map; the costs and summary cards are HTML.

**Built for every game:**
- **Desktop:** 2560×1215, 1920×1080 and 1440×900.
- **Tablet and phone:** 768×1024 and 390×844, each with its own tabs.

**Where the files are:**
- **Artboards:** `artboards/project/d1/<Game>-v2-<w>x<h>[-<tab>].html`.
- **Side-by-sides at 1:1** (BGA or the README substitute on the left, ours on the right): `compare/<game>/<game>-sbs-<size>.png`.
- **Tab strips:** `compare/<game>/ours-768-tabs.png` and «ours-390-tabs.png» (تصویر در این زیپ نیست؛ متن کافی است).
- **Whole pages:** `compare/<game>/ours-<size>-fullpage.png`.
- **Measurements:** `compare/<game>/measure.json`, summarised in صفحهٔ همان بازی روی بوم (جدول Canvas map در `design/HANDOFF-ALL.md`).

**Lessons from the heavy re-check, applied to all 11:**
- Tablet and phone have their own layout. The header (merged bar, action buttons and the tab bar) is sticky, so the tab bar stays visible; this is measured after scrolling to the bottom.
- Each component is whole at the tab width.
- No sideways overflow (`scrollWidth` is checked, as is every element past the viewport edge).
- Wide boards fill the full row on phone; Dice Throne's 1012×310 board becomes the site's HTML ability list there.

## Per game: reference, zones, sizes

| Game | Structural reference | Desktop zones (ours) | Key size vs reference | Tablet/phone tabs |
|---|---|---|---|---|
| Catan | BGA CATAN | one sea surface: island centred; deck, bank and trade on the left; dice, awards, stock and costs on the right; hand row (5 resource + 5 dev cards) under the island. At 1440 the island moves left as on BGA and the plates go into a strip under it | hex 166/146/120 (BGA 158/140/117); hand cards 148×228 at 2560 (BGA 141×212), 130×200 at 1920/1440 (BGA 126×189 / 105×158); deck and costs also larger at 2560 | نقشه · دست من · بازیکنان |
| Carcassonne | BGA Carcassonne | one map surface: board centred; tiles left and tile to place (with rotate) on the right; control column on the right edge. At 1440 the plates form a row above the board | tiles 100/96/96 (BGA 89 fixed) | نقشه · بازیکنان |
| Azul | BGA Azul | factory area on the left (bag, 9 discs, centre pool) and boards stacked on the right; picked tiles above your own board. At 1440 the factories sit above the boards (as on BGA) | factory tiles 89/68/78 (BGA 87/67/76); boards 754×493 (BGA 754×568 including the name strip), board tiles 63 (BGA 62); phone board bleeds to full width, tiles 31 | کارخانه‌ها · صفحهٔ من · حریفان · بازیکنان |
| King of Tokyo | BGA King of Tokyo | dice strip, then 3 columns: players · shop + Tokyo · players. At 1440 the columns wrap (BGA does the same) | monster board 300×235 (BGA 280×219); shop and kept cards 174×185 (BGA 132×185; same height, our art is wider) | توکیو و تاس · هیولاها · بازیکنان |
| Heat | BGA Heat | circuit block on top (weather and race order on the left, zoom on the right), then one dashboard block per racer, your own first with the hand at the bottom | circuit 1240/1100/1031 (BGA 1031); dashboard 1200×793 (BGA 1200×793); cards 225×363 (BGA 225×363; 212×342 at 1440 against BGA's 197×318) | مسیر · داشبورد من · رقیب‌ها · بازیکنان |
| Century (جاده ابریشم) | Splendor | market board: order row and merchant row (deck + face-up cards), spice and coin column; own zone below (caravan, won orders, hand) | cards 124×172 (Splendor 124×164) | بازار · کاروان و دست · بازیکنان |
| Citadels | Sea Salt & Paper | centre block (8 characters in call order, district deck) and a players column (hand row / name strip / city row per player) | cards 149×208 (SSP 149×208) | شخصیت‌ها · دست و شهر من · شهرها · بازیکنان |
| Cryptid | Carcassonne (single map surface) | surface: top band (secret clue, legend, zoom), whole map, notes | map 1240/1113/1113 wide, hex ≈ 90 (Carcassonne tile 89) | نقشه · سرنخ و یادداشت · بازیکنان |
| Dice Throne | King of Tokyo | dice strip, then a table with the opponent's board, a combat strip and your board. At 2560 the two boards sit side by side | boards 1012×310 (the site's own board); dice 64 | نبرد · حریف · بازیکنان |
| Dominion | Splendor (supply) + Heat (own zone) | supply block (6 base + 10 kingdom piles); own zone below (counters, in play, deck / hand / discard) | supply cards 130×200 (Splendor 124×164); hand cards 140×215 | ذخیره · دست و دسته · بازیکنان |
| El Dorado | Heat | race block (whole map + market of 18 card types), then your own block (deck / hand / discard) | map 700/620 wide, whole in the first screen at 1920; market cards 120×168; hand cards 150×210 | نقشه · بازار · دست من · بازیکنان |

## Open notes for the leader
1. **Fitting a whole map on phone and tablet** (the Brass precedent at CP2: whole board at zoom 1, not BGA's crop):
   - **Carcassonne:** tiles are 80 px on tablet and 39 px on phone. BGA shows 89 and 47 px tiles but crops the map and pans it.
   - **Cryptid:** hexes are about 30 px on phone.
   - Zoom buttons stay under each map.
   - If you'd rather have BGA's crop-and-pan, it is a one-line change per game.
2. **Players shown in the game column or only in the rail:**
   - **El Dorado:** opponents appear only in the rail (their hands are hidden; Heat's per-racer block would show only two counters).
   - **Dominion:** the same, as Splendor does.
3. **Legend cars (Heat):** BGA's capture includes 2 legend (bot) cars; our engine has none, so there is no legend block.
4. **References not captured:** the README names Citadels Duel (Citadels) and Turing Machine / Decrypto (Cryptid), but neither was captured. I used the nearest captured games instead: Sea Salt & Paper and the Carcassonne map surface. A capture run for those two can follow if you want the exact substitutes.
5. **Card art drawn in HTML** (Century, Citadels, Dominion, El Dorado):
   - **Why:** the ready-to-use card PNGs are 62–108 px site renders that blur when scaled to reference sizes.
   - **What they use instead:** the site's own art (200 px portraits/scenes) and each engine's card list. No new art was made.

## Measured (all artboards)
See صفحهٔ همان بازی روی بوم (جدول Canvas map در `design/HANDOFF-ALL.md`): **0 failing artboards** across the 11 games. All are reviewed by eye on contact sheets (صفحهٔ همان بازی روی بوم (جدول Canvas map در `design/HANDOFF-ALL.md`), `-1920x1080`, `-1440x900`, `-768-tabs`, `-390-tabs`), with full-size checks where needed.
