# Gaia Project v2: BGA zones → BGV zones (CP1)

Worker `bgv-gaia-v2` · 2026-11-26 · brief: `REDESIGN-BGA.md`

## Sources
- **BGA:** «ref/bga-capture/gaia-project/» (فایل کارگاه طراحی؛ در این زیپ نیست): `zones.json` and `<size>-tab-<tab>.png`. Table 954075340, 2 players, round 3, with the Lost Fleet expansion (it adds a fleet row). The owner's screenshot «ref/owner-review-1126/02-bga-gaia.webp» (تصویر در این زیپ نیست؛ متن کافی است) agrees with it (~1419 px window; its map scroll area is 774×448, which matches the capture's 1440 row: 775×449).
- **Ours:** artboard `design/fit/games/gaia-project/artboards/Gaia-v2-map-1920x1080.html`, built by «tools/build-v2.js» (فایل کارگاه طراحی؛ در این زیپ نیست) and rendered by «tools/render.js» (فایل کارگاه طراحی؛ در این زیپ نیست) (headless Chrome, with the zone rects and a scroll/clip probe in the matching `.json`).
  - It is the 4-player state of the canvas desktop artboard.
  - From the old work I reused only the components (board internals, map, rail cards, the 64 px bar). None of its containers or layout.
- **Side by side:** [«میز بازی‌ها» › ۲. پروژه گایا](https://claude.ai/artifact/NhRomGy1qHDxcE3QoYedhU#page-gaia), BGA left and ours right, both at 1:1 px from a 1920×1080 viewport.

## BGA structure (desktop)
- Top bar of 62 px, then a 52 px instruction strip.
- A tab bar (33 px): «Map and Research board» · «Faction boards» · «Round board and tiles» · «View all». «View all» is BGA's default and stacks everything into one page of 1894 to 3609 px.
- One tab's content shows below the bar.
- A 240 px sticky rail on the right: player panels (~166 px each), then the log.
- The page scrolls only in «View all», in tab 3, and in tab 1 at 2560 (for the fleet row). The log is the only inner scroll; the map pans only after its zoom slider moves.

## Zone table (px at 1920×1080 unless noted)

| # | BGA zone (selector) | What it holds | BGA place and size at 1920 | Always visible / tab | → BGV zone | BGV place and size at 1920 |
|---|---|---|---|---|---|---|
| 1 | `#topbar` | site bar: table no., move, progress | 0,0 · 1920×62 | always | `.bgv-gamebar` (title, rules, chat, leave) | 12,12 · 1584+300 wide × 56 |
| 2 | `#page-title` | instruction line; action buttons appear here | 2,75 · 1673×52 | always | `.gp-bar64` status + action bar, **one line** («نوبت شماست…», main actions, «تبدیل رایگان ▾», پاس, clock) | 12,80 · 1584×64 |
| 3 | `#gpj-tabs` | 4 tabs | 2,132 · 1673×33, top-left | always | `.gp2-tabs` (`role=tablist`): «نقشه و صفحهٔ پژوهش» · «صفحه‌های جناح» · «امتیاز دورها و بوسترها». Sits inside the felt, at its top start (right, since the page is RTL) | 1121,169 · 446×40 |
| 3a | «View all» tab | everything stacked; page scrolls | — | tab | **dropped on desktop** (it scrolls by design). See decision D1 | — |
| 4 | `#gpj-mapRow` | research \| map row | 2,167 · 1673×629 | tab 1 | `.gp2-row` in `.gp2-pane--map` | 24,219 · 1558×695 |
| 4a | `#gpj-board` | research board: 6 tracks, tech tiles, advanced tiles, power/QIC actions | **left**, 586×629 | tab 1 | `.gp-board--res` (`data-zone=research`), **left**, not mirrored | **647×695** (110% of BGA) |
| 4b | `#gpj-map-container` / `#gpj-map` | hex map, zoom slider top-left | right, box 1087×629, map 580×609 (2p map) | tab 1 | `.gp2-mapbox` (`data-zone=map`), right; zoom buttons top-left on the map | **898×695** (4p map). Hex ≈47 px vs BGA ≈38 px (124%) |
| 5 | `#gpj-fleetRow` | Lost Fleet ship tiles (3 × ~547×177) | under row 4, 1673×179 | tab 1 and tab 3 | **none**: the expansion is not in our game. Its place under row 4 stays empty felt (~140 px at 1920). See D2 | — |
| 6 | `#gpj-playerBoards` | every player's faction board with its tech-tile strip | 2p: 2 boards side by side, each 736×420 + strip 836×118 (tiles 130 wide); block 1673×538 | tab 2 | `.gp2-pane--factions`: all faction boards, each with its booster and owned tiles strip, full size, nothing hidden | plan in "Tab 2" below (CP2) |
| 7 | `#gpj-roundRow` | round board 770×759 with 6 round-scoring tiles (181 wide), boosters 903×363, end-game bonuses 143×236 | tab 3; page scrolls | tab 3 | `.gp2-pane--scoring`: scoring board (round tiles + final scoring on it), boosters, federation tokens | plan in "Tab 3" below (CP2) |
| 8 | `#gpj-fedRow` | federation tokens left | 1673×127, **below the fold** at 1920 and 1440 | tab 3 | in tab 3 above the fold, plus the `.gp-fedmini` count strip in the rail (always visible) | rail 300×~32 |
| 9 | `#player_boards` | panel per player: score, ore/credit/knowledge/QIC with income, bowls G/I/II/III, power charge/gain | right, 240 wide, 166 px per player, sticky | always | `.gp-rail` panels: the same data in the same order (resources + income, bowls, power income), plus turn order, seat colour, the "passed" state and the clock | right, **300** wide (GLOBAL-SPEC for Gaia), 131–159 px per player, 4 players |
| 10 | `#logs_wrap` | game log | rail, 240×1014, scrolls | always | `.gp-logcard` in the rail: fixed height, latest entries only, `overflow:hidden` (the one exception the brief allows; not a scroll) | 300×324 at 1920 |
| 11 | `#maingameview_menufooter` | site footer (rules, options) | 82 px, under the tab content | in the page | none (the rules button lives in the gamebar) | — |

## Size check, tab 1 (shared row height = min(fit width, fit height); proven in CP1 at 1920, numbers computed for the others)

| Window | BGA research | BGA hex map (box) | Ours, research | Ours, map | Limited by |
|---|---|---|---|---|---|
| 2560×1215 | 810×870 | 809×850 (1503×870) | 906×973 | 1257×973 | height |
| 1920×1080 | 586×629 | 580×609 (1087×629) | **647×695** | **898×695** | width |
| 1440×900 | 418×449 | 408×429 (775×449) | 447×480 | 620×480 | width |

- **The research board is larger than BGA's at every size.** So is the map's bounding box.
- **Per hex**, our 4-player map (10 sectors) beats BGA's 2-player map (7 sectors): ≈47 against ≈38 px at 1920.
- **With 4 players on BGA**, the same 1087×629 box would hold the map at 813×629, so ours wins by more.
- **Probe at 1920** (صفحهٔ همان بازی روی بوم (جدول Canvas map در `design/HANDOFF-ALL.md`)): no element scrolls, nothing is clipped, and the document is exactly 1920×1080.

## Plan for tabs 2 and 3 (built and proven in CP2)

**Tab 2 «صفحه‌های جناح»** (BGA: all boards in a row, plus a tech-tile strip under each)
- **2 players:** one row, as on BGA. Each cell is 774 wide. The faction board is **768×438** (BGA 736×420), with the booster and owned tiles in a strip below, tiles about 120 wide.
- **3–4 players:** a 2×2 grid, cells 774×413 at 1920.
  - The faction board is about **590×335**, with the booster beside it and the owned tiles strip under (8 tiles about 92 wide).
  - At 2560×1215 the cell is 1094×480, so the board is about 670×382.
  - That is **80% (1920) and 66% (2560) of BGA's 2-player board**. BGA itself cannot show 4 boards without page scroll; on BGA they wrap to a second row and the page scrolls.
  - This is the tight case. See D3.

**Tab 3 «امتیاز دورها و بوسترها»**
- **Scoring board** (round tiles and final scoring are on it in our art): full felt height, ≈838×847 at 1920 (BGA round board 770×759).
- **Beside it:** the 7 boosters in two rows (4+3, ≈120 wide; BGA ≈129), then the federation tokens.
- **Everything above the fold.** BGA's federation row is below the fold at 1920.

## Decisions for the leader
- **D1, «View all».** Drop it on desktop (it is BGA's scrolling mode). Phone and tablet keep tabs only, per brief §5. **Recommend: drop.**
- **D2, empty band under research \| map at 16:9.**
  - **Where:** about 140 px at 1920 and about 180 px at 1440. At 2560×1215 the row fills the height.
  - **Why:** on BGA the Lost Fleet row sits there, and we don't have that expansion.
  - **Options:** (a) leave it as felt, BGA-faithful; (b) centre the row vertically; (c) put a one-line round strip there (current round tile and the boosters in play), a small addition BGA doesn't have.
  - **Recommend (a).** The row can't grow, because it is limited by width.
- **D3, tab 2 with 3–4 players.**
  - **Options:** (a) a 2×2 grid at 80% (1920) / 66% (2560) of BGA's 2-player board size, everyone equal, no scroll; (b) your own board at BGA size with the 3 opponents smaller beside it; (c) BGA size with page scroll in this tab, which breaks rule 2.
  - **Recommend (a).** Note that the live tutorial is 2-player, so it gets full BGA size.
- **D4, tab strip position.** It sits at the felt's start edge (right, RTL), since Persian tab order reads from the right. BGA's is top-left. The zones themselves are not mirrored.

## Files
- `bga-zones.md`: this file
- [«میز بازی‌ها» › ۲. پروژه گایا](https://claude.ai/artifact/NhRomGy1qHDxcE3QoYedhU#page-gaia): CP1 side by side
- [«میز بازی‌ها» › ۲. پروژه گایا](https://claude.ai/artifact/NhRomGy1qHDxcE3QoYedhU#page-gaia) and `.json`: our render plus the probe
- `artboards/gaia/Gaia-v2-map-{1920x1080,1440x900,2560x1215}.html`: tab 1 frames (1440 and 2560 not rendered yet; they come in CP2)
- «tools/build-v2.js» (فایل کارگاه طراحی؛ در این زیپ نیست), «tools/render.js» (فایل کارگاه طراحی؛ در این زیپ نیست)
