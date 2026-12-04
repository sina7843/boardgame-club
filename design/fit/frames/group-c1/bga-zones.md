# Group C part 1, v2: BGA zones → our zones (CP1, 2026-11-28)

Worker: `bgv-groupc1-v2 (opus)`. Binding: `REDESIGN-BGA.md` (rules 1–6, leader notes, Phase 2) and `GLOBAL-SPEC.md` v3.1.
- **CP1 scope:** the group frame plus Hanabi (on BGA) as the representative game.
- **v1 («workers/group-c1/» (فایل کارگاه طراحی؛ در این زیپ نیست))** is used only for tutorial table ids (`tables.json`). None of its layout is reused: no `--fit-k`, no shrunk phone cards, no cut rows.
- Art comes from the live repo copy `E:/AI/Claude/bgv-fit/repo/games/hanabi/src/art/`. Nothing is drawn by us.

## 1. Group frame (all 11 games)

«tools/frame.js» (فایل کارگاه طراحی؛ در این زیپ نیست) is the group-D2 v2 frame (passed CP1–CP3) with one fix: **the tutorial card sits at the foot of the rail** (GLOBAL-SPEC §0.7). Each game module supplies only its game column, panels, log, tabs and top-bar actions.

| BGA | Ours | Rule |
| --- | --- | --- |
| `#topbar` 62 + instruction line + `#page-title` 52 | **one merged top bar** `.gd-top`, 60 px, sticky: back, game name + Latin name, status, the game's own buttons, clock, then rules / chat / leave / ⋮ | one bar |
| `#game_play_area`; the page scrolls | `.gd-game`, free flow, `container-type: inline-size` only (never `size`) | page scroll ✓; no component scrolls inside itself |
| `#right-side` 240: one panel per player, then the log | `.gd-rail` 240: panels, the log feed, then the **tutorial card collapsed** (title + «بیشتر ▾») at the foot | rail 240; **sticky only when it fits** (measured script) |
| hover | `.gd-pop`: portal on `<body>`, fixed, `--z-pop`, `bgvPlaceLayer` + `translate: none` + `__fixLeft` | GLOBAL-SPEC §6 |
| mobile: rail on top, scaled wrapper | one sticky header (top bar + tab bar), action row, players strip, then the tab; nothing scrolls inside a tab; no sideways overflow | §5 |

### BGA reference per game (CP2 plan)

| Game | BGA reference | Notes |
| --- | --- | --- |
| Hanabi | 954509344, 4p | §2 below |
| The Crew: Mission Deep Sea | 954509407, 4p (ended during capture; trick numbers in NOTES) | 4 corner player areas + mission/trick centre |
| Lost Cities | 954519907, 2p | fixed 740-wide block: deck left, opponent expeditions / board / own expeditions, cards 113×177 |
| Love Letter | 954528783, 3p | opponents' boxes in the top row, own box bottom centre, deck + current card centre (143×195) |
| For Sale | `for-sale/` | auction: central cards, bid chips per player |
| Jaipur | `jaipur/` | market row + goods tokens + hands |
| Bohnanza | **not on BGA** → Sea Salt & Paper (`sea-salt-paper/`, per-player table with hand row + played row, centre pick block) | named in REPORT |
| Cockroach Poker | **not on BGA** → Sea Salt & Paper hand + per-player played area (Skull/Coup type) | named in REPORT |
| High Society | **not on BGA** → For Sale (card auction) + Sushi Go! (hand strip + player rows) | named in REPORT |
| Coup | on BGA but **no live table** → `love-letter/` (player boxes around the centre, hidden hands) | named in REPORT |
| No Thanks! | on BGA but **no live table** → `for-sale/` (central card, chips per player) | named in REPORT |

## 2. Hanabi at 1920×1080

**Sources**
- **BGA:** «ref/bga-capture/hanabi/» (فایل کارگاه طراحی؛ در این زیپ نیست) (spectator, 4 players, move 49), `zones.json` @1920.
- **Ours:** `artboards/project/hanabi/hanabi-v2-1920x1080.html`, built by `tools/build.js hanabi` and «tools/games/hanabi.js» (فایل کارگاه طراحی؛ در این زیپ نیست). Measures: «work/m/hanabi-v2-1920x1080.json» (فایل کارگاه طراحی؛ در این زیپ نیست).
- **Side-by-side:** صفحهٔ همان بازی روی بوم (جدول Canvas map در `design/HANDOFF-ALL.md`) (BGA left, ours right, 1:1, first screen; blue = BGA measured, green = ours).

**Structure.** BGA's play area is a cross around the central table:
- the top hand centre, the left and right hands rotated 90° at the outer edges, the bottom hand centre;
- the clue-token box top right, the discard grid with «interface options» bottom left;
- the central table: the deck left of the 5 firework piles, which stand on the mistakes board (the board starts 40 px below the piles, with «1/3 misfires» bottom right).

Ours keeps every zone in the same place. Rule 1 says don't mirror, so the grid is LTR and only the text is RTL.

The capture is a **spectator** view, so every hand is a card back. A seated player (our artboard) sees:
- teammates' cards face up, each with a chip for what that player has been told («می‌داند: قرمز»);
- their own cards face down, with what they know on the back (number, colour ring, «نه ۵»).

These player-view contents are derived; the zones and sizes are BGA's.

| # | BGA zone | BGA rect (x,y,w,h) | Ours | Our rect | Match |
| --- | --- | --- | --- | --- | --- |
| 1 | top bar + instruction line + title strip | 0,0,1920,62 + 2,75,1673,52 | merged top bar (status, clue picker, cancel, clock) | 0,0,1920,60 | one bar ✓ |
| 2 | top hand | 664,132,350,188; cards 81×232 (only ≈148 px visible under the name bar) | Nilufar's hand: 4 cards **81×232 whole**, face up, name tag above | 660,84,348,260 | = BGA size, nothing cut ✓ |
| 3 | left hand, rotated 90° | 3,467,188,350 | Reza's hand rotated (tops outward, as on BGA); name tag horizontal above | 24,356,232,376 | ✓ |
| 4 | right hand, rotated 90° | 1486,467,188,350 | Sara's hand rotated | 1412,356,232,376 | ✓ |
| 5 | central table | 407,435,800,337: deck 81×232, piles 592×248 (cards ≈92×243 incl. frame), mistakes board 600×312 | deck 81×232 with the count «۱۸» and a team-score chip; 5 piles 81×232 (+3 px colour frame) on the board art 600×312, 40 px lower; misfire chip «خطا ۱ از ۳» + 3 fuse icons bottom right | 483,368,702,352 | every part = BGA ✓ |
| 6 | clue tokens box | 1270,137,400,142 (8 tokens ≈45 px) | 400×148, 8 tokens 44 px (spent ones dimmed), «۵ از ۸» | 1244,84,400,148 | ✓ |
| 7 | discards + options | 7,976,400,176 | per colour: dot, name, discarded numbers; «تنظیمات نمایش» in the header | 24,816,400,188 | ✓ |
| 8 | bottom (own) hand | 664,964,350,188, **ends below the fold** | my 4 cards face down 81×232 + what I know | 660,744,348,260 | **whole on the first screen** ✓ |
| 9 | player panels | 1680,153,240,230 (4 × 53) | 4 panels (status, clock, cards in hand) | 1668,72 → 296 | rail 240 ✓ |
| 10 | log | 1680,428,240,1014 | log feed 300, the only inner scroll | 1668,304,240,341 | ✓ |
| 11 | – | – | tutorial card collapsed (title + «بیشتر ▾») at the foot of the rail | 1668,653 | §0.7 ✓ |

**Measured on our artboard (1920×1080):**
- inner scrollers: none (log feed excluded);
- card overlaps: 0 (25 cards);
- nothing out of frame, no sideways overflow, top bar fits, no broken image;
- rail sticky (it fits).

**Page:** BGA 1800 (its log is longer than the play area); ours 1080. The whole table, own hand included, is on the first screen.

**Other sizes (quick check; full CP2 to follow):**

| size | ours vs BGA | page | checks |
| --- | --- | --- | --- |
| 2560×1215 | cards 81×232 = BGA 81×232 (BGA stops scaling at 1920); board 600×312 = 600×312; boxes 400 = 400 | 1215 | clean, sticky |
| 1440×900 | cards **72×206** (BGA 67×191); board 494×257 = 494×257; clue and discard boxes 329 wide = 329 | 940 (only the discard foot is below the fold) | clean, sticky |
| 768×1024 tabs «میز \| دست‌ها \| بازیکنان» | hands 81×232, 2 hands per row (BGA 60×172 in the scaled wrapper); fireworks 81×232 on the 600 board | 1291 / 1024 / 1024 | clean, tabs visible |
| 390×844 tabs | hands 81×232, one hand per row (BGA 32×93); fireworks 66×189 in one row on the board (BGA 32×93) | 1221 / 1525 / 1078 | clean, no sideways overflow |

## 3. Open points for the leader (CP1)

1. **Rotated side hands.** BGA rotates the left and right hands 90°, with card tops pointing outward, and we follow it. A rotated number is harder to read than an upright one. Hovering shows the card upright at 150 px, and on touch a tap does the same.
   - The alternative is upright side hands in 2×2. That fits at 1920 but needs 2 rows at 1440, and it changes BGA's shape.
   - **Recommendation:** keep BGA's rotation.
2. **Seat counts.**
   - The artboard has 4 players, to match the capture.
   - The live tutorial has 2 seats: top and bottom only, as on BGA's 2-player table 954509643 (seen in the first capture attempt).
   - **3 players** has no capture. My proposal: left and right (clockwise order), so the top row keeps the clue box free.
   - **5 players** (the game's maximum) has no capture either. My proposal: two hands side by side on top, which fits the 1920 centre column.
   - OK?
3. **Card faces.**
   - The repo has numbered faces for 20 of the 25 cards. Missing: blue 4 and 5, green 2, white 3, yellow 3.
   - The sprite `cards.webp` has every colour but **no numerals**. The live renderer draws the number on top of the sprite for the missing ones.
   - The mock uses only the 20 that exist. An asset note asks for the 5 missing faces (owner via GPT).
   - Note: the renderer comment says the faces are «BGA client art (see DECISIONS.md)»; that is an earlier owner decision, flagged only.
4. **Mistakes board.** Only one state exists (`hanabi-fuse-1.png`, the 1-misfire picture). It is the static background of the piles, and the real counter is the «خطا ۱ از ۳» chip with 3 fuse icons. Asset note: board pictures for 0, 2 and 3 misfires, if the owner wants the board to change as on BGA.
5. **Actions.**
   - After you pick a teammate's hand, the clue picker (5 colours + 5 numbers + «لغو») sits in the merged top bar, where BGA puts its action buttons.
   - After you pick one of your own cards, «بازی» / «دور بریز» go there instead.
   - On phone the picker is a 5-column grid in the action row, with 44 px targets.
6. **CP3 feasibility.** The live `.hb` DOM has teammates in a list, cards 35×70, no deck card and no board image. A CSS-plus-DOM-move proof can prove the cross layout, the card sizes and the boxes on the 2-seat tutorial. The rotation, the board background and the deck card become code changes (file:line) in the REPORT.

## 4. Files

- «tools/frame.js» (فایل کارگاه طراحی؛ در این زیپ نیست) (group frame), «tools/games/hanabi.js» (فایل کارگاه طراحی؛ در این زیپ نیست), «tools/build.js» (فایل کارگاه طراحی؛ در این زیپ نیست), «tools/measure.js» (فایل کارگاه طراحی؛ در این زیپ نیست) + «tools/cdp.js» (فایل کارگاه طراحی؛ در این زیپ نیست) (own headless Chrome: port 9483, profile «work/_chrome» (فایل کارگاه طراحی؛ در این زیپ نیست)), «tools/boxes.js» (فایل کارگاه طراحی؛ در این زیپ نیست) + «tools/sbs.py» (فایل کارگاه طراحی؛ در این زیپ نیست), «tools/tabs.py» (فایل کارگاه طراحی؛ در این زیپ نیست).
- `artboards/project/hanabi/hanabi-v2-{2560x1215,1920x1080,1440x900}.html` and `hanabi-v2-{768x1024,390x844}-{table,hands,players}.html`; art in «artboards/project/assets/hanabi/» (فایل کارگاه طراحی؛ در این زیپ نیست).
- صفحهٔ همان بازی روی بوم (جدول Canvas map در `design/HANDOFF-ALL.md`); first screens and whole pages in «work/m/» (فایل کارگاه طراحی؛ در این زیپ نیست); phone tab sheet «work/tabs-390.png» (تصویر در این زیپ نیست؛ متن کافی است).


---

# CP2: all 11 games, all sizes (2026-11-29)

The leader passed CP1 and decided:
- rotated side hands stay, as on BGA;
- 3 players sit left and right, 5 players put two hands on top;
- the missing Hanabi faces go on the asset note (`ASSET-NOTES.md`);
- one static mistakes board plus the live chip is OK;
- the clue picker goes in the merged top bar.

The D2 lessons apply in the frame:
- own phone and tablet tab layouts;
- one sticky header (top bar + tab bar), still on screen at the bottom of every tab;
- each component whole at the tab width, wide pieces span the row;
- no sideways overflow (the measure flags Chrome's mobile zoom-out).

## Files
- **Side-by-sides (BGA left, ours right, 1:1, zone boxes):** `compare/cp2-<game>-{2560x1215,1920x1080,1440x900}-sbs.png`, 33 files. Games: `hanabi`, `lost-cities`, `love-letter`, `jaipur`, `crew-deep-sea`, `for-sale`, `coup`, `no-thanks`, `high-society`, `bohnanza`, `cockroach-poker`.
- **Tablet and phone tabs (whole pages, 1:1):** `compare/cp2-<game>-{768x1024,390x844}-tabs.png`, 22 files.
- **Artboards:** `artboards/project/<game>/<game>-v2-<w>x<h>[-tab][-hover].html` (6 sizes, tabs, and a 1920 hover artboard per game).
- **Measures:** `work/m/*.json` with first screens («.png» (تصویر در این زیپ نیست؛ متن کافی است)) and whole pages («-full.png» (تصویر در این زیپ نیست؛ متن کافی است)); the table below is made by «tools/cp2-table.js» (فایل کارگاه طراحی؛ در این زیپ نیست).
- **Builders:** «tools/frame.js» (فایل کارگاه طراحی؛ در این زیپ نیست) + `tools/games/<game>.js`. Run `node tools/build.js <game> all`, `bash tools/all.sh`, `bash tools/cp2.sh`.

## Per game: structure and size against BGA (desktop 1920 unless noted)

| game | BGA reference | BGA behaviour | our zones (same order and places) | ours vs BGA |
| --- | --- | --- | --- | --- |
| Hanabi | Hanabi 954509344 | wrapper scales up to 1920, then fixed | top hand / left + right rotated / own hand bottom; centre deck + 5 piles on the board; clue box top right; discards bottom left | cards 81×232 = 81×232 at 1920 and 2560; 72×206 at 1440 (67×191); board 600×312 = BGA; own hand on the first screen |
| Lost Cities | Lost Cities 954519907 | fixed block | deck left; opponent expeditions / board (5 discard piles) / own expeditions; hand strip under the block (player view) | cards 116×181 (113×177) at every size; expeditions fanned (`data-overlap-ok`: game and BGA stack them) |
| Love Letter | Love Letter 954528783 | fixed block | opponents' boxes in the top row / set-aside + deck + last card / own box / «cards not revealed» bar | deck and last card 145×195-200 (143×195), hand 116×156 (114×156), discards 81×109 (80×109), tokens 50 = 50 |
| Jaipur | Jaipur 954749960 | one fixed board 1275×861 | token stacks + bonus / discard pile (top sold card face up + count, 124×172; owner 2026-11-30, restored after the CP3 drop) above the draw deck / opponent hand + herd, market, own hand + herd | cards 124×172 = 124×172, tokens 78 = 78; no hand fan (every card free); ≤1599 the tokens wrap under the trading area instead of being cut |
| The Crew: Deep Sea | Crew Deep Sea 954509407 | fixed | mission strip / 2 rows in the top corners / trick mat 2×2 / 2 rows in the bottom corners / hand (player view) / played-cards grid | rows 402×151 (402×147; your row 483 wide with 2 tasks), trick cards 96×151 (86×134), task cards 86×135 |
| For Sale | For Sale 954599466 | widths follow the column, heights fixed | offer band + deck block / bid boxes 3 per row / own coins + properties (player view) | properties 100×155 = 100×155, coins 60 = 60 |
| Coup | **Love Letter** (Coup on BGA has no live table) | fixed | opponents' boxes (2 influences + coins) / court deck + treasury + the action on the table / own box / revealed influences | influences 114×156 (= LL hand 114×156), claim 145×199 (= LL 143×195) |
| No Thanks! | **For Sale** (No Thanks on BGA has no live table) | widths follow the column | the card up for grabs + chips / deck / one box per player 3 per row (runs) | cards 102×155 (For Sale 100×155), centre card 150×228 |
| High Society | **For Sale** + Sushi Go! hand strip (not on BGA) | widths follow the column | the card on auction + red counter / deck / one box per player (bid + won cards) / own money hand | status cards 118×156 (100×155), won 100×132, money 92×64 (For Sale coin 60) |
| Bohnanza | **Sea Salt & Paper** (not on BGA); Lost Cities card width | fixed block | table centre (deck, discard, 2 trade cards) / one player table per player (fields + coins), own first with the hand row | beans 113×159 (LC 113×177 wide; SSP 149×208 is above our 84×118 art: asset note), fields 140×197 |
| Cockroach Poker | **Sea Salt & Paper** (not on BGA; Skull/Coup type) | fixed block | table centre (the passed card + claim + chain) / one player table per player (penalty cards by creature), own first with the hand row | cards 114×149 (LL hand width 114), passed card 150×197 |


## Measured, every game and size (inner scroll excludes the log feed; overlap counts `[data-card]`, Lost Cities' fanned expeditions excepted)
| game | size | main cards (px, rows) | page h | rail | checks |
|---|---|---|---|---|---|
| hanabi | 2560x1440 | hand 81-232×81-232 (5r), firework 81×232 (1r), mine 81×232 (1r) | 1440 | sticky | clean |
| hanabi | 2560x1215 | hand 81-232×81-232 (5r), firework 81×232 (1r), mine 81×232 (1r) | 1215 | sticky | clean |
| hanabi | 1920x1080 | hand 81-232×81-232 (5r), firework 81×232 (1r), mine 81×232 (1r) | 1080 | sticky | clean |
| hanabi | 1440x900 | hand 72-206×72-206 (5r), firework 72×206 (1r), mine 72×206 (1r) | 940 | sticky | clean |
| hanabi | 768x1024 (tabs) | firework 81×232 (1r), hand 81×232 (2r), mine 81×232 (1r) | 1291 / 1024 / 1024 |  | clean |
| hanabi | 390x844 (tabs) | firework 66×189 (1r), hand 81×232 (3r), mine 81×232 (1r) | 1221 / 1525 / 1078 |  | clean |
| lost-cities | 2560x1440 | exp 116×181 (8r), pile 116×181 (1r), hand 116×181 (2r) | 1440 | sticky | clean |
| lost-cities | 2560x1215 | exp 116×181 (8r), pile 116×181 (1r), hand 116×181 (2r) | 1215 | sticky | clean |
| lost-cities | 1920x1080 | exp 116×181 (8r), pile 116×181 (1r), hand 116×181 (2r) | 1143 | sticky | clean |
| lost-cities | 1440x900 | exp 116×181 (8r), pile 116×181 (1r), hand 116×181 (2r) | 1143 | sticky | clean |
| lost-cities | 768x1024 (tabs) | exp 116×181 (8r), pile 116×181 (1r), hand 116×181 (3r) | 1202 / 1024 / 1024 |  | clean |
| lost-cities | 390x844 (tabs) | exp 69×107 (8r), pile 69×107 (1r), hand 116×181 (5r) | 922 / 1106 / 844 |  | clean |
| love-letter | 2560x1440 | opp-hand 116×160 (2r), hand 116×156 (2r) | 1440 | sticky | clean |
| love-letter | 2560x1215 | opp-hand 116×160 (2r), hand 116×156 (2r) | 1215 | sticky | clean |
| love-letter | 1920x1080 | opp-hand 116×160 (2r), hand 116×156 (2r) | 1080 | sticky | clean |
| love-letter | 1440x900 | opp-hand 116×160 (2r), hand 116×156 (2r) | 939 | sticky | clean |
| love-letter | 768x1024 (tabs) | opp-hand 116×160 (3r), hand 116×156 (2r) | 1078 / 1024 / 1024 |  | clean |
| love-letter | 390x844 (tabs) | opp-hand 116×160 (3r), hand 116×156 (2r) | 2032 / 947 / 1026 |  | clean |
| jaipur | 2560x1440 | opp-hand 124×172 (1r), market 124×172 (1r), hand 124×172 (2r) | 1440 | sticky | clean |
| jaipur | 2560x1215 | opp-hand 124×172 (1r), market 124×172 (1r), hand 124×172 (2r) | 1215 | sticky | clean |
| jaipur | 1920x1080 | opp-hand 124×172 (1r), market 124×172 (1r), hand 124×172 (2r) | 1080 | sticky | clean |
| jaipur | 1440x900 | opp-hand 124×172 (1r), market 124×172 (1r), hand 124×172 (2r) | 1060 | sticky | clean |
| jaipur | 768x1024 (tabs) | opp-hand 124×172 (1r), market 124×172 (1r), hand 124×172 (2r) | 1534 / 1024 / 1024 |  | clean |
| jaipur | 390x844 (tabs) | opp-hand 66×92 (1r), market 66×92 (1r), hand 124×172 (4r) | 1315 / 1136 / 876 |  | clean |
| crew-deep-sea | 2560x1440 | task 86×135 (2r), trick 96×151 (2r), hand 96×151 (1r) | 1440 | sticky | clean |
| crew-deep-sea | 2560x1215 | task 86×135 (2r), trick 96×151 (2r), hand 96×151 (1r) | 1215 | sticky | clean |
| crew-deep-sea | 1920x1080 | task 86×135 (2r), trick 96×151 (2r), hand 96×151 (1r) | 1080 | sticky | clean |
| crew-deep-sea | 1440x900 | task 86×135 (2r), trick 96×151 (2r), hand 96×151 (1r) | 1100 | sticky | clean |
| crew-deep-sea | 768x1024 (tabs) | task 86×135 (3r), trick 96×151 (2r), hand 96×151 (2r) | 1388 / 1024 / 1024 |  | clean |
| crew-deep-sea | 390x844 (tabs) | task 86×135 (3r), trick 96×151 (3r), hand 96×151 (3r) | 1673 / 1134 / 1071 |  | clean |
| for-sale | 2560x1440 | offer 100×155 (1r), mine 100×155 (1r) | 1440 | sticky | clean |
| for-sale | 2560x1215 | offer 100×155 (1r), mine 100×155 (1r) | 1215 | sticky | clean |
| for-sale | 1920x1080 | offer 100×155 (1r), mine 100×155 (1r) | 1080 | sticky | clean |
| for-sale | 1440x900 | offer 100×155 (1r), mine 100×155 (1r) | 948 | static | clean |
| for-sale | 768x1024 (tabs) | offer 100×155 (1r), mine 100×155 (1r) | 1024 / 1024 / 1024 |  | clean |
| for-sale | 390x844 (tabs) | offer 100×155 (2r), mine 100×155 (1r) | 1553 / 850 / 1244 |  | clean |
| coup | 2560x1440 | opp-inf 114×156 (1r), hand 114×156 (1r) | 1440 | sticky | clean |
| coup | 2560x1215 | opp-inf 114×156 (1r), hand 114×156 (1r) | 1215 | sticky | clean |
| coup | 1920x1080 | opp-inf 114×156 (1r), hand 114×156 (1r) | 1080 | sticky | clean |
| coup | 1440x900 | opp-inf 114×156 (1r), hand 114×156 (1r) | 968 | sticky | clean |
| coup | 768x1024 (tabs) | opp-inf 114×156 (2r), hand 114×156 (1r) | 1024 / 1024 / 1024 |  | clean |
| coup | 390x844 (tabs) | opp-inf 114×156 (3r), hand 114×156 (1r) | 1604 / 844 / 1105 |  | clean |
| no-thanks | 2560x1440 | offer 150×228 (1r), won 102×155 (2r) | 1440 | sticky | clean |
| no-thanks | 2560x1215 | offer 150×228 (1r), won 102×155 (2r) | 1215 | sticky | clean |
| no-thanks | 1920x1080 | offer 150×228 (1r), won 102×155 (2r) | 1080 | sticky | clean |
| no-thanks | 1440x900 | offer 150×228 (1r), won 102×155 (2r) | 948 | static | clean |
| no-thanks | 768x1024 (tabs) | offer 150×228 (1r), won 102×155 (3r) | 1284 / 1024 |  | clean |
| no-thanks | 390x844 (tabs) | offer 150×228 (1r), won 102×155 (7r) | 2352 / 1210 |  | clean |
| high-society | 2560x1440 | offer 118×156 (1r), bid 92×64 (1r), won 100×132 (2r), hand 92×64 (2r) | 1440 | sticky | clean |
| high-society | 2560x1215 | offer 118×156 (1r), bid 92×64 (1r), won 100×132 (2r), hand 92×64 (2r) | 1215 | sticky | clean |
| high-society | 1920x1080 | offer 118×156 (1r), bid 92×64 (1r), won 100×132 (2r), hand 92×64 (2r) | 1080 | sticky | clean |
| high-society | 1440x900 | offer 118×156 (1r), bid 92×64 (1r), won 100×132 (3r), hand 92×64 (2r) | 952 | sticky | clean |
| high-society | 768x1024 (tabs) | offer 118×156 (1r), bid 92×64 (2r), won 100×132 (4r), hand 92×64 (3r) | 1127 / 1024 / 1024 |  | clean |
| high-society | 390x844 (tabs) | offer 118×156 (1r), bid 92×64 (2r), won 100×132 (4r), hand 92×64 (4r) | 1867 / 844 / 1071 |  | clean |
| bohnanza | 2560x1440 | trade 113×159 (1r), field 110×155 (4r), hand 113×159 (1r) | 1440 | sticky | clean |
| bohnanza | 2560x1215 | trade 113×159 (1r), field 110×155 (4r), hand 113×159 (1r) | 1215 | sticky | clean |
| bohnanza | 1920x1080 | trade 113×159 (1r), field 110×155 (4r), hand 113×159 (1r) | 1137 | sticky | clean |
| bohnanza | 1440x900 | trade 113×159 (1r), field 110×155 (4r), hand 113×159 (1r) | 1343 | sticky | clean |
| bohnanza | 768x1024 (tabs) | trade 113×159 (1r), field 110×155 (3r), hand 113×159 (1r) | 1507 / 1024 / 1024 |  | clean |
| bohnanza | 390x844 (tabs) | trade 113×159 (1r), field 110×155 (3r), hand 113×159 (3r) | 1901 / 1441 / 1116 |  | clean |
| cockroach-poker | 2560x1440 | penalty 114×149 (4r), hand 114×149 (1r) | 1440 | sticky | clean |
| cockroach-poker | 2560x1215 | penalty 114×149 (4r), hand 114×149 (1r) | 1215 | sticky | clean |
| cockroach-poker | 1920x1080 | penalty 114×149 (4r), hand 114×149 (1r) | 1144 | sticky | clean |
| cockroach-poker | 1440x900 | penalty 114×149 (4r), hand 114×149 (2r) | 1301 | sticky | clean |
| cockroach-poker | 768x1024 (tabs) | penalty 114×149 (3r), hand 114×149 (2r) | 1287 / 1024 / 1024 |  | clean |
| cockroach-poker | 390x844 (tabs) | penalty 114×149 (4r), hand 114×149 (5r) | 1688 / 1384 / 1105 |  | clean |

## Phone and tablet: ours vs BGA's mobile layout
BGA's mobile view scales the desktop block down to the screen. Ours uses tabs and keeps cards at desktop size wherever a row can wrap; a smaller size is kept only in a fixed row that must stay on one line (Lost Cities' 5 expeditions, Hanabi's 5 piles, Jaipur's market and the opponent's backs).

| game | tabs | 390 ours (BGA 390) | 768 ours (BGA 768) |
| --- | --- | --- | --- |
| Hanabi | میز · دست‌ها · بازیکنان | hands 81×232 (32×93), piles 66×189 | 81×232 (60×172) |
| Lost Cities | میز · دست من · بازیکنان | expeditions 69×107 (60×93), hand 116×181 | 116×181 (113×177, block kept) |
| Love Letter | میز · دست من · بازیکنان | hand 116×156 (56×77), deck and last card 145×200 (71×96) | same (BGA keeps desktop sizes) |
| Jaipur | بازار · دست من · بازیکنان | market and opponent 66×92 (39×54), hand 124×172 | 124×172 (scaled board) |
| The Crew: Deep Sea | میز · دست من · بازیکنان | trick and hand 96×151, tasks 86×135 (BGA pans its 850 px design) | same |
| For Sale | حراج · دارایی من · بازیکنان | properties 100×155 (57×87), coins 60 | same |
| Coup | میز · نفوذهای من · بازیکنان | influences 114×156 (Love Letter 56×77) | same |
| No Thanks! | میز · بازیکنان | cards 102×155 (For Sale 57×87), centre 150×228 | same |
| High Society | حراج · پول من · بازیکنان | status 118×156, money 92×64 | same |
| Bohnanza | میز · مزرعه‌های من · بازیکنان | beans 113×159 (SSP 87×121) | same |
| Cockroach Poker | میز · میز من · بازیکنان | cards 114×149 (SSP 87×121) | same |


All 11 games × 6 sizes come out clean, plus each game's 1920 hover artboard. On every artboard:
- no component scrolls inside itself, and no cards overlap (the only exception is Lost Cities' fanned expeditions, marked `data-overlap-ok`: the game stacks them and BGA shows them the same way);
- nothing is out of frame, nothing overflows sideways (Chrome's mobile zoom-out included), the top bar fits, and no image is broken;
- the tab bar is still on screen at the bottom of every phone and tablet tab;
- the rail is sticky only where it fits: static at 1440 for the two 5-player games (For Sale, No Thanks), sticky everywhere else.

**Hover:** on each game's hover artboard the preview is portalled on `<body>`, on top at 25 of 25 sample points, and never covers its own card.

**Fixed this round (found by the measure or by eye):**
- phone card sizes: a container query can't style its own container, so the phone variables never applied. After moving them to `@media`, the cards shrank where rows could simply wrap, so every shrink was removed except the fixed rows named above;
- the Lost Cities deck now sits above the expeditions on tablet and phone, as on BGA's 768 layout;
- Love Letter and Bohnanza phone boxes pushed cards out of frame at 390, and now wrap;
- the radio token in the Crew phone rows sat on a task card, and the rows now wrap;
- Jaipur's BGA boxes now come from BGA's measured zones at each size.

## Where we are below BGA or the reference (stated plainly)
- **Bohnanza and Cockroach Poker**: the substitute, Sea Salt & Paper, uses 149×208 cards. Our art is 84×118 (beans) and 100×131 (creatures), so we draw it at Lost Cities' width (113×159) and Love Letter's hand width (114×149) instead. 149 would mean a 1.5× to 1.8× upscale. Both are on the asset note.
- **Jaipur at 1440**: BGA's 1275 board is wider than its 1193 column and gets cut. Ours keeps the card size and moves the token stacks under the trading area, so that page is taller (BGA cuts; ours scrolls).
- **Lost Cities at 1920**: the hand strip starts at y 930, so its top shows on the first screen and the cards are one short scroll away. BGA's player hand also sits under the expeditions.

## Open points for the leader (CP2)
1. **Jaipur hands are not fanned.** BGA fans both hands; ours lays every card out side by side, which fits 7. OK?
2. **Bohnanza and Cockroach Poker card size**: our size comes from the art (see above), not from Sea Salt & Paper's 149×208. OK, with the asset note?
3. **Crew: your own hand sits under the table, above the played-cards grid.** It is a player-only zone that the spectator capture can't show.
4. **HTML stand-ins carrying no art:**
   - Love Letter's «کارت‌های رو نشده» number tokens;
   - Coup's revealed-influence pips;
   - the High Society deck back and the Crew hand backs (CSS).
5. **Mock seat counts:** Hanabi, Love Letter, Crew, Coup, High Society, Bohnanza and Cockroach Poker are at 4 players; For Sale and No Thanks at 5; Lost Cities and Jaipur at 2. The live tutorials are 2 seats, which CP3 proves.
6. **Tooling note:** group A's headless Chrome also used port 9483. Two of my phone runs attached to it, and were discarded and redone. My tool now uses port 9517 and refuses to attach when the port is taken. Group A has been told.

## Asset notes
See `ASSET-NOTES.md`. The biggest gaps:
- Crew Deep Sea: 11 of 40 card faces, 4 task cards, no back;
- For Sale: 12 of 30 properties, 6 of 16 cheques;
- Hanabi: 5 faces;
- Jaipur: lower tokens;
- High Society: 2 luxury cards, 2 money cards, the back;
- Bohnanza: black-eyed beans;
- low-resolution sets for Coup, High Society money, Bohnanza and Cockroach Poker.

---

# Art batch 2 (owner's GPT batch, 2026-11-29)
The art is swapped into the artboards (`ASSET-NOTES.md`). Crew Deep Sea, High Society, Jaipur, Coup, Cockroach Poker and Bohnanza were rebuilt and re-measured at all 6 sizes: all clean, card sizes unchanged (at or above BGA), no zone overlap. Their side-by-sides and tab sheets are regenerated in صفحهٔ همان بازی روی بوم (جدول Canvas map در `design/HANDOFF-ALL.md`).
- **Crew Deep Sea:** the real card back replaces the CSS hand and deck backs.
- **High Society:** a real deck back; the hand now holds the new 6 and 12 notes.
- **Jaipur:** at ≥1600 the block sits on the board picture at its own 1275:861 ratio. It is 1532×1035 at 1920 and 2560, and the whole trading area is on the first screen. Below 1600 the CSS frame stays.
- Each `cp3/games/<slug>/REPORT.md` has §6.3 with the repo copy step. The live proof CSS references no art, so the live chunks are unchanged.
