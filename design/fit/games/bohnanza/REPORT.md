# Bohnanza («جالیز») v2: BGA-type layout on the live page (CP3, prepared offline 2026-11-29; live run pending)

**Rule 2 (owner, 2026-11-27): exactly like BGA.**
- The page scrolls.
- No component scrolls inside itself; the log feed is the only exception.
- Nothing is shrunk to fit one screen.
- Cards are at least BGA's size.
- There is one merged top bar.

**Sources**
- **Design target:** [«میز بازی‌ها: گروه‌ها ۲» › 1. جالیز (گروه ج۱)](https://claude.ai/artifact/V1bByScrS1HonALjhJMk6Q#page-bohnanza) (CP1 and CP2 passed), built by `group-c1-v2/tools/games/bohnanza.js`.
- **Zones:** `../../frames/group-c1/bga-zones.md`, CP2 row «Bohnanza», and open point 2 (card size from the art).
- **BGA reference (substitute):** Bohnanza is not on BGA. The structure is Sea Salt & Paper's («ref/bga-capture/sea-salt-paper/» (فایل کارگاه طراحی؛ در این زیپ نیست), table 954499314): the table centre on the LEFT (deck, discard, pick row), one player table per player on the RIGHT. The card width is Lost Cities' (113).

**Live table:** the tutorial `/tables/f5b520cb-f512-48c0-b0c9-800033f61584` (2 seats), as Metiow in the owner's Chrome.
- Tutorials render in `GameView` without the BGA shell variant (`Table.tsx:701`). Real tables use `FrameView`; decided: option A, see `../../frames/group-d2/SHELL-6.1.md` and §6.1 SH6.
- **Step 0:** the last turn of a game, plant phase (`rules.ts:147-155`). The learner's fields hold red ×3 and blue ×2, the third field is locked, and the hand is red, blue, chili in planting order. The rival has soy ×1 and wax ×2, with 2 cards in hand. The deck has 2 cards and the face-up row is empty («کارت‌ها بعد از کاشتن رو می‌شوند»). The instruction asks to plant the red in field 1 (`rules.ts:354`), so «کاشتن اینجا» shows inside that field.

## 1. Files
| file | what |
| --- | --- |
| `fit-proof.css` | the game part, scoped to `html.fp-bohnanza`. It is added after the shared shell part, `../../frames/gd-shell.css` (rail 240, merged top bar, tutorial card collapsed at the foot of the rail, rail sticky only when it fits, hover portal, phone tabs). |
| `config.js` | the table path; the board, cards and zones the runner must find (a run that finds none FAILS); hover sources; phone tabs |
| `fit-proof.css` | the pastes for the live run, each 3 KB or less. `00-ORDER.md` gives the order: TM's generic chunks 01–08b, then `20-…30-…` from this folder. Built by `group-c1-v2/tools/chunk.js bohnanza`, which syntax-checks every chunk ("all chunks ok", 11 chunks). |
| `data/` | the live measurements (written at the Chrome turn) |

Lint: `node group-c1-v2/tools/lint.js bohnanza` finds all 56 classes used by the proof in the live code (0 missing). Each game class was also checked by hand against the `!framed` JSX at step 0.

## 2. Zone table (Sea Salt & Paper structure → ours on the live DOM)
| | reference | ours, live DOM | how (proof) | code (§6.2) |
| --- | --- | --- | --- | --- |
| A | top bar + instruction line | `.tbl-top` sticky, with `.tbl-dock` (status + clock + tutorial buttons) laid over the game bar's middle | shell CSS + `--fp-bar-*` measured by JS | SH1, SH5 |
| B | table centre, LEFT: deck + discard piles + pick row | `section.bn__market` as a light block in the left column: deck 113×141, then the 2 face-up trade cards at 113×159 | `.bn` grid `auto 1fr` (LTR) | B1, B2 |
| C | (trade offer, not on SSP) | `.bn__offer` and `.bn__slip` under the centre, when they appear | CSS | – |
| D | player tables, RIGHT, one per player | `section.bn__me` first (own mat + hand row), then `ul.bn__rivals > li.bn-rival`; each a light panel with the live oak mat: fields 140 wide holding 110×155 cards, coins as one thaler + count | CSS | B3, B4 |
| E | hand row (player view) | `.bn__hand`: 113×159 in planting order, 10 px apart, wrapping; no overlap | CSS | B5 |
| F | rail 240 + log | `.tbl-rail` 240; `.tbl-moves` is the only feed | shell | SH3, SH4 |
| hover | – | bean preview: the printed card's `img` cloned into a portal on `<body>`, 200 px | shared JS | B6 |
| tabs | – | «میز \| مزرعه‌های من \| بازیکنان», tab bar sticky with the game bar; cards keep their desktop size, fields wrap two per row at 390 | shared JS + CSS | SH9, SH13–SH15 |

## 3. Measurements
**Pending the Chrome turn.** Expected after the proof (from the CP2 artboards and the CSS):

| what | 2560×1215 | 1920×1080 | 1440×900 | 768 tabs | 390 tabs |
| --- | --- | --- | --- | --- | --- |
| hand beans | 113×159 | 113×159 | 113×159 | 113×159 | 113×159 |
| field cards (own and rival) | 110×155 | 110×155 | 110×155 | 110×155 | 110×155 |
| fields | 140 wide | 140 | 140 | 140 | 140, two per row |
| face-up trade cards | none at step 0 (113×159 by CSS) | | | | |
| deck | 113×141 | 113×141 | 113×141 | 113×141 | 113×141 |

- Rule 2 should PASS at every size: the renderer has no inner scroll, and the board (`.bn__market`, about 165 px tall) fits any screen.
- The artboards are 4 seats and the tutorial has 2, so only card sizes carry over, not page heights.
- Sea Salt & Paper's cards are 149×208; ours stay at 113×159 because the bean art is 84×118 (open point 2, asset note).

**Before (v1 phase A, «workers/group-c1/data/before.txt» (فایل کارگاه طراحی؛ در این زیپ نیست); v1 measured 2560×1440, not 2560×1215, with the game root tagged as the board):**
- The largest card is 67 px wide (hand beans 4.2 rem, 67×94) at every size; rival field cards are 46×66.
- The game is a 531×718 column filling 17 % of the stage at 2560 and 35 % at 1920.
- Page scroll is 0 / 79 / 284 px at 2560 / 1920 / 1440, and 743 px at 390.
- The rail is 296 px, and the tutorial card is a row in the dock.

## 4. Images
The visual target is [«میز بازی‌ها: گروه‌ها ۲» › 1. جالیز (گروه ج۱)](https://claude.ai/artifact/V1bByScrS1HonALjhJMk6Q#page-bohnanza) (Sea Salt & Paper left, ours right) plus the tab sheets `cp2-bohnanza-{768x1024,390x844}-tabs.png`.

## 5. What the proof can't do in CSS (code only)
- The merged bar as one DOM row: the proof overlays `.tbl-dock` with `position: fixed`.
- «رو کردن دو کارت», «پیشنهاد معامله» and «پایان معامله» in the merged bar: this renderer has no `DockSlot`, so they stay inline.
- A discard pile: the view keeps only a count, and the renderer does not show it (B2).
- The printed field mat: `art/bohnanza-field.png` is in the folder but unused; the live fields keep the soil texture (B3).
- Rival hands as card backs: the renderer shows a small icon and a count (B4).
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

### 6.2 Code changes, file:line (`games/bohnanza/src/`)
| # | file:line | today | change |
| --- | --- | --- | --- |
| B1 | `renderer.tsx:208-218` (`section.bn__market`), `:209` (`.bn-deck`), `renderer.css:41-47` (burlap strip, deck 3.2rem × 4.2rem, `.bn__faceup`), `:130` (`.bn-card--md.bn-card--art` 4.2rem) | a centred strip under the rivals; deck 51×67, face-up cards 67×94 | the table centre in a left column: deck 113×141, the face-up cards 113×159 |
| B2 | `rules.ts:35` (`discard: number`, a count only); not rendered | no discard pile | show the discard as a pile with its count beside the deck |
| B3 | `renderer.tsx:143-171` (`fieldsOf`), `:151` (rival fields `size="sm"`), `renderer.css:34`, `:38-39` (plots), `:84` (`.bn-mat` `min(100%, 36rem)`), `:93` (soil texture), `:131` (`.bn-card--sm.bn-card--art` 2.9rem); `art/bohnanza-field.png` not imported (`:8-28`) | rival field cards 46×66; own 67×94 | every field 140 wide on the printed field mat, holding a 110×155 card with a 30 px count badge; own and rival the same size |
| B3b | `renderer.tsx:174-180` (`treasury`: up to 8 thalers), `renderer.css:133-136` (stacked with negative margins) | the coin images overlap | one 52 px thaler and the count (the audit counts the stack as overlap) |
| B4 | `renderer.tsx:192-206` (`ul.bn__rivals`, above the market), `:197` (hand icon + count), `renderer.css:20` (auto-fit 14rem) | rivals first, in an auto-fit grid | one player table per player in the right column, own first; rival hands as a row of backs with the count |
| B5 | `renderer.tsx:266-278` (`.bn__hand`), `renderer.css:71-74` (overlapping fan, negative margin), `:155` (`--w` 4.2rem), `:156` (hand above the fields on phone) | an overlapping fan of 67×94 cards | a flat row of 113×159 in planting order, 10 px apart, wrapping; no overlap; the first card keeps its ring |
| B5b | `renderer.tsx:65` (`FACE`: no black-eyed bean) | the black-eyed bean keeps the older drawn card | the printed face (asset note) |
| B6 | `renderer.css:53` (`button.bn-pick:hover` lift only) | no preview | hover or focus on a bean shows a 200 px preview in a portal on `<body>` (`createPortal`, `position: fixed`, `--z-pop`), placed with `bgvPlaceLayer`; reset `translate` and `transform` |
| B7 | `renderer.tsx:190` (`TurnIndicator` when `!framed`) | repeats the shell's status | hidden (the merged bar carries the status) |

### 6.3 Assets delivered (owner's second GPT batch, 2026-11-29; `E:/AI/Claude/bgv-layout/GPT-ASSETS/OUT/bohnanza/`, naming in «OUT/SOURCES.md» (فایل کارگاه طراحی؛ در این زیپ نیست))
- **Delivered:** all 10 bean cards at 168×236 (twice the old 84×118, the same layout), including the black-eyed bean that was missing.

| # | copy and code | today | after |
| --- | --- | --- | --- |
| A1 | copy `OUT/bohnanza/bohnanza-*.png` → `games/bohnanza/src/art/` (replace); import `bohnanza-blackeye.png` beside `d_blue`… (`renderer.tsx:18-27`) instead of the 192 px icon (`:15`) | 9 faces at 84×118 (drawn at 113×159, soft), no black-eyed face | sharp faces at 113×159 (from 168×236), the black-eyed bean printed |

## 7. Open
1. Live run: pending.
2. Phone: step 0 asks to plant, and the fields are in «مزرعه‌های من», the second tab (the same point as TTR's open point 3).

**Decided (leader, CP3 2026-11-29):** the step-0 tab question: shell item SH16 (§6.1) opens the tab that holds the expected action when it is the learner's move.
