# Amlak («املاک») v2: Ludo-structure layout on the live page (CP3, prepared offline 2026-11-29; live run pending)

**Rule 2 (owner, 2026-11-27): exactly like BGA.**
- The page scrolls.
- No component scrolls inside itself; the log feed is the only exception.
- Nothing is shrunk to fit one screen.
- Cards are at least BGA's size.
- There is one merged top bar.

**Sources**
- **Design target:** [«میز بازی‌ها: گروه‌ها ۱» › 12. املاک (گروه ب)](https://claude.ai/artifact/WtuLGubzzb81pLzevU1sP8#page-amlak) (CP1 and CP2 passed), built by `group-b-v2/tools/games/amlak.js`.
- **Zones:** `../../frames/group-b/bga-zones.md`, CP2 row «Amlak» and «Live DOM → design».
- **BGA reference:** not on BGA. The substitute is **BGA Ludo** («ref/bga-capture/ludo/» (فایل کارگاه طراحی؛ در این زیپ نیست)): rules line, board 700 fixed and centred, dice column right of it. Leader: Amlak uses the Ludo structure.

**Live table:** the tutorial `/tables/1057563d-ee90-44f3-beee-5219df6b4968` (2 seats, from v1, 2026-11-25), as Metiow in the owner's Chrome.
- Tutorials render in `GameView` without the BGA shell variant (`Table.tsx:701`, `:1485`). Real tables use `FrameView` (`:1484`). See §6.1 SH6.
- **Step 0 (likely shown):** phase `roll` (`rules.ts:780`). Both pawns are on «شروع». The learner has 500 and «خیابان شوش»; the bot has 5 and «خیابان مولوی».
  - The side column shows the decision panel with «تاس بریز» inline (`DockSlot` renders inline in tutorials, `renderer.tsx:295`). It also shows «مدیریت املاک» (`:355`, open because mortgaging is allowed) and «پیشنهاد معامله» (`:361`).
  - There is no drawn card, no deed in the side column (the deed appears at step 1, phase `buy`, `:298-302`) and no die (the dice are drawn on the board).
  - So `need` is only the decision panel. The deed, card face and hover are measured if present.
- If the table has moved on, start a new tutorial (`POST /api/tutorials/amlak/start`) and change `config.js` `path`.
- **Freeze guard:** v1's renderer froze under `container-type: size`. The proof adds no container query and no size containment. `.am`'s own `container-type: inline-size` (`renderer.css:8`) stays; its `@container` rule (`:10`) is overridden with `!important`. The board size comes from `100vw` / `100vh` only.

## 1. Files
| file | what |
| --- | --- |
| `fit-proof.css` | the game part, scoped to `html.fp-amlak`. It is added after the shared shell part, `../../frames/gd-shell.css` (rail 240, merged top bar, tutorial card collapsed, rail sticky only when it fits, hover portal, phone tabs). |
| `config.js` | the table path; the board, cards and zones the runner must find (a run that finds none FAILS); hover sources; phone tabs |
| `fit-proof.css` | the pastes for the live run, each 3 KB or less (10 chunks, largest 2936 bytes). `00-ORDER.md` gives the order: TM's generic chunks 01–08b, then `20-…29-…` from this folder. Built by `group-b-v2/tools/chunk.js amlak`, which syntax-checks every chunk. |
| `data/` | the live measurements (written at the Chrome turn) |

Lint: `node group-b-v2/tools/lint.js amlak` finds all 34 classes used by the proof in the live code (0 missing). Each game class was also checked by hand against the non-framed branch (`renderer.tsx:266-404`), because the lint regex matches substrings and also passes framed-only classes. `.am-fan`, `.am-sidedeed` and `.am-turn` are framed-only, so the proof does not use them.

## 2. Zone table (reference → live DOM)
| | BGA Ludo (substitute) | ours, live DOM | how (proof) | code (§6.2) |
| --- | --- | --- | --- | --- |
| A | top bar + rules line | `.tbl-top` sticky, with `.tbl-dock` (status, clock, tutorial buttons) laid over the game bar's middle | shell CSS + `--fp-bar-*` measured by JS | SH1, SH5 |
| B | board 700 fixed, centred | `.am-boardcol > .zb > svg.amb` (square), contain-fit: `max(700px, min(100vh − 106px, 100vw − 355px − 380px))`. That gives 974 @1920×1080, 1109 @2560×1215 and 705 @1440×900. | `.am-main` grid, LTR: `[minmax(44px,1fr) \| board \| minmax(240px,300px)]`, gap 28, on a felt panel (padding 12) | A1 |
| C | dice column right of the board | `.am-side` as a column right of the board, vertically centred: the drawn card (`.am-cardface`), the decision panel (roll / buy with the deed / auction / trade / debt / end turn), then the mortgage, manage and trade panels. It is 300 wide (256 at 1440×900, so the zoom tools keep 44 px left of the board). | grid column 3 | A1, A4 |
| D | (BGA: a player's hand under the board) | **own-deeds row under the board: not in the tutorial DOM.** `.am-fan` renders only in the framed branch (`renderer.tsx:253`). Not faked. | – | **A3** |
| E | – | `.am-wallets`, `.am-log` hidden (they repeat the rail cards and `.tbl-moves`); the round line `p.am-help` (`:396`) stays at the foot of the column | CSS | A2 |
| F | (BGA Ludo zoom: none) | zoom buttons on the board's empty left margin, never over the board (GLOBAL-SPEC §0.11) | `.zb__controls` absolute, `right: calc(100% + 8px)` | A5 |
| G | rail 240 + log | `.tbl-rail` 240; `.tbl-moves` is the only feed | shell | SH3, SH4 |
| hover | – | deed preview: a clone of `article.am-deed` in a portal on `<body>` (340 px); `.am`'s palette is redeclared on `.gd-pop`. The pawn tokens are SVG `<g>` and can't be cloned (§5). | shared JS + CSS | A6 |
| tabs | BGA mobile: dice above the board | «صفحه \| سندها \| بازیکنان». «صفحه» holds the drawn card and the decision panel above the board, with the board whole at the tab width (750 on tablet). «سندها» holds the mortgage, manage and trade panels and the round line. | shared JS + CSS | SH9, SH13–SH15 |

**Phone «سندها» choice:** the deed for a buy or auction stays inside the decision panel on «صفحه». That keeps the decision and its deed next to the board, and the roll and buy buttons on the first tab. «سندها» gets what manages your deeds today (`details.am-panel`), until A3 adds the real deeds row; then the row goes into this tab.

## 3. Measurements
**Live run 2026-11-29 (Claude in Chrome, Metiow, this tutorial table, still active): after the proof, rule 2 PASSES at 2560×1215, 1920×1080 and 1440×900 and in every 768 and 390 tab.** Raw lines, with the fixes made during the run, from `data/live-2026-11-29.txt`:

```
# Amlak, live CP3 run 2026-11-29 (Claude in Chrome, Metiow, tutorial /tables/1057563d-ee90-44f3-beee-5219df6b4968 (active), harness on robots.txt)
# key | page | board (svg.amb rect; vis once scrolled to) | side column (.am-side) | cards | rail | tabs | rule 2
before-2560x1215 | page 1215 | board 660 at 1531,259 vis 1 | PASS (rule 2), board 660 < Ludo ref 700
before-1920x1080 | page 1203 | board 660 at 891,136 vis 1 | PASS (rule 2), board 660 < 700
before-1440x900 | page 1203 | board 660 at 411,72 vis 1 | PASS (rule 2), board 660 < 700
after-2560x1215 | page 1276 | board 1109x1109 vis 1 | side 300x379 | decide 1@300x85, panel 2@300x162 | rail 240 sticky | PASS
after-1920x1080 | page 1141 | board 974x974 vis 1 | side 300x379 | rail 240 sticky | PASS
after-1440x900 | page 900 | board 705x705 vis 1 | side 271x379 | rail 240 sticky | PASS
after-768x1024 [صفحه] | page 1266 | board 727 vis 1 | tabs visible | PASS
after-768x1024 [سندها] | page 1024 | panels | tabs visible | PASS
after-768x1024 [بازیکنان] | page 1024 | tabs visible | PASS
after-390x844 [صفحه] | page 916 | decide panel above, board 373 vis 1 | tabs visible | PASS
after-390x844 [سندها] | page 844 | panel 2@364x162 | tabs visible | PASS
after-390x844 [بازیکنان] | page 844 | tabs visible | PASS
# fixes during the run: shared tab rule (see Ludo); phone board bled over the 8 + 4 px gutters (was 349 at 390, now 373; fit-proof.css end).
# no deed on screen in this tutorial step, so the hover preview (.am-deed) had no trigger; deeds row (A3) is a code item.
```

**Pending the live run** (Claude in Chrome, owner's Chrome, harness on robots.txt; `await __gdAll('amlak')`). Copy the printed lines into `data/`.

Expected from the source (1920×1080):
- board 974×974, side column 300;
- page about 1150 (top bar + board + felt padding);
- the board is whole once scrolled to (974 + about 88 header ≤ 1080);
- no inner scroller: the open manage panel grows, and `.am-fan` is not in the DOM.

**Before (v1 audit 2026-11-26, «workers/group-b/data/before-compact.txt» (فایل کارگاه طراحی؛ در این زیپ نیست), and v1 REPORT):**
- The board is capped at 660 (`renderer.css:10`, `:15`) at every desktop size: 46 % of the window height at 2560, 61 % at 1920.
- At 1440×900 the board bottom falls off-screen: 97 % visible, 303 px page scroll.
- At 768 only 90 % of the board is visible, with 1053 px of scroll. At 390 the board is 301 and one text is clipped (the title).
- The side column is 799 wide at 1920 (wallets, log, round line).
- The rail is 296, and the tutorial card is a row in the dock.

## 4. Images
The visual target is [«میز بازی‌ها: گروه‌ها ۱» › 12. املاک (گروه ب)](https://claude.ai/artifact/WtuLGubzzb81pLzevU1sP8#page-amlak) (BGA Ludo left, ours right), plus the tab sheets `cp2-amlak-{768x1024,390x844}-tabs.png`. Live screenshots time out in the extension, so the run records numbers only.

## 5. What the proof can't do in CSS (code only)
- **The own-deeds row under the board** (design: deeds 200 wide, in a wrapping row, sets outlined). `.am-fan` exists only in the framed `DockSlot` (`renderer.tsx:252-259`). The tutorial branch has no element listing your deeds as cards (A3).
- The merged bar as one DOM row: the proof overlays `.tbl-dock` with `position: fixed`.
- «تاس بریز» and «پایان نوبت» in the merged bar: in tutorials `DockSlot` renders inline, so they stay in the decision panel.
- **Hover on pawn tokens:** the tokens are SVG `<g>` inside the board (`board-art.tsx:85-112`). Cloning them into an HTML portal draws nothing, so the proof previews deeds only (A6).
- The hover preview as a real component: the proof clones the deed.

## 6. Code changes
### 6.1 Shell, shared by groups B and D (CODE-CHANGES v2 SH numbers; GLOBAL-SPEC v3)
| # | file:line | today | change |
| --- | --- | --- | --- |
| **SH6 + option A** (leader, 2026-11-29, decided for group D; «workers/group-d2-v2/cp3/SHELL-6.1.md» (فایل کارگاه طراحی؛ در این زیپ نیست)) | `apps/web/src/pages/Table.tsx:1482-1484` (`!t.isTutorial`, `FrameView` at `:1484`), `:701` (`GameView` classes), `apps/web/src/games/renderers.tsx:155` | real group B tables use `FrameView` (`GROUP_FRAME`, `renderers.tsx:181-183`; `table.css:246`: fixed, `overflow: hidden`, no page scroll); tutorials use plain `GameView` | add `amlak@1.0.0` to a `BGA_LAYOUT` set (beside, not inside, `CONFIRMS_IN_RENDERER`). Real and tutorial tables both render through `GameView` with `tbl-screen--bga tbl-screen--amlak`; drop the `!t.isTutorial` branch. One frame for tutorial and real game, page scroll allowed. |
| SH1 + SH2 | `Table.tsx:702-718` (`GameBar`), `:760-774` (`ActionDock`) | the dock (status, clock, tutorial buttons) is a row under the felt | one merged top bar: the status, clock and tutorial buttons go into the game bar (`BarSlot`); `.tbl-top` sticky. The proof lays `.tbl-dock` over the bar's free middle. |
| SH5 | `Table.tsx:760-774` (`.tbl-tutorial` in the dock) | the tutorial card is a full-width row under the table | foot of the rail, under the player cards; collapsed to title + «بیشتر ▾». When open, capped at `min(33dvh, free space)` and only its text scrolls (`data-scroll-ok`). The proof appends it to `.tbl-rail`, order 9. |
| SH3 + SH4 + SH11 | `packages/ui/src/bgv/tokens.css:355` (`--rail-w:296px`), `apps/web/src/styles/table.css:29-30`, `bundle.css:432` | rail 296; it scrolls inside itself; names are cut by an ellipsis | rail 240; `overflow: visible`, only `.tbl-moves` is a feed; sticky only when the whole rail fits (a measured class); names wrap |
| SH7 + SH8 | the renderer's hover (none on deeds) | no preview | the preview goes in a portal on `<body>`: `position: fixed`, `--z-pop`, placed by `bgvPlaceLayer`. Reset `translate`/`transform`; `__fixLeft` handles the RTL scrollbar; re-place on ResizeObserver and image load. |
| SH9 + SH10 + SH13–SH15 | `.bgv-app__main` / `bundle.css:345` gutters, `table.css:94` grid rows, `bundle.css:786-791` (phone) | wide gutters; the table is stretched to the window height; on phone the rail strip scrolls sideways and there are no tabs | gutters 8 + 4 on phone; grid rows `gamebar auto 1fr`; phone and tablet = the game bar and a tab bar as one sticky header, player cards wrap, the game title wraps (GLOBAL-SPEC v3 §5). Per-game tab list: `config.js`. |

### 6.2 Code changes, file:line (`games/amlak/src/`)
| # | file:line | today | change |
| --- | --- | --- | --- |
| A1 | `renderer.css:9-10` (`.am-main`, `@container (min-width:900px)` `minmax(0,660px) minmax(280px,1fr)`), `:15` (`.amb` `min(100%, 660px)`) | board capped at 660 at every size | `.am-main` = `[minmax(44px,1fr) \| board \| minmax(240px,300px)]` LTR, gap 28, on a felt panel; board `max(700px, min(100vh − 106px, column − 380px))`; `.amb` 100 % of its column. No container query needed, and no size containment. |
| A2 | `renderer.tsx:369-395` (`ul.am-wallets`), `:398-401` (`details.am-log`), `:269` (`TurnIndicator`) | repeat the shell (rail cards, `.tbl-moves`, the bar's status) | removed when `!framed` too |
| **A3** | `renderer.tsx:252-259` (`section.am-fan`, framed branch only), `renderer.css:221-232` (fan: 128 wide, −36 overlap, 92 tall, `overflow: hidden`), `:235` (phone `overflow-x: auto`, an inner scroller) | your deeds as cards exist only in the framed dock | render the own-deeds row in the non-framed branch too, after `.am-main`: heading «سندهای شما» with the colour-set counts, then full deeds 200 wide in a row that wraps (gap 14), no fan and no overlap; complete sets outlined in gold (design `.am2-hand`). No `overflow-x`. On phone it goes in «سندها». |
| A4 | `renderer.tsx:277-366` (`.am-side`) | decision panel, manage and trade panels stacked, 799 wide at 1920 | the decision column, 300 (256 at ≤ 1440): drawn card, decision panel, then manage and trade; the deed for a buy shown full width inside the panel |
| A5 | `packages/ui/src/zoom.css:7` (`.zb__controls` above the board, `order:-1`) | toolbar row above the board | on the board's left margin (column), as in Ludo's proof; never over the board |
| A6 | `board-art.tsx:85-112` (pawn tokens, SVG) | no preview | hover or focus on a deed (side panel, square card, deeds row) or a pawn shows a preview in a portal on `<body>` (`createPortal`, `position: fixed`, `--z-pop`): the deed at 340, or the pawn's art at 120 with «name: cash, deeds». Place with `bgvPlaceLayer`; reset `translate`. |
| A7 | `renderer.tsx:274` (`SquareCard`, `:410-413`) | the picked square's card sits under the board | keep it under the board inside `.am-boardcol` (the proof leaves it there); it must not push the board's top off the first screen |

### 6.3 Assets delivered (owner's GPT batch 2, accepted by the leader 2026-11-29)
- **Delivered:** 21 deeds `amlak-deed-{1,3,5,6,8,9,11,12,13,14,24,25,27,28,29,31,32,34,35,37,39}.png` (336×334 streets, 336×245 stations and utilities), built from the local board module's ids, names, colours and rents. Source: `E:/AI/Claude/bgv-layout/GPT-ASSETS/OUT/amlak/`. With the 7 existing deeds, all 28 ownable squares now have art.
- **Code item A1:** copy them into `games/amlak/src/art/` with the same names (with the 7 already in the repo), add a deed-art map by square id and render it in `Deed` (`renderer.tsx:417`, today a CSS deed), so every deed (side panel, square card, the own-deeds row of A3) shows its art.
- **Artboards:** re-rendered and measured clean (the scene shows deeds 15, 16, 18 and 19, which already had art); sizes unchanged.

## 7. Open
1. **Live run** pending (§3).
2. **Deeds row (A3)** is a renderer change. Until it lands, the tutorial page has no own-deeds zone under the board (design zone D). The phone «سندها» tab holds the manage and trade panels instead (§2).
3. **Below about 1400 px wide** the board floor (700) plus the column (240) no longer fits the felt column, as for Ludo. The runner only checks 1440 and up.
4. **Phone gutters:** the board is 100 % of the felt at 390 (design 390, BGA 385). The live phone gutters differ between earlier runs (TTR map 317, Unmatched 349 at 390), so the proof does not bleed the board with negative margins.
5. **Shell option A** was decided for group D. This REPORT assumes the same for group B (`GROUP_FRAME` lists amlak as `seats`).
