# Brass v2: BGA zones mapped to our zones (CP1)

Worker: `bgv-brass-v2` · 2026-11-27 · brief: `REDESIGN-BGA.md` (scroll rule of 2026-11-27: the page may scroll as on BGA; no component scrolls inside itself or is shrunk; cards ≥ BGA; one merged top bar).

**Reference = BGA *Brass: Lancashire*.** BGA has no *Birmingham* (`gamepanel?game=brassbirmingham` returns "Game not found"; Lancashire is game id 2359), and both share one table layout. The Lancashire-only pieces (the separate coal/iron market board, the distant cotton market) map to things printed **on** our Birmingham board (coal and iron markets, merchants), so they get no zone of their own.

**Captures:** my own, of table 954077731 (3 players, move 42): «ref/bga/1920x1080.png» (تصویر در این زیپ نیست؛ متن کافی است), «-scrolled.png» (تصویر در این زیپ نیست؛ متن کافی است), `zones.json`. The Sonnet capture «ref/bga-capture/brass/» (فایل کارگاه طراحی؛ در این زیپ نیست) (table 954086492, 2 players) gives the same numbers at 1920 and adds 2560 and 1440. BGA's game CSS/JS is saved in «ref/bga/» (فایل کارگاه طراحی؛ در این زیپ نیست) (`brasslancashire.css`, `Cards.js`, `Players.js`, `game.js`) for the player-only zones.

**Source of each row:** **M** = measured · **D** = derived from BGA's CSS/JS (spectators don't see it) · **L** = Lancashire-only.

## 1. Zone table at 1920×1080

| # | BGA zone | Src | BGA: where, size (x,y,w,h) | Shown | Ours: where, size | Match |
|---|---|---|---|---|---|---|
| 1 | Top bar (table info) + status strip (`#page-title`: who acts, the action buttons) | M | 0,0 1920×63 + 2,68 1673×52 | always | **one merged top bar**, 12,12 1896×60: back, game name, «نوبت شماست · اقدام ۱ از ۲», the 7 actions with costs, clock, Back, Confirm, rules/chat/leave/menu | merged as asked |
| 2 | Map box (`#brass-main-container`): board + helpers, `overflow:hidden`, pan/zoom | M | 2,125 1673×930 | always | map box 12,84 1624×974 | same place |
| 3 | Board, centred; **size = 0.546 × column width** (914 at 1920, 1264 at 2560, 654 at 1440). At 2560 BGA clips it top and bottom | M | 411,180 914×914 | always | **950×950** on the artboard (0.585 × column); **958** on the live proof (62 % of the live column, which has a 59 px outer gutter), always shown whole | ≥ BGA ✓ |
| 4 | Era / round / deck counter | M | top-left, 232×82 | always | top-left margin of the map box, 313×165 | ✓ |
| 5 | Zoom − slider + home, canal/rail switch, link-cost helpers | M | left edge, ~142×220 | always | under row 4: zoom −, +, whole board, player aid; link costs are printed on our board | ✓ |
| 6 | Coal/iron market board | M, L | top-right over the map, 183×266 | always | printed on our board's right side, at board size | on the board ✓ |
| 7 | Distant cotton market | M, L | left, 232×145 | always | Birmingham's merchants, printed on the board | on the board ✓ |
| 8 | **Own mat overview** (`#player-mat-overview`): next tile of each industry; click opens the full mat in a modal | D | `top:0; left:calc(50% − 502px); width:1004px` → 335,125 1004×148, over the top of the map | seated player | right margin of the map box, 313×548: the next tile of each of the 6 industries (64 px tile, level, «۳ از این سطح · ۱۱ در کل»), «صفحهٔ کامل» opens the full mat (BGA modal) | top ✓; beside the board, not over it |
| 9 | **Hand.** BGA setting «Hand of cards»: desktop default (`isMobile=false`, `isTouch=false`) = floating fan over the bottom-left of the map; option «Below the board» = `#player-cards`, a centred wrapping row under the map box (page scroll). Card scale default 40 → **150×210** (applied at setup) | D (+ M for the row: 2,1055 1673×193) | fan ≈ 0,870 560×210; row at y 1055 | seated player | the **«below the board» row**: 12,1070 1624×289, **8 cards 160×225 in one row**, legal card raised with a check | position = BGA option ✓, cards > BGA ✓ |
| 10 | Player panels: name, VP, money, income, links, loans, partial income track, next tile per industry with «+» (opens that player's mat modal) | M | right rail 240, panels 250×~200 | always, sticky | rail 260, sticky; 4 panels × 206 with the same rows | ✓ |
| 11 | Other players' full mats | D | modal from the panel «+» | on click | dialog from the panel «+» | ✓ |
| 12 | Log | M | rail, under the panels, 240 wide, long | always (feed) | rail, under the panels, 260×300 feed (the only inner scroll) | ✓ |
| 13 | Tabs | M | none on desktop (mobile < 1140 moves the mat strip and hand to `#brass-top-holder` / `#brass-bottom-holder`) | – | none on desktop; phone/tablet at CP2 | ✓ |

Measured on our artboard: no component scrolls inside itself (`innerScroll: []`; only the log feed is excluded), nothing truncated, top bar fits in one row. The page is 1371 tall at 1920 (BGA's is 2159 with footers); the hand row starts at y 1070, as BGA's «below the board» row does at 1055.

## 2. Desktop sizes (CP2, ours measured; BGA numbers from «ref/bga-capture/brass/zones.json» (فایل کارگاه طراحی؛ در این زیپ نیست))

| | 2560×1440 | 2560×1215 | 1920×1080 | 1440×900 |
|---|---|---|---|---|
| BGA board | – (not captured; same width as 2560×1215 → 1264) | 1264 (M, cut top and bottom by its box) | 914 (M) | 654 (M) |
| **Ours board** | **1324**, whole ✓ | **1324**, whole ✓ | **950** ✓ | **669** ✓ |
| BGA hand card | 150×210 (D) | 150×210 | 150×210 | 150×210 |
| **Ours hand** | 160×225, one row, 12 px gaps ✓ | same ✓ | same ✓ | 160×225, **wraps to a second row (6 + 2), no overlap** (CP2 fix) |
| Hand row starts at | y 1444 | y 1444 (BGA 1190) | y 1070 (BGA 1055) | y 824 (BGA 875) |
| Rail | 260, panels 206, log 300 | same | same | same |
| Page height | 1745 | 1745 | 1371 | 1365 |
| Inner scroll / truncation / overflow | none | none | none | none (action costs hidden in the bar below 1700 px wide) |

**Left margin of the map box (leader's note at CP1):** filled with Birmingham's at-a-glance state, never over the board:
1. era, round x of 8, draw deck, wild location / wild industry piles, cards left before the era ends;
2. coal and iron market: current buy price, sell price to the dearest empty space (or «پر است»), cubes x/14 and x/10;
3. link costs: canal £3; one rail £5 + coal; two rails £15 + 2 coal + beer, with the current era highlighted;
4. zoom −, +, whole board, player aid.

Merchants' beer and turn order are printed on the board, so they are not repeated. At 1440 the margin is 213 px, so the cards wrap their text and the map box grows 59 px below the board (the board is not shrunk).

## 3. Tablet and phone (CP2): BGA's mobile column, grouped in tabs

BGA's mobile layout (< 1140 px, captures `768x1024`, `390x844`) is a single column: player panels on top, the status strip, the own-mat strip (`#brass-top-holder`), the board **cropped and pannable** (1013 px at 768, 513 px at 390, starting off-screen), round counter and markets (`#brass-bottom-holder`), then the hand. Ours keeps that order inside three tabs, under an always-visible top:

- **Always on top:** merged bar (back, «نوبت شما · اقدام ۱ از ۲», Confirm, menu), then the action buttons (wrap; 3 per row on phone, costs hidden), clock, Back, then a 4-player strip (avatar, name, VP, money; 2×2 on phone, 4 across on tablet).
- **Tab «نقشه»:** the board **whole at zoom 1** (366 px phone, 752 px tablet; BGA crops it), the zoom buttons under the board (not over it), then the era / market / link-cost cards (BGA's bottom holder).
- **Tab «دست من»:** the 8 cards at 160×225 (≥ BGA), 2 per row on phone, 4 per row on tablet, then the own-mat overview with «صفحهٔ کامل».
- **Tab «بازیکنان»:** the 4 full panels (1 column phone, 2 tablet), then the log feed.

Measured: no inner scroll, no truncation, no sideways overflow, top bar fits, at both sizes and every tab. The page scrolls only between whole zones (phone: «نقشه» 1413, «دست من» 2019, «بازیکنان» 1613 px tall).

## 4. Where we differ from BGA (decided at CP1)

| Row | BGA | Ours | Leader |
|---|---|---|---|
| A. Hand position | default: floating fan over the map's bottom-left; option: row below the map | BGA's «below the board» row | ✓ |
| B. Own mat overview | 1004×148 strip over the top centre of the map | same content in the right margin of the map box | ✓ |
| C. Top bar | two bars (table info 63 + status 52) | one merged bar (60) | ✓ |
| D. Mobile board | cropped, pannable from the first view | whole at zoom 1, pinch to zoom | new at CP2 |
| E. Mobile layout | one long column | the same zones in 3 tabs (brief rule 5) | new at CP2 |

## 5. Files

- **Side-by-sides, 1:1** (BGA left, ours right; blue = measured, dashed amber = derived player-only zones, green = ours): [«میز بازی‌ها» › ۴. برس](https://claude.ai/artifact/NhRomGy1qHDxcE3QoYedhU#page-brass), [«میز بازی‌ها» › ۴. برس](https://claude.ai/artifact/NhRomGy1qHDxcE3QoYedhU#page-brass), [«میز بازی‌ها» › ۴. برس](https://claude.ai/artifact/NhRomGy1qHDxcE3QoYedhU#page-brass)
- Ours, whole pages: [«میز بازی‌ها» › ۴. برس](https://claude.ai/artifact/NhRomGy1qHDxcE3QoYedhU#page-brass), [«میز بازی‌ها» › ۴. برس](https://claude.ai/artifact/NhRomGy1qHDxcE3QoYedhU#page-brass), [«میز بازی‌ها» › ۴. برس](https://claude.ai/artifact/NhRomGy1qHDxcE3QoYedhU#page-brass)
- Tablet and phone, all three tabs side by side: [«میز بازی‌ها» › ۴. برس](https://claude.ai/artifact/NhRomGy1qHDxcE3QoYedhU#page-brass), [«میز بازی‌ها» › ۴. برس](https://claude.ai/artifact/NhRomGy1qHDxcE3QoYedhU#page-brass)
- Artboards (PNG first screen + whole page): [«میز بازی‌ها» › ۴. برس](https://claude.ai/artifact/NhRomGy1qHDxcE3QoYedhU#page-brass); HTML: `artboards/project/brass/Brass-v2-<w>x<h>[-tab].html` (2560×1440, 2560×1215, 1920×1080, 1440×900; 768×1024 and 390×844 × map / hand / players)
- Tools: «tools/build-v2.js» (فایل کارگاه طراحی؛ در این زیپ نیست) (new layout; reuses only the old component parts `board`, `panel`, `handCard`, `kinds` from «workers/brass/tools» (فایل کارگاه طراحی؛ در این زیپ نیست)), «tools/measure.js» (فایل کارگاه طراحی؛ در این زیپ نیست), «tools/gen-boxes.js» (فایل کارگاه طراحی؛ در این زیپ نیست), «tools/sbs.py» (فایل کارگاه طراحی؛ در این زیپ نیست), «tools/cdp.js» (فایل کارگاه طراحی؛ در این زیپ نیست)

Notes: board, panels and mat come from the engine mock (Rail Era, round 6). The hand shows 8 cards, the worst case (the mock's own 6 plus 2 from the same seed's opening hand), so that panel shows 8. Only our Birmingham art is used. The superseded one-screen draft is kept as «tools/build-v2-onescreen.js.bak» (فایل کارگاه طراحی؛ در این زیپ نیست).

## 6. CP3 notes (live proof, 2026-11-27)

- **Board share:** the live game column is narrower than the artboard's (59 px outer gutter, 260 px rail), so the proof uses **62 %** of the column. Live board px: 660 / 958 / 1355 at 1440 / 1920 / 2560 (BGA 654 / 914 / 1264).
- **Rail (decided by the leader, 2026-11-27):** sticky only when the whole rail fits the viewport, static otherwise, so the panels are never cut. The artboards (an inline script) and the proof (`fit-proof.js` toggles `.fp-rail-sticky`) both do this. With 4 panels plus the log (1152 px), the artboard rail is static at 1080 and 1215 and sticky at 2560×1440. TM does the same at 1440.
- Live results: `games/brass/REPORT.md` §2.
