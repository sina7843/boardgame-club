# Terraforming Mars v2: BGA zones → our zones (CP1, 2026-11-27)

Rule 2 as the owner clarified it on 2026-11-27: exactly like BGA. The page scrolls; no component scrolls inside itself; nothing is shrunk to fit one screen; the hand and draft row stays at the top; cards are at least BGA's size; there is one merged top bar.

**Sources**
- BGA: «ref/bga-capture/terraforming-mars/» (فایل کارگاه طراحی؛ در این زیپ نیست). Spectator view of table 954075944: solo game with colonies and preludes, 31% progress. Rects come from `zones.json` at 1920×1080.
- Owner's screenshots: «ref/owner-bga/tm-bga-27in.webp» (تصویر در این زیپ نیست؛ متن کافی است) and «ref/owner-review-1126/03-bga-tm.webp» (تصویر در این زیپ نیست؛ متن کافی است) (2560 window, 2–3 players, about 10 automated cards).
- Ours: `artboards/TMv3-1920.html`, built by «work/build-v3.js» (فایل کارگاه طراحی؛ در این زیپ نیست) from the approved TM parts in `E:/AI/Claude/bgv-tm/tools`. Measures are in «work/zones-TMv3-1920.json» (فایل کارگاه طراحی؛ در این زیپ نیست).

**Compare images**
- [«میز بازی‌ها» › ۳. ترافورمینگ مارس](https://claude.ai/artifact/NhRomGy1qHDxcE3QoYedhU#page-tm): BGA on the left, ours on the right, first screen at 1920×1080, same scale, zone boxes A–H.
- [«میز بازی‌ها» › ۳. ترافورمینگ مارس](https://claude.ai/artifact/NhRomGy1qHDxcE3QoYedhU#page-tm): both whole pages at 50%. BGA's page is stitched from the top and bottom captures.

## Structure

BGA TM at 1920 and 1440 has one game column plus a sticky 240 px rail on the right. The page scrolls (2484 px tall at 1920).

The column runs, top to bottom:
1. colonies band;
2. own player area (header, then the stacks);
3. main board (below the fold at y = 1135);
4. other players' areas.

At 2560 BGA puts the main board beside the player area. That is covered in CP2.

Ours follows the same order in the same places. The only swap is the colonies band: we don't have colonies, so it becomes the hand and draft row the owner asked for.

## Zone table at 1920×1080

Rects are x, y, w, h in viewport px.

| | BGA zone | BGA rect / size | What it holds (BGA) | Our zone | Our rect / size | Notes |
| --- | --- | --- | --- | --- | --- | --- |
| A | top bar (62) + status strip (94) | 0,0,1920,62 + 2,75,1673,94 | logo/table, «X is playing their turn», action buttons | **merged top bar** `tv3-top` | 0,0,1920,60 (sticky) | back · name · status «نوبت شماست: کنش ۱ از ۲» · clock · 7 actions · pass · fa/EN · rules · chat · leave · ⋮, one row (leader decision) |
| B | colonies band | 2,216,1673,195, colony card 319 | colony tiles | **hand + draft row** `data-zone="hand"` | 12,80,1644,274; card **182×256** | One row at the top (owner). Colonies are not in our ruleset. Order: draft cards, then a divider, then the hand. It never wraps or scrolls. Past 8 cards they overlap, keeping their size, and hover or focus raises the full card (S1 portal). |
| C | player-board header | 3,411,1671,96 | name tag, corp logo, TR, 6 resources + production, tag counts | `tm-ahead` (approved part) | 22,376,1624,122 | Same content plus score, cards in hand, and city and greenery counts. |
| D | tableau: HQ (grid), Automated, Effects, Actions (stacks) | starts 3,507; columns 150–243 wide; played **162**, corp **228** | played cards in full, stacked to card height | `tm-secs`, HQ / Automated / Effects / Actions + Events (collapsed) | 22,508,1624,729; played **174×245**, corp **228×163** | Full height, no inner scroll, BGA bands (green 0.19, blue 0.46). Events: BGA shows no column, so ours is a collapsed header with a count (no face art for 009/078). |
| E | main board: parameters, hex map, standard projects, milestones, awards | 353,1135,972,758 (hex map 622×560) | everything printed on the board | `tm-boardzone` (Tharsis art with all of these printed + plates for draw, discard and generation) | 344,1259,**980×824** | Centred under the player area as on BGA. Width ≥ BGA's 972. Below the fold on both. |
| F | rail: spectator box, parameter bar, player panels (191 each) | 1680,75,240 (sticky) | per player: corp, TR, cards, resources + production grid, tags | `tm-rail`: tools + parameters (71), 4 panels in turn order | 1668,80,**240** (sticky, capped at the viewport) | Same order and width as BGA (240, below GLOBAL-SPEC's 280 minimum: BGA wins). |
| G | game log | 1680,502,240,1014 (scrolls inside) | log feed | `tm-log` | below the panels, fills the rest of the rail | The only inner scroll (a feed). With 4 players at 1080 only about 40 px shows: see open point 3. |
| H | other players' areas | below the main board (owner's 2560 shot: next board at y≈1215) | header + stacks per player | 3 × `tm-player`, turn order | from y=2097, 1644 wide each | As on BGA. The rejected one-screen version swapped boards with tabs; that is removed. |

**Page height:** BGA 2484 px; ours 3844 px. Ours has 4 players against BGA's solo, and a 10-card automated stack. No component scrolls inside itself; the only inner scroller is the log (measured).

## Card size against BGA at the same window

| | BGA 2560 / 1920 / 1440 | ours 1920 | plan for CP2 |
| --- | --- | --- | --- |
| played card | 182 / 162 / 135 | 174 (+7%) | 2560 ≥ 182, 1440 ≥ 140 |
| corporation | 256 / 228 / 190 | 228 (=) | 2560 ≥ 256, 1440 ≥ 190 |
| hand / draft card | not visible to spectators | 182 | kept ≥ the played card at every size |
| main board width | 1094 / 972 / 810 | 980 | 2560 beside the player area (≥ 1094), 1440 ≥ 810 |

## Open points for the leader

1. **Where BGA's hand strip sits.** For a spectator, BGA's `#allcards` strip sits at the bottom (y = 1915 at 1920, empty). The owner says the playable and draft cards are "always in ONE row at the top", so the row is at the top. Please confirm; no player-view capture exists.
2. **Draft and generation 1 in one row.**
   - Draft: 4 draft cards, then a divider, then the hand.
   - Generation 1: 2 corporations and 10 cards in the same row. They keep their size and overlap, never wrap or scroll; the full card shows on hover or focus.
   - The alternative is to wrap to a second row only in generation 1. My recommendation is overlap.
3. **Rail with 4 players.** Our panels are about 215 px each against BGA's 191, so at 1080 the log keeps only about 40 px. In CP2 I'll bring panels to about 190 px (corp logo on the name line, tags in one row). The alternative is to let the rail scroll with the page as BGA's does.
4. **Merged top bar at 1440.** At 1440 the 7 action buttons won't fit in one row, so the less-used ones go under «بیشتر ▾» in CP2. Gaia uses the same pattern with «تبدیل‌ها ▾».
5. **Earlier one-screen variant.** «artboards/TMv2-1920.html» (فایل کارگاه طراحی؛ در این زیپ نیست) and [«میز بازی‌ها» › ۳. ترافورمینگ مارس](https://claude.ai/artifact/NhRomGy1qHDxcE3QoYedhU#page-tm) follow the withdrawn one-screen rule. They are kept for reference only and are not for review.

**Kept from the brief:** S1 (the hover preview is portalled on top and placed with `bgvPlaceLayer`) is part of CP2 and CP3. No game art was invented: card faces come from the 36 TM faces we have.

---

# CP2: all sizes (2026-11-27)

The leader passed CP1 and answered its open points:
- the hand and draft row stays at the top;
- generation 1 wraps to a second row (no overlap);
- rail panels are trimmed to about 190 px;
- «بیشتر ▾» is used at 1440;
- the 240 px rail is approved.

**Builder:** «work/build-v3.js» (فایل کارگاه طراحی؛ در این زیپ نیست), which writes `artboards/TMv3-*.html`. Full-page shots are in «artboards/shots/» (فایل کارگاه طراحی؛ در این زیپ نیست).

**Measure files:** `work/zones-TMv3-*.json` (zones, card px, panel heights, inner scrollers, anything out of frame, the S1 check).

## Desktop

| size | arrangement (= BGA) | hand | played | corp | board | rail | inner scrollers | page |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| 2560×1215 | hand row on top; **player area left, board right** (BGA wide); others below | 190 | 190 (BGA 182) | 256 (= BGA) | 1100×925 (BGA 1094), 90% on the first screen (BGA 92%) | 240 sticky, 4 panels + log | log only | 3175 |
| 2560×1440 | as 2560×1215 (`TMv3-2560x1440`) | 190 | 190 | 256 | 1100×927, **100%** on the first screen | 240 sticky | none | 3175 |
| 1920×1080 | hand row; player area full width; board centred below; others below | 182 | 174 (BGA 162) | 228 (=) | 980×824 (BGA 972) | 240 sticky, panels 191–205, log ≈100 px | log only | 3844 |
| 1440×900 | same as 1920 | 140 | 140 (BGA 135) | 190 (=) | 820×690 (BGA 810) | 240, **flows with the page** (4 panels + log don't fit 900; nothing clipped), log 360 feed | log only | 3314 |

- **Hand row.**
  - One row whenever the cards fit.
  - Past that it wraps to another row: never overlap, never shrink, never scroll.
  - At 1440 the head is narrower (64 px), so 7 cards at 140 still fit one row.
  - Generation 1 (`TMv3-1920-Gen1`) is 2 corporations (358×256, at hand-card height), a divider, then 10 cards, wrapping to 2 rows.
- **Top bar at 1440** (`TMv3-1440-More`). Kept in the bar: Play card, Standard project, Card action and Pass. «بیشتر ▾» opens a menu on `--z-pop` with Claim milestone, Fund award, Heat → temperature and Plants → greenery. «ترک میز» becomes an icon.
- **S1** (`TMv3-1920-Hover`).
  - Hovering the first playable hand card shows its preview: portalled on `<body>`, position fixed, `--z-pop`, placed by `audit/hover-place.js`.
  - It lands at side `inline-end` at 789,8 (356×533) and covers the top bar.
  - 25 of 25 sample points hit the preview, so it is on top of the bar.
  - The trigger card stays uncovered.
- **Rail panels:** 191–205 px. The corp logo sits on the TR row, and the tags are 2 rows of 24 px. At 1920 with 4 players the log shows about 100 px.

## Tablet and phone (BGA mobile order as tabs)

BGA mobile is one column: rail on top, colonies, player area, board. Ours:
- the game bar;
- the players strip (approved TM `hud`);
- the turn row;
- 3 tabs: «دست و تابلو» | «مریخ» | «بازیکنان»;
- the content;
- a sticky action dock.

The page scrolls only between whole zones, and nothing scrolls inside a section.

| size | «دست و تابلو» | «مریخ» | «بازیکنان» |
| --- | --- | --- | --- |
| 768×1024 | hand 4 columns (177 px), then my area: corp 300 (BGA 216), stacks 3 columns at 170 (BGA 154) | board 768×646 (BGA 766), edge to edge, zoom +/− on the margin | panels 2 columns, then the others' areas |
| 390×844 | hand 2 columns (172 px), then my area: corp 330 (BGA 110), stacks 2 columns at 160 (BGA 78) | board 390×328 (BGA 388) | panels 1 column, then the others' areas |

Inner scrollers: none on any tablet or phone tab. Out of frame: 0.

## Compare images
- [«میز بازی‌ها» › ۳. ترافورمینگ مارس](https://claude.ai/artifact/NhRomGy1qHDxcE3QoYedhU#page-tm), «cp2-1920-first-screen.png» (تصویر در این زیپ نیست؛ متن کافی است), «cp2-1440-first-screen.png» (تصویر در این زیپ نیست؛ متن کافی است): BGA capture left, ours right, first screen, same scale, zone boxes.
- [«میز بازی‌ها» › ۳. ترافورمینگ مارس](https://claude.ai/artifact/NhRomGy1qHDxcE3QoYedhU#page-tm): ours only (no BGA capture exists at that size).
- [«میز بازی‌ها» › ۳. ترافورمینگ مارس](https://claude.ai/artifact/NhRomGy1qHDxcE3QoYedhU#page-tm), «cp2-1920-gen1-wrap.png» (تصویر در این زیپ نیست؛ متن کافی است), «cp2-1440-more-menu.png» (تصویر در این زیپ نیست؛ متن کافی است).
- [«میز بازی‌ها» › ۳. ترافورمینگ مارس](https://claude.ai/artifact/NhRomGy1qHDxcE3QoYedhU#page-tm), «cp2-390-tabs.png» (تصویر در این زیپ نیست؛ متن کافی است): the 3 tabs side by side, full page.

## Still open for CP3

- The live proof on the tutorial DOM, audit v2.1, and the REPORT with file:line changes.


## F1 fix (2026-11-28)
Independent re-check, F1: at 390 in the «بازیکنان» tab of the live proof, the HQ corporation card (300 px) spilled out of the phone grid's half-width cell.
- **Fixed** in `games/terraforming-mars/fit-proof.css`: HQ spans the row and the corporation card gets `max-inline-size: 100%`.
- **Artboards** `TMv3-390-*` and `TMv3-768-*` were re-rendered with two more tidies: section heads shrink, and zones don't flex-shrink under the dock.
- **Measured:** spill 0 and no covered «≡».
- **Updated:** [«میز بازی‌ها» › ۳. ترافورمینگ مارس](https://claude.ai/artifact/NhRomGy1qHDxcE3QoYedhU#page-tm) and [«میز بازی‌ها» › ۳. ترافورمینگ مارس](https://claude.ai/artifact/NhRomGy1qHDxcE3QoYedhU#page-tm).
