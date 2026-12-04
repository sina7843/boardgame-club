# Patchwork («چهل‌تکه») v2: BGA layout on the live page (CP3, prepared offline 2026-11-28; live run done 2026-11-29)

**Rule 2 (owner, 2026-11-27): exactly like BGA.**
- The page scrolls.
- No component scrolls inside itself; the log feed is the only exception.
- Nothing is shrunk to fit one screen.
- Cards are at least BGA's size.
- There is one merged top bar.

**Sources**
- **Design target:** [«میز بازی‌ها: گروه‌ها ۲» › 31. چهل‌تکه (گروه د۲)](https://claude.ai/artifact/V1bByScrS1HonALjhJMk6Q#page-patchwork) (CP1 and CP2 passed), built by `group-d2-v2/tools/games/patchwork.js`.
- **Zones:** `../../frames/group-d2/bga-zones.md`, CP2 row «Patchwork».
- **BGA reference:** «ref/bga-capture/patchwork/» (فایل کارگاه طراحی؛ در این زیپ نیست) (table 954519728).

**Live table:** the tutorial `/tables/709cd5cd-31dd-4d0f-984a-a4510539af9d`, as Metiow in the owner's Chrome.
- Tutorials render in `GameView` without the BGA shell variant (`Table.tsx:701`). Real tables use `FrameView`; decided: option A, see `../../frames/group-d2/SHELL-6.1.md` and §6.1 SH6.
- **Step 0:** end of the game; the learner is on time square 40, the opponent on 45, with 10 buttons. Buy the Z patch (3 buttons, 4 time), rotate once, tap the target cell, sew (`rules.ts:130`, `:261-267`). At step 0 the time track (both pawns), the offered patches and both quilts are visible; `.pw__tools` appears after a patch is picked, `.pw__actions` when advancing is allowed.

## 1. Files
| file | what |
| --- | --- |
| `fit-proof.css` | the game part, scoped to `html.fp-patchwork`. It is added after the shared shell part, `../../frames/gd-shell.css` (rail 240, merged top bar, tutorial card collapsed, rail sticky only when it fits, hover portal, phone tabs). |
| `config.js` | the table path; the board, cards and zones the runner must find (a run that finds none FAILS); hover sources; phone tabs |
| `fit-proof.css` | the pastes for the live run, each 3 KB or less. `00-ORDER.md` gives the order: TM's generic audit, harness and place chunks 01–08b, then `20-…29-…` from this folder. Built by `group-d2-v2/tools/chunk.js patchwork`, which syntax-checks every chunk. |
| `data/` | the live measurements (written at the Chrome turn) |

Lint: `node group-d2-v2/tools/lint.js patchwork` finds all 40 classes used by the proof in the live code (0 missing). Each game class was also checked by hand against the JSX, because the lint regex matches substrings.

## 2. Zone table (BGA → ours on the live DOM)
| | BGA (capture) | ours, live DOM | how (proof) | code (§6.2) |
| --- | --- | --- | --- | --- |
| A | top bar + instruction line | `.tbl-top` sticky, with `.tbl-dock` (status + clock + tutorial buttons) laid over the game bar's middle | shell CSS + `--fp-bar-*` measured by JS | SH1, SH5 |
| B | circle of patches along the top, native size | `.pw__market` as one full-width band first; patch art at native size (120–246 px, cell 42); shapes without art at the same 42 px cell | `.pw` flex-wrap, `order` | P1 |
| C | quilt boards 462 (9×9) | `.pw-board--me` and `.pw-board--opp` with `.pw-quilt` at 462 (cell 42 + 42 margin); the pocket as one row under the quilt | `.pw__quilts{display:contents}`, `order` | P2 |
| D | time board 446, beside the quilts | `.pw-track` at 462 between my quilt and the rival's (row: mine \| time \| rival's, wrapping; 1440: the rival's quilt drops below) | `order` | P3 |
| E | (BGA: buttons in the top bar) | `.pw__tools` (preview at cell 42, «چرخاندن», «برعکس کردن», «بدوز») and `.pw__actions` («جلو رفتن») as full-width rows under the band | CSS | P4 |
| F | rail 240 + log | `.tbl-rail` 240; `.tbl-moves` is the only feed | shell | SH3, SH4 |
| hover | – | patch preview: the patch image in a portal on `<body>` (`zoomClone: false`, 300 px, caption = cost, time and income from aria-label) | shared JS | P5 |
| tabs | – | «تکه‌ها و زمان | لحاف‌ها | بازیکنان»\| لحاف‌ها \| بازیکنان», tab bar sticky with the game bar; patches + time board, then tools + both quilts, each whole at the tab width | shared JS + CSS | SH9, SH13–SH15 |

## 3. Measurements
**Live run 2026-11-29 (Claude in Chrome, Metiow, the tutorial table): after the proof, rule 2 PASSES at 2560×1215, 1920×1080 and 1440×900 and in every 768 and 390 tab.** Raw lines, with every fix made during the run, are in `data/live-2026-11-29.txt`:

```
# Patchwork, live CP3 run 2026-11-29 (tutorial /tables/709cd5cd-...). Columns as in ticket-to-ride/data. BGA: quilts 462 (9x9, cell 42), time board 446.
before-2560 / 1920 / 1440 | patch 6@69x111, my quilt 280 (cell 25), opp quilt 184, time track 416 | rail 296 | FAIL boardWhole
after-2560x1215 | page 1215 | patch 7@152x129 (art 162x120), my quilt 462 (cell 42), opp quilt 462, time track 462 | rail 240 sticky | pop inline-end, translate none, on body | inner 0 | PASS
after-1920x1080 | page 1080 | patch 152x129, quilts 462 + 462, track 462 (all three side by side) | rail 240 sticky | pop inline-end (rect 931,137 316x113) | inner 0 | PASS
after-1440x900  | page 1890 | patch 152x129, quilts 462, track 462 (opponent's quilt wraps below, as BGA at <=1920) | rail 240 sticky | pop inline-end | inner 0 | PASS
after-768x1024 [تکه‌ها و زمان] patch 152x129, track 462 / [لحاف‌ها] quilts 462 + 462 / [بازیکنان] | tabs visible | inner 0 | PASS x3
after-390x844 [تکه‌ها و زمان] patch 111x102, track 342 / [لحاف‌ها] my quilt 342 (BGA phone 243x286); opponent's quilt not rendered at this width by the live renderer / [بازیکنان] | tabs visible | inner 0 | PASS x3
```

Runner checks per run:
- no inner scroll (log excluded);
- the board whole once scrolled to and not covered;
- no covered controls, no clipped text, no overlap, no sideways overflow;
- hover layer on top;
- nothing off the board;
- configured cards and zones found.

Animations are paused while measuring (resting layout). The «before» runs show the live site today.

**Before (from the inventory, «work/cp3/inventory.md» (فایل کارگاه طراحی؛ در این زیپ نیست) §5):**
- Patch art is capped at 96 px; the time track is 416 px; my quilt is 280 px and the rival's 184 px.
- One centred column: track, patches, tools, quilts (the pocket beside my quilt), actions.
- The rail is 296 px, and the tutorial card is a row in the dock.

## 4. Images
The live screenshots time out in the extension (TM, Gaia), so the visual target is [«میز بازی‌ها: گروه‌ها ۲» › 31. چهل‌تکه (گروه د۲)](https://claude.ai/artifact/V1bByScrS1HonALjhJMk6Q#page-patchwork) plus the tab sheets `cp2-patchwork-{768x1024,390x844}-tabs.png`.

## 5. What the proof can't do in CSS (code only)
- The merged bar as one DOM row: the proof overlays `.tbl-dock` with `position: fixed`.
- «بدوز» and «جلو رفتن» in the merged bar: in tutorials `DockSlot` renders inline, so they stay in `.pw__tools` / `.pw__actions`.
- The artboard draws placed patches as whole art pieces on the quilt; the live quilt is a 9×9 grid of fabric cells. The proof keeps the same 42 px cell.
- The neutral pawn and the 7×7 bonus tile in the band are framed-only (`renderer.tsx:169`, `:194`); in the tutorial the 7×7 state sits in the pocket.
- Shapes without art are scaled with `zoom` (their cell is an inline rem value, `renderer.tsx:58`); in code, pass `cell` instead.
- The hover preview as a real component: the proof clones the image.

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

### 6.2 Code changes, file:line (`games/patchwork/src/`)
| # | file:line | today | change |
| --- | --- | --- | --- |
| P1 | `renderer.tsx:168-184` (`.pw__market`, after the track), `:53-60` (`Shape`, cell 0.7rem), `renderer.css:17-25`, `:86` (`.pw-patch__art{max-inline-size:6rem}`) | patches capped at 96 px, under the track | the band goes first (BGA: circle on top); art at native size (cells × 42 + 36); shapes without art at cell 42 (2.625rem); band gap 16/22, padding 14/18 |
| P2 | `renderer.tsx:195-202` (`.pw__quilts`), `:244-285` (`QuiltBoard`, pocket beside the quilt), `renderer.css:50-51` (`.pw-quilt{11.5rem}`, `--big{17.5rem}`), `:47`, `:60`, `:74-75` | my quilt 280, rival's 184; pocket as a column beside my quilt | both quilts 462 (one size, as BGA); the pocket as one row under each quilt so the board stays 462 wide |
| P3 | `renderer.tsx:154-166` (`.pw-track`, first in the DOM), `renderer.css:9` (`min(100%,26rem)`) | track 416 at the top | track 462 placed between my quilt and the rival's (DOM order: market, tools/actions, my quilt, track, rival's quilt) |
| P4 | `renderer.tsx:186-192` (`.pw__tools`), `:206-209` (`.pw__actions`), `renderer.css:30-31` | tool row and advance row in the column | full-width rows under the band; the preview at cell 42; «بدوز» and «جلو رفتن» go to the merged bar once SH1 lands |
| P5 | `renderer.tsx:174-178` (`aria-label` on `.pw-patch`) | no preview | hover or focus on a patch shows a 300 px preview in a portal on `<body>` (`createPortal`, `position: fixed`, `--z-pop`), placed with `bgvPlaceLayer`; reset `translate` and `transform`; re-place on ResizeObserver and image load |
| P6 | `renderer.tsx:152` (`TurnIndicator` when `!framed`) | repeats the shell's status | hidden (the merged bar carries the status) |

## 7. Open
1. Live run: done 2026-11-29 (§3).
2. The pocket (`ul.pw-pocket`, tutorial only) is kept as a row under each quilt: it carries the buttons count the step-0 purchase needs. The artboard puts these numbers in the quilt's caption; decide whether the pocket stays or moves into the head (or the shell's player cards).
3. Between 900 and about 1000 px even one 462 quilt plus the rail is close to the column width; the row wraps, so this is a page-height cost, not overflow.
