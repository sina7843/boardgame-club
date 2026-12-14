# Coup («کودتا») v2: BGA layout on the live page (CP3, prepared offline 2026-11-29; live run pending)

**Rule 2 (owner, 2026-11-27): exactly like BGA.**
- The page scrolls.
- No component scrolls inside itself; the log feed is the only exception.
- Nothing is shrunk to fit one screen.
- Cards are at least BGA's size.
- There is one merged top bar.

**Sources**
- **Design target:** [«میز بازی‌ها: گروه‌ها ۲» › 11. کودتا (گروه ج۱)](https://claude.ai/artifact/V1bByScrS1HonALjhJMk6Q#page-coup) (CP1 and CP2 passed), built by `group-c1-v2/tools/games/coup.js`.
- **Zones:** `../../frames/group-c1/bga-zones.md`, CP2 row «Coup».
- **BGA reference (substitute):** Coup is on BGA, but no live table was found during the capture scans. The reference is **Love Letter**, «ref/bga-capture/love-letter/» (فایل کارگاه طراحی؛ در این زیپ نیست) (table 954528783): hidden hands, one box per player around the centre, the closest captured game of the same type.

**Live table:** the tutorial `/tables/e1d5e70e-b280-477f-8e4b-e036f966fd3b` (2 seats), as Metiow in the owner's Chrome.
- Tutorials render in `GameView` without the BGA shell variant (`Table.tsx:701`), and with no `FrameKindHost` (it is only in `FrameView`, `Table.tsx:1076`), so the renderer takes its `!framed` branch. Real tables use `FrameView`; decided: option A, see «workers/group-d2-v2/cp3/SHELL-6.1.md» (فایل کارگاه طراحی؛ در این زیپ نیست) and §6.1 SH6.
- **Step 0:** phase `action`, the learner's turn (`rules.ts:256-263`). The learner holds the Duke and the Ambassador with 2 coins; the opponent has 3 coins and 2 hidden influences. The learner must take «درآمد» (`rules.ts:404`).
  - Visible: the opponent's box (name, coins, 2 backs), the own area (name, coins, court deck count, the 7 action tiles, the 2 influences).
  - Not rendered at step 0: `.cp-claim` (only after a claim) and `.cp-center` (court deck + treasury, only when framed: `renderer.tsx:103-108`).

## 1. Files
| file | what |
| --- | --- |
| `fit-proof.css` | the game part, scoped to `html.fp-coup`. It is added after the shared shell part, `../../frames/gd-shell.css` (rail 240, merged top bar, tutorial card collapsed at the foot of the rail, rail sticky only when it fits, hover portal, phone tabs). |
| `config.js` | the table path; the board, cards and zones the runner must find (a run that finds none FAILS); hover sources; phone tabs |
| `fit-proof.css` | the pastes for the live run, each 3 KB or less. `00-ORDER.md` gives the order: TM's generic audit, harness and place chunks 01–08b, then `20-…29-…` from this folder. Built by `group-c1-v2/tools/chunk.js coup`, which syntax-checks every chunk. |
| `data/` | the live measurements (written at the Chrome turn) |

Lint: `node group-c1-v2/tools/lint.js coup` finds all 43 classes used by the proof in the live code (0 missing). The board, card, zone and tab selectors were also checked by hand against the renderer's `!framed` branch at step 0; `.cp-center`, `.cp-treasury` and `.cp-deck` are not used, because they render only when framed.

## 2. Zone table (Love Letter's BGA zones → Coup on the live DOM)
| | BGA (Love Letter) | ours, live DOM | how (proof) | code (§6.2) |
| --- | --- | --- | --- | --- |
| A | top bar + instruction line | `.tbl-top` sticky, with `.tbl-dock` (status + clock + tutorial buttons) laid over the game bar's middle | shell CSS + `--fp-bar-*` measured by JS | SH1, SH5 |
| B | opponents' boxes in a row on top | `ul.cp__court` as a centred, wrapping row; each `li.cp-pl` at least 260 wide: name, coins, 2 influences 114×156 | CSS (flex) | C1 |
| C | centre row: deck + last played card (143×195) | the claim banner `.cp-claim` when there is one (text only). The court deck count is in the own area's head line. No deck card, no treasury and no enlarged claim card in tutorials | – | C2, C3 |
| D | own box, bottom centre | `section.cp__me`: head line, then the 2 influences 114×156, then the answer buttons, then the 7 action tiles | CSS `order` | C1, C4 |
| E | «cards not revealed» bar → revealed influences per character | – (not rendered) | – | C5 |
| F | rail 240 + log | `.tbl-rail` 240; `.tbl-moves` is the only feed; `.cp-log` hidden (it repeats the log) | shell + CSS | SH3, SH4, C6 |
| hover | – | influence preview: a copy of the card picture (own, revealed or exchange cards; backs have none) in a portal on `<body>`, 240 px, caption = the role name | shared JS | C7 |
| tabs | BGA mobile: the block scaled | «میز \| نفوذهای من \| بازیکنان», tab bar sticky with the game bar; «میز» = opponents' boxes + the claim, «نفوذهای من» = the own area with its actions | shared JS + CSS | SH9, SH13–SH15 |

## 3. Measurements
**Pending the Chrome turn.** Expected after the proof at step 0 (card sizes from the CP2 artboards, `../../frames/group-c1/bga-zones.md` CP2 table):

| size | opponent's influences | own influences | action tiles |
| --- | --- | --- | --- |
| 2560×1215, 1920×1080, 1440×900 | 2 @ 114×156 (Love Letter hand 114×156) | 2 @ 114×156 | 7 in one row |
| 768×1024 and 390×844 tabs | 114×156 | 114×156 | wrapping (`auto-fit`, 6.4rem) |

Page heights from CP2 don't carry over: the mock has 4 seats, a centre row and a revealed-influences bar, and step 0 has 2 seats and neither.

Runner checks per run:
- no inner scroll (log excluded);
- the board (`.cp__court`) whole once scrolled to and not covered;
- no covered controls, no clipped text, no overlap, no sideways overflow;
- hover layer on top;
- nothing off the board;
- configured cards and zones found.

**Before (v1 phase A, 2026-11-26, «workers/group-c1/data/before.txt» (فایل کارگاه طراحی؛ در این زیپ نیست) and «workers/group-c1/games/coup/REPORT.md» (فایل کارگاه طراحی؛ در این زیپ نیست)):**
- Measured at 2560×1440, 1920×1080, 1440×900, 768×1024 and 390×844 (not 2560×1215).
- The largest card is the own influence, 74 px wide (`4.6rem`); the opponent's are 42 px (`2.6rem`). Both are smaller than the reference's 114.
- Page scroll: 0 at all three desktop sizes, 128 px at 768.
- The rail is 296 px, and the tutorial card is a row in the dock.

## 4. Images
The live screenshots time out in the extension (TM, Gaia), so the visual target is [«میز بازی‌ها: گروه‌ها ۲» › 11. کودتا (گروه ج۱)](https://claude.ai/artifact/V1bByScrS1HonALjhJMk6Q#page-coup) plus the tab sheets `cp2-coup-{768x1024,390x844}-tabs.png`.

## 5. What the proof can't do in CSS (code only)
- The merged bar as one DOM row: the proof overlays `.tbl-dock` with `position: fixed`.
- The actions and answers in the merged top bar (artboard): the renderer has no `DockSlot`, so the tiles and buttons stay in the own area even in the frame (`renderer.tsx:155-177`).
- The centre row (court deck, treasury, enlarged claim card) and the revealed-influences bar don't exist in the tutorial DOM: §6.2.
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

### 6.2 Code changes, file:line (`games/coup/src/`)
| # | file:line | today | change |
| --- | --- | --- | --- |
| C1 | `renderer.css:95-96` (`.cp-card--md` img 4.6rem × 6.3rem, `.cp-card--sm` 2.6rem × 3.6rem), `:16` (`.cp__court` auto-fit 8.4rem) | influences 74 and 42 px wide (reference 114) | every influence 114×156 (aspect 102/140); opponents' boxes in a centred row, at least 260 wide |
| C2 | `renderer.tsx:103-108` (`.cp-center` only when `framed`) | tutorials show no court deck and no treasury | render the centre row in tutorials too: court deck (a back, 114×156, with the count) + treasury (coins, `50 − Σ coins`) |
| C3 | `renderer.tsx:86-93` (`.cp-claim`: a text banner with a 1.2rem thumb) | the action on the table is text only | the claimed character's card at 145×199 beside the text, in the centre row, as on the artboard |
| C4 | `renderer.tsx:155-183` (answers, actions, then the influences) | the own influences sit under the 7 action tiles | influences first (the own box), then the answers and actions; on desktop the actions and answers go to the merged top bar via `DockSlot` (the renderer imports none today, `:6`) |
| C5 | – (not rendered) | no revealed-influences bar | per character: its card (58 wide) + 3 pips, the revealed ones off, as on the artboard (no pip art exists; HTML stand-in) |
| C6 | `renderer.tsx:188-192` (`.cp-log` when `!framed`), `:102` (`TurnIndicator` when `!framed`) | repeat the shell's move log and status | removed once tutorials use the BGA frame |
| C7 | – (no hover handler on `.cp-card`) | no preview | hover or focus on a face-up influence shows a 240 px preview in a portal on `<body>` (`createPortal`, `position: fixed`, `--z-pop`), placed with `bgvPlaceLayer`; reset `translate` and `transform`; re-place on ResizeObserver and image load |

### 6.3 Assets delivered (owner's second GPT batch, 2026-11-29; `E:/AI/Claude/bgv-layout/GPT-ASSETS/OUT/coup/`, naming in «OUT/SOURCES.md» (فایل کارگاه طراحی؛ در این زیپ نیست))
- **Delivered:** the 5 characters and the back at 230×316 (about 2.25× the old 102×140, the same layout).

| # | copy and code | today | after |
| --- | --- | --- | --- |
| A1 | copy `OUT/coup/*.png` → `games/coup/src/art/` (replace; same names, `renderer.tsx:7-12` unchanged) | 102×140 art drawn at 114×156 and 145×199 | sharp at every size |

## 7. Open
1. **Phone tab order:** step 0 asks for an action tile, which is in «نفوذهای من», the second tab. Until C4 puts the actions in the bar, start on that tab when it is the learner's move?
2. Not seen at step 0: `.cp-claim`, `.cp-resp`, `.cp-ex` and revealed cards. CSS places and sizes them, but they are not measured live.

**Decided (leader, CP3 2026-11-29):** the step-0 tab question: shell item SH16 (§6.1) opens the tab that holds the expected action when it is the learner's move.
