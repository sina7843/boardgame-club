# Hanabi («هانابی») v2: BGA layout on the live page (CP3, prepared offline 2026-11-29; live run pending «Chrome OK»)

**Rule 2 (owner, 2026-11-27): exactly like BGA.**
- The page scrolls.
- No component scrolls inside itself; the log feed is the only exception.
- Nothing is shrunk to fit one screen.
- Cards are at least BGA's size.
- There is one merged top bar.

**Sources**
- **Design target:** [«میز بازی‌ها: گروه‌ها ۲» › 9. هانابی (گروه ج۱)](https://claude.ai/artifact/V1bByScrS1HonALjhJMk6Q#page-hanabi) (CP1 and CP2 passed).
- **Zones:** `../../frames/group-c1/bga-zones.md` §2 and the CP2 row «Hanabi».
- **BGA reference:** «ref/bga-capture/hanabi/» (فایل کارگاه طراحی؛ در این زیپ نیست) (table 954509344, 4 players, spectator).

**Live table:** the tutorial `/tables/3c48ef6d-6ba2-45ae-a2a5-891a7641c722` (from v1's «workers/group-c1/tables.json» (فایل کارگاه طراحی؛ در این زیپ نیست)), as Metiow in the owner's Chrome. 2 seats.
- **Step 0** (`rules.ts:93-107`, `:218-230`): a late-game teaching position.
  - Your teammate holds 5 face-up cards (y5 b3 g3 w2 r2).
  - You hold 5 face-down cards; you know a red 4 and a «1».
  - Piles: red 3, yellow 4, green 2, blue 2, white 1. 3 clue tokens, 2 fuses, 5 cards in the deck.
  - There are no discards yet, so `.hb__discard` is not rendered at step 0. Its rule is CSS only until step 4, which discards a card.
- Tutorials render in `GameView` without the BGA shell variant (`Table.tsx:701`); real tables use `FrameView`. Group D decided option A for this (SH6, §6.1), and the same applies here.

## 1. Files
| file | what |
| --- | --- |
| `fit-proof.css` | the game part, scoped to `html.fp-hanabi`. It is added after the shared shell part, `../../frames/gd-shell.css` (rail 240, merged top bar, tutorial card collapsed at the foot of the rail, rail sticky only when it fits, hover portal, phone tabs). |
| `config.js` | the table path; the board, cards and zones the runner must find (a run that finds none FAILS); hover sources; phone tabs |
| `fit-proof.css` | the pastes, each 3 KB or less. `00-ORDER.md` gives the order: TM's generic chunks 01–08b, then `20-…31-…`. Built by `group-c1-v2/tools/chunk.js hanabi`, which syntax-checks every chunk. |
| `data/` | the live measurements (written at the Chrome turn) |

Lint: `node group-c1-v2/tools/lint.js hanabi` finds all 48 classes used by the proof in the live code (0 missing).

## 2. Zone table (BGA → ours on the live DOM)
| | BGA (capture, 1920) | ours, live DOM | how (proof) | code (§6.2) |
| --- | --- | --- | --- | --- |
| A | top bar + instruction line | `.tbl-top` sticky, with `.tbl-dock` (status, clock, tutorial buttons) laid over the game bar's middle | shell CSS + `--fp-bar-*` measured by JS | SH1, SH5 |
| B | top hand (350×188; cards 81×232) | the teammate's `li.hb-mate` in grid column 2, row 1; cards `.hb-card--md` 81×232 (the art fills the card); what they know `.hb-know` in 12.5 px under each card | `.hb` grid (LTR, text RTL), `.hb__team{display:contents}` | H2, H6 |
| C | left / right hands, rotated 90° | 3+ players: first teammate left, last right, the rest on top (leader, CP1); side cards rotated, tops outward. **CSS only: the 2-seat tutorial has no side hands.** | `:first-child` / `:last-child:not(:only-child)`, `rotate` | H3 |
| D | central table: deck 81×232, 5 piles on the mistakes board 600×312 | `.hb__stacks` in column 2, row 2: 5 piles at 81×232 (number + burst; the top card's face is H1) on a dark plate | CSS | H1, H4, H5 |
| E | clue tokens box 400×142, top right | `.hb__tokens` as a 400 px box (329 at ≤1599), top right: 8 tokens 44 px, fuses, deck count, score | CSS | H5 |
| F | bottom (own) hand | `.hb__me` in column 2, row 3: 5 face-down cards 81×232 with what you know; «بازی / دور انداختن» under them | CSS | H2 |
| G | discards + options 400×176, bottom left | `.hb__discard` as a 400 px box, bottom left (appears after the first discard) | CSS | H7 |
| H | rail 240: panels + log | `.tbl-rail` 240; `.tbl-moves` is the only feed; tutorial card at its foot | shell | SH3–SH5 |
| hover | – | a clone of the card at 150 px, upright, in a portal on `<body>`, `--z-pop`, `bgvPlaceLayer` + `translate: none` + `__fixLeft` | shared JS | H8 |
| tabs | BGA mobile: panels on top, then the scaled cross | «میز \| دست‌ها \| بازیکنان»: piles + tokens + discards; the teammate's hand, then yours (81×232, wrapping); rail | shared JS + CSS | SH9, SH13–SH15 |

## 3. Measurements
**Pending the Chrome turn** (queue: d1 → c2 → b → c1). Expected after the proof, from the approved artboards:

| size | teammate / own cards | piles | clue tokens | page |
| --- | --- | --- | --- | --- |
| 2560×1215 | 81×232 (BGA 81×232) | 81×232 | 44 | about 1000: the whole table on the first screen |
| 1920×1080 | 81×232 (BGA 81×232) | 81×232 | 44 | about 1000 |
| 1440×900 | 72×206 (BGA 67×191) | 72×206 | 40 | about 940 |
| 768 tabs | 81×232 (BGA 60×172) | 66×189 | 32 | the hands wrap 4 + 1 (the tutorial deals 5) |
| 390 tabs | 81×232 (BGA 32×93) | 66×189 | 32 | the same |

**Before** (v1 phase A, «workers/group-c1/games/hanabi/REPORT.md» (فایل کارگاه طراحی؛ در این زیپ نیست) §2):
- cards 35 px wide at every size;
- the game fills 8 % of the felt at 2560 and 18 % at 1920;
- clue text is 8.8 px;
- on phone the page scrolls 646 px, with the dock below the fold.

## 4. Images
Live screenshots time out in the extension, so the visual target is [«میز بازی‌ها: گروه‌ها ۲» › 9. هانابی (گروه ج۱)](https://claude.ai/artifact/V1bByScrS1HonALjhJMk6Q#page-hanabi), `cp2-hanabi-*-sbs.png` and the tab sheets `cp2-hanabi-{768x1024,390x844}-tabs.png`.

## 5. What the proof can't do in CSS (code only)
- **Card faces on the piles:** the live pile is a number tile. The proof sizes it to 81×232 but can't draw the card (H1).
- **Deck card and mistakes board:** the deck as a card back left of the piles, and the board picture behind them (H4, H5).
- **Side hands and clockwise seating:** the tutorial has only 2 seats (H3).
- **Merged bar and hover:** the merged bar as one DOM row (the proof overlays `.tbl-dock` with `position: fixed`), and the hover preview as a real component (the proof clones the card).

## 6. Code changes
### 6.1 Shell, shared by groups C and D (CODE-CHANGES v2 SH numbers; GLOBAL-SPEC v3)
| # | file:line | today | change |
| --- | --- | --- | --- |
| **SH6 + option A** (leader, 2026-11-29) | `apps/web/src/pages/Table.tsx:1482-1484` (`!t.isTutorial`, `FrameView` at `:1484`), `:701` (`GameView` classes), `apps/web/src/games/renderers.tsx:155` | real group C and D tables use `FrameView` (`table.css:246`: fixed, `overflow: hidden`, no page scroll); tutorials use plain `GameView` | add this game's bundle ref to a `BGA_LAYOUT` set (beside, not inside, `CONFIRMS_IN_RENDERER`). Real and tutorial tables both render through `GameView` with `tbl-screen--bga tbl-screen--<game>`; drop the `!t.isTutorial` branch. One frame for tutorial and real game, page scroll allowed (d2-v2 `cp3/SHELL-6.1.md`). |
| SH1 + SH2 | `Table.tsx:702-718` (`GameBar`), `:760-774` (`ActionDock`) | the dock (status, clock, tutorial buttons) is a row under the felt | one merged top bar: the status, clock and tutorial buttons go into the game bar (`BarSlot`); `.tbl-top` sticky. The proof lays `.tbl-dock` over the bar's free middle. |
| SH5 | `Table.tsx:760-774` (`.tbl-tutorial` in the dock) | the tutorial card is a full-width row under the table | foot of the rail, under the player cards; collapsed to title + «بیشتر ▾». When open, capped at `min(33dvh, free space)` and only its text scrolls (`data-scroll-ok`). The proof appends it to `.tbl-rail`, order 9. |
| SH3 + SH4 + SH11 | `packages/ui/src/bgv/tokens.css:355` (`--rail-w:296px`), `apps/web/src/styles/table.css:29-30`, `bundle.css:432` | rail 296; it scrolls inside itself; names are cut by an ellipsis | rail 240; `overflow: visible`, only `.tbl-moves` is a feed; sticky only when the whole rail fits (a measured class); names wrap |
| SH7 + SH8 | the renderer's card hover (a lift only, no preview) | no preview | the preview goes in a portal on `<body>`: `position: fixed`, `--z-pop`, placed by `bgvPlaceLayer`. Reset `translate`/`transform`; `__fixLeft` handles the RTL scrollbar; re-place on ResizeObserver and image load. |
| SH9 + SH10 + SH13–SH15 | `.bgv-app__main` / `bundle.css:345` gutters, `table.css:94` grid rows, `bundle.css:786-791` (phone) | wide gutters; the table is stretched to the window height; on phone the rail strip scrolls sideways and there are no tabs | gutters 8 + 4 on phone; grid rows `gamebar auto 1fr`; phone and tablet = the game bar and a tab bar as one sticky header, player cards wrap, the game title wraps (GLOBAL-SPEC v3 §5). Per-game tab list: `config.js`. |
| **SH16** tutorial tab (leader, CP3 2026-11-29; shared with D2's Ticket to Ride) | the phone/tablet tab bar (`config.js` tabs, shell) | on phone and tablet the first tab opens | when it is the learner's move in a tutorial, open the tab that holds the expected action (and move to it on each new step) |

### 6.2 Code changes, file:line (`games/hanabi/src/`)
| # | file:line | today | change |
| --- | --- | --- | --- |
| H1 | `renderer.tsx:139-147` (`.hb-stack`: burst + number), `renderer.css:14` | each pile is a small tile showing its number | each pile shows its top card as a `Firework` card, 81×232 (72×206 at ≤1599); an empty pile is a dashed slot |
| H2 | `renderer.css:23` (`.hb-card--md{2.2rem×4.4rem}`), `:46` (`.hb-mine{3.6rem}`), `:77` (art `object-fit: contain`) | hand cards are 35 px wide | teammates' and own cards 81×232 (72×206 at ≤1599); the 93×244 face art fills the card (it has a 6 px transparent margin, so inset −6 px) |
| H3 | `renderer.tsx:115` (`others` in seat-index order), `:157-181` (the `.hb__team` list) | teammates in a list | seats clockwise from you (`(me + i) % n`); cross layout: 1 teammate on top; 2 left and right; 3 left, top, right; 4 left, two on top, right (leader, CP1); side hands rotated 90°, tops outward, name tag horizontal |
| H4 | `renderer.tsx:133` (`دسته: n`, text in `.hb__tokens`) | the deck is a count in the token row | the deck is a card back, 81×232, left of the piles, with the count on it (BGA) |
| H5 | `renderer.tsx:12` (`fuse` = `hanabi-fuse-1.png`, the 600×312 mistakes-board picture, used as a 1.3 rem fuse icon), `renderer.css:10` | the board picture is shrunk to an icon; tokens are 1.3 rem | fuses use `fuse.webp`. The board picture (600×312; 494×257 at ≤1599) becomes the piles' background, 40 px below their top, with the «خطا n از ۳» chip at its bottom right. Clue tokens 44 px (40 at ≤1599) in the top-right box. |
| H6 | `renderer.css:39` (`.hb-know{0.55rem}`) | what a teammate knows is 8.8 px text | 12.5 px, bold, on a dark chip under the card (on the card for side hands) |
| H7 | `renderer.tsx:206` (`.hb__discard`: a flat row of small cards) | discards in a row under everything | a box bottom left (400 / 329 px): one line per colour with the discarded numbers (BGA's grid), «تنظیمات نمایش» in its header |
| H8 | – | no preview | hover or focus on a card shows it at 150 px, upright, in a portal on `<body>` (`createPortal`, `position: fixed`, `--z-pop`, `bgvPlaceLayer`); reset `translate` and `transform`; re-place on ResizeObserver and image load. On touch, a tap shows it in a sheet. |
| H9 | `renderer.tsx:127` (`TurnIndicator` when `!framed`), `:137` (score) | repeats the shell's status | hidden (the merged bar carries the status); the team score moves into the clue box |
| H10 | `renderer.tsx:174-178` (`.hb-clues` under the chosen teammate) | the clue buttons sit under the teammate's hand | the colour and number buttons go into the merged top bar's `BarSlot` (leader, CP1); on phone a 5-column grid with 44 px targets |

### 6.3 Assets delivered (owner's second GPT batch, 2026-11-29; `E:/AI/Claude/bgv-layout/GPT-ASSETS/OUT/hanabi/`, naming in «OUT/SOURCES.md» (فایل کارگاه طراحی؛ در این زیپ نیست))
- **Delivered:** 5 faces: blue 4, blue 5, green 2, white 3, yellow 3 (93×244, like the existing set). The fuse boards (0/2/3 misfires) are deferred: keep the static board (leader).

| # | copy and code | today | after |
| --- | --- | --- | --- |
| A1 | copy `OUT/hanabi/hanabi-{b4,b5,g2,w3,y3}.png` → `games/hanabi/src/art/`; import them beside `d_b1`… (`renderer.tsx:14-34`) and add them to `FACE` (`:48`) | 20 of 25 faces; the other 5 draw the numeral on the sprite | all 25 cards use a printed face; the sprite fallback stays only as a safety net |

## 7. Open
1. Live run: pending «Chrome OK».
2. Faces for blue 4 and 5, green 2, white 3 and yellow 3 are missing (asset note). The renderer keeps drawing the numeral on the sprite until the art arrives (leader, CP1).
