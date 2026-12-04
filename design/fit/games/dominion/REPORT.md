# Dominion (دومینیون) v2: BGA layout on the live page (CP3, 2026-11-29)

**Rule 2 (owner, 2026-11-27): exactly like BGA.**
- The page scrolls.
- No component scrolls inside itself; the log feed is the only exception.
- Nothing is shrunk to fit one screen.
- Cards are at least the reference's size.
- One merged top bar.
- No card overlaps another.

**Design target:** [«میز بازی‌ها: گروه‌ها ۱» › 22. دومینیون (گروه د۱)](https://claude.ai/artifact/WtuLGubzzb81pLzevU1sP8#page-dominion) (CP2 passed). Sizes: `../../frames/group-d1/CP2.md`; frame: `../../frames/group-d1/bga-zones.md` §0.
**Structural reference:** not on BGA; nearest BGA games: **Splendor** for the supply, **Heat** for the deck / hand / discard zone.
**Live table:** the tutorial `/tables/5778267c-3d2f-40b7-a647-f16596337c1b`, measured in Claude in Chrome as Metiow (harness on robots.txt, pastes of 3 KB or less, one tab, paced 2.5 s).
- The tutorial shows GameView.
- Real tables will use the same view (SH6, option A).

## 1. Files
| file | what |
| --- | --- |
| `fit-proof.css` | the game's layout, scoped to `html.fp-dominion` (desktop ≥ 900, tablet/phone tabs < 900) |
| `fit-proof.js` | `FP_CFG['dominion']`: board selector, hover-zoom selector, tabs, zones and cards to measure |
| `../_shell/fit-proof-shell.{css,js}` | the group frame shared by all 11 games (§6.1) |
| `fit-proof.css` + «../_packed/» (فایل کارگاه طراحی؛ در این زیپ نیست) | the same code as pastes of 3 KB or less; order in «../LIVE-RUN.md» (فایل کارگاه طراحی؛ در این زیپ نیست) |
| «replica/» (فایل کارگاه طراحی؛ در این زیپ نیست) | offline results on the real renderer + engine (`group-d1-v2/replica/`), measure.json + PNGs |
| `live/SUMMARY.md` | the live numbers (§3) |
| `NOTES-proof.md` | the proof author's notes: replica test lines, zones, code rows, deviations, art |

## 2. Zone table (CP2 / reference → live DOM)
| CP2 zone | Live selector | How the proof does it |
|---|---|---|
| Supply block (green), label «ذخیره · …» | `.dm__supply` (the `.dm__top` wrapper is `display: contents`) | Full-width green surface with the label as a `::before`. |
| Base piles, 2 columns: treasure / victory | `.dm-base > [data-flip-anchor="pile-*"]` | 2 × 130 grid. `order` gives the rows gold+province, silver+duchy, copper+estate, as on CP2. |
| Kingdom, 10 piles in 5 columns | `.dm-king` | `repeat(5, 130px)`, RTL. |
| Pile count | `.dm-p b` | Badge inside the card corner, 26 px. |
| Own zone (white card under the supply) | `.dm::after`, grid rows 2–5 | White surface behind counters, hand, in play and buttons. |
| Counters (actions / buys / coins) | `.dm__row .dm__tally` | Chips at the start of row 2. |
| Deck / hand / discard | `.dm-player--me` (the renderer's own player row; the GameView draws no pile cards) | Plate at the end of row 2: «شما · دسته، دست و دورریز», counts, «روی دورریز: نقره». |
| Hand («دست شما»), 140 wide | `.dm__hand .dm-hand .dm-p` | Wrapping row, RTL, no overlap. |
| In play («در بازی») | `.dm__play .dm-p--sm` | Same 140 size, own row. |
| Buttons | `.dm__bar` | Under the zone; on the live page they go to the dock (`DockSlot`). |
| Opponent rows (duplicates of the rail) | `.dm-player:not(.dm-player--me)`, `.dm__opps` | Hidden. |
| In-felt turn pill | `.dm > .turn` | Hidden. |
| Tab «ذخیره» | `[data-fp-tab=supply]` | All 16 piles. 4 columns of 140 on tablet, 3 of 104 on phone after the live-run patch (CP2: 140 and 110). |
| Tab «دست و دسته» | `[data-fp-tab=mine]` | Counters, piles plate, hand, in play, buttons, in that order. |

**Hover:** supply, hand and in-play cards zoom ×1.8. The zoom selector skips the supply on the «دست و دسته» tab.

## 3. Measurements, live
Format: size[-tab] B(efore)/A(fter) page · flags (s = rail sticky) · audit fails · [covered, clipped, overlap, spill, offBoard, offX] · hover [tested, bad] · cards [w, h, count, overlaps].
```
1920x1080 B 1920x1080  f:boardFits 0,0,0,0,0,0 {"supply":[58,74,16,0],"hand":[84,108,5,0]}
2560x1215 A 2560x1215 s f:boardFits* 0,0,0,0,0,0 hv1,0 {"supply":[130,166,16,0],"hand":[140,179,5,0]}
1920x1080 A 1905x1124 s f:boardFits* 0,0,0,0,0,0 hv1,0 same
1440x900 A 1425x1124 s f:boardFits* 0,0,0,0,0,0 hv1,0 same
768x1024 «ذخیره» A 753x1570 f:boardFits* 0 hv1,0 {"supply":[140,179,16,0]}
768x1024 «دست و دسته» A 753x1225 f:boardFits* 0 hv1,0 {"hand":[140,179,5,0]}
390x844 «ذخیره» A 375x1498 f:boardFits* 0 hv1,0 {"supply":[104,133,16,0]}
390x844 «دست و دسته» A 375x1314 f:boardFits* 0 hv1,0 {"hand":[104,133,5,0]}
```
\* Dominion has no board, so audit v2.1 finds none; not a layout fault.
Before: supply cards were 58×74 (unreadable) and hand cards 84×108. After: supply 130×166 (Splendor 124×164) and hand 140×179. Live fix: the phone supply spilled by 9 px; phone cards are now 104 wide (Splendor's phone cards are 60×81).


Offline replica numbers (same proof, tutorial step from NOTES (a)): «replica/measure.json» (فایل کارگاه طراحی؛ در این زیپ نیست).

## 4. Images
- **Replica shots:** `replica/<size>[-tab].png` and «-full.png» (تصویر در این زیپ نیست؛ متن کافی است). Live screenshots time out in the extension, so the visual reference is the replica plus the CP2 artboards.
- **Target:** صفحهٔ همان بازی روی بوم (جدول Canvas map در `design/HANDOFF-ALL.md`).

## 5. Remaining deviations from CP2 (what CSS could not do)
- **Card height:** 166 and 179 instead of CP2's 200 and 215. The image's ratio is kept, so cards are as wide as CP2 but shorter.
- **No deck-back or discard-top cards beside the hand:** a text plate with the counts stands in for them (see c).
- **No «مرحله: کنش» chip:** the GameView doesn't render the phase.
- **Soft faces:** the art is 100 px wide, so the faces look soft at these sizes.
- **Phone cards 104 px, not 110:** the live-run patch for the 375 px live viewport.
- **Wide supply:** the supply row wraps under 1350 px (desktop only), so the base piles can drop under the kingdom.

## 6. Code changes
### 6.1 Shared (group frame, CODE-CHANGES v2)
The proof's shell part (`../_shell/fit-proof-shell.{css,js}`) shows these SH items on the live page; group D adds no new shell item.

| SH | what group D needs (GLOBAL-SPEC v3) | proven live by |
| --- | --- | --- |
| SH1 | one merged top bar (56–64 px): game bar + status + this turn's buttons in one row, `.tbl-top` sticky | the dock laid into the game bar's free middle (`--fp-bar-*`); `bar` never overflowed at 1440 |
| SH3 | rail 240 for group D | `grid-template-columns: 240px minmax(0,1fr)` |
| SH4 | rail `overflow: visible`, sticky only when it fits; the log (`.tbl-moves`) is the only feed | `.fp-sticky` toggled by measurement (sticky at every desktop size in these tutorials) |
| SH5 | tutorial card collapsed at the foot of the rail (title + «بیشتر ▾», opens to at most 33dvh) | proof-owned clone in the rail, `order: 99` |
| SH6 | real group D tables render in GameView's BGA variant (`BGA_LAYOUT`, option A, `../../frames/group-d2/SHELL-6.1.md`) | the tutorial's GameView is the proven DOM |
| SH7 | hover layer in a portal on `<body>`, `--z-pop`, placed by `bgvPlaceLayer`, `translate: none` + `transform: none`, re-placed on resize/scroll/image load | `hv [1,0]` where the game has a zoom |
| SH8 | RTL: `position: fixed; left` corrected (`__fixLeft`) | in the hover placement |
| SH9 | gutters: phone 6 px table padding, 4 px felt (found live: a 313 px stage at 375) | shell phone block |
| SH11 | rail names wrap in 240 (found live: «Metiow» clipped) | shell |
| SH13 | one breakpoint, 899 px | the proof's media queries |

### 6.2 Dominion, file:line
Repo: `E:/AI/Claude/bgv-fit/repo` (identical to the `665b380` copies for this game).

| file:line | Today | Change |
|---|---|---|
| renderer.tsx:31–42 (`ART`, `DomCard`) | Card faces are 100×128 px images with the text baked in | At 130/140 px (CP2) they are upscaled and soft, and the baked text is small. Either ship ≥ 280 px faces, or draw the card as HTML from `CARDS` (art band, name, type colour, effect text, cost seal), as CP2 does. CP2 cards are 130×200 and 140×215; ours are 130×166 and 140×179 because of the art's ratio. |
| renderer.tsx:204–209 | Deck and discard piles (`dm__mine`) only when framed | Render them in the GameView too: a deck card back with count and the discard top card with count, at the hand row's ends (CP2: «دسته» right, «دور ریخته» left). The proof falls back to the player row's counts. |
| renderer.tsx:143–154 | In-felt player list (unframed) duplicates the rail | Drop it in the table shell (keep only what the own zone needs). |
| renderer.tsx:192 | «در بازی» label only when framed | Always show it. |
| renderer.tsx:160 | Base piles in cost order (copper, silver, gold, estate, duchy, province) on a 2-column grid | Order them treasure / victory by rows: gold+province, silver+duchy, copper+estate (proof lines 20–22). |
| renderer.tsx:141 | `TurnIndicator` in the felt | Hide it in the table shell. |
| renderer.css:7–8, 17, 35 | Cards 70 (supply), 58 (base), 84 (hand), 46 (in play) | 130 for the supply, 140 for hand and in play (proof lines 9–10). |
| renderer.css:34 | Hand `direction: ltr` | RTL as CP2 (proof line 34). |
| renderer.css:13–16, 78–79 | Supply has no surface; opponent panels beside it | Green supply surface spanning the column; opponents only in the rail. |
| renderer.css:49–59, 94–99 | Phone cards 44/56 px, six base piles in one row | 3 columns of 110 for every pile; hand 110. |

## 7. Open
- Game art the CP2 target uses that the site doesn't ship (for the owner's GPT list):

- **Larger card faces (≥ 280 px).** The site ships 100×128 faces.
- **A large card back for the deck pile.** The site has only the small `cardBack` icon used in the counters.
