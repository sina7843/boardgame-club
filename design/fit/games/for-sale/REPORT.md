# For Sale («حراجی») v2: BGA layout on the live page (CP3, prepared offline 2026-11-29; live run pending)

**Rule 2 (owner, 2026-11-27): exactly like BGA.**
- The page scrolls.
- No component scrolls inside itself; the log feed is the only exception.
- Nothing is shrunk to fit one screen.
- Cards are at least BGA's size.
- There is one merged top bar.

**Sources**
- **Design target:** [«میز بازی‌ها: گروه‌ها ۲» › 3. حراجی (گروه ج۱)](https://claude.ai/artifact/V1bByScrS1HonALjhJMk6Q#page-for-sale) (CP1 and CP2 passed), built by `group-c1-v2/tools/games/for-sale.js`.
- **Zones:** `../../frames/group-c1/bga-zones.md`, CP2 row «For Sale».
- **BGA reference:** «ref/bga-capture/for-sale/» (فایل کارگاه طراحی؛ در این زیپ نیست) (table 954599466, 5 players, spectator).

**Live table:** the tutorial `/tables/9f204046-855a-460a-9682-e56244f1fc37` (2 seats), as Metiow in the owner's Chrome.
- Tutorials render in `GameView` without the BGA shell variant (`Table.tsx:701`). Real tables use `FrameView`; decided: option A, see `../../frames/group-d2/SHELL-6.1.md` and §6.1 SH6.
- **Step 0:** buy phase, round 1. Properties 8 and 25 are on the table; the learner bids first and is asked to bid 2 (`rules.ts:154`, `:258`). Both players hold 18 coins and no properties, so the own-properties row is empty («هنوز ملکی ندارید»). In tutorials the bid stepper and «کنار می‌کشم» render inline in `.fs__me` (`renderer.tsx:187-199`; `DockSlotHost` is null for tutorials, `Table.tsx:744`).

## 1. Files
| file | what |
| --- | --- |
| `fit-proof.css` | the game part, scoped to `html.fp-for-sale`. It is added after the shared shell part, `../../frames/gd-shell.css` (rail 240, merged top bar, tutorial card collapsed at the foot of the rail, rail sticky only when it fits, hover portal, phone tabs). |
| `config.js` | the table path; the board, cards and zones the runner must find (a run that finds none FAILS); hover sources; phone tabs |
| `fit-proof.css` | the pastes for the live run, each 3 KB or less. `00-ORDER.md` gives the order: TM's generic chunks 01–08b, then `20-…30-…` from this folder. Built by `group-c1-v2/tools/chunk.js for-sale`, which syntax-checks every chunk ("all chunks ok", 11 chunks). |
| `data/` | the live measurements (written at the Chrome turn) |

Lint: `node group-c1-v2/tools/lint.js for-sale` finds all 47 classes used by the proof in the live code (0 missing). Each game class was also checked by hand against the `!framed` JSX at step 0.

## 2. Zone table (BGA → ours on the live DOM)
| | BGA (capture) | ours, live DOM | how (proof) | code (§6.2) |
| --- | --- | --- | --- | --- |
| A | top bar + instruction line | `.tbl-top` sticky, with `.tbl-dock` (status + clock + tutorial buttons) laid over the game bar's middle | shell CSS + `--fp-bar-*` measured by JS | SH1, SH5 |
| B | «Properties Offered» band, cards 100×155, left-aligned | `.fs__market > .fs__row`: a light band, cards 100×155 (printed art), left-aligned (LTR) | `.fs` grid (LTR), `.fs__market` grid `1fr auto` | F1 |
| C | property deck block on the right (back + ×25) | `.fs__deck` in the deck's place: a 132-wide block holding the live counter line | CSS | F2 |
| D | one bid box per player, 3 per row, 109 tall | `ul.fs__players > li.fs-pl` as light boxes, 3 per row, at least 109 tall: name, money, owned count, the open bid | CSS | F3 |
| E | own coins + won properties (player only) | `.fs__me` band under the boxes: bid stepper, «کنار می‌کشم», own properties at 100×155, won cheques | CSS order | F4 |
| F | rail 240 + log | `.tbl-rail` 240; `.tbl-moves` is the only feed | shell | SH3, SH4 |
| hover | – | property preview: the printed card's `img` (or the sprite card) cloned into a portal on `<body>`, 200 px | shared JS | F5 |
| tabs | BGA mobile: the same bands scaled down | «حراج \| دارایی من \| بازیکنان», tab bar sticky with the game bar; cards stay 100×155 and wrap; bid boxes two per row (768) or one (390) | shared JS + CSS | SH9, SH13–SH15 |

## 3. Measurements
**Pending the Chrome turn.** Expected after the proof (from the CP2 artboards and the CSS):

| what | 2560×1215 | 1920×1080 | 1440×900 | 768 tabs | 390 tabs |
| --- | --- | --- | --- | --- | --- |
| offer card, printed (8) | 100×155 | 100×155 | 100×155 | 100×155 | 100×155 |
| offer card, sprite (25) | 100×138 | 100×138 | 100×138 | 100×138 | 100×138 |
| bid boxes | 3 per row, ≥109 tall | same | same | 2 per row | 1 per row |
| own properties | none at step 0 (100×155 by CSS) | | | | |

- Rule 2 should PASS at every size: the renderer has no inner scroll, and the board (`.fs__market`, about 180 px tall) fits any screen.
- The artboards are 5 seats and the tutorial has 2, so only card sizes carry over, not page heights.

**Before (v1 phase A, «workers/group-c1/data/before.txt» (فایل کارگاه طراحی؛ در این زیپ نیست) and «workers/group-c1/games/for-sale/REPORT.md» (فایل کارگاه طراحی؛ در این زیپ نیست); v1 measured 2560×1440, not 2560×1215, with the game root tagged as the board):**
- The largest card is 80 px wide at every size (properties 5 rem): smaller than BGA's 100×155.
- The game area fills 25 % of the stage at 2560 and 40 % at 1920.
- Page scroll is 0 / 0 / 16 px at 2560 / 1920 / 1440, and 407 px at 390.
- The rail is 296 px, and the tutorial card is a row in the dock.

## 4. Images
The visual target is [«میز بازی‌ها: گروه‌ها ۲» › 3. حراجی (گروه ج۱)](https://claude.ai/artifact/V1bByScrS1HonALjhJMk6Q#page-for-sale) (BGA left, ours right) plus the tab sheets `cp2-for-sale-{768x1024,390x844}-tabs.png`.

## 5. What the proof can't do in CSS (code only)
- The merged bar as one DOM row: the proof overlays `.tbl-dock` with `position: fixed`.
- The bid stepper and «کنار می‌کشم» in the merged bar: in tutorials `DockSlot` renders inline, so they stay in `.fs__me`.
- A deck card: the live renderer prints only a counter line (F2).
- Bid coins as 60 px coin icons: the renderer shows one coin and a total (F3).
- The hover preview as a real component: the proof clones the card.

## 6. Code changes
### 6.1 Shell (d2's CODE-CHANGES v2 SH numbers, the same items as group D; GLOBAL-SPEC v3)
| # | file:line | today | change |
| --- | --- | --- | --- |
| **SH6 + option A** (leader, 2026-11-29) | `apps/web/src/pages/Table.tsx:1482-1484` (`!t.isTutorial`, `FrameView` at `:1484`), `:701` (`GameView` classes), `apps/web/src/games/renderers.tsx:155` | real group C tables use `FrameView` (`renderers.tsx:176`, `GROUP_BCD`) (`table.css:246`: fixed, `overflow: hidden`, no page scroll); tutorials use plain `GameView` | add this game's bundle ref to a `BGA_LAYOUT` set (beside, not inside, `CONFIRMS_IN_RENDERER`). Real and tutorial tables both render through `GameView` with `tbl-screen--bga tbl-screen--<game>`; drop the `!t.isTutorial` branch. One frame for tutorial and real game, page scroll allowed (`../../frames/group-d2/SHELL-6.1.md`). |
| SH1 + SH2 | `Table.tsx:702-718` (`GameBar`), `:760-774` (`ActionDock`) | the dock (status, clock, tutorial buttons) is a row under the felt | one merged top bar: the status, clock and tutorial buttons go into the game bar (`BarSlot`); `.tbl-top` sticky. The proof lays `.tbl-dock` over the bar's free middle. |
| SH5 | `Table.tsx:760-774` (`.tbl-tutorial` in the dock) | the tutorial card is a full-width row under the table | foot of the rail, under the player cards; collapsed to title + «بیشتر ▾». When open, capped at `min(33dvh, free space)` and only its text scrolls (`data-scroll-ok`). The proof appends it to `.tbl-rail`, order 9. |
| SH3 + SH4 + SH11 | `packages/ui/src/bgv/tokens.css:355` (`--rail-w:296px`), `apps/web/src/styles/table.css:29-30`, `bundle.css:432` | rail 296; it scrolls inside itself; names are cut by an ellipsis | rail 240; `overflow: visible`, only `.tbl-moves` is a feed; sticky only when the whole rail fits (a measured class); names wrap |
| SH7 + SH8 | the renderer's card hover (a lift only, no preview) | no preview | the preview goes in a portal on `<body>`: `position: fixed`, `--z-pop`, placed by `bgvPlaceLayer`. Reset `translate`/`transform`; `__fixLeft` handles the RTL scrollbar; re-place on ResizeObserver and image load. |
| SH9 + SH10 + SH13–SH15 | `.bgv-app__main` / `bundle.css:345` gutters, `table.css:94` grid rows, `bundle.css:786-791` (phone) | wide gutters; the table is stretched to the window height; on phone the rail strip scrolls sideways and there are no tabs | gutters 8 + 4 on phone; grid rows `gamebar auto 1fr`; phone and tablet = the game bar and a tab bar as one sticky header, player cards wrap, the game title wraps (GLOBAL-SPEC v3 §5). Per-game tab list: `config.js`. |
| **SH16** tutorial tab (leader, CP3 2026-11-29; shared with D2's Ticket to Ride) | the phone/tablet tab bar (`config.js` tabs, shell) | on phone and tablet the first tab opens; in this game the tutorial's step-0 action sits in another tab | when it is the learner's move in a tutorial, open the tab that holds the expected action (and move to it on each new step) |

### 6.2 Code changes, file:line (`games/for-sale/src/`)
| # | file:line | today | change |
| --- | --- | --- | --- |
| F1 | `renderer.tsx:158-165` (`.fs__market`), `renderer.css:21-22`, `:25`, `:32-33` (sprite svg 5.2rem), `:79-80` (`.fs-card--art` img 5rem × 7.75rem) | the offer row is centred under a text line; cards are 80×124 | the offer band, left-aligned, cards 100×155; the deck block on its right |
| F1b | `renderer.tsx:31` (`PROP_ART`, 12 of 30 values), `:48-58` (sprite fallback) | 18 values, including 25 at step 0, draw the older sprite at 86:120 | the full printed set (asset note) |
| F2 | `renderer.tsx:160` (`.fs__deck` text); `art/for-sale-property-back.png` is in the folder but not imported (`:8-27`) | the deck is a sentence | a deck card (the back, 100×155) with a «×N» badge; the phase and highest bid go to the status line |
| F3 | `renderer.tsx:144-156` (`ul.fs__players`, only when `!framed`), `:86` (`Coins`: one coin + total), `:151` (the bid as a number), `renderer.css:5` (auto-fit 8.5rem) | small pills in an auto-fit grid | one box per player, 3 per row, 109 tall: «X پیشنهاد N هزار» and the bid as 60 px coin icons |
| F4 | `renderer.tsx:185-211` (`.fs__me`), `renderer.css:49` (dashed divider), `:54`, `:80` (`.fs-card--sm` img 3.3rem) | own properties at 53×82 | the own band under the bid boxes; own properties 100×155; the stepper and pass in the merged bar once tutorials use `DockSlot` |
| F5 | `renderer.css:58` (`button.fs-sell:hover`, a ring only) | no preview | hover or focus on a property shows a 200 px preview in a portal on `<body>` (`createPortal`, `position: fixed`, `--z-pop`), placed with `bgvPlaceLayer`; reset `translate` and `transform` |
| F6 | `renderer.tsx:142` (`TurnIndicator` when `!framed`) | repeats the shell's status | hidden (the merged bar carries the status) |

### 6.3 Assets delivered (owner's second GPT batch, 2026-11-29; `E:/AI/Claude/bgv-layout/GPT-ASSETS/OUT/for-sale/`, naming in «OUT/SOURCES.md» (فایل کارگاه طراحی؛ در این زیپ نیست))
- **Delivered:** the 18 missing properties (01 02 04 06 07 09 10 14 15 16 18 19 20 22 23 25 28 30) and 9 cheques (03 04 05 07 08 10 11 13 15), all 100×155.

| # | copy and code | today | after |
| --- | --- | --- | --- |
| A1 | copy `OUT/for-sale/*.png` → `games/for-sale/src/art/`; import them beside `p3`… and complete the property and cheque maps; drop the `props.webp` sprite fallback; use the existing `for-sale-property-back.png` for the deck block (`renderer.tsx:160`) | 12 of 30 properties, 6 of 16 cheques; property 25 (on the table at step 0) is the old sprite | all 30 properties and 16 cheques printed |

## 7. Open
1. Live run: pending.
2. Phone: step 0 asks for a bid, but the stepper is in «دارایی من», the second tab. Decide whether `.fs__me`'s controls move into «حراج» (as in TTR's open point 3).

**Decided (leader, CP3 2026-11-29):** the step-0 tab question: shell item SH16 (§6.1) opens the tab that holds the expected action when it is the learner's move.
