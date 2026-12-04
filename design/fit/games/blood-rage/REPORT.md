# Blood Rage (`blood-rage`) v2: BGA layout, CP3 report

| | |
|---|---|
| Brief | `REDESIGN-BGA.md` (rule 2 of 2026-11-27: the page scrolls like BGA; no component scrolls inside itself) |
| Checkpoints | CP1 passed (zone map + D1/D2/D3), CP2 passed (all sizes), CP3 = this report |
| Frame | `GameView`, BGA shell (`.tbl-screen--bga.tbl-screen--blood-rage`) |
| Live table | the existing tutorial `/tables/be012954-f9e3-4a89-9c4b-4e1a65f7429c` (short link `/t/TGKJ42`), signed in as Metiow, Claude in Chrome, one tab |
| Code read | snapshot `E:/AI/Claude/bgv-fit/repo` (origin/main `665b380`, 2026-11-23); line numbers below are from it |
| BGA reference | «ref/bga-capture/blood-rage/» (فایل کارگاه طراحی؛ در این زیپ نیست) (table 953669824, spectator; `zones.json`) |
| Proof files | `fit-proof.css`, `fit-proof.js` (this folder); live numbers in `measurements.json`; screenshots in «shots/» (فایل کارگاه طراحی؛ در این زیپ نیست) |
| Design files | `bga-zones.md` (zone map, CP1 and CP2 sections), `artboards/` (artboards at every size), صفحهٔ همان بازی روی بوم (جدول Canvas map در `design/HANDOFF-ALL.md`) |

## 1. Zone table (BGA → BGV)

| BGA zone | What it holds | BGA at 1920×1080 | BGV v2 | Live DOM (today) |
|---|---|---|---|---|
| `#topbar` + `#page-title` | site bar; «X chooses an action» + action buttons | 62 + 52, title sticky | **ONE sticky row** (D1): GameBar with the status text, (i) note, the action buttons and the clock in its middle | `.tbl-top` (GameBar 56) + `.bdr-top` (tabs, فا/EN 36) + `.bdr-bar` (64) = three rows |
| `#o-map` | sea + island, tokens; logo, zoom, Age + pager, Valhalla/archive/discard on the sea | 1673×**864** (80vh), map 950, island ≈830 | **map box 80dvh**; the board is 105% of the box height (crops only the art's transparent margin), so the island is 98% of the box; controls stay on the sea; pager ↑↓ = **map ↔ clan sheets** (D3) | `.bdr-mapbox` fixed **720**, map capped at **700** (`renderer.css:35`, `:45`) |
| `#o-draft` + `#o-hand` | draft pack; hand (150×230) | below the fold, two rows | **ONE card row** under the map: draft pick + hand side by side, 150×230, wraps to a 2nd line only when narrow (1440, 9 cards) | `.bdr-draftzone` and `.bdr-handzone` stacked, each with a centred title; committed quests in a 2nd row |
| clan-sheet header | name, «Reserve: n», «Quests: n» | top of each clan sheet | mine at the end of the card row (artboards); in the live proof the first clan sheet (mine) sits right under the card row, as on BGA | `.bdr-sheet__btns` per sheet |
| `#br_clansheets` | per player: clan card + 8 slots, 150×230; 9 per row, 5+4 when narrow | below the hand | same, mine first, 150×230 (9 per row from 1360 px of column, else 5+4: already in `renderer.css` @container) | `.bdr-sheetszone`, already 150×230 |
| `#right-side` | player panels (240×199), then the log | 240, sticky | rail **sticky**: player cards (rage, cards, rage/axes/horns x/max, glory), then the **log feed** (the only inner scroll); 300 at XL, **240 at L** (D2), compact cards at L; the tutorial card is pinned at the rail's foot | `.tbl-rail` 300, `overflow-y:auto` (`table.css:29`), not sticky; tutorial in `.tbl-dock`, 217 px row at the page bottom |

## 2. Measurements: before / after (live tutorial, Age 3, action phase, 2 players)

Live run 2026-11-27, Claude in Chrome, one tab, exact-size iframe harness. All numbers are in `measurements.json`. The "before" rows other than 2560×1215 are the v1 live measurements of the same build; the Chrome renderer froze before I could read this run's before records. At 2560×1215 this run matches v1 exactly.

| Viewport | Before: map box / map / island | **After: map box / island** (BGA island) | Card | Clan-sheet slot | Page height before → after | Inner scroll after (non-log) | Tip (portal) | audit v2.1 after |
|---|---|---|---|---|---|---|---|---|
| 2560×1215 | 2145×720 / 700 / 653 | 2145×996 / **929** (≈934) | 150×230 | 150×230 | 2201 → 2091 | none | top, z 55 | **PASS** |
| 2560×1440 | 2145×720 / 700 / 653 | 2145×1181 / **1101** (≈1107) | 150×230 | 150×230 | 2201 → 2275 | none | top, z 55 | **PASS** |
| 1920×1080 | 1505×720 / 700 / 653 | 1505×886 / **826** (≈830) | 150×230 | 150×230 | 2201 → 1980 | none | top, z 55 | **PASS** |
| 1440×900 | 1025×720 / 700 / 653 (map bottom 18 px off-screen) | 1085×738 / **688** (≈692) | 150×230 | 150×230 | 2706 → 2312 | none | top, z 55 | **PASS** (re-run 2026-11-28 after the fix; first run: FAIL `noClipped`, status text 150 px short) |
| 768×1024 | 697×697 / 685 | map tab 697×694 (tabs kept, column 697 ≤ 700) | **150×230** (hand tab) | **124×190** (clan tab, 5 + 4) | stacked 3366 (F4) → tabs: map 1411, hand 1146, clan 1734, players 1194 | none | n/a (no hover) | **PASS ×4 tabs** (live 2026-11-29) |
| 390×844 | 334×334 / 322 | map tab 359×479 (tab bar kept, 359 wide) | **111×170** (hand tab; was 94×144) | **110×168** (clan tab; was 95×146) | map 1326, hand 1343, clan 1927, players 1354 | none | n/a (no hover) | **PASS ×4 tabs** (live 2026-11-29) |

- **Island vs BGA: 99.5% at every desktop size.** The map box is 82dvh, with the board exactly filling its height, so nothing sits outside the box (audit `noOffBoard`). The first run used 80dvh with the board 105% of the box, like BGA's 110%. That cropped 24 px of transparent margin, and `noOffBoard` flagged it, so I changed it.
- **What was above the map:** before, three rows (GameBar 56 + tabs/language 36 + status 64); after, one 56 px row. At 2560 and 1920 the status band is 1827 and 1187 px wide in the GameBar's middle.
- **1440 fix, live-verified 2026-11-28:** the first run left the status text 150 px short. At L the GameBar meta line (≈270 px: table type, timer, connection) and the Latin name now move to ⋮. The status band is 883 px wide (was 707), the text is not clipped, and every v2.1 check passes. The band's left edge is corrected for the RTL scrollbar (15 px, `__fixLeft` from tm-v2): it now starts at x 340, 12 px after the table buttons. The 1920 check also passes (band 1187 px, island 826).
- **The hover check** (`hoverOnTop`) tested 0 layers: the audit only tests a tip whose trigger is on the first screen, and the hand is below the fold on desktop, as on BGA. The portal tip was opened and measured directly instead (Tip column): placed above its card, inside the viewport, z 55.

Audit v2.1 rule for this redesign (leader, 2026-11-27): `noPageScroll` is not a check any more (page scroll allowed); **`noInnerScroll` = FAIL if any component other than the log feed scrolls inside itself**. `__fpRun` in the harness computes it as `passV21`.

## 3. What the proof does (`fit-proof.css` + `fit-proof.js`)

- **Top row (D1):** `.bdr-top` hidden on desktop. `.bdr-bar` is laid into the GameBar's free middle (`position: fixed`, coordinates measured by `fit-proof.js` between the title text and the table buttons). The note line hangs under it as a plate over the map's sea.
- **Map box:** `--mh: 82dvh`; the board is `min(100%, 82dvh)` (exactly the box height), centred; zoom multiplies it. Island = 0.9325 × 82 = 76.5% of the viewport height (BGA ≈ 76.7%).
- **Card row:** `.bdr-main` wraps; the draft zone and the hand zone share one row with their titles as legends on the top edge; cards 150×230.
- **Rail:** sticky under the GameBar, cards, then the log as the only scrolling part. The tutorial dock is pinned at the rail's foot (`fit-proof.js` measures the rail), and the rail shrinks by its height.
- **Tutorial card (leader rule 2026-11-28, as Ark Nova):** the prompt «حرکت با شماست» is dropped, because the status bar says it.
  - Collapsed: the step title plus «بیشتر ▾». That is 173 px at 240 wide and 126 px at 300 wide, including its «از اول / رد کردن آموزش» row. It is pinned at the rail's foot, and both player cards stay fully visible.
  - Expanded: the step text, at most 33dvh and never more than the room left under the player cards.
    - 1440: the card is 340 px; the text area is 230 px and scrolls by 173 px (guidance, like the log).
    - 1920: the card is 389 px, with no scroll.
- **Hover tips:** the in-place `.bdr-tip` is hidden. On hover or focus, a clone is shown in a `<body>` portal, `position: fixed`, `z-index: var(--z-pop, 55)`. It is placed by `bgvPlaceLayer` with `transform` AND `translate` reset, and re-placed on resize, on the screen's ResizeObserver and when its image loads.
- **Phones and tablet (<900):** the renderer's tabs (map / hand / my clan / players, rule 5) and the v1 map-tab recipe (the map fits above the fixed dock). Long tabs scroll the page, never a section.
- **F4 fix (independent re-check 2026-11-29, offline):**
  - The first proof hid all of `.bdr-top` below 900 px, which removed the tab bar at 390. Its narrower gutters also pushed the renderer column past its `@container (max-width: 700px)` tab threshold at 768, so the zones stacked.
  - Now only the language toggle leaves `.bdr-top`; the 8 px gutters apply below 600 px only; at 600–899 `.bdr-wrap` is capped at 700 px so the tab layout always holds.
  - Tab cards are as large as the tab allows. Phone: hand and draft in 3 full-width columns (artboard 112×172, was 94×144 live) and the clan sheet in 3 columns (112×172). Tablet: hand 4 × 150×230 (BGA size) and the clan sheet in BGA's 5 + 4 wrap (140×215).
  - The artboards [«میز بازی‌ها» › ۶. بلاد ریج](https://claude.ai/artifact/NhRomGy1qHDxcE3QoYedhU#page-blood-rage) and `BR2-Ph*-390x844.png` are re-rendered with the tab bar and these sizes.
  - **Live re-check 2026-11-29 (all 4 tabs at 768 and 390): PASS.** The tab bar is visible in every tab, nothing scrolls inside a section, and nothing overflows sideways. Two tweaks came out of the run:
    - 768 hand tab: the renderer's fixed bottom bar covered the tutorial card's two buttons. The screen now reserves the bar's height at the bottom (`padding-block-end`), so they scroll clear.
    - 390: the app `<main>` kept 16 px gutters on each side; below 600 the table now uses the full width. Cards went 98 → 111 px and slots 90 → 110 px.
  - Measured in the harness iframe, which has a 15 px classic scrollbar. Real phones use overlay scrollbars, so the cards are about 4 px wider there.

## 4. Code changes (§6.2), with file:line

| # | File:line (today) | Change |
|---|---|---|
| 1 | `games/blood-rage/src/renderer.css:35` `.bdr-mapbox{block-size:var(--mh,720px)}` | desktop: `block-size: 82dvh` (BGA `#o-map` is 80vh with the board at 110% of it; 82dvh with the board at 100% gives the same island and nothing overflows). `--mh` is never set today, so the box is always 720 |
| 2 | `renderer.css:45` `.bdr-map{top:10px;inline-size:calc(min(100% - 24px, 700px) * var(--zoom,1))}` | `inline-size: calc(min(100%, 82dvh) * var(--zoom,1)); top: 50%; transform: translate(-50%, -50%)` (zoomed: unchanged `:46`) |
| 3 | `renderer.tsx:635-638` (`<section className="bdr-bar">`) | desktop: render the status row through a new **`BarSlot`** into the GameBar's middle; the note goes into an (i) tooltip/plate |
| 4 | `packages/ui/src/dock.tsx:29-35` (`RailSlot` pattern) + `apps/web/src/pages/Table.tsx:703` (`<GameBar …>`) | add `BarCtx` / `BarSlotHost` / `BarSlot` like `RailSlot`; `GameBar` gets a `middle` slot node that `Table.tsx` fills from the renderer |
| 5 | `renderer.tsx:625-633` (`.bdr-top`: tabs + فا/EN) and `Table.tsx:703` GameBar meta/latin | desktop: tabs are phone-only already; move فا/EN into the GameBar ⋮ menu, so the row disappears on desktop. At L (<1800) the GameBar meta line and Latin name also go to ⋮ (the status needs the room: live 1440 was 150 px short) |
| 6 | `renderer.tsx:641-654` (`.bdr-draftzone`, `.bdr-handzone`) | one `<section className="bdr-cardrow">` with two groups (draft pack, hand + committed quests) whose titles are legends, cards `--cw:150px`, `flex-wrap: wrap`; then the «Reserve / Quests / Clan sheets» block of the current player at the row's end (`sheet()` buttons, `renderer.tsx:562-563`) |
| 7 | `renderer.tsx:461-466` (pager: «بخش قبلی / بعدی» scroll the page, `:463-464`) | D3: the pair becomes a pressed toggle `view: 'map' \| 'sheets'`; in `sheets` the map box shows every clan sheet fitted to the box (rows: header + 9 slots); the full 150 px sheets stay below the card row |
| 8 | `renderer.css:87-88` (`.bdr-tip` absolute, shown by `:hover`) | the tip becomes a `createPortal(…, document.body)` layer, `position: fixed; z-index: var(--z-pop)`, placed with `bgvPlaceLayer` (reset `transform` and `translate`; re-place on ResizeObserver and image load) |
| 9 | `apps/web/src/styles/table.css:29` `.tbl-rail{overflow-y:auto}` and `:81` `--rail-w: 300px` | BGA shell + blood-rage: rail `position: sticky; top: gamebar + 12; max-block-size: 100dvh − …`, only `.tbl-moves` scrolls (feed); `@media (max-width: 1799px) { --rail-w: 240px }` with compact player cards (~100 px) so the log keeps ≥ 200 px |
| 10 | `apps/web/src/pages/Table.tsx:760` (`<ActionDock className="tbl-dock">` for tutorials; component `packages/ui/src/bgv/bgv.js:1024`) | desktop: the tutorial card renders at the foot of the rail (GLOBAL-SPEC §2). Collapsed by default to the step title + «بیشتر ▾»; expanded to at most `min(33dvh, room under the player cards)`, where its text may scroll (guidance). The «حرکت با شماست» prompt is dropped (the status bar says it), and the buttons size to their text. Tutorial only: BGA games hide the dock (`table.css:85`) |
| 13 | `renderer.css:240-253` (`@container (max-width:700px)`: `.bdr-hand` 3 × max 104 px, `.bdr-top`) and `:237` (`.bdr-sheetszone .bdr-slots{--cols:3}`) | tabs: keep the tab bar (only فا/EN moves to ⋮). Hand and draft use 3 full-width columns on phone (<600) and 4 × 150 px on tablet. Clan sheet: 3 full-width columns on phone, 5 × max 150 on tablet (BGA's 5 + 4). Use the shared 899 px breakpoint (#11), so tablet always gets the tab layout whatever the gutters |
| 11 | `renderer.tsx:53` `matchMedia('(max-width: 760px)')` | the shared S breakpoint `useIsPhone()` = `(max-width: 899px)` (GLOBAL-SPEC §1) |
| 12 | `packages/ui` `bgvPlaceLayer` (reference `audit/hover-place.js`) and any `position: fixed; left` in RTL | RTL puts the scrollbar on the left, so fixed `left` lands 15 px off what `getBoundingClientRect` reports. Place with `right` in RTL, or measure and correct (`__fixLeft`). The proof does both: `right` for the tutorial card, measure-and-correct for the status bar and tips |

## 5. Open
- The tutorial is in Age 3, action phase, so the draft half of the card row can only be shown on the artboards ([«میز بازی‌ها» › ۶. بلاد ریج](https://claude.ai/artifact/NhRomGy1qHDxcE3QoYedhU#page-blood-rage)), not live.
- Player cards in the rail: the live rail uses the shell HUD cards (`bgv-pcard`, 212–224 px each), not the renderer's BGA panels. The compact ~100 px L variant from the artboards needs a compact mode on the HUD card (`packages/ui` Hud; §4 #9). On the 2-player tutorial both cards fit with the tutorial card at 1440. The 4-player rail at 240 is checked on the artboards (CP2), not live.
- Artboards were re-rendered 2026-11-27 with the 82dvh box and the board at 100%: island 929 / 1101 / 826 / 688 at 2560×1215 / 2560×1440 / 1920 / 1440, identical to the live proof («artboards/rects.json» (فایل کارگاه طراحی؛ در این زیپ نیست)).
