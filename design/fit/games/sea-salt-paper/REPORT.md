# Sea Salt & Paper («کاغذ و دریا») v2: BGA layout on the live page (CP3, prepared offline 2026-11-29)

**Rule 2 (owner, 2026-11-27): exactly like BGA.** The page scrolls; no component scrolls inside itself (the log feed is the only exception); nothing shrinks to fit; cards at least BGA's size; one merged top bar.

**Sources**
- **Design target:** [«میز بازی‌ها: گروه‌ها ۲» › 20. کاغذ و دریا (گروه ج۲)](https://claude.ai/artifact/V1bByScrS1HonALjhJMk6Q#page-sea-salt-paper) (CP1 and CP2 passed), module `group-c2-v2/tools/games/sea-salt-paper.js`.
- **Zones:** `group-c2-v2/work/sea-salt-paper-zones.md` and the CP2 table in `../../frames/group-c2/bga-zones.md`.
- **BGA reference:** «ref/bga-capture/sea-salt-paper/» (فایل کارگاه طراحی؛ در این زیپ نیست) (table 954499314, 2p spectator).

**Live table:** the tutorial `/tables/8fb20654-e986-447c-ab5d-6d37faa23c0c` («workers/group-c2/TABLES-CREATED.md» (فایل کارگاه طراحی؛ در این زیپ نیست)), as Metiow in the owner's Chrome. Tutorials render in `GameView` without the BGA variant (`Table.tsx:701`); real tables use `FrameView`; decided: option A (§6.1 SH6).
- **Step 0** (`rules.ts:180-190`, steps at `:357`): 2 players, your turn, draw phase. Your hand: 6 cards (crab, 2 boats, 2 shells, mermaid); pile 1 = one crab (hinted: «take it»), pile 2 = 3 cards (fish on top); the deck shows its count. `.sp2__players` lists both players, nothing played yet; `.sp2__choice` (drawn cards / crab pick) and `.sp2__bar` are not rendered yet.

## 1. Files
| file | what |
| --- | --- |
| `fit-proof.css` | the game part, scoped to `html.fp-sea-salt-paper`, added after the shared shell part `../../frames/gd-shell.css` (rail 240, merged top bar, tutorial card collapsed at the foot of the rail, rail sticky only when it fits, hover portal, phone tabs). |
| `config.js` | table path; board, cards and zones the runner must find (a run that finds none FAILS); hover sources; phone tabs. |
| `fit-proof.css` | the pastes for the live run, each ≤ 3 KB, order in `00-ORDER.md` (TM generic chunks 01–08b, then `20-…31-…` from this folder). Built by `group-c2-v2/tools/chunk.js sea-salt-paper` (syntax-checked: «all chunks ok», 12 chunks). |
| `data/` | the live measurements (written at the Chrome turn). |

Lint: `node group-c2-v2/tools/lint.js sea-salt-paper` finds all 47 classes used by the proof in the live code (0 missing).

## 2. Zone table (BGA → ours on the live DOM)
| | BGA (capture) | ours, live DOM | how (proof) | code (§6.2) |
| --- | --- | --- | --- | --- |
| A | top bar + instruction line | `.tbl-top` sticky, `.tbl-dock` (status, clock, tutorial buttons) over the game bar's middle | shell | SH1, SH5 |
| B | table centre (left): deck + 2 discard piles side by side, cards 149×208 | `.sp2__sea` = grid column 1 (the renderer's own sea background): deck back + pile 1 + pile 2 in one row, cards **160×223** (150 below 1800 and at ≥2400); `.sp2__round` above it | `.sp2` grid `max-content \| 1fr`, LTR | P1, P2 |
| C | pick row (the 2 drawn cards) under the piles | `.sp2__choice` under the sea, gold ring (CSS only: not rendered at step 0) | grid area `choice` | P3 |
| D | own player table: hand row | `.sp2__me` at the top of the players column: points line + `.sp2__hand` (6 cards at 160, wrap), seat ring | grid area `me` | P4 |
| E | one table per player (name strip + played duos), stacked; side by side at 2560 | `.sp2__players` under the hand, own first (`.sp2-pl--me` order −1); played duos full size (160) in a blue row; 2 columns at ≥2400 | CSS | P5 |
| F | rail 240 + log | `.tbl-rail` 240, `.tbl-moves` the only feed; the round table `.sp2__log` (after a round) spans both columns | shell + CSS | SH3, SH4 |
| hover | – | card preview at 300 px in a portal on `<body>`: the printed face is cloned as an `<img>`; a sprite card is cloned whole (sized by `.fp-sea-salt-paper .gd-pop .gd-pop__c.sp2-card`); `--z-pop`, `bgvPlaceLayer` + `translate: none` + `__fixLeft` | shared JS | P6 |
| tabs | BGA mobile: centre, then tables, cards 87×121 | «میز و دست من \| میز حریف \| بازیکنان»: piles 3 across (≈105 at 390, 132 on tablet), hand 3 per row (5 on tablet), opponent tables with duos 4 per row (5 on tablet) | shared JS + CSS | SH9, SH13–SH15 |

## 3. Measurements
**Live run 2026-11-29 (Claude in Chrome, Metiow, the tutorial table): after the proof, rule 2 PASSES at 2560×1215, 1920×1080 and 1440×900 and in every 768 and 390 tab** (leader accepted CP3, 2026-11-29). Raw lines, with any fix made during the run, are in `data/live-2026-11-29.txt`:

```
# Sea Salt & Paper, live CP3 run 2026-11-29 (Claude in Chrome, Metiow, tutorial /tables/8fb20654-..., harness on robots.txt). Columns as in sushi-go/data.
# tutorial step 0: draw step; no duos played yet (played null: CSS-only)
before-2560x1215 | page 1215 | hand 6@70x98, piles 2@70x98, deck 54x74 | rail 296 | FAIL boardWhole
before-1920x1080 | page 1080 | same | rail 296 | FAIL boardWhole
before-1440x900 | page 900 | same | rail 296 | FAIL boardWhole
after-2560x1215 | page 1215 | hand 6@150x209, piles 2@150x209, deck 150x209 (BGA 149x208) | rail 240 sticky | pop inline-start, on body | inner 0 | PASS
after-1920x1080 | page 1080 | hand 6@160x223, piles 2@160x223, deck 160x223 | rail 240 sticky | pop inline-start, on body | inner 0 | PASS
after-1440x900 | page 900 | hand 6@150x209, piles 2@150x209, deck 150x209 | rail 240 sticky | pop inline-start, on body | inner 0 | PASS
after-768x1024 [میز و دست من] | page 1143 | hand 6@136x190, piles 2@126x176, deck 126x176 | tabs visible | inner 0 | PASS
after-768x1024 [میز حریف] | page 1024 | tabs visible | inner 0 | PASS
after-768x1024 [بازیکنان] | page 1024 | tabs visible | inner 0 | PASS
after-390x844 [میز و دست من] | page 1043 | hand 6@106x147, piles 2@100x139, deck 100x139 | tabs visible | inner 0 | PASS
after-390x844 [میز حریف] | page 844 | tabs visible | inner 0 | PASS
after-390x844 [بازیکنان] | page 844 | tabs visible | inner 0 | PASS
```

**Step-0 empty zones, artboard-proven:** at tutorial step 0 the played duos is still empty, so its size is not seen live. The rule is in `fit-proof.css` and is proven on the artboards: played cards 160×223 at 1920, 150×209 at 2560 and 1440; phone 98–106 px (CP2 passed). Per the leader (2026-11-29) this counts as artboard-proven.

## 4. Images
Extension screenshots time out (TM, Gaia), so the visual target is [«میز بازی‌ها: گروه‌ها ۲» › 20. کاغذ و دریا (گروه ج۲)](https://claude.ai/artifact/V1bByScrS1HonALjhJMk6Q#page-sea-salt-paper) and the tab sheets `cp2-sea-salt-paper-{768x1024,390x844}-tabs.png`.

## 5. What the proof can't do in CSS (code only)
- The merged bar as one DOM row (the proof overlays `.tbl-dock`).
- The hover preview as a real component (the proof clones the card).
- One player table holding hand + name + duos (BGA): live keeps your hand (`.sp2__me`) and your duos (`.sp2-pl--me`) in two elements, so the proof shows them as two stacked panels.
- The opponent's hand as a row of card backs (artboard): live only writes «n کارت در دست» in the name strip; the deck back is a CSS stripe (`.sp2-deck__back`) in the tutorial, the printed back (`BACK`) is used only when framed.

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

### 6.2 Code changes, file:line (`games/sea-salt-paper/src/`)
| # | file:line | today | change |
| --- | --- | --- | --- |
| P1 | `renderer.tsx:107-195` (`.sp2` children: round, players, sea, choice, me, log), `renderer.css:2` (`.sp2` one centred column) | round line, players, piles, choice, hand, all stacked and centred | desktop = BGA block: table centre in a `max-content` column at the inline-start (LTR), the players column right of it (hand first, then one table per player); 2560: tables side by side |
| P2 | `renderer.tsx:130-147` (`.sp2__sea`), `renderer.css:12` (`.sp2-card--md` 3.4×4.6rem), `:60` and `:79` (4.4rem), `:31` (`.sp2-deck, .sp2-pile`), `:33` (`.sp2-deck__back` 3.4×4.6rem) | pile and hand cards ≈70×98 (smaller than BGA's 149×208) | every card 160×223 (150 below 1800 and at ≥2400), aspect 149/208; piles in one row with the count under each |
| P3 | `renderer.tsx:150-163` (`.sp2__choice`), `renderer.css:37` | the drawn cards in a centred strip | the pick row under the piles (BGA), gold ring, cards 160 |
| P4 | `renderer.tsx:166-189` (`.sp2__me`, `.sp2__hand`), `renderer.css:39`, `:42` | hand centred under a dashed line | own table at the top of the players column: name strip, hand row (wraps), then the duos row |
| P5 | `renderer.tsx:119-127` (`.sp2__players`, `.sp2-pl__head`, `.sp2-pl__played`), `renderer.css:13` (`.sp2-card--sm` 1.6×2.1rem), `:18` (auto-fit 14rem), `:19`, `:26-27`, `:61` | players in auto-fit columns; played duos 26×34 | one table per player, own first; duos full size (160) on a blue row; opponent hand as card backs with the count |
| P6 | none (no preview) | – | hover/focus on a hand, pile, pick or played card: preview in a portal on `<body>` (`createPortal`, fixed, `--z-pop`) at 300 px, `bgvPlaceLayer`, reset `translate`/`transform`, re-place on ResizeObserver and image load |
| P7 | `renderer.tsx:106` (`TurnIndicator` when `!framed`) | repeats the bar's status | hidden (merged bar) |


### 6.3 Assets delivered (owner's GPT batch 2, 2026-11-29)
| # | item | change |
| --- | --- | --- |
| A1 | copy `GPT-ASSETS/OUT/sea-salt-paper/*` (55 files: 55 × 298×416) into `games/sea-salt-paper/src/art/` (same names overwrite the earlier, lower-resolution files) | provenance: `GPT-ASSETS/OUT/SOURCES.md` § sea-salt-paper |
| A2 | renderer | Same 00–54 slot convention as today (`sea-salt-paper-NN.png`, now 298×416); the live game maps its card instances to slots by kind and colour (SOURCES.md). All 55 slots exist, so the renderer can drop any face fallback. |

The artboards (`artboards/`) use this art; re-measured clean at all 10 sizes and tabs, card sizes unchanged (≥ reference).

## 7. Open
1. Live run: at the Chrome turn.
2. Tab 2 label: the artboard names the opponent («میز نیلوفر»); config tab labels are static, so the live tab reads «میز حریف» (all opponents in that tab at 3–4 players).
3. Desktop at 1920: six hand cards at 160 need ≈1040 px; the players column is ≈1030, so the sixth card may wrap to a second line (allowed: wrap, never shrink). Checked at the Chrome turn.
4. Missing art (owner list, `group-c2-v2/OWNER-ASSETS.md`): 40 of the 55 printed faces (15 delivered; the rest show the BGA photo in a coloured frame).
