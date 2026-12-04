# Lost Cities («شهرهای گمشده») v2: BGA layout on the live page (CP3, prepared offline 2026-11-29; live run pending)

**Rule 2 (owner, 2026-11-27): exactly like BGA.**
- The page scrolls.
- No component scrolls inside itself; the log feed is the only exception.
- Nothing is shrunk to fit one screen.
- Cards are at least BGA's size.
- There is one merged top bar.

**Sources**
- **Design target:** [«میز بازی‌ها: گروه‌ها ۲» › 5. شهرهای گمشده (گروه ج۱)](https://claude.ai/artifact/V1bByScrS1HonALjhJMk6Q#page-lost-cities) (CP1 and CP2 passed), built by `group-c1-v2/tools/games/lost-cities.js`.
- **Zones:** `../../frames/group-c1/bga-zones.md`, CP2 row «Lost Cities».
- **BGA reference:** «ref/bga-capture/lost-cities/» (فایل کارگاه طراحی؛ در این زیپ نیست) (table 954519907, 2 players).

**Live table:** the tutorial `/tables/ae460e24-5595-413e-bb00-a7c14db9ef2e` (2 seats), as Metiow in the owner's Chrome.
- Tutorials render in `GameView` without the BGA shell variant (`Table.tsx:701`), and with no `FrameKindHost` (it is only in `FrameView`, `Table.tsx:1076`), so the renderer takes its `!framed` branch. Real tables use `FrameView`; decided: option A, see «workers/group-d2-v2/cp3/SHELL-6.1.md» (فایل کارگاه طراحی؛ در این زیپ نیست) and §6.1 SH6.
- **Step 0:** the last turn of the round, with one card left in the deck (`rules.ts:129-138`). The learner must put «صحرا ۹» on the desert expedition (`rules.ts:249`).
  - Visible: the learner's desert run 2–8 (7 cards) and canyon run (4 cards); the opponent's sea (5), jungle (7) and ruins (1) runs; the ruins 7 and jungle 2 discard piles; the deck (1 card); the hand (8 cards).
  - `.lc__actions` appears only after a card is picked.

## 1. Files
| file | what |
| --- | --- |
| `fit-proof.css` | the game part, scoped to `html.fp-lost-cities`. It is added after the shared shell part, `../../frames/gd-shell.css` (rail 240, merged top bar, tutorial card collapsed at the foot of the rail, rail sticky only when it fits, hover portal, phone tabs). |
| `config.js` | the table path; the board, cards and zones the runner must find (a run that finds none FAILS); hover sources; phone tabs |
| `fit-proof.css` | the pastes for the live run, each 3 KB or less. `00-ORDER.md` gives the order: TM's generic audit, harness and place chunks 01–08b, then `20-…30-…` from this folder. Built by `group-c1-v2/tools/chunk.js lost-cities`, which syntax-checks every chunk. |
| `data/` | the live measurements (written at the Chrome turn) |

Lint: `node group-c1-v2/tools/lint.js lost-cities` finds all 41 classes used by the proof in the live code (0 missing). The board, card, zone and tab selectors were also checked by hand against the renderer's `!framed` branch at step 0.

**Two choices to know before the run:**
- **The fan is drawn as strips.** Every expedition card except the top one is cut to a 30 px strip that shows its printed corner, and the top card is whole. It looks like the artboard's fan, and no card overlaps another, so the audit's overlap check covers the expeditions too.
- **The audited board is the pile row (`.lc-pile`)**, BGA's `#board_surface`. The whole block (`.lc__board`) is about 970 px tall at step 0, because the tutorial has 7-card columns on both sides (the artboard had 4). That is taller than a 900 px screen, so the block can't be whole once scrolled to at 1440×900. Like BGA's block, it grows with the columns and the page scrolls. Its rect is still recorded as zone `block`. See §7.

## 2. Zone table (BGA → ours on the live DOM)
| | BGA (capture) | ours, live DOM | how (proof) | code (§6.2) |
| --- | --- | --- | --- | --- |
| A | top bar + instruction line | `.tbl-top` sticky, with `.tbl-dock` (status + clock + tutorial buttons) laid over the game bar's middle | shell CSS + `--fp-bar-*` measured by JS | SH1, SH5 |
| B | draw deck at board level, left of the block | `.lc__deckrow` in grid column 1, on the pile row; the back is a whole card, 116×181 | `.lc` grid (LTR), subgrid rows | L3 |
| C | opponent expeditions, 5 columns, fanned toward the board | `.lc-col__exp--opp` in row 1 of `.lc__board` (5 × 148 = 740); top card 116×181, the others 30 px strips; score chip on the board side | `.lc-col{grid-row:1/4; grid-template-rows:subgrid}` | L2, L4 |
| D | board: 5 discard piles | `.lc-pile` in row 2, all on one line, top card 116×181 | subgrid rows | L1, L3 |
| E | own expeditions, fanned away from the board | `.lc-col__exp--me` in row 3, same sizes; score chip on the board side | CSS | L2, L4 |
| F | hand strip under the block (player view) | `.lc__me` under the block, 8 cards 116×181, free and wrapping (2 rows) | CSS (fan removed) | L1 |
| G | rail 240 + log | `.tbl-rail` 240; `.tbl-moves` is the only feed; `.lc__last` hidden (it repeats the log) | shell + CSS | SH3, SH4, L5 |
| hover | – | card preview: a clone of the hand, pile or expedition card (a strip shows whole) in a portal on `<body>`, 200 px | shared JS + one CSS rule for the clone's size | L7 |
| tabs | BGA mobile: deck above, the block scaled | «میز \| دست من \| بازیکنان», tab bar sticky with the game bar; «میز» = score line, deck row, then the 5 columns at the tab width | shared JS + CSS | SH9, SH13–SH15 |

## 3. Measurements
**Pending the Chrome turn.** Expected after the proof at step 0 (card sizes from the CP2 artboards, `../../frames/group-c1/bga-zones.md` CP2 table):

| size | hand | expedition top card | strips | pile | deck | page / board |
| --- | --- | --- | --- | --- | --- | --- |
| 2560×1215, 1920×1080, 1440×900 | 8 @ 116×181 (BGA 113×177), 2 rows | 5 @ 116×181 | 19 @ 116×30 | 2 @ 116×181 | 1 @ 116×181 | block about 970 tall, so the page scrolls; pile row whole |
| 768×1024 tabs | 116×181 | 116×181 | 116×30 | 116×181 | 76 wide in the deck row | columns 148 (744 px tab width) |
| 390×844 tabs | 116×181 | about 67×104 (artboard 69×107, BGA 60×93) | 20 px pitch | about 69 wide | 76 wide | 5 columns at the tab width |

Page heights from CP2 don't carry over: the mock has 4-card columns, and step 0 has 7.

Runner checks per run:
- no inner scroll (log excluded);
- the board whole once scrolled to and not covered;
- no covered controls, no clipped text, no overlap, no sideways overflow;
- hover layer on top;
- nothing off the board;
- configured cards and zones found.

**Before (v1 phase A, 2026-11-26, «workers/group-c1/data/before.txt» (فایل کارگاه طراحی؛ در این زیپ نیست) and «workers/group-c1/games/lost-cities/REPORT.md» (فایل کارگاه طراحی؛ در این زیپ نیست) §2):**
- Measured at 2560×1440, 1920×1080, 1440×900, 768×1024 and 390×844 (not 2560×1215).
- The largest card is the hand card, 58 px wide (`3.6rem`), against BGA's 113: smaller than BGA. On phone it is 46.
- Expedition cards are 46×34 strips, overlapped by 14 px.
- Page scroll: 0 / 39 / 219 px at 2560 / 1920 / 1440.
- The rail is 296 px, and the tutorial card is a row in the dock.

## 4. Images
The live screenshots time out in the extension (TM, Gaia), so the visual target is [«میز بازی‌ها: گروه‌ها ۲» › 5. شهرهای گمشده (گروه ج۱)](https://claude.ai/artifact/V1bByScrS1HonALjhJMk6Q#page-lost-cities) plus the tab sheets `cp2-lost-cities-{768x1024,390x844}-tabs.png`.

## 5. What the proof can't do in CSS (code only)
- The merged bar as one DOM row: the proof overlays `.tbl-dock` with `position: fixed`.
- «روی سفر …» and «دور بینداز» in the merged bar. In tutorials `DockSlotHost` is null (`Table.tsx:744`), so they stay inline in `.lc__actions` (`renderer.tsx:140`).
- The deck inside the block: the proof places `.lc__deckrow` in the block's grid; in code it belongs inside the block (L3).
- The hover preview as a real component: the proof clones the card.

## 6. Code changes
### 6.1 Shell, shared by groups C and D (CODE-CHANGES v2 SH numbers; GLOBAL-SPEC v3)
| # | file:line | today | change |
| --- | --- | --- | --- |
| **SH6 + option A** (leader, 2026-11-29) | `apps/web/src/pages/Table.tsx:1482-1484` (`!t.isTutorial`, `FrameView` at `:1484`), `:701` (`GameView` classes), `apps/web/src/games/renderers.tsx:155` | real group C tables use `FrameView` (`table.css:246`: fixed, `overflow: hidden`, no page scroll); tutorials use plain `GameView` | add this game's bundle ref to a `BGA_LAYOUT` set (beside, not inside, `CONFIRMS_IN_RENDERER`). Real and tutorial tables both render through `GameView` with `tbl-screen--bga tbl-screen--<game>`; drop the `!t.isTutorial` branch. One frame for tutorial and real game, page scroll allowed («workers/group-d2-v2/cp3/SHELL-6.1.md» (فایل کارگاه طراحی؛ در این زیپ نیست)). |
| SH1 + SH2 | `Table.tsx:702-718` (`GameBar`), `:760-774` (`ActionDock`) | the dock (status, clock, tutorial buttons) is a row under the felt | one merged top bar: the status, clock and tutorial buttons go into the game bar (`BarSlot`); `.tbl-top` sticky. The proof lays `.tbl-dock` over the bar's free middle. |
| SH5 | `Table.tsx:760-774` (`.tbl-tutorial` in the dock) | the tutorial card is a full-width row under the table | foot of the rail, under the player cards; collapsed to title + «بیشتر ▾». When open, capped at `min(33dvh, free space)` and only its text scrolls (`data-scroll-ok`). The proof appends it to `.tbl-rail`, order 9. |
| SH3 + SH4 + SH11 | `packages/ui/src/bgv/tokens.css:355` (`--rail-w:296px`), `apps/web/src/styles/table.css:29-30`, `bundle.css:432` | rail 296; it scrolls inside itself; names are cut by an ellipsis | rail 240; `overflow: visible`, only `.tbl-moves` is a feed; sticky only when the whole rail fits (a measured class); names wrap |
| SH7 + SH8 | the renderer's card hover (a lift only, no preview) | no preview | the preview goes in a portal on `<body>`: `position: fixed`, `--z-pop`, placed by `bgvPlaceLayer`. Reset `translate`/`transform`; `__fixLeft` handles the RTL scrollbar; re-place on ResizeObserver and image load. |
| SH9 + SH10 + SH13–SH15 | `.bgv-app__main` / `bundle.css:345` gutters, `table.css:94` grid rows, `bundle.css:786-791` (phone) | wide gutters; the table is stretched to the window height; on phone the rail strip scrolls sideways and there are no tabs | gutters 8 + 4 on phone; grid rows `gamebar auto 1fr`; phone and tablet = the game bar and a tab bar as one sticky header, player cards wrap, the game title wraps (GLOBAL-SPEC v3 §5). Per-game tab list: `config.js`. |
| **SH16** tutorial tab (leader, CP3 2026-11-29; shared with D2's Ticket to Ride) | the phone/tablet tab bar (`config.js` tabs, shell) | on phone and tablet the first tab opens | when it is the learner's move in a tutorial, open the tab that holds the expected action (and move to it on each new step) |

### 6.2 Code changes, file:line (`games/lost-cities/src/`)
| # | file:line | today | change |
| --- | --- | --- | --- |
| L1 | `renderer.css:13` (`.lc-card--md` 3.6rem × 5.2rem), `:47` (`.lc__hand --w:3.6rem`), `:50` (hand fan margin), `:76-79` (pile `calc(3.6rem + 0.4rem)`), `:80-84` (≤600 px shrinks to 2.9rem) | hand and pile cards are 58 px wide (BGA 113); the hand overlaps | cards 116×181 (aspect 113/176) at every size; the hand free and wrapping, never overlapped; pile 124 × 189 with the whole top card |
| L2 | `renderer.css:14` (`.lc-card--sm` 2.9rem × 2.1rem), `:28` (overlap `-0.85rem`), `:67` (art `inset-block-start: -3%`) | expedition cards are 46×34 strips | expedition cards 116 wide; all but the top card shown as a 30 px strip (20 px below 600 px), the top card whole. Either render strips, or overlap with `data-overlap-ok`. |
| L3 | `renderer.tsx:82-107` (`.lc__board`, one `.lc-col` per colour, each its own 3-row grid: `renderer.css:23-25`), `:109-117` (`.lc__deckrow` after the board) | each column sizes its own rows, so the piles don't line up once the columns differ; the deck sits under the board | one block (LTR): the deck left of the pile row, 5 columns of 148, rows shared by all columns (one grid, or subgrid as in the proof); render the deck inside the block |
| L4 | `renderer.tsx:89` (opponent's score before the cards), `:102` (own score after the cards) | the score chip sits on the far side of each column | the chip on the board side, as on the artboard |
| L5 | `renderer.tsx:115` (`.lc__last` when `!framed`) | repeats the shell's move log | removed once tutorials use the BGA frame |
| L6 | `renderer.tsx:70` (`TurnIndicator` when `!framed`) | repeats the shell's status | hidden (the merged bar carries the status) |
| L7 | `renderer.css:52-54` (`.lc-pick` hover / pick lift only) | no preview | hover or focus on a hand, pile or expedition card shows a 200 px preview of the whole card in a portal on `<body>` (`createPortal`, `position: fixed`, `--z-pop`), placed with `bgvPlaceLayer`; reset `translate` and `transform`; re-place on ResizeObserver |

### 6.3 Assets delivered (owner's second GPT batch, 2026-11-29; `E:/AI/Claude/bgv-layout/GPT-ASSETS/OUT/lost-cities/`, naming in «OUT/SOURCES.md» (فایل کارگاه طراحی؛ در این زیپ نیست))
- **Delivered:** nothing in this batch: the sprite already covers every card.

## 7. Open
1. **Board for the audit** (§1): the pile row, not the whole block, because the block is about 970 px tall at step 0. OK? The block itself could only be whole at 1440×900 with a smaller fan pitch or smaller cards, and rule 2 forbids smaller cards.
2. **Opponent fan direction:** the proof follows the live DOM: the oldest card at the top, the newest whole next to the board. The artboard draws it the other way round (the oldest card whole next to the board). Both put the score chip on the board side. Pick one for L2.
3. Not seen at step 0: `.lc__actions` (after a pick) and `.lc__rounds` (after a round). CSS places them, but they are not measured live.

**Decided (leader, CP3 2026-11-29):** items 1 and 2: the pile row is the audited board; the proof keeps the live fan order, and BGA's direction (the oldest card whole next to the board) is code item L2.
