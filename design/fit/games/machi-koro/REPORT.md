# Machi Koro («ماچی کورو») v2: BGA layout on the live page (CP3, prepared offline 2026-11-28; live run done 2026-11-29)

**Rule 2 (owner, 2026-11-27): exactly like BGA.**
- The page scrolls.
- No component scrolls inside itself; the log feed is the only exception.
- Nothing is shrunk to fit one screen.
- Cards are at least BGA's size.
- There is one merged top bar.

**Sources**
- **Design target:** [«میز بازی‌ها: گروه‌ها ۲» › 30. ماچی کورو (گروه د۲)](https://claude.ai/artifact/V1bByScrS1HonALjhJMk6Q#page-machi-koro) (CP1 and CP2 passed), built by `group-d2-v2/tools/games/machi-koro.js`.
- **Zones:** `../../frames/group-d2/bga-zones.md`, CP2 row «Machi Koro».
- **BGA reference:** Machi Koro is not on BGA. The closest structure is Splendor («ref/bga-capture/splendor/» (فایل کارگاه طراحی؛ در این زیپ نیست)): one fixed market board with card rows and a side column. The cities use RftG's one band per player.

**Live table:** the tutorial `/tables/ac0d3fe3-20d9-4d25-bfc2-0c3973440296`, as Metiow in the owner's Chrome.
- Tutorials render in `GameView` without the BGA shell variant (`Table.tsx:701`). Real tables use `FrameView`; decided: option A, see `../../frames/group-d2/SHELL-6.1.md` and §6.1 SH6.
- **Step 0:** late game; the learner only lacks the Shopping Mall and must roll 2 dice (`rules.ts:153-157`, `:284-290`). The market and all three cities are visible. The dice tray is empty and collapsed (`renderer.css:72`), and the roll bar `.mk__bar` is shown.

## 1. Files
| file | what |
| --- | --- |
| `fit-proof.css` | the game part, scoped to `html.fp-machi-koro`. It is added after the shared shell part, `../../frames/gd-shell.css` (rail 240, merged top bar, tutorial card collapsed, rail sticky only when it fits, hover portal, phone tabs). |
| `config.js` | the table path; the board, cards and zones the runner must find (a run that finds none FAILS); hover sources; phone tabs |
| `fit-proof.css` | the pastes for the live run, each 3 KB or less. `00-ORDER.md` gives the order: TM's generic audit, harness and place chunks 01–08b, then `20-…30-…` from this folder. Built by `group-d2-v2/tools/chunk.js machi-koro`, which syntax-checks every chunk. |
| `data/` | the live measurements (written at the Chrome turn) |

Lint: `node group-d2-v2/tools/lint.js machi-koro` finds all 37 classes used by the proof in the live code (0 missing). Each game class was also checked by hand against the JSX, because the lint regex matches substrings (`\w` is lost in its template literal).

## 2. Zone table (BGA → ours on the live DOM)
| | BGA (Splendor structure) | ours, live DOM | how (proof) | code (§6.2) |
| --- | --- | --- | --- | --- |
| A | top bar + instruction line | `.tbl-top` sticky, with `.tbl-dock` (status + clock + tutorial buttons) laid over the game bar's middle | shell CSS + `--fp-bar-*` measured by JS | SH1, SH5 |
| B | fixed main board: card rows | `.mk__supply`: 5 × 3 cards of 124 × 136, read right to left, on one felt panel (`.mk::before`) | `.mk` grid (LTR), `.mk__top{display:contents}` | P1 |
| C | side column (Splendor's tokens) | `.mk__dice` as a fixed 200-wide dice tray (dice 80); the roll / TV / swap / landmark bars `.mk__bar` under it | CSS grid column 2 | P2 |
| D | player panels (RftG tableau bands) | `ul.mk__players`: one band per city, own city first; landmarks 90 tall, city cards 124 × 136, ×n badge 28 | CSS order + flex band | P3 |
| E | – | `.mk-buy__cost` (tutorial-only cost line) hidden; the cost is printed on the art | CSS | P4 |
| F | rail 240 + log | `.tbl-rail` 240; `.tbl-moves` is the only feed | shell | SH3, SH4 |
| hover | – | card preview: the market, city or landmark image in a portal on `<body>` (`zoomClone: false`, 300 px, caption = aria-label or alt) | shared JS | P5 |
| tabs | – | «بازار \| شهرها \| بازیکنان», tab bar sticky with the game bar; market 5 across (3 at ≤600) | shared JS + CSS | SH9, SH13–SH15 |

## 3. Measurements
**Live run 2026-11-29 (Claude in Chrome, Metiow, the tutorial table): after the proof, rule 2 PASSES at 2560×1215, 1920×1080 and 1440×900 and in every 768 and 390 tab.** Raw lines, with every fix made during the run, are in `data/live-2026-11-29.txt`:

```
# Machi Koro, live CP3 run 2026-11-29 (tutorial /tables/ac0d3fe3-...). Columns as in ticket-to-ride/data. Reference: Splendor (not on BGA), cards >= 124 wide.
before-2560x1215 / 1920x1080 / 1440x900 | market 15@84x92, city 8@58x64, landmark 8@57x40 | rail 296 | FAIL boardWhole (and cards < 124)
after-2560x1215 | page 1215 | market 15@124x136, city 8@124x136, landmark 8@129x90 | board 1172x444 vis 1 | rail 240 sticky | pop inline-end, translate none, on body | inner 0 | PASS
after-1920x1080 | page 1080 | market 15@124x136, city 8@124x136, landmark 8@129x90 | board 1172x444 vis 1 | rail 240 sticky | pop inline-end | inner 0 | PASS
after-1440x900  | page 1135 | market 15@124x136, city 8@124x136, landmark 8@129x90 | board 801x444 vis 1 | rail 240 sticky | pop inline-end | inner 0 | PASS
after-768x1024 [بازار] 15@124x136 / [شهرها] city 124x136, landmark 129x90 / [بازیکنان] | tabs visible | inner 0 | PASS x3
after-390x844 [بازار] page 1076, market 15@103x113 / [شهرها] page 1468, city 124x136, landmark 92x64 / [بازیکنان] | tabs visible | inner 0 | PASS x3
# fix during the run: phone market grid padding 12px 10px (stock badges stuck out 6 px -> noOffBoard)
# dice: no die element at step 0 (CSS-only, not seen live)
```

Runner checks per run:
- no inner scroll (log excluded);
- the board whole once scrolled to and not covered;
- no covered controls, no clipped text, no overlap, no sideways overflow;
- hover layer on top;
- nothing off the board;
- configured cards and zones found.

Animations are paused while measuring (resting layout). The «before» runs show the live site today.

**Before (from the inventory, «work/cp3/inventory.md» (فایل کارگاه طراحی؛ در این زیپ نیست) §3):**
- Market cards are 84 px wide, city cards 58 px (42 px at ≤600), landmarks 40 px tall.
- The market is LTR (`renderer.css:22`); the cities sit in auto-fit 16rem columns with your city last.
- The rail is 296 px, and the tutorial card is a row in the dock.

## 4. Images
The live screenshots time out in the extension (TM, Gaia), so the visual target is [«میز بازی‌ها: گروه‌ها ۲» › 30. ماچی کورو (گروه د۲)](https://claude.ai/artifact/V1bByScrS1HonALjhJMk6Q#page-machi-koro) plus the tab sheets `cp2-machi-koro-{768x1024,390x844}-tabs.png`.

## 5. What the proof can't do in CSS (code only)
- The merged bar as one DOM row: the proof overlays `.tbl-dock` with `position: fixed`.
- The roll / build buttons in the merged bar: in tutorials `DockSlot` renders inline, so they stay in `.mk__bar` under the dice tray. They are not moved by JS, because React re-renders those bars per phase.
- The artboard's dashed die placeholders, the coin bank and the landmark name + cost under each landmark don't exist in the live DOM. The proof only draws the tray outline.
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

### 6.2 Code changes, file:line (`games/machi-koro/src/`)
| # | file:line | today | change |
| --- | --- | --- | --- |
| P1 | `renderer.tsx:185-198` (`.mk__top > .mk__supply`), `renderer.css:22` (`repeat(5,auto)`, `direction:ltr`), `:24` (`.mk-buy .mk-card{84px}`), `:50`, `:59` (`.mk-buy__left` 22 px) | market 84 px cards, LTR, no board panel | desktop: one felt board (market \| dice tray, LTR outer order); market `repeat(5,124px)`, gap 18/14, read RTL; cards 124 wide (136 tall from the 92×101 art, asset note); pile badge 28 px |
| P2 | `renderer.tsx:158-182` (`.mk__dice`, three `.mk__bar`s), `renderer.css:6`, `:8` (`.mk-die{42px}`), `:72` | dice row above the market, collapsed when empty; bars centred under it | dice tray beside the market, fixed 200 wide and at least 96 tall, dice 80; the bars stacked under the tray (or in the merged bar once SH1 lands) |
| P3 | `renderer.tsx:143-148` (`city`), `:210-213` (order `[...others, me]`), `renderer.css:33-34`, `:41` (`.mk-lm img{40px}`), `:43` (`.mk-pl__cards` LTR, `min-block-size:80px`), `:18`, `:51` (`.mk-card{58px / 42px}`), `:20` | cities in auto-fit 16rem columns, own city last, cards 58 px, landmarks 40 px | one band per city (head, landmarks, cards in one wrapping row), own city first; city cards 124 at every size (phone too); landmarks 90 tall (64 at ≤600); ×n badge 28 px |
| P4 | `renderer.tsx:194` (`.mk-buy__cost` when `!framed`) | a cost line under each market card | removed (the cost is on the art; framed already omits it) |
| P5 | `renderer.tsx:63` (`title={CARD_FA[k]}` on `.mk-card`), `renderer.css:28` (hover outline only) | native title only | hover or focus on a market, city or landmark card shows a 300 px preview in a portal on `<body>` (`createPortal`, `position: fixed`, `--z-pop`), placed with `bgvPlaceLayer`; reset `translate` and `transform`; re-place on ResizeObserver and image load |
| P6 | `renderer.tsx:156` (`TurnIndicator` when `!framed`) | repeats the shell's status | hidden (the merged bar carries the status) |

## 6.3 Assets delivered (owner's GPT batch, accepted by the leader 2026-11-29)
- **Delivered:** all 23 cards and landmarks, `machi-koro-<name>.png` (276×303), with the same names as before. Source: `GPT-ASSETS/OUT/machi-koro/`.
- **Code item A1:** copy them into `games/machi-koro/src/art/` with the same names. They replace the 92×101 art, so nothing is scaled up any more. The landmarks are now cards of the same size (124×136 on desktop), built and unbuilt. CP2 artboards re-rendered: `compare/cp2-machi-koro-*`.

## 7. Open
1. Live run: done 2026-11-29 (§3).
2. Between 900 and about 1280 px the fixed board (5 × 124 + tray 200 + gaps ≈ 960) is wider than the felt column, as in Splendor and TTR. The runner measures 1440 and up only; this needs a shared decision (stack the tray under the market below 1280, or accept page width).
3. Card art: delivered at 276×303 on 2026-11-29 (§6.3), so no upscale.
