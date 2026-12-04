# Space Base («اسپیس بیس») v2: BGA layout on the live page (CP3, prepared offline 2026-11-28; live run done 2026-11-29)

**Rule 2 (owner, 2026-11-27): exactly like BGA.**
- The page scrolls.
- No component scrolls inside itself; the log feed is the only exception.
- Nothing is shrunk to fit one screen.
- Cards are at least BGA's size.
- There is one merged top bar.

**Sources**
- **Design target:** [«میز بازی‌ها: گروه‌ها ۲» › 24. اسپیس بیس (گروه د۲)](https://claude.ai/artifact/V1bByScrS1HonALjhJMk6Q#page-space-base), built by `group-d2-v2/tools/games/space-base.js` (CP1 and CP2 passed).
- **Zones:** `../../frames/group-d2/bga-zones.md`, CP2 row «Space Base».
- **BGA reference:** «ref/bga-capture/space-base/» (فایل کارگاه طراحی؛ در این زیپ نیست) (table 954739922): everything fixed, long page.

**Live table:** the tutorial `/tables/afea15ec-b41c-463c-bdc1-b6f3aafbbecf`, as Metiow in the owner's Chrome.
- Tutorials render in `GameView` without the BGA shell variant (`Table.tsx:701`). Real tables use `FrameView`; decided: option A, see `../../frames/group-d2/SHELL-6.1.md` and §6.1 SH6.
- **Step 0:** roll the dice (`rules.ts:119-136`, steps `:252-259`; dice fixed 3 + 4). Learner 36 VP / 9 credits / income 4, heavy ship in sector 7; opponent 33 VP with two ships deployed in sector 7; shop rows of 6 with the tutorial buy primed. Zones: rival list (`<details open>` at ≥720), console, shipyard, my board.

## 1. Files
| file | what |
| --- | --- |
| `fit-proof.css` | the game part, scoped to `html.fp-space-base`. It is added after the shared shell part, `../../frames/gd-shell.css` (rail 240, merged top bar, tutorial card collapsed, rail sticky only when it fits, hover portal, phone tabs). |
| `config.js` | the table path; the board (`.sb-bays--board`, my printed board: the shop is about 930 px tall at 390), cards and zones the runner must find (a run that finds none FAILS); hover sources; phone tabs |
| `fit-proof.css` | the pastes for the live run, each 3 KB or less (11 chunks). `00-ORDER.md` gives the order: TM's generic audit, harness and place chunks 01–08b, then `20-…30-…` from this folder. Built by `group-d2-v2/tools/chunk.js space-base`, which syntax-checks every chunk. |
| `data/` | the live measurements (written at the Chrome turn) |

Lint: `node group-d2-v2/tools/lint.js space-base` finds all 51 classes used by the proof in the live code (0 missing); game selectors grepped against the tutorial branch.

## 2. Zone table (BGA → ours on the live DOM)
| | BGA (capture) | ours, live DOM | how (proof) | code (§6.2) |
| --- | --- | --- | --- | --- |
| A | top bar + instruction line | `.tbl-top` sticky, with `.tbl-dock` laid over the game bar's middle | shell CSS + `--fp-bar-*` measured by JS | SH1, SH5 |
| B | shop: 3 tier rows × 6 ships 83×194 | `section.sb-yard`: per row the deck stack at ship size + 6 ships 96×216 | grid area `yard`; CSS sizes | P1, P2 |
| C | dice | `section.sb-console` as a 230 column beside the rows (right side in RTL): dice 84, roll / choose / pass buttons stacked | grid area `dice` | P3 |
| D | own band (12-slot rail ~1150) | `section.sb-me`: head + ledger + printed board at min(1600, column) (≈1150 at 1440), stations scaled to the slot | grid area `me` | P4 |
| E | one band per other player | `ul.sb-rivals` one full-width band per rival (compact bays, 13 px) | grid area `riv` | P5, P6 |
| F | rail 240 + log | `.tbl-rail` 240; `.tbl-moves` is the only feed | shell | SH3, SH4 |
| hover | – | preview: a shop ship at 200, or a bay (station + tucked red cards) with its full label as caption, in a portal on `<body>`, `--z-pop`, `bgvPlaceLayer` + `translate: none` + `__fixLeft` | shared JS + CSS zoom | P8 |
| tabs | BGA mobile: shop, then bands | «کارگاه و تاس \| ایستگاه‌ها \| بازیکنان» (shop rows, then dice; my band first), tab bar sticky with the game bar | shared JS + CSS | SH9, SH13–SH15 |

## 3. Measurements
**Live run 2026-11-29 (Claude in Chrome, Metiow, the tutorial table): after the proof, rule 2 PASSES at 2560×1215, 1920×1080 and 1440×900 and in every 768 and 390 tab.** Raw lines, with every fix made during the run, are in `data/live-2026-11-29.txt`:

```
# Space Base, live CP3 run 2026-11-29 (tutorial /tables/afea15ec-...). Columns as in ticket-to-ride/data. BGA (fixed): ship cards 83x194, 12-slot rail ~1150.
before-2560 / 1920 / 1440 | shop 18@80x100, deck stack 51x115, my bays 157/109/73 wide x63 | rail 296 | PASS rule 2 (but shop ships < BGA 83x194)
after-2560x1215 | page 1426 | shop 18@96x216, deck 96x216, my bays 12@118x117, rival bays 179x76 | rail 240 sticky | pop inline-end, translate none, on body | inner 0 | PASS
after-1920x1080 | page 1410 | shop 18@96x216, deck 96x216, my bays 12@115x117, rival bays 125x76 | rail 240 sticky | pop inline-end | inner 0 | PASS
after-1440x900  | page 1321 | shop 18@96x216, deck 96x216, my bays 12@82x97 (board ~1150), rival 88x76 | rail 240 sticky | pop inline-end | inner 0 | PASS
after-768x1024 [کارگاه و تاس] shop 96x216 / [ایستگاه‌ها] my bays 12@54x105 (12 across), rivals 58x54 / [بازیکنان] | tabs visible | inner 0 | PASS x3
after-390x844 [کارگاه و تاس] shop 66x150 (BGA phone 44x102) / [ایستگاه‌ها] bays 52x66 (2 rows of 6) / [بازیکنان] | tabs visible | inner 0 | PASS x3
# fixes during the run: rail player names wrap (shared; 'Metiow' was cut by an ellipsis); tablet board: 12 fluid tracks + station art 46 (fixed 59 px tracks pushed my band 49 px sideways)
```

Runner checks per run:
- no inner scroll (log excluded);
- the board whole once scrolled to and not covered;
- no covered controls, no clipped text, no overlap, no sideways overflow;
- hover layer on top;
- nothing off the board;
- configured cards and zones found.

Animations are paused while measuring (resting layout). The «before» runs show the live site today.

**Before (v1 phase-A measures, «workers/group-d2/games/space-base/REPORT.md» (فایل کارگاه طراحی؛ در این زیپ نیست), and the inventory):**
- Shop ships are 80 px wide (`5rem`) with 9–11 px text: below BGA's 83×194.
- Stations on my board have 27 px art and 9 px names; rivals sit in a half-width auto-fit grid.
- The rail is 296 px; the tutorial card is a row in the dock.

## 4. Images
The live screenshots time out in the extension (TM, Gaia), so the visual target is [«میز بازی‌ها: گروه‌ها ۲» › 24. اسپیس بیس (گروه د۲)](https://claude.ai/artifact/V1bByScrS1HonALjhJMk6Q#page-space-base) plus the tab sheets.

## 5. What the proof can't do in CSS (code only)
- The merged bar as one DOM row: the proof overlays `.tbl-dock` with `position: fixed`.
- The hover preview as a real component: the proof clones the ship or the bay.
- Ship cards are text + sprite cards, not the printed cards: the proof sizes the box (96×216, art 96 tall, 12–13 px text). Stations on the board are not ship cards either.
- Rivals' boards are compact text bays. The printed board art is a hashed renderer asset the proof cannot reference, so rival bands stay compact (P5).
- Rivals fold in `<details>` that start closed below 720 px (`renderer.tsx:75`, `:108`): collapsible, not scrolling, but the «ایستگاه‌ها» tab shows them closed on phone (P6).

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

### 6.2 Code changes, file:line (`games/space-base/src/`)
| # | file:line | today | change |
| --- | --- | --- | --- |
| P1 | `renderer.css:9` (`.sb-ship--md{5rem}`), `:11` (art 2.2rem), `:13-18` (text .52–.68rem), `:90` (≤480 4.3rem) | ships 80 px, tiny text | 96×216 at every desktop and tablet size, art 96 tall, text 12–13 px; ≤600: 66×150 (BGA phone 44×100) |
| P2 | `renderer.css:75-77`, `:112` (`.sb-yard__lvl{3.2rem}`) | deck stack 51 px, rows centred | deck stack at ship width; rows start-aligned, gap 10 / 14 |
| P3 | `renderer.tsx:197-206`, `renderer.css:69-71`, `:100` (`.sb-die-img{54px}`) | console is a row above the shop | dice column 230 beside the shop rows (one grid: `"dice yard" "me me" "riv riv"`); dice 84; buttons full width |
| P4 | `renderer.css:103` (`.sb-bays--board` = 100% of `.sb-me`), `:32` (station art 1.7rem), `:33` (names .55rem) | board stretches with the felt, stations tiny | board `min(100%, 1600px)` centred; station art 72 (52 at ≤1599); names and tucks 12 px |
| P5 | `renderer.tsx:181-195` (`.sb-rivals`, `Bays compact`), `renderer.css:56` (auto-fit 22rem) | rivals side by side, compact text bays | one full-width band per rival with the printed board (`Bays` non-compact), like mine |
| P6 | `renderer.tsx:75`, `:108` (`wideScreen()` → `<details open>`) | rivals closed below 720 | open at every width (the tab holds them; no fold needed) |
| P7 | `renderer.tsx:179` (`TurnIndicator` when `!framed`) | repeats the shell's status | hidden |
| P8 | `renderer.css:81` (`.sb-pick--can:hover` lift only), native `title` (tsx:136, 143) | no preview | hover/focus on a shop ship or bay shows a preview at 200 in a portal on `<body>` (`createPortal`, `position: fixed`, `--z-pop`), placed with `bgvPlaceLayer`; reset `translate`/`transform` |

## 7. Open
1. Live run: done 2026-11-29 (§3).
2. At 900–1199 the shop column is narrow, so ship rows wrap (no sideways overflow); the artboard has no size in that range.
