# Group D1 v2: the group frame and Catan, BGA zones mapped to ours (CP1)

Worker: `bgv-groupd1-v2 (opus)` · 2026-11-28 · brief: `REDESIGN-BGA.md` (rules 1–6, the leader notes, Phase 2).

**Captures used**
- «ref/bga-capture/catan/» (فایل کارگاه طراحی؛ در این زیپ نیست): table 954519872, 4 players, spectator.
- BGA's own `catan.css`, saved in `Games Redesign/other games/catan/sources/bga/catan.css`, for the seated-player zones that a spectator never sees.

**Art:** `Games Redesign/other games/catan/ready to use`, the set the site ships: hex tiles, number tokens, harbors, robber, dice, resource cards, development cards, card back and awards. The pieces are the renderer's own SVG shapes (`HOUSE`/`CITY`/road, `SEAT_COLOR`). Nothing was invented.

**Source of each row:**
- **M** = measured in the capture.
- **P** = measured off the 1920 PNG.
- **D** = derived from BGA `catan.css` (player-only).

## 0. The group frame (shared by all 11 games)

| Frame part | BGA | Ours |
|---|---|---|
| Top | `#topbar` 62 + instruction line ≈ 55 | **ONE merged bar**, 60 px. It holds back, game and table, status (who acts plus the hint), this turn's action buttons, Cancel/Confirm or End turn, the clock, and rules/chat/⋮. Under 1700 px the cost chips and the table line drop out, so it never overflows at 1440 (measured). |
| Game column | `#game_play_area`; the page scrolls | `.gd-game`: the page may scroll. The frame sets **no height** on the column (Heat runs about 5000 px; Azul and King of Tokyo are fixed blocks). |
| Rail | `#right-side`, 240 wide: panels, then the log | 240 wide. Order: tutorial card **collapsed to a title plus «بیشتر ▾»** (it opens to at most 33vh), one panel per player, then the log feed. The log is the only inner scroll. |
| Rail sticky | sticky | **sticky only when the rail fits the viewport** (script; measured sticky at 1920×1080 and 2560×1215, static at 1440×900). |
| Hover | BGA tooltip | portal on `<body>`, `position:fixed`, `--z-pop`, placed with `bgvPlaceLayer`. `translate:none` and `transform:none` are set again on every placement, and `__fixLeft` corrects for the RTL scrollbar. Re-placed on ResizeObserver, image load, scroll and resize. Triggers get ids. |
| Phone/tablet | one long column | tabs that mirror BGA's mobile order (CP2) |

Files: «tools/frame.js» (فایل کارگاه طراحی؛ در این زیپ نیست) (frame), `tools/<game>.js` (game column, panel bodies, log), «tools/build.js» (فایل کارگاه طراحی؛ در این زیپ نیست) (sizes), «tools/measure.js» (فایل کارگاه طراحی؛ در این زیپ نیست).

## 1. Catan zone table at 1920×1080

| # | BGA zone | Src | BGA: where, size (x,y,w,h) | Ours: where, size | Live selector (CP3) | Match |
|---|---|---|---|---|---|---|
| 1 | Top bar + instruction line, with the action buttons (build, trade, end turn) | M | 0,0 1920×62 + 2,75 1673×55 | merged bar 12,12 1896×60: «نوبت شما · ساختن», the hint «جای آبادی را روی نقشه انتخاب کنید», جاده / آبادی (chosen) / شهر / کارت توسعه, each with its cost chips; انصراف, پایان نوبت, clock | GameBar + `TurnIndicator`; build buttons `.ct-side .ct-build .ct-buildbtn`; `DockSlot` (roll, end turn) | merged ✓ |
| 2 | Map surface `#map_container`: ONE sea surface, everything placed on it | M | 2,132 1673×918 | `.ct2-map` 12,84 1644×1168, a sea surface; helpers on the sea margins, **never over a hex** (measured `overIsland: []`) | `.ct-main` / `.ct-board-wrap` + `ZoomBoard` | ✓ |
| 3 | Island, centred | P | hexes 488,286 701×648; **hex 140 px = 13vh** (token pitch 140.3 / row pitch 121.5) | island 378,98 911×856; **hex 146 px** (104 %), whole, centred | `svg.ct-board` | ≥ BGA ✓ |
| 4 | Zoom/pan buttons | M | top-left, 2,135 ≈145×30 | top-left of the surface: −, +, «کل نقشه» | `ZoomBoard` controls | ✓ |
| 5 | Dev-card deck `#cat_devcards_draw` | M | 19,185 132×90, count badge | top-left, under zoom: card back **96×149** (more area than 132×90) with the count, beside a plate «کارت توسعه: ۱۳ مانده» and the **bank** counts | `.ct-rack` `.ct-bankcard` | ✓ (bank is ours, see §3) |
| 6 | `#cat_pv_playerboard` (`left:8vh; top:15.6vh`, its icons `visibility:hidden`, only the counters show) | unverified | 88,300 | not mirrored: it looks like part of the earn/spend animation (`.cat_pv_spending/earning`), not a hand. BGA's game JS couldn't be fetched to confirm (the 261101 build now returns 404) | – | – |
| 7 | Trade box `#cat_trade_v4` (BGA hides it, `.cat_hidden`, until you trade) | D | `left:20vh; top:15vh` → 218,294 | left margin under the resources: می‌دهم / می‌خواهم steppers (5 resources each), «پیشنهاد به همه», «با بندر (۳ سنگ)» | trade `Panel`s in `.ct-side` | ✓ on the sea, not over hexes |
| 8 | Dice | P | top-right, 1522,160 2×46 | top-right: 2 dice 56 px plus «جمع ۹»; the rolled 9s are ringed on the island | `.ct-dice` | ✓ |
| 9 | Awards (longest road, largest army) | – | BGA shows them only as rail-panel icons | right margin under the dice: the two award cards 150×99 with the holder | `.ct-awards` | ours, from our renderer |
| 10 | Own piece stock `#cat_playerstock` (6vh icons, right edge) | D | `right:2vh; bottom:32vh; h:32vh` → 1588,358 65×346 | right margin: «مهره‌های شما» road 7 · settlement 3 · city 3 | `.ct-supply` (in `.ct-players` today) | ✓ |
| 11 | Costs card `#cat_summary` + rates strip | M | bottom-right 1411,707 259×338 | bottom-right: «هزینهٔ ساخت» **334×274** as an HTML table (piece, cost chips 26 px, VP) + «نرخ شما: بانک ۴:۱ · بندر ۳:۱» | `.ct-costcard` | ✓ (see §3) |
| 12 | **Hand `#cat_playerhand`**: one stack per card type. Resource faces are in the same `.cat_card` sprite («cards.jpg» (تصویر در این زیپ نیست؛ متن کافی است) row 1: `cat_card_101–105`), dev cards are `cat_card_10–22`, and the VP stack comes first. Cards are `--cardwidth 12vh × 1.5`, factor .97, stacked at −90 % | D | absolute `bottom:5px; left:5px` on the map. At 4p with 5 resource + 5 dev types ≈ 1340×189, so on BGA a full hand **overlays the bottom of the island**. **Cards 126×189** | the bottom-left of the surface, **under the island** (y 992): **5 resource + 5 dev cards, all 130×200**, one card per type with ×n, «۱ تازه», playable cards ringed with «بازی». **No overlap.** One row at 1920 (1424 px); wraps at 1440. Hover zoom with Persian help | `.ct-hand .ct-cards` + `.ct-devs` | cards ≥ BGA ✓; position: §3 A |
| 13 | Player panels (name, VP, resource/dev/knight/road counts, pieces) | M | rail 1680,153 240×650 (≈160 each at 4p) | rail: 4 panels 118–144 tall with the same rows, plus the award badges; own panel tinted, turn badge | `RailSlot` (`.ct-players` duplicates it today, so it is dropped) | ✓ |
| 14 | Log | M | rail, under the panels, 240×1014 | rail, under the panels, 240×398 (feed) | rail log | ✓ |
| 15 | Tabs | M | none on desktop | none on desktop | – | ✓ |

**Measured on our artboard at 1920×1080** (صفحهٔ همان بازی روی بوم (جدول Canvas map در `design/HANDOFF-ALL.md`)):
- `innerScroll: []`, no truncation, the top bar fits, no sideways overflow.
- Nothing sits over the island.
- The rail is sticky (1001 ≤ 1056).
- The page is 1264 px tall (BGA's is 2220 because of its long log).

**Checked at the other sizes** (artboards built; side-by-sides at CP2):
- **2560×1215:** hex 166 (BGA 158), whole, no inner scroll, the rail is sticky.
- **1440×900:** hex 120 (BGA 117) and the bar fits. The side margins are only 176 px, so at CP2 the margin plates move into a strip under the island.

## 2. Worst case shown
- Four players.
- Seated player's turn after the roll.
- 11 resources and 6 dev cards (4 kinds playable, 1 bought this turn, 1 VP).
- The trade box is shown open to prove its space.
- Payouts in the log match the board; red's road is one 8-road chain (longest road 8).
- The «آبادی» action is chosen, with its two legal spots marked and the bar showing Cancel.
- Rule-valid placements (distance rule, connected roads).
- Robber on the desert.

## 3. Where we differ from BGA (for the leader)

| Row | BGA | Ours | Why |
|---|---|---|---|
| **A. Hand position (decision for this checkpoint)** | floats over the bottom-left of the map, inside the first screen. With a full hand (about 10 stacks, 1340 px) it covers the island's lower rows | same corner, but **below the island**: y 992, so about 90 px of the cards show in the first screen at 1080 and the rest is reached by page scroll | The free sea in the corner, left of the bottom-left harbour, is about 450 px wide by 200 px tall: 3 cards at most, while the worst case needs 10. Getting the hand into the first screen would mean shrinking the island below BGA's size or covering hexes, and both are forbidden. Alternatives, if the leader prefers: (a) cards 126×189 at exactly BGA size, which saves only 11 px; (b) the hand as a sticky strip at the bottom of the viewport, which covers the island while it shows. |
| B. Costs card | portrait image card 259×338 | HTML table 334×274 (more area, 14 px text, 26 px chips) | «reference/cost-card.png» (تصویر در این زیپ نیست؛ متن کافی است) is 451×183 landscape with small type; scaled into the margin it isn't readable |
| C. Bank counts | not shown | in the deck plate | our engine shows the bank, and the trade box needs it |
| D. Awards | rail-panel icons only | award cards in the right margin + badges in the panels | from our renderer, on empty sea |
| E. Top bar | 2 bars (62 + 55) | 1 merged bar (60) | leader rule |

## 4. Structural reference for the other 10 games (CP2)

| Game | Reference |
|---|---|
| Azul | BGA Azul («ref/bga-capture/azul» (فایل کارگاه طراحی؛ در این زیپ نیست)) |
| Carcassonne | BGA Carcassonne |
| Heat | BGA Heat |
| King of Tokyo | BGA King of Tokyo |
| Century | Splendor (market row + token stacks), with Jaipur for the trade-card feel |
| Citadels | Citadels Duel (not captured; Sea Salt & Paper / Love Letter for per-player tables) |
| Cryptid | Turing Machine / Decrypto (not captured; nearest captured: a single map surface, as in Carcassonne) |
| Dice Throne | King of Tokyo |
| Dominion | Heat for the hand / deck / discard zones; Splendor for the supply rows |
| El Dorado | Heat (race board on top + player blocks) |

Tutorial table ids (from v1 `raw/tables.json`):
- catan `49481650-a293-4b56-acc2-4e343cf03b4f`
- azul `28c73eb1-…`
- carcassonne `eeb97f8d-…`
- century `658af63c-…`
- citadels `e925cf95-…`
- cryptid `b109b8fe-…`
- dice-throne `da2f4afa-…`
- dominion `5778267c-…`
- el-dorado `32d8ef76-…`
- heat `dddd598c-…`
- king-of-tokyo `2a0e4e25-…`

## 5. Files
- **Side-by-side at 1:1:** صفحهٔ همان بازی روی بوم (جدول Canvas map در `design/HANDOFF-ALL.md`) (re-rendered at CP2 with the grid layout; island and hand rects unchanged: island 378,98 911×856, hand row y 964). BGA is on the left; blue = measured, dashed amber = player-only (derived), green = ours.
- **Ours:** صفحهٔ همان بازی روی بوم (جدول Canvas map در `design/HANDOFF-ALL.md`) (first screen) and صفحهٔ همان بازی روی بوم (جدول Canvas map در `design/HANDOFF-ALL.md`).
- **Artboards:**
  - `design/fit/games/catan/artboards/Catan-v2-1920x1080.html` (CP1).
  - 2560×1215 and 1440×900 are built and pass the measure (no inner scroll, nothing over the island, the bar fits), but they are not reviewed yet. At 1440 the margin plates are only 176 px wide and still need their CP2 layout.
- **Hover check:** checked at CP1 (the file was removed with the CP1 renders). The portal is placed beside its trigger, with `translate:none`, `data-layer="hover"` and `data-trigger`.
