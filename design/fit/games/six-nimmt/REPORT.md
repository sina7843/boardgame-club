# 6 nimmt! («گاو شش») v2: BGA layout on the live page (CP3, prepared offline 2026-11-29)

**Rule 2 (owner, 2026-11-27): exactly like BGA.** The page scrolls; no component scrolls inside itself (the log feed is the only exception); nothing shrinks to fit; cards at least BGA's size; one merged top bar.

**Sources**
- **Design target:** [«میز بازی‌ها: گروه‌ها ۲» › 22. گاو شش (گروه ج۲)](https://claude.ai/artifact/V1bByScrS1HonALjhJMk6Q#page-six-nimmt) (CP1 and CP2 passed), module `group-c2-v2/tools/games/six-nimmt.js`.
- **Zones:** `group-c2-v2/work/six-nimmt-zones.md` and the CP2 table in `../../frames/group-c2/bga-zones.md` (leader: phone rows stay one line).
- **BGA reference:** «ref/bga-capture/six-nimmt/» (فایل کارگاه طراحی؛ در این زیپ نیست) (table 954509921, 6p spectator).

**Live table:** the tutorial `/tables/e8b46be8-d371-415c-b2a9-aec2ecc79173` («workers/group-c2/TABLES-CREATED.md» (فایل کارگاه طراحی؛ در این زیپ نیست)), as Metiow in the owner's Chrome. Tutorials render in `GameView` without the BGA variant (`Table.tsx:701`); real tables use `FrameView`; decided: option A (§6.1 SH6).
- **Step 0** (`rules.ts:145-149`, steps at `:242`): 2 players, one round («یک دست»); your hand 5 · 29 · 50 · 72 (72 hinted); rows [10], [21 23 26 28], [40 41 44 46 47] (full: its 6th card takes it), [70]. `.sn__scores` shows both players; `.sn__reveal` is not rendered (nothing revealed yet); no row is a button.

## 1. Files
| file | what |
| --- | --- |
| `fit-proof.css` | the game part, scoped to `html.fp-six-nimmt`, added after the shared shell part `../../frames/gd-shell.css` (rail 240, merged top bar, tutorial card collapsed at the foot of the rail, rail sticky only when it fits, hover portal, phone tabs). |
| `config.js` | table path; board, cards and zones the runner must find (a run that finds none FAILS); hover sources; phone tabs. |
| `fit-proof.css` | the pastes for the live run, each ≤ 3 KB, order in `00-ORDER.md` (TM generic chunks 01–08b, then `20-…31-…` from this folder). Built by `group-c2-v2/tools/chunk.js six-nimmt` (syntax-checked: «all chunks ok», 12 chunks). |
| `data/` | the live measurements (written at the Chrome turn). |

Lint: `node group-c2-v2/tools/lint.js six-nimmt` finds all 40 classes used by the proof in the live code (0 missing).

## 2. Zone table (BGA → ours on the live DOM)
| | BGA (capture) | ours, live DOM | how (proof) | code (§6.2) |
| --- | --- | --- | --- | --- |
| A | top bar + instruction line | `.tbl-top` sticky, `.tbl-dock` (status, clock, tutorial buttons) over the game bar's middle | shell | SH1, SH5 |
| B | row board 496×448 top-left: 4 rows × (5 slots + red bull slot), cards 66×102 | `.sn__rows` = grid column 1 on the felt; each `.sn-row` = 5 cards/slots + `.sn-slot--danger`; cards **92×142** (80×124 below 1800, 112×173 at ≥2400); the row total `.sn-row__heads` laid on the red slot | `.sn` grid `max-content \| 1fr`, LTR | P1, P2, P3 |
| C | hand + played-card board (player only), right of the rows | `.sn__hand` column 2, row 1, on the felt with the seat ring; cards **104×161** (92 / 124), wrap, no fan | CSS | P4 |
| D | (same board) who has chosen this turn | `.sn__scores` column 2, row 2, as the «this turn» panel: each player's bulls and ✓ / … | CSS | P5 |
| E | revealed cards in placing order | `.sn__reveal` column 2, row 3 (CSS only: not rendered at step 0) | CSS | P5 |
| F | rail 240 + log | `.tbl-rail` 240, `.tbl-moves` the only feed | shell | SH3, SH4 |
| hover | – | card preview: the card cloned (`zoomClone`; the sprite keeps its inline position) into a portal on `<body>` at 300 px, `--z-pop`, `bgvPlaceLayer` + `translate: none` + `__fixLeft` | shared JS | P6 |
| tabs | BGA mobile: rows at 35×54 | «ردیف‌ها و دست \| بازیکنان»: board edge to edge, each row ONE line = 5 cards + a 30 px bull slot with the total (≈62–67 px cards at 390, §7), hand 4 per row; tablet: rows at 100 px, hand 92 px | shared JS + CSS | SH9, SH13–SH15 |

## 3. Measurements
**Live run 2026-11-29 (Claude in Chrome, Metiow, the tutorial table): after the proof, rule 2 PASSES at 2560×1215, 1920×1080 and 1440×900 and in every 768 and 390 tab** (leader accepted CP3, 2026-11-29). Raw lines, with any fix made during the run, are in `data/live-2026-11-29.txt`:

```
# 6 nimmt!, live CP3 run 2026-11-29 (Claude in Chrome, Metiow, tutorial /tables/e8b46be8-..., harness on robots.txt). Columns as in sushi-go/data.
before-2560x1215 | page 1215 | row 11@42x58, hand 4@67x93 | rail 296 | FAIL boardWhole, noOverlap
before-1920x1080 | page 1080 | row 11@42x58, hand 4@67x93 | rail 296 | FAIL boardWhole, noOverlap
before-1440x900 | page 1040 | row 11@42x58, hand 4@67x93 | rail 296 | FAIL boardWhole, noOverlap
after-2560x1215 | page 1215 | row 11@112x173, hand 4@124x192 (BGA 66x102) | rail 240 sticky | pop inline-start, on body | inner 0 | PASS
after-1920x1080 | page 1080 | row 11@92x142, hand 4@104x161 | rail 240 sticky | pop inline-start, on body | inner 0 | PASS
after-1440x900 | page 900 | row 11@80x124, hand 4@92x142 | rail 240 sticky | pop inline-start, on body | inner 0 | PASS
after-768x1024 [ردیف‌ها و دست] | page 1413 | row 11@100x155, hand 4@92x142 | tabs visible | inner 0 | PASS
after-768x1024 [بازیکنان] | page 1024 | tabs visible | inner 0 | PASS
after-390x844 [ردیف‌ها و دست] | page 1104 | row 11@66x102 (one line per row, = BGA desktop), hand 4@76x118 | tabs visible | inner 0 | PASS
after-390x844 [بازیکنان] | page 844 | tabs visible | inner 0 | PASS
# fix during the run: phone rows were 62x96 (live gutters are wider than the artboard's); bull-head column 30 -> 24, gaps 3 -> 2, row padding 3 -> 2/1 (fit-proof.css), rows now 66x102. First run at 390 before the fix: PASS with row 11@62x96.
```

**Step-0 empty zones:** none; every configured zone was filled and measured live.

## 4. Images
Extension screenshots time out (TM, Gaia), so the visual target is [«میز بازی‌ها: گروه‌ها ۲» › 22. گاو شش (گروه ج۲)](https://claude.ai/artifact/V1bByScrS1HonALjhJMk6Q#page-six-nimmt) and the tab sheets `cp2-six-nimmt-{768x1024,390x844}-tabs.png`.

## 5. What the proof can't do in CSS (code only)
- The merged bar as one DOM row (the proof overlays `.tbl-dock`).
- The hover preview as a real component (the proof clones the card).
- The «this turn» panel as BGA's played-card board with one slot per player (hidden back / ✓): live has only the score pills with ✓ / …; the slots need JSX.
- The bull-head badge on each card (artboard `data-badge`): the live card renders the heads in HTML but hides them (`renderer.css:69`); the badge needs code if the leader wants it.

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

### 6.2 Code changes, file:line (`games/six-nimmt/src/`)
| # | file:line | today | change |
| --- | --- | --- | --- |
| P1 | `renderer.tsx:78-128` (`.sn` children: scores, rows, reveal, hand, meta), `renderer.css:2` (`.sn` one centred column) | score pills, rows, reveal, hand, all stacked and centred | desktop = BGA: row board in a `max-content` column at the inline-start (LTR), hand + «this turn» + reveal in the column right of it (JSX order or the proof's grid) |
| P2 | `renderer.css:12-13` (`.sn__rows`, `.sn-row`), `:19` (`.sn-slot` 2.6×3.6rem), `:32` (`.sn-card--small` 2.6×3.6rem), `:63` (phone 2.1×3rem) | row cards ≈42×58 (smaller than BGA's 66×102) | row cards 92×142 (80 below 1800, 112 at ≥2400), aspect 66/102; board on the felt with 8 px gaps |
| P3 | `renderer.tsx:96-97` (`.sn-slot--danger`, `.sn-row__heads`), `renderer.css:17` (`margin-inline-start:auto`) | the bull total trails the row after the red slot | the total sits on the red 6th slot (bottom), as on the artboard and BGA's bull slot |
| P4 | `renderer.tsx:120-126` (`.sn__hand`), `renderer.css:50`, `:52`, `:103` (`margin-inline-start:min(-1rem,…)` fan), `:55` | hand 67×93 in one overlapping fan | hand 104×161 (92 / 124), side by side, wraps; panel on the felt with the seat ring, right of the rows; phone 4 per row |
| P5 | `renderer.tsx:78-86` (`.sn__scores`), `:108-116` (`.sn__reveal`), `renderer.css:4`, `:41`, `:44` (taken cards 24×34) | score pills and revealed cards centred | «this turn» panel under the hand (who has chosen, then the revealed cards in order); taken cards ≥ 48 px |
| P6 | none (no preview) | – | hover/focus on a row, hand or revealed card: preview in a portal on `<body>` (`createPortal`, fixed, `--z-pop`) at 300 px, `bgvPlaceLayer`, reset `translate`/`transform`, re-place on ResizeObserver and image load |
| P7 | `renderer.tsx:76` (`TurnIndicator` when `!framed`) | repeats the bar's status | hidden (merged bar) |


### 6.3 Assets delivered (owner's GPT batch 2, 2026-11-29)
| # | item | change |
| --- | --- | --- |
| A1 | copy `GPT-ASSETS/OUT/six-nimmt/*` (109 files: 109 × 264×408) into `games/six-nimmt/src/art/` (same names overwrite the earlier, lower-resolution files) | provenance: `GPT-ASSETS/OUT/SOURCES.md` § six-nimmt |
| A2 | renderer | Replace the sprite (`art/cards.webp`, 66×102 cells) with one image per card, `six-nimmt-${String(n).padStart(3,'0')}.png` for 1–104 (264×408). The face prints the bull count; keep the extra bull badge on phone only. |

The artboards (`artboards/`) use this art; re-measured clean at all 10 sizes and tabs, card sizes unchanged (≥ reference).

## 7. Open
1. Live run: at the Chrome turn.
2. Phone rows (leader: one line): at 390 the row cards come out ≈67 px wide without a page scrollbar and ≈62 px when the tab scrolls inside the harness iframe (the scrollbar takes ~17 px). Both are above BGA's phone 35×54, a little under its desktop 66×102. Alternative (not built): wrap 3 + 3 at ≈112 px.
3. `zoomClone: true` because sprite cards have no `<img>` of their own (the first `<img>` would be a bull icon); the clone's shape comes from `.fp-six-nimmt .gd-pop__c.sn-card`.
4. Missing art (owner list, `group-c2-v2/OWNER-ASSETS.md`): hi-res faces (27 printed faces delivered; the rest are the 66×102 BGA sprite, upscaled).
