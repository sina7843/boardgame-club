# Ticket to Ride («بلیت قطار», Iran map) v2: BGA layout on the live page (CP3, prepared offline 2026-11-28; live run done 2026-11-29)

**Rule 2 (owner, 2026-11-27): exactly like BGA.**
- The page scrolls.
- No component scrolls inside itself; the log feed is the only exception.
- Nothing is shrunk to fit one screen.
- Cards are at least BGA's size.
- There is one merged top bar.

**Sources**
- **Design target:** [«میز بازی‌ها: گروه‌ها ۲» › 25. بلیت قطار (گروه د۲)](https://claude.ai/artifact/V1bByScrS1HonALjhJMk6Q#page-ticket-to-ride) (CP1 and CP2 passed), built by `group-d2-v2/tools/games/ttr.js`.
- **Zones:** `../../frames/group-d2/bga-zones.md`, CP2 row «Ticket to Ride».
- **BGA reference:** «ref/bga-capture/ticket-to-ride/» (فایل کارگاه طراحی؛ در این زیپ نیست) (TtR Europe, table 954519741).

**Live table:** the tutorial `/tables/447ea3db-7ded-46b0-a9ec-8b2dd47876a3` (Iran map, 2 seats), as Metiow in the owner's Chrome.
- Tutorials render in `GameView` without the BGA shell variant (`Table.tsx:701`). Real tables use `FrameView`; decided: option A, see `../../frames/group-d2/SHELL-6.1.md` and §6.1 SH6.
- **Step 0:** phase `tickets`. The learner is offered 3 tickets (Tehran–Isfahan, Tehran–Shahrekord, Abadan–Chabahar) and must keep at least 2 (`rules.ts:639-646`). The ticket choice is the inline `.ttr-panel--decide` (`renderer.tsx:449-462`), not a Dialog. The market (5 face-up + deck), the hand (9 cards) and the map are visible.
- **Freeze guard:** v1's renderer froze under `container-type: size`. The proof adds no container query and no size containment; the map width comes from viewport math only (`100vw`, `100vh`).

## 1. Files
| file | what |
| --- | --- |
| `fit-proof.css` | the game part, scoped to `html.fp-ticket-to-ride`. It is added after the shared shell part, `../../frames/gd-shell.css` (rail 240, merged top bar, tutorial card collapsed, rail sticky only when it fits, hover portal, phone tabs). |
| `config.js` | the table path; the board, cards and zones the runner must find (a run that finds none FAILS); hover sources; phone tabs |
| `fit-proof.css` | the pastes for the live run, each 3 KB or less. `00-ORDER.md` gives the order: TM's generic audit, harness and place chunks 01–08b, then `20-…30-…` from this folder. Built by `group-d2-v2/tools/chunk.js ticket-to-ride`, which syntax-checks every chunk. |
| `data/` | the live measurements (written at the Chrome turn) |

Lint: `node group-d2-v2/tools/lint.js ticket-to-ride` finds all 44 classes used by the proof in the live code (0 missing). Each game class was also checked by hand against the JSX, because the lint regex matches substrings.

**Review change (2026-11-28):** the hover sources were the styled roots `.ttr-card` / `.ttr-ticket`. With `zoomClone: true` the proof replaces the clone's class, so the preview lost its styling and the art stayed capped at 84 px. The sources are now the wrappers (`.ttr-cards > li` with a face-up card, `.ttr-mytickets .ttr-tickets > span`), plus one CSS line that uncaps `.ttr-cardart` inside `.gd-pop`.

## 2. Zone table (BGA → ours on the live DOM)
| | BGA (capture) | ours, live DOM | how (proof) | code (§6.2) |
| --- | --- | --- | --- | --- |
| A | top bar + instruction line | `.tbl-top` sticky, with `.tbl-dock` (status + clock + tutorial buttons) laid over the game bar's middle | shell CSS + `--fp-bar-*` measured by JS | SH1, SH5 |
| B | MAP, scales with the column (1269 @1920, 1744 @2560, 905 @1440) | `.ttr-board-wrap > .zb > svg.ttr-map`, height-led: `block-size: calc(100vh − 110px)`, width from the board's aspect (the tutorial's Iran board is about 1.03:1, not Europe's 1.5:1) | `.ttr-main` grid (LTR) | P1 |
| C | train-car strip: deck, 5 face-up stacked, ticket deck | `section.ttr-market` as a 196 column (262 @2400+, 152 @≤1599): deck first, 5 cards stacked at 172 (238 / 136), then «کشیدن ۳ بلیت مقصد» | `.ttr-side{display:contents}`, grid column 2 | P2 |
| D | hand + tickets under the map (seated player) | `.ttr-duo`: hand cards one per colour at strip size with the ×n badge; tickets ≥ 258 wide, 92 tall | CSS | P3 |
| E | (BGA: ticket choice is a dialog) | `.ttr-panel--decide` full width under the map row | CSS (inline, as the tutorial renders it) | P4 |
| F | – | `.ttr__meta`, `ul.ttr-players`, `details.ttr-log`, the map help line hidden (duplicates of the shell) | CSS | P5 |
| G | rail 240 + log | `.tbl-rail` 240; `.tbl-moves` is the only feed | shell | SH3, SH4 |
| hover | – | card / ticket preview: a clone of the face-up card's `li` or the ticket's wrapper in a portal on `<body>` (320 px) | shared JS | P6 |
| tabs | BGA mobile: map, then the strip | «نقشه \| دست من \| بازیکنان», tab bar sticky with the game bar; the whole map at the tab width, the strip as a 4-column grid under it | shared JS + CSS | SH9, SH13–SH15 |

## 3. Measurements
**Live run 2026-11-29 (Claude in Chrome, Metiow, the tutorial table): after the proof, rule 2 PASSES at 2560×1215, 1920×1080 and 1440×900 and in every 768 and 390 tab.** Raw lines, with every fix made during the run, are in `data/live-2026-11-29.txt`:

```
# Ticket to Ride, live CP3 run 2026-11-29 (Claude in Chrome, Metiow, tutorial /tables/447ea3db-..., harness on robots.txt)
# columns: key | page height | cards (count@w x h) | board (svg box; vis = visible fraction once scrolled to; obs = covered by sticky) | rail | hover portal | tab bar visible after scrolling to the bottom | inner scrollers (log excluded) | rule 2
# no freeze: the map is sized from 100vw/100vh only, with no container query added
before-2560x1215 | page 1814 | faceup 5@85x55, deck 1@84x54, hand 5@54x100, ticket 3@357x66 | board (whole map taller than the screen) | rail 296 | pop - | inner 0 | FAIL boardWhole
before-1920x1080 | page 1911 | faceup 5@77x50, deck 1@76x48, hand 5@54x100, ticket 3@238x66 | board 919x892 vis 1 | rail 296 | pop - | inner 0 | PASS (rule 2), but cards < BGA 164x105
before-1440x900 | page 2602 | faceup 5@85x55, deck 1@84x54, hand 5@54x100, ticket 3@229x66 | board 995x966 vis 0.839 | rail 296 | pop - | inner 0 | FAIL boardWhole
after-2560x1215 | page 2037 | faceup 5@241x156, deck 1@238x152, hand 5@238x178, ticket 3@265x92 | board 1931x1105 vis 1 obs 0 | rail 240 sticky | pop inline-end, translate none, on body | inner 0 | PASS
after-1920x1080 | page 1817 | faceup 5@174x113, deck 1@172x110, hand 5@172x136, ticket 3@301x92 | board 1357x970 vis 1 obs 0 | rail 240 sticky | pop inline-end, translate none, on body | inner 0 | PASS
after-1440x900 | page 1591 | faceup 5@137x89, deck 1@136x87, hand 5@136x113, ticket 3@259x92 | board 921x790 vis 1 obs 0 | rail 240 sticky | pop inline-end, translate none, on body | inner 0 | PASS
after-768x1024 [نقشه] | page 1485 | faceup 5@158x103, deck 1@156x100 | board 695x675 vis 1 obs 0 | tabs visible | inner 0 | PASS
after-768x1024 [دست من] | page 1024 | hand 5@104x94, ticket 3@323x66 | tabs visible | inner 0 | PASS
after-768x1024 [بازیکنان] | page 1024 | rail cards wrap (712) | tabs visible | inner 0 | PASS
after-390x844 [نقشه] | page 1013 | faceup 5@67x43, deck 1@66x42 | board 317x308 vis 1 obs 0 | tabs visible | inner 0 | PASS
after-390x844 [دست من] | page 1315 | hand 5@104x94, ticket 3@291x66 | tabs visible | inner 0 | PASS
after-390x844 [بازیکنان] | page 844 | rail cards wrap (334) | tabs visible | inner 0 | PASS
# note: the board's svg box is wider than the drawn map (preserveAspectRatio meet; the Iran board is ~1.03:1), so the drawn map is ~1000x970 at 1920 (height 970 vs BGA 819), ~1135x1105 at 2560 (BGA 1125), ~810x790 at 1440 (BGA 584)
# fixes made during the run (all in fit-proof.css / shared): felt column = 100vw - 355 (live gutter 59), map height-led calc(100vh - 110px); phone: auto grid rows + order top/dock/felt/rail, game-bar title wraps; runner: hover portal captured before the board scroll, scroll offset = header height
```

Runner checks per run:
- no inner scroll (log excluded);
- the board whole once scrolled to and not covered;
- no covered controls, no clipped text, no overlap, no sideways overflow;
- hover layer on top;
- nothing off the board;
- configured cards and zones found.

Animations are paused while measuring (resting layout). The «before» runs show the live site today.

**Before (from the inventory, «work/cp3/inventory.md» (فایل کارگاه طراحی؛ در این زیپ نیست) §1, measured in v1):**
- Face-up cards are capped at 84 px; hand cards are 54×100; tickets are ≥ 228 × 58.
- The map is not height-capped: page scroll 374 / 831 / 1702 px at 2560 / 1920 / 1440, with 30 % of the map below the fold at 1440.
- The rail is 296 px, and the tutorial card is a row in the dock.

## 4. Images
The live screenshots time out in the extension (TM, Gaia), so the visual target is [«میز بازی‌ها: گروه‌ها ۲» › 25. بلیت قطار (گروه د۲)](https://claude.ai/artifact/V1bByScrS1HonALjhJMk6Q#page-ticket-to-ride) plus the tab sheets `cp2-ttr-{768x1024,390x844}-tabs.png`.

## 5. What the proof can't do in CSS (code only)
- The merged bar as one DOM row: the proof overlays `.tbl-dock` with `position: fixed`.
- «کشیدن ۳ بلیت مقصد» and «گذشتن از نوبت» in the merged bar: in tutorials `DockSlot` renders inline, so they stay in the strip (`.ttr-market > .row`).
- The ticket choice as BGA's dialog: in tutorials it is inline (`renderer.tsx:449`); the proof leaves it inline under the map row.
- The face-up card art was 125×80, drawn at 172×110. **Delivered at 400×256 on 2026-11-29 (§6.3).**
- The hover preview as a real component: the proof clones the card.

## 6. Code changes
### 6.1 Shell, shared by group D (CODE-CHANGES v2 SH numbers; GLOBAL-SPEC v3)
| # | file:line | today | change |
| --- | --- | --- | --- |
| **SH6 + option A** (leader, 2026-11-29) | `apps/web/src/pages/Table.tsx:1482-1484` (`!t.isTutorial`, `FrameView` at `:1484`), `:701` (`GameView` classes), `apps/web/src/games/renderers.tsx:155` | real group D tables use `FrameView` (`table.css:246`: fixed, `overflow: hidden`, no page scroll); tutorials use plain `GameView` | add this game's bundle ref to a `BGA_LAYOUT` set (beside, not inside, `CONFIRMS_IN_RENDERER`). Real and tutorial tables both render through `GameView` with `tbl-screen--bga tbl-screen--<game>`; drop the `!t.isTutorial` branch. One frame for tutorial and real game, page scroll allowed (`../../frames/group-d2/SHELL-6.1.md`). |
| SH1 + SH2 | `Table.tsx:702-718` (`GameBar`), `:760-774` (`ActionDock`) | the dock (status, clock, tutorial buttons) is a row under the felt | one merged top bar: the status, clock and tutorial buttons go into the game bar (`BarSlot`); `.tbl-top` sticky. The proof lays `.tbl-dock` over the bar's free middle. |
| SH5 | `Table.tsx:760-774` (`.tbl-tutorial` in the dock) | the tutorial card is a full-width row under the table | foot of the rail, under the player cards; collapsed to title + «بیشتر ▾». When open, capped at `min(33dvh, free space)` and only its text scrolls (`data-scroll-ok`). The proof appends it to `.tbl-rail`, order 9. |
| SH3 + SH4 + SH11 | `packages/ui/src/bgv/tokens.css:355` (`--rail-w:296px`), `apps/web/src/styles/table.css:29-30`, `bundle.css:432` | rail 296; it scrolls inside itself; names are cut by an ellipsis | rail 240; `overflow: visible`, only `.tbl-moves` is a feed; sticky only when the whole rail fits (a measured class); names wrap |
| SH7 + SH8 | the renderer's card hover (a lift only, no preview) | no preview | the preview goes in a portal on `<body>`: `position: fixed`, `--z-pop`, placed by `bgvPlaceLayer`. Reset `translate`/`transform`; `__fixLeft` handles the RTL scrollbar; re-place on ResizeObserver and image load. |
| SH9 + SH10 + SH13–SH15 | `.bgv-app__main` / `bundle.css:345` gutters, `table.css:94` grid rows, `bundle.css:786-791` (phone) | wide gutters; the table is stretched to the window height; on phone the rail strip scrolls sideways and there are no tabs | gutters 8 + 4 on phone; grid rows `gamebar auto 1fr`; phone and tablet = the game bar and a tab bar as one sticky header, player cards wrap, the game title wraps (GLOBAL-SPEC v3 §5). Per-game tab list: `config.js`. |

### 6.2 Code changes, file:line (`games/ticket-to-ride/src/`)
| # | file:line | today | change |
| --- | --- | --- | --- |
| P1 | `renderer.tsx:419-426` (`.ttr-main`, `.ttr-board-wrap`), `renderer.css:15-16` (`@container (min-width:1100px)` 1.7fr / 320px), `:21`, `:258-259` | map width from a container query on `.ttr` (`container-type:inline-size`, css:6); not height-capped | map height-led: `svg.ttr-map` `block-size: calc(100vh − 110px)`, width from the board's aspect (Iran ≈ 1.03:1), the strip beside it; no container query needed; keep no size containment |
| P2 | `renderer.tsx:502-527` (`section.ttr-market`), `renderer.css:96-108` (`.ttr-cards` `repeat(6,…)`, `.ttr-cardart{max-inline-size:84px}`, `.ttr-deck` 84) | 6-column rack under the side panel, cards ≤ 84 px | a strip column beside the map (LTR: map left, strip right): deck first, then the 5 face-up cards stacked, 172 wide (238 at ≥2400, 136 at ≤1599); the ticket / pass buttons under them |
| P3 | `renderer.tsx:530-558` (`.ttr-duo`), `renderer.css:116-118` (`.ttr-handcard` 54×100), `:124-125` (tickets ≥ 228 × 58), `:135` (`.ttr-mini` 54), `:191` | small hand cards; tickets in the side column | hand + tickets under the map (1.4fr / 1fr): hand cards at strip size with the ×n badge; tickets ≥ 258 wide, 92 tall, mini map 80 |
| P4 | `renderer.tsx:449-462` (`.ttr-panel--decide` inline when `!framed`) | in the side column | full width under the map row (or BGA's dialog once tutorials use the framed path) |
| P5 | `renderer.tsx:412-418` (`.ttr__meta`), `:425` (help line), `:587-619` (`ul.ttr-players`), `:621-634` (`details.ttr-log`) | repeat the shell (rail cards, `.tbl-moves`, the bar's status) | removed when `!framed` too (the shell has them) |
| P6 | `renderer.css:103`, `:131` (hover lift only) | no preview | hover or focus on a face-up card or a ticket shows a 320 px preview in a portal on `<body>` (`createPortal`, `position: fixed`, `--z-pop`), placed with `bgvPlaceLayer`; reset `translate` and `transform`; re-place on ResizeObserver |
| P7 | `renderer.tsx:429` (`TurnIndicator` when `!framed`) | repeats the shell's status | hidden (the merged bar carries the status) |
| P8 | `packages/ui/src/zoom.tsx:8` (`MIN = 1`) | the map can't be zoomed out below its column width | MIN 0.5, as in the fit plan (optional; the proof doesn't need it) |

## 6.3 Assets delivered (owner's GPT batch, accepted by the leader 2026-11-29)
- **Delivered:** `ttr-card-0..8.png` (400×256), `ttr-back.png` (256×368), `ttr-ticket.png` (600×400, a blank ticket template). Source: `GPT-ASSETS/OUT/ticket-to-ride/`.
- **Code item A1:** copy them into `games/ticket-to-ride/src/art/` with the same names. They replace the 125×80 cards and the 96×138 back, so the strip and hand art are no longer scaled up. **The ticket template replaces the broken ticket art** (the old `ttr-ticket-*.png` had a □□□ glyph row). The `Ticket` component (`renderer.tsx:246-262`) draws it as the background and writes the two city names into the plates (top 11.75%, plates at left 43.3% and 5.8%, each 34.7% wide) and the points into the circle (left 81.2%, top 8.5%). Aspect 3:2, 1.5 × the card width. CP2 artboards re-rendered with the new art: `compare/cp2-ttr-*`.

## 7. Open
1. Live run: done 2026-11-29 (§3).
2. Map width: the height-led map is capped at `max-inline-size: calc(column − strip − 12px)` (`--fp-col: 100vw − 355px`, measured live at 1920), so below about 1200 px it becomes width-led instead of overflowing. Check at the live run that the strip still sits beside it at 1440.
3. Phone: the ticket choice (`.ttr-panel`) is in «دست من», the second tab, while step 0 asks for it first. Decide whether it moves into «نقشه».
