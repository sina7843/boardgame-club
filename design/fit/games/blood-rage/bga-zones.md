# Blood Rage v2: BGA zones → BGV zones (CP1, 2026-11-27)

**Sources:** BGA capture «ref/bga-capture/blood-rage/» (فایل کارگاه طراحی؛ در این زیپ نیست) (table 953669824, spectator, 3 players; `zones.json`); the owner's screenshot «ref/owner-review-1126/04-bga-blood-rage.webp» (تصویر در این زیپ نیست؛ متن کافی است); BGA's own client `bgv-qa/round2/dl/bloodrage/bloodrage.js` (`cardwidth=150`, `cardheight=230`; DOM `#o-map` → `#o-draft` → `#o-hand` → `#br_clansheets`); game rules `games/blood-rage/src/rules.ts` (`DEAL = 8`, `HAND_PICKS = 6`, one card kept per Age).

**Ours:** «artboards/_qa-BR2-Draft-1920.html» (فایل کارگاه طراحی؛ در این زیپ نیست) and `_qa-BR2-Action-1920.html`, built by `gen/build.js` (the approved v1.0 parts, read-only; new layout only). Rects come from `renders/rects.json` (`gen/render.js`, exact viewport inside an iframe).

**Compare (1920×1080, 1:1, BGA left):**
- [«میز بازی‌ها» › ۶. بلاد ریج](https://claude.ai/artifact/NhRomGy1qHDxcE3QoYedhU#page-blood-rage) shows the worst case: Age 2 draft, 6-card pack + 3 kept = 9 cards.
- [«میز بازی‌ها» › ۶. بلاد ریج](https://claude.ai/artifact/NhRomGy1qHDxcE3QoYedhU#page-blood-rage) shows the action phase with 5 cards.

## 1. Zone table (1920×1080)

| # | BGA zone (selector) | What it holds | BGA place / size at 1920×1080 | Always visible on BGA? | BGV zone | Ours at 1920×1080 |
|---|---|---|---|---|---|---|
| 1 | Top bar `#topbar` | Site bar, table info | 0–62, full width | yes | GameBar (DS) | 12–68 (56 + page pad), full width |
| 2 | Page title `#page-title` | «X chooses an action» + action buttons | y 75, 1673×52, centred | yes (sticky) | Status bar `.bdr-bar`: one line, centred. The cost/effect note moved to an (i) tooltip. | y 80, 1584×55 |
| 3 | Map box `#o-map` | Sea + island map (`#map`), tokens | y 132, 1673×**864** (80vh); map 950×950, overflows the box; island ≈ **830** tall | yes | Map box `.bdr-mapbox[data-fit-board]`: takes all free height. The board is drawn 105% of the box height, which crops only the transparent margin of the art. | y 143, 1584×**661**; island **629×647** |
| 3a | Logo | Blood Rage logo | top-left on the sea | yes | same | top-left |
| 3b | Zoom `button-zoom-*` | + / reset / − | left, middle | yes | same: + / fit / − | left, middle |
| 3c | Age badge `button-age` + `#br-pager` ↑↓ | Age n (opens the age track); page up/down to the map or the hand | top-right | yes | Age badge, same place. The ↑↓ pair becomes the switch **map ↔ clan sheets** (see D3), because our page has nothing to scroll to. | top-right |
| 3d | Valhalla (n), archive, discard | Bottom-left buttons | bottom-left | yes | same | bottom-left |
| 4 | Draft `#o-draft` | «Choose one card to keep»: the pack, 8 → 3 cards | below the map, **below the fold** | only during the draft | **One card row** `.bdr-band`, group 1 «یک کارت نگه دارید» (legend on the band edge) | y 812, cards **150×230** |
| 5 | Hand `#o-hand` «My Hand» | Cards in hand, 150×230, up to 7 (6 drafted + 1 kept from the last Age) | below the draft, below the fold | no (scroll); hidden for spectators | Same row, group 2 «دست من» (in the draft) or the only group (action, battle, discard) | same row, 150×230 |
| 6 | Clan-sheet header (name, «Reserve: n», «Quests: n») | Opens the reserve / quests dialogs | top of each clan sheet, below the hand (the owner's spectator shot shows it right under the map because spectators have no hand) | no | **Mine**: the end of the card row: clan icon + name, «ذخیره: n», «مأموریت‌ها: n», «صفحه‌های قبیله» | x 23, 136×230 inside the band |
| 7 | Clan sheets `#br_clansheets` | Per player: clan card + 8 upgrade slots, all 150×230, one 230 px row each (wraps to 2 rows at 1440) | y 1006, 1673×1088 (3 players); about 6% visible on the first screen | no (page scroll) | **Open: D3.** Proposal: the map box swaps to «صفحه‌های قبیله» through the pager switch. The card row and rail stay. | not on the first screen |
| 8 | Rail `#right-side` | Player panels, 240×199 each, then the log (1014 tall, inner scroll) | x 1680, 240 wide, sticky | panels yes, log partly | Rail 300 (GLOBAL-SPEC): BGA panels (clan, glory, rage box, cards in hand, first-player horn, rage / axes / horns x/max, «جزئیات آمار»), then the log as a fixed-height feed | x 1608, 300 wide; panels 300×191; log 192 tall, latest entries |

**Same frame in every phase.** Only the card row and the status bar change:
- Draft: pack group + hand group.
- Action and battle: the hand; in a battle, the battle cards are selectable.
- Discard: the hand, choose one to keep.
- Age end: Ragnarök, quests and Valhalla stay on the map and in the dialogs, as on BGA.

Measured on our render: page scroll 0×0, no inner scroll zone, 0 clipped cards or buttons.

## 2. Map size vs BGA (the island compared with the island; the map elements differ in transparent margin)

| Viewport | BGA map box | BGA map el. | BGA island (≈0.874 of el.) | Ours: map box | Ours: island | Ours / BGA |
|---|---|---|---|---|---|---|
| 2560×1215 | 2313×972 | 1069 | ≈934 | 2224×796 | 780 | **84%** |
| 1920×1080 | 1673×864 | 950 | ≈830 | 1584×661 | 647 | **78%** |
| 1440×900 | 1193×720 | 792 | ≈692 | 1104×481 | 471 | **68%** |

BGA reaches 80vh only because its hand and clan sheets sit below the fold. On one screen, a row of BGA-size cards (230 + legend 14 + pad 10 = 254) plus the status bar is what limits the map.

## 3. Decisions for the leader

- **D1: map smaller than BGA's (78% at 1920).** The rules «map as large as BGA's», «cards ≥ BGA's» and «one screen» cannot all hold. The cheapest gain is shared with the sibling games, so I have not applied it alone:
  - Merge the GameBar and the status bar into one 56 px row. That gives about +60 px of map.
  - With it the island would be ≈706 (85%) at 1920, ≈840 (90%) at 2560 and ≈530 (77%) at 1440.
  - My recommendation: merge, if the frame owner agrees for all five games.
- **D2: width at 1440 (L tier).** The game column is 1104 px. Nine cards at 150 need 1414 px, so the worst-case draft row cannot be one row at BGA size. At 1440, BGA itself wraps the draft (8 × 150) and the clan sheets onto two rows.
  - Option A: cards = min(150, fit). Action (≤7) gets about 128 px, the worst draft (9) about 97 px.
  - **Option B (recommended):** at L only, the rail goes to 240 (BGA's own width) and «ذخیره / مأموریت‌ها» move to the map's bottom-left, beside Valhalla. Action (≤7) stays at **150**; the worst draft (9) gets about **119** px (79% of BGA), still one row.
- **D3: clan sheets (played upgrades).** BGA puts them below the fold at full 150×230. They cannot also fit on one screen beside the map and the card row.
  - **Proposal:** BGA's pager arrows (top-right, under the Age badge) become the switch «نقشه ↔ صفحه‌های قبیله». The map box then shows every clan sheet at 150×230, mine first; the card row and the rail never move.
  - The «صفحه‌های قبیله» button in the card row does the same.
  - The brief grants tabs only to Gaia, so I am asking rather than assuming. Alternatives:
    - (b) a full-width layer over the map;
    - (c) my own sheet at 0.65 scale in the card row (breaks the card-size rule).
- **Spec deviation (deliberate, to follow BGA):** zoom, logo, Age and Valhalla sit on the map's **sea**, never on the island, as on BGA. GLOBAL-SPEC §4 asks for a toolbar row above the board. At 1920 the island leaves about 450 px of sea on each side, so no control covers a province.

## 4. Not done yet (CP2)
- Artboards at 2560×1215, 2560×1440, 1440×900 (after D1, D2 and D3), then 768×1024 and 390×844 tabs.
- Battle and age-end frames, the clan-sheets view, and the hover tip through `bgvPlaceLayer`.
- Rail at 5 players: panels 191 × 5 leaves the log about 40 px, so the panels need one more compact step.

---

# CP2 (2026-11-27): scroll rule "exactly like BGA" + D1, D2, D3

**What changed after CP1:**
- The owner's rule 2 now lets the page scroll as on BGA.
- The map box is BGA's 80vh again.
- The card row sits right below the map at 150×230 and wraps to a second line when narrow.
- BGA's clan sheets come back below the card row.
- D1: one sticky top row (GameBar + status).
- D2: rail 240 at L.
- D3: the map ↔ clan-sheets switch in the map box.
- The CP1 one-screen generator is kept as `gen/build-cp1.js`; the current one is `gen/build.js` + `gen/desk-css.js`.

## Zones (desktop; page order top to bottom)
| BGA | BGV v2 |
|---|---|
| `#topbar` + `#page-title` (62 + 52, title sticky) | ONE sticky row, 56 px: back, game name, status text + (i) + its buttons + clock, chat, leave, ⋮. At L the language toggle moves to ⋮ |
| `#o-map`, 80vh, map 110% of the box | Map box, 80vh; board 105% of the box, so the island is 98% of the box height. Logo, zoom, Age, Valhalla on the sea. Pager ↑↓ = map ↔ clan sheets (D3) |
| `#o-draft` + `#o-hand` (two rows, 150×230) | ONE card row (draft pick + hand), 150×230, with reserve / quests / «صفحه‌های قبیله» at its end. At 1440 the 9-card draft wraps to 2 lines |
| `#br_clansheets`: per player, clan card + 8 slots of 150×230; wraps 5+4 at 1440 | Same: mine first, then turn order. 9 in a row at ≥1530 px of column, otherwise 5+4 |
| Rail 240, sticky: panels 199 + log | Rail 300 at XL / 240 at L, sticky: BGA panels (~191) + log feed (the only inner scroll, a feed) |

## Numbers (rects from `renders/rects.json`; BGA from «ref/bga-capture/blood-rage/zones.json» (فایل کارگاه طراحی؛ در این زیپ نیست))
| Viewport | BGA map box | BGA island | Ours: map box | **Ours: island** | Card row y / card | Page height (BGA / ours) |
|---|---|---|---|---|---|---|
| 2560×1215 | 2313×972 | ≈934 | 2224×972 | **952** (102%) | 1060 / 150×230 | 2672 / 2786 |
| 2560×1440 | n/a | ≈1110 (80vh) | 2224×1152 | **1128** | 1240 / 150×230 | n/a / 2966 |
| 1920×1080 | 1673×864 | ≈830 | 1584×864 | **846** (102%) | 952 / 150×230 | 2564 / 2678 |
| 1440×900 | 1193×720 | ≈692 | 1164×720 | **705** (102%) | 808 / 150×230 (9-card draft = 2 lines) | 3140 / 3494 (draft 3750) |

- Clan sheets below: every slot 150×230 at every size.
- Clan-sheets view in the map box (D3), with rows fitted to the box: slot 143 px at 2560×1215, 125 at 1920 and 99 at 1440. The full 150 px sheets are always below.
- Inner scroll: only the log feed (`bgv-card` / `bdr-log`); no component scrolls inside itself. Horizontal page scroll 0; 0 cards, slots or buttons off-screen.
- Phone and tablet: the v1 tab frame (نقشه / دست / قبیلهٔ من / بازیکنان). The map tab fits between the header and the dock. The hand, clan and battle tabs let the page scroll between zones, with no section scroll (by 33–118 px at 390).

## Files
- Side-by-sides (BGA left, 1:1, first screen):
  - [«میز بازی‌ها» › ۶. بلاد ریج](https://claude.ai/artifact/NhRomGy1qHDxcE3QoYedhU#page-blood-rage)
  - [«میز بازی‌ها» › ۶. بلاد ریج](https://claude.ai/artifact/NhRomGy1qHDxcE3QoYedhU#page-blood-rage)
  - [«میز بازی‌ها» › ۶. بلاد ریج](https://claude.ai/artifact/NhRomGy1qHDxcE3QoYedhU#page-blood-rage)
  - [«میز بازی‌ها» › ۶. بلاد ریج](https://claude.ai/artifact/NhRomGy1qHDxcE3QoYedhU#page-blood-rage)
- Renders: `renders/<id>.png` (first screen) and `<id>-full.png` (whole page) for:
  - Action and Draft at 2560×1215, 2560×1440, 1920×1080 and 1440×900;
  - Sheets (D3) at 2560×1215, 1920 and 1440;
  - Battle and Discard at 1920 and 1440;
  - phone/tablet: Map, Draft (hand), Clan and Battle tabs at 768×1024 and 390×844.
- Artboards: `artboards/<id>.dc.html` (canvas format) + `_qa-<id>.html`.
- The Action renders show the hover tip on the 2nd card (portal, `bgvPlaceLayer`, z 55).

## Open / next (CP3)
- At 1440 with 4 players the rail's log gets almost no height: 4 panels fill the sticky rail, and the log is below them.
- CP3: `fit-proof.css/js` on the live tutorial table, audit v2.1, REPORT with file:line.


## CP3 note (2026-11-27)
The map box is now **82vh with the board at 100% of its height** (was 80vh with the board at 105%), so nothing sits outside the box (audit `noOffBoard`). Island: 929 / 1101 / 826 / 688 at 2560×1215 / 2560×1440 / 1920 / 1440, the same on the live proof and on the re-rendered artboards (`renders/rects.json`). Live results: `games/blood-rage/REPORT.md` and `measurements.json`.
