# High Society («طبقه اشرافی») v2: BGA-type layout on the live page (CP3, prepared offline 2026-11-29; live run pending)

**Rule 2 (owner, 2026-11-27): exactly like BGA.**
- The page scrolls.
- No component scrolls inside itself; the log feed is the only exception.
- Nothing is shrunk to fit one screen.
- Cards are at least BGA's size.
- There is one merged top bar.

**Sources**
- **Design target:** [«میز بازی‌ها: گروه‌ها ۲» › 6. طبقه اشرافی (گروه ج۱)](https://claude.ai/artifact/V1bByScrS1HonALjhJMk6Q#page-high-society) (CP1 and CP2 passed), built by `group-c1-v2/tools/games/high-society.js`.
- **Zones:** `../../frames/group-c1/bga-zones.md`, CP2 row «High Society».
- **BGA reference (substitute):** High Society is not on BGA. The structure is For Sale's («ref/bga-capture/for-sale/» (فایل کارگاه طراحی؛ در این زیپ نیست), table 954599466: offer band + deck block, one box per player, 3 per row), with Sushi Go!'s hand strip («ref/bga-capture/sushi-go/» (فایل کارگاه طراحی؛ در این زیپ نیست)) for the money hand.

**Live table:** the tutorial `/tables/089b7b7b-80fc-4362-a8aa-a48d1c08a00e` (2 seats), as Metiow in the owner's Chrome.
- Tutorials render in `GameView` without the BGA shell variant (`Table.tsx:701`). Real tables use `FrameView`; decided: option A, see `../../frames/group-d2/SHELL-6.1.md` and §6.1 SH6.
- **Step 0:** late game. The yacht (9) is on auction, 2 of 4 red cards are out, and no one has bid yet (`rules.ts:174-183`). The learner has won the perfume (5) and a prestige, the rival the piano (7), the horse (8) and a prestige. The learner's hand is 1, 2, 6, 10 and 12, and the instruction asks for the 2 (`rules.ts:272`). Notes 6 and 12 have no art and keep the drawn note (`renderer.tsx:40`). In tutorials «کنار می‌کشم» renders inline (`renderer.tsx:155`, `DockSlotHost` is null, `Table.tsx:744`).

## 1. Files
| file | what |
| --- | --- |
| `fit-proof.css` | the game part, scoped to `html.fp-high-society`. It is added after the shared shell part, `../../frames/gd-shell.css` (rail 240, merged top bar, tutorial card collapsed at the foot of the rail, rail sticky only when it fits, hover portal, phone tabs). |
| `config.js` | the table path; the board, cards and zones the runner must find (a run that finds none FAILS); hover sources; phone tabs |
| `fit-proof.css` | the pastes for the live run, each 3 KB or less. `00-ORDER.md` gives the order: TM's generic chunks 01–08b, then `20-…30-…` from this folder. Built by `group-c1-v2/tools/chunk.js high-society`, which syntax-checks every chunk ("all chunks ok", 11 chunks). |
| `data/` | the live measurements (written at the Chrome turn) |

Lint: `node group-c1-v2/tools/lint.js high-society` finds all 52 classes used by the proof in the live code (0 missing). Each game class was also checked by hand against the `!framed` JSX at step 0.

## 2. Zone table (For Sale structure → ours on the live DOM)
| | reference | ours, live DOM | how (proof) | code (§6.2) |
| --- | --- | --- | --- | --- |
| A | top bar + instruction line | `.tbl-top` sticky, with `.tbl-dock` (status + clock + tutorial buttons) laid over the game bar's middle | shell CSS + `--fp-bar-*` measured by JS | SH1, SH5 |
| B | offer band (For Sale) | `section.hs__stage` as a light band: the card on auction 134×176 at the left, then the red-card counter and the terms | `.hs__stage` grid (LTR) | H1 |
| C | deck block on the right | `.hs__deck`: a 132×156 block holding the live counter line in the deck's place | CSS | H2 |
| D | one box per player, 3 per row | `ul.hs__players > li.hs-pl` as light boxes, 3 per row: name line (status, money), then the open bid (notes 92×64) and the won cards (100×132) side by side | CSS | H3 |
| E | own hand strip (Sushi Go!, player view) | `section.hs__me`: the money hand as a flat strip of 92×64 notes that wraps (no overlap), then the bid and pass buttons | CSS | H4 |
| F | rail 240 + log | `.tbl-rail` 240; `.tbl-moves` is the only feed | shell | SH3, SH4 |
| hover | – | status-card preview: the whole card cloned into a portal on `<body>`, 240 px | shared JS | H5 |
| tabs | – | «حراج \| پول من \| بازیکنان», tab bar sticky with the game bar; every card keeps its desktop size and rows wrap | shared JS + CSS | SH9, SH13–SH15 |

## 3. Measurements
**Pending the Chrome turn.** Expected after the proof (from the CP2 artboards and the CSS):

| what | 2560×1215 | 1920×1080 | 1440×900 | 768 tabs | 390 tabs |
| --- | --- | --- | --- | --- | --- |
| card on auction | 134×176 | 134×176 | 134×176 | 134×176 | 134×176 |
| won cards | 100×132 | 100×132 | 100×132 | 100×132 | 100×132 |
| money hand (printed notes) | 92×64 | 92×64 | 92×64 | 92×64 | 92×64 |
| open bids | none at step 0 (92×64 by CSS) | | | | |

- Rule 2 should PASS at every size: the renderer has no inner scroll, and the board (`.hs__stage`, about 180 px tall) fits any screen.
- The artboards are 4 seats and the tutorial has 2, so only card sizes carry over, not page heights.
- **The card on auction is never smaller than today:** the live stage card is 128×176 on desktop (`renderer.css:32`). The approved artboard has 118×156, but the proof keeps 134×176 (the art's 116/153 aspect at the live height), so nothing shrinks.

**Before (v1 phase A, «workers/group-c1/data/before.txt» (فایل کارگاه طراحی؛ در این زیپ نیست); v1 measured 2560×1440, not 2560×1215, with the game root tagged as the board):**
- The largest card is 128 px wide on desktop (the stage card) and 102 px at 768 and 390. From the CSS, won cards are 42×56 and the hand notes 58 px wide.
- The game area fills 33 % of the stage at 2560 and 55 % at 1920.
- Page scroll is 0 / 0 / 168 px at 2560 / 1920 / 1440, and 788 px at 390.
- The rail is 296 px, and the tutorial card is a row in the dock.

## 4. Images
The visual target is [«میز بازی‌ها: گروه‌ها ۲» › 6. طبقه اشرافی (گروه ج۱)](https://claude.ai/artifact/V1bByScrS1HonALjhJMk6Q#page-high-society) (For Sale left, ours right) plus the tab sheets `cp2-high-society-{768x1024,390x844}-tabs.png`.

## 5. What the proof can't do in CSS (code only)
- The merged bar as one DOM row: the proof overlays `.tbl-dock` with `position: fixed`.
- The bid and pass buttons in the merged bar: in tutorials `DockSlot` renders inline, so they stay in `.hs__me`.
- A deck card: there is no back art, and the renderer prints only a counter (H2).
- Notes 6 and 12 as printed notes: no art (asset note).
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

### 6.2 Code changes, file:line (`games/high-society/src/`)
| # | file:line | today | change |
| --- | --- | --- | --- |
| H1 | `renderer.tsx:100-110` (`section.hs__stage`: lamps, card, terms, deck in one centred column), `renderer.css:6-7`, `:21`, `:32` (stage card 8rem × 11rem at ≥900) | a centred column; the card 128×176 | the offer band: card 134×176 left (never below the live 128×176), the red-card counter and terms beside it, the deck block on the right |
| H2 | `renderer.tsx:108` (`.hs__deck`, a counter line) | no deck card; no back art in `art/` | a deck card (the back) with the count; the back art is on the asset note |
| H3 | `renderer.tsx:118-140` (`ul.hs__players`), `:135` (bid notes `size="sm"`), `:136` (won cards `size="sm"`), `renderer.css:22` (`.hs-card--sm` 2.6rem × 3.5rem), `:37`, `:40` (auto-fit 12rem), `:86` (`.hs-note--img.hs-note--sm` 2.2rem) | won cards 42×56 and bid notes 35×24 in auto-fit boxes | one box per player, 3 per row: the name line, then the bid (notes 92×64) and the won cards (100×132) side by side |
| H4 | `renderer.tsx:142-159` (`.hs__me`, `.hs__fan`), `renderer.css:60-62`, `:85` (notes 3.6rem), `:92-93` (`nowrap` + negative margin: the notes overlap by 14/66), `:97-99` (phone grid at 3rem) | an overlapping row of 58 px notes | a flat strip of 92×64 notes with a 10 px gap that wraps; no overlap; the same size on phone |
| H4b | `renderer.tsx:40` (`money-6`, `money-12` not delivered) | drawn CSS notes | the printed notes (asset note) |
| H5 | `renderer.css:64-66` (`.hs-pick` lift and ring only) | no preview | hover or focus on a status card (on auction or won) shows a 240 px preview in a portal on `<body>` (`createPortal`, `position: fixed`, `--z-pop`), placed with `bgvPlaceLayer`; reset `translate` and `transform` |
| H6 | `renderer.tsx:92` (`TurnIndicator` when `!framed`) | repeats the shell's status | hidden (the merged bar carries the status) |

### 6.3 Assets delivered (owner's second GPT batch, 2026-11-29; `E:/AI/Claude/bgv-layout/GPT-ASSETS/OUT/high-society/`, naming in «OUT/SOURCES.md» (فایل کارگاه طراحی؛ در این زیپ نیست))
- **Delivered:** the card back, money 6 and 12, and the full money set at 132×92 (twice the old 66×46); all status cards redrawn. Luxury 2 and 4 are still missing.

| # | copy and code | today | after |
| --- | --- | --- | --- |
| A1 | copy `OUT/high-society/*.png` → `games/high-society/src/art/gc/` (the glob at `renderer.tsx:7` picks them up); remove the CSS-banknote fallback note at `:40`; draw the deck with `high-society-back.png` | money 6/12 drawn in CSS; 66×46 money drawn at 92×64; CSS deck back | every banknote printed and sharp, the deck a real back |

## 7. Open
1. Live run: pending.
2. Phone: step 0 asks for a bid, but the money hand is in «پول من», the second tab (the same point as For Sale and TTR).

**Decided (leader, CP3 2026-11-29):** the step-0 tab question: shell item SH16 (§6.1) opens the tab that holds the expected action when it is the learner's move.
