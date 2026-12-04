# Gaia Project v2: REPORT (CP3)

Worker `bgv-gaia-v2` · 2026-11-28.

**Rule:** BGA's structure, BGA's scroll rule. The page may scroll; no component scrolls inside itself; every component is at least BGA's size.

**Status:** live proof done at 2560×1215, 1920×1080 and 1440×900, all three tabs each. The re-check fixes F2/F3/F6 (§6.1) are done and checked live at 768, 390 and 1440.
- Owner's Chrome (Metiow), harness on `/robots.txt`, one iframe pass per run.
- Tutorial table `3e303f5b-9e63-4eb7-8954-c28c62b9e49b`, 2 players.
- Audit v2.1 (TM's chunked copy), plus the BGA verdict: page scroll is allowed; any component scrolling inside itself fails.

| Window | Tab 1 map + research | Tab 2 faction boards | Tab 3 rounds + boosters |
|---|---|---|---|
| 2560×1215 | **PASS** | **PASS** | boardFits only: **expected under rule 2** (leader, CP3 accepted 2026-11-28) |
| 1920×1080 | **PASS** | **PASS** | **PASS** |
| 1440×900 | **PASS** | **PASS** | **PASS** |

- **No component scrolls inside itself in any run.**
- **Tips:** 25 / 2 / 13 per tab tested, 0 bad.
- **Note (2560, tab 3):**
  - The scoring board is 1125×1112, so 92.7% sits on the first screen (the page scrolls 384 px).
  - It stays at least BGA's round board (≈1065 at 2560). BGA's own tab 3 scrolls and its round board isn't fully visible either (`zones.json`).
  - Rule 2 forbids shrinking it to cram it in, so it was kept at size.

## 1. Zone table: BGA → BGV v2
Live, 2 players. Full table in `bga-zones.md`; 4-player artboards in «../../CP2.md» (فایل کارگاه طراحی؛ در این زیپ نیست).

| BGA zone | Ours | 2560×1215 live | 1920×1080 live | 1440×900 live |
|---|---|---|---|---|
| Top bar + instruction strip (62 + 52) | **One merged row**: gamebar holding the action bar (39 px tall) and «تبدیل‌ها ▾» | gamebar 56 | 56 | 56; Latin subtitle hidden, sentence ellipsized with a tooltip |
| Tab bar, 4 tabs | 3 tabs; «View all» dropped | ✓ | ✓ | ✓ |
| Research board, left (BGA 810 / 586 / 418) | left, not mirrored | **924×991** | **767×823** | **537×576** |
| Hex map, right (BGA 809×850 / 580×609 / 408×429) | map box = the map at fit; pans only when zoomed | box 1002×991, map 972×961 | box 832×823, map 807×798 | box 582×576, map 565×559 |
| Fleet row (Lost Fleet, not ours) | read-only round strip (current + next 2 rounds, final tiles, free boosters) | 2217×190, under the fold | under the fold | under the fold |
| Faction boards, 2 per row (BGA 1018 / 736 / 525) | 2 per row, own first | **1028×586 (101%)** | **737×420 (100%)** | **518×295 (99%)** |
| Round board + boosters (BGA ≈1065 / 770 / ≈549) | scoring board; boosters at BGA width, free first; federation tokens | board 1125, boosters 4 × 163 | 805 / 4 × 118 | 565 / 4 × 84 |
| Rail 240, sticky | 240, sticky, log = latest entries | ✓ | ✓ | ✓ |

## 2. Before and after (2560×1215, live)

| | Before (site today) | After (final) |
|---|---|---|
| Component scrolling inside itself | `.gp-mapscroll` 113 down, 12 across | **none** |
| Action bar | 204 px, sticky over the content | in the gamebar row, 39 px |
| Page height, tab 1 | 3,484 (everything stacked) | 1,626 (strip under the fold); tab 2: 1,215; tab 3: 1,599 |
| Research and map on the first screen | no (row bottom 1,410) | **yes**, 100% visible |
| Hover tips | covered by the bar | 0 bad of 25 |
| Rail | 300, stretched to 3,392 | 240, sticky |

Data files:
- `live-2560x1215.json`: before, plus the first two afters on 11-27
- `live-2560x1215-final.json`
- `live-1920x1080.json`
- `live-1440x900.json`

Screenshots timed out (the leader accepted data plus artboards). Artboards: صفحهٔ همان بازی روی بوم (جدول Canvas map در `design/HANDOFF-ALL.md`).

## 3. Hover (GLOBAL-SPEC §6)
- **Placement:** portal plus `bgvPlaceLayer`, with `translate: none`. The tip is measured while shown and re-placed on resize and image load.
- **New this pass:** one shared ResizeObserver, batched per frame, with hidden tips skipped. This guards against the freeze on 11-27.
- **New this pass:** each trigger gets an `id`, so `data-trigger` survives the portal and QA can test the tip. Without it the audit tested 0 tips once the page scrolls.
- **RTL `__fixLeft`:** the scrollbar sits on the left (TM's helper).

## 4. Proof files
- `fit-proof.css`: the target CSS.
- `fit-proof.js`: `gaiaV2Proof(win, tab)` and `tipsProof(win)`.
- `fit-proof.css`: 10 Gaia chunks of 3 KB or less, run after TM's generic chunks 01–08b. Built by «tools/build-chunks.js» (فایل کارگاه طراحی؛ در این زیپ نیست).
- `_payload.js`: the same as a single bundle.

## 5. Fixes found by the live runs (all in the files)
| Live finding | Fix |
|---|---|
| Map box `overflow: auto` fed its own scrollbar (12 px) | `overflow: hidden` at fit, `auto` only when zoomed |
| The row cap read `--gp2-top` while the row was hidden by another tab | Measured from the tab strip, re-measured after 2 frames and after 400 ms; the cap subtracts the row's padding |
| One map piece 12 px over the map edge | Map drawn at 97%, centred, at fit |
| Rail names cut at 240 px | Names wrap at 13 px; league shown as its shield |
| Log name and its two-line action overlapped at 240 px | Name on its own line |
| Portaled tips had no trigger, so 0 were tested | Trigger ids |
| Boosters at 4 × 1fr: about 265 px wide, page 2,224 | Booster width = BGA's (≈ 0.0705 × (vw − 247)) |
| 1920 faction board 704 < BGA 736 | `main` side padding 32 → 0 on the Gaia table (GLOBAL-SPEC S21); booster column 9% |
| 1440: «GAIA PROJECT» subtitle cut, then the game name | Subtitle hidden under 1800; the name doesn't shrink; the instruction sentence gets `data-clip-ok` + `title` |

## 6.1 Re-check fixes (2026-11-28, `_final-measure/heavy-v2/SUMMARY.md` §2): done offline, re-checked live

| # | Finding | Fix (`fit-proof.css/.js`) | Artboards / proof |
|---|---|---|---|
| F2 | **768×1024:** no tablet layout. The renderer is in desktop mode there (> 760): every zone is stacked, research and map side by side (333 / 362 wide against BGA's 766 / 746), and the shell hides the rail under 900 | Tablet block (761–899): players on top in 2 columns; BGA's 3 tabs (the JS builds them above 760); tab 1 **map full width, then research full width** (BGA 768 order: the map comes first in `zones.json` and in the capture); one faction board per row; scoring board full width, then 7 boosters per row; read-only strip; gutters 0 (BGA is edge to edge) | Research **766×822** (BGA 766×823), map 766 wide (4 players), faction board ≈ 670 (BGA 337). [«میز بازی‌ها» › ۲. پروژه گایا](https://claude.ai/artifact/NhRomGy1qHDxcE3QoYedhU#page-gaia) |
| F3 | **390×844:** `.gp-pchips` is 391 wide at x 7, so the page overflows by 8 px (my proof's gutter change against the strip's negative margins) | Chips in a 2-column grid, like BGA's mobile rail; `margin-inline: 0`; no sideways strip | No horizontal overflow in the artboard |
| F3 | Map tab opens at `width: 200%` and scrolls inside (`renderer.tsx:304`, `useState(phone ? 2 : 1)`) | The proof taps «جا شدن» once on phone; the map box keeps the map's aspect ratio, with the map at 97%; it pans only after zoom. Code: phone default zoom 1, and drop the scroll-to-pick effect at fit (`:306–310`) | Map 388 wide, whole. [«میز بازی‌ها» › ۲. پروژه گایا](https://claude.ai/artifact/NhRomGy1qHDxcE3QoYedhU#page-gaia) |
| F3 | `.gp-bottom` (sticky, in flow, `renderer.css:263`) sits over `.gp-top` and the scoring zone | `.gp-bottom { position: fixed }` at the bottom; `.gp` reserves `--gp2-dock-h` (JS, ResizeObserver) | n/a (renderer dock) |
| F3 | Tips on phone | No tip portal on phone (the renderer copies the tapped piece's tip into its zoom dock, and a portal would break that). The audit's 24/25 hover hits on a phone were forced-visible tips | n/a |
| F6 | **1440:** faction board 518 against BGA 525 | One board per row from 900 to 1879 px. Two per row reach BGA only from about 1874 (board = 0.455·vw − 137 against BGA 0.44·vw − 109). Cell capped at 760, so the board is ≈ 686 at 1440 | Artboard 1440 board **685×390 (130%)**. [«میز بازی‌ها» › ۲. پروژه گایا](https://claude.ai/artifact/NhRomGy1qHDxcE3QoYedhU#page-gaia) |
| — | Phone and tablet research / map | Edge to edge (gutters 0 below 900), so research ≥ BGA: **388×416 at 390 (BGA 388×417)**, 766 at 768 | |

**Live re-check (2026-11-28, one iframe pass per size; `live-768x1024.json`, `live-390x844-and-1440-factions.json`):**

| Size | Result |
|---|---|
| 768×1024 | **Order:** gamebar → players (2 columns, 753×155) → action bar → BGA tabs → tab content.<br>**Sizes:** map box 753×745 (map 730×722), research 753×808, strip, faction board 656×374 (one per row), scoring board 753×745, boosters 7 per row.<br>**Checks:** no component scrolls inside itself; nothing clipped, overlapping or covered.<br>**Only `boardFits` fails:** the boards start below the fold (rule 2; BGA's 768 map does too). On the map tab, `noOffBoard` is an artefact: a piece 8 px past `.gp-map` but inside the map box, counted only because the map is below the fold.<br>**Live fixes:** the tab hide rules got `!important` (scoring showed in every tab); `.tbl-top` (which holds the gamebar) got order 0 |
| 390×844 | **F3 fixed:** no horizontal overflow (chips 375 wide); the map opens whole (364×360 in 375×371, no inner scroll); `.gp-bottom` is fixed with 0 overlap.<br>**Remaining:** `boardFits` (the fixed dock covers the map's last 47 px on the first screen; whole after a short scroll); `hoverOnTop` (tips forced visible that the renderer hides on phone; audit artefact).<br>**Sizes:** research 375×402; own board 322 (BGA 171) |
| 1440×900 | Map PASS; scoring PASS.<br>**Factions:** board **686×391 (131% of BGA's 525)**, one per row. `boardFits` only because the audit measures the two stacked boards together (1012 tall); each board is whole and the page scrolls |

In real Chrome a 15 px page scrollbar sits on the left (RTL), so the content width is 753 at 768 and 375 at 390. BGA's capture was headless with the scrollbars hidden.

New §6.2 rows (code):
- 20: the renderer's `phone` (760) and the shell's 900 disagree. At 761–899 Gaia needs the tablet layout above (tabs, stacked tab 1, rail shown).
- 21: `renderer.tsx:304`: phone zoom default 1.
- 22: `renderer.css:263`: `.gp-bottom` fixed, with reserved padding.
- 23: `renderer.css:224–226`: `.gp-pchips` as a 2-column grid, not `bgv-hscroll`.
- 24: `apps/web/src/styles/table.css:86`: show the Gaia rail on tablet (2 columns, on top).
- 25: faction boards one per row under 1880.

## 6. Code changes (§6.2, file:line in `bgv-fit/repo`)

| # | File:line | Today | Change |
|---|---|---|---|
| 1 | `apps/web/src/styles/table.css:81` | `--rail-w: 300px` for Gaia | `240px` (BGA). Gutters 8 on the Gaia table (`packages/ui/src/bgv/bundle.css:345`, padding / gap `--space-3` → 8 px) |
| 2 | `apps/web/src/styles/table.css:29` | `.tbl-rail { overflow-y: auto }` | Gaia: sticky `top: 8px`, `align-self: start`; the log is a fixed list of the latest entries |
| 3 | `.bgv-app__main` side padding (32 px on desktop; GLOBAL-SPEC S21) | 32 px each side | 0 on the Gaia table, needed for faction boards ≥ BGA at 1920 |
| 4 | `packages/ui/src/bgv/bundle.css:432` | `.bgv-pcard__name b` nowrap with ellipsis | In a 240 rail: wraps at 13 px; league shown as its shield |
| 5 | Move log (`MoveLog`, `.tbl-moves`) | inline name + action | In a 240 rail the name sits on its own line |
| 6 | `apps/web/src/pages/Table.tsx:703` (`GameBar`) + `:538–545` (portal pattern) | gamebar and action bar are two rows | Bar slot in `GameBar`; the renderer portals `bar` (`renderer.tsx:972`) into it: **one row**. Under 1800 the Latin subtitle is hidden; the game name is `flex: none` |
| 7 | `games/gaia-project/src/renderer.tsx:975` (`.gp-actbar__say`) | full sentence | In the merged row it may ellipsize: `data-clip-ok` + `title` with the full text (GLOBAL-SPEC §7) |
| 8 | `renderer.tsx:1055` (`.gp-free`) | a second row of the bar | «تبدیل‌ها ▾» popover (`--z-pop`) |
| 9 | `renderer.css:38` | `.gp-actbar` sticky, column, 204 px | Desktop: static, one line inside the gamebar; hint and reasons go to a tooltip |
| 10 | `renderer.tsx:1128` + `renderer.css:86` | `.gp-tabs` phone only, 4 tabs | Desktop: BGA's 3 tabs (`map` · `factions` · `scoring`); each tab renders only its zones (`:1132`, `:1137`, `:1152`) |
| 11 | `renderer.tsx:1132` (gp-top) | width follows the felt, height uncapped | Cap to the first screen: width = (viewport − top − 36) × (0.932 + map ratio) + 42, never under BGA's row (0.376 × (vw − 247)). In code: ResizeObserver / `useFitScale` |
| 12 | `renderer.css:117` + `renderer.tsx:357` | `.gp-mapscroll { overflow: auto; max-block-size: 80dvh }` | Box = the map's aspect ratio. `overflow: hidden` at zoom 1, `auto` when zoom > 1. Map at 97% at fit |
| 13 | `renderer.css:133` | `.gp-zoom` top-right, stacked | Top-left, in a row (BGA) |
| 14 | new, after `:1132` | none | `RoundStrip` (read-only): current round tile with a «دور n» badge + the next 2, the final tiles, the free boosters; same art as the scoring board |
| 15 | `renderer.css:77` / `:166` | `.gp-pboards` gap 18; `.gp-fboard-grid` booster column 11.6% | Gap 16 / 8; booster column 9% |
| 16 | `renderer.css:180` | owned tiles ~72 px | 98 px tall (BGA tile 130×98) |
| 17 | `renderer.css:81` / `:156` / `:145` | scoring split 1.1 : 1; boosters 7 × 1fr; federation tokens 64 px | 1 : 1; boosters 4 per row at BGA width (0.0705 × (vw − 247)), free first; federation tokens 80 px |
| 18 | `renderer.tsx:37–38` (`Tip`) + `renderer.css:23,27` | `.gp-tip` absolute, `translate: -50%`, `z-index: 3`, opens upward only | Portal on `body`, `bgvPlaceLayer`, `translate: none`, measured while shown, re-placed on resize and image load (one shared observer); the trigger gets an `id` for `data-trigger` |
| 19 | `renderer.tsx:454` | research board `lazy` | eager (it's at the top of the page) |

## 7. Evidence
- Live data: `live-*.json` (this folder).
- Artboards and BGA side by side: [«میز بازی‌ها» › ۲. پروژه گایا](https://claude.ai/artifact/NhRomGy1qHDxcE3QoYedhU#page-gaia).
- BGA reference: «ref/bga-capture/gaia-project/zones.json» (فایل کارگاه طراحی؛ در این زیپ نیست).
