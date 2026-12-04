# Scout («اسکات») v2: BGA-stand-in layout on the live page (CP3, prepared offline 2026-11-29)

**Rule 2 (owner, 2026-11-27): exactly like BGA.** The page scrolls; no component scrolls inside itself (the log feed is the only exception); nothing shrinks to fit; cards at least the reference size; one merged top bar.

**Sources**
- **Design target:** [«میز بازی‌ها: گروه‌ها ۲» › 12. اسکات (گروه ج۲)](https://claude.ai/artifact/V1bByScrS1HonALjhJMk6Q#page-scout) (CP1 and CP2 passed), module `group-c2-v2/tools/games/scout.js`.
- **Zones:** `group-c2-v2/work/scout-zones.md` and `../../frames/group-c2/bga-zones.md` (CP2 table).
- **Reference:** Scout is not on BGA; stand-in BGA «The Crew» «ref/bga-capture/the-crew/» (فایل کارگاه طراحی؛ در این زیپ نیست) (table 954519721, 4p; cards 84×132) for the compass table + the Sushi Go hand strip.

**Live table:** the tutorial `/tables/ca50c4e5-798d-4456-9060-3cede83cdeb8` («workers/group-c2/TABLES-CREATED.md» (فایل کارگاه طراحی؛ در این زیپ نیست)), as Metiow in the owner's Chrome. Tutorials render in `GameView` without the BGA variant (`Table.tsx:701`); real tables use `FrameView`; decided: option A (§6.1 SH6).

**Tutorial step 0** (`rules.ts:148` deal, `:269-279` steps): 2 players, round 1 of 2, the orientation choice. The table shows the two preview hands of 7 (`.sc__orient`: «همین‌طور» and «برگردانده»), the two buttons (`.sc__bar`, not framed), an empty ring («حلقه خالی است…»), two seat items, no round log. So `need` is only `hand` (`.sc__me .sc-card` matches the preview cards); the show cards, the play hand, the «+» gaps and the log table are styled but first appear at later steps.

## 1. Files
| file | what |
| --- | --- |
| `fit-proof.css` | the game part, scoped to `html.fp-scout`, added after the shared shell part `../../frames/gd-shell.css` (rail 240, merged top bar, tutorial card collapsed at the foot of the rail, rail sticky only when it fits, hover portal, phone tabs). |
| `config.js` | table path; board, cards and zones the runner must find (a run that finds none FAILS); hover sources; phone tabs. |
| `fit-proof.css` | the pastes for the live run, each ≤ 3 KB, order in `00-ORDER.md` (TM generic chunks 01–08b, then `20-…` from this folder: 13 chunks, 5 of them CSS). Built by `group-c2-v2/tools/chunk.js scout` (syntax-checked, «all chunks ok»). |
| `data/` | the live measurements (written at the Chrome turn). |

Lint: `node group-c2-v2/tools/lint.js scout` finds all 51 classes used by the proof in the live code (0 missing).

## 2. Zone table (reference → ours on the live DOM)
| | reference (The Crew / Sushi Go) | ours, live DOM | how (proof) | code (§6.2) |
| --- | --- | --- | --- | --- |
| A | top bar + instruction line | `.tbl-top` sticky, `.tbl-dock` (status, clock, tutorial buttons, the «نمایش n کارت» DockSlot) over the game bar's middle | shell | SH1, SH5 |
| B | 4 corner player areas 402×147 | `.sc__players` is `display: contents`; each `li.sc-pl` a seat area `min(560px, 100%)`: name bar + score pill, then tiles (hand count, won, chips, «د+ن»); opponents top-left, top-right, bottom-left; **you** (`.sc-pl--me`, last child) bottom-right with the seat-1 ring | `.sc` grid 2 columns, LTR | P1, P2 |
| C | mission book 482×318 (middle row, left) | `.sc__round` as the round box (520, against the column split) and, after round 1, `.sc__log` (score sheet) under it | grid col 1, rows 2–3 | P3 |
| D | trick mat 422×318 (middle row, right), cards 84×132 | `.sc__ring` as the show mat (≥ 500, dark ring colours, rows 2–3): owner line, `.sc__show` cards 112×162 (96 / 136) side by side, wrapping; empty text at step 0 | grid col 2 | P4 |
| E | token grid row (full width) / Sushi Go hand strip | `.sc__me` full width at the bottom (row 6), seat-1 ring; `.sc__hand` on the felt, cards 112×162 (96 below 1800, 136 at ≥2400), wrap, never overlap; step 0: both preview hands with their caption (`aria-label` shown by `::before`) and the two buttons | CSS | P5, P9 |
| F | rail 240 + log | `.tbl-rail` 240, `.tbl-moves` the only feed | shell | SH3, SH4 |
| hover | – | card preview: a delivered face's `<img>` or the HTML number card cloned into a portal on `<body>` at 260 px (own font sizes for the clone), `--z-pop`, `bgvPlaceLayer` + `translate: none` + `__fixLeft` | shared JS + CSS | P7 |
| tabs | BGA mobile: one column, 39–47 px cards | «دست من \| میز \| بازیکنان»: ring + hand + your seat / opponents + round box (+ score sheet) / rail; cards 4 per row on phone (≈77 at 390), 104 on tablet (6 per row); tab bar sticky with the game bar | shared JS + CSS | SH9, SH13–SH15 |

Seat placement uses `nth-child` for the opponents only (1st top-left, 2nd top-right, 3rd bottom-left, 4th under it at 5p) and the role class for you, because the renderer always lists you last (`renderer.tsx:72`).

## 3. Measurements
**Live run 2026-11-29 (Claude in Chrome, Metiow, the tutorial table): after the proof, rule 2 PASSES at 2560×1215, 1920×1080 and 1440×900 and in every 768 and 390 tab** (leader accepted CP3, 2026-11-29). Raw lines, with any fix made during the run, are in `data/live-2026-11-29.txt`:

```
# Scout, live CP3 run 2026-11-29 (Claude in Chrome, Metiow, tutorial /tables/ca50c4e5-..., harness on robots.txt). Columns as in sushi-go/data.
# tutorial step 0: choose the hand's orientation, so both orientations of the 7-card hand are shown (14 cards); the centre show is still empty (show null: CSS-only)
before-2560x1215 | page 1215 | hand 14@54x79 | rail 296 | FAIL boardWhole
before-1920x1080 | page 1080 | hand 14@54x79 | rail 296 | FAIL boardWhole
before-1440x900 | page 944 | hand 14@54x79 | rail 296 | FAIL boardWhole
after-2560x1215 | page 1215 | hand 14@136x196 | rail 240 sticky | pop inline-end, on body | inner 0 | PASS
after-1920x1080 | page 1080 | hand 14@112x162 (ref The Crew 84x132) | rail 240 sticky | pop inline-end, on body | inner 0 | PASS
after-1440x900 | page 985 | hand 14@96x139 | rail 240 sticky | pop: closed by a scroll event before the measure in the runner; opened by hand: beside the card (card x 236..332, pop x 340), on body | inner 0 | PASS
after-768x1024 [دست من] | page 1293 | hand 14@104x150 | tabs visible | inner 0 | PASS
after-768x1024 [میز] | page 1024 | inner 0 | PASS
after-768x1024 [بازیکنان] | page 1024 | inner 0 | PASS
after-390x844 [دست من] | page 1383 | hand 14@78x112 | tabs visible | inner 0 | PASS
after-390x844 [میز] | page 844 | inner 0 | PASS
after-390x844 [بازیکنان] | page 844 | inner 0 | PASS
```

**Step-0 empty zones, artboard-proven:** at tutorial step 0 the centre show is still empty, so its size is not seen live. The rule is in `fit-proof.css` and is proven on the artboards: show cards 112×162 at 1920; phone 77×111 (CP2 passed). Per the leader (2026-11-29) this counts as artboard-proven.

## 4. Images
Extension screenshots time out (TM, Gaia), so the visual target is [«میز بازی‌ها: گروه‌ها ۲» › 12. اسکات (گروه ج۲)](https://claude.ai/artifact/V1bByScrS1HonALjhJMk6Q#page-scout) and the tab sheets [«میز بازی‌ها: گروه‌ها ۲» › 12. اسکات (گروه ج۲)](https://claude.ai/artifact/V1bByScrS1HonALjhJMk6Q#page-scout).

## 5. What the proof can't do in CSS (code only)
- The merged bar as one DOM row (the proof overlays `.tbl-dock`).
- The hover preview as a real component (the proof clones the card).
- The opponent's hand back (card-back art) beside each seat, and the chip / «Scout & Show» token art in the seat tiles: the live seat is text only.
- The round book's content (starter, the three show-strength rules): the live `.sc__round` is one line.
- The bottom number upright with «⇅» (artboard, approved at CP2); the live placeholder keeps it upside down (`renderer.css:17`).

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



### 6.2 Code changes, file:line (`games/scout/src/`)
| # | file:line | today | change |
| --- | --- | --- | --- |
| P1 | `renderer.tsx:77-169` (`.sc` children order), `renderer.css:3-7` | circus backdrop; round line, players, ring, hand, log in one centred column | desktop = compass grid, 2 columns LTR: opponents in the corners, middle row round box + show mat, you bottom-right, hand strip full width under it (JSX order or the proof's grid); page background, no backdrop |
| P2 | `renderer.tsx:87-98` (`ul.sc__players`, `li.sc-pl`), `renderer.css:19-27` | one auto-fit row of small pills (`minmax(14rem, 1fr)`) | one seat area per player (560 at 1920): name bar + score, tiles for hand count, won cards, chips, «د+ن»; opponent hand back once the art exists |
| P3 | `renderer.tsx:85` (`.sc__round`), `:165-168` (`.sc__log`), `renderer.css:8`, `:48-49` | a 0.82rem line; the score table under the hand | the round book (520): «دست n از m», starter, the score sheet, the three show-strength rules |
| P4 | `renderer.tsx:100-118` (`.sc__ring`, `.sc__show`), `renderer.css:29-36` (elliptical candy ring) | an ellipse with 54 px cards | the show mat (≥ 500) beside the round book: owner, the cards 112×162 (96 / 136), «دیدبانی» on the two end cards |
| P5 | `renderer.tsx:128-163` (`.sc__me`), `renderer.css:12` (`.sc-card--md{3.4rem}` = 54×78), `:42`, `:72-77`, `:86-87`, `:100-101`, `:106-107`, `:114-120` | hand cards 54×78 in one row that overlaps (`margin-inline-start` down to −60 %) and only wraps on phones | hand strip full width; cards 112×162 (96 below 1800, 136 at ≥2400), wrap, order kept, never overlap; phone 4 per row (≈77), tablet 104 |
| P6 | `renderer.css:15-17`, `:96-98`, `:111` (`.sc-card--ph` numbers 1.2rem / 0.75rem) | numbers sized for a 54 px card | numbers scale with the card (top ≈ 0.4 × width, bottom ≈ 0.22 ×) |
| P7 | none (no preview) | – | hover/focus on a hand or show card: preview in a portal on `<body>` (`createPortal`, fixed, `--z-pop`), `bgvPlaceLayer`, reset `translate`/`transform`, re-place on ResizeObserver and image load |
| P8 | `renderer.tsx:84` (`TurnIndicator` when `!framed`) | repeats the bar's status | hidden (merged bar) |
| P9 | `renderer.tsx:133-134` (orientation previews, `aria-label` only) | the two preview rows have no visible caption | a visible caption «همین‌طور» / «برگردانده» over each preview (the proof shows the `aria-label` with `::before`) |


### 6.3 Assets delivered (owner's GPT batch 2, 2026-11-29)
| # | item | change |
| --- | --- | --- |
| A1 | copy `GPT-ASSETS/OUT/scout/*` (96 files: 91 × 280×404, 5 × 144×144) into `games/scout/src/art/` (same names overwrite the earlier, lower-resolution files) | provenance: `GPT-ASSETS/OUT/SOURCES.md` § scout |
| A2 | renderer | All 45 pairs in both orientations: `scout-<lo>-<hi>-up<top>.png` (280×404), the back `scout-back.png` (280×404) and the denominations `scout-score-1|2|5|10|20.png` (144×144, now with their values). The renderer's number-card placeholder (`renderer.tsx:17-20`) can go. Note: the faces print the bottom number upside down as on the physical card (the earlier HTML drew it upright with ⇅). |

The artboards (`artboards/`) use this art; re-measured clean at all 10 sizes and tabs, card sizes unchanged (≥ reference).

## 7. Open
1. Live run: at the Chrome turn. Only tutorial step 0 (orientation, 2 players) is proven; the show cards, the play hand with «+» gaps, the 3–5 player compass and the score sheet are styled but not measured.
2. Board = `.sc__ring` (empty at step 0, ≈ 230 px high): it always fits one screen.
3. 13 of the 45 faces are delivered as 54×78 images; the live renderer uses them where they exist, so those cards show upscaled about 2× (blurry) at 112 px, beside the HTML number cards. Owner list: high-resolution faces.
4. Missing art (owner list, `group-c2-v2/OWNER-ASSETS.md`, `group-c2-v2/work/scout-assets.md`): all card faces in high resolution (both orientations), a high-resolution card back, point chips with their value.
