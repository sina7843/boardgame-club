# The Mind («ذهن») v2: BGA-stand-in layout on the live page (CP3, prepared offline 2026-11-29)

**Rule 2 (owner, 2026-11-27): exactly like BGA.** The page scrolls; no component scrolls inside itself (the log feed is the only exception); nothing shrinks to fit; cards at least the reference size; one merged top bar.

**Sources**
- **Design target:** [«میز بازی‌ها: گروه‌ها ۲» › 16. ذهن (گروه ج۲)](https://claude.ai/artifact/V1bByScrS1HonALjhJMk6Q#page-the-mind) (CP1 and CP2 passed), module `group-c2-v2/tools/games/the-mind.js`.
- **Zones:** `group-c2-v2/work/the-mind-zones.md` and `../../frames/group-c2/bga-zones.md` (CP2 table).
- **Reference:** not on BGA; stand-in BGA «Hanabi» «ref/bga-capture/hanabi/» (فایل کارگاه طراحی؛ در این زیپ نیست) (table 954509344, 4p): teammates' hands top / left / right, clue box top-right, central table, discard bottom-left, own hand bottom centre (hand cards 81×232).

**Live table:** the tutorial `/tables/84ea1d2a-b33f-4856-867a-ea98d560e134` («workers/group-c2/TABLES-CREATED.md» (فایل کارگاه طراحی؛ در این زیپ نیست)), as Metiow in the owner's Chrome. Tutorials render in `GameView` without the BGA variant (`Table.tsx:701`); real tables use `FrameView`; decided: option A (§6.1 SH6).

**Tutorial step 0** (`rules.ts:110` deal, `:195-204` steps): 2 players, level 1 of 1, your hand 9 47 50 80 85 (5 cards), the teammate's 4 backs, 2 lives, 1 star, an empty pile («هنوز کارتی زمین نیامده»), «بگذار ۹» and «پیشنهاد ستاره پرتابی». `need` = `hand` + `back`; the pile card and the «cards out» note (`.tmd__note`) appear at later steps (step 2 has the mistake).

## 1. Files
| file | what |
| --- | --- |
| `fit-proof.css` | the game part, scoped to `html.fp-the-mind`, added after the shared shell part `../../frames/gd-shell.css` (rail 240, merged top bar, tutorial card collapsed at the foot of the rail, rail sticky only when it fits, hover portal, phone tabs). |
| `config.js` | table path; board, cards and zones the runner must find (a run that finds none FAILS); hover sources; phone tabs. |
| `fit-proof.css` | the pastes for the live run, each ≤ 3 KB, order in `00-ORDER.md` (TM generic chunks 01–08b, then `20-…` from this folder: 12 chunks, 4 of them CSS). Built by `group-c2-v2/tools/chunk.js the-mind` (syntax-checked, «all chunks ok»). |
| `data/` | the live measurements (written at the Chrome turn). |

Lint: `node group-c2-v2/tools/lint.js the-mind` finds all 38 classes used by the proof in the live code (0 missing).

## 2. Zone table (reference → ours on the live DOM)
| | reference (Hanabi) | ours, live DOM | how (proof) | code (§6.2) |
| --- | --- | --- | --- | --- |
| A | top bar + instruction line | `.tbl-top` sticky, `.tbl-dock` (status, clock, tutorial buttons) over the game bar's middle | shell | M1 |
| B | teammate hands top / left / right | `.tmd__team` is `display: contents`; each `li.tmd-mate` a box (name, face-down backs 84 wide: 76 below 1800, 96 at ≥2400): one teammate top centre; two left + right; three left, top, right; backs in a row on top, a column at the sides | `.tmd` grid `1fr \| fit-content \| 1fr`, LTR | M2 |
| C | clue-token box (top-right) | `.tmd__hud` (level, lives, stars) as the box top-right, ≤ 400, icons 36 | grid col 3, row 1 (`.tmd__center` is `display: contents`) | M3 |
| D | central table | `.tmd__pile` centre on the felt: top card 150×201 (128 / 176), earlier cards as the live text list | grid col 2, row 2 | M4 |
| E | discard zone (bottom-left) | `.tmd__note` (mistake / star: the cards that went out) bottom-left | grid col 1, row 3 | M4 |
| F | own hand bottom centre, cards 81×232 | `.tmd__me` box with the seat-1 ring; `.tmd__hand` on the felt, **every** card 150×201 (128 below 1800, 176 at ≥2400), wrap; the buttons under it | grid col 2, row 3 | M5 |
| G | rail 240 + log | `.tbl-rail` 240, `.tbl-moves` the only feed | shell | SH3, SH4 |
| hover | – | card preview: the whole number card (`zoomClone`, the blank art + its number) in a portal on `<body>` at 240 px, `--z-pop`, `bgvPlaceLayer` + `translate: none` + `__fixLeft` | shared JS + CSS | M6 |
| tabs | BGA mobile: one column, 32×93 hand cards | «میز \| کارت‌های من \| بازیکنان»: teammates + lives/stars + pile / hand + lives/stars + cards out / rail; hand 3 per row on phone (≈97 at 390), 150 on tablet; backs 34 (60 on tablet) | shared JS + CSS | SH9, SH13–SH15 |

Placement uses `:only-child` / `nth-child` among the teammates (you are never in `.tmd__team`, `renderer.tsx:49`), not seat ids.

## 3. Measurements
**Live run 2026-11-29 (Claude in Chrome, Metiow, the tutorial table): after the proof, rule 2 PASSES at 2560×1215, 1920×1080 and 1440×900 and in every 768 and 390 tab** (leader accepted CP3, 2026-11-29). Raw lines, with any fix made during the run, are in `data/live-2026-11-29.txt`:

```
# The Mind, live CP3 run 2026-11-29 (Claude in Chrome, Metiow, tutorial /tables/84ea1d2a-...). Columns as in sushi-go/data. Pile empty at step 0 (CSS-only).
before-2560x1215 | page 1215 | hand 5@84x113, teammates' backs 4@18x25 | rail 296 | FAIL boardWhole
before-1920x1080 | page 1080 | same | rail 296 | FAIL boardWhole
before-1440x900 | page 980 | same | rail 296 | FAIL boardWhole
after-2560x1215 | page 1215 | hand 5@176x236, backs 4@96x134 | rail 240 sticky | pop inline-end, on body | inner 0 | PASS
after-1920x1080 | page 1080 | hand 5@150x201 (ref Hanabi 81x232), backs 4@84x118 | rail 240 sticky | pop inline-end, on body | inner 0 | PASS
after-1440x900 | page 900 | hand 5@128x171, backs 4@76x106 | rail 240 sticky | pop: not captured by the runner (scroll timing) | inner 0 | PASS
after-768x1024 [میز | کارت‌های من | بازیکنان] | backs 4@60x84 / hand 5@150x201 | tabs visible | PASS x3
after-390x844 [میز | کارت‌های من | بازیکنان] | backs 4@34x48 / hand 5@97x129 | tabs visible | PASS x3
```

**Step-0 empty zones, artboard-proven:** at tutorial step 0 the centre pile is still empty, so its size is not seen live. The rule is in `fit-proof.css` and is proven on the artboards: top card 150×201 and earlier cards 110×147 at 1920; phone 96×129 (CP2 passed). Per the leader (2026-11-29) this counts as artboard-proven.

## 4. Images
Extension screenshots time out (TM, Gaia), so the visual target is [«میز بازی‌ها: گروه‌ها ۲» › 16. ذهن (گروه ج۲)](https://claude.ai/artifact/V1bByScrS1HonALjhJMk6Q#page-the-mind) and the tab sheets [«میز بازی‌ها: گروه‌ها ۲» › 16. ذهن (گروه ج۲)](https://claude.ai/artifact/V1bByScrS1HonALjhJMk6Q#page-the-mind).

## 5. What the proof can't do in CSS (code only)
- The merged bar as one DOM row (the proof overlays `.tbl-dock`).
- The hover preview as a real component (the proof clones the card).
- This level's pile as cards side by side (artboard): live has the top card and a text list of the earlier ones (`.tmd__under`).
- The level track (rewards, mistakes so far) under the pile, and the out cards as cards: live has only the mistake note text.
- The level counter in the centre (BGA deck place): live keeps it in the lives/stars box.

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



### 6.2 Code changes, file:line (`games/the-mind/src/`)
| # | file:line | today | change |
| --- | --- | --- | --- |
| M1 | `renderer.tsx:60` (`TurnIndicator` when `!framed`) | repeats the bar's status | hidden (merged bar) |
| M2 | `renderer.tsx:84-94` (`ul.tmd__team`, `li.tmd-mate`), `renderer.css:21-27` (`.tmd-mate__cards img{1.1rem}`) | a centred row of small boxes under the centre; backs 18 px | teammates around the table (top / left / right as Hanabi), backs 84×118 (76 / 96), a column at the sides |
| M3 | `renderer.tsx:65-71` (`.tmd__hud`), `renderer.css:5-9`, `:49` (`.tmd-ico{28px}`) | a stacked plate beside the pile | the lives + stars box top-right (≤ 400, icons 36); the level counter in the centre |
| M4 | `renderer.tsx:64-82` (`.tmd__center`, `.tmd__pile`, `.tmd__under`, `.tmd__note`), `renderer.css:11-19`, `:48` (`.tmd-card--lg{120px}`) | pile + hud side by side, top card 120, earlier cards as text | centre: this level's cards side by side in order (110×147, top 150×201), level track under it; cards out bottom-left as cards |
| M5 | `renderer.tsx:96-106` (`.tmd__me`), `:98` (first card `md`, the rest `sm`), `renderer.css:28-29`, `:48` (`md 84`, `sm 64`), `:53` (phone 70 / 56) | hand 84 + 64 px | every hand card 150×201 (128 below 1800, 176 at ≥2400), the lowest marked by a ring instead of a size; phone 3 per row (≈97) |
| M6 | none (no preview) | – | hover/focus on a hand or pile card: preview in a portal on `<body>` (`createPortal`, fixed, `--z-pop`), `bgvPlaceLayer`, reset `translate`/`transform`, re-place on ResizeObserver and image load |
| M7 | `renderer.css:2-3` (`.tmd` light text, centred) | the renderer's own colours | page tokens (`--text`, `--surface`), grid placement as above |


### 6.3 Assets delivered (owner's GPT batch 2, 2026-11-29)
| # | item | change |
| --- | --- | --- |
| A1 | copy `GPT-ASSETS/OUT/the-mind/*` (6 files: 2 × 224×300, 4 × 70×70) into `games/the-mind/src/art/` (same names overwrite the earlier, lower-resolution files) | provenance: `GPT-ASSETS/OUT/SOURCES.md` § the-mind |
| A2 | renderer | Card-shaped back `the-mind-back.png` (224×300; show it whole, no `object-fit: cover` crop), blank face `the-mind-blank.png` (224×300) for the number overlay, lives and stars active/inactive (70×70). |

The artboards (`artboards/`) use this art; re-measured clean at all 10 sizes and tabs, card sizes unchanged (≥ reference).

## 7. Open
1. Live run: at the Chrome turn. Only tutorial step 0 (2 players, empty pile) is proven; the pile card, the mistake note and the 3–4 player placement are styled but not measured.
2. Board = `.tmd__pile` (empty at step 0, ≈ 265 px at 1920): it always fits one screen.
3. The card is the delivered blank (112×150) with the number as text; at 150–176 it is upscaled 1.34–1.57×.
4. `.tmd-card` already has `container-type: inline-size` in the live renderer (`renderer.css:42`); the proof adds none.
5. Missing art (owner list, `group-c2-v2/work/the-mind-assets.md`): a card-shaped back (the delivered back is a 160×160 square, cropped), lives / star icons at 2×, the blank card at 2×.
