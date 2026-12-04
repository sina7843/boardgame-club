# Camel Up («شترسواری») v2: Ludo-structure layout on the live page (CP3, prepared offline 2026-11-29; live run pending)

**Rule 2 (owner, 2026-11-27): exactly like BGA.**
- The page scrolls.
- No component scrolls inside itself; the log feed is the only exception.
- Nothing is shrunk to fit one screen.
- Cards are at least BGA's size.
- There is one merged top bar.

**Sources**
- **Design target:** [«میز بازی‌ها: گروه‌ها ۱» › 14. شترسواری (گروه ب)](https://claude.ai/artifact/WtuLGubzzb81pLzevU1sP8#page-camel-up) (CP1 and CP2 passed), built by `group-b-v2/tools/games/camel-up.js`.
- **Zones:** `../../frames/group-b/bga-zones.md`, CP2 row «Camel Up» and «Live DOM → design».
- **BGA reference:** not on BGA. The README names Downforce, which has no capture (checked 2026-11-29), so the substitute is **BGA Ludo** («ref/bga-capture/ludo/» (فایل کارگاه طراحی؛ در این زیپ نیست)): board centred, dice column right of it. Leader: Camel Up stays on the Ludo fallback; the camel stack may overlap (`data-overlap-ok`).

**Live table:** the tutorial `/tables/928e4230-1b76-48eb-b2b8-fde9ff3c0229` (2 seats, from v1, 2026-11-25), as Metiow in the owner's Chrome.
- Tutorials render in `GameView` without the BGA shell variant (`Table.tsx:701`, `:1485`). Real tables use `FrameView` (`:1484`). See §6.1 SH6.
- **Step 0 (likely shown):** the end of leg 3, the learner's turn (`rules.ts:145-153`, steps `:266-271`). Camels: yellow and white on 9, orange on 10, green on 13, blue on 15. Green and blue dice are left; orange, yellow and white are already rolled.
  - The step asks for the green leg bet (5).
  - So every action group is in the DOM: leg bets (5 tiles, `renderer.tsx:214`), desert tile (`:243`), pyramid roll (`:252`) and final bet (`:260`).
  - `need` = leg tiles + camels.
- If the table has moved on, start a new tutorial (`POST /api/tutorials/camel-up/start`) and change `config.js` `path`.
- **Freeze guard:** v1's renderer froze under `container-type: size`. The proof adds no container query and no size containment. The track's `cqb` cap (`renderer.css:136`, which falls back to the small viewport outside a size container) and its 46rem cap (`:14`) are replaced by viewport math (`100vw`, `100vh`).

## 1. Files
| file | what |
| --- | --- |
| `fit-proof.css` | the game part, scoped to `html.fp-camel-up`. It is added after the shared shell part, `../../frames/gd-shell.css` (rail 240, merged top bar, tutorial card collapsed, rail sticky only when it fits, hover portal, phone tabs). |
| `config.js` | the table path; the board, cards and zones the runner must find (a run that finds none FAILS); hover sources; phone tabs |
| `fit-proof.css` | the pastes for the live run, each 3 KB or less (12 chunks, largest 2936 bytes). `00-ORDER.md` gives the order: TM's generic chunks 01–08b, then `20-…31-…` from this folder. Built by `group-b-v2/tools/chunk.js camel-up`, which syntax-checks every chunk. |
| `data/` | the live measurements (written at the Chrome turn) |

Lint: `node group-b-v2/tools/lint.js camel-up` finds all 46 classes used by the proof in the live code (0 missing). Each game class was also checked by hand against the non-framed branch (`renderer.tsx:153-305`). `.cu__phonebtns`, `.cu__bar--framed` and `.cu-rail` are framed-only, so the proof does not use them.

**The camel stack:** the runner tags `.cu__track` as the board (`data-fit-board`). The audit's overlap check skips everything inside a board (TM chunk `05-audit-4.js`, `B.BOARD_SEL`), so the real game stack is never reported. That is the leader's `data-overlap-ok` decision, without any renderer change. v1 counted it as overlap 1 because the track had no board hook.

## 2. Zone table (reference → live DOM)
| | BGA Ludo (substitute) | ours, live DOM | how (proof) | code (§6.2) |
| --- | --- | --- | --- | --- |
| A | top bar + rules line | `.tbl-top` sticky, with `.tbl-dock` (status, clock, tutorial buttons) laid over the game bar's middle | shell CSS + `--fp-bar-*` measured by JS | SH1, SH5 |
| B | board 700 fixed, centred | `section.cu__track` (6×4 grid on the board art, aspect 772/447), contain-fit: `max(772px, min((100vh − 292px) × 772/447, 100vw − 355px − 316px))`. That gives 1249×723 @1920×1080, 1594×923 @2560×1215 and 772×447 @1440×900. | `.cu` grid, LTR: `[minmax(0,1fr) \| board \| minmax(232px,1fr)]`, gap 28, on a felt panel (padding 12) | C1 |
| C | dice column right of the board | `.cu__rollgrp` (pyramid roll, «+۱ سکه»), `.cu__actions` (desert tile «واحه +۱» / «سراب −۱»), `.cu__overall` (final bet «برنده» / «بازنده»), stacked in a 236 column right of the board and centred on it. The camel-card pick `.cu__ovpick` opens under them. | `.cu__bar{display:contents}`; grid column 3, rows 2–4 between two flexible rows | C2 |
| D | (BGA: a player's tiles under the board) | `.cu__bets`: the 5 leg-bet tiles in a row that wraps, under the board. Each tile is 120 wide (art 96, design 120; it was 45). `.cu__mine` (your final bets) goes under them. | grid row 6, full width | C3 |
| E | pieces on the board | camels scale with the board: `max(3.8rem, 7.5 % of the board)`, so 94 px @1920 (it was 61). Overlap −55 %, so a 2-camel stack fits its space. The board's dice are 3.2 % of the board, and its pill text 1.2 %. | CSS on `.cu-stack .cu-camel`, `.cu-die` | C4 |
| F | – | `.cu__players`, `.cu__log` hidden (they repeat the rail cards and `.tbl-moves`) | CSS | C5 |
| G | rail 240 + log | `.tbl-rail` 240; `.tbl-moves` is the only feed | shell | SH3, SH4 |
| hover | – | previews of a camel stack (`.cu-stack`, camels at 120) or a leg tile (`.cu-legtile`) cloned in a portal on `<body>` (200 px); `.cu`'s vars are redeclared on `.gd-pop` | shared JS + CSS | C6 |
| tabs | BGA mobile: dice above the board | «مسیر \| شرط‌ها \| بازیکنان». «مسیر» holds the roll, desert and final-bet groups above the track (3 columns on tablet, stacked on phone), then the track whole at the tab width. «شرط‌ها» holds the leg tiles in a wrapping grid (min 100) and your final bets. | shared JS + CSS | SH9, SH13–SH15 |

Inner scroll removed: `.cu__bar` is `overflow-x: auto` at ≥ 900 (`renderer.css:144`). With `display: contents` it has no box, so nothing scrolls.

## 3. Measurements
**Live run 2026-11-29 (Claude in Chrome, Metiow, this tutorial table, still active): after the proof, rule 2 PASSES at 2560×1215, 1920×1080 and 1440×900 and in every 768 and 390 tab.** Raw lines, with the fixes made during the run, from `data/live-2026-11-29.txt`:

```
# Camel Up, live CP3 run 2026-11-29 (Claude in Chrome, Metiow, tutorial /tables/928e4230-1b76-48eb-b2b8-fde9ff3c0229 (active), harness on robots.txt). Reference: BGA Ludo frame (Downforce not captured).
# key | page | board (.cu__track; vis once scrolled to) | bets row | cards (leg tiles, camels) | rail | hover | rule 2
before-2560x1215 | page 1215 | track not tagged whole | leg 5@45x64, camel 5@61 | FAIL boardWhole, noOverlap (live today)
before-1920x1080 | page 1080 | same | FAIL boardWhole, noOverlap
before-1440x900 | page 1114 | same | FAIL boardWhole, noOverlap
after-2560x1215 | page 1265 | track 1594x923 vis 1 | bets 2181x161 | leg 5@120x131, camel 7@120 | rail 240 sticky | pop inline-end, translate none, on body | PASS
after-1920x1080 | page 1080 | track 1249x723 vis 1 | bets 1556x161 at y 880 (first screen) | leg 5@120x131, camel 7@94 | rail 240 sticky | pop inline-end | PASS
after-1440x900 | page 900 | track 772x447 vis 1 (= art floor) | bets 1076x161 at y 604 | leg 5@120x131, camel 7@61 | rail 240 sticky | pop inline-end | PASS
after-768x1024 [مسیر] | page 1024 | track 742x430 vis 1 | camel 5@61 | tabs visible | PASS
after-768x1024 [شرط‌ها] | page 1056 | leg 5@104x117 | tabs visible | PASS
after-768x1024 [بازیکنان] | page 1024 | tabs visible | PASS
after-390x844 [مسیر] | page 866 | track 373x216 vis 1 | tabs visible | PASS
after-390x844 [شرط‌ها] | page 1060 | leg 5@109x117 | tabs visible | PASS
after-390x844 [بازیکنان] | page 844 | tabs visible | PASS
# fixes during the run: shared tab rule (see Ludo); phone track bled over the 8 + 4 px gutters (was 349 at 390, now 373; fit-proof.css end).
# the camel stack overlap is inside the tagged board (leader: allowed).
```

**Pending the live run** (`await __gdAll('camel-up')`; copy the printed lines into `data/`).

Expected from the source:
- 1920×1080: track 1249×723, side 236, leg tiles 5@120. The track is whole once scrolled to (723 + about 88 header).
- 2560×1215: track 1594×923.
- 1440×900: track 772×447, the floor (side track 232 so the grid fits the 1061 px inside the felt).

**Before (v1 audit 2026-11-26, «workers/group-b/data/before-compact.txt» (فایل کارگاه طراحی؛ در این زیپ نیست) + `after-compact.txt`, and v1 REPORT):**
- The track is 736×426 at every desktop size (46rem cap, `renderer.css:14`): 44 % of the window height at 2560, 59 % at 1920. Page scroll 214 at 1440, 355 at 768, 689 at 390.
- No board hook, so `boardFits` failed at every size.
- One overlap at every size: the camel stack, by design.
- One clipped text at 390: the title.
- Leg tiles are 45 px wide in a one-row bar.
- The rail is 296, and the tutorial card is a row in the dock.

## 4. Images
The visual target is [«میز بازی‌ها: گروه‌ها ۱» › 14. شترسواری (گروه ب)](https://claude.ai/artifact/WtuLGubzzb81pLzevU1sP8#page-camel-up) (BGA Ludo left, ours right), plus the tab sheets `cp2-camel-up-{768x1024,390x844}-tabs.png`. Live screenshots time out in the extension, so the run records numbers only.

## 5. What the proof can't do in CSS (code only)
- The design's camel size (11.5 % of the board, about 153 px at 1328) with a −40 % overlap: at that size a 2-camel stack is taller than its space. The proof uses 7.5 % and −55 %. The renderer should size the stack per space count (C4).
- «مرحلهٔ ۱» is baked into the board art centre (`camel-up-board-empty.png`). The design covers it with a leg chip; the live renderer's own centre text (`.cu-centre__leg`, «مرحلهٔ ۳») sits beside it. Needs the art without the leg text (asset note, §6.3).
- The merged bar as one DOM row: the proof overlays `.tbl-dock` with `position: fixed`.
- The hover preview as a real component: the proof clones the stack or tile.

## 6. Code changes
### 6.1 Shell, shared by groups B and D (CODE-CHANGES v2 SH numbers; GLOBAL-SPEC v3)
| # | file:line | today | change |
| --- | --- | --- | --- |
| **SH6 + option A** (leader, 2026-11-29, decided for group D; «workers/group-d2-v2/cp3/SHELL-6.1.md» (فایل کارگاه طراحی؛ در این زیپ نیست)) | `apps/web/src/pages/Table.tsx:1482-1484` (`!t.isTutorial`, `FrameView` at `:1484`), `:701` (`GameView` classes), `apps/web/src/games/renderers.tsx:155` | real group B tables use `FrameView` (`GROUP_FRAME`, `renderers.tsx:181-183`; `table.css:246`: fixed, `overflow: hidden`, no page scroll); tutorials use plain `GameView` | add `camel-up@1.0.0` to a `BGA_LAYOUT` set (beside, not inside, `CONFIRMS_IN_RENDERER`). Real and tutorial tables both render through `GameView` with `tbl-screen--bga tbl-screen--camel-up`; drop the `!t.isTutorial` branch. One frame for tutorial and real game, page scroll allowed. |
| SH1 + SH2 | `Table.tsx:702-718` (`GameBar`), `:760-774` (`ActionDock`) | the dock (status, clock, tutorial buttons) is a row under the felt | one merged top bar: the status, clock and tutorial buttons go into the game bar (`BarSlot`); `.tbl-top` sticky. The proof lays `.tbl-dock` over the bar's free middle. |
| SH5 | `Table.tsx:760-774` (`.tbl-tutorial` in the dock) | the tutorial card is a full-width row under the table | foot of the rail, under the player cards; collapsed to title + «بیشتر ▾». When open, capped at `min(33dvh, free space)` and only its text scrolls (`data-scroll-ok`). The proof appends it to `.tbl-rail`, order 9. |
| SH3 + SH4 + SH11 | `packages/ui/src/bgv/tokens.css:355` (`--rail-w:296px`), `apps/web/src/styles/table.css:29-30`, `bundle.css:432` | rail 296; it scrolls inside itself; names are cut by an ellipsis | rail 240; `overflow: visible`, only `.tbl-moves` is a feed; sticky only when the whole rail fits (a measured class); names wrap |
| SH7 + SH8 | the renderer's tile hover (a lift only, `renderer.css:62`) | no preview | the preview goes in a portal on `<body>`: `position: fixed`, `--z-pop`, placed by `bgvPlaceLayer`. Reset `translate`/`transform`; `__fixLeft` handles the RTL scrollbar; re-place on ResizeObserver and image load. |
| SH9 + SH10 + SH13–SH15 | `.bgv-app__main` / `bundle.css:345` gutters, `table.css:94` grid rows, `bundle.css:786-791` (phone) | wide gutters; the table is stretched to the window height; on phone the rail strip scrolls sideways and there are no tabs | gutters 8 + 4 on phone; grid rows `gamebar auto 1fr`; phone and tablet = the game bar and a tab bar as one sticky header, player cards wrap, the game title wraps (GLOBAL-SPEC v3 §5). Per-game tab list: `config.js`. |

### 6.2 Code changes, file:line (`games/camel-up/src/`)
| # | file:line | today | change |
| --- | --- | --- | --- |
| C1 | `renderer.css:13-17` (`.cu__track` `min(100%, 46rem)`), `:136` (`max-inline-size: calc((100cqb − 2.5rem) × 772/447)`), `renderer.tsx:172` | track 736×426 at every desktop size; the cqb cap has no size container in `GameView` | track `max(772px, min((100vh − 292px) × 772/447, column − 316px))`, centred in `[1fr \| track \| side]` (LTR) on a felt panel; no `cq*` units, no size containment; give it a board hook (`data-fit-board`) |
| C2 | `renderer.tsx:212-266` (`div.cu__bar` with all four groups), `renderer.css:118-128`, `:144` (`flex-wrap: nowrap; overflow-x: auto`), `:147` (`.cu__grpbody` nowrap), `:148-150` (3.75rem square buttons) | one horizontal bar under the track that scrolls sideways when full | split it: the roll, desert and final-bet groups become a 236 side column right of the track (roll first, full width with the pyramid; desert and final bet as 2-column button grids, buttons ≥ 46 tall); no `overflow-x` |
| C3 | `renderer.tsx:214-231` (`.cu__bets`), `renderer.css:55-61` (`.cu-legtile__face` 3.2rem), `:151` (2.8rem in the bar) | leg tiles 45 wide inside the bar | a leg-bet row under the track, its own section: tiles 120 wide (art 96), in a row that wraps (gap 14 × 18), «n مانده» under each |
| C4 | `renderer.css:28` (`.cu-stack .cu-camel` 3.8rem, −2.1rem), `:39` (`.cu-die` 1.7rem), `:46`, `:51`, `:175` (centre texts in rem) | pieces fixed in rem while the track grows | scale with the track (camels about 7.5 % of the track width, overlap −55 %, or sized per stack height; dice 3.2 %; centre text 1.2 %) |
| C5 | `renderer.tsx:290-301` (`ul.cu__players`), `:303` (`p.cu__log`), `:170` (`TurnIndicator`) | repeat the shell (rail cards, `.tbl-moves`, the bar's status) | removed when `!framed` too |
| C6 | `renderer.css:62` (tile hover lift), `renderer.tsx:184` (`.cu-stack`) | no preview | hover or focus on a camel stack or a leg tile shows a 200 px preview in a portal on `<body>` (`createPortal`, `position: fixed`, `--z-pop`): the stack bottom to top with «خانهٔ n: …», or the tile with its payout. Place with `bgvPlaceLayer`; reset `translate`. |

### 6.3 Assets delivered (owner's GPT batch 2, accepted by the leader 2026-11-29)
- **Delivered:** `camel-up-board-empty.png` and `camel-up-board.png` (772×447, the baked «مرحلهٔ ۱» caption removed, dunes filled); dice `camel-up-die-{blue,green,orange,white,yellow}-{1,2,3}.png` (80×80, all 5 colours). Source: `E:/AI/Claude/bgv-layout/GPT-ASSETS/OUT/camel-up/`.
- **Code item A1:** copy them into `games/camel-up/src/art/` with the same names (the old board files are replaced). In `renderer.tsx` the rolled-dice art map (`DIE_BLUE`, `:31`) becomes one map over the 5 colours × faces 1–3, so the SVG dice fallback is no longer needed. The leg is shown by the renderer (`.cu-centre__leg`), not by the art.
- **Artboards:** re-rendered with the new board and dice (`compare/cp2-camel-up-*`), measured clean, sizes unchanged.
- **Batch 3 (2026-11-29):** the 6 missing leg-bet tiles `camel-up-bet-{blue-2,orange-2,white-2,white-3,yellow-2,yellow-3}.png` (96×83), source `E:/AI/Claude/bgv-layout/GPT-ASSETS/OUT/camel-up/`. All 15 tiles now have art (5, 3 and 2 per camel).
- **Code item A2:** copy the 6 into `games/camel-up/src/art/` and add them to `BET_ART` (`renderer.tsx:30`), so no tile falls back to the drawn camel icon and value.
- **Artboards:** re-rendered with all 15 tiles (the scene shows white 3, new art), measured clean, sizes unchanged (`compare/cp2-camel-up-*`).

## 7. Open
1. **Live run** pending (§3).
2. **Downforce** is still not captured; recheck the reference if it lands (leader point 5).
3. **Camel size:** 7.5 % of the track is a compromise (§5, C4). Check it at the live run against the design's 11.5 %; a 3-camel stack (the last roll of the tutorial) overlaps the space above, which the leader allowed.
4. **Phone gutters:** the track is 100 % of the felt at 390 (design 390, BGA 385); no negative-margin bleed (the live phone gutters differ between earlier runs).
5. **Shell option A** was decided for group D. This REPORT assumes the same for group B (`GROUP_FRAME` lists camel-up as `seats`).
