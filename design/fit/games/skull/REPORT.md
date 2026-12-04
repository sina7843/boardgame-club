# Skull («جمجمه») v2: BGA-stand-in layout on the live page (CP3, prepared offline 2026-11-29)

**Rule 2 (owner, 2026-11-27): exactly like BGA.** The page scrolls; no component scrolls inside itself (the log feed is the only exception); nothing shrinks to fit; cards at least the reference size; one merged top bar.

**Sources**
- **Design target:** [«میز بازی‌ها: گروه‌ها ۲» › 15. جمجمه (گروه ج۲)](https://claude.ai/artifact/V1bByScrS1HonALjhJMk6Q#page-skull) (CP1 and CP2 passed), module `group-c2-v2/tools/games/skull.js`.
- **Zones:** `group-c2-v2/work/skull-zones.md` and `../../frames/group-c2/bga-zones.md` (CP2 table; leader: discs with a seat-colour ring and a thin outline, gold ring on the top disc, bid numbers right to left).
- **Reference:** on BGA but no live table; stand-in BGA «Love Letter» «ref/bga-capture/love-letter/» (فایل کارگاه طراحی؛ در این زیپ نیست) (table 954528783, 3p; hand card 114×156, centre cards 143×195).

**Live table:** the tutorial `/tables/832354e6-bb39-4ff2-b901-10fb86bc869c` («workers/group-c2/TABLES-CREATED.md» (فایل کارگاه طراحی؛ در این زیپ نیست)), as Metiow in the owner's Chrome. Tutorials render in `GameView` without the BGA variant (`Table.tsx:701`); real tables use `FrameView`; decided: option A (§6.1 SH6).

**Tutorial step 0** (`rules.ts:169-171` deal, `:309-321` steps): 2 players (the unofficial 2-player game), phase «first», your turn, both on 1 point (each mat on its scored side), empty stacks, your 4 discs (3 roses, 1 skull). No bid banner and no bid strip yet (they appear from step 2). `need` = `hand` + `mat`.

## 1. Files
| file | what |
| --- | --- |
| `fit-proof.css` | the game part, scoped to `html.fp-skull`, added after the shared shell part `../../frames/gd-shell.css` (rail 240, merged top bar, tutorial card collapsed at the foot of the rail, rail sticky only when it fits, hover portal, phone tabs). |
| `config.js` | table path; board, cards and zones the runner must find (a run that finds none FAILS); hover sources; phone tabs. |
| `fit-proof.css` | the pastes for the live run, each ≤ 3 KB, order in `00-ORDER.md` (TM generic chunks 01–08b, then `20-…` from this folder: 12 chunks, 4 of them CSS). Built by `group-c2-v2/tools/chunk.js skull` (syntax-checked, «all chunks ok»). |
| `data/` | the live measurements (written at the Chrome turn). |

Lint: `node group-c2-v2/tools/lint.js skull` finds all 37 classes used by the proof in the live code (0 missing).

## 2. Zone table (reference → ours on the live DOM)
| | reference (Love Letter) | ours, live DOM | how (proof) | code (§6.2) |
| --- | --- | --- | --- | --- |
| A | top bar + instruction line | `.tbl-top` sticky, `.tbl-dock` (status, clock, tutorial buttons, «کنار می‌کشم» DockSlot) over the game bar's middle | shell | K1 |
| B | opponents' boxes in a row along the top | `.sk-mats` is `display: contents`, `.sk` a centred flex-wrap; each opponent `li.sk-mat` (order 1) a box: caption on top (name, discs, pass / bid), the mat 296 (278 / 352) with the stack | CSS | K2, K3 |
| C | stack (face down) | `.sk-stack` laid out disc by disc (bottom first), 2 per row, gap 16, discs 120 (114 / 144); each disc ringed in its owner's seat colour (`li[data-flip-anchor="seat-N"]` → `--seat-(N+1)`, as the rail) + `--seat-outline`; the top disc (last slot) has the gold ring outside | CSS | K3, K4 |
| D | centre row | `.sk-banner` (order 2) as a full-width row: the bid number on a 96 px gold disc + «پیشنهاد X» + discs on the table | CSS | K5 |
| E | own box, bottom centre | your `li.sk-mat.is-me` (order 3, seat ring) + `.sk__mine` (order 4) on one line: `.sk__hand` on the felt, discs 120 with your seat ring | CSS (`:has()` finds your seat for the ring colour) | K6 |
| F | round tokens under the own box | `.sk-bid` inside `.sk__mine`, numbers 52 px, **right to left** | CSS | K7 |
| G | rail 240 + log | `.tbl-rail` 240, `.tbl-moves` the only feed | shell | SH3, SH4 |
| hover | – | disc preview: the disc image cloned into a portal on `<body>` at 250 px (native art), `--z-pop`, `bgvPlaceLayer` + `translate: none` + `__fixLeft` | shared JS | K8 |
| tabs | BGA mobile: one column, 56–96 px cards | «میز \| دیسک‌های من \| بازیکنان»: banner + opponents' mats / banner + your mat + discs + bid strip / rail; discs 120 on phone (mat min(320, full width)), 110 on tablet (2 mats per row); bid buttons 48 | shared JS + CSS | SH9, SH13–SH15 |

Board = the first `.sk-mat__bg` (an opponent's mat, 296 at 1920): `.sk-mats` itself is `display: contents` and has no box.

## 3. Measurements
**Live run 2026-11-29 (Claude in Chrome, Metiow, the tutorial table): after the proof, rule 2 PASSES at 2560×1215, 1920×1080 and 1440×900 and in every 768 and 390 tab** (leader accepted CP3, 2026-11-29). Raw lines, with any fix made during the run, are in `data/live-2026-11-29.txt`:

```
# Skull, live CP3 run 2026-11-29 (Claude in Chrome, Metiow, tutorial /tables/832354e6-...). Columns as in sushi-go/data. No stacks on the mats at step 0 (stack null: the seat-colour ring is CSS-only).
before-2560x1215 | page 1215 | hand discs 4@56, mats 2@148 | rail 296 | FAIL boardWhole
before-1920x1080 | page 1080 | same | rail 296 | FAIL boardWhole
before-1440x900 | page 900 | same | rail 296 | FAIL boardWhole
after-2560x1215 | page 1215 | discs 4@144, mats 2@352 | rail 240 sticky | pop inline-end, on body | inner 0 | PASS
after-1920x1080 | page 1080 | discs 4@120 (ref Love Letter hand card 114x156), mats 2@296 | rail 240 sticky | pop inline-start, on body | inner 0 | PASS
after-1440x900 | page 900 | discs 4@114, mats 2@278 | rail 240 sticky | pop inline-end, on body | inner 0 | PASS
after-768x1024 [میز | دیسک‌های من | بازیکنان] | mat 296 / discs 4@110 + mat 296 | tabs visible | PASS x3
after-390x844 [میز | دیسک‌های من | بازیکنان] | mat 320 / discs 4@120 + mat 320 | tabs visible | PASS x3
```

**Step-0 empty zones, artboard-proven:** at tutorial step 0 the stacks on the mats (and so the seat-colour disc ring, CP2 follow-up) is still empty, so its size is not seen live. The rule is in `fit-proof.css` and is proven on the artboards: discs 120 at 1920, 144 at 2560, 114 at 1440 with a 5 px seat-colour ring; phone 120 (CP2 passed). Per the leader (2026-11-29) this counts as artboard-proven.

## 4. Images
Extension screenshots time out (TM, Gaia), so the visual target is [«میز بازی‌ها: گروه‌ها ۲» › 15. جمجمه (گروه ج۲)](https://claude.ai/artifact/V1bByScrS1HonALjhJMk6Q#page-skull) and the tab sheets [«میز بازی‌ها: گروه‌ها ۲» › 15. جمجمه (گروه ج۲)](https://claude.ai/artifact/V1bByScrS1HonALjhJMk6Q#page-skull).

## 5. What the proof can't do in CSS (code only)
- The merged bar as one DOM row (the proof overlays `.tbl-dock`).
- The hover preview as a real component (the proof clones the image).
- A seat class on each mat: the proof reads the flip anchor `data-flip-anchor="seat-N"` for the colour, and `:has()` for your own discs.
- «Points n/2» and the bid as a disc in the opponent's box: live has them as caption text only.
- The bid strip as a separate row under your box (live it sits inside `.sk__mine`).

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



### 6.2 Code changes, file:line (`games/skull/src/`)
| # | file:line | today | change |
| --- | --- | --- | --- |
| K1 | `renderer.tsx:101` (`TurnIndicator` when `!framed`) | repeats the bar's status | hidden (merged bar) |
| K2 | `renderer.tsx:107-149` (`ul.sk-mats`, own mat last by `order` `:79`), `renderer.css:2-4` | one centred wrapping row of all mats (yours last), banner above them | opponents' boxes on top, banner in the middle, your mat + discs + bid strip at the bottom (Love Letter) |
| K3 | `renderer.tsx:118-137` (`.sk-mat__bg`, `.sk-mat__l` under the mat), `renderer.css:7` (`.sk-mat__bg{148px}`), `:39-46` (phone 78) | mat 148, caption under it | box per player: caption on top, mat 296 (278 below 1800, 352 at ≥2400) |
| K4 | `renderer.tsx:120-130` (`.sk-stack`, `.sk-slot` `--k`), `:142` (`data-flip-anchor` only), `renderer.css:9-10` (one grid cell, `translateY(k × −5px)`), `:12` (`.sk-disc--md{108px}`), `:44` | the discs pile on top of each other | disc by disc, 2 per row, 120 (114 / 144); a seat class on the `li` (`sk-mat--seat-N`) for the seat-colour ring + outline; the top disc ringed in gold |
| K5 | `renderer.tsx:103-105` (`.sk-banner`), `renderer.css:23-25` (pill, 44 px number) | a small pill above the mats | the middle row: the bid on a 96 px disc, who bid, discs on the table, who passed |
| K6 | `renderer.tsx:151-160` (`.sk__mine`, `.sk__hand`), `:157` (`size="sm"`), `renderer.css:13` (`.sk-disc--sm{56px}`), `:26-27` | hand discs 56 under the mats | your discs 120 beside your mat, in your seat colour |
| K7 | `renderer.tsx:161-168` (`.sk-bid`, `.sk-n`), `renderer.css:31-33` (`.sk-n{44px}`) | numbers 44, left to right in RTL flow | the bid strip under your box, numbers 52 (48 on phone), right to left |
| K8 | none (no preview) | – | hover/focus on a disc: preview in a portal on `<body>` (`createPortal`, fixed, `--z-pop`), `bgvPlaceLayer`, reset `translate`/`transform`, re-place on ResizeObserver and image load |


### 6.3 Assets delivered (owner's GPT batch 2, 2026-11-29)
| # | item | change |
| --- | --- | --- |
| A1 | copy `GPT-ASSETS/OUT/skull/*` (22 files: 10 × 250×250, 12 × 560×560) into `games/skull/src/art/` (same names overwrite the earlier, lower-resolution files) | provenance: `GPT-ASSETS/OUT/SOURCES.md` § skull |
| A2 | renderer | Mats `skull-player-1..6-points-0|1.png` (560×560) and discs for players 5–6 plus missing ones for 1–4 (`skull-player-N-back|rose|skull.png`, 250×250); merge with the existing discs (same names). Players 5–6 are now covered. |

The artboards (`artboards/`) use this art; re-measured clean at all 10 sizes and tabs, card sizes unchanged (≥ reference).

## 7. Open
1. Live run: at the Chrome turn. Only tutorial step 0 (phase «first», empty stacks, 2 players) is proven; stacks, banner, bid strip and the reveal are styled but not measured.
2. Board = the first `.sk-mat__bg` (296 at 1920, 352 at 2560): it always fits one screen.
3. The seat-colour ring relies on `data-flip-anchor="seat-N"` mapping to the rail's `seat-(N+1)`; if the rail numbers seats differently in this game, only the ring colour is off (no rule-2 effect).
4. Art colours (1 brown, 2 red, 3 teal, 4 orange) still differ from the rail's seat colours; the ring carries the seat colour, as decided at CP2.
5. Missing art (owner list, `group-c2-v2/work/skull-assets.md`): player 1 back; faces player 2 skull, player 3 skull, player 4 rose; mat sides player 2 «points 1», player 3 «points 0», player 4 «points 1»; anything for seats 5–6.
