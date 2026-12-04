# Brass: Birmingham table, v2 (BGA structure): REPORT (CP3)

Worker `bgv-brass-v2` · 2026-11-27 (live re-run 2026-11-28) · brief `REDESIGN-BGA.md` (scroll rule of 2026-11-27) · CP1, CP2 passed; **CP3 accepted 2026-11-28** (leader).

> **Status.**
> - **Live re-run done 2026-11-28 with the on-disk `fit-proof.css` / `fit-proof.js`.** They were pasted in ≤ 3 KB pieces (`fit-proof.css`, same logic split by function) into the harness on `/robots.txt`, one size at a time, with screenshots ([«میز بازی‌ها» › ۴. برس](https://claude.ai/artifact/NhRomGy1qHDxcE3QoYedhU#page-brass)). The 768 screenshot timed out and was skipped.
> - **Two fixes came out of the run and are now in `fit-proof.css`:**
>   - at 1440 with an action chosen, the bar (699 px) overflowed into the GameBar buttons;
>   - with no action chosen, it overflowed by 4 px.
>
>   Below 1700 px, the other six action buttons now give way to Back / Confirm once an action is chosen, and the turn sentence hides (the turn pill in the same bar says it).
> - **Exercised live:**
>   - 2560×1215, 1920×1080 and 1440×900 on my turn;
>   - 1440 with «ساخت» chosen;
>   - 1440 off-turn, with the waiting bar built from the `renderer.tsx:781` markup, because the tutorial is always my turn;
>   - 768×1024 and 390×844, every tab.
> - **Re-check F5 (2026-11-29), fixed and verified live:**
>   - The give-way rule was a fixed breakpoint (≤ 1700 px), so between 1701 and 1919 px the 9 buttons, with an action chosen, overflowed onto the GameBar icons: 71 px at 1701, 39 at 1800, flush at 1920.
>   - It is now width-driven. `fit-proof.js` measures the full bar; if any control comes within 8 px of the bar's edge or spills past it, `.fp-bar-tight` turns on the same give-way rules.
>   - The check re-runs on resize and whenever an action is picked (`aria-pressed`) or a button is enabled/disabled. The ≤ 1700 px block stays only as a fallback without JS.
> - **Live re-check done 2026-11-29: 12/12 pass** («shots/audit-F5-topbar.json» (فایل کارگاه طراحی؛ در این زیپ نیست), [«میز بازی‌ها» › ۴. برس](https://claude.ai/artifact/NhRomGy1qHDxcE3QoYedhU#page-brass)). Gaps are the space between the bar's controls and the GameBar icons / title:
>
>   | Width | No action | «ساخت» chosen | Off-turn |
>   |---|---|---|---|
>   | 1701 | tight, 8 buttons, 176 px | tight, 3 buttons, 316 px | 342 px |
>   | 1800 | tight, 8 buttons, 225 px | tight, 3 buttons, 365 px | 392 px |
>   | 1920 | full bar with costs, 21 px | tight, 3 buttons, 425 px | 452 px |
>   | 2560 | full, 333 px | full, 9 buttons, 301 px | 772 px |
>
>   Every case: one row, no overflow.
> - **Resting on the artboards:** income shortfall, era end, game over, 4 players, a full 8-card hand (the tutorial has 2 seats and 4 cards).
> - **JSON:** `shots/audit-*-after.json` are copied from the collect output of «live-chunks/41b-collect.js» (فایل کارگاه طراحی؛ در این زیپ نیست). The `-before` files are the 2026-11-27 run of the unchanged live page.

## 0. Structural reference: BGA *Brass: Lancashire*

BGA has no *Brass: Birmingham* (`gamepanel?game=brassbirmingham` returns "Game not found"; Lancashire is game id 2359). Both editions share one table layout on BGA, so **Lancashire is our structural reference**. Its Lancashire-only pieces (the separate coal/iron market board, the distant cotton market) map to the coal/iron markets and merchants printed **on** our Birmingham board, so they get no zone of their own. Captures: «../../ref/bga/» (فایل کارگاه طراحی؛ در این زیپ نیست) (table 954077731, 3 players) and «ref/bga-capture/brass/» (فایل کارگاه طراحی؛ در این زیپ نیست) (table 954086492, 2 players). BGA's player-only zones (hand, own-mat strip) come from its game CSS/JS, saved in «../../ref/bga/» (فایل کارگاه طراحی؛ در این زیپ نیست).

## 1. Zone table (BGA → ours), desktop

| BGA zone | BGA (1920×1080) | Ours | Decision |
|---|---|---|---|
| Top bar 63 + status strip 52 (`#page-title`) | two bars | **one merged top bar**: GameBar + status bar (turn, the 7 actions, clock, Back, Confirm) | C ✓ |
| Map box `#brass-main-container` (`100vh − 150px`) | 1673×930 | map box: board centred, helpers in both margins | ✓ |
| Board, 0.546 × column | 914 | **≥ 914** (62 % of the live column) | ✓ |
| Era / round / deck, zoom, link costs (top-left) | left edge, over the map | left margin: era plate (era, round, deck, coal and iron price), zoom, link-cost + wild-pile card | ✓ |
| Coal/iron market, distant market | Lancashire boards over the map | printed on our board | ✓ |
| Own-mat strip `#player-mat-overview` (player only) | 1004×148, top centre over the map | right margin: next tile of each industry + «صفحهٔ کامل» (opens the mat dialog, BGA's modal) | B ✓ |
| Hand: default floating fan; option «below the board» `#player-cards` | 150×210 cards | the «below the board» row, **160×225**, wraps, never overlaps | A ✓ |
| Player panels + log (rail 240, sticky) | right rail | right rail 260; panels whole; sticky only when it fits the viewport, static otherwise (leader 2026-11-27); log is a feed | ✓ |
| Mobile: one long column, board cropped | – | renderer tabs, board whole at zoom 1 | D, E ✓ |

Full table with sources (measured / derived / Lancashire-only), size budget and mobile tabs: `bga-zones.md`.

## 2. Before / after on the live tutorial table

Table `/tables/537a119d-2049-488f-9be3-89edc1fd8223` (tutorial, Rail Era round 7, 2 players), Claude in Chrome (Metiow), «audit/inject.js» (فایل کارگاه طراحی؛ در این زیپ نیست) harness: exact-size same-origin iframe, paced runs. «after» = `fit-proof.css` + `fit-proof.js` injected. Audit v2.1; per the 2026-11-27 rule, `noPageScroll` is **not** a failure (page scroll allowed) and any component scrolling inside itself (`scroll.inner`, except the log feed) **is**.

| Size | | Board px (BGA) | Board on first screen | Hand cards | Inner scroll | Page height | Clipped / covered / overlap | Rule 2 |
|---|---|---|---|---|---|---|---|---|
| 2560×1215 | before | 2051 (1264) | 31 % | 4 × 118×166 | none | 2909 | 0 / 0 / 0 | – |
| | **after** | **1355** (1264) | whole on the page (BGA's own board is cut) | **160×225** | **none** | 2015 | 0 / 0 / 0 | **pass** |
| 1920×1080 | before | 1411 (914) | 36 % | 4 × 118×166 | none | 2294 | 0 / 0 / 0 | – |
| | **after** | **958** (914) | **100 %** | **160×225** | **none** | 1669 | 0 / 0 / 0 | **pass** |
| 1440×900 | before | 931 (654) | 35 % | 4 × 118×166 | none | 1840 | 0 / 0 / 0 | – |
| | **after**: no action, «ساخت» chosen, off-turn | **660** (654) | **100 %** | **160×225** | **none** | 1397 | 0 / 0 / 0 | **pass** (all three states) |
| 768×1024 | before | 671 (BGA crops 1013) | map tab | 118 | none | 1547 | 0 / 0 / 0 | – |
| | **after** | **727**, whole at zoom 1 | map tab | **160** | **none** | 1649 / 1151 / 1534 (3 tabs) | 0 / 0 / 0 | **pass**, every tab |
| 390×844 | before | 293 (BGA crops 513) | map tab | 92 | none | 1523 | 3 clipped / 0 / 0 | noClipped ✗ |
| | **after** | **349** (≈ 364 on a real phone; the harness iframe has a 15 px scrollbar), whole | map tab | **160**, 2 per row | **none** | 1526 / 1642 / 1789 | 0 / 0 / 0 | **pass**, every tab |

Before-page heights are page scroll + viewport from the 2026-11-27 run of the unchanged live page.

**Rule 2 checks:**
- no component scrolls inside itself (the log feed excepted);
- the board never scrolls inside;
- nothing covered, clipped or overlapping;
- no sideways overflow;
- hover layers on top;
- no piece cut off the board.

Page scroll is allowed.

On phone and tablet the audit's `boardFits` is false on the «دست» and «بازیکنان» tabs; that only says those tabs have no board. Its viewport part (and `noPageScroll`) are the one-screen tests withdrawn by the 2026-11-27 rule.

- **Rail:** 260 px wide, panels whole (287 and 322 px for the 2 tutorial seats). It is sticky at every desktop size because 2 seats fit; with 4 seats it would be static (`.fp-rail-sticky` is toggled by measurement). The log is the only inner scroll (feed, ≤ 300 px).
- **Top row:**
  - one line at every size; no part of it touches the GameBar title or buttons (checked element by element, because the audit skips fixed boxes);
  - when scrolled, it stays aligned with the sticky GameBar (both at 12 px);
  - at 1440: 8 buttons with no action chosen, 3 with «ساخت» chosen (the chosen action, Back, Confirm), and the off-turn text alone.
- **Hover:** with «ساخت» chosen locally (nothing sent), the board tip opens as a `<body>` portal. The audit found no covered or off-screen hover layer.
- **Before the proof** the live page puts the hand above the map. The board is a full-width square, so only 31–36 % of it shows on the first screen, and the hand cards are 118 px wide, smaller than BGA's 150.

Files in «shots/» (فایل کارگاه طراحی؛ در این زیپ نیست):
- JSON: `audit-<size>-<before|after>.json`.
- Screenshots of the after-runs, harness iframe scaled to the 1272 px Chrome window: «live-2560x1215-after.jpg» (تصویر در این زیپ نیست؛ متن کافی است), «live-1920x1080-after.jpg» (تصویر در این زیپ نیست؛ متن کافی است), «live-1440x900-after.jpg» (تصویر در این زیپ نیست؛ متن کافی است), «live-1440x900-after-action.jpg» (تصویر در این زیپ نیست؛ متن کافی است), «live-1440x900-offturn-topbar.png» (تصویر در این زیپ نیست؛ متن کافی است), «live-390x844-after-map.jpg» (تصویر در این زیپ نیست؛ متن کافی است).

## 3. What the proof does (and what the code must do instead)

- **Top row (C).** `.br-bar` is laid into the GameBar's free middle by measurement (`--fp-bar-*`, with an RTL scrollbar correction of `left`). Only its first-level controls stay: turn line, 7 actions, clock, Back, Confirm. When the bar would not fit (measured, `.fp-bar-tight`; ≤ 1700 px as a fallback without JS), the costs and the turn sentence hide, and once an action is chosen the other six actions give way to Back / Confirm. Steps, target list and cost sum stay off the bar: the targets are the amber slots on the board, and the cost shows in the board tip, as on BGA. The shortfall bar stays an in-flow card with its tile list visible.
- **Map box.** `.br-mapzone` becomes a 3-column grid:
  - left margin: `.br-maptools` (era plate first, then zoom), then the proof's link-cost / wild card;
  - centre: `.br-mapwrap` at 62 % of the column, square;
  - right margin: the proof's own-mat card, a clone of my rail panel's next-tile list as a 3-column grid of labelled tiles, plus a button that clicks the real «صفحهٔ صنعت».
- **Hand.** Map first, hand row after it (`order`); cards 160 px, wrap, no overlap.
- **Rail.** 260 px; panels whole, never cut; the log is the only inner scroll (feed). Sticky only when the whole rail fits under the top row (`.fp-rail-sticky`, toggled by measurement), static otherwise (leader 2026-11-27). The tutorial card stays in its own row under the game column.
- **Hover.** The board tip `.br-tip` is cloned into a `<body>` portal (fixed, `--z-pop`) and placed with `bgvPlaceLayer`. `transform` and `translate` are reset, and the tip is re-placed on resize and image load.
- **Phone/tablet (< 900).** The renderer's own tabs stay (D, E). The paddings that shrank the board go: app shell 16 px and table screen 12 px down to 4 px. The zoom buttons move off the board. Hand cards are 160 px (2 per row on a phone, 4 on a tablet). The status texts wrap instead of being cut. The phone dock and its target list stop scrolling inside (page scroll instead).

## 4. Code changes (§6.2), file:line (repo snapshot `E:/AI/Claude/bgv-fit/repo`)

**Shell (apps/web, packages/ui)**
1. `packages/ui/src/dock.tsx:30-36` (RailCtx / RailSlot): add the same pair for the top row, `BarCtx` / `BarSlot`, so a renderer can put its status bar into the GameBar (decision C).
2. `apps/web/src/pages/Table.tsx:702-718` (GameBar): render a `BarSlotHost` node between the title and `actions`; `Table.tsx:744` passes it to the renderer next to `RailSlotHost`.
3. `apps/web/src/pages/Table.tsx:760-774` (tutorial ActionDock): on desktop, render the tutorial card at the foot of the rail instead of under the felt (GLOBAL-SPEC §2).
4. `apps/web/src/styles/table.css:80`: add `.tbl-screen--brass { --rail-w: 260px; }` (BGA's rail is 240; ours fits the Persian panel).
5. `apps/web/src/styles/table.css:29-30`: for `.tbl-screen--brass` the rail drops `overflow-y: auto` (no max height); panels show whole, and only `.tbl-moves` / `.br-log` scroll (feed, ≤ 300 px). It is sticky only when its whole content fits the viewport (a measured class, e.g. a ResizeObserver in Table.tsx), static otherwise.

**Renderer (games/brass/src)**
6. `renderer.tsx:777`: the first bar row becomes one short line, «نوبت شماست · اقدام ۱ از ۲»; the sentence «هر اقدام یک کارت…» moves to the help tip. The whole `bar` (`renderer.tsx:775-781`) renders through `<BarSlot>` on desktop, the waiting bar (`:781`) too.
7. `renderer.tsx:778`: on desktop, `stepsRow`, `targetList`, `srcRows`, `gloucesterRow` and `sumRow` leave the top row. They render in the map box's left margin, under the era plate, as an «اقدام انتخاب‌شده» card that grows the page and never scrolls inside. The proof hides them; the code must keep them reachable (source picks, Gloucester bonus). While an action is active, the top row shows only that action + Back + Confirm, as BGA does (live-measured at 1440).
8. `renderer.tsx:826-859` (`mapZone`): three columns:
   - **left:** `.br-maptools` (era plate, zoom, aid, full screen), a new `LinkCostCard` (canal £3 / rail £5 + coal / two rails £15 + 2 coal + beer, current era highlighted, wild piles from `view.wild`), and the action card from item 7;
   - **centre:** `.br-mapwrap` at 62 % of the game column, square (≥ BGA px at 1440, 1920 and 2560);
   - **right:** a new `MatOverview` (my seat's next tile per industry, logic of `renderer.tsx:349-358`, labelled tiles) with «صفحهٔ کامل» → `openMat(mySeat)`.
9. `renderer.tsx:944-951` (desktop return): order `{seqCard}{scoreCard}{result}{mapZone}{handZone}`: map first, hand row under it (decision A).
10. `renderer.tsx:297` (`.br-tip` inside the board): render the tip through `createPortal(…, document.body)`, `position: fixed`, `z-index: var(--z-pop)`, placed with `bgvPlaceLayer` (`audit/hover-place.js`). Reset `transform` and `translate`; re-place on ResizeObserver and image load.
11. `renderer.css:16` (`.br-bar`): desktop drops `position: sticky`, `max-block-size: 60dvh` and `overflow: auto`, and becomes one non-wrapping row inside the GameBar. When the bar would not fit its box (measure the row, e.g. with a ResizeObserver; not a fixed breakpoint, see re-check F5), the costs (`.br-pill`) and the turn sentence hide.
12. `renderer.css:266` (`.br-bar .br-targets { max-block-size: min(30dvh,220px); overflow: auto }`): remove the inner scroll; the list sits in the left-margin card (item 7), and the shortfall bar's list shows in full.
13. `renderer.css:49-50` (`.br-hand` nowrap, `.br-card` `flex: 1 1 0; max-inline-size: 118px`): `.br-hand { flex-wrap: wrap; gap: 16px 12px }`, `.br-card { flex: 0 0 160px; inline-size: 160px }` (≥ BGA 150×210; wraps at 1440, never overlaps).
14. `renderer.css:61, 195-197, 300` (`.br-maptools` row): on desktop, a column in the left margin; the era plate is a card (era, round, deck, coal and iron price).
15. `renderer.css:201` (`.br-mapbox { inline-size: 100% }`): the board's size comes from its column (62 % of the game column), square.
16. `renderer.css:329` (`.br-zoomfloat`, absolute over the board on phones): a static row above the board (decision D: the board is never covered).
17. `renderer.css:235-245, 316-320, 335-337` (phone blocks), plus `table.css` for the shell:
    - `.bgv-app__main` and `.tbl-screen` side padding down to 4 px, `.tbl-felt` and `.br-mapzone` padding 4 px, so the board is the full tab width;
    - hand cards 160 px in a wrapping row;
    - status texts wrap;
    - `.br-dock` targets lose their inner scroll (`renderer.css:229, 360`).

## 5. Files

- `fit-proof.css`, `fit-proof.js` (this folder): the proof. `fit-proof.css` holds the same logic in ≤ 3 KB pieces for pasting into the live page (CSS strings, `__brLayout`, `__brCards`, `bgvBrassFitProof`, runner, collect).
- «shots/» (فایل کارگاه طراحی؛ در این زیپ نیست): audit JSON and live screenshots.
- Artboards and side-by-sides: `artboards/`, صفحهٔ همان بازی روی بوم (جدول Canvas map در `design/HANDOFF-ALL.md`); zone map `bga-zones.md`.
