# Group C1 v2: CP3 live matrix (2026-11-29, Claude in Chrome, Metiow, the tutorial tables)

**After the proof, rule 2 PASSES at every size, in every tab, for all 11 games.** Nine ran on 2026-11-29 in Claude in Chrome (Metiow). Bohnanza and Cockroach Poker ran on 2026-11-30 in the Claude app's built-in browser pane (M3tiow), on fresh tutorials, because Metiow's tables return 403 for M3tiow.

Group B's two shared-shell fixes were applied before the run:
- the tab-hide rule `html.fp-gd body .fp-tab-off.fp-tab-off`;
- the phone rail wraps, with the log full width.

The harness was C2's zharness: one gzip bundle, plus 2 pastes per game.

Checks per run:
- no inner scroll except the log;
- the board whole once scrolled to, and not covered;
- no covered controls, clipped text, overlap, sideways overflow or off-board parts;
- the hover layer on top;
- the configured cards and zones found;
- on phone and tablet, the tab bar still on screen after scrolling to the bottom.

Raw lines are in `games/<slug>/data/live-2026-11-29.txt`. Main card px after the proof; reference px in brackets.

| game | 2560×1215 | 1920×1080 | 1440×900 | 768 tabs | 390 tabs | before (live today) |
| --- | --- | --- | --- | --- | --- | --- |
| Hanabi | PASS 81×232 | PASS 81×232 (81×232) | PASS 72×206 (67×191) | PASS ×3: hands 81×232, piles 66×189 | PASS ×3: hands 81×232, piles 63×181 | 35×70, FAIL boardWhole |
| Lost Cities | PASS 116×181 | PASS 116×181 (113×177) | PASS 116×181 | PASS ×3: 116×181 | PASS ×3: expeditions 65×101 (60×93), hand 116×181 | 58×83, FAIL noOverlap |
| Love Letter | PASS hand 120×161, deck 145×195 | PASS (114×156 / 143×195) | PASS | PASS ×3 | PASS ×3: hand 120×161 | faceup 51×69, FAIL boardWhole |
| Jaipur (re-run 2026-11-30 with the discard slot) | PASS 124×172, tokens 78, discard slot 124×172 | PASS (124×172), discard 124×172 | PASS, discard 124×172, hover captured | PASS ×3: 124×172, discard 124×172 | PASS ×3: market 61×85 (39×54), discard 100×139, hand 124×172 | 94×131, opp backs 15×22, FAIL boardWhole, noOverlap |
| Crew Deep Sea | PASS hand 96×151, tasks 86×135 | PASS (86×134) | PASS | PASS ×3 | PASS ×3: 96×151 | 46×66, FAIL boardWhole, noOverlap |
| For Sale | PASS 100×155 | PASS (100×155) | PASS | PASS ×3 | PASS ×3: 100×155 (57×87) | 80×124, FAIL boardWhole |
| Coup | PASS 114×156 | PASS (Love Letter 114×156) | PASS | PASS ×3 | PASS ×3: 114×156 | 42×58 / 74×101, FAIL boardWhole |
| No Thanks! | PASS 102×155, centre 150×228 | PASS (For Sale 100×155) | PASS | PASS ×2 | PASS ×2 | 35×48, FAIL boardWhole, noOverlap |
| High Society | PASS auction 134×176, won 100×132, money 92×64 | PASS | PASS (hover not captured) | PASS ×3 | PASS ×3 | 42×56 / 58×40, FAIL boardWhole, noOverlap |
| Bohnanza | PASS beans 113×159, fields 110×155 | PASS (LC 113 width) | PASS | PASS ×3: 113×159 | PASS ×3: 113×159 | 67×94 / fields 46×66, FAIL boardWhole, noOverlap |
| Cockroach Poker | PASS hand + penalties 114×149, passed 150×197 | PASS (LL hand 114) | PASS | PASS ×3 | PASS ×3: 114×149 | 56×74 / penalties 29×38, FAIL boardWhole, noOverlap |

**Jaipur discard pile (owner, 2026-11-30):** re-run on 2026-11-30 in Claude in Chrome (Metiow, the original tutorial table), with the harness pasted as plain chunks (CSP now blocks `eval`) and checksums matched. The live engine has no discard yet, so the proof draws an empty slot «دورریخته» of the card size above the deck (beside it in the phone and tablet «بازار» tab). Every size and tab passes; raw lines in `games/jaipur/data/live-2026-11-30.txt`. Page heights: 1215 / 1080 / 1088 (1440); 768 «بازار» 1424, 390 «بازار» 1137.

**Rail:** 240 and sticky in every desktop run.

**Hover:** previews portalled on `<body>` with `translate: none`, placed by `bgvPlaceLayer` + `__fixLeft`. In 2 runs (Jaipur 1440 on 2026-11-29, since captured in the 2026-11-30 re-run; High Society 1440) the runner's scroll to the top closed the preview before the measure, as in C2's runs.

**Not seen live at step 0 (CSS only, proven on the CP2 artboards):**
- Hanabi: discards and side hands (2 seats);
- Love Letter: discards;
- Crew: the trick and communications;
- High Society: bid notes;
- For Sale: your own properties;
- Coup: the court deck and treasury, which tutorials don't render (code item C2).

## Fixes during the run (saved in the files)
- **Hanabi:** the hover preview rendered 25 px wide, because `.fp-hanabi .hb-card--md` won over `.gd-pop__c`. A pop rule with `!important` gives 150 px (the pop is 166×472). Re-run clean.
- **Love Letter:** the hand would have shrunk from 120×161 live to 116×156. The proof now keeps 120.
- **No Thanks:** at 1440 and 768 the wrapped runs stretched the cards to 102×236. `.nt-run` now aligns to the start; every size was re-run clean.
- **Harness:** the extension connection dropped twice (once before For Sale's first paste, once during Bohnanza's first paste). The first time the harness survived and the paste was re-sent. The second time the tab was lost, and the harness reload was cut off by the stop. The retry (2026-11-30) ran in the built-in browser pane with the harness as one paste (no 3 KB limit there), with a timestamped data line after every size; there were no errors.
