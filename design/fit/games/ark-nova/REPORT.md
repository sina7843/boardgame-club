# Ark Nova v2: CP3 report (live proof, code changes)

Date: 2026-11-28 · worker `bgv-arknova-v2` · CP1 and CP2 passed. Rule set: `REDESIGN-BGA.md` rule 2, clarified 2026-11-27. **Exactly like BGA:** the page may scroll, no component scrolls inside itself, nothing is shrunk to fit one screen, and every card is at least BGA's size at the same window size.

> **Status: live proof done, 2026-11-28.**
> - **Setup:** Claude in Chrome (Metiow), harness on `/robots.txt`, tutorial table `/t/CJURFM` in an exact-size iframe.
> - **Checks passing** at every size and in every tab: no component scrolls inside itself; the board is complete when scrolled to; no clipped text, no horizontal overflow, no covered controls; the hover preview is on top.
> - **Card sizes:** every card is ≥ BGA's size, and the map is ≥ BGA's width at 2560 and 1920 (1440: 647 vs 648, rounding).
> - **The one check that fails:** `noOverlap`, from 4 pre-existing hits (§3).
> - **Files:** JSON «shots/live-results.json» (فایل کارگاه طراحی؛ در این زیپ نیست); screenshots [«میز بازی‌ها» › ۵. آرک نوا](https://claude.ai/artifact/NhRomGy1qHDxcE3QoYedhU#page-ark-nova).

## 1. Zone table (BGA → ours)

Full table with every size measured: `bga-zones.md` §1 and §7. In short:

| # | BGA zone | Ours (live class after the change) | Column |
|---|---|---|---|
| 8 | status line | `.an-bar`, across both columns | top |
| 1 | `#cards-pool` + reputation track | `.an-t-boards` (display), 6 folders across the column | left |
| 4 | icon row | `.an-isum` | left |
| 3 | `[id^=zoo-map-]` (partner-zoo and university columns included) | `.an-zoomap` (`.an-map`, 100% of the column) | left |
| 6 | `[id^=action-cards-]` | `.an-actband` | left |
| 2 | `#association-board-container` | `.an-t-boards` with `.an-bab` (track → played projects → board → base projects) | middle |
| 5 | `[id^=player-board-cards-]` | `.an-handzone` (hand above played cards) + `.an-played` (animals \| sponsors, 2 × 150) | middle |
| 7 | `#right-side` | shell `.tbl-rail` 240 (player cards + log); tutorial card above it | right |

## 2. Before (live, `main @ 665b380`, measured 2026-11-28 with the same harness; tablet and phone rows from 2026-11-25)

| Size | Page height | Display card | Association board | Zoo map (w×h, top) | Action card (row top) | Played card | Inner scroll |
|---|---|---|---|---|---|---|---|
| 2560×1215 | 5081 (4.2 screens) | 332×463 | 2115×625 | 2115×1362 @ 2513, taller than the window: 89% visible at best, 14% under the sticky bar | 380×558 @ 4170 | 120×167, overlapping 82% | none |
| 1920×1080 | 4060 | 225×314 | 1475×436 | 1475×950 @ 2086 | 265×397 @ 3331 | 120×167, overlapping | none |
| 1440×900 | 3320 | 145×202 | 995×294 | 995×641 @ 1767 | 179×276 @ 2702 | 120×167, overlapping | none |
| 768×1024 | 1953 | «بوردها» tab, row scrolls sideways (6 × 150) | «بوردها» tab | 667×430 @ 325 | in the bottom dock | 64, overlapping | by CSS: `.an-pool`, `.an-rep` zone, `.an-bar` and its options scroll |
| 390×844 | 2183 | same | same | 289×186 @ 456 | in the dock | 64, overlapping | same |

One column, display first. The map starts 2 screens down, the action cards 3.5 screens down. Played cards overlap so only their top 18% shows.

## 3. After: live proof on the tutorial table (2026-11-28), against BGA and the CP2 artboards

| Size | Page | Zoo map w×h @ top (BGA) | Action row top | Display / hand / action / played card (BGA floor) | Association board | Inner scroll | Rule-2 checks |
|---|---|---|---|---|---|---|---|
| 2560×1215 | 1910 (was 5081) | **1280×824** @ 671 (1260×834) | 1503 | **198 / 198 / 250 / 154** (177 / – / 206 / 154) | 969×286, base project 236×95 | none | all pass except `noOverlap`* |
| 1920×1080 | 1690 (was 4060) | **918×592** @ 574 (910×603) | 1174 | **138 / 138 / 177 / 150** (128 / – / 149 / 150) | 691×204, project 167×67 | none | all pass except `noOverlap`* |
| 1440×900 | 1690 (was 3320) | **647×417** @ 533 (648×429) | 958 | **104 / 104 / 123 / 150** (91 / – / 106 / 150) | 482×142, project 114×46 | none | all pass except `noOverlap`* |
| 768×1024 | tab 1: 2075 | 667×430, complete (measured before the padding fix; about 752 after it) | tab 1 | display 101, action 130, hand 128, played 150 (BGA 58 / 68) | tab 2: 667×197 | none in any tab | pass (tab 1: `noOverlap`*) |
| 390×844 | tab 1: 2289 | 357×230, complete | tab 1 | display 100, action 68, hand 104, played 150 (BGA 56 / 65) | tab 2: 329×97, project 162×65 | none in any tab | pass (tab 1: `noOverlap`*) |

- **Hover** (desktop): a hand card's preview opens as a portal next to the card. 598×442, `layersTested 1`, `layerBad 0`, at all three sizes.
- **The status line** is one row (60 px) at all three desktop sizes. The renderer's action buttons in the bar are hidden because the action cards themselves are the buttons, as on BGA.
- **The tutorial card** sits at the top of the rail column: 240×686 at 240 wide. The rail panels start under it.
- *`noOverlap` fails only on 4 hits of `img` + `b.an-num` (12×13 px): the money, X-token and reputation numbers drawn on their icons in the rail's `.an-bpi` row. The **same 4 hits are there before the change**. The audit's badge exemption needs ≥ 90% overlap, so it counts a design pattern, not a bug from this proof.
- Map tops are lower than BGA's (2560: 671 vs 559; 1920: 574 vs 444), because our display cards come out larger than BGA's. The map width is ≥ BGA's.

**Screenshots** (0.6 scale, whole window with the frame scaled to fit):
- [«میز بازی‌ها» › ۵. آرک نوا](https://claude.ai/artifact/NhRomGy1qHDxcE3QoYedhU#page-ark-nova)
- [«میز بازی‌ها» › ۵. آرک نوا](https://claude.ai/artifact/NhRomGy1qHDxcE3QoYedhU#page-ark-nova)
- [«میز بازی‌ها» › ۵. آرک نوا](https://claude.ai/artifact/NhRomGy1qHDxcE3QoYedhU#page-ark-nova)
- [«میز بازی‌ها» › ۵. آرک نوا](https://claude.ai/artifact/NhRomGy1qHDxcE3QoYedhU#page-ark-nova) (the 4 tabs visible)

**Fixes found live** (all in `fit-proof.css`, blocks 1–3 at the end):
- the renderer sets `--cw` inline on hand and played cards;
- the association column centred its items, so the project tiles collapsed to 0;
- the app's 32 px page padding plus 12 px table padding kept the map under BGA's width;
- rail names were cut with an ellipsis at 240;
- the empty project slots overflowed on the phone;
- on the tablet, the sticky prompt bar (320 px) covered the map.

**Audit.** v2.1 raw («audit/inject.js» (فایل کارگاه طراحی؛ در این زیپ نیست)), plus the rule-2 verdict computed from the same result:
- `boardFits` is measured with the board scrolled into view: complete, not cut, not under a bar;
- `noPageScroll` is ignored, because page scroll is allowed;
- **`noZoneScroll`** is new: `scroll.inner` must be empty except the log feed (`.an-log`, `.tbl-moves`). Any component that scrolls inside itself is a FAIL;
- `noCovered`, `noClipped`, `noOverlap`, `noHorizontal`, `noOffBoard` and `hoverOnTop` are unchanged. `hoverOnTop` is tested with a hand card's zoom open.

JSON goes to `shots/live-<size>-<before|after>.json`, screenshots to «shots/» (فایل کارگاه طراحی؛ در این زیپ نیست).

## 4. Proof files
- `fit-proof.css`: desktop columns and sizes, tablet/phone tabs, no inner scroll.
- `fit-proof.js` → `bgvArkNovaFitProof(W)`, installed from the top page into the harness iframe. It adds the column wrappers, sets `--fp-card`, adds the 4th tab, and does the hover portal with `bgvPlaceLayer` (translate and transform reset, re-placed on resize, scroll and image load). Test hooks: `__fpOpenTip()`, `__fpCloseTip()`, `__fpTab(k)`.

## 5. What the proof does by moving DOM, and the code must do in JSX
1. Two column wrappers. Played cards move out of the zoo section into the middle column.
2. Four phone tabs instead of three.
3. The card zoom moves to a portal on `<body>`.

Moving React-owned nodes is fine for a static proof but would break re-renders. The real change is §6.2.

## 6. Code changes

### 6.1 Summary
- **Shell:** Ark Nova rail 240. On desktop the tutorial card sits on top of the rail column; the page scrolls.
- **Renderer:** BGA's two columns (56.5 : 43.5, not mirrored; this split gives the map ≥ BGA's width at 1440, 1920 and 2560 once the page padding is 8 px).
  - Played cards move into the middle column under the hand. Hand cards are display size.
  - Played cards are full (2 columns of 150, no overlap). Nothing scrolls inside itself.
  - Phone and tablet get 4 tabs; the card zoom becomes a portal.

### 6.2 File:line

| # | File:line (repo `main @ 665b380`) | Now | Change |
|---|---|---|---|
| 1 | `apps/web/src/styles/table.css:81` | `.tbl-screen--ark-nova { --rail-w: 300px }` (shared with Gaia and Blood Rage) | Split it out: `.tbl-screen--ark-nova { --rail-w: 240px; }` (BGA `#right-side` = 240). |
| 2 | `apps/web/src/styles/table.css:94` | desk grid `var(--rail-w) minmax(0,1fr)`; rows from `.bgv-tablescreen--desk` (`gamebar minmax(0,1fr) auto`) | For `.tbl-screen--ark-nova`: `grid-template-rows: var(--gamebar-h) auto 1fr; align-items: start; block-size: auto`. Dock in col 1 row 2, rail in col 1 row 3, felt in col 2 rows 2–4. The page scrolls. |
| 3 | `apps/web/src/pages/Table.tsx:760` | tutorial `ActionDock` is a 243 px row under the felt (y 4826 on a 5081 page) | Desktop BGA tables: render the tutorial card at the top of the rail column (row 2, col 1). Buttons size to their text; the «حرکت با شماست» line is dropped because the status bar already says it. |
| 4 | `games/ark-nova/src/renderer.tsx:863-886` | `.an-main` = bar, phonestat, tabs, result, draft, **hand, display, cons, zoo** in one column | Desktop: `<div className="an-cols"><div className="an-colL">{displayZone}{zooZone}</div><div className="an-colM">{consZone}{handZone}{played}</div></div>` after `{bar}`. Phone: keep one flow, ordered by tab. |
| 5 | `games/ark-nova/src/renderer.tsx:745` | `<Played …/>` inside `zooZone` | Lift it to a `played` const; render it in `.an-colM` (desktop) and in tab «کارت‌های من» (phone). |
| 6 | `games/ark-nova/src/renderer.tsx:744` | `.an-maptext` paragraph under the map | Desktop: an (i) tooltip on the notebook (`.an-note2`), as BGA's «?». Phone: keep the paragraph. |
| 7 | `games/ark-nova/src/renderer.tsx:612` | hand `CardImg cw={128}` (rendered as inline `style="--cw:128px"`, so a stylesheet can only beat it with `!important`) | `cw="var(--an-card)"`, where `--an-card` = the display card's width (BGA's «hand above played cards» setting). The hand wraps; no fan, no overlap. |
| 8 | `games/ark-nova/src/renderer.tsx:628` | `.an-pool bgv-scroll-x` | Drop `bgv-scroll-x`; the display never scrolls sideways. |
| 9 | `games/ark-nova/src/renderer.tsx:874-878` | 3 tabs: `zoo`/«باغ‌وحش من», `boards`/«بوردها», `players`/«بازیکنان» | 4 tabs:<br>• `table` «میز و باغ‌وحش» = display + zoo + action cards<br>• `assoc` «انجمن» = cons zone<br>• `cards` «کارت‌های من» = hand + played<br>• `players` «بازیکنان».<br>Update the `.an[data-tab]` rules in `renderer.css:331-333` to match. |
| 10 | `games/ark-nova/src/renderer.tsx:889-893` | `.an-zoom` rendered in place, `position: fixed` at the bottom-left corner (`renderer.css:65`) | `createPortal(zoom, document.body)` with `data-layer="hover"` and `data-trigger`. In a layout effect: `bgvPlaceLayer(layer, triggerEl, { prefer: ['inline-end','inline-start','top','bottom'] })`. Reset `translate` and `transform`; re-place on ResizeObserver, scroll and image load (Gaia lesson). Z: `--z-pop`. |
| 11 | `games/ark-nova/src/renderer.css:16-18` | `.an-desk` grid `1fr 300px`, `.an-main` flex column | `.an-cols { display:grid; direction:ltr; grid-template-columns: minmax(0,56.5fr) minmax(0,43.5fr); gap: 8px 12px; align-items:start }`, children `direction: rtl`. `.an-colL`/`.an-colM`: flex column, gap 8. |
| 12 | `games/ark-nova/src/renderer.css:95` | `.an-folder .an-card{--cw:calc(100% - 14px)}` | `calc(100% - 6px)` with folder padding `0 3px 4px` (keeps the card ≥ BGA at 1440: 91 px). Hide `.an-folder__cost` and the display zone's head on desktop; the range is the amber ring, as on BGA. |
| 13 | `games/ark-nova/src/renderer.css:112` | `.an-pbot{inline-size:var(--pw,230px);max-inline-size:44vw}` | Inside the cons zone: `.an-projband{display:grid;grid-template-columns:repeat(4,minmax(0,1fr))}` (phone: 2), `.an-pbot{inline-size:100%;max-inline-size:none}`. That gives ≥ BGA's 162×73 at 1920. |
| 14 | `games/ark-nova/src/renderer.css:163-165` | `.an-stack2` 2 × 120 with `.an-stackcard` margin `-1.395 × .82` (cards overlap, 18% visible) | `.an-stack2{grid-template-columns:repeat(2,150px);gap:6px}`, `.an-stack2 .an-card{--cw:150px}`, no negative margin. BGA's played cards are a fixed 150, 2 per section. `.an-played` goes `direction:ltr` (animals left, sponsors right, as BGA), and the sections stack when the column is narrow (1440, phone). |
| 15 | `games/ark-nova/src/renderer.css:175` | `.an-acts` grid with `gap:1.6%; padding-inline:2%; margin-block-start:-3.4%` (the clip strip) | Desktop: flex, `gap:8px`, `margin:0; padding:0`, `.an-act{flex:1 1 0}`. Hide `.an-clips`. The action cards then fill the column (≥ BGA: 1920 → about 172 px). |
| 16 | `games/ark-nova/src/renderer.css:338` | phone `.an-bar{order:99;max-block-size:60dvh;overflow:auto}` | `position:static; order:0; max-block-size:none; overflow:visible`: a normal row at the top of the tab, like the desktop status line. As a sticky foot it was 320 px on the tablet and covered the map (measured live). |
| 17 | `games/ark-nova/src/renderer.css:340, 343` | phone `.an-bar .an-options{overflow-x:auto}`, `.an-phonestat{overflow-x:auto}` | `flex-wrap: wrap; overflow: visible`. |
| 18 | `games/ark-nova/src/renderer.css:357-359` | phone `.an-pool{grid-template-columns:repeat(6,150px);overflow-x:auto}`, `.an-rep{min-inline-size:900px}`, `.an-zone:has(.an-rep){overflow-x:auto}` | `.an-pool`: 3 columns (phone), 6 (tablet). Remove `min-inline-size` and the zone's `overflow-x`. |
| 19 | `games/ark-nova/src/renderer.css:357-364` (phone sizes) | hand 104, played 64 overlapping | Hand: 3 per row (phone), 128 (tablet). Played 150, 2 columns, full. |
| 20 | `audit/fit-audit.js:319-322` (QA tool, not the site) | `boardFits` needs the board inside the first screen; `noPageScroll` FAILs page scroll | Rule-2 mode: `boardFits` measured with the board scrolled into view, `noPageScroll` → informational, new `noZoneScroll` (`scroll.inner` minus the log feed must be empty). |
| 21 | `games/ark-nova/src/renderer.tsx:377` (`Played` stack card) | `CardImg cw={120}` → inline `--cw:120px` on each played card | `cw={150}` (154 at ≥ 2400, from the owner's BGA shot), full card, no overlap (see #14). |
| 22 | `apps/web/src/styles/table.css:94` and the app shell (`.bgv-app__main` padding 32 px; `.bgv-tablescreen--desk` padding and gap 12 px) | at 2560 the table loses 44 px on each side; the left scrollbar (RTL page scroll) takes 15 px more, so the map ended under BGA's width | For `.tbl-screen--ark-nova` (all widths): no page padding on `.bgv-app__main`, table padding 8 px, column gap 8 px. Zoo zone: no inline padding. This matches GLOBAL-SPEC S21 (immersive table, 12 px or less). |
| 23 | `games/ark-nova/src/renderer.css:101-112` (association block) | `.an-assoc2` centres its items: the 100%-wide project tiles collapse to 0 inside it; `.an-pslot` keeps `inline-size: var(--pw)` and the 400/176 aspect | `.an-assoc2{justify-items:stretch}`, `.an-projband{inline-size:100%}`, `.an-pslot{inline-size:auto;min-inline-size:0;aspect-ratio:auto;min-block-size:56px}`. |
| 24 | shell `PlayerCard` `.bgv-pcard__name b` (`packages/ui`) | `white-space:nowrap; text-overflow:ellipsis`: «Metiow» and «حریف آموزشی» cut at a 240 rail | Allow it to wrap (`white-space:normal; overflow-wrap:anywhere`) for the 240 rail. |
| 25 | `apps/web/src/pages/Table.tsx:760` (tutorial `ActionDock`; component `packages/ui/src/bgv/bgv.js:1024`) | on desktop the tutorial card shows the whole step text: 686 px tall at 240 wide, so the rail's player panels start at y 774 | **Leader decision 2026-11-28:**<br>• collapsed by default: step title + first line + «بیشتر ▾» (about 90 px);<br>• it expands in place to at most about ⅓ of the rail (`max-block-size: 33dvh`);<br>• the player panels stay in view below it.<br>Tutorial only: real games have no dock (`.tbl-dock--bga`). If a step's text is longer than ⅓ of the rail when expanded, the card text may scroll like the log feed, because it is guidance, not game data. Confirm with the leader if a step reaches that. |
| 26 | `games/ark-nova/src/renderer.tsx:221-227` + `renderer.css:245-262` (`.an-bpi` row of `.an-bc` counters in the rail panel) | the audit's `noOverlap` flags 4 hits of `img` + `b.an-num` (12×13 px): the money / X-token / reputation numbers are drawn on or against their icons by design. The **same 4 hits before and after** this redesign; they don't come from the proof | Either (a, recommended) mark the counters as badges, e.g. `data-badge` on `.an-bc`, and teach `audit/fit-audit.js` `overlaps()` to skip `[data-badge]` children (the "number on an icon" pattern it already exempts at ≥ 90% overlap); or (b) lay the number beside the icon with `gap ≥ 2px` and no negative offset. Until then `noOverlap` stays red on Ark Nova for this known pattern only. |

## 7. Open items
- 1440: the status line is **one row** live (60 px), because the bar's action buttons are hidden and the action cards are the buttons. «بیشتر ▾» isn't needed.
- Tutorial card: the leader decided on 2026-11-28 to collapse it to a title plus «بیشتر ▾», expanding to at most about ⅓ of the rail; it's §6.2 #25. This is not live-proven yet, because there is no Chrome turn now.
- `noOverlap`: the 4 pre-existing number-on-icon hits in the rail are §6.2 #26.
- Tablet tab 1 after the padding fix: the Sonnet re-check re-measures it (leader, 2026-11-28).
- The live tutorial is a 2-player table. The 4-player rail at 240 is checked on the artboards (CP2), not live.
