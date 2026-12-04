# Terraforming Mars v2: BGA layout on the live page (CP3, 2026-11-27; accepted by the leader 2026-11-28)

**Rule 2 (owner, 2026-11-27): exactly like BGA.**
- The page scrolls.
- No component scrolls inside itself; the log feed is the only exception.
- Nothing is shrunk to fit one screen.
- The hand + draft row is at the top.
- Cards are never smaller than BGA's.
- There is one merged top bar.

**The design target** is in [«میز بازی‌ها» › ۳. ترافورمینگ مارس](https://claude.ai/artifact/NhRomGy1qHDxcE3QoYedhU#page-tm) (canvas source: `artboards/source/TMv3-*.dc.html` (CP1 and CP2 passed). The zone map is `bga-zones.md`. The BGA reference is «ref/bga-capture/terraforming-mars/» (فایل کارگاه طراحی؛ در این زیپ نیست).

**Live table:** the TM tutorial, `/tables/c3129c9b-f74c-42c4-90af-653c36290508` (short URL `/t/TC2WCJ`), as Metiow in the owner's Chrome.
- Tutorial and live game share the same `GameView` + BGA shell (`CONFIRMS_IN_RENDERER`), so the tutorial counts as evidence.
- Measured inside an exact-size same-origin iframe («audit/harness.js» (فایل کارگاه طراحی؛ در این زیپ نیست)). Runs are paced at 2.5 s or more.

## 1. Files

| file | what |
| --- | --- |
| `fit-proof.css` | the proved layout, scoped to `html.fp-tm`: rail 240, sticky top bar, merged action bar, BGA order, card sizes per width, wide mode from 2400, 1440 floor, S1 portal styles, phone tabs |
| `fit-proof.js` | `tmFitProof(iframeWindow, css)`: places the action bar in the game bar, shortens the status line, «بیشتر ▾» at 900–1699, S1 portal (`translate: none` + `transform: none`, placed by `bgvPlaceLayer`, re-placed on image load, ResizeObserver and resize) |
| `fit-proof.css` (21 files, 01 to 20 in name order) | everything the live run needs, pasted in order: «audit/inject.js» (فایل کارگاه طراحی؛ در این زیپ نیست) v2.1 with the same logic and the closure state moved into one object, the harness, an ES5 `bgvPlaceLayer`, the proof, the CSS, and the runner. Each paste is 3 KB or less; Claude in Chrome drops larger ones on this machine. `audit-chunks.js` and `runner.js` are the sources. |
| `data/*.json` | the measurements: before at 2560 / 1920 / 1440; after at 2560 / 1920 / 1440 and tablet and phone (`after-mobile.json`) |
| «shots/» (فایل کارگاه طراحی؛ در این زیپ نیست) | empty. Every screenshot timed out in the extension, so the visual reference is the CP2 artboards and [«میز بازی‌ها» › ۳. ترافورمینگ مارس](https://claude.ai/artifact/NhRomGy1qHDxcE3QoYedhU#page-tm). |

## 2. Zone table (BGA → ours on the live DOM)

| | BGA (capture) | ours, live DOM | how (proof) | code (§6.2) |
| --- | --- | --- | --- | --- |
| A | status strip + title | `.tbl-top` sticky; `.tm-bar` in the game bar's free middle, one row | CSS `position: fixed` with `--fp-bar-*` measured by JS | portal the bar into a `TopSlot` in `GameBar` (C1) |
| B | colonies band | `.tm-handzone` first in the column, one row that wraps | CSS order + `--cw` | C3 |
| C/D | own player area (header + 4 stacks) | `.tm-player.is-you` second, HQ \| Automated \| Effects \| Actions left→right, full height | `display: contents` on `.tm-players` + order; `row-reverse` | C4, C5 |
| E | main board, centred | `.tm-zone--mars` third, width ≥ BGA's (980 / 820; 1100 beside my area at 2400+) | CSS | C6 |
| H | other players' areas | `.tm-player:not(.is-you)` after the board | CSS order | C4 |
| F/G | rail 240 sticky (panels + log) | `.tbl-rail` 240 sticky; flows with the page at 900–1699 | CSS | C7 |
| S1 | — | card preview in a portal on `<body>`, `--z-pop`, over the bar | JS | C2 |

## 3. Measurements

The audit is v2.1 («audit/inject.js» (فایل کارگاه طراحی؛ در این زیپ نیست)), with the checks read under rule 2:
- `noPageScroll` is not a criterion anymore, because page scroll is allowed.
- `noInnerScroll` is the new criterion: any element that scrolls inside itself (except the log feed) is a FAIL.
- `boardWholeWhenScrolled`: with the board scrolled to, it must be 99% or more visible and not covered by any sticky or fixed element.
- `noCovered`, `noClipped`, `noOverlap`, `noHorizontal`, `hoverOnTop` and `noOffBoard` are unchanged.

### Before (live site today)

| size | page | hand | played | corp | board (w×h) | board once scrolled to | S1 preview | rule 2 |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| 2560×1215 | 3535 | 134 | 150 ✗ (BGA 182) | 218 ✗ (256) | 2057×1731 | 65% visible, sticky bar covers 6% | under the bar, top −124 | **FAIL** |
| 1920×1080 | 3022 | 134 | 150 ✗ (162) | 218 ✗ (228) | 1417×1192 | 83% visible, bar covers 9%; the bar overlaps the board by 194 px | under the bar | **FAIL** |
| 1440×900 | 2957 | 134 | 150 ✓ (135) | 218 ✓ (190) | 937×788 | bar (256 px) covers 21% | under the bar, top −68 | **FAIL** |

Other problems before (all sizes):
- **Order:** the action bar comes first; then a hand row the full width (2085 px) for 1 card; then the board; then my area. BGA's order is hand, my area, board, others.
- **Rail:** 360 px wide (BGA's is 240).
- **Tutorial dock:** a 243–319 px row under everything.

### After (fit-proof on the live DOM)

| size | page | hand | played | corp | board | board once scrolled to | S1 preview (portal) | inner scroll | rule 2 |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| 2560×1215 | 2050 | 190 ✓ | 190 ✓ (182) | 256 ✓ (256) | 1100×925, **beside my area** (board x 1164, area x 59) | 100%, not covered | over the merged bar, 340×501, `translate: none` | log only | **PASS** |
| 1920×1080 | 2452 | 182 ✓ | 174 ✓ (162) | 228 ✓ (228) | 980×824, centred | 100%, not covered | over the bar, 8 px beside its card | log only | **PASS** |
| 1440×900 | 2302 | 140 ✓ | 140 ✓ (135) | 190 ✓ (190) | 820×690 | 100%, not covered | over the bar | log only | **PASS** |
| 768×1024 (tabs) | 1090 / 1603 / 1792 | 173 | 170 ✓ (154) | 300 ✓ (216) | 717 (Mars tab, after the gutter fix) | 100% | — | none | **PASS** (hand, Mars, players) |
| 390×844 (tabs) | 1337 / 1489 / 2057 | 166 | 130 ✓ (78) | 280 ✓ (110) | 339×285 (Mars tab) | 100% | — | none | **PASS** (hand, Mars, players). F1 was fixed and re-checked live on 2026-11-28: spill 0, phone cards 130 / 280. |

- **Merged top bar:** the action bar sits in the game bar's free middle as one row, 56 px.
  - 2560: 1787 px wide; 1920: 1147 px.
  - 1440: 581 px, holding Play card, Card action, Standard project and Pass, with «بیشتر ▾» at 372–442 px. That is 8 px before «پاس» and 43 px clear of the game-bar icons; it holds the other 4 actions.
- **Rail:** 240 px and sticky. With 2 tutorial players it is 610 px tall. At 1440 it flows with the page.
- **Fixed during the runs** (all now in `fit-proof.css` / `.js`):
  - **RTL scrollbar.** In RTL the vertical scrollbar sits on the **left**, so `position: fixed; left: X` lands 15 px further right than `getBoundingClientRect` reports. The proof corrects it with `__fixLeft`; the code needs the same correction in `bgvPlaceLayer`, or placement with `right` in RTL (C2).
  - **Card width.** Each `TmCard` carries its own inline `--cw` (`renderer.tsx:114`), so the override must target the card, not just the section (C5).
  - **Phone.** The 28 px gutters (S14/S21) cut the game name and pushed the players strip into a 6 px scroll. The fixed dock covered the end of the page (S11). In 160 px columns the section title covered its «≡» button.
- **F1 (re-check 2026-11-28, «workers/_final-measure/heavy-v2/SUMMARY.md» (فایل کارگاه طراحی؛ در این زیپ نیست) §2).** At 390, «بازیکنان» tab:
  - **Cause:** the renderer's phone `.tm-secs` is a 2-column grid (`renderer.css:278`). The 300 px corporation card sat in a 152.5 px cell and spilled 169 px over «خودکار», whose toggle covered the HQ «≡».
  - **Why my run missed it:** the section boxes don't overlap, so only the audit's `spill` reading shows it.
  - **Fix in `fit-proof.css`:** on phone, HQ (and any closed section) spans the row (`grid-column: 1 / -1`), and the corporation card gets `max-inline-size: 100%`. the proof's collect step (live paste set, not shipped) now reports `spill` too.
  - **Same check in the artboards:** in `TMv3-390-*` / `TMv3-768-*` HQ already spanned. Two more fixes came out of it:
    - section heads 7 px wider than a 160 px column now shrink;
    - zones squeezed under the dock by flex-shrink now don't shrink.
  - Measured after: spill 0, no covered «≡» in any phone or tablet tab.
  - **Live re-check (2026-11-28, `data/f1-recheck-mobile.json`):** all 6 tabs at 390 and 768 PASS with spill 0. At 390 the HQ section spans the 315 px row with the corporation card inside it.
    - The first live try, with phone cards still 160 / 300, showed the section boxes spilling 6 px (HQ) and 29 px («خودکار») at the iframe's 375 px.
    - Phone cards are now 130 / 280 (BGA 78 / 110), and the «≡» stays on top of its title.
- **Gap left:** the tablet and phone board is 677 / 339 px against BGA's main-board box of 766 / 388 (that box includes margins; the hex map itself is 494 / 251). An edge-to-edge board in the Mars tab is code (C9).

## 4. Images

None from the live runs: the Claude in Chrome screenshot timed out every time on this machine, as did the 6 retries. The visual target is shown in:
- [«میز بازی‌ها» › ۳. ترافورمینگ مارس](https://claude.ai/artifact/NhRomGy1qHDxcE3QoYedhU#page-tm), «cp2-1920-first-screen.png» (تصویر در این زیپ نیست؛ متن کافی است) and «cp2-1440-first-screen.png» (تصویر در این زیپ نیست؛ متن کافی است): BGA beside ours;
- «cp2-1920-hover-S1.png» (تصویر در این زیپ نیست؛ متن کافی است);
- «cp2-768-tabs.png» (تصویر در این زیپ نیست؛ متن کافی است) and «cp2-390-tabs.png» (تصویر در این زیپ نیست؛ متن کافی است).

The live measurements in §3 match those artboards: the same card px at 1920 and 2560, and the same arrangement (rects in `data/after-*.json`).

## 5. What the proof could not do in CSS (code only)
- The merged bar as one DOM row (the proof overlays it with `position: fixed`).
- The long status sentence moving to an (i). The proof cuts the text node, and a MutationObserver keeps it cut.
- «بیشتر ▾» as a real menu component. The proof uses proxy buttons that click the hidden ones.
- Phone: my own board under the hand in the «دست و تابلو» tab. In code today that tab shows only the hand, and my board sits in «بازیکنان».
- Generation 1 and the draft at hand-card size. The renderer sets `w={250}` / `w={128}` / `w={150}`; the proof overrides `--cw`.

## 6. Code changes

### 6.1 Shared (shell)
See §6.2: C1 and C7 touch the shell.

### 6.2 Code changes, file:line

The repo is `E:/AI/Claude/bgv-fit/repo` at the lines below (main as checked out for the fit pass).

| # | file:line | today | change |
| --- | --- | --- | --- |
| C1 | `apps/web/src/pages/Table.tsx:702-703` (`.tbl-top` / `<GameBar>`) and `games/terraforming-mars/src/renderer.tsx:912` (`{!phone && bar}`) | the action bar is a 200 px card in the felt, sticky at `--z-dock` (`renderer.css:30`) | `GameBar` gets a `TopSlotHost`, the same pattern as `RailSlotHost` at `Table.tsx:744`. On desktop the renderer portals `bar` into it, giving one row of 56–64 px. `.tbl-top` becomes `position: sticky; top: 12px`. |
| C1b | `renderer.tsx:802` (`statusText`) and `:812` (`.tm-bar__hint`) | a long sentence plus a hint paragraph every turn | the status keeps only its first clause («نوبت شماست: کنش ۱ از ۲»); the rest and the hint go into an (i) tooltip |
| C1c | `renderer.tsx` `actionButtons(phone)` | 7 buttons + pass | from 900 to 1699, milestone, award and the two conversions go under «بیشتر ▾» (a `Menu` on `--z-pop`) |
| C2 | `renderer.tsx:122-125` (`.tm-zoom` inside `TmCard`) and `renderer.css:88-97` | the preview is a child of the card with `z-index` 6 under the sticky bar (`--z-dock` 30); the comment "never over the action bar" | **S1:** `createPortal(<span className="tm-zoom" data-layer="hover" data-trigger={id} role="tooltip">…`, document.body)` with `position: fixed; z-index: var(--z-pop)`, placed by `bgvPlaceLayer`. Reset `translate: none` and `transform: none`, and re-place on image load, ResizeObserver and window resize. Delete `renderer.css:88-97`, including `:95` (`.tm-stack .tm-zoom`) and the comment. **RTL:** the page scrollbar is on the left, so set `left`, measure the rendered rect and subtract the difference, or place with `right` in RTL (found live: 15 px off). |
| C3 | `renderer.tsx:847` (`w={134}`), `:841-842` (`w={150}`), `:834` (`w={phone ? 160 : 250}`), `:838` (`w={phone ? 104 : 128}`), `renderer.css:101` (`.tm-hand--desk{justify-content:center}`) | hand 134, draft/research 150, generation-1 cards 128 in a separate grid | hand, draft, research and generation 1 all use `--tm-hand-w`: 190 at ≥2400, 182 at ≥1700, 140 at ≥900. Corporations get the same height (width × 450/322). One row that wraps (`justify-content: flex-start`); the zone head is a 150 px column at the row's start. |
| C4 | `renderer.tsx:912-915` (zone order) and `:874-877` (`playersZone`) | bar → hand → Mars → all players | desktop order: hand → **my area** → Mars → other areas. Render `PlayerArea(mySeat)` before `marsZone` and the others after it, or keep the DOM and use CSS order with `display: contents` as the proof does. |
| C5 | `renderer.tsx:114` (`TmCard` sets `--cw` inline on every card) and `renderer.tsx:351-357` (`SECS[].w`: hq 218, others 150) and `renderer.css:208` | played cards 150, corp 218 (below BGA's 162/228 at 1920) | `--tm-play-w` 190 / 174 / 140 and `--tm-corp-w` 256 / 228 / 190 (at ≥2400 / ≥1700 / ≥900). Columns run HQ → Automated → Effects → Actions left to right (`flex-direction: row-reverse` in RTL). Full height, no inner scroll. |
| C6 | `renderer.css:108` (`.tm-board{inline-size:100%}`) | the board takes the whole felt width: 1417×1192 at 1920, taller than the screen | `.tm-zone--mars{inline-size: var(--tm-board-w); justify-self: center}`: 980 at ≥1700, 820 at ≥900. At ≥2400 the board sits beside my area (grid `var(--tm-board-w) minmax(0,1fr)`, 1100). |
| C7 | `apps/web/src/styles/table.css:80` (`.tbl-screen--bga{--rail-w:360px}`) and `:29` (`.tbl-rail{overflow-y:auto}`) | rail 360, scrolls inside | TM rail 240 (BGA). `position: sticky; top: 80px; overflow: visible`. At 900–1699 the rail is static (flows with the page). Panel internals: corp logo on the TR row, tags 7 × 24 px, about 190 px per panel. |
| C8 | `table.css:85` (`.tbl-dock--bga{display:none}`) and `Table.tsx:760` | the tutorial dock is a 268 px row under the felt | unchanged by this redesign (S10: the tutorial card goes into the rail, collapsible). |
| C9 | phone: HQ section `grid-column: 1 / -1` in the 2-column phone grid (`renderer.css:278`) and corporation card `max-inline-size: 100%` (F1); phone cards 130 / corp 280 under 600 px; section head `min-inline-size: 0`; board in the Mars tab edge to edge (today 677 px at 768 and 339 px at 390, inside `ZoomBoard` paddings); gutters `main` 16 + `tablescreen` 12 → 8 (S14/S21); `padding-block-end` = dock height (S11); section head `min-inline-size: 0` on the title. Tabs: `renderer.tsx` tab bar (≈ `:905`) and `shownPlayers` (`:872`) | tabs «مریخ \| دست \| بازیکنان» | order «دست و تابلو \| مریخ \| بازیکنان». The first tab shows the hand grid, then my area; «بازیکنان» shows the panels and the others' areas. |

## 7. Open
1. **Screenshots of the live proof.** They need a Chrome window that is visible to the extension. The measurements are complete without them.
2. **Board in the tablet and phone Mars tab:** make it edge to edge (C9).
2b. F1: fixed and re-checked live (2026-11-28).
3. **Generation 1 and draft at hand-card size.** The CSS proves it (`.tm-corps`, `.tm-hand` overrides). The tutorial is at generation 9, so this was not seen live.
4. **Tutorial dock:** move it into the rail (S10). It is unchanged here.
