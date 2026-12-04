# Group D2 v2: CP3 live matrix (2026-11-29, Claude in Chrome, Metiow, the tutorial tables)

**After the proof, every game passes rule 2 at every size.**
- **Checks:** no inner scroll except the log; the board whole once scrolled to and not covered; no covered controls, clipped text, overlap, sideways overflow or off-board parts; the hover layer on top; configured cards and zones found.
- **Phone and tablet:** the tab bar stays on screen after scrolling to the bottom.
- **Raw lines:** `games/<slug>/data/live-2026-11-29.txt`.
- **Details:** each `games/<slug>/REPORT.md` §3.

Cards: main card px after the proof (BGA or reference px in brackets).

| game | 2560×1215 | 1920×1080 | 1440×900 | 768 tabs | 390 tabs | before (live today) |
| --- | --- | --- | --- | --- | --- | --- |
| Ticket to Ride | PASS: face-up 241×156 (225×145), map 1105 tall (1125) | PASS: 174×113 (164×105), map 970 tall (819) | PASS: 137×89 (117×75), map 790 (584) | PASS ×3: face-up 158×103, map 695×675 | PASS ×3: 67×43 (38×24), map 317×308 | 77×50; map not whole at 2560/1440 |
| Splendor | PASS: market 136×190 (124×164), nobles 110 | PASS (same) | PASS (same) | PASS ×3: 141×197 (114×154) | PASS ×3: 65×91 (60×81) | 73×102; FAIL boardWhole |
| Machi Koro | PASS: 124×136 (Splendor ref 124) | PASS | PASS | PASS ×3: 124×136 | PASS ×3: 103×113 | 84×92 |
| Kingdomino | PASS: cells 100 (80), pick 200×102 (200×100) | PASS | PASS (kingdoms stack, as BGA) | PASS ×3 | PASS ×3: cells 65 (kingdom 325 vs 295), pick 163×84 | cells 32, pick 120×46 |
| Patchwork | PASS: quilts 462 + 462 (462), track 462 (446) | PASS | PASS (opponent's quilt wraps) | PASS ×3: 462 | PASS ×3: 342 (243×286) | quilt 280, opponent's 184 |
| Race for the Galaxy | PASS: 200×281 (197×280) | PASS: 158×222 (155×220) | PASS: 120×168 (112×160) | PASS ×3: 158×222 | PASS ×3: 112×157 | 59×41 tableau |
| Star Realms | PASS: 200×243 | PASS: 160×194 (RftG ref 155) | PASS: 130×158 | PASS ×3: 150×182 | PASS ×3: 112×136 | 93×113 |
| Res Arcana | PASS: played 140×196 (126×176), places 160×224 (150×211) | PASS | PASS | PASS ×3 | PASS ×3: 126×176 / 150×210 | 102×86 |
| Space Base | PASS: shop 96×216 (83×194), my board 12 bays | PASS | PASS (board ≈1150) | PASS ×3 (12 bays fit) | PASS ×3: 66×150 (44×102) | shop 80×100 |
| 7 Wonders Duel | PASS: pyramid 120×183, wonders 230×150 | PASS: 105×160 (≈105), block fits the screen | PASS: 88×134 | PASS ×3: wonders 356×233 | PASS ×3: pyramid 52×80, wonders full row 342×224 | 74×99, wonders 90 |
| Unmatched | PASS: map 1533×993 | PASS: map 933×604 (M44 900×594), hand 170×290 | PASS: map 1085×703 | PASS ×3: map 727×471 | PASS ×3: map 349×226, hand 162 | hand fan overlaps 47–59 px |

**Rail:** 240 everywhere, sticky when it fits (all desktop runs), with 2 tutorial players.

**Hover:** previews are portalled on `<body>` with `translate: none`, placed by `bgvPlaceLayer` + `__fixLeft`, on top in every game. Unmatched had no preview at the live run; it was added offline afterwards (decision 2).

## Fixes made during the live run (all saved in the files)
**Shared shell:**
- The felt column is `100vw − 355px` (live gutter 59).
- Phone grid rows are auto, ordered top → dock → felt → rail.
- The game-bar title wraps.
- Phone gutters shrink from 16 + 12 to 8 + 4.
- Rail player names wrap instead of an ellipsis.

**Runner:**
- The hover portal is captured before the board scroll.
- The scroll offset is the real header height.
- The page is scrolled to the top before each audit.
- Animations are paused while measuring (the tutorial hint pulses).
- RftG's tableau-row check runs at desktop only.

**Per game:**
- TTR: the map is height-led, because the tutorial's Iran board is about 1.03:1.
- Machi Koro: phone grid padding.
- Space Base: tablet bays.
- 7WD: phone wonder tiles.
- Unmatched: hand gap and column width.

## Not seen live (CSS only)
- The tutorials open at step 0, so these zones are empty there: Splendor's reserved cards, Machi Koro's dice, the Star Realms fleet, and the TTR route-pay panel.
- On phone, Patchwork's live renderer does not render the opponent's quilt.

## Decisions (leader, 2026-11-29: CP3 accepted)
1. **Option A** (`SHELL-6.1.md`, CODE-CHANGES SH6): these 11 games render through `GameView`'s BGA variant for both real and tutorial tables. The code row is in each REPORT §6.1.
2. **Unmatched hover preview:** added offline for hand and hero cards (portal, `bgvPlaceLayer`, `translate: none`, `__fixLeft`). It was not run live; the Sonnet re-check covers it.
3. **Tutorial card:** at the FOOT of the rail, collapsed (SH5, GLOBAL-SPEC v3 §0.7). The proof was changed after the live run (it was at the top of the rail then). Only its position changes; the rail height and the sticky rule are the same.
4. **Step-0 empty zones** (Splendor's reserved cards, Machi Koro's dice, the Star Realms fleet) rest on the CP2 artboards.

REPORT §6.1 uses CODE-CHANGES v2 numbers (SH1–SH15) and GLOBAL-SPEC v3 sections. The old S1–S3 are gone.
