# Unmatched («آنمچد») v2: BGA-style layout on the live page (CP3, prepared offline 2026-11-28; live run done 2026-11-29)

**Rule 2 (owner, 2026-11-27): exactly like BGA.**
- The page scrolls.
- No component scrolls inside itself; the log feed is the only exception.
- Nothing is shrunk to fit one screen.
- Cards are at least BGA's size.
- There is one merged top bar.

**Sources**
- **Design target:** [«میز بازی‌ها: گروه‌ها ۲» › 23. آنمچد (گروه د۲)](https://claude.ai/artifact/V1bByScrS1HonALjhJMk6Q#page-unmatched), built by `group-d2-v2/tools/games/unmatched.js` (CP1 and CP2 passed).
- **Zones:** `../../frames/group-d2/bga-zones.md`, CP2 row «Unmatched».
- **BGA reference:** not on BGA; closest structure = Memoir '44, «ref/bga-capture/memoir44/» (فایل کارگاه طراحی؛ در این زیپ نیست) (card column \| fixed board 900×594 \| tool column; hand under the board).

**Live table:** the tutorial `/tables/558a4ffb-debf-4f0e-82f6-c0b24f2605c0`, as Metiow in the owner's Chrome.
- Tutorials render in `GameView` without the BGA shell variant (`Table.tsx:701`). Real tables use `FrameView`; decided: option A, see `../../frames/group-d2/SHELL-6.1.md` and §6.1 SH6.
- **Step 0:** attack with Merlin on Sinbad with «Aid the Chosen One» (`rules.ts:1414-1435`, `:1592-1595`, steps `:1793`). Heroes are assigned (no hero pick); the `DecisionPanel` is inline (`modal={framed && …}`); hand of 5.

## 1. Files
| file | what |
| --- | --- |
| `fit-proof.css` | the game part, scoped to `html.fp-unmatched`. It is added after the shared shell part, `../../frames/gd-shell.css` (rail 240, merged top bar, tutorial card collapsed, rail sticky only when it fits, hover portal, phone tabs). |
| `config.js` | the table path; the board, cards and zones the runner must find (a run that finds none FAILS); hover sources (hand and hero cards, added offline 2026-11-29); phone tabs |
| `fit-proof.css` | the pastes for the live run, each 3 KB or less (10 chunks). `00-ORDER.md` gives the order: TM's generic audit, harness and place chunks 01–08b, then `20-…29-…` from this folder. Built by `group-d2-v2/tools/chunk.js unmatched`, which syntax-checks every chunk. |
| `data/` | the live measurements (written at the Chrome turn) |

Lint: `node group-d2-v2/tools/lint.js unmatched` finds all 34 classes used by the proof in the live code (0 missing); game selectors grepped against the tutorial branch.

**Freeze guard (as TTR):** the proof adds no container query and no size containment. The map width comes from viewport math only (`100vw`, `100vh`), so `ZoomBoard` never re-lays out in a loop. `.um`'s own `container-type: inline-size` (`renderer.css:7`) is left as it is; its `@container` rule (`:71`) is overridden with `!important`.

## 2. Zone table (BGA → ours on the live DOM)
| | BGA (Memoir '44) | ours, live DOM | how (proof) | code (§6.2) |
| --- | --- | --- | --- | --- |
| A | top bar + instruction line | `.tbl-top` sticky, with `.tbl-dock` laid over the game bar's middle | shell CSS + `--fp-bar-*` measured by JS | SH1, SH5 |
| B | card column (left) | `ul.um-players` (printed hero panels) as a 300 column on the left at ≥1900 (340 at ≥2400); below 1900 a row under the hand (artboard <1600) | grid on `.um` | P2 |
| C | battlefield 900×594 fixed | `.um-board-wrap` > `ZoomBoard` > `svg.um-board`: `min(free column, (100vh − 96px) × 1.5437)`, never below 912 when the column allows | `--fp-map` from viewport math | P1 |
| D | tool column | `.um-side` (decision panel, «مانور / نقشه / حمله», attack builder) as a 300 column beside the board at ≥1900, under the board below | grid on `.um-main` | P1 |
| E | hand under the board | `section.um-hand`: 5 cards wrapped, no fan, 170 (190 / 150), two per row at ≤600 | CSS | P3 |
| F | – | `details.um-discards` after the hand / heroes | CSS order | – |
| G | rail 240 + log | `.tbl-rail` 240; `.tbl-moves` the only feed; `.um-log`, `.um__meta` hidden | shell + CSS | SH3, SH4, P5 |
| tabs | BGA mobile | «میدان \| دست و قهرمان‌ها \| بازیکنان»: the whole map at the tab width, then the decision panel; hand, heroes and discards in the second tab | shared JS + CSS | SH9, SH13–SH15 |

Inner scroll removed at every width: `.um-choices--compact` (`renderer.css:150`, 200 px + `overflow-y`) and `.um-cards--hand` (`:231`, `overflow-x`) wrap instead.

## 3. Measurements
**Live run 2026-11-29 (Claude in Chrome, Metiow, the tutorial table): after the proof, rule 2 PASSES at 2560×1215, 1920×1080 and 1440×900 and in every 768 and 390 tab.** Raw lines, with every fix made during the run, are in `data/live-2026-11-29.txt`:

```
# Unmatched, live CP3 run 2026-11-29 (tutorial /tables/558a4ffb-...). Columns as in ticket-to-ride/data. Reference Memoir '44 (not on BGA): battlefield fixed 900x594, cards 80x128.
before-2560 / 1920 / 1440 | hand 5@171x319 (fan, cards overlap 47-59 px), hero panels above the map | rail 296 | FAIL noOverlap (and the hand scrolls sideways at 390 per v1)
after-2560x1215 | page 1667 | map 1533x993 vis 1 | hand 5@190x301 (wrap, no overlap), hero column 2@340 | rail 240 sticky | pop - (no hover source at the live run; added offline afterwards, §5) | inner 0 | PASS
after-1920x1080 | page 1449 | map 933x604 vis 1 (BGA 900x594) | hand 5@170x290, hero column 2@300 | rail 240 sticky | inner 0 | PASS
after-1440x900  | page 1871 | map 1085x703 vis 1 | hand 5@150x297, heroes under the hand 354 | rail 240 sticky | inner 0 | PASS
after-768x1024 [میدان] map 727x471 vis 1 / [دست و قهرمان‌ها] hand 150x297, heroes 358 / [بازیکنان] | tabs visible | inner 0 | PASS x3
after-390x844 [میدان] map 349x226 vis 1 / [دست و قهرمان‌ها] hand 162x262 (2 per row), heroes 349 / [بازیکنان] | tabs visible | inner 0 | PASS x3
# fixes during the run: column = 100vw - 355 (was the 51 px estimate); hand gap 26 px; the runner measures the resting layout (animations paused: the tutorial hint card pulses)
# both renderer inner scrolls are removed (.um-choices--compact, .um-cards--hand): measured inner 0 at every size
```

Runner checks per run:
- no inner scroll (log excluded);
- the board whole once scrolled to and not covered;
- no covered controls, no clipped text, no overlap, no sideways overflow;
- hover layer on top;
- nothing off the board;
- configured cards and zones found.

Animations are paused while measuring (resting layout). The «before» runs show the live site today.

**Before (the inventory, from v1 phase-A «workers/group-d2/games/unmatched/REPORT.md» (فایل کارگاه طراحی؛ در این زیپ نیست)):**
- The map starts below about 600 px of hero panels and is uncapped (995 tall at 1536 wide): 39 % visible at 1440, 0 % on phone.
- 12 hand-card overlaps at every size (fan with −34 px margins); the hand and the move list scroll inside themselves; sideways page scroll at 390.
- The rail is 296 px; the tutorial card is a row in the dock.

## 4. Images
The live screenshots time out in the extension (TM, Gaia), so the visual target is [«میز بازی‌ها: گروه‌ها ۲» › 23. آنمچد (گروه د۲)](https://claude.ai/artifact/V1bByScrS1HonALjhJMk6Q#page-unmatched) plus the tab sheets.

## 5. What the proof can't do in CSS (code only)
- The merged bar as one DOM row: the proof overlays `.tbl-dock` with `position: fixed`.
- **Hover preview: added offline after the live run (leader, 2026-11-29); not run live, the Sonnet re-check covers it.** Hand cards and hero cards are cloned into the portal on `<body>` (`config.js` `hover`, 320 px), placed by `bgvPlaceLayer` with `translate: none` and `__fixLeft`. `.um`'s palette vars (`renderer.css:4-7`) are redeclared on the portal, and the clone's fan offsets are reset (end of `fit-proof.css`). The shared clone now keeps the game's class (`classList.add`).
- The decision panel cannot join the merged bar: its buttons are plain `Button`s, not `DockSlot` (only «پایان حرکت», tsx:696). So it takes the tool column, and the map at 1920 is about 997 (≥ 912), not the artboard's 1272.
- 1600–1899: the hero column moves under the hand (the artboard keeps it from 1600) because the decision panel needs 300 more beside the board.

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

### 6.2 Code changes, file:line (`games/unmatched/src/`)
| # | file:line | today | change |
| --- | --- | --- | --- |
| P1 | `renderer.css:69-71` (`.um-main` + `@container (min-width:1150px)` 1.7fr / 1fr), `:77` (`svg.um-board` 100 %, uncapped), `renderer.tsx:573-581` | map takes 1.7fr of the container, any height | map width `min(free column, (100vh − 96px) × 1.5437)` from viewport math, floored at 912 when the column allows; ≥1900: decision panel \| map columns; below: panel under the map. No container query or size containment near `.zb` |
| P2 | `renderer.tsx:567-569` (`.um-players` above the map), `renderer.css:16` (auto-fit 300) | hero panels push the map to y ≈ 600 | ≥1900: hero column left of the map; below: a row under the hand |
| P3 | `renderer.css:231-234` (`.um-cards--hand` nowrap + `overflow-x:auto`, −34 px fan, rotate), `:186` (`.um-card{148px}`) | overlapping fan that scrolls sideways | wrap, row gap 24 and top room 26 (a selected card lifts 22), column gap 14, no negative margin, no rotation; cards 170 / 190 / 150, two per row at ≤600 |
| P4 | `renderer.css:150` (`.um-choices--compact{max-block-size:200px;overflow-y:auto}`), used at tsx:694, 703, 712 | the move list scrolls inside itself | no cap, the list wraps |
| P5 | `renderer.tsx:561-565` (`.um__meta`), `:786-790` (`.um-log`), `:571` (`TurnIndicator`), all `!framed` | repeat the bar and the log | hidden |
| P6 | `renderer.tsx:153-180` (`UmCard`), `renderer.css:4-7` (`--um-*` on `.um`), `:212` (hover lift only) | no preview | hover/focus on a hand card or hero card shows it at 300 / 440 in a portal on `<body>` (`createPortal`, `position: fixed`, `--z-pop`, `bgvPlaceLayer`); the `--um-*` vars move to a class shared by `.um` and the portal |
| P7 | `renderer.css:7` (`.um{container-type:inline-size}`) | inline-size container | keep as is (never `size`); nothing new near `.zb` |

## 7. Open
1. Live run: done 2026-11-29 (§3).
2. Decide whether the decision panel moves into the merged bar (code); then the map can grow to the artboard's 1272 at 1920.
