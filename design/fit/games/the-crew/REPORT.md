# The Crew: Planet Nine («کرو») v2: BGA layout on the live page (CP3, prepared offline 2026-11-29)

**Rule 2 (owner, 2026-11-27): exactly like BGA.** The page scrolls; no component scrolls inside itself (the log feed is the only exception); nothing shrinks to fit; cards at least BGA's size; one merged top bar.

**Sources**
- **Design target:** [«میز بازی‌ها: گروه‌ها ۲» › 21. کرو (گروه ج۲)](https://claude.ai/artifact/V1bByScrS1HonALjhJMk6Q#page-the-crew) (CP1 and CP2 passed), module `group-c2-v2/tools/games/the-crew.js`.
- **Zones:** `group-c2-v2/work/the-crew-zones.md` and the CP2 table in `../../frames/group-c2/bga-zones.md`.
- **BGA reference:** «ref/bga-capture/the-crew/» (فایل کارگاه طراحی؛ در این زیپ نیست) (table 954519721, Planet Nine, 4p spectator).

**Live table:** the tutorial `/tables/344b1c41-92ba-4392-a37a-6f7531207acb` («workers/group-c2/TABLES-CREATED.md» (فایل کارگاه طراحی؛ در این زیپ نیست)), as Metiow in the owner's Chrome. Tutorials render in `GameView` without the BGA variant (`Table.tsx:701`); real tables use `FrameView`; decided: option A (§6.1 SH6).
- **Step 0** (`rules.ts:196-201`, steps at `:207`): 2 players, **draft phase**, you are the commander. Three unowned task cards are buttons: pink 3 (order 1, hinted), yellow 7 (order 2), green 6; none has a delivered task picture, so each shows its card from the sprite. Your hand: pink 9 (a delivered `<img>` face), blue 2, yellow 1, rocket 4 (sprite), all disabled while drafting. The trick holds only the text «اول وظیفه‌ها پخش می‌شوند». Two crew boxes (you, your teammate), radio tokens shown.

## 1. Files
| file | what |
| --- | --- |
| `fit-proof.css` | the game part, scoped to `html.fp-the-crew`, added after the shared shell part `../../frames/gd-shell.css` (rail 240, merged top bar, tutorial card collapsed at the foot of the rail, rail sticky only when it fits, hover portal, phone tabs). |
| `config.js` | table path; board, cards and zones the runner must find (a run that finds none FAILS); hover sources; phone tabs. |
| `fit-proof.css` | the pastes for the live run, each ≤ 3 KB, order in `00-ORDER.md` (TM generic chunks 01–08b, then `20-…31-…` from this folder). Built by `group-c2-v2/tools/chunk.js the-crew` (syntax-checked: «all chunks ok», 12 chunks). |
| `data/` | the live measurements (written at the Chrome turn). |

Lint: `node group-c2-v2/tools/lint.js the-crew` finds all 47 classes used by the proof in the live code (0 missing).

## 2. Zone table (BGA → ours on the live DOM)
| | BGA (capture) | ours, live DOM | how (proof) | code (§6.2) |
| --- | --- | --- | --- | --- |
| A | top bar + instruction line | `.tbl-top` sticky, `.tbl-dock` (status, clock, tutorial buttons) over the game bar's middle | shell | SH1, SH5 |
| B | four corner player areas (hidden hand, name bar, tasks) | `.cw-crew`: one box per player (≥ 300 wide), spread to the two ends of the top row (`space-between`); name, counts, communicated card at 84, radio token 36 | `.cw` grid areas `crew / tasks trick / me`, LTR | P1, P2 |
| C | mission book (middle row, left) with the task cards | `.cw-tasks` as the book panel: task cards **84×132** (76 / 96) with order token, owner, status | grid area `tasks` | P3 |
| D | trick mat 2×2 (middle row, right), cards 84×132 | `.cw-trick` as the mat: 2 columns of **110×173** (96 / 128), min height of one card row (empty at step 0) | grid area `trick` | P4 |
| E | hand (player only; derived: bottom row) | `.cw-me` across the bottom row: `.cw-hand` cards **110×173** (96 / 128), side by side, wrap, no fan | grid area `me` | P5 |
| F | rail 240 + log | `.tbl-rail` 240, `.tbl-moves` the only feed | shell | SH3, SH4 |
| hover | – | preview at 300 px in a portal on `<body>`, only for the delivered `<img>` faces and task pictures (§7.3); `--z-pop`, `bgvPlaceLayer` + `translate: none` + `__fixLeft` | shared JS | P6 |
| tabs | BGA mobile: cards 47×67 and 39×61 | «میز و دست \| ماموریت و خدمه \| بازیکنان»: trick 2×2 at ≤ 120, hand 4 per row (110 on tablet); tasks 3 per row at ≤ 78 (84 on tablet) + crew boxes 2 per row; the rail | shared JS + CSS | SH9, SH13–SH15 |

The renderer keeps its space backdrop (`renderer.css:2-4`) behind every zone, as on the artboard; the zones sit on dark translucent panels so the light text stays readable.

## 3. Measurements
**Live run 2026-11-29 (Claude in Chrome, Metiow, the tutorial table): after the proof, rule 2 PASSES at 2560×1215, 1920×1080 and 1440×900 and in every 768 and 390 tab** (leader accepted CP3, 2026-11-29). Raw lines, with any fix made during the run, are in `data/live-2026-11-29.txt`:

```
# The Crew, live CP3 run 2026-11-29 (Claude in Chrome, Metiow, tutorial /tables/344b1c41-...). Columns as in sushi-go/data. Trick empty at step 0 (CSS-only).
before-1920x1080 | page 1080 | hand 4@46x66, task 3@52x75, task card 29x40 | rail 296 | FAIL boardWhole, noOverlap
after-2560x1215 | page 1215 | hand 4@128x201, task 3@116x197 | rail 240 sticky | pop inline-end | inner 0 | PASS
after-1920x1080 | page 1080 | hand 4@110x173 (BGA 84x132), task 3@104x178, task card 84x132 | rail 240 sticky | pop inline-end | inner 0 | PASS
after-1440x900 | page 900 | hand 4@96x151, task 3@96x166 | rail 240 sticky | pop inline-end | inner 0 | PASS
after-768x1024 [میز و دست | ماموریت و خدمه | بازیکنان] | hand 4@110x173 / task 3@112x167 / rail | PASS x3
after-390x844 [میز و دست | ماموریت و خدمه | بازیکنان] | hand 4@77x121 / task 3@105x158 / rail | PASS x3
```

**Step-0 empty zones, artboard-proven:** at tutorial step 0 the trick on the mat is still empty, so its size is not seen live. The rule is in `fit-proof.css` and is proven on the artboards: trick cards 110×173 at 1920, 128×201 at 2560; phone 120 px (CP2 passed). Per the leader (2026-11-29) this counts as artboard-proven.

## 4. Images
Extension screenshots time out (TM, Gaia), so the visual target is [«میز بازی‌ها: گروه‌ها ۲» › 21. کرو (گروه ج۲)](https://claude.ai/artifact/V1bByScrS1HonALjhJMk6Q#page-the-crew) and the tab sheets `cp2-the-crew-{768x1024,390x844}-tabs.png`.

## 5. What the proof can't do in CSS (code only)
- The merged bar as one DOM row (the proof overlays `.tbl-dock`).
- The hover preview as a real component (the proof clones the delivered images only).
- **Per-player corner areas holding that player's tasks and hidden hand** (BGA, artboard): live renders all tasks in one `.cw-tasks` list and the players in one `.cw-crew` list, so the proof shows a crew row on top and the tasks in the book panel. Moving tasks to their owner, the card-back «n کارت», and the bottom-left / bottom-right corners need JSX.
- The mission book text (what the tasks ask, attempts, trick n of 10) and the task/discard token grid under the mat: not in the live DOM.
- Trick-mat slots by seat (2×2 by corner, «نوبت شما» in your empty slot): live lists only the cards played so far.

## 6. Code changes
### 6.1 Shell, shared by group C (CODE-CHANGES v2 SH numbers; GLOBAL-SPEC v3)
| # | file:line | today | change |
| --- | --- | --- | --- |
| **SH6 + option A** (leader, 2026-11-29) | `apps/web/src/pages/Table.tsx:1482-1484` (`!t.isTutorial`, `FrameView` at `:1484`), `:701` (`GameView` classes), `apps/web/src/games/renderers.tsx:155` | real group C tables use `FrameView` (`table.css:246`: fixed, `overflow: hidden`, no page scroll); tutorials use plain `GameView` | add this game's bundle ref to a `BGA_LAYOUT` set (beside, not inside, `CONFIRMS_IN_RENDERER`). Real and tutorial tables both render through `GameView` with `tbl-screen--bga tbl-screen--<game>`; drop the `!t.isTutorial` branch. One frame for tutorial and real game, page scroll allowed (`../../frames/group-d2/SHELL-6.1.md`). |
| SH1 + SH2 | `Table.tsx:702-718` (`GameBar`), `:760-774` (`ActionDock`) | the dock (status, clock, tutorial buttons) is a row under the felt | one merged top bar: the status, clock and tutorial buttons go into the game bar (`BarSlot`); `.tbl-top` sticky. The proof lays `.tbl-dock` over the bar's free middle. |
| SH5 | `Table.tsx:760-774` (`.tbl-tutorial` in the dock) | the tutorial card is a full-width row under the table | foot of the rail, under the player cards; collapsed to title + «بیشتر ▾». When open, capped at `min(33dvh, free space)` and only its text scrolls (`data-scroll-ok`). The proof appends it to `.tbl-rail`, order 9. |
| SH3 + SH4 + SH11 | `packages/ui/src/bgv/tokens.css:355` (`--rail-w:296px`), `apps/web/src/styles/table.css:29-30`, `bundle.css:432` | rail 296; it scrolls inside itself; names are cut by an ellipsis | rail 240; `overflow: visible`, only `.tbl-moves` is a feed; sticky only when the whole rail fits (a measured class); names wrap |
| SH7 + SH8 | the renderer's card hover (a lift only, no preview) | no preview | the preview goes in a portal on `<body>`: `position: fixed`, `--z-pop`, placed by `bgvPlaceLayer`. Reset `translate`/`transform`; `__fixLeft` handles the RTL scrollbar; re-place on ResizeObserver and image load. |
| SH9 + SH10 + SH13–SH15 | `.bgv-app__main` / `bundle.css:345` gutters, `table.css:94` grid rows, `bundle.css:786-791` (phone) | wide gutters; the table is stretched to the window height; on phone the rail strip scrolls sideways and there are no tabs | gutters 8 + 4 on phone; grid rows `gamebar auto 1fr`; phone and tablet = the game bar and a tab bar as one sticky header, player cards wrap, the game title wraps (GLOBAL-SPEC v3 §5). Per-game tab list: `config.js`. |

### 6.2 Code changes, file:line (`games/the-crew/src/`)
| # | file:line | today | change |
| --- | --- | --- | --- |
| P1 | `renderer.tsx:97-159` (`.cw` children: tasks, crew, trick, me), `renderer.css:2` (`.cw` one centred column) | tasks, crew pills, trick, hand stacked and centred | desktop = BGA compass: corner areas (top-left / top-right / bottom-left / bottom-right), mission book + trick mat in the middle row, the hand in the bottom row between the lower corners, the token grid under it |
| P2 | `renderer.tsx:118-129` (`.cw-crew`, `.cw-mate`), `renderer.css:35-36` | one pill per player | one corner area per player: hidden hand (back + count), name bar with tricks won, that player's task cards, communicated card or radio token |
| P3 | `renderer.tsx:101-116` (`.cw-tasks`, `.cw-task`), `:58` (`nineLabel`: a sm card), `renderer.css:13` (`.cw-card--sm` 1.8×2.5rem), `:19-20`, `:80` (`.cw-task__img` 56 px) | task cards ≈29×40 (sprite) or 56 px pictures in one centred list | task cards 84×132 (76 / 96); unowned tasks in the mission book, owned tasks in their owner's corner |
| P4 | `renderer.tsx:131-138` (`.cw-trick`), `renderer.css:45` | the trick as a centred row of 46×66 cards | 2×2 mat by seat, cards 110×173 (96 / 128), «نوبت شما» in your empty slot |
| P5 | `renderer.tsx:141-157` (`.cw-me`, `.cw-hand`), `renderer.css:12` (`.cw-card--md` 2.9×4.1rem), `:54`, `:56` (`margin-inline-start:min(-0.7rem,…)` fan), `:58`, `:68` (phone 2.45rem) | hand 46×66 in an overlapping fan (smaller than BGA's 84×132) | hand 110×173 (96 / 128), side by side, wraps; phone 4 per row |
| P6 | none (no preview) | – | hover/focus on a hand, trick, task or communicated card: preview in a portal on `<body>` (`createPortal`, fixed, `--z-pop`) at 300 px, `bgvPlaceLayer`, reset `translate`/`transform`, re-place on ResizeObserver and image load; sprite cards need the sheet on the preview too |
| P7 | `renderer.tsx:98` (`TurnIndicator` when `!framed`) | repeats the bar's status | hidden (merged bar) |


### 6.3 Assets delivered (owner's GPT batch 2, 2026-11-29)
| # | item | change |
| --- | --- | --- |
| A1 | copy `GPT-ASSETS/OUT/the-crew/*` (86 files: 77 × 200×314, 1 × 640×400, 8 × 200×200) into `games/the-crew/src/art/` (same names overwrite the earlier, lower-resolution files) | provenance: `GPT-ASSETS/OUT/SOURCES.md` § the-crew |
| A2 | renderer | Replace the sprite (`art/cards-space.webp`) with `the-crew-<b|g|p|y><1-9>.png` and rockets «the-crew-r1..r4.png» (تصویر در این زیپ نیست؛ متن کافی است) (200×314), back `the-crew-back.png`; all 36 task cards `the-crew-task-<suit><n>.png`; order tokens `the-crew-order-1..5`, `-gt`, `-gtgt`, `-gtgtgt`, `-last` and `the-crew-radio-used.png` (200×200). `the-crew-mission-book.png` (640×400) is optional (the artboard keeps the HTML mission text for readability). |

The artboards (`artboards/`) use this art; re-measured clean at all 10 sizes and tabs, card sizes unchanged (≥ reference).

## 7. Open
1. Live run: at the Chrome turn.
2. `need` is hand + tasks only: at step 0 (draft) the trick is empty, so trick cards are listed but not required. The board is `.cw-trick` (the mat, empty but sized at step 0).
3. Hover is limited to the delivered `<img>` faces (pink 9 in the step-0 hand; the four task pictures are not in this mission). Sprite cards are not previewed: their sheet comes from `.cw--space .cw-card` and is lost on a clone in `<body>` (the hashed sprite URL can't be written in the proof).
4. Missing art (owner list, `group-c2-v2/OWNER-ASSETS.md`): the remaining card faces (11 delivered) and task cards (4 delivered: b7, g4, p5, y9).
