# Point Salad («بازار سبزی») v2: BGA layout on the live page (CP3, prepared offline 2026-11-29)

**Rule 2 (owner, 2026-11-27): exactly like BGA.** The page scrolls; no component scrolls inside itself (the log feed is the only exception); nothing shrinks to fit; cards at least BGA's size; one merged top bar.

**Sources**
- **Design target:** [«میز بازی‌ها: گروه‌ها ۲» › 14. بازار سبزی (گروه ج۲)](https://claude.ai/artifact/V1bByScrS1HonALjhJMk6Q#page-point-salad) (CP1 and CP2 passed), module `group-c2-v2/tools/games/point-salad.js`.
- **Zones:** `group-c2-v2/work/point-salad-zones.md` and the CP2 table in `../../frames/group-c2/bga-zones.md`.
- **BGA reference:** «ref/bga-capture/point-salad/» (فایل کارگاه طراحی؛ در این زیپ نیست) (table 954539342, 2p spectator).

**Live table:** the tutorial `/tables/b53de8a7-1011-4b69-9f87-32a42ed2f936` («workers/group-c2/TABLES-CREATED.md» (فایل کارگاه طراحی؛ در این زیپ نیست)), as Metiow in the owner's Chrome. Tutorials render in `GameView` without the BGA variant (`Table.tsx:701`); real tables use `FrameView`; decided: option A (§6.1 SH6).
- **Step 0** (`rules.ts:126-135`, steps at `:225`): 2 players, your turn, three rounds left. Market: pile 1 = one point card («+2 per tomato, −1 per lettuce», hinted), pile 2 = a point card over 2 more, pile 3 empty («خالی»); 6 veggies under them. You: 1 tomato + 2 point cards; the rival: 2 lettuce + carrot + 2 point cards. `.ps__bar` («برداشتن ۰ سبزی») is rendered because taking veggies is legal.

## 1. Files
| file | what |
| --- | --- |
| `fit-proof.css` | the game part, scoped to `html.fp-point-salad`, added after the shared shell part `../../frames/gd-shell.css` (rail 240, merged top bar, tutorial card collapsed at the foot of the rail, rail sticky only when it fits, hover portal, phone tabs). |
| `config.js` | table path; board, cards and zones the runner must find (a run that finds none FAILS); hover sources; phone tabs. |
| `fit-proof.css` | the pastes for the live run, each ≤ 3 KB, order in `00-ORDER.md` (TM generic chunks 01–08b, then `20-…31-…` from this folder). Built by `group-c2-v2/tools/chunk.js point-salad` (syntax-checked: «all chunks ok», 12 chunks). |
| `data/` | the live measurements (written at the Chrome turn). |

Lint: `node group-c2-v2/tools/lint.js point-salad` finds all 41 classes used by the proof in the live code (0 missing).

## 2. Zone table (BGA → ours on the live DOM)
| | BGA (capture) | ours, live DOM | how (proof) | code (§6.2) |
| --- | --- | --- | --- | --- |
| A | top bar + instruction line | `.tbl-top` sticky, `.tbl-dock` (status, clock, tutorial buttons) over the game bar's middle | shell | SH1, SH5 |
| B | main column 680: one area per player (name, point-card row, veggie row) | `.ps__players` = grid column 1 (≤ 820, 960 at ≥2400), one area per player, **own at the bottom** (`.ps-pl--me` order 9, as BGA for a seated player); point cards **120×163** (108 / 140) with the points badge; veggie counts as 40 px icon chips | `.ps` grid `820 \| max-content`, LTR | P1, P3, P4 |
| C | MARKET column 330 (right): 3 piles (count above) + 2 veggies under each, cards 100×140 | `.ps__market` = grid column 2, its own 3×3 grid (LTR, pile 1 at the left), cards **120×163** (108 / 140), success ring | CSS | P2 |
| D | (instruction line) take 2 veggies | `.ps__bar` under the market | CSS | P2 |
| E | rail 240 + log | `.tbl-rail` 240, `.tbl-moves` the only feed | shell | SH3, SH4 |
| hover | – | preview at 300 px in a portal on `<body>` (`zoomClone`): market veggie / printed point card cloned as an `<img>`, an HTML point card cloned whole with 48 px icons; `--z-pop`, `bgvPlaceLayer` + `translate: none` + `__fixLeft` | shared JS | P5 |
| tabs | BGA mobile: areas, market, cards 57×80 | «بازار \| حریف \| بازیکنان»: market 3 across (≈105 at 390, 110 on tablet) + the take bar + your area (point cards 3 per row); the rival's area; the rail | shared JS + CSS | SH9, SH13–SH15 |

## 3. Measurements
**Live run 2026-11-29 (Claude in Chrome, Metiow, the tutorial table): after the proof, rule 2 PASSES at 2560×1215, 1920×1080 and 1440×900 and in every 768 and 390 tab** (leader accepted CP3, 2026-11-29). Raw lines, with any fix made during the run, are in `data/live-2026-11-29.txt`:

```
# Point Salad, live CP3 run 2026-11-29 (Claude in Chrome, Metiow, tutorial /tables/b53de8a7-..., harness on robots.txt). Columns as in sushi-go/data.
before-2560x1215 | page 1215 | market 6@67x91, piles 2@88x62, rules 4@104x54, veg 19 px | rail 296 | FAIL boardWhole
before-1920x1080 | page 1080 | same | rail 296 | FAIL boardWhole
before-1440x900 | page 1011 | same | rail 296 | FAIL boardWhole
after-2560x1215 | page 1215 | market 6@140x190, piles 2@140x190, rules 4@140x190 (BGA 100x140) | rail 240 sticky | pop inline-end, on body | inner 0 | PASS
after-1920x1080 | page 1080 | market 6@120x163, piles 2@120x163, rules 4@120x163, veg 40 px | rail 240 sticky | pop inline-end, on body | inner 0 | PASS
after-1440x900 | page 900 | market 6@108x147, piles, rules 108x147 | rail 240 sticky | pop inline-end, on body | inner 0 | PASS
after-768x1024 [بازار] | page 1210 | market 6@110x149, piles 2@110x149, own rules 2@110x149 | tabs visible | inner 0 | PASS
after-768x1024 [حریف] | page 1024 | rules 2@110x149 | tabs visible | inner 0 | PASS
after-768x1024 [بازیکنان] | page 1024 | tabs visible | inner 0 | PASS
after-390x844 [بازار] | page 1233 | market 6@106x143, piles 2@106x143, own rules 2@106x143 | tabs visible | inner 0 | PASS
after-390x844 [حریف] | page 844 | rules 2@111x150 | tabs visible | inner 0 | PASS
after-390x844 [بازیکنان] | page 844 | tabs visible | inner 0 | PASS
```

**Step-0 empty zones:** none; every configured zone was filled and measured live.

## 4. Images
Extension screenshots time out (TM, Gaia), so the visual target is [«میز بازی‌ها: گروه‌ها ۲» › 14. بازار سبزی (گروه ج۲)](https://claude.ai/artifact/V1bByScrS1HonALjhJMk6Q#page-point-salad) and the tab sheets `cp2-point-salad-{768x1024,390x844}-tabs.png`.

## 5. What the proof can't do in CSS (code only)
- The merged bar as one DOM row (the proof overlays `.tbl-dock`).
- The hover preview as a real component (the proof clones the card).
- **The veggie piles as cards** (BGA and the artboard: 6 cascading piles of veggie cards with the count under each): live draws only an icon + count per veggie (`.ps-pl__veg`); the proof enlarges them to 40 px chips. The cascade needs JSX (and `data-overlap-ok`, as passed at CP2).
- The Persian caption under each point card (artboard): live has none (the printed English text stays tiny; the hover shows it at 300 px).
- The HTML point card is drawn as a green card with a white plate (artboard look) from the live `.ps-rule`; its rule key line («بیشترین / کمترین») is not a separate element.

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

### 6.2 Code changes, file:line (`games/point-salad/src/`)
| # | file:line | today | change |
| --- | --- | --- | --- |
| P1 | `renderer.tsx:107-160` (`.ps` children: market, bar, players), `:92` (own seat first), `renderer.css:2` (`.ps` one centred column) | market on top, players under it, own first | desktop = BGA: player column (own area at the bottom) at the inline-start + the market column at its right (LTR) |
| P2 | `renderer.tsx:107-132` (`.ps__market`), `:142` (`.ps__bar`), `renderer.css:8`, `:13` and `:18` (empty pile / slot 4.2rem), `:57` (`.ps-vegcard{inline-size:4.2rem}`), `:60-64` (phone 3.3rem) | market cards 67×91 (smaller than BGA's 100×140) | market cards 120×163 (108 below 1800, 140 at ≥2400) in a panel; the take bar under it |
| P3 | `renderer.tsx:150-157` (`.ps-pl__rules`), `renderer.css:21` (`.ps-rule` min 5.5rem × 3.4rem token), `:42` | point cards as small token boxes | point cards at the card size (120×163), aspect 112/152, points badge on the corner, Persian caption under each |
| P4 | `renderer.tsx:149` (`.ps-pl__veg`), `:20` (`VegIcon` inline size 1.2rem), `renderer.css:31` (auto-fit 16rem), `:33`, `:36`, `:39` | veggie counts as 19 px icons; areas in auto-fit columns | one full-width area per player; the veggie row as 6 cascading piles of veggie cards (BGA), count under each |
| P5 | none (no preview) | – | hover/focus on a market veggie or a point card: preview in a portal on `<body>` (`createPortal`, fixed, `--z-pop`) at 300 px, `bgvPlaceLayer`, reset `translate`/`transform`, re-place on ResizeObserver and image load |
| P6 | `renderer.tsx:98` (`TurnIndicator` when `!framed`) | repeats the bar's status | hidden (merged bar) |


### 6.3 Assets delivered (owner's GPT batch 2, 2026-11-29)
| # | item | change |
| --- | --- | --- |
| A1 | copy `GPT-ASSETS/OUT/point-salad/*` (114 files: 114 × 224×304) into `games/point-salad/src/art/` (same names overwrite the earlier, lower-resolution files) | provenance: `GPT-ASSETS/OUT/SOURCES.md` § point-salad |
| A2 | renderer | Point cards: `point-salad-rule-${String(id).padStart(3,'0')}.png` by engine id from `rules.ts` (CARDS, 0–107, 224×304); the six named `point-salad-<veg>-rule-NN.png` keep today's display conditions. Veggie side: `point-salad-cabbage|carrot|lettuce|onion|pepper|tomato.png` (224×304, REDO-2), same names. |
| A3 | REDO-2 (2026-11-29) | `point-salad-rule-054..059` (the «set» card) re-typeset to fit; the artboard now uses `rule-054` (no HTML fallback). Copy them and the 6 veggie faces too (same names). |

The artboards (`artboards/`) use this art; re-measured clean at all 10 sizes and tabs, card sizes unchanged (≥ reference).

## 7. Open
1. Live run: at the Chrome turn.
2. Tab 2 label: the artboard names the rival («نیلوفر»); config tab labels are static, so the live tab reads «حریف».
3. `VegIcon` sizes are inline styles (`renderer.tsx:20`), so the proof sizes them with `!important`.
4. Missing art (owner list, `group-c2-v2/OWNER-ASSETS.md`): printed point-card faces (6 delivered; the rest are HTML cards).
