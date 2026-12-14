# The Quest for El Dorado (معبد الدورادو) v2: BGA layout on the live page (CP3, 2026-11-29)

**Rule 2 (owner, 2026-11-27): exactly like BGA.**
- The page scrolls.
- No component scrolls inside itself; the log feed is the only exception.
- Nothing is shrunk to fit one screen.
- Cards are at least the reference's size.
- One merged top bar.
- No card overlaps another.

**Design target:** [«میز بازی‌ها: گروه‌ها ۱» › 24. معبد الدورادو (گروه د۱)](https://claude.ai/artifact/WtuLGubzzb81pLzevU1sP8#page-el-dorado) (CP2 passed). Sizes: `../../frames/group-d1/CP2.md`; frame: `../../frames/group-d1/bga-zones.md` §0.
**Structural reference:** not on BGA; nearest BGA game: **Heat** (race board on top + player block).
**Live table:** the tutorial `/tables/32d8ef76-9785-43b7-a180-1f2ae31a2a0a`, measured in Claude in Chrome as Metiow (harness on robots.txt, pastes of 3 KB or less, one tab, paced 2.5 s).
- The tutorial shows GameView.
- Real tables will use the same view (SH6, option A).

## 1. Files
| file | what |
| --- | --- |
| `fit-proof.css` | the game's layout, scoped to `html.fp-el-dorado` (desktop ≥ 900, tablet/phone tabs < 900) |
| `fit-proof.js` | `FP_CFG['el-dorado']`: board selector, hover-zoom selector, tabs, zones and cards to measure |
| `../_shell/fit-proof-shell.{css,js}` | the group frame shared by all 11 games (§6.1) |
| `fit-proof.css` + «../_packed/» (فایل کارگاه طراحی؛ در این زیپ نیست) | the same code as pastes of 3 KB or less; order in «../LIVE-RUN.md» (فایل کارگاه طراحی؛ در این زیپ نیست) |
| «replica/» (فایل کارگاه طراحی؛ در این زیپ نیست) | offline results on the real renderer + engine (`group-d1-v2/replica/`), measure.json + PNGs |
| `live/SUMMARY.md` | the live numbers (§3) |
| `NOTES-proof.md` | the proof author's notes: replica test lines, zones, code rows, deviations, art |

## 2. Zone table (CP2 / reference → live DOM)
| CP2 zone | Live selector | How the proof does it |
|---|---|---|
| Race block (sand) | `.ed::before` | Sand surface behind the map and market. |
| Whole map, 620 wide (700 at 2560) | `.ed-board > .ed-mapi` (img + SVG overlay) | `--mw` 620/700, framed. The SVG targets and pawns scale with it. Nothing covers it. |
| Market: all types, 6 × 120 | `.ed-market .ed-market__row .ed-buy .ed-card--sm` | `repeat(6, 120px)` RTL beside the map. Count badge inside the corner. Title plus a «کارت‌های کم‌رنگ…» note (`::after`). |
| Column under 1450 (1440×900) | — | Market wraps under the map, as on CP2 at 1440. |
| Own block (white), «دست شما» | `.ed::after`, `.ed-me`, `.ed-hand` | Hand cards 150 wide. The fan overlap (−40 px) is removed, so cards wrap and don't overlap. Use/pay buttons sit under each card. End-turn bar below (on the live page it goes to the dock). |
| «ادامه با …» (active card) | `.ed-active` | Top of the own block. |
| In-felt crew list | `.ed-crew` | Hidden; the rail shows it. |
| In-felt turn pill | `.ed > .turn` | Hidden. |
| Tab «نقشه» | `[data-fp-tab=map]` | Whole map at the tab width. |
| Tab «بازار» | `[data-fp-tab=market]` | 5 × 124 on tablet, 3 × 100 on phone after the live-run patch (CP2: 130 and 112). |
| Tab «دست من» | `[data-fp-tab=mine]` | Hand, buttons. |

**Hover:** market and hand cards (×1.8). The zoom selector skips cards the active tab hides.

## 3. Measurements, live
Format: size[-tab] B(efore)/A(fter) page · flags (s = rail sticky) · audit fails · [covered, clipped, overlap, spill, offBoard, offX] · hover [tested, bad] · cards [w, h, count, overlaps].
```
1920x1080 B 1905x1654  f:noOverlap 0,0,3,0,0,0 {"market":[54,71,16,0],"hand":[108,142,4,3]}  (hand cards overlapping)
2560x1215 A 2545x1533 s f: 0,0,0,0,0,0 hv1,0 {"market":[120,158,16,0],"hand":[150,197,4,0]} map 700×1033
1920x1080 A 1905x1414 s f: 0,0,0,0,0,0 hv1,0 same cards; map 620×914, whole in the first screen
1440x900 A 1425x1961 s f:boardFits* 0 hv1,0 same cards; map 620×914 (whole, page scrolls)
768x1024 «نقشه» A 753x1594 f:boardFits* 0  map 699×1031
768x1024 «بازار» A 753x1304 f:boardFits (no map) 0 hv1,0 {"market":[124,163,16,0]}
768x1024 «دست من» A f:boardFits (no map) 0 hv1,0 {"hand":[130,171,4,0]}
390x844 «نقشه» A 375x1032 f:boardFits* 0 map 321×469
390x844 «بازار» A 375x1451 f:boardFits (no map) 0 hv1,0 {"market":[100,131,16,0]}
390x844 «دست من» A 375x976 f:boardFits (no map) 0 hv1,0 {"hand":[112,147,4,0]}
```
- **Before:** hand cards overlapped (3 overlaps), and market cards were 54×71.
- **After:** market 120×158 and hand 150×197 on desktop; no overlap anywhere.
- **Live fixes:**
  - At 768 the market row spilled by 11 px; market cards are now 124 wide.
  - At 390 the market row spilled by 23 px; market cards are now 100 wide (Heat, the reference, has 37×59 phone cards).


Offline replica numbers (same proof, tutorial step from NOTES (a)): «replica/measure.json» (فایل کارگاه طراحی؛ در این زیپ نیست).

## 4. Images
- **Replica shots:** `replica/<size>[-tab].png` and «-full.png» (تصویر در این زیپ نیست؛ متن کافی است). Live screenshots time out in the extension, so the visual reference is the replica plus the CP2 artboards.
- **Target:** صفحهٔ همان بازی روی بوم (جدول Canvas map در `design/HANDOFF-ALL.md`).

## 5. Remaining deviations from CP2 (what CSS could not do)
- **No deck/discard pile cards beside the hand** (see c).
- **The map is the printed image, not CP2's SVG hex drawing.** Hex costs are printed in the art, and the image looks soft at 620/700 px.
- **Market:** 16 card types instead of CP2's 18. The engine's market has 16.
- **Card heights:** 158 and 197 instead of 168 and 210, because of the art's ratio.
- **Market cards on tablet/phone:** 124/100 px, not 130/112, because of the live-run patch for the scrollbar-narrowed viewports.
- **1440×900:** the map doesn't fit the first screen. Its bottom ~130 px are below the fold, the same as CP2.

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

### 6.2 The Quest for El Dorado, file:line
Repo: `E:/AI/Claude/bgv-fit/repo` (identical to the `665b380` copies for this game).

| file:line | Today | Change |
|---|---|---|
| renderer.tsx:31, 46–47 | Map is a 372×553 image with an SVG overlay | At 620/700 px (CP2) it is upscaled 1.7–1.9× and soft. Ship a ≥ 1000 px map image, or draw the hexes in SVG (CP2 draws them with costs), keeping the same `center()` grid. |
| renderer.tsx:35–42 (`EdCard`) | Card faces 108×142 px | At 150 px (hand) and in the ×1.8 zoom they are soft. Ship ≥ 300 px faces, or draw the cards as HTML (art, name, symbol + value, cost, «یک‌بار»). CP2 cards are 120×168 and 150×210; ours are 120×158 and 150×197 (art ratio). |
| renderer.tsx:170–201, 203–218 | Market renders after your hand | Render the market next to the map, before your hand (CP2 race block). The proof uses grid placement. |
| renderer.tsx:177–193 | Hand has no deck or discard piles | Add a deck back with count and the discard top with count at the hand row's ends (CP2). Counts exist (`view.explorers[me].deck/discard`). |
| renderer.tsx:205 | Market title has no stock note | Add «هر نوع ۳ کارت · کارت‌های کم‌رنگ تمام شده‌اند». Show sold-out types faded, not as greyed-out buyable ones. |
| renderer.tsx:155–164 | `TurnIndicator` and crew list in the felt | Drop both in the table shell (the bar and rail show them). |
| renderer.css:3 | Map `min(372px, 100%)` | 620 (700 at ≥ 2400) on desktop, 100 % on tablet/phone (proof `--mw`). |
| renderer.css:14–15, 34 | Hand cards 108, market cards 54 in 5 columns | Hand 150, market 120 in 6 columns (proof lines 14–15, 22). |
| renderer.css:19–21 | Hand fan, `margin-inline-start: -40px` (cards overlap) | No overlap: wrap with a 14 px gap (proof lines 19, 21). |

## 7. Open
- Game art the CP2 target uses that the site doesn't ship (for the owner's GPT list):

- **Map:** a high-resolution map (≥ 1000 px), or the SVG hex map CP2 draws. The site ships a 372×553 map.
- **Cards:** larger card faces (≥ 300 px). The site ships 108×142.
- **Deck back:** a card back for the deck pile, which CP2 shows with the river-map back. The site has none in `games/el-dorado/src/art`.
