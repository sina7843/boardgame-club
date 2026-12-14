# Kingdomino («کینگ‌دومینو») v2: BGA layout on the live page (CP3, prepared offline 2026-11-28; live run done 2026-11-29)

**Rule 2 (owner, 2026-11-27): exactly like BGA.**
- The page scrolls.
- No component scrolls inside itself; the log feed is the only exception.
- Nothing is shrunk to fit one screen.
- Cards are at least BGA's size.
- There is one merged top bar.

**Sources**
- **Design target:** [«میز بازی‌ها: گروه‌ها ۲» › 33. کینگ‌دومینو (گروه د۲)](https://claude.ai/artifact/V1bByScrS1HonALjhJMk6Q#page-kingdomino) (CP1 and CP2 passed), built by `group-d2-v2/tools/games/kingdomino.js`.
- **Zones:** `../../frames/group-d2/bga-zones.md`, CP2 row «Kingdomino».
- **BGA reference:** «ref/bga-capture/kingdomino/» (فایل کارگاه طراحی؛ در این زیپ نیست) (spectator, table 954739655).

**Live table:** the tutorial `/tables/c1d636ff-9cb2-4f19-8d84-f82757471668`, as Metiow in the owner's Chrome.
- Tutorials render in `GameView` without the BGA shell variant (`Table.tsx:701`). Real tables use `FrameView`; decided: option A, see `../../frames/group-d2/SHELL-6.1.md` and §6.1 SH6.
- **Step 0:** the last two rounds of a 2-player game, 2 kings each. Place domino 23 (wheat + mine) next to the castle or wheat, then pick domino 37 from «دور بعد» and confirm (`rules.ts:145`, `:253-259`). Both domino lines, the bag count, `.kd__tools` (my domino + rotate + confirm), my kingdom and the rival's kingdom are all present.

## 1. Files
| file | what |
| --- | --- |
| `fit-proof.css` | the game part, scoped to `html.fp-kingdomino`. It is added after the shared shell part, `../../frames/gd-shell.css` (rail 240, merged top bar, tutorial card collapsed, rail sticky only when it fits, hover portal, phone tabs). |
| `config.js` | the table path; the board, cards and zones the runner must find (a run that finds none FAILS); hover sources; phone tabs |
| `fit-proof.css` | the pastes for the live run, each 3 KB or less. `00-ORDER.md` gives the order: TM's generic audit, harness and place chunks 01–08b, then `20-…30-…` from this folder. Built by `group-d2-v2/tools/chunk.js kingdomino`, which syntax-checks every chunk. |
| `data/` | the live measurements (written at the Chrome turn) |

Lint: `node group-d2-v2/tools/lint.js kingdomino` finds all 40 classes used by the proof in the live code (0 missing). Each game class was also checked by hand against the JSX, because the lint regex matches substrings.

## 2. Zone table (BGA → ours on the live DOM)
| | BGA (capture) | ours, live DOM | how (proof) | code (§6.2) |
| --- | --- | --- | --- | --- |
| A | top bar + instruction line | `.tbl-top` sticky, with `.tbl-dock` (status + clock + tutorial buttons) laid over the game bar's middle | shell CSS + `--fp-bar-*` measured by JS | SH1, SH5 |
| B | all kingdoms side by side, one fixed size, wrapping (cells 80) | `.kd__realm`: own kingdom first, then the rivals as siblings (`.kd__others{display:contents}`); every cell 100 (rivals too, today 15) | `.kd` grid (LTR), column 1 | P1 |
| C | pick board 440: «این دور \| دور بعد», dominoes 200×100 with kings | `.kd__lines` as a 440 panel with two 200 columns (current right, next left), dominoes 200×100, number badge on the corner, king 40 on the domino; `.kd__deck` as the info line | CSS grid column 2 | P2 |
| D | (BGA: placing happens on the kingdom; buttons in the top bar) | `.kd__tools` (my domino 200×100 + «چرخش ↻» + «تأیید») under the pick board | CSS | P3 |
| E | – | `ul.kd-tally` (tutorial-only tally) hidden; score stays in the head | CSS | P4 |
| F | rail 240 + log | `.tbl-rail` 240; `.tbl-moves` is the only feed | shell | SH3, SH4 |
| hover | – | domino preview: the domino image in a portal on `<body>` (`zoomClone: false`, 400 px, caption = «دومینو N» from aria-label) | shared JS | P5 |
| tabs | BGA mobile: kingdoms, then the pick board | «قلمروها \| دومینوها \| بازیکنان», tab bar sticky with the game bar; a 5-cell kingdom and the 2 pick columns fit the tab width | shared JS + CSS | SH9, SH13–SH15 |

## 3. Measurements
**Live run 2026-11-29 (Claude in Chrome, Metiow, the tutorial table): after the proof, rule 2 PASSES at 2560×1215, 1920×1080 and 1440×900 and in every 768 and 390 tab.** Raw lines, with every fix made during the run, are in `data/live-2026-11-29.txt`:

```
# Kingdomino, live CP3 run 2026-11-29 (tutorial /tables/c1d636ff-..., 2 players). Columns as in ticket-to-ride/data. BGA: kingdom cells 80, pick dominoes 200x100, 440 pick column.
before-2560 / 1920 / 1440 | pick 8@120x46, my domino 88x46, my cells 32, rival cells 15 | rail 296 | FAIL boardWhole (and everything < BGA)
after-2560x1215 | page 1215 | pick 8@200x102, my domino 204x104, cells 100 (mine and rival's) | rail 240 sticky | pop inline-end, translate none, on body | inner 0 | PASS
after-1920x1080 | page 1080 | pick 8@200x102, my domino 204x104, cells 100 | rail 240 sticky | pop inline-end | inner 0 | PASS
after-1440x900  | page 1305 | pick 8@200x102, my domino 204x104, cells 100 (kingdoms stack, as BGA wraps) | rail 240 sticky | pop inline-end | inner 0 | PASS
after-768x1024 [قلمروها] page 1692, cells 100, my domino 204x104 / [دومینوها] pick 200x102 / [بازیکنان] | tabs visible | inner 0 | PASS x3
after-390x844 [قلمروها] page 988, cells 65 (kingdom 325 vs BGA phone 295), my domino 167x86 / [دومینوها] pick 163x84 (BGA phone 110x55) / [بازیکنان] | tabs visible | inner 0 | PASS x3
```

Runner checks per run:
- no inner scroll (log excluded);
- the board whole once scrolled to and not covered;
- no covered controls, no clipped text, no overlap, no sideways overflow;
- hover layer on top;
- nothing off the board;
- configured cards and zones found.

Animations are paused while measuring (resting layout). The «before» runs show the live site today.

**Before (from the inventory, «work/cp3/inventory.md» (فایل کارگاه طراحی؛ در این زیپ نیست) §4):**
- Dominoes are 84×42 in the lines; my kingdom's cells are 32 px and the rival's 15 px.
- Everything is one centred column (lines, tools, realms); each realm is about 170 px.
- The rail is 296 px, and the tutorial card is a row in the dock.

## 4. Images
The live screenshots time out in the extension (TM, Gaia), so the visual target is [«میز بازی‌ها: گروه‌ها ۲» › 33. کینگ‌دومینو (گروه د۲)](https://claude.ai/artifact/V1bByScrS1HonALjhJMk6Q#page-kingdomino) plus the tab sheets `cp2-kingdomino-{768x1024,390x844}-tabs.png`.

## 5. What the proof can't do in CSS (code only)
- The merged bar as one DOM row: the proof overlays `.tbl-dock` with `position: fixed`.
- Rotate and confirm in the merged bar: in tutorials they are plain inline Buttons (`renderer.tsx:221-222`), so they stay in `.kd__tools`.
- The artboard draws placed dominoes and the ghost as whole 200×100 images on the kingdom; the live kingdom is a grid of terrain squares. The proof keeps the squares at 100 px (same footprint).
- The artboard's info line («N دومینو مانده (N دور دیگر)» + the order hint) is only the bag count in the live DOM.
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

### 6.2 Code changes, file:line (`games/kingdomino/src/`)
| # | file:line | today | change |
| --- | --- | --- | --- |
| P1 | `renderer.tsx:227-239` (`.kd__realm`, `.kd__others`), `:73-110` (`Kingdom`, `big` only for me), `renderer.css:14-15` (`.kd-sq--md{2rem}`, `.kd-sq--sm{0.95rem}`), `:18-20` (crowns), `:41`, `:51`, `:67` | one centred column; my cells 32, rivals 15 | desktop: kingdoms in column 1 (LTR outer order), own first, all at cells 100 (one size for everyone, as BGA), wrapping; crowns 20×16; head 14.5 px with king 30 |
| P2 | `renderer.tsx:182-196` (`line`), `:204-209` (`.kd__lines`), `renderer.css:22-34`, `:76` (`.kd-dom--img img{84px}`), `:83-84`, `:115-118` | two flex rows of 84×42 dominoes, number beside, small king dot | pick board 440 in column 2: «این دور» and «دور بعد» as two 200 columns, dominoes 200×100 (art is 200×100, 1:1), number as a 26 px corner badge, king 40 on the domino; bag count as the info line under both columns |
| P3 | `renderer.tsx:211-225` (`.kd__tools`), `renderer.css:36-37` | my domino 84×42 and the buttons in a centred row above the realms | under the pick board; my domino 200×100; the buttons go to the merged bar once SH1 lands (framed already uses `DockSlot`, tsx:216-219) |
| P4 | `renderer.tsx:263-266` (`ul.kd-tally` when `!framed`) | tally under every kingdom (crowns, largest area, filled) | removed (the shell's player cards carry the score; crowns are on the map) |
| P5 | `renderer.tsx:69` (`Domino`, `aria-label` only), `:189` (`title` on the king) | no preview | hover or focus on a domino shows a 400 px preview in a portal on `<body>` (`createPortal`, `position: fixed`, `--z-pop`), placed with `bgvPlaceLayer`; reset `translate` and `transform`; re-place on ResizeObserver and image load |
| P6 | `renderer.tsx:202` (`TurnIndicator` when `!framed`) | repeats the shell's status | hidden (the merged bar carries the status) |
| P7 | `renderer.tsx:247` (rivals folded below 40rem) | rivals start folded on phones | keep; in the «قلمروها» tab the fold is a tap, not a scroll |

## 7. Open
1. Live run: done 2026-11-29 (§3).
2. The kingdom frame grows past 5 cells while targets are shown early in a game (`Kingdom` pads to at least 5×5, up to 9×9). At step 0 it is 5×5; a 7-wide frame at cells 100 is 700+ px, still inside the 1440 column. On phone the cell size is `(100vw − 64px) / 5`, so a 7-wide frame would overflow there: check at the live run, or size cells by the frame width in code.
3. Between 900 and about 1250 px the 440 pick board plus a 510 kingdom is wider than the felt column, as in Splendor and TTR (shared decision; the runner measures 1440 and up).
