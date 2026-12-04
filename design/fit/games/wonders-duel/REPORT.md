# 7 Wonders Duel («عجایب هفت‌گانه: دوئل») v2: BGA layout on the live page (CP3, prepared offline 2026-11-28; live run done 2026-11-29)

**Rule 2 (owner, 2026-11-27): exactly like BGA.**
- The page scrolls.
- No component scrolls inside itself; the log feed is the only exception.
- Nothing is shrunk to fit one screen.
- Cards are at least BGA's size.
- There is one merged top bar.

**Sources**
- **Design target:** [«میز بازی‌ها: گروه‌ها ۲» › 28. عجایب هفت‌گانه: دوئل (گروه د۲)](https://claude.ai/artifact/V1bByScrS1HonALjhJMk6Q#page-wonders-duel), built by `group-d2-v2/tools/games/wonders-duel.js` (CP1 and CP2 passed).
- **Zones:** `../../frames/group-d2/bga-zones.md`, CP2 row «7 Wonders Duel».
- **BGA reference:** «ref/bga-capture/wonders-duel/» (فایل کارگاه طراحی؛ در این زیپ نیست) (table 954519620, "fit to screen" play block 1673×943).

**Live table:** the tutorial `/tables/c78a2d3c-daf1-4b72-aee9-fe947a84979f`, as Metiow in the owner's Chrome.
- Tutorials render in `GameView` without the BGA shell variant (`Table.tsx:701`). Real tables use `FrameView`; decided: option A, see `../../frames/group-d2/SHELL-6.1.md` and §6.1 SH6.
- **Step 0:** pick «باغ‌ها», then «ساختن» (`rules.ts:304-317`, steps `:493-499`). Late Age III: 8 cards (4 face-down at row 0, 4 face-up at row 1), military 3 toward the opponent, coins 12 / 18, two wonders each (one built), 7 built cards each, 5 progress tokens on the board.

## 1. Files
| file | what |
| --- | --- |
| `fit-proof.css` | the game part, scoped to `html.fp-wonders-duel`. It is added after the shared shell part, `../../frames/gd-shell.css` (rail 240, merged top bar, tutorial card collapsed, rail sticky only when it fits, hover portal, phone tabs). |
| `config.js` | the table path; the board, cards and zones the runner must find (a run that finds none FAILS); hover sources; phone tabs |
| `fit-proof.css` | the pastes for the live run, each 3 KB or less (11 chunks). `00-ORDER.md` gives the order: TM's generic audit, harness and place chunks 01–08b, then `20-…30-…` from this folder. Built by `group-d2-v2/tools/chunk.js wonders-duel`, which syntax-checks every chunk. |
| `data/` | the live measurements (written at the Chrome turn) |

Lint: `node group-d2-v2/tools/lint.js wonders-duel` finds all 46 classes used by the proof in the live code (0 missing); game selectors grepped against the tutorial branch.

## 2. Zone table (BGA → ours on the live DOM)
| | BGA (capture) | ours, live DOM | how (proof) | code (§6.2) |
| --- | --- | --- | --- | --- |
| A | top bar + instruction line | `.tbl-top` sticky, with `.tbl-dock` laid over the game bar's middle | shell CSS + `--fp-bar-*` measured by JS | SH1, SH5 |
| B | wonder column (opponent's top, own bottom) | both `.wd-city__wonders` in the left column, 2 × 200 (230 / 150) | each `section.wd-city` is a subgrid over the wonder + middle columns (no DOM move) | P2, P4 |
| C | middle: opponent's strip, Age pyramid, own strip | `.wd-city__head` + `.wd-city__cols` (cards 65×99), `section.wd-age` (`.wd-pyr` cards 105×160, 120 / 88), `.wd-acts` under it | grid rows; `--cw/--ch` on `.wd-pyr` | P1, P5 |
| D | board column: military track vertical + progress tokens | `section.wd-board` turned 90° (opponent's capital on top), long side `min(100vh − 96px, 1100px) × 0.9` | `rotate` + negative margins (layout box = turned size) | P3 |
| E | discards below the fold | not rendered in the live tutorial branch | – | – |
| F | rail 240 + log | `.tbl-rail` 240; `.tbl-moves` the only feed; `p.wd-last` hidden | shell + CSS | SH3, SH4, P6 |
| hover | – | preview: a pyramid card at 236, a wonder at 396, a built card, cloned into a portal on `<body>`, `--z-pop`, `bgvPlaceLayer` + `translate: none` + `__fixLeft` | shared JS + CSS zoom | P7 |
| tabs | BGA mobile | «عصر و نوار نظامی \| عجایب \| بازیکنان»; board flat at the tab width under my strip; wonders 2 per row at 768, full row at ≤600 | shared JS + CSS | SH9, SH13–SH15 |

Pyramid cards overlap by the game's rule (a covered card is unavailable). This is the approved exception: gd-run's overlap count for `.wd-pyr` cards is expected and is not a rule 2 failure.

## 3. Measurements
**Live run 2026-11-29 (Claude in Chrome, Metiow, the tutorial table): after the proof, rule 2 PASSES at 2560×1215, 1920×1080 and 1440×900 and in every 768 and 390 tab.** Raw lines, with every fix made during the run, are in `data/live-2026-11-29.txt`:

```
# 7 Wonders Duel, live CP3 run 2026-11-29 (tutorial /tables/c78a2d3c-..., late Age III). Columns as in ticket-to-ride/data. BGA: play block fits the screen, pyramid card ~105 @1920.
before-2560 / 1920 / 1440 | pyramid 4+4 @74x99, wonders 4@90x59, built 12@51x38 | rail 296 | FAIL boardWhole at 2560/1920 (1440 PASS rule 2), all < BGA
after-2560x1215 | page 1215 | pyramid 120x183, wonders 230x150, built 74x113 | rail 240 sticky | pop inline-start, translate none, on body | inner 0 | PASS
after-1920x1080 | page 1080 | pyramid 105x160, wonders 200x131, built 65x99 (block fits the screen, as BGA) | rail 240 sticky | pop inline-start | inner 0 | PASS
after-1440x900  | page 900  | pyramid 88x134, wonders 150x98, built 55x83 | rail 240 sticky | pop inline-start | inner 0 | PASS
after-768x1024 [عصر و نوار نظامی] pyramid 88x134, built 55x83 / [عجایب] wonders 356x233 / [بازیکنان] | tabs visible | inner 0 | PASS x3
after-390x844 [عصر و نوار نظامی] pyramid 52x80, built 32x49 / [عجایب] wonders 342x224 (full row) / [بازیکنان] | tabs visible | inner 0 | PASS x3
# pyramid overlap: the game's rule; the pyramid is the tagged board, so the audit's overlap check skips it (approved exception)
# fix during the run: phone wonder tiles (text tiles) get the card aspect 240/157 and 16/13 px text (were 342x28 at 9-11 px)
```

Runner checks per run:
- no inner scroll (log excluded);
- the board whole once scrolled to and not covered;
- no covered controls, no clipped text, no overlap, no sideways overflow;
- hover layer on top;
- nothing off the board;
- configured cards and zones found.

Animations are paused while measuring (resting layout). The «before» runs show the live site today.

**Before (v1 phase-A measures, «workers/group-d2/games/wonders-duel/REPORT.md» (فایل کارگاه طراحی؛ در این زیپ نیست), and the inventory):**
- Pyramid cards are 74×99 (`4.6 × 6.2rem`), built cards 51×38, wonders 90 at 85 % opacity, all centred in one column.
- The board is a 704 px horizontal strip between the cities.
- The rail is 296 px; the tutorial card is a row in the dock.

## 4. Images
The live screenshots time out in the extension (TM, Gaia), so the visual target is [«میز بازی‌ها: گروه‌ها ۲» › 28. عجایب هفت‌گانه: دوئل (گروه د۲)](https://claude.ai/artifact/V1bByScrS1HonALjhJMk6Q#page-wonders-duel) plus the tab sheets.

## 5. What the proof can't do in CSS (code only)
- The merged bar as one DOM row: the proof overlays `.tbl-dock` with `position: fixed`.
- The hover preview as a real component: the proof clones the card.
- The vertical board is a CSS turn of the horizontal art (tokens and pawn turn with it, as on the artboard). The code can ship the same transform or a vertical board art (P3).
- 900–1199 px: the three columns do not fit beside a 240 rail, so the proof keeps one column there (board flat). The artboard has no size in that range.
- In the «عجایب» tab the opponent's wonders come first (DOM order; the artboard shows mine first). Reordering would also reorder the cities in the other tab.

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

### 6.2 Code changes, file:line (`games/wonders-duel/src/`)
| # | file:line | today | change |
| --- | --- | --- | --- |
| P1 | `renderer.css:66` (`.wd-pyr{--cw:4.6rem;--ch:6.2rem}`), `:88` (≤480), `:13`, `:15`, `:21` (card text, cost icons) | pyramid cards 74×99 | `--cw` 105 at 1600–2399, 120 at ≥2400, 88 at ≤1599 and tablet, `min(88px, (100vw − 48px)/6.56)` on phone; `--ch = --cw × 183/120`; band `cw/9.5`, name `cw/8.5`, icons `cw/6` |
| P2 | `renderer.tsx:180-257`, `:95-112` (`City`), `renderer.css:2` (`.wd` one column) | everything stacked and centred | ≥1200: three columns (wonders \| middle \| board), LTR like BGA: each city's wonders go to the wonder column (opponent's top, own bottom), its head and strip to the middle |
| P3 | `renderer.tsx:193-207`, `renderer.css:120` (`.wd-board{inline-size:min(100%,44rem)}`) | horizontal strip | ≥1200: vertical board column, long side `min(100vh − 96px, 1100px) × 0.9`, opponent's capital on top; flat at the column width below |
| P4 | `renderer.css:31` (`.wd-wonder--sm{5.6rem;opacity:.85}`), `renderer.tsx:106` | wonders 90 px, dimmed | 200 / 230 / 150 in a 2-column grid (1 column at 1200–1365), full opacity; phone: 2 per row at 768, full row at ≤600 |
| P5 | `renderer.css:12` (`.wd-card--sm{3.2rem × 2.4rem}`), `:43` (stack gap 2px), `renderer.tsx:107-112` | built cards 51×38 | `cw × 0.62` wide, aspect 120/183 (65×99 at 1920), text 10 px, stack gap 4, strip gap 8 |
| P6 | `renderer.tsx:254-256` (`p.wd-last`), `:181` (`TurnIndicator`), both `!framed` | repeat the log and the status | hidden; the city head's name + coins (tsx:102-103) stay as the strip label (the artboard has them) |
| P7 | `renderer.css:71` (`button.wd-slot:hover` lift), native `title` (tsx:74, 104, 110, 203-204) | no preview | hover/focus on a pyramid card, wonder or built card shows a preview in a portal on `<body>` (`createPortal`, `position: fixed`, `--z-pop`), placed with `bgvPlaceLayer`; reset `translate`/`transform` |

## 6.3 Assets delivered (owner's GPT batch, accepted by the leader 2026-11-29)
- **Delivered:** `wd-w3, w4, w7, w8, w10, w11, w12.png` (480×314); they are renderer `WONDERS` ids 0, 1, 4, 5, 7, 9 and 11 (Appian Way, Circus Maximus, Great Lighthouse, Hanging Gardens, Piraeus, Sphinx, Temple of Artemis). Source: `GPT-ASSETS/OUT/wonders-duel/`.
- **Code item A1:** copy them into `games/wonders-duel/src/art/` with the same names, and map wonder id → file (0→w3, 1→w4, 4→w7, 5→w8, 7→w10, 9→w11, 11→w12, plus the existing w1/w2/w5/w6/w9). The artboard's three «not in the art pack» placeholders are gone: Nilufar now shows Colossus (w2), Appian Way (w3), Hanging Gardens (w8) and Sphinx (w11). CP2 artboards re-rendered: `compare/cp2-wonders-duel-*`.

## 7. Open
1. Live run: done 2026-11-29 (§3).
2. Wonders tab order (mine first) needs the JSX change in P2.
