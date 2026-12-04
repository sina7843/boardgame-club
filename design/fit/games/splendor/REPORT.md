# Splendor («کهربا») v2: BGA layout on the live page (CP3, prepared offline 2026-11-29; live run done 2026-11-29)

**Rule 2 (owner, 2026-11-27): exactly like BGA.**
- The page scrolls.
- No component scrolls inside itself; the log feed is the only exception.
- Nothing is shrunk to fit one screen.
- Cards are at least BGA's size.
- There is one merged top bar.

**Sources**
- **Design target:** [«میز بازی‌ها: گروه‌ها ۲» › 32. کهربا (گروه د۲)](https://claude.ai/artifact/V1bByScrS1HonALjhJMk6Q#page-splendor) (CP1 and CP2 passed).
- **Zones:** `../../frames/group-d2/bga-zones.md`, CP2 row «Splendor».
- **BGA reference:** «ref/bga-capture/splendor/» (فایل کارگاه طراحی؛ در این زیپ نیست).

**Live table:** the tutorial `/tables/2ddb26e0-81fa-4f71-b66d-39018f660a02`, as Metiow in the owner's Chrome.
- Tutorials render in `GameView` without the BGA shell variant (`Table.tsx:701`). Real tables use `FrameView`; decided: option A, see `../../frames/group-d2/SHELL-6.1.md` and §6.1 SH6.
- **Step 0:** take 3 different gems. The bank, market, nobles and ledgers are all visible; `.sp__takebar` appears after the pick (`rules.ts:161-166`).

## 1. Files
| file | what |
| --- | --- |
| `fit-proof.css` | the game part, scoped to `html.fp-splendor`. It is added after the shared shell part, `../../frames/gd-shell.css` (rail 240, merged top bar, tutorial card collapsed, rail sticky only when it fits, hover portal, phone tabs). |
| `config.js` | the table path; the board, cards and zones the runner must find (a run that finds none FAILS); hover sources; phone tabs |
| `fit-proof.css` | the pastes for the live run, each 3 KB or less. `00-ORDER.md` gives the order: TM's generic audit, harness and place chunks 01–08b, then `20-…30-…` from this folder. Built by `group-d2-v2/tools/chunk.js splendor`, which syntax-checks every chunk. |
| `data/` | the live measurements (written at the Chrome turn) |

Lint: `node group-d2-v2/tools/lint.js splendor` finds all 44 classes used by the proof in the live code (0 missing).

## 2. Zone table (BGA → ours on the live DOM)
| | BGA (capture) | ours, live DOM | how (proof) | code (§6.2) |
| --- | --- | --- | --- | --- |
| A | top bar + instruction line | `.tbl-top` sticky, with `.tbl-dock` (status + clock + tutorial buttons) laid over the game bar's middle | shell CSS + `--fp-bar-*` measured by JS | SH1, SH5 |
| B | tier rows: pile + 4 cards, 124×164, fixed | `.sp__market` in a fixed-width column of 5 × 136 px (cards 136×190) | `.sp` grid, `.sp__table{display:contents}` | P1 |
| C | token column | `.sp__bank` as a column, tokens 82 px | CSS | P2 |
| D | nobles column (110) | `.sp__nobles` as a column, faces 110 px | CSS | P3 |
| E | player panels (own gems, bonuses, reserved) | `.sp__players` under the board, own ledger first; reserved cards full size (136) | CSS order | P4 |
| F | rail 240 + log | `.tbl-rail` 240; `.tbl-moves` is the only feed | shell | SH3, SH4 |
| hover | – | card preview: a clone of the market or reserved card in a portal on `<body>`, `--z-pop`, `bgvPlaceLayer` + `translate: none` + `__fixLeft` | shared JS | P5 |
| tabs | BGA mobile: panels, nobles, tokens, tier rows | «بازار \| میز من \| بازیکنان», tab bar sticky with the game bar | shared JS + CSS | SH9, SH13–SH15 |

## 3. Measurements
**Live run 2026-11-29 (Claude in Chrome, Metiow, the tutorial table): after the proof, rule 2 PASSES at 2560×1215, 1920×1080 and 1440×900 and in every 768 and 390 tab.** Raw lines, with every fix made during the run, are in `data/live-2026-11-29.txt`:

```
# Splendor, live CP3 run 2026-11-29 (Claude in Chrome, Metiow, tutorial /tables/2ddb26e0-..., harness on robots.txt). Columns as in ticket-to-ride/data.
before-2560x1215 | page 1215 | market 12@73x102, noble 3@104x61, bank gem 32 | rail 296 | FAIL boardWhole (and cards < BGA 124x164)
before-1920x1080 | page 1081 | market 12@73x102, noble 3@104x61, bank gem 32 | rail 296 | FAIL boardWhole (and cards < BGA)
before-1440x900  | page 1106 | market 12@73x102, noble 3@104x61, bank gem 32 | rail 296 | FAIL boardWhole (and cards < BGA)
after-2560x1215 | page 1215 | market 12@136x190, noble 3@122x175 (face 110), bank gem 82 | board 736x614 vis 1 obs 0 | rail 240 sticky | pop inline-end, translate none, on body | inner 0 | PASS
after-1920x1080 | page 1080 | market 12@136x190, noble 3@122x175, bank gem 82 | board 736x614 vis 1 obs 0 | rail 240 sticky | pop inline-end, translate none, on body | inner 0 | PASS
after-1440x900  | page 997  | market 12@136x190, noble 3@122x175, bank gem 74x82 | board 736x614 vis 1 obs 0 | rail 240 sticky | pop inline-start, translate none, on body | inner 0 | PASS
after-768x1024 [بازار] | page 1220 | market 12@141x197 (BGA 114x154), noble 123x80 | board 719x608 vis 1 | tabs visible | inner 0 | PASS
after-768x1024 [میز من] / [بازیکنان] | page 1024 | ledgers / rail cards wrap (744) | tabs visible | inner 0 | PASS
after-390x844 [بازار] | page 983 | market 12@65x91 (BGA 60x81), noble 123x80 | board 341x291 vis 1 | tabs visible | inner 0 | PASS
after-390x844 [میز من] / [بازیکنان] | page 844 | ledgers / rail cards wrap (366) | tabs visible | inner 0 | PASS
# no reserved cards at tutorial step 0, so the 136 px reserved-card rule is CSS-only (not seen live)
# fixes during the run: phone gutters 16+12 -> 8+4 (shared), .sp padding 10px 4px and row gap 4px on phone; runner scrolls to top before the audit
```

Runner checks per run:
- no inner scroll (log excluded);
- the board whole once scrolled to and not covered;
- no covered controls, no clipped text, no overlap, no sideways overflow;
- hover layer on top;
- nothing off the board;
- configured cards and zones found.

Animations are paused while measuring (resting layout). The «before» runs show the live site today.

**Before (from v1's phase-A measures, «workers/group-d2/games/splendor/REPORT.md» (فایل کارگاه طراحی؛ در این زیپ نیست)):**
- Market cards are about 73×102 against BGA's 124×164: smaller than BGA.
- The rail is 296 px.
- The tutorial card is a row in the dock.

## 4. Images
The live screenshots time out in the extension (TM, Gaia), so the visual target is [«میز بازی‌ها: گروه‌ها ۲» › 32. کهربا (گروه د۲)](https://claude.ai/artifact/V1bByScrS1HonALjhJMk6Q#page-splendor) plus the tab sheets.

## 5. What the proof can't do in CSS (code only)
- The merged bar as one DOM row: the proof overlays `.tbl-dock` with `position: fixed`.
- The hover preview as a real component: the proof clones the card.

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

### 6.2 Code changes, file:line (`games/splendor/src/`)
| # | file:line | today | change |
| --- | --- | --- | --- |
| P1 | `renderer.css:40-41`, `:150` (`.sp__table>.sp__market{inline-size:min(100%,24rem)}`), `:67` (`.sp-card--md{min-block-size:5.2rem}`) | market 384 px wide, so cards are about 73×102 (smaller than BGA's 124×164) | desktop: market column `5 × 136px + 4 × 14px`; rows gap 20; cards 136 wide, aspect 5/7; cost bubbles 1.6rem, points 1.6rem |
| P1b | `renderer.tsx:183-219` (`.sp` > `.sp__nobles` then `.sp__table`) and `renderer.css:148,160-161` | nobles in a row above, bank + market in a flex row | desktop order = BGA: market \| bank column \| nobles column (LTR), action bars under it, ledgers under that. Either reorder the JSX or keep it and use the proof's grid (`.sp__table{display:contents}`). |
| P2 | `renderer.css:149` (`.sp__table>.sp__bank`), `:151` (`.sp-chip--md img{2rem}`) | 32 px tokens | tokens 82 px in a column |
| P3 | `renderer.css:28`, `:139` (`.sp-noble__face{3.2rem}`) | 51 px faces in a row | nobles column, faces 110 px, need badges 1.5rem |
| P4 | `renderer.tsx:240-245` (`.sp__players`), `renderer.css:99`, `:122` (`.sp-pl__res .sp-slot{4.2rem}`), `:68` (`.sp-card--sm`) | ledgers in auto-fit 15rem columns; reserved cards 45 px (unreadable) | own ledger first; reserved cards full size (136, aspect 5/7); bonus and token badges 2rem / 2.6rem |
| P5 | `renderer.css:57` (`.sp-slot--buy:hover` lift only) | no preview | hover or focus on a market or reserved card shows a preview in a portal on `<body>` (`createPortal`, `position: fixed`, `--z-pop`), placed with `bgvPlaceLayer`; reset `translate` and `transform`; re-place on ResizeObserver and image load |
| P6 | `renderer.tsx:184` (`TurnIndicator` when `!framed`) | repeats the shell's status | hidden (the merged bar carries the status) |

## 7. Open
1. Live run: done 2026-11-29 (§3).
2. Phone: in BGA's mobile order the nobles row comes first, but our tab «بازار» shows nobles, then bank, then tiers. Same order, nothing to decide.
