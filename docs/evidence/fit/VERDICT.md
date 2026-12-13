# fit-shell (H0): verdict

**Shell: done. Per-game 9/9: not yet — expected; each failure belongs to the game's own H stage.**

Run: `FIT_GAMES=<slug> pnpm exec playwright test e2e/fit.spec.ts --project=desktop-1440 -g "six sizes"`, branch `fit/H0-shell`, local dev stack, tutorial tables (the spec's `tables()` helper). Raw rows: `report.json` (54 rows) and `report-<slug>.json`; logs `run-<slug>.log`; screenshots `<slug>/`.

## What H0 delivers (GLOBAL-SPEC v3.2 §1 shell rows)
| Row | Where | State |
|---|---|---|
| SH1/SH2 BarSlot, one sticky bar 56–64, slim bar < 1800 | `packages/ui/src/dock.tsx` (`BarSlot`, `BarSlotHost`, `useInBar`), `Table.tsx` GameView `.tbl-barslot` | done; renderers adopt in H1–H5 |
| SH3/SH4 rail 240 (brass 260, blood-rage 300 ≥ 1800), sticky only when it fits | `table.css` BGA section, `useRailFit` | done |
| SH5 tutorial card at rail foot, collapsed, text `data-scroll-ok` | `TutorialCard` in `Table.tsx` | done |
| SH6/S23 `BGA_LAYOUT`; tutorial in the real frame | `apps/web/src/games/renderers.tsx`, `Table.tsx` routing | done for the five heavy games; groups join in G1–G6 |
| SH7/SH8/SH13 `HoverLayer` (portal, `--z-pop`, RTL fix), `useIsPhone` (899), `useDockHeight` | `packages/ui/src/layer.tsx` | built; no renderer uses it yet (H1–H5) |
| SH9/SH10/SH14/SH18 gutters 0, gap 8, page scroll, phone rail wrap + dock space | `table.css` | done |
| SH11/SH12 names wrap, log name on its own line | `table.css` | done |
| SH16/SH19 | renderer-level | in each H stage |
| SH17 `scrollbar-gutter` | — | awaits leader approval (GLOBAL-SPEC §9) |

## Results (checks passed of 9, tutorial table)
| Game | 2560×1215 | 2560×1440 | 1920×1080 | 1440×900 | 768×1024 (tabs) | 390×844 (tabs) |
|---|---|---|---|---|---|---|
| terraforming-mars | 6 | 6 | 6 | 6 | 9,9,8,8,8 | 9,8,6,6,6 |
| blood-rage | 9 | 9 | 9 | 9 | 9 | 9,8,8,8 |
| ark-nova | 7 | 7 | 7 | 7 | 7,6,7 | 7,6,7 |
| gaia-project | 4 | 4 | 4 | 4 | 7 | 3,7,6,7 |
| brass | 8 | 8 | 8 | 7 | 9,8,9,8 | 8,7,8,7 |

## Failures → owner row (CODE-CHANGES §2)
| Game | Failing checks | Cause | Row / stage |
|---|---|---|---|
| terraforming-mars | boardWhole, noOverlap, hoverOnTop (desktop); boardWhole, noCovered, noHorizontal (phone) | action bar still in renderer, `.tm-zoom` z-index 6 child of card, board 100% wide, phone HQ grid | C1, C2, C6, C9 — H1 |
| blood-rage | boardWhole (phone tabs 2–4) | board taller than phone viewport | H2 rows |
| ark-nova | boardWhole, noOverlap (all); noHorizontal, noZoneScroll (tablet/phone) | renderer's fixed widths and inner scroller | H3 rows |
| gaia-project | boardWhole, boardNoScroll, noOffBoard, noZoneScroll, hoverOnTop (desktop); noClipped, noHorizontal (phone) | board in its own scroller, tooltips not portaled | H4 rows |
| brass | boardWhole (desktop), noOverlap (1440), noClipped (phone) | board height and phone card widths | H5 rows |

No failure points at the shell (bar, rail, tutorial card, gaps): the shell zones themselves pass noCovered/noClipped/noHorizontal at every size where the game's own renderer allows it (blood-rage 9/9 desktop).

## Spec fixes in this PR (`e2e/fit.spec.ts`, the handoff copy did not run)
- viewport passed as `{width,height}`;
- `origin` header on tutorial/bot/zoom POSTs (API origin guard → 403, empty report);
- lazy images: wait capped at 5 s;
- only visible tabs are clicked, click timeout 10 s (a hidden tab strip hung the run 30 min).

---

# H1 terraforming-mars: verdict

**PASS: 9/9 at all six sizes** (tutorial table; phone hand/players tabs have no board, so the spec skips the board checks there by its own rule).

| 2560×1215 | 2560×1440 | 1920×1080 | 1440×900 | 768×1024 (hand · Mars · players) | 390×844 (hand · Mars · players) |
|---|---|---|---|---|---|
| 9 | 9 | 9 | 9 | 9 · 9 · 9 | 9 · 9 · 9 |

Rows (REPORT §6.2): C1 bar in `BarSlot`; C1b status short + (i) `Tooltip`; C1c «بیشتر ▾» at 900–1699 (inline toggle, tutorial target stays visible); C2 card zoom = `HoverLayer` portal; C3/C5 `--tm-hand-w` / `--tm-play-w` / `--tm-corp-w`; C4 hand → my area → Mars → others; C6 board 820 / 980 / 1100 (beside my area ≥ 2400); C7 rail panel at 240; C9 phone tabs «دست و تابلو | مریخ | بازیکنان», HQ spans, phone cards 130/280 (170/300 tablet), dock height via `useDockHeight`.

Also: shell top-bar row is `auto` (the bar was 2 px taller than `--gamebar-h` and overlapped the rail); `fit-audit.js` no longer treats the largest image as a board when the real board is only hidden on another tab.

Regression: `e2e/terraforming-mars.spec.ts` 6/6 (360 + 1440; 1920/768 skipped by design). Known: at 1920 the bar wraps «پایان نوبت» to a second row; «بیشتر ▾» is an inline toggle, not a `--z-pop` menu.

---

# H2 blood-rage: verdict

**PASS: 9/9 at all six sizes** (tutorial table; on the phone/tablet hand, clan and players tabs there is no board, so the spec skips the board checks there by its own rule).

| 2560×1215 | 2560×1440 | 1920×1080 | 1440×900 | 768×1024 (map · hand · clan · players) | 390×844 (map · hand · clan · players) |
|---|---|---|---|---|---|
| 9 | 9 | 9 | 9 | 9 · 9 · 9 · 9 | 9 · 9 · 9 · 9 |

Rows (CODE-CHANGES H2): #1/#2 map box 82dvh, board fills its height; #3 status row in `BarSlot`, the cost note behind an (i) `Tooltip`, the tutorial nudge as a plate under the bar; #5 فا/EN in the ⋮ sheet through a new shared `MenuSlot` (no `.bdr-top` row on desktop; meta/Latin under 1800 was H0); #6 one card row (draft + hand, 150 px, legends) with my reserve / quests / clan-sheets at its end; #7 pager = pressed toggle map ⇄ clan sheets fitted to the map box; #8 card tips = `HoverLayer`; #11 shared 899 breakpoint (`useIsPhone`; the phone tab CSS is keyed to `.is-phone`, not a 700 px container), so 768 gets the four tabs; #13 hand/draft 3 full columns (phone), 4 × 150 (tablet), clan sheet 3 / 5 × 150; #14 pieces on a selectable space let the tap through. #4 #9 #10 #12 were H0.

Shell: the turn pill's `[data-shell-clock]` is looked up in the whole table (a `BarSlot` moves it into the top bar); without that the pill sat in its own row under the bar.

Deviation (GLOBAL-SPEC wins): row 9 asked for a sticky rail whose log scrolls; GLOBAL-SPEC v3.2 SH4 (H0) keeps the panels whole and sticky only when they fit.

---

# H3 ark-nova: verdict

**PASS: 9/9 at all six sizes** (tutorial table; phone/tablet tabs «میز و باغ‌وحش · انجمن · کارت‌های من · بازیکنان»; tabs without a board skip the board checks by the spec's rule).

| 2560×1215 | 2560×1440 | 1920×1080 | 1440×900 | 768×1024 (4 tabs) | 390×844 (4 tabs) |
|---|---|---|---|---|---|
| 9 | 9 | 9 | 9 | 9 · 9 · 9 · 9 | 9 · 9 · 9 · 9 |

Rows (CODE-CHANGES H3): #4/#11 desktop `an-cols` (left 56.5: display + zoo + action cards; middle 43.5: association + hand + played); #5 played cards lifted into a `played` block; #6 map ability → (i) `Tooltip` on desktop, paragraph on phones; #7 hand cards `--an-card` = display card size; #8 no side-scrolling display; #9 four phone tabs; #10 card zoom = `HoverLayer` (trigger = the hovered card); #12 folders padding 0 3 4, cost/head hidden on desktop; #13/#23 project band 4 columns (2 on phones), association block stretches; #14/#21 played cards 150 (154 ≥ 2400), two per section, no overlap, animals left; #15 action cards fill the column, clip strip hidden; #16–#19 phone bar static, option rows wrap, display 3/6 columns, hand 3 per row / 128 on tablets; #26 the number-on-icon counters (`.an-bc`, `.an-icn`) carry `data-badge`, and `e2e/fit-audit.js` skips overlap inside `[data-badge]`. #1–#3, #22, #24, #25 were H0 (shell). Phone «بازیکنان» shows the renderer's own full panels and log (the shell strip is hidden under 900).

Test change: `e2e/ark-nova.spec.ts` «back before confirm» looks for the played turtle in `.an-played` and opens «کارت‌های من» on phones (played cards left the zoo board by #5).

---

# H4 gaia-project: verdict

**PASS: 9/9 at all six sizes** (desktop tabs map · faction boards · scoring; phone/tablet tabs map · research · scoring · my board).

| 2560×1215 | 2560×1440 | 1920×1080 | 1440×900 | 768×1024 (4 tabs) | 390×844 (4 tabs) |
|---|---|---|---|---|---|
| 9 · 9 · 9 | 9 · 9 · 9 | 9 · 9 · 9 | 9 · 9 · 9 | 9 · 9 · 9 · 9 | 9 · 9 · 9 · 9 |

Rows (CODE-CHANGES H4): #6/#9 the action bar in `BarSlot` (static, one line); #7 the status may ellipsize (`data-clip-ok`, full text in `title`); #8 free conversions behind «تبدیل‌ها ▾» (native `<details>` popover, open in place on phones); #10 desktop = BGA's three tabs; #11 the research + map row fits the first screen, never under BGA's width (`--gp-top` = the real bottom of the sticky bar, measured); #12 map box without scroll at zoom 1 (map 97 %), zoomed it pans with `data-scroll-ok`; a quarter hex of margin keeps edge pieces on the board; #13 zoom buttons in a row; #15/#16/#17 board gaps, booster column 9 %, owned tiles ≥ 98, scoring 1 : 1, boosters 4 per row at BGA width, federation tokens 80; #18 tips are `HoverLayer` portals after 300 ms (the hidden source span stays for the phone zoom dock); #19 research and scoring boards eager; #20 shared 899 breakpoint; #21 phone map opens whole (zoom 1); #22 phone action stack fixed at the foot with its height reserved (`useDockHeight`); #23 phone chips in two columns; #24 tablet shows the shell rail (chips hide); #25 one faction board per row under 1880. Every board carries `data-fit-board` (my own faction board only) and is capped to the screen under the bar. #1–#5 were H0.

Not done: #14 `RoundStrip` (read-only round strip): the scoring tab already shows the round tiles; left for the visual QA.

---

# H5 brass: verdict

**PASS: 9/9 at all six sizes** (tutorial table; phone/tablet tabs map · hand · mat · players).

| 2560×1215 | 2560×1440 | 1920×1080 | 1440×900 | 768×1024 (4 tabs) | 390×844 (4 tabs) |
|---|---|---|---|---|---|
| 9 | 9 | 9 | 9 | 9 · 9 · 9 · 9 | 9 · 9 · 9 · 9 |

Rows (CODE-CHANGES H5): #6/#11 desktop bar in `BarSlot` as one non-wrapping row «نوبت شماست ⟂ اقدام n از m», the rule sentence behind an (i) `Tooltip`, costs / turn text / the other six actions give way by the bar's own width (`@container`, not a breakpoint, F5); the waiting bar too; the shortfall bar stays an in-flow card; #7 the chosen action's steps, targets, sources, Gloucester and sum are an «اقدام انتخاب‌شده» card in the map's left margin (no inner scroll); #8/#14/#15 map zone = [my mat overview | board 62 % of the column, square, capped to the screen under the sticky bar | era plate, zoom, link-cost card, action card]; new `LinkCostCard` (canal £3 · rail £5 + coal · two rails £15 + 2 coal + beer, current era lit, wild piles) and `MatOverview` (next tile per industry, «صفحهٔ کامل» opens the mat); #9 map first, hand row under it; #10 board tip = `HoverLayer` at the tip point (the in-board copy stays for touch); #12 target list never scrolls; #13 hand cards 160, wrapping; #16 phone zoom buttons are a row above the board; #17 phone board full width, cards 160, status texts wrap; #18 the check mark lets the tap through. #1–#5 were H0. The فا/EN toggle left the bar and lives in the player aid on desktop too (it was already there on phones).

---

# G1 group A (two-player board games): verdict

**PASS: every game 9/9 at all six sizes** (tutorial table, plus the bot table where the game has a bot). Evidence: `report-<slug>.json` per game.

| game | 2560×1215 | 2560×1440 | 1920×1080 | 1440×900 | 768×1024 | 390×844 |
|---|---|---|---|---|---|---|
| abalone | 9/9 | 9/9 | 9/9 | 9/9 | 9/9 | 9/9 |
| backgammon | 9/9 | 9/9 | 9/9 | 9/9 | 9/9 | 9/9 |
| checkers | 9/9 | 9/9 | 9/9 | 9/9 | 9/9 | 9/9 |
| go | 9/9 | 9/9 | 9/9 | 9/9 | 9/9 | 9/9 |
| hive | 9/9 | 9/9 | 9/9 | 9/9 | 9/9 | 9/9 |
| line-three | 9/9 | 9/9 | 9/9 | 9/9 | 9/9 | 9/9 |
| onitama | 9/9 | 9/9 | 9/9 | 9/9 | 9/9 | 9/9 |
| othello | 9/9 | 9/9 | 9/9 | 9/9 | 9/9 | 9/9 |
| quoridor | 9/9 | 9/9 | 9/9 | 9/9 | 9/9 | 9/9 |
| santorini | 9/9 | 9/9 | 9/9 | 9/9 | 9/9 | 9/9 |
| tak | 9/9 | 9/9 | 9/9 | 9/9 | 9/9 | 9/9 |

Rows (CODE-CHANGES §3 گروه الف): every game's turn text and controls in `BarSlot` (tutorials too), sides/counts/reserves as one `RailSlot` card, board `min(100%, max(<BGA px>, screen height × ratio))`, `--gf-b` caps gone. Per game: AB1–3, B2–5, CK1–4, GO1–3, HV1–3, LT1–2, ON1–3, OT1–2, QD1–3, SA1–4, TK1–3.

Shared (this stage): all group games join `BGA_LAYOUT` stage by stage (`FIT_GROUPS` in `renderers.tsx`); B1 ZoomBoard toolbar is a column at the board's left edge on BGA tables (`zoom.css`); on BGA tables `DockSlot` content goes into the top bar on desktop and stays inline on phones (`Table.tsx`; the shell dock is hidden there, so 33 group games would have lost their action buttons).

Skipped: asset rows (A0); BG6 needs cube-4…64 art that is not in the repo; ON4 needs the 9 card faces (not in the repo). Tak/line-three board caps leave room for the sticky bar when centred; line-three carries `data-fit-board`.

---

# G2 group B (dice and race games): verdict

**PASS: every game 9/9 at all six sizes** (tutorial table, plus the bot table where the game has a bot). Evidence: `report-<slug>.json` per game.

| game | 2560×1215 | 2560×1440 | 1920×1080 | 1440×900 | 768×1024 | 390×844 |
|---|---|---|---|---|---|---|
| amlak | 9/9 | 9/9 | 9/9 | 9/9 | 9/9 | 9/9 |
| battleship | 9/9 | 9/9 | 9/9 | 9/9 | 9/9 | 9/9 |
| camel-up | 9/9 | 9/9 | 9/9 | 9/9 | 9/9 | 9/9 |
| ludo | 9/9 | 9/9 | 9/9 | 9/9 | 9/9 | 9/9 |
| risk | 9/9 | 9/9 | 9/9 | 9/9 | 9/9 | 9/9 |
| snakes-ladders | 9/9 | 9/9 | 9/9 | 9/9 | 9/9 | 9/9 |
| yahtzee | 9/9 | 9/9 | 9/9 | 9/9 | 9/9 | 9/9 |

Rows (گروه ب): Ludo L1–L4, Snakes & Ladders S1–S6, Yahtzee Y1–Y4/Y6/Y7 (one score table, rule caption in `HoverLayer`), Battleship B1–B6 (one paper sheet), Camel Up C1–C6, Risk R1–R6 (cards), Amlak A1–A7. The turn sentence is back in the top bar (`BarSlot` + `TurnIndicator`) where the rows dropped it (GLOBAL-SPEC §0.5).

Fixes found by the run: the old phone «bleed» rules (`+24px` / `-12px`) pushed boards off screen now that the BGA shell is edge to edge (SH9); Yahtzee's sheet no longer scrolls, so its label column is no longer sticky; `data-fit-board` on Battleship (enemy chart, my chart while placing) and the Yahtzee dice table.

Open (leader): Y5 / R2 asked for 2 px gutters «or accept»; the shell's SH9 8 px stands. Skipped: asset rows; L5/L6 (optional); S7, R6 armies and A6 pawns (SVG pieces have no HTML trigger for `HoverLayer`).

---

# G3 group C1 (card games): verdict

**PASS: every game 9/9 at all six sizes** (tutorial table, plus the bot table where the game has a bot). Evidence: `report-<slug>.json` per game.

| game | 2560×1215 | 2560×1440 | 1920×1080 | 1440×900 | 768×1024 | 390×844 |
|---|---|---|---|---|---|---|
| bohnanza | 9/9 | 9/9 | 9/9 | 9/9 | 9/9 | 9/9 |
| cockroach-poker | 9/9 | 9/9 | 9/9 | 9/9 | 9/9 | 9/9 |
| coup | 9/9 | 9/9 | 9/9 | 9/9 | 9/9 | 9/9 |
| crew-deep-sea | 9/9 | 9/9 | 9/9 | 9/9 | 9/9 | 9/9 |
| for-sale | 9/9 | 9/9 | 9/9 | 9/9 | 9/9 | 9/9 |
| hanabi | 9/9 | 9/9 | 9/9 | 9/9 | 9/9 | 9/9 |
| high-society | 9/9 | 9/9 | 9/9 | 9/9 | 9/9 | 9/9 |
| jaipur | 9/9 | 9/9 | 9/9 | 9/9 | 9/9 | 9/9 |
| lost-cities | 9/9 | 9/9 | 9/9 | 9/9 | 9/9 | 9/9 |
| love-letter | 9/9 | 9/9 | 9/9 | 9/9 | 9/9 | 9/9 |
| no-thanks | 9/9 | 9/9 | 9/9 | 9/9 | 9/9 | 9/9 |

Rows (گروه ج۱): bohnanza B1–B7, cockroach-poker C1–C7, coup C1–C7, for-sale F1–F6, hanabi H1–H10 (H5 partly, H8 touch sheet not built), high-society H1–H6, jaipur J1–J4/J6–J9, lost-cities L1–L7, love-letter LL1–LL8 (LL4 partly), no-thanks N1–N7; every game has a `HoverLayer` card preview; the hint `RailSlot` renders in the BGA table too (`useInBar`). crew-deep-sea renders the-crew's table (its rows land with G4).

Fixes found by the run: `data-fit-board` on each game's play area (the `board` of its design config); Lost Cities' audited board is the pile row, as its REPORT says; Hanabi's top card fills its stack on phones.

Pending decisions (engine state, not layout): Jaipur J5 discard pile and Love Letter LL4 set-aside flag need new view fields in `rules.ts`; not done. Skipped: asset rows; SH16 (open the tab with the expected action) is shell-side.

---

# G4 group C2 (card games): verdict

**PASS: every game 9/9 at all six sizes** (tutorial table, plus the bot table where the game has a bot). Evidence: `report-<slug>.json` per game.

| game | 2560×1215 | 2560×1440 | 1920×1080 | 1440×900 | 768×1024 | 390×844 |
|---|---|---|---|---|---|---|
| point-salad | 9/9 | 9/9 | 9/9 | 9/9 | 9/9 | 9/9 |
| scout | 9/9 | 9/9 | 9/9 | 9/9 | 9/9 | 9/9 |
| sea-salt-paper | 9/9 | 9/9 | 9/9 | 9/9 | 9/9 | 9/9 |
| sealed-bids | 9/9 | 9/9 | 9/9 | 9/9 | 9/9 | 9/9 |
| set | 9/9 | 9/9 | 9/9 | 9/9 | 9/9 | 9/9 |
| six-nimmt | 9/9 | 9/9 | 9/9 | 9/9 | 9/9 | 9/9 |
| skull | 9/9 | 9/9 | 9/9 | 9/9 | 9/9 | 9/9 |
| sushi-go | 9/9 | 9/9 | 9/9 | 9/9 | 9/9 | 9/9 |
| the-crew | 9/9 | 9/9 | 9/9 | 9/9 | 9/9 | 9/9 |
| the-mind | 9/9 | 9/9 | 9/9 | 9/9 | 9/9 | 9/9 |
| uno | 9/9 | 9/9 | 9/9 | 9/9 | 9/9 | 9/9 |

Rows (گروه ج۲): point-salad P1–P6, scout P1–P9 (opponent back and «starter» skipped), sea-salt-paper P1–P7, sealed-bids S1–S7, set T1–T6, six-nimmt P1–P7, skull K1–K8, sushi-go P1–P7 (P4b optional and fridge art skipped), the-crew P1–P7 (also drives crew-deep-sea), the-mind M1–M7, uno P1–P7; `HoverLayer` previews everywhere; `DockSlot` content moved to `BarSlot`.

Fixes found by the run: two CSS files had an unclosed `@media` (the whole app failed to load); `data-fit-board` on each play area (sealed-bids: the plaque band). `e2e/fit-audit.js` honours `[data-overlap-ok]` like `[data-badge]`: Point Salad's veggie piles cascade by design.

Missing art (not drawn): scout opponent hand back, sushi-go fridge, the-crew card back (a token-coloured box stands in).

---

# G5 group D1 (medium/heavy games): verdict

**PASS: every game 9/9 at all six sizes** (tutorial table, plus the bot table where the game has a bot). Evidence: `report-<slug>.json` per game.

| game | 2560×1215 | 2560×1440 | 1920×1080 | 1440×900 | 768×1024 | 390×844 |
|---|---|---|---|---|---|---|
| azul | 9/9 | 9/9 | 9/9 | 9/9 | 9/9 | 9/9 |
| carcassonne | 9/9 | 9/9 | 9/9 | 9/9 | 9/9 | 9/9 |
| catan | 9/9 | 9/9 | 9/9 | 9/9 | 9/9 | 9/9 |
| century | 9/9 | 9/9 | 9/9 | 9/9 | 9/9 | 9/9 |
| citadels | 9/9 | 9/9 | 9/9 | 9/9 | 9/9 | 9/9 |
| cryptid | 9/9 | 9/9 | 9/9 | 9/9 | 9/9 | 9/9 |
| dice-throne | 9/9 | 9/9 | 9/9 | 9/9 | 9/9 | 9/9 |
| dominion | 9/9 | 9/9 | 9/9 | 9/9 | 9/9 | 9/9 |
| el-dorado | 9/9 | 9/9 | 9/9 | 9/9 | 9/9 | 9/9 |
| heat | 9/9 | 9/9 | 9/9 | 9/9 | 9/9 | 9/9 |
| king-of-tokyo | 9/9 | 9/9 | 9/9 | 9/9 | 9/9 | 9/9 |

Rows (گروه د۱): azul, carcassonne (label «سرباز» → «پیاده» only; the 7-meeple row needs HUD data), catan C2–C5/C5b/C9, century, citadels, cryptid, dice-throne (roll/pass/defend stay in `DockSlot`, now in the top bar via the shell), dominion, el-dorado, heat (gear buttons and mat art skipped), king-of-tokyo; status in `BarSlot`, duplicate player lists and logs dropped in the BGA table.

Fixes found by the run: `data-fit-board` on my own board / the play area (azul, carcassonne map box, century market, citadels track, dominion supply, el-dorado map, king-of-tokyo arena, dice-throne my board); heat track and cryptid map capped to the screen under the sticky bar.

Skipped: card-face and map art rows (A0); cryptid ZoomBoard toolbar order (shared component).

---

# G6 group D2 (medium/heavy games): verdict

**PASS: every game 9/9 at all six sizes** (tutorial table, plus the bot table where the game has a bot). Evidence: `report-<slug>.json` per game.

| game | 2560×1215 | 2560×1440 | 1920×1080 | 1440×900 | 768×1024 | 390×844 |
|---|---|---|---|---|---|---|
| kingdomino | 9/9 | 9/9 | 9/9 | 9/9 | 9/9 | 9/9 |
| machi-koro | 9/9 | 9/9 | 9/9 | 9/9 | 9/9 | 9/9 |
| patchwork | 9/9 | 9/9 | 9/9 | 9/9 | 9/9 | 9/9 |
| race-galaxy | 9/9 | 9/9 | 9/9 | 9/9 | 9/9 | 9/9 |
| res-arcana | 9/9 | 9/9 | 9/9 | 9/9 | 9/9 | 9/9 |
| space-base | 9/9 | 9/9 | 9/9 | 9/9 | 9/9 | 9/9 |
| splendor | 9/9 | 9/9 | 9/9 | 9/9 | 9/9 | 9/9 |
| star-realms | 9/9 | 9/9 | 9/9 | 9/9 | 9/9 | 9/9 |
| ticket-to-ride | 9/9 | 9/9 | 9/9 | 9/9 | 9/9 | 9/9 |
| unmatched | 9/9 | 9/9 | 9/9 | 9/9 | 9/9 | 9/9 |
| wonders-duel | 9/9 | 9/9 | 9/9 | 9/9 | 9/9 | 9/9 |

Rows (گروه د۲): kingdomino P1–P6, machi-koro P1–P6, patchwork P1–P6, race-galaxy P1–P6, res-arcana P1–P3/P5/P6 (P4 partly), space-base P1–P8, splendor P1–P6, star-realms P1–P6, ticket-to-ride P1–P7, unmatched P1–P5/P7 (P6 for hand and discard cards), wonders-duel P1–P7; `HoverLayer` previews.

Fixes found by the run: `data-fit-board` on my board / the market (kingdomino my kingdom, race-galaxy my empire, space-base my bays only, and the rest per their config); ticket-to-ride map height clears the sticky bar.

Skipped: asset rows (A0); ticket-to-ride P8 (`zoom.tsx` MIN, optional).
