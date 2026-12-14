# Set («ست») v2: BGA-stand-in layout on the live page (CP3, prepared offline 2026-11-29)

**Rule 2 (owner, 2026-11-27): exactly like BGA.** The page scrolls; no component scrolls inside itself (the log feed is the only exception); nothing shrinks to fit; cards at least the reference size; one merged top bar.

**Sources**
- **Design target:** [«میز بازی‌ها: گروه‌ها ۲» › 17. ست (گروه ج۲)](https://claude.ai/artifact/V1bByScrS1HonALjhJMk6Q#page-set) (CP1 and CP2 passed), module `group-c2-v2/tools/games/set.js`.
- **Zones:** `group-c2-v2/work/set-zones.md` and `../../frames/group-c2/bga-zones.md` (CP2 table).
- **Reference:** not on BGA; stand-in BGA «Point Salad» «ref/bga-capture/point-salad/» (فایل کارگاه طراحی؛ در این زیپ نیست) (table 954539342, 2p): player areas stacked in the main column, MARKET 3 columns of cards 100×140 at the right.

**Live table:** the tutorial `/tables/aa698f1e-53d5-4896-b011-4a1043f5e17b` («workers/group-c2/TABLES-CREATED.md» (فایل کارگاه طراحی؛ در این زیپ نیست)), as Metiow in the owner's Chrome. Tutorials render in `GameView` without the BGA variant (`Table.tsx:701`); real tables use `FrameView`; decided: option A (§6.1 SH6).

**Tutorial step 0** (`rules.ts:125` deal, `:234-242` steps): 2 players, real time, 12 cards on the table (`rules.ts:116`; 2 of them PNG faces, ids 2 and 57, the rest the renderer's vector cards), deck 3, nobody has a set yet (empty trays). `need` = `table` only; found-set cards first appear after step 0.

## 1. Files
| file | what |
| --- | --- |
| `fit-proof.css` | the game part, scoped to `html.fp-set`, added after the shared shell part `../../frames/gd-shell.css` (rail 240, merged top bar, tutorial card collapsed at the foot of the rail, rail sticky only when it fits, hover portal, phone tabs). |
| `config.js` | table path; board, cards and zones the runner must find (a run that finds none FAILS); hover sources; phone tabs. |
| `fit-proof.css` | the pastes for the live run, each ≤ 3 KB, order in `00-ORDER.md` (TM generic chunks 01–08b, then `20-…` from this folder: 11 chunks, 3 of them CSS). Built by `group-c2-v2/tools/chunk.js set` (syntax-checked, «all chunks ok»). |
| `data/` | the live measurements (written at the Chrome turn). |

Lint: `node group-c2-v2/tools/lint.js set` finds all 37 classes used by the proof in the live code (0 missing).

## 2. Zone table (reference → ours on the live DOM)
| | reference (Point Salad) | ours, live DOM | how (proof) | code (§6.2) |
| --- | --- | --- | --- | --- |
| A | top bar + instruction line | `.tbl-top` sticky, `.tbl-dock` (status, clock, tutorial buttons) over the game bar's middle | shell | SH1, SH5 |
| B | MARKET column, 3 columns of cards 100×140 | right column fixed at 3 × card + 44: `.set__status` header (deck, on the table), `.set__board` 3 columns on the felt, cards 150×186 (116 below 1800, 176 at ≥2400), `.set__count` + `.set__bar` under it (not sticky), `.set__last` at the foot | `.set` grid `1fr \| market`, LTR | T1, T2, T3 |
| C | `#main-column`: one area per player stacked, own at the bottom | `.set__players` left column, one box per `section.set-seat`, yours last (`order: 9`) with the seat-1 ring; header name + score, meta (sets, wrong claims); `.set-seat__tray` found cards 114×141 (132 at ≥2400) in groups of 3 (a 10 px gap before every 4th card) | grid col 1 | T4 |
| F | rail 240 + log | `.tbl-rail` 240, `.tbl-moves` the only feed | shell | SH3, SH4 |
| hover | – | card preview: a PNG face's `<img>`, or the whole vector card (button clone, stripes from the page's `<defs>`), in a portal on `<body>` at 300 px with the card's name, `--z-pop`, `bgvPlaceLayer` + `translate: none` + `__fixLeft` | shared JS + CSS | T5 |
| tabs | BGA mobile: one column, 57×80 cards | «میز \| ست‌ها \| بازیکنان»: header + 3 × 4 grid (≈99 at 390, 150 on tablet) + count + bar / found sets, yours first (one set per row on phone, two on tablet at 104) / rail | shared JS + CSS | SH9, SH13–SH15 |

Board height at the three desktop sizes (4 rows): 1440 ≈ 630, 1920 ≈ 798, 2560 ≈ 926; each fits one screen under the bar. A stuck table (+3 cards = 5 rows) at 2560 would be ≈ 1154 and not fit 1215 minus the bar (not at step 0).

## 3. Measurements
**Live run 2026-11-29 (Claude in Chrome, Metiow, the tutorial table): after the proof, rule 2 PASSES at 2560×1215, 1920×1080 and 1440×900 and in every 768 and 390 tab** (leader accepted CP3, 2026-11-29). Raw lines, with any fix made during the run, are in `data/live-2026-11-29.txt`:

```
# Set, live CP3 run 2026-11-29 (Claude in Chrome, Metiow, tutorial /tables/aa698f1e-...). Columns as in sushi-go/data. No sets found yet at step 0 (found null: CSS-only).
before-2560x1215 | page 1215 | table 12@124x154 | rail 296 | PASS (rule 2 already holds live; layout not BGA-like, rail 296)
before-1920x1080 | page 1159 | table 12@124x154 | rail 296 | PASS
before-1440x900 | page 1210 | table 12@124x154 | rail 296 | PASS
after-2560x1215 | page 1273 | table 12@176x218 | rail 240 sticky | pop inline-end, on body | inner 0 | PASS
after-1920x1080 | page 1144 | table 12@150x186 (ref Point Salad 100x140) | rail 240 sticky | pop closed by a scroll event before the measure (same runner timing as Scout) | inner 0 | PASS
after-1440x900 | page 975 | table 12@116x144 | rail 240 sticky | pop inline-end, on body | inner 0 | PASS
after-768x1024 [میز | ست‌ها | بازیکنان] | table 12@150x186 | tabs visible | PASS x3
after-390x844 [میز | ست‌ها | بازیکنان] | table 12@99x123 | tabs visible | PASS x3
```

**Step-0 empty zones, artboard-proven:** at tutorial step 0 the found sets per player is still empty, so its size is not seen live. The rule is in `fit-proof.css` and is proven on the artboards: found-set cards 114×141 at 1920 (Point Salad 100×140); phone 107×132 (CP2 passed). Per the leader (2026-11-29) this counts as artboard-proven.

## 4. Images
Extension screenshots time out (TM, Gaia), so the visual target is [«میز بازی‌ها: گروه‌ها ۲» › 17. ست (گروه ج۲)](https://claude.ai/artifact/V1bByScrS1HonALjhJMk6Q#page-set) and the tab sheets [«میز بازی‌ها: گروه‌ها ۲» › 17. ست (گروه ج۲)](https://claude.ai/artifact/V1bByScrS1HonALjhJMk6Q#page-set).

## 5. What the proof can't do in CSS (code only)
- The merged bar as one DOM row (the proof overlays `.tbl-dock`).
- The hover preview as a real component (the proof clones the card).
- The market column as one box (header, grid and claim bar are siblings live, so they are three boxes in one column).
- Found sets as real groups (the tray is a flat list of cards; the proof spaces every third card).
- The deck image in the header: the tutorial draws a CSS stack (`.set__deck-stack`), the framed view the deck art.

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



### 6.2 Code changes, file:line (`games/set/src/`)
| # | file:line | today | change |
| --- | --- | --- | --- |
| T1 | `renderer.tsx:75-152` (`.set` children order), `renderer.css:2` | one centred column: status, board, claim bar, players under it | desktop = Point Salad block: found sets per player (left, own last) \| the market column (right) |
| T2 | `renderer.tsx:108-119` (`.set__board`), `renderer.css:14-17` (4 columns, `min(100%, 34rem)`), `:19-22` (`.set-card`) | 4 × 3 grid capped at 34rem: cards ≈ 125 wide at most | 3 × 4 grid, cards 150×186 (116 below 1800, 176 at ≥2400), fixed per tier; phone 3 per row (≈99) |
| T3 | `renderer.tsx:92-104` (`.set__status`, `.set__deck`, `:101` deck stack when not framed), `:121-135` (`.set__count`, `.set__bar`), `renderer.css:5-8`, `:32-34` (`.set__bar` sticky at the bottom) | status line above, a sticky claim bar below | one market box: header (on the table, deck art + count), grid, count + «ست!» + «پاک کردن» + the rule; not sticky |
| T4 | `renderer.tsx:137-151` (`.set__players`, `section.set-seat`), `:147` (flat tray), `renderer.css:36-46` (`auto-fill minmax(150px)`, `.set-mini{1.4rem}`) | small boxes in an auto-fill grid; found cards 22 px wide in one flat row | one area per player stacked, own last; each found set a group of 3 cards 114×141 (132 at ≥2400) |
| T5 | none (no preview) | – | hover/focus on a table or found card: preview in a portal on `<body>` (`createPortal`, fixed, `--z-pop`), `bgvPlaceLayer`, reset `translate`/`transform`, re-place on ResizeObserver and image load |
| T6 | `renderer.tsx:93-99` (`TurnIndicator` when `!framed`) | repeats the bar's status | hidden (merged bar) |


### 6.3 Assets delivered (owner's GPT batch 2, 2026-11-29)
| # | item | change |
| --- | --- | --- |
| A1 | copy `GPT-ASSETS/OUT/set/*` (81 files: 81 × 264×324) into `games/set/src/art/` (same names overwrite the earlier, lower-resolution files) | provenance: `GPT-ASSETS/OUT/SOURCES.md` § set |
| A2 | renderer | All 81 cards `set-00.png` … `set-80.png` (264×324), the site's own count / shape / colour / shading order. Today only 16 faces exist; the renderer can use images for every card. |

The artboards (`artboards/`) use this art; re-measured clean at all 10 sizes and tabs, card sizes unchanged (≥ reference).

## 7. Open
1. Live run: at the Chrome turn. Only tutorial step 0 (12 cards, 2 players, no found sets) is proven; the found-set groups and a stuck 15-card table are styled but not measured.
2. Board = `.set__board` (≈ 798 high at 1920, 630 at 1440, 926 at 2560): fits one screen at step 0.
3. The 2 PNG faces on the tutorial table are 132×162 art shown at 150 (176 at ≥2400), upscaled 1.14× (1.33×), next to sharp vector cards.
4. Missing art (owner list, `group-c2-v2/work/set-assets.md`): the other 66 faces as PNG if every card should be art; all faces at 2× for 2560.
