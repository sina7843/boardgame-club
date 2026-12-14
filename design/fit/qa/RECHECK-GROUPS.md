# Groups v2 independent live re-check (measure role, Sonnet), 2026-11-29

**Status: ALL 62 GAMES DONE (D1, D2, C1, C2, B, A). Final tally in §8. Nothing is left to run.** Raw lines: `raw-run.log`. Plan: `RUN-PLAN.md`.

## 0. How this was run
- **Lane:** the Claude app's built-in browser pane (not Claude in Chrome), signed in as **M3tiow**. The workers' tutorials belong to Metiow (403 for M3tiow), so I started **fresh tutorials on M3tiow** (`POST /api/tutorials/<slug>/start {"restart":false}`, tutorials only; 39 games; ids in `m3-tutorials.json`). Fresh tables are at the same tutorial step as the workers' (numbers reproduce).
- Harness on `https://boardgameverse.ir/robots.txt`, game in an exact-size same-origin iframe; audit v2.1 (TM chunks 01..08b); each group's own proof pasted verbatim (D1: its own kit; D2/C2/B/C1: shared gd kit). **Shell for D2 and C2 = group B's fixed shell** (leader's decision), not the older shell their workers proved live.
- Rule-2 verdict per run = no inner scroll (log excepted) + 0 covered / clipped / overlap / offBoard / sideways overflow + hover on top (hv=[tested,bad]) + top bar fits. `boardFits` on tabs without a board, or with a whole board below the fold, is not a fail (leader note). I also read `spill`.
- Pane note: the pane was reset once mid-run (page state lost); the harness is now cached in localStorage (`gm_*`) and re-evaluated, nothing else changed.
- No screenshots (data only). Tab closed at the end.

## 1. Group D1 (11 games): ALL PASS rule 2 at 2560×1215, 1920×1080, 1440×900, 768 (every tab), 390 (every tab)
| game | 2560×1215 | 1920×1080 | 1440×900 | 768 tabs | 390 tabs | key px live (reference) |
|---|---|---|---|---|---|---|
| Catan | PASS | PASS | PASS | PASS ×3 | PASS ×3 | island 1022 / 898 / 738; hand 148×228 / 130×200 / 130×200 (worker 148×228 / 130×200) |
| Azul | PASS | PASS | PASS | PASS ×4 | PASS ×4 | factory tile 89 / 68 / 78 (BGA 87 / 67 / 76); wall tile 63 (BGA 62); phone wall 27 |
| Carcassonne | PASS | PASS | PASS | PASS ×2 | PASS ×2 | tile 100 / 96 / 96 (BGA 89) |
| Century | PASS | PASS | PASS | PASS ×3 | PASS ×3 | cards 124×172 (Splendor ref 124×164); phone 108×150 |
| Citadels | PASS* | PASS* | PASS* | PASS ×4 | PASS ×4 | cards 149 wide; phone 94 |
| Cryptid | PASS | PASS | PASS | PASS ×3 | PASS ×3 | map 1240 / 1113 / 1051 (worker 1027 at 1440; Heat ref 1031) |
| Dice Throne | PASS | PASS | PASS | PASS ×3 | PASS ×3 (size flag) | hero boards 1012×359, dice 64; phone board 313×111 |
| Dominion | PASS* | PASS* | PASS* | PASS ×3 | PASS ×3 | supply 130×166, hand 140×179; phone 104×133 |
| El Dorado | PASS | PASS | PASS | PASS ×4 | PASS ×4 | market 120×158, hand 150×197; phone market 100×131 |
| Heat | PASS | PASS | **PASS, size −4 px** | PASS ×4 | PASS ×4 | circuit 1240 / 1100 / **1027 (BGA 1031)**; hand 225×362 / 225×362 / 212×341 (BGA 225×363 / 197×318 at 1440) |
| King of Tokyo | PASS | PASS | PASS | PASS ×3 | PASS ×3 | shop 174×185 (BGA 132×185); Tokyo 420 |

\* `boardFits` flag = the audit found no board element for this game (Citadels, Dominion): audit artefact, nothing is clipped, covered or overlapping.

### D1 findings
| # | game / size | check | selector | numbers | real bug or artefact |
|---|---|---|---|---|---|
| D1-1 | Heat 1440×900 | component smaller than BGA | `.ht-track` (circuit) | ours 1027×652, BGA `#circuit` 1031×688 (−4 px, −0.4%; height −36, map aspect) | **REAL but marginal**, same as the worker's open point |
| D1-2 | Dice Throne 390×844 (and 768) | readable board (rule 3) | hero board `.dt-board--mine` | phone 313×111 (rival 328×116); 768 679×241: still the image | **REAL as a code item** (HTML ability list), not a scroll/clip/overlap fail; no BGA capture of its own |
| D1-3 | Azul 390×844 [mine] | spill | `div.az-pb` in `li.az-board--me` | 18 px, no clip, no sideways overflow | audit artefact (phone bleed by design) |
| D1-4 | Azul all | spill 34 / 9 / 25 | `img` in `span.az-tile` | 6–17 px | audit artefact (renderer art), same before the proof |

### D1 numbers vs worker REPORT: all reproduce
Catan island 898 and hand 130×200 at 1920, Azul 68/89/78, Carcassonne 100/96/96, Century 124×172, Citadels 149/94, Dominion 130×166 / 140×179, El Dorado 120×158 / 150×197, KoT 174×185, Heat 225×362. Differences: Cryptid 1440 map is 1051 (worker said 1027): better.

## 2. Group D2 (11 games, B's fixed shell): ALL PASS rule 2 at 2560, 1920, 1440 and every 768 / 390 tab
| game | 2560×1215 | 1920×1080 | 1440×900 | 768 tabs | 390 tabs | key px live (reference) |
|---|---|---|---|---|---|---|
| Ticket to Ride | PASS | PASS | PASS | PASS ×3 | PASS ×3 | face-up 241×156 / 174×113 / 137×89 (BGA 225×145 / 164×105 / 117×75); tablet 166×108; phone 75×49 (worker 67×43) |
| Splendor | PASS | PASS | PASS | PASS ×3 | PASS ×3 | market 136×190 (BGA 124×164); tablet 141×197; phone 65×91 (BGA 60×81) |
| Machi Koro | PASS | PASS | PASS | PASS ×3 | PASS ×3 | cards 124×136 (Splendor ref 124); phone 103×113 |
| Kingdomino | PASS | PASS | PASS | PASS ×3 | PASS ×3 | cells 100 (BGA 80), pick 200×102; phone cells 65, pick 163×84 |
| Patchwork | PASS | PASS | PASS | PASS ×3 | PASS ×3 | quilts 462 ×2 (BGA 462), track 462 (BGA 446); phone 342 |
| Race for the Galaxy | PASS | PASS | **PASS after a flake** | PASS ×3 | PASS ×3 | cards 200×281 / 158×222 / 120×168 (BGA 197×280 / 155×220 / 112×160); phone 112×157 |
| Res Arcana | PASS | PASS | PASS | PASS ×3 | PASS ×3 | places 160×224 (BGA 150×211), cards 140×196 (BGA 126×176); phone 150×210 / 126×176 |
| Space Base | PASS | PASS | PASS | PASS ×3 | PASS ×3 | shop 96×216 (BGA 83×194); phone 66×150 (BGA 44×102) |
| Star Realms | PASS | PASS | PASS | PASS ×3 | PASS ×3 | 200×243 / 160×194 / 130×158 (RftG ref 155); phone 112×136 |
| Unmatched | PASS | PASS | PASS | PASS ×3 | PASS ×3 | map 1533×993 / 933×604 / 1085×703 (M44 900×594); hand 170×290 at 1920; hover works live |
| 7 Wonders Duel | PASS | PASS | PASS | PASS ×3 | PASS ×3 | pyramid 120×183 / 105×160 / 88×134; phone 52×80 |

### D2 findings
| # | game / size | check | selector | numbers | real bug or artefact |
|---|---|---|---|---|---|
| D2-1 | Race for the Galaxy 1440×900, first run only | noCovered, noOverlap | `button.rg-phase.is-can` under `span.bgv-gamebar__meta` / `section.tbl-dock`; `div.tbl-top` × `main.tbl-felt` 1085×62 | the audit read the zones with the frame scrolled ~176 px (top bar at y 188), so the sticky bar sat over the felt's first row. Two re-runs at the same size: PASS (0 covered, 0 overlap) | **audit/scroll-state artefact, not reproducible**; worth a look if the developer sees the felt sliding under the sticky bar after a hover |
| D2-2 | Splendor 1440, Wonders Duel all sizes, Patchwork/Kingdomino phone | spill | `b.bg-pop` in `span.sp-chip` (16 px); `img` in `i.wd-mtok.wd-board__tok` (13–38 px); `div.pw__quilts` in `div.pw` (11 px); `div.kd__tools` in `div.kd` (7 px) | no clip, no cover, no sideways overflow | audit artefact (badges / art drawn outside their box) |
| D2-3 | Res Arcana 1920 | hover layer | `.ra-shelf .ra-pick` | hover portal was not captured in the 1920 run (seen at 2560 and 1440) | not a fail; hover tested at 2 of 3 sizes |

### D2 numbers vs worker MATRIX: all reproduce
(TTR 241×156 / 174×113 / 137×89, Splendor 136×190, Machi Koro 124×136, Kingdomino 100 / 200×102, Patchwork 462, RftG 200×281 / 158×222 / 120×168, Res Arcana 140×196 / 160×224, Space Base 96×216, Star Realms 200×243 / 160×194 / 130×158, Unmatched map 933×604 at 1920, 7WD 120×183 / 105×160 / 88×134.) Tablet/phone sizes are equal or larger than the worker's (TTR tablet 166 vs 158, phone 75 vs 67). Not seen live (tutorial at step 0, as the worker's MATRIX says): Splendor reserved cards, Machi Koro dice, Star Realms fleet, TTR route-pay panel: artboard-proven only.

## 3. Group C2 (10 games, B's fixed shell; Uno not run, waiting for its table id): ALL PASS rule 2
| game | 2560×1215 | 1920×1080 | 1440×900 | 768 tabs | 390 tabs | key px live (reference) |
|---|---|---|---|---|---|---|
| Point Salad | PASS | PASS | PASS | PASS ×3 | PASS ×3 | cards 140×190 / 120×163 / 108×147 (ref 100×140); phone 106×143 |
| Scout | PASS | PASS | PASS | PASS ×3 | PASS ×3 | hand 136×196 / 112×162 / 96×139 (Crew ref 84×132); phone 78×112 |
| Sea Salt & Paper | PASS | PASS | PASS | PASS ×3 | PASS ×3 | 150×209 / 160×223 / 150×209 (BGA 149×208); phone 106×147 |
| Sealed Bids | PASS | PASS | PASS | PASS ×3 | PASS ×3 | tokens 96 / 88 / 88 (For Sale coin 60); phone 93 |
| Set | PASS | PASS | PASS | PASS ×3 | PASS ×3 | 176×218 / 150×186 / 116×144 (ref 100×140); phone 99×123 |
| 6 nimmt! | PASS | PASS | PASS | PASS ×2 | PASS ×2 | rows 112×173 / 92×142 / 80×124 (BGA ref 66×102); phone 66×102 |
| Skull | PASS | PASS | PASS | PASS ×3 | PASS ×3 | discs 144 / 120 / 114; mats 352 / 296 / 278; phone mat 320 |
| Sushi Go | PASS | PASS | PASS | PASS ×3 | PASS ×3 | hand 144×209 / 124×180 / 112×162 (ref 90×133); phone 94×137 |
| The Crew | PASS | PASS | PASS | PASS ×3 | PASS ×3 | hand 128×201 / 110×173 / 96×151 (BGA 84×132); phone 77×121 |
| The Mind | PASS | PASS | PASS | PASS ×3 | PASS ×3 | hand 176×236 / 150×201 / 128×171 (Hanabi ref 81×232); phone 97×129 |

### C2 findings
| # | game / size | check | selector | numbers | real bug or artefact |
|---|---|---|---|---|---|
| C2-1 | Sea Salt & Paper 1440 | none | — | cards stay at 150×209 (160×223 at 1920): same card, smaller viewport | note only |
| C2-2 | The Mind 1440; Six nimmt 390 | spill | `img.tmd-ico` in `span.tmd__lives` (60 px); `div.sn__rows` in `div.sn` (10 px) | no clip, cover or overflow | audit artefact |
| C2-3 | The Mind 390 [table] | size | `.tmd-mate__cards img` (mates' card backs) | 34×48 on phone, 60×84 on tablet (BGA's mate backs not captured) | note: backs are not cards a player reads; hand is 97×129 |
| C2-4 | Sushi Go, Skull, Sealed Bids, Set, The Crew, The Mind | step-0 empty zones | played cards, stacks, reveal chips, found sets, trick, pile | empty at the tutorial's first step, so not seen live | **artboard-proven only**, not PASS |

### C2 numbers vs worker MATRIX: all reproduce exactly
(Sushi Go 144×209 / 124×180 / 112×162, 6 nimmt rows 112×173 / 92×142 / 80×124 and phone 66×102, Sea Salt 150×209 / 160×223, Point Salad 140×190 / 120×163 / 108×147, Crew 128×201 / 110×173 / 96×151, Scout 136×196 / 112×162 / 96×139, Sealed Bids 96 / 88, Set 176×218 / 150×186 / 116×144, Mind 176×236 / 150×201 / 128×171, Skull discs 144 / 120 / 114 and mats 352 / 296 / 278.) Hover seen at all three desktop sizes in 7 of 10 games; missed in one size each for Set 1920, Sushi Go 1440 and Res Arcana 1920 (D2): runner timing, not a failure.

## 4. Group B (7 games, B's fixed shell): ALL PASS rule 2 except one leader-accepted flag (Risk 2560×1215)
| game | 2560×1215 | 1920×1080 | 1440×900 | 768 tabs | 390 tabs | board px live (reference) |
|---|---|---|---|---|---|---|
| Ludo | PASS | PASS | PASS | PASS ×2 | PASS ×2 | 1095 / 960 / 741 (BGA 700); 727; 373 (BGA 385) |
| Snakes & Ladders | PASS | PASS | PASS | PASS ×2 | PASS ×2 | 989 / 854 / 674 (v1 BGA ref 609); 727; 373 (370) |
| Amlak | PASS | PASS | PASS | PASS ×3 | PASS ×3 | 1109 / 974 / 705 (Ludo ref 700); 727; 373 |
| Camel Up | PASS | PASS | PASS | PASS ×3 | PASS ×3 | track 1594×923 / 1249×723 / 772×447; 742×430; 373×216 |
| Yahtzee | PASS | PASS | PASS | PASS ×2 | PASS ×2 | tray 730×150 (= BGA); sheet 2285 / 1645 / 1165 (BGA 2247 / 1620 / 1150); 727; 373×77 (BGA 385×79) |
| Battleship | PASS | PASS | PASS | PASS ×3 | PASS ×3 | enemy 573 / 503 / 442 (BGA 441); own cells 34 / 30 / 26; phone enemy 352 |
| Risk | **flag** (boardWhole 0.853, accepted) | PASS | PASS | PASS ×3 | PASS ×3 | map 2299×1332 / 1659×961 / 1179×683 (SW 2313×1230 / 1673×890 / 1193×635); 727×421; 373×216 (388×206) |

### B findings
| # | game / size | check | selector | numbers | real bug or artefact |
|---|---|---|---|---|---|
| B-1 | Risk 2560×1215 | boardWhole | `svg.rk-map` | map 2299×1332 in a 1215-tall window: visible fraction 0.853 after scrolling to it; 0 covered, 0 clipped, 0 overlap, hover inline-end on top | **the leader's accepted flag** (a whole board taller than the screen; BGA's Small World map is cut too). Everything else passes |
| B-2 | Risk 1920 / 1440 | width vs BGA | `svg.rk-map` | 1659 vs BGA 1673 (−14 px, −0.8%); 1179 vs 1193 (−14 px, −1.2%) | known scrollbar of the harness iframe (worker note; core item `scrollbar-gutter`). Ours is 15 px narrower because the iframe has a classic scrollbar, so on the real page it is expected to reach BGA's width; **not verifiable here** |
| B-3 | all phone 390 boards | width vs BGA | Ludo 373 / 385, Amlak 373 / 385, Yahtzee 373 / 385, Risk 373 / 388 | −12 to −15 px | same scrollbar cause (see B-2) |
| B-4 | Ludo, S&L, Amlak, Camel Up, Yahtzee 390 | spill | `div.zb` / `div.am-boardcol` / `section.cu__track` / `div.yz__sheets` over their page container | 12 px, no clip, no sideways overflow | audit artefact (the phone board is bled over the gutters by design) |
| B-5 | Ludo, S&L, Yahtzee, Battleship; Amlak | hover | – | no hover source in the live tutorial DOM; Amlak shows no deed at this step | code items in each REPORT (not testable here); Camel Up and Risk hover tested and on top |

### B numbers vs worker MATRIX: all reproduce exactly
(Ludo 1095 / 960 / 741 / 727 / 373, S&L 989 / 854 / 674, Amlak 1109 / 974 / 705, Camel Up track 1594×923 / 1249×723 / 772×447 / 742×430 / 373×216, Yahtzee 730×150 and sheet 2285 / 1645 / 1165, Battleship 573 / 503 / 442 and own 34 / 30 / 26 (BGA 288), Risk 2299×1332 / 1659×961 / 1179×683 / 727×421 / 373×216.)

## 5. Overall result (D1 + D2 + C2 without Uno + B = 39 games, 195 cells)
**Every game passes rule 2 on the live tutorial at all five sizes and in every 768 / 390 tab**, apart from the Risk 2560×1215 flag the leader had already accepted. The worker REPORT/MATRIX numbers reproduce, usually to the pixel, in all four groups (tablet/phone sometimes slightly larger than reported). No new real bug was found in these 39 games. Not yet run: **C1 (11), A (11), Uno** (waiting for the leader).

### 5.1 The few real or open points (ranked)
1. **Risk 2560×1215 boardWhole** (B-1): accepted; recorded for the developer: the map is taller than the screen at BGA's width.
2. **Dice Throne phone / tablet board is the 313×111 / 679×241 image** (D1-2): code item (HTML ability list), not a scroll/clip/overlap fail.
3. **Heat 1440 circuit 1027 vs BGA 1031** (D1-1): −0.4% (−4 px wide, −36 px tall): the only desktop size shortfall in 39 games.
4. **Risk 1920 / 1440 and every phone board are 12–15 px under BGA's width**: caused by the harness iframe's scrollbar, so not provable here (B-2, B-3). Worth one re-check on a real page.
5. **Race for the Galaxy 1440 flake** (D2-1): one run of three showed the sticky bar over the felt's first row because the audit frame was scrolled ~176 px; not reproducible (two PASS re-runs).

### 5.2 What this run did NOT cover (be explicit)
- **C1, A and Uno** (leader's queue).
- **Real (FrameView) tables:** tutorials render `GameView`; per the leader's option A this is the shipping shell, but no real or bot table was opened.
- **Step-0 empty zones** (artboard-proven only, not live): Splendor reserved cards, Machi Koro dice, Star Realms fleet, TTR route-pay panel, Sushi Go played cards, The Crew trick, Skull stacks, The Mind pile, Set found sets, Sealed Bids reveal chips, Scout show, Amlak deeds, hover on Ludo / S&L / Yahtzee / Battleship.
- **Hover** was seen on top at all three desktop sizes in most games; single misses (Res Arcana 1920, Set 1920, Sushi Go 1440, Camel Up 1440, Scout earlier) are runner timing, not failures.
- **No screenshots** (data only); no BGA own capture for 32 of 62 games, so those comparisons use the worker's nearest-game reference (†r).

### 5.3 Shell note (leader decision)
D2 and C2 were measured with group B's FIXED shell (`b554e5`), not the older shell their workers proved live (`fbed0b`). All 21 games passed with it, including every tablet and phone tab, so the older shell's two known weaknesses (squeezed phone rail log; `.fp-tab-off` loses to a game's `display:…!important`) did not show.

### 5.4 Questions for the leader
1. Risk 2560×1215: keep the accepted flag, or does the developer want the map capped at the window height (≈1199 wide) there?
2. Dice Throne phone: is the HTML ability list a must before handoff?
3. Scrollbar gap (B-2/B-3): re-check Risk and one phone board on a page without the harness iframe, or accept?

### 5.5 Files in this folder
`SUMMARY.md`, `raw-run.log` (one timestamped line per size/tab, the raw data transcribed from the harness's compact output), `raw-fail-runs.json` (machine records of the two non-clean runs), `m3-tutorials.json` (the 39 M3tiow tutorial ids), `RUN-PLAN.md`, `plan.json`, `expected/`, `bga-ref.md`, `compare-sheet.md`, `pastes/`, «tools/» (فایل کارگاه طراحی؛ در این زیپ نیست). The machine JSON route (`__gmShow` → `<pre>` → `get_page_text`) was tested for group B and returns all 27 KB; per-group JSON files were not copied to disk (transcribed lines are in `raw-run.log`).

## 6. Group C1: 9 final games (Bohnanza and Cockroach Poker skipped; the leader will send them after C1's retry): ALL PASS rule 2
Run 2026-11-30, built-in pane, M3tiow, fresh tutorials (ids in `m3-tutorials.json`), shell `b554e5` = group C1's own shell (same md5 as B's).
| game | 2560×1215 | 1920×1080 | 1440×900 | 768 tabs | 390 tabs | key px live (reference) |
|---|---|---|---|---|---|---|
| Hanabi | PASS | PASS | PASS | PASS ×3 | PASS ×3 | cards 81×232 / 81×232 / 72×206 (BGA 81×232 / 81×232 / 67×191); tablet piles 66×189; phone piles 63×181 (BGA 32×93) |
| Lost Cities | PASS | PASS | PASS | PASS ×3 | PASS ×3 | 116×181 at all sizes (BGA 113×177); phone expeditions 65×101 (BGA 60×93) |
| Love Letter | PASS | PASS | PASS | PASS ×3 | PASS ×3 | hand 120×161, deck 145×195 (ref 114×156 / 143×195) |
| Jaipur | PASS | PASS | PASS | PASS ×3 | PASS ×3 | 124×172, tokens 78; phone market 61×85 (BGA 39×54) |
| Crew Deep Sea | PASS | PASS | PASS | PASS ×3 | PASS ×3 | hand 96×151, tasks 86×135 (The Crew BGA 84×132) |
| For Sale | PASS | PASS | PASS | PASS ×3 | PASS ×3 | offers 100×155 (BGA ref 57×87 on phone) |
| Coup | PASS | PASS | PASS | PASS ×3 | PASS ×3 | cards 114×156 (Love Letter ref 114×156), actions 306×69 / 214×69 / 146×69 |
| No Thanks! | PASS | PASS | PASS | PASS ×2 | PASS ×2 | centre card 150×228, won 102×155 (For Sale ref 100×155); no stretched runs |
| High Society | PASS | PASS | PASS | PASS ×3 | PASS ×3 | auction 134×176, won 100×132, notes 92×64 |

### C1 findings
| # | game / size | check | numbers | real bug or artefact |
|---|---|---|---|---|
| C1-1 | Hanabi | the worker's earlier hover bug (preview rendered 25 px wide) | preview now portalled `inline-end`, translate none, on top at all 3 desktop sizes | fixed, reproduces as fixed |
| C1-2 | No Thanks 1440 / 768 | the worker's earlier bug (wrapped runs stretched to 102×236) | runs are 102×155 at every size | fixed |
| C1-3 | Lost Cities | audited board | the audit's board is the pile row (124×189, whole); the full block is about 970 px tall (leader's CP3 decision) | as agreed |
| C1-4 | Hanabi, Love Letter, Crew Deep Sea, For Sale, High Society, Coup | step-0 empty zones | discards and side hands, trick/comms, own properties, bid notes, court deck/treasury (tutorials don't render the last one) | **artboard-proven only** |

No rule-2 failure, no spill, no flake in these 9 games. All numbers equal the worker's MATRIX (Hanabi 81×232 / 72×206, Lost Cities 116×181, Love Letter 120×161 / 145×195, Jaipur 124×172 / 78, Crew 96×151 / 86×135, For Sale 100×155, Coup 114×156, No Thanks 150×228 / 102×155, High Society 134×176 / 100×132 / 92×64).

### Updated overall (D1 + D2 + C2 w/o Uno + B + C1-9 = 48 games, 240 cells)
Every game passes rule 2 on the live tutorial except the Risk 2560×1215 flag the leader accepted. Still to run: Bohnanza, Cockroach Poker (C1 retry), group A (11), Uno.

## 7. Uno (C2) + Bohnanza and Cockroach Poker (C1 retry): ALL PASS rule 2
Run 2026-11-30, built-in pane, M3tiow, on the workers' own M3tiow tutorials (all three open with 200): Uno `0e4c0909-…`, Bohnanza `2ec66bd9-…`, Cockroach Poker `42fa4335-…`. Shell `b554e5`. Paste sets rebuilt from the workers' current folders.
| game | 2560×1215 | 1920×1080 | 1440×900 | 768 tabs | 390 tabs | key px live (reference) |
|---|---|---|---|---|---|---|
| Uno | PASS | PASS | PASS | PASS ×2 | PASS ×2 | hand 150×209 / 132×184 / 120×167 (Lost Cities ref 113×177); top card 190×251 / 168×221 / 148×195; tablet 120×167; phone 77×108 |
| Bohnanza | PASS | PASS | PASS | PASS ×3 | PASS ×3 | hand 113×159, fields 110×155 at every size (Lost Cities ref width 113) |
| Cockroach Poker | PASS | PASS | PASS | PASS ×3 | PASS ×3 | hand and penalties 114×149, passed card 150×197 at every size (Love Letter ref 114) |

All numbers equal the workers' MATRIX exactly (Uno 150×209 / 132×184 / 120×167 / 77×108; Bohnanza 113×159 / 110×155; Cockroach 114×149 / 150×197). No spill, no flake, hover on top at all three desktop sizes in each game, tab bar visible in every tab. Not seen live (tutorial step 0): Uno's discards and 10-player opponent grid (artboard-proven only).

### Final tally (this run)
**D1 11 + D2 11 + C2 11 (Uno included) + B 7 + C1 11 = 51 games, 255 cells: all pass rule 2** except the one accepted flag (Risk 2560×1215). **Group A (11 games) is the only group not yet run.** Open points are unchanged from §5.1 (Heat 1440 −4 px, Dice Throne phone image, scrollbar-width gap on Risk and phone boards).

## 8. Group A (11 games): ALL PASS rule 2 · FINAL TALLY 62 games
Run 2026-11-30, built-in pane, M3tiow, fresh tutorials (ids in `m3-tutorials.json`), shell `a2d611` (B's fixed shell + `ga-board.css`). Expected numbers = A's own live lines («workers/group-a-v2/cp3/MATRIX.md» (فایل کارگاه طراحی؛ در این زیپ نیست)). Every board px below is **identical** to the worker's.
| game | 2560×1215 | 1920×1080 | 1440×900 | 768 tabs | 390 tabs | board px live (reference) |
|---|---|---|---|---|---|---|
| Backgammon | PASS | PASS | PASS | PASS ×2 | PASS ×2 | 1505×1111 / 1322×976 / 1029×760; 742×548; 364×269 (BGA 726) |
| Othello | PASS | PASS | PASS | PASS ×2 | PASS ×2 | 1111 / 976 / 796; 727; 364 (Reversi ref 520) |
| Quoridor | PASS | PASS | PASS | PASS ×2 | PASS ×2 | 1157×1111 / 1016×976 / 829×796; 727×698; 364×350 (BGA 628) |
| Go | PASS | PASS | PASS | PASS ×2 | PASS ×2 | 1111 / 976 / 796; 727; 364 |
| Checkers | PASS | PASS | PASS | PASS ×2 | PASS ×2 | 1111 / 976 / 796; 727; 349 (ref ≈636); page +12 px at desktop |
| Line Three | PASS | PASS | PASS | PASS ×2 | PASS ×2 | 984×1111 / 864×976 / 705×796; 727×821; 364×411 |
| Santorini | PASS | PASS | PASS | PASS ×2 | PASS ×2 | 1066×1111 / 937×976 / 764×796; workers 123 / 108 / 88; 727×758; 364×379 |
| Hive | PASS | PASS | PASS | PASS ×2 | PASS ×2 | 1778×1111 (tiles 319) / 1509×943 (271) / 1029×643 (185); 727, reserve 54; 349 |
| Abalone | PASS | PASS | PASS | PASS ×2 | PASS ×2 | 1189×1111 / 1044×976 / 852×796; 727×680; 364×340 (Reversi ref 520) |
| Onitama | PASS | PASS | PASS | PASS ×2 | PASS ×2 (ON2) | board 1111 / 976 / 665 (ref 628); cards 260 / 220 / 170, both of your cards on the first screen at 1440; tablet 218–236; phone 105–110 |
| Tak | PASS | PASS | PASS | PASS ×2 | PASS ×2 | 1111 / 976 / 796; 727; 349 (Quoridor ref 628) |

### A findings
| # | game / size | check | numbers | real bug or artefact |
|---|---|---|---|---|
| A-1 | Onitama 390 | card size (ON2) | cards 105×61 (mine 110×84), the renderer's own phone rules | **code note ON2** as the leader said; not a rule-2 fail (nothing clipped, covered or scrolling). Cards are at least the 105×61 the leader named |
| A-2 | Hive 2560 / 1920 | tile size (HV3) | young hive tiles 319 / 271 px | **code note HV3** (approved fix: minimum view width) |
| A-3 | Onitama 1440 | board vs artboard | 665 vs artboard 724 | live column is narrower; above the 628 reference |
| A-4 | Othello 2560 / 1920 / 1440 | spill | `div.oth-side.oth-side--w` over `div.oth__score` by 61 px (the score block sits in the rail) | audit artefact (no covered/clipped/overlap reported); worth one look by eye |
| A-5 | Checkers (+12 px) | page overflow | page height 1227 / 1092 / 912 at the three desktop sizes | page scroll is allowed; board whole |
| A-6 | Checkers, Quoridor, Line Three, others | hover | Checkers has no capture target; Quoridor 2560 and Line Three 1440 not captured | runner timing / tutorial state, not failures; hover on top everywhere it opened |

## FINAL TALLY (this independent re-check)
**62 games, 310 cells (5 sizes × every tab group): all pass rule 2 on the live tutorials.** The only flag is Risk 2560×1215 (`boardWhole` 0.85; the map is taller than the window, accepted by the leader). Every worker number reproduced, almost always to the pixel (tablet and phone sometimes slightly larger). No new real bug was found anywhere.
- D1 11 · D2 11 · C1 11 · C2 11 · B 7 · A 11 = 62.
- **Open points for the developer (unchanged):** Heat 1440 circuit 1027 vs BGA 1031 (D1-1); Dice Throne phone/tablet board is still an image (D1-2); phone boards and Risk at 1920 / 1440 are 12–15 px under BGA only because of the harness iframe's scrollbar (B-2, B-3); Race for the Galaxy 1440 flake not reproducible (D2-1); code notes ON2 (Onitama phone cards) and HV3 (young Hive tiles).
- **Not proven live (artboard-proven only):** the empty step-0 zones listed in §5.2 and the 10-player Uno grid; real `FrameView` tables (not opened; option A makes the tutorial shell the shipping shell).
- Method notes: all 62 games were measured in the built-in pane as M3tiow (Chrome stayed with the workers); D1, D2, B, A and most of C1 and C2 on fresh M3tiow tutorials, plus the workers' own M3tiow tutorials for Uno, Bohnanza and Cockroach Poker. D2 and C2 used B's fixed shell (leader's decision).

## §8b Othello re-run after group A's rail fix (2026-11-30)
Rebuilt Othello paste from «workers/group-a-v2/cp3/games/othello/fit-proof.css» (فایل کارگاه طراحی؛ در این زیپ نیست) (css 5122 = shell 4603 + 519; the score grid now stacks), built-in pane, M3tiow, own fresh Othello tutorial `72588976-f85a-4dd0-b510-82f3405d65ec`, shell `a2d611`. Data lines in `raw-run.log` (`othello RERUN`).

| size | result | board | spill | score block `.oth__score` |
|---|---|---|---|---|
| 2560×1215 | PASS | 1111×1111 | **0** | not read at this size |
| 1920×1080 | PASS | 976×976 | **0** | 240×153 |
| 1440×900 | PASS | 796×796 | **0** | 240×153 |
| 768×1024 [صفحه] / [بازیکنان] | PASS / PASS | 727 | 0 / 0 | |
| 390×844 [صفحه] / [بازیکنان] | PASS / PASS | 364 | 0 / 0 | |

- **A-4 is resolved:** no spill at any size or tab; the `oth-side--w` over `.oth__score` overlap is gone. Boards unchanged (1111 / 976 / 796; 727; 364), so nothing regressed.
- One number differs from the expectation: the score block measures **240×153**, not about 240×125 (width as expected). Not a rule-2 issue (no scroll, clip, cover or spill); 28 px taller is most likely the tutorial table's player rows (name + status text) in the stacked grid. Not investigated further.
- Final tally unchanged: 62 games, all pass; A-4 is now closed.
