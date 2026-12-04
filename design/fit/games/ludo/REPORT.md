# Ludo («منچ») v2: BGA layout on the live page (CP3, prepared offline 2026-11-29; live run pending «Chrome OK»)

**Rule 2 (owner, 2026-11-27): exactly like BGA.**
- The page scrolls.
- No component scrolls inside itself; the log feed is the only exception.
- Nothing is shrunk to fit one screen; boards are at least BGA's size (leader CP1: grow to fill the first screen).
- There is one merged top bar.

**Sources**
- **Design target:** [«میز بازی‌ها: گروه‌ها ۱» › 16. منچ (گروه ب)](https://claude.ai/artifact/WtuLGubzzb81pLzevU1sP8#page-ludo) (CP1 and CP2 passed), built by `group-b-v2/tools/games/ludo.js`.
- **Zones:** `../../frames/group-b/bga-zones.md` §2 (CP1) and the CP2 row «Ludo».
- **BGA reference:** «ref/bga-capture/ludo/» (فایل کارگاه طراحی؛ در این زیپ نیست) (table 954165880, 3 players on 4 colours).

**Live table:** the v1 tutorial `/tables/986e3068-934e-4071-9a54-fe81bc47b3b7`, as Metiow in the owner's Chrome. Tutorials render in `GameView` without the BGA shell variant; real tables will use the same shell (SH6, option A). If the tutorial has expired, start a new Ludo tutorial and update `config.js` `path`.
- **Freeze guard:** the board is sized from `100vw` / `100vh` only; the proof adds no container query and no size containment.

## 1. Files
| file | what |
| --- | --- |
| `fit-proof.css` | the game part, scoped to `html.fp-ludo`; added after `../../frames/gd-shell.css` (rail 240, merged top bar, tutorial card at the rail foot, rail sticky only when it fits, hover portal, phone tabs) |
| `config.js` | table path; board `.ld-board`; cards (pieces, die, move buttons); zones; tabs «صفحه \| بازیکنان» |
| `fit-proof.css` | pastes, each ≤ 3 KB, `00-ORDER.md` gives the order (TM generic 01–08b, then 20–29 here). Built by `group-b-v2/tools/chunk.js ludo`: 10 chunks, all syntax-checked |
| `data/` | live measurements (at the Chrome turn) |

Lint: `node group-b-v2/tools/lint.js ludo` finds all 31 classes in the live code (0 missing); the game classes were also checked by hand against `renderer.tsx`.

## 2. Zone table (BGA → ours on the live DOM)
| | BGA (capture) | ours, live DOM | how (proof) | code (§6.2) |
| --- | --- | --- | --- | --- |
| A | top bar + instruction strip | `.tbl-top` sticky with `.tbl-dock` over the game bar's middle | shell | SH1, SH5 |
| B | house-rules line | – (the tutorial has no table options line) | – | L6 (optional) |
| C | BOARD 700×700, fixed, centred | `.ld-main > .zb > … > svg.ld-board`, contain-fit: `max(700px, min(100vh − 120px, column − 344px))` = 934 at 1920, 1069 at 2560×1215, 754 at 1440 (artboards) | `.ld-main` grid `[zoom margin \| board \| side]`, LTR | L1 |
| D | dice + info column 75×160, right of the board | `.ld-side` 236: `.ld-roll` (die 84 + «تاس بریز», inline in tutorials), `.ld-choices` (move buttons, full width, wrapping) | grid column 3, vertically centred | L2 |
| E | – | zoom buttons `.zb__controls` on the board's empty left margin, never over the board | absolute, `right: calc(100% + 8px)` | L3 |
| F | – | `ul.ld-players`, `details.ld-log`, `.turn` hidden (repeat the rail, `.tbl-moves` and the bar) | CSS | L4 |
| G | rail 240 + log | `.tbl-rail` 240; `.tbl-moves` the only feed | shell | SH3, SH4 |
| tabs | BGA mobile: dice above the board, board 700 (768) / 385 (390) | «صفحه \| بازیکنان»: dice and moves above the board; board min(750, tab width) at 768, edge to edge (100 % + the 12 px phone gutters) at 390 | shared JS + CSS | SH9, SH13–SH15 |
| hover | – | the live renderer has no hover preview for pieces; the artboard's pawn preview is a proposal (L5) | – | L5 |

## 3. Measurements
**Live run 2026-11-29 (Claude in Chrome, Metiow, this tutorial table, still active): after the proof, rule 2 PASSES at 2560×1215, 1920×1080 and 1440×900 and in every 768 and 390 tab.** Raw lines, with the fixes made during the run, from `data/live-2026-11-29.txt`:

```
# Ludo, live CP3 run 2026-11-29 (Claude in Chrome, Metiow, tutorial /tables/986e3068-934e-4071-9a54-fe81bc47b3b7 (active), harness on robots.txt)
# key | page | cards (count@w x h) | board (svg rect; vis = visible fraction once scrolled to; obs = covered) | rail | tabs visible at the bottom | inner scrollers (log excluded) | rule 2
before-2560x1215 | page 1215 | piece 8@36, die 72 | board 560x560 | rail 296 static | inner 0 | PASS (rule 2), but board 560 < BGA 700
before-1920x1080 | page 1080 | piece 8@36, die 72 | board 560x560 at 991,259 | rail 296 static | inner 0 | PASS (rule 2), board 560 < BGA 700
before-1440x900 | page 1103 | piece 8@36, die 72 | board 560x560 at 511,72 | rail 296 static | inner 0 | PASS (rule 2), board 560 < BGA 700
after-2560x1215 | page 1215 | piece 8@70, die 84 | board 1095x1095 vis 1 obs 0 | rail 240 sticky | inner 0 | PASS
after-1920x1080 | page 1080 | piece 8@61, die 84 | board 960x960 vis 1 obs 0 (side 236 at x 1342) | rail 240 sticky | inner 0 | PASS
after-1440x900 | page 900 | piece 8@47, die 84 | board 741x741 vis 1 obs 0 | rail 240 sticky | inner 0 | PASS
after-768x1024 [صفحه] | page 1202 | piece 8@47, die 64 | board 727x727 vis 1 obs 0 | tabs visible | inner 0 | PASS
after-768x1024 [بازیکنان] | page 1024 | board hidden (tab) | tabs visible | inner 0 | PASS
after-390x844 [صفحه] | page 848 | piece 8@24, die 64 | board 373x373 vis 1 obs 0 | tabs visible | inner 0 | PASS
after-390x844 [بازیکنان] | page 844 | board hidden (tab) | tabs visible | inner 0 | PASS
# fix during the run (shared): the shell's tab rule `.fp-gd .fp-tab-off` lost to the game proof's `display:flex !important` on .ld-main, so the board also showed in the players tab (page 1367 / 1013). Now `html.fp-gd body .fp-tab-off.fp-tab-off` (shared/gd-shell.css:50); tablet and phone re-run: PASS, players tab page 1024 / 844.
# note: phone board 373 (BGA 385 on a real phone): the harness iframe has a 15 px classic scrollbar (page width 375). Real phones have an overlay scrollbar, so the board is 388-390 there.
# hover: the live renderer has no piece preview (REPORT L5); hoverOnTop is vacuous.
```

**Offline expectation (before the run):** The runner checks per size (2560×1215, 1920×1080, 1440×900 before and after, then the 768 and 390 tabs): no inner scroll except the log; the board whole once scrolled to and not covered; no covered controls, clipped text, overlap or sideways overflow; the hover layer on top; nothing off the board; configured cards and zones found.

**Before (v1 audit of this tutorial, «workers/group-b/data/before-compact.txt» (فایل کارگاه طراحی؛ در این زیپ نیست)):** the board is 560×560 at every desktop size (`renderer.css:4-5`): 39 % of the window height at 2560, 52 % at 1920; page scroll 203 px at 1440; 301 px wide at 390 (BGA 385).

**Target (artboards, measured clean):** board 934 (BGA 700) at 1920, 1069 at 2560×1215, 754 at 1440; 750 on tablet, 390 on phone.

## 4. Images
[«میز بازی‌ها: گروه‌ها ۱» › 16. منچ (گروه ب)](https://claude.ai/artifact/WtuLGubzzb81pLzevU1sP8#page-ludo) (BGA left, ours right) and `cp2-ludo-{768x1024,390x844}-tabs.png`.

## 5. What the proof can't do in CSS (code only)
- The merged bar as one DOM row: the proof overlays `.tbl-dock` with `position: fixed`.
- A house-rules line like BGA's: the tutorial has no table options to show.
- A hover preview for pieces (L5).

## 6. Code changes
### 6.1 Shell, shared by group B (CODE-CHANGES v2 SH numbers; GLOBAL-SPEC v3), same rows as group D
| # | file:line | today | change |
| --- | --- | --- | --- |
| **SH6 + option A** | `apps/web/src/pages/Table.tsx:1482-1484` (`!t.isTutorial`, `FrameView`), `:701` (`GameView` classes), `apps/web/src/games/renderers.tsx:155` | real group B tables use `FrameView` (`table.css:246`: fixed, `overflow: hidden`, no page scroll); tutorials use plain `GameView` | add this game to a `BGA_LAYOUT` set (beside `CONFIRMS_IN_RENDERER`); real and tutorial tables render through `GameView` with `tbl-screen--bga tbl-screen--ludo`; drop the `!t.isTutorial` branch |
| SH1 + SH2 | `Table.tsx:702-718` (`GameBar`), `:760-774` (`ActionDock`) | the dock is a row under the felt | one merged top bar (`BarSlot`), `.tbl-top` sticky |
| SH5 | `Table.tsx:760-774` (`.tbl-tutorial` in the dock) | full-width row under the table | foot of the rail, collapsed to title + «بیشتر ▾»; open = text capped at `min(33dvh, free space)`, only the text scrolls |
| SH3 + SH4 + SH11 | `packages/ui/src/bgv/tokens.css:355` (`--rail-w:296px`), `table.css:29-30`, `bundle.css:432` | rail 296, scrolls inside itself, names cut | rail 240, `overflow: visible`, only `.tbl-moves` scrolls; sticky only when it fits; names wrap |
| SH9 + SH10 + SH13–SH15 | `.bgv-app__main` / `bundle.css:345`, `table.css:94`, `bundle.css:786-791` | wide gutters, rows stretched, no phone tabs | gutters 8 + 4 on phone; rows `gamebar auto 1fr`; phone/tablet header = game bar + tab bar, sticky; per-game tabs from `config.js` |

### 6.2 Code changes, file:line (`games/ludo/src/`)
| # | file:line | today | change |
| --- | --- | --- | --- |
| L1 | `renderer.css:3-5` (`.ld-main` `minmax(0,560px)` under `@container (min-width:820px)`; `.ld-board{inline-size:min(100%,560px)}`), `renderer.tsx:172-200`; `renderer.css:51` (`.ld-main:not(:has(.ld-side > *)){display:block}`) | board capped at 560 | `.ld-main` grid `[1fr \| board \| minmax(236px,1fr)]`, LTR; board `max(700px, min(100vh − 120px, column − 344px))`; no container query |
| L2 | `renderer.css:26-28` (`.ld-side`, `.ld-roll`, `.ld-die` 72), `renderer.tsx:202-233` | side column under or beside a 560 board | dice column right of the board, 236 wide, vertically centred; die 84; move buttons full width, wrapping |
| L3 | `packages/ui/src/zoom.css:7` (`.zb__controls` above the board) | a toolbar row above the board | on the board's empty left margin (GLOBAL-SPEC §0.11) |
| L4 | `renderer.tsx:171` (`TurnIndicator`), `:235-248` (`ul.ld-players`, `details.ld-log`) | repeat the shell when `!framed` | removed when `!framed` too |
| L5 | `renderer.tsx:186-197` (pieces, `.ld-piece` at :192) | no hover preview | optional: hover/focus on a piece shows its place in a portal on `<body>` (`bgvPlaceLayer`), as the artboard |
| L6 | – | – | optional: a one-line «قانون‌های این میز» strip above the board when a table has options (BGA's rules line) |
| **A1** | `renderer.tsx:10-13` imports `./art/pawn-{red,green,yellow,blue}.png` | 32×32 pawns, blurred at the grown board size | copy `E:/AI/Claude/bgv-layout/GPT-ASSETS/OUT/ludo/pawn-{red,blue,green,yellow}.png` (128×128, accepted 2026-11-29) over `games/ludo/src/art/` with the same names; no code change |

## 7. Open
- The tutorial table is from 2026-11-25; if it has ended, a new tutorial is needed (one line in `config.js`).
