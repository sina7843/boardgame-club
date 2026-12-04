# Cockroach Poker («سوسک پوکرباز») v2: BGA-type layout on the live page (CP3, prepared offline 2026-11-29; live run pending)

**Rule 2 (owner, 2026-11-27): exactly like BGA.**
- The page scrolls.
- No component scrolls inside itself; the log feed is the only exception.
- Nothing is shrunk to fit one screen.
- Cards are at least BGA's size.
- There is one merged top bar.

**Sources**
- **Design target:** [«میز بازی‌ها: گروه‌ها ۲» › 4. سوسک پوکرباز (گروه ج۱)](https://claude.ai/artifact/V1bByScrS1HonALjhJMk6Q#page-cockroach-poker) (CP1 and CP2 passed), built by `group-c1-v2/tools/games/cockroach-poker.js`.
- **Zones:** `../../frames/group-c1/bga-zones.md`, CP2 row «Cockroach Poker», and open point 2 (card size from the art).
- **BGA reference (substitute):** Cockroach Poker is not on BGA. The structure is Sea Salt & Paper's («ref/bga-capture/sea-salt-paper/» (فایل کارگاه طراحی؛ در این زیپ نیست), table 954499314): the table centre on the LEFT, one player table per player on the RIGHT. The card width is Love Letter's hand width (114).

**Live table:** the tutorial `/tables/b0d329e1-28b9-4c0f-8ea9-f1b31f04e10e` (2 seats), as Metiow in the owner's Chrome.
- Tutorials render in `GameView` without the BGA shell variant (`Table.tsx:701`). Real tables use `FrameView`; decided: option A, see `../../frames/group-d2/SHELL-6.1.md` and §6.1 SH6.
- **Step 0:** a two-player endgame (`rules.ts:79-88`). The rival has passed the learner a face-down card claiming «مگس», and the instruction asks for «دروغ می‌گوید» (`rules.ts:209`). The passed card shows its back, with the claim bubble under it. The rival has fly ×3 and stink bug ×4 in front of them; the learner has no penalty cards yet and holds fly ×5, rat and stink bug. «راست می‌گوید» and «دروغ می‌گوید» render inline in `.crp__me` (this renderer has no `DockSlot`).

## 1. Files
| file | what |
| --- | --- |
| `fit-proof.css` | the game part, scoped to `html.fp-cockroach-poker`. It is added after the shared shell part, `../../frames/gd-shell.css` (rail 240, merged top bar, tutorial card collapsed at the foot of the rail, rail sticky only when it fits, hover portal, phone tabs). |
| `config.js` | the table path; the board, cards and zones the runner must find (a run that finds none FAILS); hover sources; phone tabs |
| `fit-proof.css` | the pastes for the live run, each 3 KB or less. `00-ORDER.md` gives the order: TM's generic chunks 01–08b, then `20-…30-…` from this folder. Built by `group-c1-v2/tools/chunk.js cockroach-poker`, which syntax-checks every chunk ("all chunks ok", 11 chunks). |
| `data/` | the live measurements (written at the Chrome turn) |

Lint: `node group-c1-v2/tools/lint.js cockroach-poker` finds all 49 classes used by the proof in the live code (0 missing). Each game class was also checked by hand against the `!framed` JSX at step 0.

## 2. Zone table (Sea Salt & Paper structure → ours on the live DOM)
| | reference | ours, live DOM | how (proof) | code (§6.2) |
| --- | --- | --- | --- | --- |
| A | top bar + instruction line | `.tbl-top` sticky, with `.tbl-dock` (status + clock + tutorial buttons) laid over the game bar's middle | shell CSS + `--fp-bar-*` measured by JS | SH1, SH5 |
| B | table centre, LEFT | `section.crp__play` as a 330-wide light block in the left column: the passed card 150×197, the claim bubble, who has looked | `.crp` grid `auto 1fr` (LTR) | C1 |
| C | own player table, first on the RIGHT | `li.crp-pl--me` (name, penalties) at the top of the right column, then `section.crp__me` (answer buttons, claim picker, hand row) | `ul.crp__players{display:contents}`, grid placement | C2 |
| D | other player tables | `li.crp-pl` as light panels: name, hand count, penalty stacks (one 114×149 card + a ×n badge, red at 3 or more) | CSS | C3 |
| E | hand row (player view) | `.crp__hand`: 114×149, 8 px apart, wrapping; no overlap | CSS | C4 |
| F | rail 240 + log | `.tbl-rail` 240; `.tbl-moves` is the only feed | shell | SH3, SH4 |
| hover | – | creature preview: the printed card's `img` cloned into a portal on `<body>`, 200 px (penalties and hand; the passed card is a back) | shared JS | C5 |
| tabs | – | «میز \| میز من \| بازیکنان», tab bar sticky with the game bar; one column, cards keep their desktop size | shared JS + CSS | SH9, SH13–SH15 |

## 3. Measurements
**Pending the Chrome turn.** Expected after the proof (from the CP2 artboards and the CSS):

| what | 2560×1215 | 1920×1080 | 1440×900 | 768 tabs | 390 tabs |
| --- | --- | --- | --- | --- | --- |
| passed card | 150×197 | 150×197 | 150×197 | 150×197 | 150×197 |
| penalty cards (rival: 2 stacks) | 114×149 | 114×149 | 114×149 | 114×149 | 114×149 |
| hand (7 cards) | 114×149, one row | 114×149, one row | 114×149, one or two rows | 114×149, two rows | 114×149, three rows |

- Rule 2 should PASS at every size: the renderer has no inner scroll, and the board (`.crp__play`, about 300 px tall) fits any screen.
- The artboards are 4 seats and the tutorial has 2, so only card sizes carry over, not page heights.
- Sea Salt & Paper's cards are 149×208; ours stay at 114×149 because the creature art is 100×131 (open point 2, asset note).

**Before (v1 phase A, «workers/group-c1/data/before.txt» (فایل کارگاه طراحی؛ در این زیپ نیست); v1 measured 2560×1440, not 2560×1215, with the game root tagged as the board):**
- The largest card is 90 px wide (the passed card, 5.6 rem) at every size; from the CSS, hand cards are 56×74 and penalty cards 29×38.
- The game area fills 25 % of the stage at 2560 and 41 % at 1920.
- Page scroll is 0 / 0 / 46 px at 2560 / 1920 / 1440, and 610 px at 390.
- The rail is 296 px, and the tutorial card is a row in the dock.

## 4. Images
The visual target is [«میز بازی‌ها: گروه‌ها ۲» › 4. سوسک پوکرباز (گروه ج۱)](https://claude.ai/artifact/V1bByScrS1HonALjhJMk6Q#page-cockroach-poker) (Sea Salt & Paper left, ours right) plus the tab sheets `cp2-cockroach-poker-{768x1024,390x844}-tabs.png`.

## 5. What the proof can't do in CSS (code only)
- The merged bar as one DOM row: the proof overlays `.tbl-dock` with `position: fixed`.
- The answer buttons in the merged bar: this renderer has no `DockSlot`, so they stay in `.crp__me`.
- The own table as one panel: the own penalties (`li.crp-pl--me`) and the hand (`section.crp__me`) are separate elements, so the proof stacks two panels (C2).
- Rival hands as card backs: the renderer shows a count (C3).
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

### 6.2 Code changes, file:line (`games/cockroach-poker/src/`)
| # | file:line | today | change |
| --- | --- | --- | --- |
| C1 | `renderer.tsx:92-98` (`section.crp__play`), `renderer.css:20-22`, `:67` (`.crp-card--art.crp-card--lg` 5.6rem × 7.3rem) | a centred column; the passed card 90×117 | the table centre in a left column (330 wide): the card 150×197, the claim bubble, who has looked |
| C2 | `renderer.tsx:76` (`order`: own seat last), `:106-130` (`ul.crp__players`), `:132-167` (`section.crp__me`, a separate block) | own penalties in the list, the hand below everything | one own table first in the right column: name, penalties, then the hand row |
| C3 | `renderer.tsx:114` (hand as a count), `:122-126` (stacks: `size="sm"` card + «×n» text), `renderer.css:27` (auto-fit 14rem), `:40-41`, `:69` (`.crp-card--art.crp-card--sm` 1.8rem) | penalty cards 29×38 with the count beside them | one table per player; each penalty stack one 114×149 card with a ×n badge on its corner (red at 3 or more); rival hands as backs with the count |
| C4 | `renderer.tsx:158-165` (`.crp__hand`), `renderer.css:49-50` (overlapping fan, negative margin), `:68` (`.crp-card--art.crp-card--md` 3.5rem), `:73-76` (phone overlap −0.75rem) | an overlapping fan of 56×74 cards | a flat row of 114×149, 8 px apart, wrapping; no overlap, the same size on phone |
| C5 | `renderer.css:52` (`.crp-pick:hover` raises it only) | no preview | hover or focus on a penalty or hand card shows a 200 px preview in a portal on `<body>` (`createPortal`, `position: fixed`, `--z-pop`), placed with `bgvPlaceLayer`; reset `translate` and `transform` |
| C6 | `renderer.tsx:134-140` (`.crp__respond`), `:141-156` (claim picker, give button) | the answer and give controls sit above the hand | «راست می‌گوید», «دروغ می‌گوید» and «نگاه کن و رد کن» in the merged bar (`DockSlot`), as on the artboard |
| C7 | `renderer.tsx:90` (`TurnIndicator` when `!framed`) | repeats the shell's status | hidden (the merged bar carries the status) |

### 6.3 Assets delivered (owner's second GPT batch, 2026-11-29; `E:/AI/Claude/bgv-layout/GPT-ASSETS/OUT/cockroach-poker/`, naming in «OUT/SOURCES.md» (فایل کارگاه طراحی؛ در این زیپ نیست))
- **Delivered:** the 8 creatures and the back at 200×262 (twice the old 100×131, the same layout).

| # | copy and code | today | after |
| --- | --- | --- | --- |
| A1 | copy `OUT/cockroach-poker/*.png` → `games/cockroach-poker/src/art/` (replace; same names, so `renderer.tsx:7-15` needs no change) | 100×131 art drawn at 114×149 | sharp at 114×149 (from 200×262) |

## 7. Open
1. Live run: pending.
2. Phone: step 0 asks for an answer, but the buttons are in «میز من», the second tab, while the claim is in «میز». C6 (buttons in the merged bar) solves it; until then, decide whether `.crp__respond` should show in «میز».

**Decided (leader, CP3 2026-11-29):** the step-0 tab question: shell item SH16 (§6.1) opens the tab that holds the expected action when it is the learner's move.
