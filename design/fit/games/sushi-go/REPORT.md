# Sushi Go («سوشی گردان») v2: BGA layout on the live page (CP3, prepared offline 2026-11-29)

**Rule 2 (owner, 2026-11-27): exactly like BGA.** The page scrolls; no component scrolls inside itself (the log feed is the only exception); nothing shrinks to fit; cards at least BGA's size; one merged top bar.

**Sources**
- **Design target:** [«میز بازی‌ها: گروه‌ها ۲» › 18. سوشی گردان (گروه ج۲)](https://claude.ai/artifact/V1bByScrS1HonALjhJMk6Q#page-sushi-go) (CP1 and CP2 passed).
- **Zones:** `../../frames/group-c2/bga-zones.md` §3 (Sushi Go at 1920) and the CP2 table.
- **BGA reference:** «ref/bga-capture/sushi-go/» (فایل کارگاه طراحی؛ در این زیپ نیست) (table 954529520, 4p).

**Live table:** the tutorial `/tables/084562ad-90d6-440d-a869-455382a4b437` («workers/group-c2/TABLES-CREATED.md» (فایل کارگاه طراحی؛ در این زیپ نیست)), as Metiow in the owner's Chrome. Tutorials render in `GameView` without the BGA variant (`Table.tsx:701`); real tables use `FrameView`; decided: option A (§6.1 SH6).

## 1. Files
| file | what |
| --- | --- |
| `fit-proof.css` | the game part, scoped to `html.fp-sushi-go`, added after the shared shell part `../../frames/gd-shell.css` (rail 240, merged top bar, tutorial card collapsed at the foot of the rail, rail sticky only when it fits, hover portal, phone tabs). |
| `config.js` | table path; board, cards and zones the runner must find (a run that finds none FAILS); hover sources; phone tabs. |
| `fit-proof.css` | the pastes for the live run, each ≤ 3 KB, order in `00-ORDER.md` (TM generic chunks 01–08b, then `20-…` from this folder). Built by `group-c2-v2/tools/chunk.js sushi-go` (syntax-checked). |
| `data/` | the live measurements (written at the Chrome turn). |

Lint: `node group-c2-v2/tools/lint.js sushi-go` finds all 43 classes used by the proof in the live code (0 missing).

## 2. Zone table (BGA → ours on the live DOM)
| | BGA (capture) | ours, live DOM | how (proof) | code (§6.2) |
| --- | --- | --- | --- | --- |
| A | top bar + instruction line | `.tbl-top` sticky, `.tbl-dock` (status, clock, tutorial buttons) over the game bar's middle | shell | SH1, SH5 |
| B | hand strip on the belt (top of the block), cards ≈90×133 | `.sg__me` at the top of a fixed block (1092 at 1920, 1236 at ≥2400); `.sg-belt` wraps, cards 124×180 (112 below 1800, 144 at ≥2400) with the rule note | `.sg` grid `132px \| block`, LTR | P1, P2 |
| C | deck + «Round n/3» in the left margin at row 1 | `.sg__round` as the margin box (round and hand size; no deck art) | grid column 1 | P3 |
| D | one 187 px row per player, cards ≈90×133 | `.sg__players` one column, own row first (`.sg-pl--me` order −1); each `.sg-tab` a full-width mat row, plates 110×159 (104 / 128), no overlap; round points + maki on top of the mat | CSS | P4 |
| E | pudding fridge ×n at the row's end | `.sg-pl__pud` in the row header, icon 32 px + count | CSS | P5 |
| F | rail 240 + log | `.tbl-rail` 240, `.tbl-moves` the only feed | shell | SH3, SH4 |
| hover | – | card preview: the plate image cloned into a portal on `<body>` at 300 px, `--z-pop`, `bgvPlaceLayer` + `translate: none` + `__fixLeft` | shared JS | P6 |
| tabs | BGA mobile: panels, hand (33 px cards), rows (≈48 px), deck below | «دست من \| بشقاب‌ها \| بازیکنان»: hand 3 per row (5 on tablet), tableau 4 per row (≈80 px at 390, 110 on tablet); tab bar sticky with the game bar | shared JS + CSS | SH9, SH13–SH15 |

Nigiri on wasabi: the live renderer marks the nigiri with a gold ring (`.sg-plate--wasabi`) beside the wasabi plate, so the live page has no stacked overlap (the artboard's stacked look, passed at CP1, is a renderer option: P4b).

## 3. Measurements
**Live run 2026-11-29 (Claude in Chrome, Metiow, the tutorial table): after the proof, rule 2 PASSES at 2560×1215, 1920×1080 and 1440×900 and in every 768 and 390 tab** (leader accepted CP3, 2026-11-29). Raw lines, with any fix made during the run, are in `data/live-2026-11-29.txt`:

```
# Sushi Go, live CP3 run 2026-11-29 (Claude in Chrome, Metiow, tutorial /tables/084562ad-..., harness on robots.txt)
# columns: key | page height | cards (count@w x h) | board (.sg__players rect; vis = visible fraction once scrolled to) | rail | hover portal | tab bar visible after scrolling to the bottom | inner scrollers (log excluded) | rule 2
# tutorial step 0: hand of 7, every table still empty (tableau null), so the 110x159 tableau rule is CSS-only (not seen live)
before-2560x1215 | page 1215 | hand 7@72x104 | board - | rail 296 | pop - | inner 0 | FAIL boardWhole
before-1920x1080 | page 1080 | hand 7@72x104 | board - | rail 296 | pop - | inner 0 | FAIL boardWhole
before-1440x900 | page 900 | hand 7@72x104 | board - | rail 296 | pop - | inner 0 | FAIL boardWhole
after-2560x1215 | page 1215 | hand 7@144x209 | board 608,425 1236x457 vis 1 | rail 240 sticky | pop inline-end, translate none, on body | inner 0 | PASS
after-1920x1080 | page 1080 | hand 7@124x180 | board 360,397 1092x405 vis 1 obs 0 | rail 240 sticky | pop inline-end, translate none, on body | inner 0 | PASS
after-1440x900 | page 978 | hand 7@112x162 | board 203,501 941x387 vis 1 | rail 240 sticky | pop inline-start, translate none, on body | inner 0 | PASS
after-768x1024 [دست من] | page 1024 | hand 7@130x188 | tabs visible | inner 0 | PASS
after-768x1024 [بشقاب‌ها] | page 1024 | (tables empty at step 0) | inner 0 | PASS
after-768x1024 [بازیکنان] | page 1024 | rail cards wrap | inner 0 | PASS
after-390x844 [دست من] | page 1038 | hand 7@94x137 | inner 0 | PASS
after-390x844 [بشقاب‌ها] | page 844 | (tables empty at step 0) | inner 0 | PASS
after-390x844 [بازیکنان] | page 844 | rail cards wrap | inner 0 | PASS
# zones at 1920 after: top 44,12 1832x62; dock over the bar 326..1529; hand 360,135 1092x252; round box 216,397 132x69; players 360,397 1092x405; rail 1636,80 240x298
# fix during the run: the players tab still showed the empty .sg__players container (boardWhole FAIL at 768); .sg__players is now listed in the hand and table tabs (config.js)
```

**Step-0 empty zones, artboard-proven:** at tutorial step 0 the players' played cards (every table empty at step 0) is still empty, so its size is not seen live. The rule is in `fit-proof.css` and is proven on the artboards: tableau plates 110×159 at 1920, 128×185 at 2560, 104×151 at 1440; phone 76×109, tablet 110 (`group-c2-v2/work/m/sushi-go-v2-*.json`, CP2 passed). Per the leader (2026-11-29) this counts as artboard-proven.

## 4. Images
Extension screenshots time out (TM, Gaia), so the visual target is [«میز بازی‌ها: گروه‌ها ۲» › 18. سوشی گردان (گروه ج۲)](https://claude.ai/artifact/V1bByScrS1HonALjhJMk6Q#page-sushi-go) and the tab sheets.

## 5. What the proof can't do in CSS (code only)
- The merged bar as one DOM row (the proof overlays `.tbl-dock`).
- The hover preview as a real component (the proof clones the image).
- A deck pile with a count (no card-back art; owner asset list).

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


### 6.2 Code changes, file:line (`games/sushi-go/src/`)
| # | file:line | today | change |
| --- | --- | --- | --- |
| P1 | `renderer.tsx:126-174` (`.sg` children order), `renderer.css:2-4` | round line, players, scores, then the hand at the bottom, all centred | desktop = BGA block: `132px` margin column + fixed block (1092 at 1920); hand strip first, players under it, round box in the margin at row 1 (JSX order or the proof's grid) |
| P2 | `renderer.css:41-46`, `:81-87`, `:62` (`.sg-plate--md .sg-plate__img{72x104}`), `:86` | hand plates 72×104 shrinking in one nowrap row | hand cards 124×180 (112 / 144 by width), wrap, never shrink; rule note visible on phone too (`:77` hides it) |
| P3 | `renderer.tsx:130`, `renderer.css:5` | `.sg__round` a small centred line | the margin box «دور ۲ از ۳، ۸ کارت در هر دست» (deck pile with count once a back exists) |
| P4 | `renderer.css:14` (`auto-fit minmax(14rem)`), `:28` (`.sg-tab__g > * + *{margin-inline-start:-0.7rem}`), `:63` (`.sg-plate--sm 48×70`), `:67` (`.sg-tab--mat` 26rem, aspect 1100/350), `:70` (phone 40×58) | players in a multi-column grid; plates 48×70 overlapping in groups on a 26rem mat | one row per player, own first; mat full width, plates 110×159 (104 / 128) side by side, no overlap; `.sg-tab__sum` above the plates |
| P4b | `renderer.tsx:34-44` (`Plate` with `wasabi`) | nigiri on wasabi = gold ring | optional (artboard, CP1): draw the nigiri on its wasabi card, offset down, as BGA does |
| P5 | `renderer.tsx:141` (`.sg-pl__pud`), `renderer.css:66` (`.sg-pud-ic{18px}`) | 18 px icon | 32 px icon + count; BGA's fridge place at the row's end when a fridge asset exists |
| P6 | none (no preview) | – | hover/focus on a hand or table card: preview in a portal on `<body>` (`createPortal`, fixed, `--z-pop`), `bgvPlaceLayer`, reset `translate`/`transform`, re-place on ResizeObserver and image load |
| P7 | `renderer.tsx:128` (`TurnIndicator` when `!framed`) | repeats the bar's status | hidden (merged bar) |


### 6.3 Assets delivered (owner's GPT batch 2, 2026-11-29)
| # | item | change |
| --- | --- | --- |
| A1 | copy `GPT-ASSETS/OUT/sushi-go/*` (4 files: 3 × 192×278, 1 × 120×180) into `games/sushi-go/src/art/` (same names overwrite the earlier, lower-resolution files) | provenance: `GPT-ASSETS/OUT/SOURCES.md` § sushi-go |
| A2 | renderer | `renderer.tsx:29-31`: add `maki1` and `salmon` to `ART` (imports `sushi-go-maki1.png`, `sushi-go-salmonnigiri.png`) and drop the `.sg-ph` placeholders. Deck: show `sushi-go-back.png` with the count (P3). Pudding: `sushi-go-fridge.png` with the count on its lower door, at the row's end (P5). |

The artboards (`artboards/`) use this art; re-measured clean at all 10 sizes and tabs, card sizes unchanged (≥ reference).

## 7. Open
1. Live run: at the Chrome turn.
2. Missing art (owner list, `group-c2-v2/OWNER-ASSETS.md`): card back, maki 1, salmon nigiri, pudding fridge.
