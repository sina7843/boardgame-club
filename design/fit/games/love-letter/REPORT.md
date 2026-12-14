# Love Letter («نامه عاشقانه») v2: BGA layout on the live page (CP3, prepared offline 2026-11-29; live run pending)

**Rule 2 (owner, 2026-11-27): exactly like BGA.**
- The page scrolls.
- No component scrolls inside itself; the log feed is the only exception.
- Nothing is shrunk to fit one screen.
- Cards are at least BGA's size.
- There is one merged top bar.

**Sources**
- **Design target:** [«میز بازی‌ها: گروه‌ها ۲» › 7. نامه عاشقانه (گروه ج۱)](https://claude.ai/artifact/V1bByScrS1HonALjhJMk6Q#page-love-letter) (CP1 and CP2 passed), built by `group-c1-v2/tools/games/love-letter.js`.
- **Zones:** `../../frames/group-c1/bga-zones.md`, CP2 row «Love Letter».
- **BGA reference:** «ref/bga-capture/love-letter/» (فایل کارگاه طراحی؛ در این زیپ نیست) (table 954528783, 3 players).

**Live table:** the tutorial `/tables/a0dbe7d5-649f-47e7-9cdb-7ef59d7e335d` (2 seats), as Metiow in the owner's Chrome.
- Tutorials render in `GameView` without the BGA shell variant (`Table.tsx:701`), and with no `FrameKindHost` (it is only in `FrameView`, `Table.tsx:1076`), so the renderer takes its `!framed` branch. Real tables use `FrameView`; decided: option A, see «workers/group-d2-v2/cp3/SHELL-6.1.md» (فایل کارگاه طراحی؛ در این زیپ نیست) and §6.1 SH6.
- **Step 0:** the last round of the game, 6–5 in tokens out of 7 (`rules.ts:218-226`). The learner holds the Countess (7) and the Prince (5) and must play the Countess (`rules.ts:330`).
  - Visible: both player boxes (name + tokens, no discards yet), the deck (9 cards), the 3 face-up set-aside cards (two Guards and a Handmaid), and the 2 hand cards.
  - `.ll__seen` and `.ll__guess` appear only later in the script.

## 1. Files
| file | what |
| --- | --- |
| `fit-proof.css` | the game part, scoped to `html.fp-love-letter`. It is added after the shared shell part, `../../frames/gd-shell.css` (rail 240, merged top bar, tutorial card collapsed at the foot of the rail, rail sticky only when it fits, hover portal, phone tabs). |
| `config.js` | the table path; the board, cards and zones the runner must find (a run that finds none FAILS); hover sources; phone tabs |
| `fit-proof.css` | the pastes for the live run, each 3 KB or less. `00-ORDER.md` gives the order: TM's generic audit, harness and place chunks 01–08b, then `20-…29-…` from this folder. Built by `group-c1-v2/tools/chunk.js love-letter`, which syntax-checks every chunk. |
| `data/` | the live measurements (written at the Chrome turn) |

Lint: `node group-c1-v2/tools/lint.js love-letter` finds all 38 classes used by the proof in the live code (0 missing). The board, card, zone and tab selectors were also checked by hand against the renderer's `!framed` branch at step 0.

**How the rows are made:** `ul.ll__players` is `display: contents`, so the player boxes join the `.ll` flex row. `.ll__table` takes a whole line. That puts every opponent's box in the line above it and the own box and hand in the line below, for any number of seats, without moving DOM nodes.

## 2. Zone table (BGA → ours on the live DOM)
| | BGA (capture) | ours, live DOM | how (proof) | code (§6.2) |
| --- | --- | --- | --- | --- |
| A | top bar + instruction line | `.tbl-top` sticky, with `.tbl-dock` (status + clock + tutorial buttons) laid over the game bar's middle | shell CSS + `--fp-bar-*` measured by JS | SH1, SH5 |
| B | opponents' boxes in a row on top (name, tokens, face-down hand card 114×156, discards 80×109) | `.ll-pl:not(.ll-pl--me)` in the first line, at least 244 wide; discards 81×109. No hand card back: the renderer draws none | flex order 1 | LL1, LL3 |
| C | centre row: set-aside card 67×91, deck 143×195, last played card 143×195 | `.ll__table` on its own line: deck 145×195 and the 3 face-up set-aside cards at 81×109. No set-aside back and no last-played card | flex order 2, a whole line | LL1, LL4 |
| D | own box, bottom centre (hand 114×156 + discards) | `.ll-pl--me` (name, tokens, discards) and `.ll__hand` side by side in the third line; hand cards 116×156 | flex order 3 | LL2 |
| E | «cards not revealed» bar (16 number tokens) | – (not rendered) | – | LL5 |
| F | rail 240 + log | `.tbl-rail` 240; `.tbl-moves` is the only feed; `.ll__log` hidden (it repeats the log) | shell + CSS | SH3, SH4, LL6 |
| hover | – | card preview: a copy of the card picture (hand, face-up or discard) in a portal on `<body>`, 240 px, caption = the card's name and effect | shared JS | LL7 |
| tabs | BGA mobile: the block scaled, the cards-left bar under it | «میز \| دست من \| بازیکنان», tab bar sticky with the game bar; «میز» = opponents' boxes + the centre row, «دست من» = own box + hand | shared JS + CSS | SH9, SH13–SH15 |

## 3. Measurements
**Pending the Chrome turn.** Expected after the proof at step 0 (card sizes from the CP2 artboards, `../../frames/group-c1/bga-zones.md` CP2 table):

| size | hand | deck | face-up set-aside | discards |
| --- | --- | --- | --- | --- |
| 2560×1215, 1920×1080, 1440×900 | 2 @ 116×156 (BGA 114×156) | 145×195 (BGA 143×195) | 3 @ 81×109 (BGA's discard size 80×109) | none at step 0; 81×109 by CSS |
| 768×1024 and 390×844 tabs | 116×156 | 145×195 | 81×109 (the centre row wraps at 390) | – |

Page heights from CP2 don't carry over: the mock has 4 seats with discards and hand backs, and step 0 has 2 seats with neither.

Runner checks per run:
- no inner scroll (log excluded);
- the board (`.ll__table`) whole once scrolled to and not covered;
- no covered controls, no clipped text, no overlap, no sideways overflow;
- hover layer on top;
- nothing off the board;
- configured cards and zones found.

**Before (v1 phase A, 2026-11-26, «workers/group-c1/data/before.txt» (فایل کارگاه طراحی؛ در این زیپ نیست) and «workers/group-c1/games/love-letter/REPORT.md» (فایل کارگاه طراحی؛ در این زیپ نیست)):**
- Measured at 2560×1440, 1920×1080, 1440×900, 768×1024 and 390×844 (not 2560×1215).
- The largest card is the hand card, 120 px wide (`7.5rem`, BGA 114). The deck back and the face-up cards are 51 px wide (`3.2rem`), against BGA's 143 and 80: smaller than BGA.
- Page scroll: 0 at all three desktop sizes, 60 px at 768.
- The rail is 296 px, and the tutorial card is a row in the dock.

## 4. Images
The live screenshots time out in the extension (TM, Gaia), so the visual target is [«میز بازی‌ها: گروه‌ها ۲» › 7. نامه عاشقانه (گروه ج۱)](https://claude.ai/artifact/V1bByScrS1HonALjhJMk6Q#page-love-letter) plus the tab sheets `cp2-love-letter-{768x1024,390x844}-tabs.png`.

## 5. What the proof can't do in CSS (code only)
- The merged bar as one DOM row: the proof overlays `.tbl-dock` with `position: fixed`.
- The Guard's guess picker in the merged bar (artboard): it is inline `.ll__guess` (`renderer.tsx:144-152`), and the renderer has no `DockSlot`.
- One own box holding the hand: the hand is outside `li.ll-pl--me` in the DOM, so the proof puts them side by side in one line (LL2).
- The missing pieces (opponent's hand back, set-aside back, last-played card, cards-left bar) can't be drawn by CSS: §6.2.
- The hover preview as a real component: the proof copies the card picture.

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
| **SH16** tutorial tab (leader, CP3 2026-11-29; shared with D2's Ticket to Ride) | the phone/tablet tab bar (`config.js` tabs, shell) | on phone and tablet the first tab opens; in this game the tutorial's step-0 action sits in another tab | when it is the learner's move in a tutorial, open the tab that holds the expected action (and move to it on each new step) |

### 6.2 Code changes, file:line (`games/love-letter/src/`)
| # | file:line | today | change |
| --- | --- | --- | --- |
| LL1 | `renderer.css:63-64` (`.ll-card--md` 7.5rem, `.ll-card--sm` 3.2rem), `:17` (`.ll-deck` 3.6rem × 5rem), `:66` (`.ll-deck__back` 3.2rem) | deck and face-up cards 51 px wide (BGA 143 and 80) | hand 116×156, discards and face-up cards 81×109, deck 145×195 (aspect 139/187) |
| LL2 | `renderer.tsx:105-129` (`ul.ll__players`, own box inside it), `:154-162` (`.ll__hand` after the table) | the own box sits in the top list with the opponents; the hand is a separate row under the table | BGA order: opponents' boxes in a row on top, the centre row, then the own box holding the hand and the discards |
| LL3 | `renderer.tsx:111-126` (`li.ll-pl`: head + discards only) | no face-down hand card in an opponent's box | one back per card in hand (`view.handCounts`, already in the view: `rules.ts:47`), 116×156, art `art/gc/love-letter-back.png` |
| LL4 | `renderer.tsx:131-136` (`.ll__table`: deck + face-up only) | no set-aside back and no last-played card | centre row = set-aside back (67×91; needs a flag in `LoveLetterView`, `rules.ts:44-61`, since the card itself is secret) + deck + the last played card at 145×195 (from `view.discards` / `view.log`) |
| LL5 | – (not rendered) | no «cards not revealed» bar | the 16 number tokens under the table, the seen ones faded (from the face-up cards, all discards and the own hand); the artboard draws them as HTML tokens, as no token art exists |
| LL6 | `renderer.tsx:164` (`.ll__log` when `!framed`), `:97` (`TurnIndicator` when `!framed`) | repeat the shell's move log and status | removed once tutorials use the BGA frame |
| LL7 | `renderer.css:41` (`button.ll-card:hover` lift only) | no preview | hover or focus on a hand, face-up or discard card shows a 240 px preview in a portal on `<body>` (`createPortal`, `position: fixed`, `--z-pop`), placed with `bgvPlaceLayer`; reset `translate` and `transform`; re-place on ResizeObserver and image load |
| LL8 | `renderer.tsx:144-152` (`.ll__guess` inline) | the Guard's guess picker sits under the hand | in the merged top bar (`DockSlot`), as on the artboard; 44 px targets on phone |

### 6.3 Assets delivered (owner's second GPT batch, 2026-11-29; `E:/AI/Claude/bgv-layout/GPT-ASSETS/OUT/love-letter/`, naming in «OUT/SOURCES.md» (فایل کارگاه طراحی؛ در این زیپ نیست))
- **Delivered:** nothing in this batch: the role cards and back are complete. The «cards not revealed» tokens stay HTML (leader OK).

## 7. Open
1. **Phone tab order:** step 0 asks for the hand (tab «دست من»), but the first tab is «میز». Same question as TTR's ticket choice: start on «دست من» when it is the learner's move?
2. Not seen at step 0: discards, `.ll__seen`, `.ll__guess`. CSS sizes them, but they are not measured live.

**Decided (leader, CP3 2026-11-29):** the step-0 tab question: shell item SH16 (§6.1) opens the tab that holds the expected action when it is the learner's move.
