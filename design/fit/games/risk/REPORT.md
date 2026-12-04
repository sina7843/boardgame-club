# Risk («ریسک») v2: Small World layout on the live page (CP3, prepared offline 2026-11-29; live run pending)

**Rule 2 (owner, 2026-11-27): exactly like BGA.**
- The page scrolls.
- No component scrolls inside itself; the log feed is the only exception.
- Nothing is shrunk to fit one screen.
- Cards are at least BGA's size.
- There is one merged top bar.

**Sources**
- **Design target:** [«میز بازی‌ها: گروه‌ها ۱» › 13. ریسک (گروه ب)](https://claude.ai/artifact/WtuLGubzzb81pLzevU1sP8#page-risk) (CP1 and CP2 passed), built by `group-b-v2/tools/games/risk.js`.
- **Zones:** `../../frames/group-b/bga-zones.md`, CP2 row «Risk», «Live DOM → design» and the leader's open point 4 (2 px gutters on Risk only).
- **BGA reference:** not on BGA (only «Risk: The Abyss»). The substitute is **BGA Small World** («ref/bga-capture/smallworld/» (فایل کارگاه طراحی؛ در این زیپ نیست), table 955258749): a market block centred on top, then the map at the full column width, scaling with the window (1673×890 @1920, 2313 @2560, 1193 @1440), pan/zoom tools on the map's west margin. Leader: Small World is Risk's reference; no card fan.

**Live table:** the tutorial `/tables/bb4992ef-ad8c-4dd8-a780-b9b81b9e6ebd` (2 seats, from v1, 2026-11-25), as Metiow in the owner's Chrome.
- Tutorials render in `GameView` without the BGA shell variant (`Table.tsx:701`, `:1485`). Real tables use `FrameView` (`:1484`). See §6.1 SH6.
- **Step 0 (likely shown):** phase `reinforce`, the learner's turn (`rules.ts:449-466`, steps `:694-702`). The learner holds 29 territories (the Americas, Asia, Australia) and three infantry cards: Alaska (card art), Alberta and Western US (drawn in CSS). The step asks for the card trade.
  - The panel «نیروی کمکی» (`renderer.tsx:507`) is in the DOM, and so is «کارت‌های شما» with 3 cards and «معاوضه دسته» (`:598-630`).
  - There is **no `.rk-tray`**: `DiceTray` returns null until the first battle (`:297`).
  - After the trade the hand is empty.
  - So `need` is only the army tokens (`.rk-piece`, 42); the tray and cards are measured if present.
- If the table has moved on, start a new tutorial (`POST /api/tutorials/risk/start`) and change `config.js` `path`.
- **Freeze guard:** v1's renderer froze under `container-type: size`. The proof adds no container query and no size containment. `.rk`'s own `container-type: inline-size` (`renderer.css:6`) stays; its `@container` rule (`:17`) is overridden with `!important`. The map is width-led (100 % of the felt column, no viewport math needed).

## 1. Files
| file | what |
| --- | --- |
| `fit-proof.css` | the game part, scoped to `html.fp-risk`. It is added after the shared shell part, `../../frames/gd-shell.css` (rail 240, merged top bar, tutorial card collapsed, rail sticky only when it fits, hover portal, phone tabs). It also overrides the shell's `--fp-g` and the app padding for Risk only. |
| `config.js` | the table path; the board, cards and zones the runner must find (a run that finds none FAILS); hover sources; phone tabs |
| `fit-proof.css` | the pastes for the live run, each 3 KB or less (11 chunks, largest 2936 bytes). `00-ORDER.md` gives the order: TM's generic chunks 01–08b, then `20-…30-…` from this folder. Built by `group-b-v2/tools/chunk.js risk`, which syntax-checks every chunk. |
| `data/` | the live measurements (written at the Chrome turn) |

Lint: `node group-b-v2/tools/lint.js risk` finds all 41 classes used by the proof in the live code (0 missing). Each game class was also checked by hand against the non-framed branch (`renderer.tsx:460-669`). `.rk-dock`, `.rk-rail` and `.rk--framed` are framed-only, so the proof does not use them.

## 2. Zone table (reference → live DOM)
| | BGA Small World | ours, live DOM | how (proof) | code (§6.2) |
| --- | --- | --- | --- | --- |
| A | top bar | `.tbl-top` sticky, with `.tbl-dock` (status, clock, tutorial buttons) laid over the game bar's middle | shell CSS + `--fp-bar-*` measured by JS | SH1, SH5 |
| B | market block 1110×380, centred above the map | the top block on one felt surface: the `.rk__meta` chips centred, then one row with the turn panel (`.rk-side > .rk-panel`, ≤ 400), your cards (`.rk-hand`, ≤ 600) and the last battle (`.rk-tray`, ≤ 360, after a battle), centred, equal height | `.rk-board-wrap` and `.rk-side` `display: contents`; `.rk-main` grid `[1fr \| auto \| auto \| auto \| 1fr]` (RTL: panel right, cards middle, battle left) | R1 |
| C | MAP, full column width, scales with the window | `.rk-board-wrap > .zb > svg.rk-map` at 100 % of the felt column: **1659×961 @1920, 2299×1332 @2560, 1179×683 @1440** (BGA 1673 / 2313 / 1193 wide) | grid row 2, `1 / -1` | R2 |
| D | page and rail gutters 2 px | `.fp-risk`: `--fp-g: 2px` (rail \| felt gap), `.bgv-app__main` padding-inline 2, `.tbl-screen` padding-inline 0. Felt column = 100vw − 15 (scrollbar) − 4 − 240 − 2 = **100vw − 261px**. | CSS (Risk only) | SH9 (Risk row) |
| E | pan/zoom tools top-left on the map | `.zb__controls` absolute at left 0.6 %, top 20 % of the map: the open Pacific (§2 note) | CSS | R3 |
| F | (no fan in Small World) | `.rk-cards`: cards 128 wide in a row that wraps, no rotation and no −12 overlap (it was 78, fanned) | CSS | R4 |
| G | – | `.rk-players`, `.rk-log` hidden (they repeat the rail cards and `.tbl-moves`) | CSS | R5 |
| H | rail 240 + log | `.tbl-rail` 240; `.tbl-moves` is the only feed | shell | SH3, SH4 |
| hover | – | card preview: a clone of `button.rk-card` in a portal on `<body>` (230 px); `.rk`'s vars are redeclared on `.gd-pop`. The army tokens are SVG `<g>` and can't be cloned (§5). | shared JS + CSS | R6 |
| tabs | BGA mobile | «نقشه \| کارت و نبرد \| بازیکنان». «نقشه» holds the map whole at the tab width (zoom tools in their toolbar row above it), then the turn panel. «کارت و نبرد» holds the chips, the cards (a grid, min(128, 30 %)) and the last battle. | shared JS + CSS | SH9, SH13–SH15 |

**Zoom tools vs territories:** the tools are 36 × 120 px. At 1440 (map 1179, 1.142 px per map unit) they cover map x −10…22, y 103…208 of the 1032×598 view box; at wider sizes they cover less. The lowest land near the west edge is the Alaska peninsula tip at y 87 (`geometry.ts:50`, lon −164.6 / lat 54.7). The coast at those latitudes is at x ≥ 118. So the tools sit on open sea, never over a territory (GLOBAL-SPEC §0.11).

## 3. Measurements
**Live run 2026-11-29 (Claude in Chrome, Metiow, this tutorial table, still active): after the proof, rule 2 PASSES at 2560×1215, 1920×1080 and 1440×900 and in every 768 and 390 tab (Risk 2560×1215: the boardWhole flag is accepted by the leader, see `../../frames/group-b/MATRIX.md`).** Raw lines, with the fixes made during the run, from `data/live-2026-11-29.txt`:

```
# Risk, live CP3 run 2026-11-29 (Claude in Chrome, Metiow, tutorial /tables/bb4992ef-ad8c-4dd8-a780-b9b81b9e6ebd (active), harness on robots.txt). Reference: BGA Small World.
# key | page | map (svg.rk-map; vis once scrolled to) | armies | cards | rail | hover | rule 2
before-1440x900 | page 1888 | map 995x577 | FAIL (live today; see __GD dump)
after-2560x1215 | page 1893 | map 2299x1332 (SW 2313x1230) vis 0.853 | army 42@80x109 | card 4@128x168 | rail 240 sticky | pop inline-end | boardWhole flag ACCEPTED (leader 2026-11-29: map at BGA width taller than the window; whole once scrolled, as BGA's cut map); all other checks pass
after-1920x1080 | page 1523 | map 1659x961 (SW 1673x890) vis 1 | army 42@58x79 | card 4@128x168 | rail 240 sticky | pop inline-end | PASS
after-1440x900 | page 1244 | map 1179x683 (SW 1193x635) vis 1 | army 42@41x55 | rail 240 sticky | pop inline-end | PASS
after-768x1024 [نقشه] | page 1095 | map 727x421 (SW 766x407) vis 1 | army 42@27 | tabs visible | PASS
after-768x1024 [کارت و نبرد] | page 1024 | card 3@130x171 | tabs visible | PASS
after-768x1024 [بازیکنان] | page 1024 | tabs visible | PASS
after-390x844 [نقشه] | page 942 | map 373x216 (SW 388x206) | army 42@17 | tabs visible | PASS
after-390x844 [کارت و نبرد] | page 844 | card 3@99x133 | tabs visible | PASS
after-390x844 [بازیکنان] | page 844 | tabs visible | PASS
# fixes during the run: (1) shared tab and phone-rail rules (see Ludo, Battleship); (2) desktop FAILED noOverlap first: with --fp-g 2px the row gap under the sticky bar was 2 px and the bar overhung the felt and rail by 4 px; now row-gap 12, column gutters 2 (fit-proof.css:33); (3) phone map bled over the gutters (349 -> 373).
# map width 14-18 px under Small World's: the harness iframe's classic scrollbar (leader: report only; core item scrollbar-gutter/overlay).
```

**Pending the live run** (`await __gdAll('risk')`; copy the printed lines into `data/`).

Expected from the source:
- **1920×1080:** map 1659×961; whole once scrolled to (961 + about 88 header ≤ 1080).
- **1440×900:** map 1179×683.
- **2560×1215:** map 2299×1332, taller than the window. **`boardWhole` will FAIL at 2560×1215** (§7.2). The design accepted the same page (design map 2314×1349, page 1706 at 2560×1215), but rule 2 needs the map whole once scrolled to.
- Army tokens: 42, scaling with the map.

**Before (v1 audit 2026-11-26, «workers/group-b/data/before-compact.txt» (فایل کارگاه طراحی؛ در این زیپ نیست), and v1 REPORT):**
- The map is width-led in a 1.7fr column beside a 1fr panel (`renderer.css:17`, `@container (min-width:1100px)`).
  - 1331×771 at 2560.
  - 919×532 at 1920, 49 % of the window height, with 199 px page scroll.
  - At 1440 (995×577) the panel drops under the map: 988 px page scroll.
- 768: 679×393, 921 scroll. 390: 325×188, 1409 scroll, one clipped text (the title).
- Two overlaps at every size: the fanned cards (`renderer.css:151`).
- The rail is 296, and the tutorial card is a row in the dock.

## 4. Images
The visual target is [«میز بازی‌ها: گروه‌ها ۱» › 13. ریسک (گروه ب)](https://claude.ai/artifact/WtuLGubzzb81pLzevU1sP8#page-risk) (BGA Small World left, ours right), plus the tab sheets `cp2-risk-{768x1024,390x844}-tabs.png`. Live screenshots time out in the extension, so the run records numbers only.

## 5. What the proof can't do in CSS (code only)
- **Hover on army tokens:** the tokens are SVG `<g>` inside the map (`renderer.tsx:233-237`, `art.tsx:149`). Cloning them into an HTML portal draws nothing, so the proof previews cards only (R6).
- **The last-battle panel at step 0:** it is not in the DOM before a battle (`renderer.tsx:299`). The design shows it with an earlier battle; the live top block has two panels until the first attack.
- The design's phase steps («نیروی کمکی / حمله / جابه‌جایی») and the reinforcement maths in the turn panel are richer than the live panel (`:507-544`); CSS can't add them.
- The merged bar as one DOM row: the proof overlays `.tbl-dock` with `position: fixed`.
- The hover preview as a real component: the proof clones the card.

## 6. Code changes
### 6.1 Shell, shared by groups B and D (CODE-CHANGES v2 SH numbers; GLOBAL-SPEC v3)
| # | file:line | today | change |
| --- | --- | --- | --- |
| **SH6 + option A** (leader, 2026-11-29, decided for group D; «workers/group-d2-v2/cp3/SHELL-6.1.md» (فایل کارگاه طراحی؛ در این زیپ نیست)) | `apps/web/src/pages/Table.tsx:1482-1484` (`!t.isTutorial`, `FrameView` at `:1484`), `:701` (`GameView` classes), `apps/web/src/games/renderers.tsx:155` | real group B tables use `FrameView` (`GROUP_FRAME`, `renderers.tsx:181-183`; `table.css:246`: fixed, `overflow: hidden`, no page scroll); tutorials use plain `GameView` | add `risk@1.0.0` to a `BGA_LAYOUT` set (beside, not inside, `CONFIRMS_IN_RENDERER`). Real and tutorial tables both render through `GameView` with `tbl-screen--bga tbl-screen--risk`; drop the `!t.isTutorial` branch. One frame for tutorial and real game, page scroll allowed. |
| SH1 + SH2 | `Table.tsx:702-718` (`GameBar`), `:760-774` (`ActionDock`) | the dock (status, clock, tutorial buttons) is a row under the felt | one merged top bar: the status, clock and tutorial buttons go into the game bar (`BarSlot`); `.tbl-top` sticky. The proof lays `.tbl-dock` over the bar's free middle. |
| SH5 | `Table.tsx:760-774` (`.tbl-tutorial` in the dock) | the tutorial card is a full-width row under the table | foot of the rail, under the player cards; collapsed to title + «بیشتر ▾». When open, capped at `min(33dvh, free space)` and only its text scrolls (`data-scroll-ok`). The proof appends it to `.tbl-rail`, order 9. |
| SH3 + SH4 + SH11 | `packages/ui/src/bgv/tokens.css:355` (`--rail-w:296px`), `apps/web/src/styles/table.css:29-30`, `bundle.css:432` | rail 296; it scrolls inside itself; names are cut by an ellipsis | rail 240; `overflow: visible`, only `.tbl-moves` is a feed; sticky only when the whole rail fits (a measured class); names wrap |
| SH7 + SH8 | the renderer's card hover (a lift only, `renderer.css:157`) | no preview | the preview goes in a portal on `<body>`: `position: fixed`, `--z-pop`, placed by `bgvPlaceLayer`. Reset `translate`/`transform`; `__fixLeft` handles the RTL scrollbar; re-place on ResizeObserver and image load. |
| SH9 + SH10 + SH13–SH15 | `.bgv-app__main` / `bundle.css:345` gutters, `table.css:94` grid rows, `bundle.css:786-791` (phone) | wide gutters; the table is stretched to the window height; on phone the rail strip scrolls sideways and there are no tabs | gutters 8 + 4 on phone; grid rows `gamebar auto 1fr`; phone and tablet = the game bar and a tab bar as one sticky header, player cards wrap, the game title wraps (GLOBAL-SPEC v3 §5). Per-game tab list: `config.js`. **Risk only (leader):** desktop gutters 2 px. With option A, scope them to `.tbl-screen--risk`: `.bgv-app__main` padding-inline 2 (`bundle.css:744`), `.tbl-screen` padding-inline 0 and gap 2 (`bundle.css:345`). |

### 6.2 Code changes, file:line (`games/risk/src/`)
| # | file:line | today | change |
| --- | --- | --- | --- |
| R1 | `renderer.tsx:485-491` (`.rk__meta`), `:493-633` (`.rk-main` > `.rk-board-wrap` (map + `DiceTray`) and `.rk-side` (panels, hand)), `renderer.css:16-19` | map and tray in one column, panels in a 1fr column beside it (under it below 1100) | the top block above the map: the chips centred, then the turn panel, your cards and the last battle in one centred row of equal height; render `DiceTray` in that row instead of under the map |
| R2 | `renderer.css:17` (`@container (min-width:1100px)` `1.7fr / minmax(320px,1fr)`), `:22` (`.rk-map` 100 %), `:221` (`--zb-aspect: 1.6`; the real aspect is 1032/598 = 1.726) | map 919 wide at 1920 | the map spans the whole felt column under the top block (1659 @1920 live, BGA 1673); no container query needed; fix `--zb-aspect` to 1.726 for the frame stage cap |
| R3 | `packages/ui/src/zoom.css:7` (`.zb__controls` above the board) | toolbar row above the map | on the map's west ocean (left 0.6 %, top 20 %), as Small World's pan/zoom tools; never over a territory; phone and tablet keep the row above the map |
| R4 | `renderer.css:150-152` (`.rk-cards li` −12 px and rotated, a fan), `:153` (`.rk-card` 78), `:135` (`.rk-card__img` 72), `:160` (`.rk-card__art` 62×50), `:206` (70 on phone) | small fanned cards that overlap | cards 128 wide (art 104×84) in a row that wraps, no fan; phone: a grid `minmax(min(128px,30%),1fr)` |
| R5 | `renderer.tsx:634-661` (`ul.rk-players`), `:663-666` (`details.rk-log`), `:502` (`TurnIndicator`) | repeat the shell (rail cards, `.tbl-moves`, the bar's status) | removed when `!framed` too |
| R6 | `renderer.css:157` (card hover lift), `renderer.tsx:233-237` (army tokens, SVG) | no preview | hover or focus on a card or an army token shows a preview in a portal on `<body>` (`createPortal`, `position: fixed`, `--z-pop`): the card at 230, or the territory, owner and armies at 120. Place with `bgvPlaceLayer`; reset `translate`. |

### 6.3 Assets delivered (owner's GPT batch 2, accepted by the leader 2026-11-29)
- **Delivered:** 32 territory card faces `risk-card-{3..41}.png` (the ids that had no art), 256×314. Source: `E:/AI/Claude/bgv-layout/GPT-ASSETS/OUT/risk/`. With the 10 existing faces and the joker, every territory now has a card.
- **Code item A1:** copy them into `games/risk/src/art/` with the same names and add them to the card-art imports in `art.tsx:29` and its map (today only 0, 1, 2, 12, 16, 19, 21, 24, 29, 35 and 42 are imported). The new faces are 2.8× the old 92×113 ones at the same aspect, so cards drawn at 128 are sharp. Re-export the 10 old faces at 256×314 later for a uniform set (optional).
- **Artboards:** the hand now shows delivered faces (Alberta, Iceland, North Africa + joker); `compare/cp2-risk-*` regenerated, measured clean, sizes unchanged.

## 7. Open
1. **Live run** pending (§3).
2. **2560×1215: the full-width map is 1332 tall in a 1215 window**, so the runner's `boardWhole` fails there. The binding design keeps the full width (design map 2314×1349, page 1706, as Small World). **Leader decision:**
   - (a) keep the full width and accept that one FAIL at 2560×1215;
   - (b) add one line, `.fp-risk .rk-map { max-inline-size: calc((100vh - 96px) * 1032 / 598); margin-inline: auto; }`. It caps the map only where it would be taller than the screen: 1931 wide at 2560×1215, and no change at 1920×1080, 1440×900 or 2560×1440.
3. **The leader's 1673 / 2313 / 1193 can't be reached with a classic scrollbar.**
   - Live felt column with 2 px gutters: 1659 / 2299 / 1179, so 14–18 px short. The 15 px scrollbar inside the live iframe is the difference; the BGA capture and the artboards have none.
   - Reaching it would need a narrower rail or hiding the page scrollbar. The proof does neither.
   - With an overlay scrollbar the map gets the 15 px back (it is 100 % of the column).
4. **Map height vs Small World:** our map is 1.726:1 (Small World 1.88:1), so at equal width it is taller (961 against 890 at 1920).
5. **Kit:** the 2 px gutters are per-game overrides inside `fit-proof.css`. The shared shell has no per-game gutter hook; see the final report.
6. **Shell option A** was decided for group D. This REPORT assumes the same for group B (`GROUP_FRAME` lists risk as `seats`).
