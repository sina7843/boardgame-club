# Group B, v2: BGA zones → our zones (CP1, 2026-11-28)

Worker: `bgv-groupb-v2 (opus)`. Binding brief: `REDESIGN-BGA.md` (rules 1–6, leader notes, Phase 2) and `GLOBAL-SPEC.md` v3.1.
- **CP1 scope:** the group frame plus Ludo as the representative game (BGA has it, captured live).
- **v1 («workers/group-b/» (فایل کارگاه طراحی؛ در این زیپ نیست))** is used only for asset paths, tutorial ids and code lines. None of its layout is reused: no `container-type: size`, no `100dvh` shell, no tutorial dock under the board.

## 1. Group frame (all 7 games)

«tools/frame.js» (فایل کارگاه طراحی؛ در این زیپ نیست) (from group-c1-v2, which already has the tutorial card at the rail foot) builds one shell; each game module supplies its game column, panels and log.

| BGA | Ours | Rule |
| --- | --- | --- |
| `#topbar` (62) + instruction strip (52) | **one merged top bar** `.gd-top`, 60 px, sticky: back, game name + Latin name, status «نوبت شماست: …», clock, the game's own buttons, rules / chat / leave / ⋮ | leader decision (one bar) |
| game column on a wood page, page scrolls | `.gd-game`, free flow, `container-type: inline-size` only; the board sits on a DS felt plate (our style for BGA's wood) | page scroll ✓; no component scrolls inside itself |
| right rail 240: one panel per player, log | `.gd-rail` 240: player panels, log feed, **tutorial card collapsed at the foot** (title + «بیشتر ▾») | rail 240 ✓; **sticky only when it fits** (inline measure) |
| hover previews | `.gd-pop`: portal on `<body>`, fixed, `--z-pop`, placed by `bgvPlaceLayer`, `translate: none` + `__fixLeft` | measured: 25/25 points on top, never covers its trigger |
| mobile: rail on top, then instruction, then the board (scaled to the width at 390, fixed at 768) | one sticky header (top bar + tab bar), players strip, BGA-order tabs. **New for group B:** `.gm-bleed` puts the board zone edge to edge under 900 (GLOBAL-SPEC §5), so the 390 board is 390 (BGA 385), not 370 | tabs always visible; nothing scrolls inside a tab |

Measuring («tools/measure.js» (فایل کارگاه طراحی؛ در این زیپ نیست) + `sum.js`) adds two checks to D2's set, because group B has almost no `[data-card]` elements and the card-overlap check alone would prove nothing:
- **zone overlap**: every pair of `[data-zone]`, rail and top bar that don't contain each other, 1 px tolerance (GLOBAL-SPEC §7);
- **component ≥ BGA**: each module lists BGA's size per window (`min`); anything smaller prints `BELOW-BGA`.

### BGA reference per game

| Game | BGA reference | BGA behaviour | Our main zones (planned) |
| --- | --- | --- | --- |
| **Ludo** | Ludo, table 954165880 (captured, all sizes) | **fixed** board 700, dice column 75×160 right of it | §2 below |
| **Yahtzee** | Yahtzee (`yatzy`), table 954238080 (captured) | dice table **fixed** 730×150, centred; score sheet **scales with the column** (1620 at 1920), rows fixed 45 px, one 540 px column per player | dice tray + roll/keep buttons centred; full-width score sheet below, own column highlighted with ghost values |
| **Battleship** | Battleships Pencil & Paper (`battleship`), table 953758480 (captured) | **one fixed paper sheet** 752×852, centred: small own grid (26 px cells) top-left, fleet list top-right, big target grid (40 px cells) bottom-right; cut by the fold at 1440 | the same sheet on our felt: own grid, fleet with our ship art, target grid ≥ 40 px cells |
| **Snakes & Ladders** | `snakesladders` exists on BGA but **no live table** was found by the capture agent. v1 measured one real BGA table at 2560 (Extreme Jungle Edition, table 953504910: board 609 **fixed**, centred, dice tray under it, pawn strip) in «workers/group-b/data/bga-snakesladders.json» (فایل کارگاه طراحی؛ در این زیپ نیست) + «shots/bga/snakesladders-2560x1215.jpg» (تصویر در این زیپ نیست؛ متن کافی است) | fixed | board centred, dice under it (v1's BGA measure), or the Ludo structure (dice column right): **open point 1** |
| **Amlak** (Monopoly-like) | **not on BGA**; README substitute: Ludo (roll-and-move ring board + dice column) | fixed | ring board centred and fixed ≥ 700, dice + deed/action column right of it (Ludo); own deeds row under the board (page scroll) |
| **Camel Up** | **not on BGA**; README: Downforce / Ludo. **Downforce has no capture** | – | track board centred, dice pyramid + betting tiles column right (Ludo structure); **open point 2**. The camel stack is a real game stack: `data-overlap-ok`, **open point 3** |
| **Risk** | **not on BGA** (only *Risk: The Abyss*); README: Small World. **Small World has no capture** | – | one map surface (Carcassonne/Catan, both captured: map fills the column on the first screen, controls on the map margin), cards row under the map; **open point 2** |

## 2. Ludo at 1920×1080

**Sources**
- **BGA:** «ref/bga-capture/ludo/» (فایل کارگاه طراحی؛ در این زیپ نیست) (spectator, 3 players on 4 colours, move 40), `zones.json` @1920.
- **Ours:** `artboards/project/ludo/ludo-v2-1920x1080.html`, built by `tools/build.js ludo` and «tools/games/ludo.js» (فایل کارگاه طراحی؛ در این زیپ نیست). Measures in «work/m/ludo-v2-1920x1080.json» (فایل کارگاه طراحی؛ در این زیپ نیست).
- **Side-by-side:** صفحهٔ همان بازی روی بوم (جدول Canvas map در `design/HANDOFF-ALL.md`) (BGA left, ours right, 1:1, first screen; blue = BGA measured, green = ours). Also «cp1-ludo-2560x1215-sbs.png» (تصویر در این زیپ نیست؛ متن کافی است), «cp1-ludo-1440x900-sbs.png» (تصویر در این زیپ نیست؛ متن کافی است), and the tab sheets «cp1-ludo-768x1024-tabs.png» (تصویر در این زیپ نیست؛ متن کافی است), «cp1-ludo-390x844-tabs.png» (تصویر در این زیپ نیست؛ متن کافی است).
- **Scenario:** the canvas «میز بازی‌ها» Ludo §1 (you are blue, rolled 6, three possible moves: capture Setareh's piece, bring a piece out, advance piece 3).

**Structure.** BGA's game column is: instruction strip → a thin house-rules line → the **board, 700×700, fixed and centred** in the column → a **dice column** 45 px right of the board, vertically centred. Ours keeps the same order and places. The table row is `direction: ltr`, so the dice column sits physically right of the board as on BGA; only the text is RTL.

| # | BGA zone | BGA rect (x,y,w,h) | Ours | Our rect | Match |
| --- | --- | --- | --- | --- | --- |
| 1 | top bar + instruction strip | 0,0,1920,62 + 2,75,1673,52 | merged top bar: «نوبت شماست: ۶ آوردید؛ مهره‌ای را که می‌خواهید حرکت دهید بزنید» + clock | 0,0,1920,60 | one bar ✓ |
| 2 | house-rules line | 2,137,1673,39 | «قانون‌های این میز» line on the felt | 24,82,1620,30 | ✓ |
| 3 | **board** | 411,186,**700×700**, fixed | **board 750×750**, fixed (the renderer's own 750 viewBox, 50 px cells against BGA's 45) | 459,122,750,750 | **+7 %** ✓, whole, no inner scroll |
| 4 | dice + info column | 1156,456,**75×160**: die 75 + bonus counter | die 84 + «تاس جایزه» counter, then **the move buttons** | 1237,344,236,307 | ✓ (wider: see below) |
| 5 | player panels (53 each) | 1680,153,240,171 | 4 panels, ~82 each (colour, clock, «۱ از ۴ در خانه», on board / in yard) | 1668,72,240,… | rail 240 ✓ |
| 6 | log | 1680,354,240,1014 | log feed | in the rail | the only inner scroll |
| 7 | – | – | tutorial card, collapsed, at the rail foot | rail foot | GLOBAL-SPEC §0.7 |

**Why the dice column is wider than BGA's 75.** BGA moves a piece only by clicking it. Our renderer also offers one button per possible move (`.ld-choices`), and the live tutorial DOM has them inside `.ld-side` next to the board. They go in this column (236 px) rather than the top bar, because three buttons would not fit the bar at 1440. Clicking the piece on the board stays the main way, as on BGA (movable pieces have a gold ring, landing squares a dashed circle, the piece that would be captured a red dashed ring).

**Live DOM this maps to (for CP3).** Tutorial tables render the non-framed branch: `.ld > .ld-main > .zb` (board) + `.ld-side` (`.ld-roll`, `.ld-choices`, `.ld-players`, `.ld-log`). The proof will put `.ld-side` right of the board, keep `.ld-roll` and `.ld-choices`, and hide `.ld-players` and `.ld-log`, which repeat the rail. The `560` px cap in `ludo/renderer.css:4-5` goes.

**Measured on our artboards** (`node measure.js ludo | node sum.js ludo`):

| size | board (BGA) | page h | rail | checks |
| --- | --- | --- | --- | --- |
| 2560×1440 | 750 (700) | 1440 | sticky | clean |
| 2560×1215 | 750 (700) | 1215 | sticky | clean |
| 1920×1080 | 750 (700) | 1080 | sticky | clean |
| 1440×900 | 750 (700) | 900 | sticky | clean |
| 768×1024 tabs | 750 (700) | 1204 / 1024 | – | clean |
| 390×844 tabs | 390 (385) | 1018 / 1060 | – | clean |

Clean = no inner scroll (log excluded), no zone or card overlap, nothing out of frame, no sideways overflow, top bar fits, no broken image, tabs visible after scrolling to the bottom. Hover (1920, `-hover` artboard): portal on `<body>`, 25/25 points on top, not covering the piece.

At every desktop size the board and dice column are on the first screen, as on BGA (BGA's board ends at y 886 on 1080 and 900 high windows; ours at 872).

**Phone and tablet** (BGA mobile: rail on top, instruction + rules, dice ABOVE the board; board 700 fixed at 768, 385 at 390):
- tabs «صفحه | بازیکنان»; players strip under the tab bar on both;
- «صفحه»: rules line, the dice row (die, bonus, the three move buttons), then the board: **750 at 768** (BGA 700), **390 at 390, edge to edge** (BGA 385);
- «بازیکنان»: panels, log, tutorial card.

## 3. Open points for the leader

1. **Snakes & Ladders reference.** No live BGA capture. Use v1's real BGA measure (Extreme Jungle Edition, 2560 only: board 609 fixed, dice tray under the board), or the Ludo structure (dice column right)? I'd use v1's measure for the structure (dice under the board) and Ludo's captured sizes for the other windows.
2. **Camel Up and Risk references.** Downforce and Small World have no capture. Can a capture agent add them before CP2? Otherwise I'll use the nearest captured surfaces: Ludo for Camel Up (track board + side column), Carcassonne/Catan for Risk (one map surface on the first screen, controls on the map margin), as D2 did with Memoir '44.
3. **Overlap exceptions.** Camel Up's camel stack is a real game stack (`data-overlap-ok`). Risk's card fan only if the reference shows one; otherwise the cards sit in a row that wraps. OK?
4. **Board size: fixed, not growing with the window.** BGA's Ludo board is fixed (700 at 2560, 1920 and 1440), so ours is fixed at 750 (one CSS variable, `--bd`). Growing it to fill the first screen (≈ 960 at 1920) is possible, but the pawn art is 32×32 and would blur. Keep fixed?
5. **Dice column width** (236 against BGA's 75), for the move buttons; see §2.

## 4. Asset notes (owner's GPT list)
- **Ludo pawns:** `pawn-*.png` are **32×32**, drawn at 40 px on the 750 board (1.25×) and at 96 px in the hover preview, where they blur. A set at about 128×128 (4 colours) would fix both.
- **Ludo board:** `board.png` is 700×700, drawn at 750 (1.07×; flat colours, stays sharp).

## 5. Files
- «tools/frame.js» (فایل کارگاه طراحی؛ در این زیپ نیست) (group frame), «tools/games/ludo.js» (فایل کارگاه طراحی؛ در این زیپ نیست), «tools/build.js» (فایل کارگاه طراحی؛ در این زیپ نیست), «tools/measure.js» (فایل کارگاه طراحی؛ در این زیپ نیست) + «tools/cdp.js» (فایل کارگاه طراحی؛ در این زیپ نیست) (headless Chrome, port 9497, profile «work/_chrome» (فایل کارگاه طراحی؛ در این زیپ نیست)), «tools/sum.js» (فایل کارگاه طراحی؛ در این زیپ نیست), «tools/boxes.js» (فایل کارگاه طراحی؛ در این زیپ نیست) + «tools/sbs.py» (فایل کارگاه طراحی؛ در این زیپ نیست), «tools/tabs.py» (فایل کارگاه طراحی؛ در این زیپ نیست).
- `artboards/project/ludo/ludo-v2-{2560x1440,2560x1215,1920x1080,1440x900}.html`, `…-768x1024-{board,players}.html`, `…-390x844-{board,players}.html`, `ludo-v2-1920x1080-hover.html`; assets in `artboards/project/assets/<slug>/` (copied from the repo art of all 7 games).
- `compare/cp1-ludo-*.png`; measures, first screens and whole pages in «work/m/» (فایل کارگاه طراحی؛ در این زیپ نیست).


---

# CP2: all 7 games, all sizes (2026-11-29)

The leader passed CP1 and decided:
- **Snakes & Ladders:** v1's real BGA measure (2560: board 609, dice under it) inside the Ludo frame.
- **Captures:** Small World landed («ref/bga-capture/smallworld/» (فایل کارگاه طراحی؛ در این زیپ نیست)) and is Risk's reference. Downforce has no capture yet, so Camel Up uses the Ludo fallback; recheck if it lands.
- **Camel Up stack:** `data-overlap-ok` is OK. Risk cards: no fan (Small World shows none), a row that wraps.
- **Board size:** grow to fill the first screen (contain-fit to height and width, side column beside it), never below BGA. Pawns scale with smoothing until sharp art arrives (128×128 set on the owner's list).
- **Dice column 236:** OK.

Frame changes this round:
- `L.fit(min, resW, resH, ar)` in «tools/frame.js» (فایل کارگاه طراحی؛ در این زیپ نیست) gives every board `max(BGA, min((100vh − resH) × ar, 100cqi − resW))`.
- The mobile header status is clipped with `data-clip-ok` + full `title` (it pushed the phone page 59 px wide before).
- Measure: zone overlap, component ≥ BGA (`min`) and **content spilling out of its zone** are checked on every artboard; each phone and tablet sheet was also checked by eye (phone digits floored at 9–11 px; Risk tokens on phone/tablet are plain seat discs sized to the tightest neighbours, Britain–Northern Europe).

## Files
- **Side-by-sides (BGA left, ours right, 1:1, zone boxes):** `compare/cp2-<game>-{2560x1215,1920x1080,1440x900}-sbs.png`, 21 files. Games: `ludo`, `yahtzee`, `battleship`, `snakes-ladders`, `amlak`, `camel-up`, `risk`. Snakes & Ladders, Amlak and Camel Up show BGA Ludo on the left (their reference frame); Risk shows Small World.
- **Tablet and phone tabs (whole pages, 1:1):** `compare/cp2-<game>-{768x1024,390x844}-tabs.png`, 14 files.
- **Artboards:** `artboards/project/<game>/<game>-v2-<w>x<h>[-tab][-hover].html` (4 desktop sizes, tabs at 768 and 390, a 1920 hover artboard per game).
- **Measures:** `work/m/*.json` (+ first screen «.png» (تصویر در این زیپ نیست؛ متن کافی است), whole page «-full.png» (تصویر در این زیپ نیست؛ متن کافی است)); per-game summaries `work/sum-<game>.txt`; the table below is «work/cp2-table.md» (فایل کارگاه طراحی؛ در این زیپ نیست) («tools/cp2-table.js» (فایل کارگاه طراحی؛ در این زیپ نیست)).
- **Rebuild everything:** `bash tools/cp2.sh [games…]`.

## Per game: structure and size against the reference (1920 unless noted)

| game | reference | BGA behaviour → ours | our zones (same order and places) | ours vs reference |
| --- | --- | --- | --- | --- |
| Ludo | BGA Ludo | board fixed 700 → contain-fit | rules line; board centred; dice column right (die, bonus, move buttons) | board 934 (700); 1069 at 2560×1215, 754 at 1440; phone 390 (385) |
| Yahtzee | BGA Yahtzee | tray fixed, sheet scales with the column, rows fixed 45 → same | dice tray 730×150 centred with a roll/record column right; ONE score sheet full width (upper block, separator, lower block), own column highlighted with ghost values | tray 730×150 = BGA; sheet 1644 (1620), 2284 (2247), 1164 (1150); rows 46 (45) |
| Battleship | BGA Battleships Pencil & Paper | one fixed sheet 752×852 → contain-fit sheet, same three places | own sea small (top-left), both fleets (top-right), target sea big (bottom-right), last shot bottom-left | sheet 879×996 (752×852); target 517 (441); own 338 (288); 1440 = BGA (752×852, cut by the fold as BGA's) |
| Snakes & Ladders | v1's BGA measure (Extreme Jungle, 2560) in the Ludo frame | board fixed 609, tray under it → contain-fit board + tray on the first screen | board centred; dice tray under it (board width); pawn strip under that (BGA has both) | board 868 (609); 1003 at 2560×1215; 688 at 1440 |
| Amlak | not on BGA → Ludo | Ludo's fixed board → contain-fit | ring board centred; decision column right (dice, landed deed, buy / auction, cash); own deeds under the board | board 974 (Ludo 700); deeds 200 wide |
| Camel Up | not on BGA; Downforce not captured → Ludo | → contain-fit (art 772×447 as the floor) | track board centred (dice in the board's own die slots, stacks on spaces); side column right (pyramid roll, desert tile, final bet); leg-bet tiles under the board | board 1328×769 (art 772×447); bet tiles 120 (art 96) |
| Risk | not on BGA → Small World | market fixed above, map scales with the column → same | top block (phase + reinforcements, your cards, last battle) centred; world map full column width, zoom tools on the west ocean, armies on the territories | map 1674×976 (1673×890); 2314 (2313) at 2560; 1194 (1193) at 1440; gutters trimmed to BGA's 2 px so the map reaches BGA's width |

## Measured, every game and size
(inner scroll excludes the log feed; overlap = `[data-card]` pairs and `[data-zone]`/rail/top-bar pairs; BGA minimum from each module)

| game | size | main component: ours (BGA min) | page h | rail | checks |
|---|---|---|---|---|---|
| ludo | 2560x1440 | board 1294×1294 (700×700) | 1440 | sticky | clean |
| ludo | 2560x1215 | board 1069×1069 (700×700) | 1215 | sticky | clean |
| ludo | 1920x1080 | board 934×934 (700×700) | 1080 | sticky | clean |
| ludo | 1440x900 | board 754×754 (700×700) | 900 | sticky | clean |
| ludo | 768x1024 (tabs) | board 750×750 (700×700) | 1204 / 1024 |  | clean |
| ludo | 390x844 (tabs) | board 390×390 (385×385) | 1018 / 1060 |  | clean |
| yahtzee | 2560x1440 | tray 730×150 (730×150), sheet 2284×881 (2247) | 1440 | sticky | clean |
| yahtzee | 2560x1215 | tray 730×150 (730×150), sheet 2284×881 (2247) | 1215 | sticky | clean |
| yahtzee | 1920x1080 | tray 730×150 (730×150), sheet 1644×881 (1620) | 1151 | sticky | clean |
| yahtzee | 1440x900 | tray 730×150 (730×150), sheet 1164×881 (1150) | 1151 | sticky | clean |
| yahtzee | 768x1024 (tabs) | tray 730×150 (730×150), sheet 748×865 (731) | 1367 / 1024 |  | clean |
| yahtzee | 390x844 (tabs) | tray 390×80 (385×79), sheet 382×773 (370) | 1308 / 1071 |  | clean |
| battleship | 2560x1440 | sheet 1197×1356 (752×852), target 704×704 (441×441), own 460×460 (288×288) | 1440 | sticky | clean |
| battleship | 2560x1215 | sheet 998×1131 (752×852), target 587×587 (441×441), own 383×383 (288×288) | 1215 | sticky | clean |
| battleship | 1920x1080 | sheet 879×996 (752×852), target 517×517 (441×441), own 338×338 (288×288) | 1080 | sticky | clean |
| battleship | 1440x900 | sheet 752×852 (752×852), target 442×442 (441×441), own 289×289 (288×288) | 936 | sticky | clean |
| battleship | 768x1024 (tabs) | target 728×728 (441×441) | 1078 / 1253 / 1024 |  | clean |
| battleship | 390x844 (tabs) | target 350×350 (232×232) | 844 / 1079 / 844 |  | clean |
| snakes-ladders | 2560x1440 | board 1228×1228 (609×609) | 1510 | sticky | clean |
| snakes-ladders | 2560x1215 | board 1003×1003 (609×609) | 1285 | sticky | clean |
| snakes-ladders | 1920x1080 | board 868×868 (609×609) | 1150 | sticky | clean |
| snakes-ladders | 1440x900 | board 688×688 (609×609) | 970 | sticky | clean |
| snakes-ladders | 768x1024 (tabs) | board 750×750 (609×609) | 1185 / 1024 |  | clean |
| snakes-ladders | 390x844 (tabs) | board 390×390 (370×370) | 966 / 1060 |  | clean |
| amlak | 2560x1440 | board 1334×1334 (700×700) | 1698 | sticky | clean |
| amlak | 2560x1215 | board 1109×1109 (700×700) | 1473 | sticky | clean |
| amlak | 1920x1080 | board 974×974 (700×700) | 1338 | sticky | clean |
| amlak | 1440x900 | board 784×784 (700×700) | 1148 | sticky | clean |
| amlak | 768x1024 (tabs) | board 750×750 (700×700) | 1220 / 1024 / 1024 |  | clean |
| amlak | 390x844 (tabs) | board 390×390 (385×385) | 909 / 1022 / 1071 |  | clean |
| camel-up | 2560x1440 | board 1968×1140 (772×447) | 1440 | sticky | clean |
| camel-up | 2560x1215 | board 1594×923 (772×447) | 1215 | sticky | clean |
| camel-up | 1920x1080 | board 1328×769 (772×447) | 1080 | sticky | clean |
| camel-up | 1440x900 | board 848×491 (772×447) | 900 | sticky | clean |
| camel-up | 768x1024 (tabs) | board 768×445 (768×444) | 1024 / 1024 / 1024 |  | clean |
| camel-up | 390x844 (tabs) | board 390×226 (385×222) | 844 / 844 / 1071 |  | clean |
| risk | 2560x1440 | map 2314×1349 (2313) | 1706 | sticky | clean |
| risk | 2560x1215 | map 2314×1349 (2313) | 1706 | sticky | clean |
| risk | 1920x1080 | map 1674×976 (1673×890) | 1333 | sticky | clean |
| risk | 1440x900 | map 1194×696 (1193×635) | 1053 | sticky | clean |
| risk | 768x1024 (tabs) | map 768×448 (766×407) | 1024 / 1024 / 1024 |  | clean |
| risk | 390x844 (tabs) | map 390×227 (388×206) | 844 / 876 / 981 |  | clean |

All 7 games × 6 sizes come out clean:
- no component scrolls inside itself; nothing spills out of its zone; no card or zone overlap (the Camel Up stack is `data-overlap-ok`);
- nothing is out of frame, no sideways overflow, the top bar fits, no broken image;
- every main component is at or above its reference at every size;
- phone and tablet tab bars stay visible after scrolling to the bottom.

**Hover:** each game's 1920 hover artboard shows the preview portalled on `<body>`, 25/25 sample points on top, never covering its trigger, inside the viewport (`work/m/<game>-v2-1920x1080-hover.json`). Triggers: Ludo pawns, Yahtzee category labels (rules), Battleship fleet ships, S&L pawns, Amlak tokens and deeds, Camel Up stacks and bet tiles, Risk cards and armies.

**Rail:** sticky at every desktop size (every rail fits under the bar).

## Live DOM → design (for CP3; the renderer classes are in each module's header)
- **Ludo:** `.ld-main` grid `[· | .zb | .ld-side]`; keep `.ld-roll`, `.ld-choices`; hide `.ld-players`, `.ld-log`; drop the 560 cap (`ludo/renderer.css:4-5`). **Code item (REPORT):** copy `E:/AI/Claude/bgv-layout/GPT-ASSETS/OUT/ludo/pawn-{red,blue,green,yellow}.png` (128×128) over `games/ludo/src/art/pawn-*.png` (same names; the renderer imports them unchanged, `ludo/renderer.tsx:10-13`).
- **Yahtzee:** `.yz__tray` ordered first (CSS `order`); `.yz__sheets` stacks the two `.yz__sheetwrap` tables as one sheet (second `thead` and `.yz-row--section` hidden); `.yz__live` goes to the top bar.
- **Battleship:** `.bs-seas` + `.bs-fleets` placed on one sheet grid (own chart small top-left, fleets top-right, enemy chart big bottom-right); `.bs-report` bottom-left.
- **Snakes & Ladders:** `.sl-main` becomes a column: `.zb`, `.sl-roll` (tray), `.sl-players` (pawn strip); hide `.sl-log`.
- **Amlak:** `.am-main` grid `[· | .am-boardcol | .am-side]`; hide `.am-wallets`, `.am-log`. **Renderer change:** the own-deeds row (`.am-fan`) exists only in the framed branch today; render it in the non-framed branch too.
- **Camel Up:** `.cu__track` is the board; `.cu__rollgrp`, `.cu__actions`, `.cu__overall` beside it; `.cu__bets` under it; hide `.cu__players`, `.cu__log`.
- **Risk:** `.rk-side` + `.rk-tray` (+ `.rk__meta` chips) form the top block; `.rk-board-wrap .zb` full column width; hide `.rk-players`; `.tbl-screen--risk` gutters 2 px.

## Open points for the leader
1. **Yahtzee at 1920×1080:** the sheet is 881 tall, so its last row ends 71 px below the fold (page 1151). BGA fits because its sheet has only the bonus row; ours also has the upper-sum, Yahtzee-bonus and total rows (live DOM). Merge «جمع بالا» and «پاداش» into one row so it fits, or keep the page scroll?
2. **Battleship on phone and tablet:** BGA scales the whole sheet (big-grid cells ≈ 21 px at 390). Ours puts one sea per tab, whole at the tab width (cells 33 at 390, 67 at 768), with the fleets under it. OK?
3. **Yahtzee table direction:** the label column is on the right (RTL reading order); BGA's is on the left. Zones and sizes are the same. Keep RTL?
4. **Risk gutters:** 2 px page and rail gutters (BGA's), only on Risk, so the map reaches BGA's width (1674 against 1673). The frame default is 12.
5. **Camel Up:** Downforce is still not in «ref/bga-capture» (فایل کارگاه طراحی؛ در این زیپ نیست) (checked 2026-11-29); recheck if it lands.

## Asset notes (owner's GPT list)
- **Ludo:** done. The 128×128 pawn set is delivered and accepted (`GPT-ASSETS/OUT/ludo/pawn-{red,blue,green,yellow}.png`) and is used on every CP2 Ludo artboard (the 32 px originals are kept in «artboards/project/assets/ludo/_orig32/» (فایل کارگاه طراحی؛ در این زیپ نیست)).
- **Camel Up:**
  - the board art (`camel-up-board-empty.png`) bakes «مرحلهٔ ۱» into the centre; the artboard covers it with a leg chip. A version without the leg text is needed;
  - rolled-dice art exists only for the blue camel, faces 1–3 (`camel-up-die-blue-1..3`); the other colours are CSS dice meanwhile. Needed: 5 colours × faces 1–3.
- **Risk:** territory cards are 92×113 (some 92×127), drawn at 128 wide (1.4×); a set at about 256 wide would keep them sharp. Only 11 card faces exist (0, 1, 2, 12, 16, 19, 21, 24, 29, 35 and the joker 42); the other 32 territories have no card art.
- **Amlak:** deed art exists for 7 squares only (15, 16, 18, 19, 21, 23, 26); the other 21 ownable squares have none.
- **Yahtzee:** die face 2 has no art (the renderer draws it in SVG).

## Assets delivered after CP3 (owner's GPT batch 2, 2026-11-29)
Camel Up board without the baked leg text + dice in all 5 colours; Risk's 32 missing card faces (256×314); Amlak's 21 missing deeds (all 28 now); Yahtzee die face 2. Swapped into the artboards, re-measured clean (sizes unchanged), side-by-sides regenerated. Copy items: each `cp3/games/<slug>/REPORT.md` §6.3. The 6 missing Camel Up leg-bet tiles followed in batch 3 the same day (all 15 now; Camel Up re-rendered clean).
