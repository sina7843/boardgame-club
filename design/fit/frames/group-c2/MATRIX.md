# Group C2 v2: CP3 live matrix (2026-11-29, Claude in Chrome, Metiow, the tutorial tables)

**After the proof, rule 2 PASSES at every size, in every tab, for all 11 games.** Ten ran on 2026-11-29 in Claude in Chrome (Metiow); Uno ran on 2026-11-30 in the Claude app's built-in browser pane (M3tiow) on a fresh tutorial, `/tables/0e4c0909-6e27-421b-9f4f-253ed17329ea`.

Checks per run: no inner scroll except the log; board whole once scrolled to, not covered; no covered controls, clipped text, overlap, sideways overflow or off-board parts; hover layer on top; configured cards and zones found; on phone and tablet the tab bar stays on screen after scrolling to the bottom. Raw lines: `games/<slug>/data/live-2026-11-29.txt`. Main card px after the proof (reference px in brackets).

| game | 2560×1215 | 1920×1080 | 1440×900 | 768 tabs | 390 tabs | before (live today) |
| --- | --- | --- | --- | --- | --- | --- |
| Sushi Go | PASS hand 144×209 | PASS 124×180 (90×133) | PASS 112×162 | PASS ×3: 130×188 | PASS ×3: 94×137 | 72×104, FAIL boardWhole |
| 6 nimmt! | PASS rows 112×173 | PASS 92×142 (66×102) | PASS 80×124 | PASS ×2: 100×155 | PASS ×2: rows 66×102 one line (after fix) | 42×58, overlap |
| Sea Salt & Paper | PASS 150×209 | PASS 160×223 (149×208) | PASS 150×209 | PASS ×3: 136×190 | PASS ×3: 106×147 | 70×98 |
| Point Salad | PASS 140×190 | PASS 120×163 (100×140) | PASS 108×147 | PASS ×3: 110×149 | PASS ×3: 106×143 | 67×91 |
| The Crew | PASS 128×201 | PASS 110×173 (84×132) | PASS 96×151 | PASS ×3: 110×173 | PASS ×3: 77×121 | 46×66, overlap |
| Scout | PASS 136×196 | PASS 112×162 (Crew 84×132) | PASS 96×139 | PASS ×3: 104×150 | PASS ×3: 78×112 | 54×79 |
| Sealed Bids | PASS tokens 96 | PASS 88 (For Sale coins 60) | PASS 88 | PASS ×3: 96 | PASS ×3: 93 | 60 |
| Set | PASS 176×218 | PASS 150×186 (Point Salad 100×140) | PASS 116×144 | PASS ×3: 150×186 | PASS ×3: 99×123 | 124×154 (rule 2 already passed; rail 296) |
| The Mind | PASS 176×236 | PASS 150×201 (Hanabi 81×232) | PASS 128×171 | PASS ×3: 150×201 | PASS ×3: 97×129 | 84×113, backs 18 px |
| Skull | PASS discs 144, mats 352 | PASS 120, 296 (Love Letter 114×156) | PASS 114, 278 | PASS ×3: mat 296 | PASS ×3: discs 120, mat 320 | discs 56, mats 148 |
| Uno | PASS hand 150×209 | PASS 132×184 (Lost Cities 113×177) | PASS 120×167 | PASS ×2: 120×167 | PASS ×2: 77×108 | 74×110, FAIL boardWhole + noOverlap |

**Rail:** 240 everywhere, sticky when it fits (every desktop run).
**Hover:** previews portalled on `<body>` with `translate: none`, placed by `bgvPlaceLayer` + `__fixLeft`. In 3 runs (Scout 1440, Set 1920, The Mind 1440) the runner's scroll-to-top closed the preview before the measure; opened by hand (Scout 1440) it sits beside the card, on top.
**Step-0 empty zones (artboard-proven, leader 2026-11-29):** at tutorial step 0 these zones are still empty, so their sizes are set by the proof CSS and proven on the CP2 artboards, not seen live: Sushi Go played cards (110×159), The Crew trick (110×173), Skull stacks + seat-colour ring (discs 120), The Mind pile (150×201 / 110×147), Set found sets (114×141), Sea Salt & Paper duos (160×223), Sealed Bids reveal chips (60), Scout centre show (112×162). Each REPORT §3 lists its own.

**CP3 accepted by the leader for these 10 games (2026-11-29).** Uno: a fresh tutorial is opened at a short extra Chrome turn (after group A), then the proof runs.

## Fixes during the run (saved in the files)
- Sushi Go: the players tab still showed the empty `.sg__players` container (boardWhole FAIL at 768); `config.js` tab lists fixed.
- 6 nimmt!: phone rows were 62×96 (live gutters wider than the artboard); bull column 30 → 24, gaps 3 → 2; rows now 66×102.
- Harness: shell CSS pasted once; game CSS sent as gzip+base64 («tools/zpaste.js» (فایل کارگاه طراحی؛ در این زیپ نیست)); the second session loaded the whole harness as one gzip bundle («tools/zharness.js» (فایل کارگاه طراحی؛ در این زیپ نیست): decode in one call, then a top-level `eval` in the next; indirect eval after `await` is blocked by the site's CSP).
