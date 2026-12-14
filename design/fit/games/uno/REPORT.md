# UNO («اونو») v2: analogue layout on the live page (CP3, prepared offline 2026-11-29)

**Rule 2 (owner, 2026-11-27): exactly like BGA.** The page scrolls; no component scrolls inside itself (the log feed is the only exception); nothing shrinks to fit; cards at least the reference size; one merged top bar.

**Sources**
- **Design target:** [«میز بازی‌ها: گروه‌ها ۲» › 13. اونو (گروه ج۲)](https://claude.ai/artifact/V1bByScrS1HonALjhJMk6Q#page-uno) and [«میز بازی‌ها: گروه‌ها ۲» › 13. اونو (گروه ج۲)](https://claude.ai/artifact/V1bByScrS1HonALjhJMk6Q#page-uno) (CP1 and CP2 passed; leader: the opponents' grid wraps for 10), module `group-c2-v2/tools/games/uno.js`.
- **Zones:** `group-c2-v2/work/uno-zones.md` and the CP2 table in `../../frames/group-c2/bga-zones.md`.
- **Reference:** UNO is not on BGA. Analogue (leader): 6 nimmt! («ref/bga-capture/six-nimmt/» (فایل کارگاه طراحی؛ در این زیپ نیست)) + Lost Cities («ref/bga-capture/lost-cities/» (فایل کارگاه طراحی؛ در این زیپ نیست): deck + discard, card 113×177, hand strip).

**Live table: none yet.** «workers/group-c2/TABLES-CREATED.md» (فایل کارگاه طراحی؛ در این زیپ نیست) has only a finished 10-player bot table for UNO, so `config.js` has `path: null`. **A UNO tutorial must be opened at the Chrome turn** (game page → tutorial) and its `/tables/<id>` written into `config.js` before `__gdAll('uno')`. Tutorials render in `GameView` without the BGA variant (`Table.tsx:701`); real tables use `FrameView`; decided: option A (§6.1 SH6).
- **Step 0** (`rules.ts:359-364`, deal at `:199-207`, steps at `:651`): 2 players, your turn; top card red 5; your hand red 7 (hinted), green +2, wild, yellow 8, red 8 (red 7, red 8 and the wild are playable and lifted); the opponent box shows 7 cards; draw pile with its count. No alert, panel or colour picker at step 0; no scores table (one hand, no target).

## 1. Files
| file | what |
| --- | --- |
| `fit-proof.css` | the game part, scoped to `html.fp-uno`, added after the shared shell part `../../frames/gd-shell.css` (rail 240, merged top bar, tutorial card collapsed at the foot of the rail, rail sticky only when it fits, hover portal, phone tabs). |
| `config.js` | table path (`null` until a tutorial is opened); board, cards and zones the runner must find (a run that finds none FAILS); hover sources; phone tabs. |
| `fit-proof.css` | the pastes for the live run, each ≤ 3 KB, order in `00-ORDER.md` (TM generic chunks 01–08b, then `20-…30-…` from this folder). Built by `group-c2-v2/tools/chunk.js uno` (syntax-checked: «all chunks ok», 11 chunks). **Rebuild after writing the tutorial path into `config.js`.** |
| `data/` | the live measurements (written at the Chrome turn). |

Lint: `node group-c2-v2/tools/lint.js uno` finds all 44 classes used by the proof in the live code (0 missing).

## 2. Zone table (analogue → ours on the live DOM)
| | analogue | ours, live DOM | how (proof) | code (§6.2) |
| --- | --- | --- | --- | --- |
| A | top bar + instruction line | `.tbl-top` sticky, `.tbl-dock` (status, clock, tutorial buttons) over the game bar's middle | shell | SH1, SH5 |
| B | opponents (Lost Cities band; 6 nimmt! rail panels) | `.uno-rail` as a wrapping grid of boxes `repeat(auto-fill, minmax(250px, 300px))` (9 opponents wrap, never a sideways strip); fan of backs 32×46, name wraps (no ellipsis), card count | `.uno` grid, one column | P1, P2 |
| C | shared table zone + deck / discard (113×177) | `.uno__meta` strip (hand, colour, direction) over `.uno-table` on the felt: draw pile and discard **150×209** (132 below 1800, 170 at ≥2400) | CSS | P3 |
| D | hand board / hand strip | `.uno-hand` (static, not sticky): cards **132×184** (120 / 150), side by side, wrap, no fan; playable lifted, the rest dimmed | CSS | P4 |
| E | rail 240 + log | `.tbl-rail` 240, `.tbl-moves` the only feed; the renderer's own `.uno-log` list is hidden (it repeats the rail log) | shell + CSS | SH3, SH4, P5 |
| hover | – | the card cloned whole (`zoomClone`) into a portal on `<body>` at 300 px; the colour variables set on `.uno` are given back on `.gd-pop`; `--z-pop`, `bgvPlaceLayer` + `translate: none` + `__fixLeft` | shared JS | P6 |
| tabs | – | «میز و دست \| بازیکنان»: opponents 2 per row (3 on tablet), piles ≈119 (150 on tablet), hand 4 per row (120 on tablet) | shared JS + CSS | SH9, SH13–SH15 |

Cards take the delivered art's shape (132×184) instead of the renderer's 5 / 7.4, so the printed faces fill the card box.

## 3. Measurements
**Live run 2026-11-30 (Claude app built-in browser pane, M3tiow, fresh tutorial `/tables/0e4c0909-6e27-421b-9f4f-253ed17329ea`): after the proof, rule 2 PASSES at 2560×1215, 1920×1080 and 1440×900 and in every 768 and 390 tab.** Raw lines (timestamped, per the anti-stall rule):

```
# Uno, live CP3 run 2026-11-29T22:07:07Z (built-in browser pane, M3tiow, fresh tutorial /tables/0e4c0909-6e27-421b-9f4f-253ed17329ea, harness on robots.txt). Columns as in sushi-go/data.
01:37:07 tutorial started (POST /api/tutorials/uno/start {restart:false} -> 200)
01:39:24 harness loaded in the pane (one paste + decode + eval)
01:40:12 before-2560x1215 | page 1215 | hand 5@74x110, top 122x169, draw 108x160, opponent box 72x56 | rail 296 | FAIL boardWhole, noOverlap
01:40:12 after-2560x1215 | page 1215 | hand 5@150x209, top 190x251, draw 170x237, opponent box 300x76 | rail 240 sticky | pop inline-end | inner 0 | PASS
01:40:33 before-1920x1080 | page 1218 | hand 5@74x110, top 122x169, draw 108x160 | rail 296 | FAIL boardWhole, noOverlap
01:40:33 after-1920x1080 | page 1080 | hand 5@132x184 (ref Lost Cities 113x177), top 168x221, draw 150x209, opponent box 300x76 | rail 240 sticky | pop inline-end | inner 0 | PASS
01:40:54 before-1440x900 | page 1218 | hand 5@74x110 | rail 296 | FAIL boardWhole, noOverlap
01:40:54 after-1440x900 | page 900 | hand 5@120x167, top 148x195, draw 132x184 | rail 240 sticky | pop inline-end | inner 0 | PASS
01:41:12 after-768x1024 [میز و دست] | page 1068 | hand 5@120x167, top 168x221, draw 150x209, opponent box 237x56 | tabs visible | inner 0 | PASS
01:41:12 after-768x1024 [بازیکنان] | page 1024 | tabs visible | inner 0 | PASS
01:41:38 after-390x844 [میز و دست] | page 1085 | hand 5@77x108, top 133x176, draw 119x166, opponent box 171x56 | tabs visible | inner 0 | PASS
01:41:38 after-390x844 [بازیکنان] | page 844 | tabs visible | inner 0 | PASS
01:41:38 tab closed. Tutorial is 2 players, so the 10-player wrap is artboard-proven (uno-10p).
```

**Step-0 empty zones, artboard-proven:** the tutorial is 2 players, so the opponents' grid wrapping for 10 players is proven on the artboard `uno-10p` (5 + 4 at 1920, all 9 visible; phone strip lists all 10), not seen live.

## 4. Images
Extension screenshots time out (TM, Gaia), so the visual target is [«میز بازی‌ها: گروه‌ها ۲» › 13. اونو (گروه ج۲)](https://claude.ai/artifact/V1bByScrS1HonALjhJMk6Q#page-uno), «cp2-uno-10p-1920x1080-full.png» (تصویر در این زیپ نیست؛ متن کافی است) and the tab sheets `cp2-uno-{768x1024,390x844}-tabs.png`, `cp2-uno-10p-{768x1024,390x844}-tabs.png`.

## 5. What the proof can't do in CSS (code only)
- The merged bar as one DOM row (the proof overlays `.tbl-dock`).
- The hover preview as a real component (the proof clones the card).
- The «+n» on an opponent's fan (more than 5 cards) and the «last player» tag: live draws at most 5 backs and writes the count.
- Phone with 10 players (CP2 follow-up): the sticky players strip lists everyone, so the duplicate opponent boxes are dropped there. The proof keeps the boxes (2 per row) because the shell's phone strip is not built yet (SH13–SH15).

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

### 6.2 Code changes, file:line (`games/uno/src/`)
| # | file:line | today | change |
| --- | --- | --- | --- |
| P1 | `renderer.tsx:94-240` (`.uno` children: meta, opponents, table, status, alert, panels, hand, scores, log), `renderer.css:5-10` (`.uno`, `--card-w: 64px` at `:8`) | one column, cards 64 / 74 px | opponents' boxes on top, table centre, hand row; fixed card sizes per width tier (132 / 120 / 150; piles 150 / 132 / 170) |
| P2 | `renderer.tsx:116-134` (`.uno-rail`), `renderer.css:20` (`overflow-x:auto`, scrolls inside itself below 900), `:21`, `:27` (fan 44×34), `:31` (`.uno-opp__name` 12ch + ellipsis) | a sideways-scrolling strip on phone; names cut | a wrapping grid at every width (`minmax(250px, 300px)`; 2 per row on phone); names wrap; bigger fan |
| P3 | `renderer.tsx:107-114` (`.uno__meta`), `:136-161` (`.uno-table`), `renderer.css:38`, `:85` (`.uno-card--lg` clamp(78px, 22vw, 108px)), `:66` and `:76` (aspect 5 / 7.4) | piles ≤ 108 px; the card box is narrower than the 132×184 art | piles 150×209 (132 / 170) on the felt with the meta strip; card aspect 132/184 |
| P4 | `renderer.tsx:198-220` (`.uno-hand`, `.uno-hand__cards`), `renderer.css:119-120` (`position: sticky` at the bottom), `:124` (`overflow-x:auto`), `:126` and `:196` (negative margins: the fan), `:127-128` | a sticky hand panel with an overlapping fan (scroller on phone) | static panel; cards 132×184 (120 / 150), side by side, wrap; phone 4 per row |
| P5 | `renderer.tsx:236-239` (`details.uno-log`), `renderer.css:160` | a second event list in the game column | removed (the rail log `.tbl-moves` is the feed) |
| P6 | none (no preview) | – | hover/focus on a hand or discard card: preview in a portal on `<body>` (`createPortal`, fixed, `--z-pop`) at 300 px, with the card's colour variables; `bgvPlaceLayer`, reset `translate`/`transform`, re-place on ResizeObserver and image load |
| P7 | `renderer.tsx:163` (`TurnIndicator` when `!framed`) | repeats the bar's status | hidden (merged bar) |


### 6.3 Assets delivered (owner's GPT batch 2, 2026-11-29)
| # | item | change |
| --- | --- | --- |
| A1 | copy `GPT-ASSETS/OUT/uno/*` (54 files: 54 × 264×368) into `games/uno/src/art/` (same names overwrite the earlier, lower-resolution files) | provenance: `GPT-ASSETS/OUT/SOURCES.md` § uno |
| A2 | renderer | Full deck `uno-<r|g|b|y>-num-0..9.png`, `-d2`, `-skip`, `-rev`, plus `uno-wild.png`, `uno-wd4.png` and the back `uno-back.png` (all 264×368). |
| A3 | REDO-2 (2026-11-29) | the 8 skip/reverse cards now draw their symbols (vector) and the hi-res back is in; copy them too (same names). The earlier fallbacks are no longer used. |

The artboards (`artboards/`) use this art; re-measured clean at all 10 sizes and tabs, card sizes unchanged (≥ reference).

## 7. Open
1. **Tutorial table:** opened 2026-11-30, `/tables/0e4c0909-6e27-421b-9f4f-253ed17329ea` (M3tiow), set in `config.js`; live run done (§3).
2. The discard top card is rotated (`renderer.css:62`, ±8°); it sits inside the board (`.uno-table`), where the overlap check does not run.
3. Missing art (owner list, `group-c2-v2/OWNER-ASSETS.md`): the remaining faces (10 delivered + back; the rest are HTML cards).
