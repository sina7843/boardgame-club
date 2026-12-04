# Group D part 2, v2: BGA zones → our zones (CP1, 2026-11-28)

Worker: `bgv-groupd2-v2 (opus)`. Binding brief: `REDESIGN-BGA.md` (rules 1–6, leader notes, Phase 2).
- **CP1 scope:** the group frame, plus Ticket to Ride as the representative game.
- **v1 («workers/group-d2/» (فایل کارگاه طراحی؛ در این زیپ نیست))** is used only for asset paths and tutorial ids. None of its layout is reused: no `--fit-k`, no `container-type: size`, no side column.

## 1. Group frame (all 11 games)

«tools/frame.js» (فایل کارگاه طراحی؛ در این زیپ نیست) builds one shell. Each game module only supplies its own game column and panel rows.

| BGA | Ours | Rule |
| --- | --- | --- |
| `#topbar` (62) + instruction line (~55) + final-round banner | **one merged top bar** `.gd-top`, 60 px, sticky: back, game name + Latin name, status «نوبت شماست: …», clock, the game's own buttons, rules / chat / leave / ⋮ | leader decision (one bar) |
| game column (`#game_play_area`), page scrolls | `.gd-game`, free flow, `container-type: inline-size` only (never `size`) | page scroll ✓, no component scrolls inside itself |
| right rail 240 (`#right-side`): spectator box, one panel per player, log | `.gd-rail` 240: **tutorial card collapsed** (title + «بیشتر ▾» only), one panel per player (82 px each, turn panel framed), log feed | rail 240 ✓; **sticky only when it fits** (inline script, as in Brass and TM) |
| hover previews | `.gd-pop`: portal on `<body>`, fixed, `--z-pop`, placed by `bgvPlaceLayer`, with `translate: none` + `__fixLeft` | wired in CP2 (TM S1 pattern) |
| mobile: one long column | tabs that mirror BGA's mobile order, players strip on top, nothing scrolls inside a tab | CP2 |

### BGA reference per game (for CP2)

| Game | BGA reference | BGA behaviour | Our main zones (planned) |
| --- | --- | --- | --- |
| Ticket to Ride | TtR Europe 954519741 | **scales with the column** (map 1269 @1920) | §2 below |
| Splendor | 954504596 | **fixed size**, cards 124×164 at every desktop size | 3 tier rows (pile + 4) + tokens column + nobles column; hand / reserve per player |
| Kingdomino | 954739655 | **fixed**, kingdoms 560×560 side by side, wrap at ≤1440 | kingdoms row + 440 pick board column |
| Machi Koro | **not on BGA** → Splendor (market rows + token stacks); dice part from Dice Forge | fixed | market rows + own city tableau + dice strip |
| Patchwork | 954519728 | **fixed**: patch circle along the top + right, time board 446, quilts 462 | same; the 2nd quilt drops below at ≤1920 (BGA does this) |
| Race for the Galaxy | 954519641 | **scales** 155×220 @1920, 197×280 @2560, floor 112×160 | phase strip on top + one tableau row per player |
| Res Arcana | 954519309 | **fixed**, three full-width bands, layout wraps | opponent band / pool + monuments + places / own band |
| Space Base | 954739922 | **fixed**: ship cards 83×194; shop 3×6 + colony row + one band per player (game column 2798 tall) | same, page scroll |
| Star Realms | **not on BGA** → Race for the Galaxy / Jump Drive (2p card-engine duel) | scales | trade row + per-player bases/tableau rows + hand |
| Unmatched | **not on BGA** → Memoir '44 (2p map + hand of command cards) | – | map + hand under it; **Memoir '44 has no capture yet** (see open point 6) |
| 7 Wonders Duel | 954519620 (with Pantheon) | **fit-to-screen** play block 1673×943: wonders left / pyramid centre / military right | same block; discards and catalogue below the fold |

## 2. Ticket to Ride at 1920×1080

**Sources**
- **BGA:** «ref/bga-capture/ticket-to-ride/» (فایل کارگاه طراحی؛ در این زیپ نیست) (spectator, 2 players, final round), `zones.json` @1920.
- **Ours:** `artboards/project/ttr/ttr-v2-1920x1080.html`, built by `tools/build.js ttr` and «tools/games/ttr.js» (فایل کارگاه طراحی؛ در این زیپ نیست). Measures are in «work/m/ttr-1920x1080.json» (فایل کارگاه طراحی؛ در این زیپ نیست).
- **Side-by-side:** صفحهٔ همان بازی روی بوم (جدول Canvas map در `design/HANDOFF-ALL.md`), BGA left, ours right, 1:1, first screen. Blue = measured, dashed amber = player-only (derived), green = ours.
- **Whole page:** «work/m/ttr-1920x1080-full.png» (تصویر در این زیپ نیست؛ متن کافی است) (1346 px).

**Structure.** BGA's game column is one block centred in the column: magnifier | **map** | train-car strip (face-down deck at the top, **5 face-up cards stacked**, ticket deck at the bottom). A seated player also sees their own hand and tickets **under the map** (BGA NOTES). Spectators don't see that strip, so it is drawn dashed. Ours keeps the same physical order. Rule 1 says don't mirror, so the grid is LTR and only the text is RTL.

| # | BGA zone | BGA rect (x,y,w,h) | Ours | Our rect | Match |
| --- | --- | --- | --- | --- | --- |
| 1 | top bar + instruction line + final-round banner | 0,0,1920,62 + 2,75,1673,85 | merged top bar | 0,0,1920,60 | one bar ✓ |
| 2 | magnifier (top-left, over the map corner) | ≈ 120,170, 50×50 | zoom + / − / whole, in their own 44 px column left of the map (never over the map) | 12,72,44,150 | ✓ |
| 3 | **map** | 113,164,**1269×819** | **map 1380×943**, whole, no inner scroll | 68,72,1380,943 | **+9 % wide** ✓ |
| 4 | train-car strip | 1382,164,182×819 | strip on felt | 1460,72,196×943 | ✓ |
| 5 | face-down deck + draw buttons | 1382,164,198×140 (rect includes the stack offset; visible art ≈ card size) | deck pile 172×110 (card back + «دستهٔ بسته ۵۴») with a 4 px stack edge, click to draw | 1472,82 | art ≥ BGA's visible card ✓ |
| 6 | **5 face-up cards, stacked vertically** | 1389,289, **164×105**, 109 px pitch | 5 cards **172×110**, 118 px pitch | 1472,253 → 835 | **≥ BGA** ✓ |
| 7 | destination ticket deck | 1382,857,198×140 (same note) | ticket pile 172×110 «بلیت مقصد ۲۱» | bottom of the strip | ✓ |
| 8 | route points table | printed on the Europe map | our map art has none → «امتیاز مسیر» chips in the hand header (1→1 … 6→15, longest +10) | 12,1027 header | moved, not dropped |
| 9 | **player hand + tickets (player only)** | under the map, ≈ 200 px | hand row: one card per colour **172×110** with a ×n badge, then tickets 258×110; wraps, never overlaps or scrolls | 12,1027,1644,307 | ✓ (page scroll) |
| 10 | player panels (112 each) | 1680,153,240,230 | tutorial collapsed to title + «بیشتر ▾» (62) + 4 panels (82 each) | 1668,72 → 496 | rail 240 ✓ |
| 11 | log (`#logs_wrap`) | 1680,413,240,1014 | log feed 300 | 1668,504,240,341 | the only inner scroll |

**Measured on our artboard (1920×1080):**
- inner scrollers: none (the log feed is excluded);
- card overlaps: 0;
- top bar: no overflow, status not clipped;
- no sideways page overflow, no broken images;
- rail: 773 px, **sticky** (it fits).

**Page:** BGA 1785 (its log is longer than the game column); ours 1346. Map, strip and face-up cards are all on the first screen, as on BGA. The hand starts at y 1027, so its header is visible and the cards are one scroll away. That matches BGA, whose hand strip also sits under the map (y ≈ 988).

**Other sizes (quick check, full CP2 to follow):**

| size | ours vs BGA | rail | scroll / overlap |
| --- | --- | --- | --- |
| 2560×1215 | map 1744×1192 (BGA 1744×1125); face-up cards 238×152 (BGA 225×145) | sticky | none |
| 1440×900 | map 944×677 (BGA 905×584); cards 136×87 (BGA 117×75) | static (it doesn't fit 900) | none |

- **Map width rule:** `max(BGA width, min(the column's free width, (100vh − 96) × aspect))`. The map is never smaller than BGA's and never wider than the first screen needs. The 2560 map is cut by 61 px at the fold, as BGA's is.

## 3. Open points for the leader

1. **Card art resolution.** Every train-card PNG we have (`ttr-card-0..8.png`, also in the live repo `games/ticket-to-ride/src/art`) is **125×80**. Meeting BGA's size means scaling it up 1.38× at 1920 and 1.9× at 2560, and it gets soft. I didn't redraw anything. A higher-resolution set is needed (GPT pack / publisher art).
2. **Hand stacking vs no overlap.** The live renderer stacks up to 3 layers per colour. Here each colour is **one card with a ×n badge** plus a thin edge behind it (not another card). No two cards overlap. OK?
3. **Hand position.** It sits under the map, following BGA's player view (derived). Spectators see nothing there, so no capture exists.
4. **Map art vs live board.** The artboard uses the approved North America art (`ttr-map.png`, 1.46:1). The tutorial table draws the **Iran** board in SVG (`geometry.ts`, `MAP_W` 1000, height from the projection). The map box takes its aspect from the board, so CP3 proves the same rule on the Iran map.
5. **Ticket art.** The canvas ticket PNGs (`ttr-ticket-*.png`) have a broken glyph row (□□□), so tickets are drawn as HTML on the parchment `ticket.webp`, as the live renderer does.
6. **Unmatched reference.** README names Memoir '44, but there is no capture. Shall I use the owner's screenshot rule (closest captured: Carcassonne map surface + a hand row), or will a capture agent add Memoir '44?
7. **Player count.** The artboard shows 4 players, so the rail's sticky rule is exercised (BGA capture: 2). The tutorial table is 2 players.

## 4. Files

- «tools/frame.js» (فایل کارگاه طراحی؛ در این زیپ نیست): group frame (top bar, rail, sticky script, hover-portal class).
- «tools/games/ttr.js» (فایل کارگاه طراحی؛ در این زیپ نیست): TTR game column + panels + log.
- «tools/build.js» (فایل کارگاه طراحی؛ در این زیپ نیست): `node build.js ttr <w> <h> …`.
- «tools/measure.js» (فایل کارگاه طراحی؛ در این زیپ نیست) + «tools/cdp.js» (فایل کارگاه طراحی؛ در این زیپ نیست): headless Chrome with its own profile and port 9471, so it doesn't collide with sibling agents.
- «tools/boxes-ttr.js» (فایل کارگاه طراحی؛ در این زیپ نیست) + «tools/sbs.py» (فایل کارگاه طراحی؛ در این زیپ نیست): side-by-side.
- `artboards/project/ttr/ttr-v2-{1920x1080,2560x1215,1440x900}.html`; «artboards/project/assets/ttr/» (فایل کارگاه طراحی؛ در این زیپ نیست) (copied from the group D handoff art and the live repo art).
- صفحهٔ همان بازی روی بوم (جدول Canvas map در `design/HANDOFF-ALL.md`); whole pages and first screens in «work/m/» (فایل کارگاه طراحی؛ در این زیپ نیست).


---

# CP2: all 11 games, all sizes (2026-11-29)

The leader passed CP1 and decided:
- the 125×80 TTR cards are scaled up smoothly, with an asset note;
- Unmatched starts from the Carcassonne idea and is rechecked against Memoir '44 (now captured);
- the ×n hand badge is OK, and so are the HTML tickets.

Lessons from the heavy-game re-check are applied in the frame:
- **Tab bar always visible:** the top bar and tabs are now ONE sticky header. Measured: the tabs are still on screen after scrolling to the bottom of every phone and tablet tab.
- **Each component whole at the tab width.**
- **No sideways overflow on phone.**
- **Wide cards span the full row:** TTR tickets on phone, 7WD wonders on phone.

## Files
- **Side-by-sides (BGA left, ours right, 1:1, zone boxes):** `compare/cp2-<game>-{2560x1215,1920x1080,1440x900}-sbs.png`, 33 files. The games are `ttr`, `splendor`, `machi-koro`, `kingdomino`, `patchwork`, `race-galaxy`, `star-realms`, `res-arcana`, `space-base`, `wonders-duel` and `unmatched`.
- **Tablet and phone tabs (whole pages, 1:1):** `compare/cp2-<game>-{768x1024,390x844}-tabs.png`, 22 files.
- **Artboards:** `artboards/project/<game>/<game>-v2-<w>x<h>[-tab][-hover].html`, 10 sizes and tabs per game, plus a 1920 hover artboard.
- **Measures:** `work/m/*.json`, with first screens and whole pages as «.png» (تصویر در این زیپ نیست؛ متن کافی است) and «-full.png» (تصویر در این زیپ نیست؛ متن کافی است). The table below is «work/cp2-table.md» (فایل کارگاه طراحی؛ در این زیپ نیست), made by «tools/cp2-table.js» (فایل کارگاه طراحی؛ در این زیپ نیست).
- **Builders:** «tools/frame.js» (فایل کارگاه طراحی؛ در این زیپ نیست) (group frame) and `tools/games/<game>.js`. Run `node tools/build.js <game> all [--hover N]`, then `node tools/measure.js <game>`; for the compares, run `bash tools/cp2.sh`.

## Per game: structure and size against BGA (desktop 1920 unless noted)

| game | BGA reference | BGA behaviour | our zones (same order and places) | ours vs BGA |
| --- | --- | --- | --- | --- |
| Ticket to Ride | TtR Europe | map scales | zoom, map, strip (deck, 5 face-up, tickets); hand + tickets under the map | map 1380 (1269), cards 172×110 (164×105); 2560: 1744 = 1744, 238×152 (225×145); 1440: 944 (905), 136×87 (117×75) |
| Splendor | Splendor | fixed board 600 | tier rows (pile + 4) \| bank \| nobles; own area under the board (bonuses, gems, reserved full size) | cards 136×176 (124×164) at every size; nobles 138 (110) |
| Machi Koro | Splendor (not on BGA) | fixed market board | market 15 + dice tray; one city band per player (Race-style) | cards 124×136 (Splendor 124) |
| Kingdomino | Kingdomino | fixed, wraps | all kingdoms (own first) \| pick board 440 (this round / next round) + info | cells 100 (80); dominoes 200×100 = 200×100; 4 kingdoms in 2 rows at 1920 and 1 per row at 1440 (BGA wraps too) |
| Patchwork | Patchwork | fixed, free layout | circle of patches (native size) on top; my quilt \| time board \| opponent's quilt | quilts 462 = 462 (cell 42 = piece art 1:1); time 462 (446); 1440: opponent's quilt below (BGA does the same at ≤1920) |
| Race for the Galaxy | RftG | cards scale | phase strip; my hand (player view); one tableau row per player | 158×222 (155×220); 2560: 200×281 (197×280); 1440: 120×168 (112×160) |
| Star Realms | RftG / Jump Drive (not on BGA) | rows, scale | opponent row; trade row; my bases + in play + counters; hand | 160×194 / 200×243 / 130×158 (RftG floor 112) |
| Res Arcana | Res Arcana | fixed, wraps | opponents' bands; market (items, monuments, places); my band; hand | played 140×196 (126×176), items 110×154 (100×140), places 160×224 (150×211) |
| Space Base | Space Base | fixed, long page | shop 3×6 + dice; one band per player with the 12-slot board | shop ships 96×216 (83×194); board ships 118×266 at 1920 and 2560, 85×192 at 1440 (board 1150 = BGA's rail); phone 44×100 (44×102) |
| 7 Wonders Duel | 7WD | play block fits the screen | wonders (opponent's top, own bottom) \| built strip, Age pyramid, built strip \| military track (our horizontal board turned 90°); discards below | block 984 tall (943); pyramid card 105 (≈105), 120 at 2560, 88 at 1440; wonders 200×131 (≈150×110) |
| Unmatched | Memoir '44 (not on BGA) | fixed board 900×594 | hero cards + health (M44 card column) \| battlefield \| tool column; hand + deck + discard under the board | battlefield 1272×828 (900×594), never below 912 wide; hand 170×243 (M44 cards 80×128); at <1600 the hero cards move into the hand row so the board stays ≥ 912 |

## Measured, every game and size (inner scroll excludes the log feed; overlap counts `[data-card]`)
| game | size | main cards (px, rows) | page h | rail | checks |
|---|---|---|---|---|---|
| ttr | 2560x1440 | faceup 238×152 (5r), hand 238×152 (1r), ticket 357×152 (1r) | 1822 | sticky | clean |
| ttr | 2560x1215 | faceup 238×152 (5r), hand 238×152 (1r), ticket 357×152 (1r) | 1678 | sticky | clean |
| ttr | 1920x1080 | faceup 172×110 (5r), hand 172×110 (1r), ticket 258×110 (1r) | 1346 | sticky | clean |
| ttr | 1440x900 | faceup 136×87 (5r), hand 136×87 (1r), ticket 204×87 (1r) | 1034 | static | clean |
| ttr | 768x1024 (tabs) | faceup 97×62 (1r), hand 172×110 (2r), ticket 258×110 (2r) | 1024 / 1024 / 1024 |  | clean |
| ttr | 390x844 (tabs) | faceup 82×52 (2r), hand 160×102 (4r), ticket 350×102 (3r) | 844 / 1242 / 1078 |  | clean |
| splendor | 2560x1440 | market 136×176 (3r) | 1440 | sticky | clean |
| splendor | 2560x1215 | market 136×176 (3r) | 1215 | sticky | clean |
| splendor | 1920x1080 | market 136×176 (3r) | 1080 | sticky | clean |
| splendor | 1440x900 | market 136×176 (3r) | 1281 | static | clean |
| splendor | 768x1024 (tabs) | market 136×176 (3r) | 1062 / 1024 / 1024 |  | clean |
| splendor | 390x844 (tabs) | market 64×83 (3r) | 844 / 909 / 1153 |  | clean |
| machi-koro | 2560x1440 | market 124×136 (3r), city 124×136 (3r) | 1440 | sticky | clean |
| machi-koro | 2560x1215 | market 124×136 (3r), city 124×136 (3r) | 1218 | sticky | clean |
| machi-koro | 1920x1080 | market 124×136 (3r), city 124×136 (3r) | 1218 | sticky | clean |
| machi-koro | 1440x900 | market 124×136 (3r), city 124×136 (3r) | 1370 | sticky | clean |
| machi-koro | 768x1024 (tabs) | market 124×136 (3r), city 124×136 (4r) | 1024 / 1478 / 1024 |  | clean |
| machi-koro | 390x844 (tabs) | market 108×118 (5r), city 124×136 (7r) | 1101 / 2295 / 981 |  | clean |
| kingdomino | 2560x1440 | pick 200×100 (4r) | 1440 | sticky | clean |
| kingdomino | 2560x1215 | pick 200×100 (4r) | 1215 | sticky | clean |
| kingdomino | 1920x1080 | pick 200×100 (4r) | 1212 | sticky | clean |
| kingdomino | 1440x900 | pick 200×100 (4r) | 2356 | sticky | clean |
| kingdomino | 768x1024 (tabs) | pick 200×100 (4r) | 2522 / 1024 / 1024 |  | clean |
| kingdomino | 390x844 (tabs) | pick 165×83 (4r) | 1858 / 844 / 1071 |  | clean |
| patchwork | 2560x1440 | patch 120-246×103-187 (3r) | 1440 | sticky | clean |
| patchwork | 2560x1215 | patch 120-246×103-187 (3r) | 1215 | sticky | clean |
| patchwork | 1920x1080 | patch 120-246×103-187 (4r) | 1080 | sticky | clean |
| patchwork | 1440x900 | patch 120-246×103-187 (5r) | 1599 | sticky | clean |
| patchwork | 768x1024 (tabs) | patch 120-246×103-187 (7r) | 1424 / 1284 / 1024 |  | clean |
| patchwork | 390x844 (tabs) | patch 84-172×79-138 (8r) | 1330 / 1039 / 844 |  | clean |
| race-galaxy | 2560x1440 | hand 200×281 (1r), tableau 200×281 (3r) | 1529 | sticky | clean |
| race-galaxy | 2560x1215 | hand 200×281 (1r), tableau 200×281 (3r) | 1529 | sticky | clean |
| race-galaxy | 1920x1080 | hand 158×222 (1r), tableau 158×222 (3r) | 1293 | sticky | clean |
| race-galaxy | 1440x900 | hand 120×168 (1r), tableau 120×168 (3r) | 1116 | sticky | clean |
| race-galaxy | 768x1024 (tabs) | hand 158×222 (2r), tableau 158×222 (6r) | 1024 / 1967 / 1024 |  | clean |
| race-galaxy | 390x844 (tabs) | hand 112×157 (3r), tableau 112×157 (9r) | 1202 / 2232 / 981 |  | clean |
| star-realms | 2560x1440 | base 200×243 (2r), trade 200×243 (1r), play 200×243 (1r), hand 200×243 (1r) | 1440 | sticky | clean |
| star-realms | 2560x1215 | base 200×243 (2r), trade 200×243 (1r), play 200×243 (1r), hand 200×243 (1r) | 1300 | sticky | clean |
| star-realms | 1920x1080 | base 160×194 (2r), trade 160×194 (1r), play 160×194 (1r), hand 160×194 (1r) | 1104 | sticky | clean |
| star-realms | 1440x900 | base 130×158 (2r), trade 130×158 (1r), play 130×158 (1r), hand 130×158 (1r) | 989 | sticky | clean |
| star-realms | 768x1024 (tabs) | trade 150×182 (2r), base 150×182 (1r), play 150×182 (1r), hand 150×182 (1r) | 1039 / 1095 / 1024 |  | clean |
| star-realms | 390x844 (tabs) | trade 112×136 (3r), base 112×136 (1r), play 112×136 (2r), hand 112×136 (1r) | 1280 / 1309 / 844 |  | clean |
| res-arcana | 2560x1440 | played 140-196×140-196 (5r), item 110×154 (1r), mon 140×196 (1r), pp 160×224 (1r), hand 140×196 (1r) | 1533 | sticky | clean |
| res-arcana | 2560x1215 | played 140-196×140-196 (5r), item 110×154 (1r), mon 140×196 (1r), pp 160×224 (1r), hand 140×196 (1r) | 1533 | sticky | clean |
| res-arcana | 1920x1080 | played 140-196×140-196 (5r), item 110×154 (1r), mon 140×196 (1r), pp 160×224 (1r), hand 140×196 (1r) | 1533 | sticky | clean |
| res-arcana | 1440x900 | played 140-196×140-196 (5r), item 110×154 (1r), mon 140×196 (1r), pp 160×224 (1r), hand 140×196 (1r) | 1954 | sticky | clean |
| res-arcana | 768x1024 (tabs) | item 110×154 (1r), mon 140×196 (1r), pp 160×224 (2r), played 140-196×140-196 (7r), hand 140×196 (1r) | 2392 / 1220 / 1024 |  | clean |
| res-arcana | 390x844 (tabs) | item 100×140 (2r), mon 126×176 (2r), pp 150×211 (3r), played 126-176×126-176 (9r), hand 126×176 (2r) | 3250 / 1633 / 981 |  | clean |
| space-base | 2560x1440 | shop 96×216 (3r), board 118×266 (4r) | 2672 | sticky | clean |
| space-base | 2560x1215 | shop 96×216 (3r), board 118×266 (4r) | 2672 | sticky | clean |
| space-base | 1920x1080 | shop 96×216 (3r), board 118×266 (4r) | 2672 | sticky | clean |
| space-base | 1440x900 | shop 96×216 (3r), board 85×192 (4r) | 2224 | sticky | clean |
| space-base | 768x1024 (tabs) | shop 93×209 (3r), board 109×245 (8r) | 1222 / 3492 / 1024 |  | clean |
| space-base | 390x844 (tabs) | shop 44×100 (3r), board 53×119 (8r) | 951 / 2062 / 1078 |  | clean |
| wonders-duel | 2560x1440 | pyramid 120×183 (5r) | 1440 | sticky | clean |
| wonders-duel | 2560x1215 | pyramid 120×183 (5r) | 1244 | sticky | clean |
| wonders-duel | 1920x1080 | pyramid 105×160 (5r) | 1128 | sticky | clean |
| wonders-duel | 1440x900 | pyramid 88×134 (5r) | 965 | sticky | clean |
| wonders-duel | 768x1024 (tabs) | pyramid 88×134 (5r) | 1286 / 1285 / 1024 |  | clean |
| wonders-duel | 390x844 (tabs) | pyramid 50×77 (5r) | 932 / 2155 / 887 |  | clean |
| unmatched | 2560x1440 | hand 190×272 (1r) | 1679 | sticky | clean |
| unmatched | 2560x1215 | hand 190×272 (1r) | 1580 | sticky | clean |
| unmatched | 1920x1080 | hand 170×243 (1r) | 1260 | sticky | clean |
| unmatched | 1440x900 | hand 150×215 (1r) | 1433 | sticky | clean |
| unmatched | 768x1024 (tabs) | hand 150×215 (2r) | 1024 / 1892 / 1024 |  | clean |
| unmatched | 390x844 (tabs) | hand 152×218 (3r) | 844 / 2132 / 844 |  | clean |

All 11 games × 6 sizes come out clean. Notes:
- No component scrolls inside itself, and no cards overlap. The one exception is the 7WD pyramid (`data-overlap-ok`); see point 1 below.
- Nothing is out of frame, there is no sideways overflow, the top bar fits, and no image is broken.
- Phone and tablet tabs stay visible.
- **Hover:** the 1920 hover artboard of every game shows the preview portalled on `<body>`, 25 of 25 sample points on top, never covering its card (`work/m/<game>-v2-1920x1080-hover.json`).

## Where we are below BGA (stated plainly)
- **Space Base ships:** 85×192 at 1440 against BGA's 83×194, and 44×100 on phone against 44×102. The width is at or above BGA's; the height is 2 px short because our ship art has a different aspect (118×266 against 83×194).
- **Kingdomino kingdom box:** 520×556 against BGA's 560×560. Our cells are larger (100 against 80) and the dominoes are the same 200×100, but the box is smaller because ours is a 5×5 grid and BGA's is 7×7.
- **Measurement fix this round:** the measure now also flags Chrome's mobile zoom-out (viewport wider than nominal). It found one 4 px sideways overflow, in Star Realms phone «تجارت و حریف», which is fixed and re-measured. No other phone or tablet artboard is zoomed out.

## Open points for the leader
1. **7WD pyramid overlap.** The Age pyramid's cards overlap because the game itself does: a covered card can't be taken. BGA overlaps them the same way. They are excluded from the no-overlap count, and all other zones stay overlap-free. OK?
2. **RTL card flow.** Rows (tableaus, hands) start at the right, in reading order; BGA's start at the left. Zone order and places are the same. Keep RTL?
3. **Unmatched.** Memoir '44 has the card column on the left and the tool column on the right; we follow it, with hero cards in the card column.
4. **Kingdomino.** The canvas doesn't record where opponents' dominoes sit, so mock positions are used. The engine gives the real ones in CP3.

## Asset notes (for the owner's GPT list) — **delivered 2026-11-29** (TTR cards/back/ticket template, Machi Koro 23 cards, 7WD wonders w3/w4/w7/w8/w10/w11/w12, RftG 28 text-free pictures); artboards re-rendered, copy items in each cp3 REPORT §6.3
- **TTR:**
  - a high-res train-card set: about 400×256, 9 colours plus the back (now 125×80, scaled up);
  - ticket PNGs without the broken glyph row (□□□); HTML tickets meanwhile.
- **Machi Koro:** card art is 92×101, drawn at 124×136 (1.35×). A larger set would sharpen it.
- **7 Wonders Duel:** only 5 wonder images exist (w1, w2, w5, w6, w9). The opponent's 3 other wonders show as labelled empty slots.
- **Space Base:** the mock has no colony cards, so there is no colony row (BGA has one between the shop and the players).
