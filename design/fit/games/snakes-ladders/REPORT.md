# Snakes & Ladders («مارپله») v2: BGA layout on the live page (CP3, prepared offline 2026-11-29; live run pending)

**Rule 2 (owner, 2026-11-27): exactly like BGA.** The page scrolls; no component scrolls inside itself (the log feed is the only exception); nothing is shrunk to fit one screen; pieces at least BGA's size; one merged top bar.

**Sources**
- **Design target:** [«میز بازی‌ها: گروه‌ها ۱» › 15. مارپله (گروه ب)](https://claude.ai/artifact/WtuLGubzzb81pLzevU1sP8#page-snakes-ladders) (CP1 and CP2 passed), built by `group-b-v2/tools/games/snakes-ladders.js`.
- **Zones:** `../../frames/group-b/bga-zones.md`, CP2 row «Snakes & Ladders» and «Live DOM → design».
- **BGA reference:** no live BGA table. Leader CP1 answer 1: v1's real BGA measure (Extreme Jungle Edition, table 953504910, 2560×1215, «workers/group-b/data/bga-snakesladders.json» (فایل کارگاه طراحی؛ در این زیپ نیست)) in the Ludo frame: board 609 fixed and centred, dice tray under it, pawn strip under that.

**Live table:** the tutorial `/tables/79747051-4b23-45e1-bf7e-31a0b6e2753a` (2 seats), as Metiow in the owner's Chrome.
- Tutorials render in `GameView` without the BGA shell variant (`Table.tsx:701`) and with `DockSlotHost value={null}` (`Table.tsx:744`), so `DockSlot` renders inline and «تاس بریز» stays in `.sl-roll`. Real tables use `FrameView`; decided: option A, see `../../frames/group-d2/SHELL-6.1.md` and §6.1 SH6.
- **Step 0:** learner on 66, opponent on 10 (`rules.ts:111-123`). No roll yet: the die is the empty «تاس هنوز ریخته نشده» die and «تاس بریز» is shown (`renderer.tsx:186-191`). Instruction «دکمهٔ تاس را بزنید…» (`rules.ts:197`).
- **Freeze guard:** v1's renderer froze under `container-type: size`. The proof adds no container query and no size containment; the board is sized from `100vw` / `100vh` only. `.sl`'s own `container-type: inline-size` (`renderer.css:3`) is left as it is.

## 1. Files
| file | what |
| --- | --- |
| `fit-proof.css` | the game part, scoped to `html.fp-snakes-ladders`, added after `../../frames/gd-shell.css` (rail 240, merged top bar, tutorial card, rail sticky when it fits, hover portal, phone tabs) |
| `config.js` | table path; board `.sl-board`; cards (`need`: pawn, die); zones; tabs. No hover (§5). |
| `fit-proof.css` | 11 pastes, each ≤ 3 KB (largest 2936 bytes); `00-ORDER.md` gives the order (TM 01–08b, then `20-…30-…`). Built and syntax-checked by `group-b-v2/tools/chunk.js snakes-ladders`. |
| `data/` | live measurements (Chrome turn) |

Lint: `node group-b-v2/tools/lint.js snakes-ladders` finds all 33 classes in the live code (0 missing). Game classes checked by hand against the JSX: `.sl` :125, `.sl-main` :150, `.sl-board` :152, `.sl-token` :160, `.sl-side` :173, `.sl-roll` :186, `.sl-die` :43, `.sl-players` :193, `.sl-help` :202, `.sl-log` :203, `.sl-players__pos` :215; `.zb`, `.zb__controls` in `packages/ui/src/zoom.tsx:108-116`.

## 2. Zone table (BGA → ours on the live DOM)
| | BGA (v1 measure) | ours, live DOM | how (proof) | code (§6.2) |
| --- | --- | --- | --- | --- |
| A | top bar + instruction line | `.tbl-top` sticky, `.tbl-dock` laid over the bar's middle | shell CSS + `--fp-bar-*` (JS) | SH1, SH5 |
| B | BOARD 609 fixed, centred | `.sl-main > .zb > svg.sl-board`, `max(609px, min(100vh − 226px, 100vw − 355px − 120px))`; zoom buttons on the board's left margin | `.sl-main` flex column, centred | S1, S5 |
| C | dice tray under the board, board width | `.sl-roll` (die 72 + «تاس بریز») on a felt plate, board width, min 96 tall | `.sl-side` at board width under the board | S2 |
| D | pawn strip under the tray | `ul.sl-players`, one cell per seat in a row | CSS | S3 |
| E | – | `details.sl-log` hidden (repeats the rail log); `.turn` hidden (shell) | CSS | S4, S6 |
| F | rail 240 + log | `.tbl-rail` 240; `.tbl-moves` the only feed | shell | SH3, SH4 |
| tabs | BGA mobile: tray, board | «صفحه \| بازیکنان»: tray above the board, board whole at the tab width (750 tablet, edge to edge on phone), strip under it | shared JS + `.sl-side{display:contents}` + `order` | SH9, SH13–SH15 |

The shell strips the felt background on desktop, so the proof paints the felt on `.sl` (`var(--felt)`, felt ink), as the artboard does.

## 3. Measurements
**Live run 2026-11-29 (Claude in Chrome, Metiow, this tutorial table, still active): after the proof, rule 2 PASSES at 2560×1215, 1920×1080 and 1440×900 and in every 768 and 390 tab.** Raw lines, with the fixes made during the run, from `data/live-2026-11-29.txt`:

```
# Snakes & Ladders, live CP3 run 2026-11-29 (Claude in Chrome, Metiow, tutorial /tables/79747051-4b23-45e1-bf7e-31a0b6e2753a (active), harness on robots.txt)
# key | page | board (.zb rect) | tray (.sl-roll) | strip (.sl-players) | cards | tabs visible | rule 2
before-2560x1215 | page 1215 | board 600 at 1591,259 | tray 1514x68 (left column) | strip hidden | PASS (rule 2), board 600 < ref 609
before-1920x1080 | page 1143 | board 600 at 951,196 | tray 859x68 | strip hidden | PASS (rule 2), board 600 < 609
before-1440x900 | page 1143 | board 600 at 471,72 | tray 379x68 | strip hidden | PASS (rule 2), board 600 < 609
after-2560x1215 | page 1285 | board 989x989 vis 1 | tray 989x96 at y 1101 | strip 989x54 (2 cells 479x38) | pawn 2@127x145, die 72 | rail 240 sticky | PASS
after-1920x1080 | page 1150 | board 854x854 vis 1 | tray 854x96 at y 966 (ends 1062, first screen) | strip 854x54 | pawn 2@109x125 | rail 240 sticky | PASS
after-1440x900 | page 970 | board 674x674 vis 1 | tray 674x96 at y 786 (ends 882, first screen) | strip 674x54 | pawn 2@86x99 | rail 240 sticky | PASS
after-768x1024 [صفحه] | page 1318 | tray 707x96 above | board 727 vis 1 | strip 707x54 | tabs visible | PASS
after-768x1024 [بازیکنان] | page 1024 | tabs visible | PASS
after-390x844 [صفحه] | page 976 | tray 329x96 above | board 373 vis 1 | strip 329x66 (2 cells) | pawn 2@48x55, die 56 | tabs visible | PASS
after-390x844 [بازیکنان] | page 844 | tabs visible | PASS
# fixes during the run: (1) shared tab rule (see Ludo); (2) the live page hides ul.sl-players (computed display:none, no matching rule in the repo CSS: the deploy differs from the repo checkout), so the proof forces display:grid !important for BGA's pawn strip (fit-proof.css:21). Code item S3 stands: render the strip under the tray.
# phone board 373 (ref 370): iframe classic scrollbar 15 px.
```

**Offline expectation (before the run):** Expected from the CSS (felt column `100vw − 355px`, live page top ≈ 104): board 989 at 2560×1215, 854 at 1920×1080 (tray ends ≈ 1078), 674 at 1440×900 (BGA 609); 768 tabs min(750, tab width); 390 tabs tab width + 24 (≈ 373 with a classic scrollbar, 388 without; BGA 370).

**Before (v1 audit, «workers/group-b/data/before-compact.txt» (فایل کارگاه طراحی؛ در این زیپ نیست), 2026-11-26):** board 600×600 at 2560 / 1920 / 1440 (capped by `renderer.css:6`), 679 wide at 768 (98.8 % visible), 301 at 390; page scroll 0 / 63 / 243 / 449 / 432 px; one clipped text at 390; the side panel (die, players, log) sits right of the board.

## 4. Images
Live screenshots time out in the extension; the visual target is [«میز بازی‌ها: گروه‌ها ۱» › 15. مارپله (گروه ب)](https://claude.ai/artifact/WtuLGubzzb81pLzevU1sP8#page-snakes-ladders) and [«میز بازی‌ها: گروه‌ها ۱» › 15. مارپله (گروه ب)](https://claude.ai/artifact/WtuLGubzzb81pLzevU1sP8#page-snakes-ladders).

## 5. What the proof can't do in CSS (code only)
- The merged bar as one DOM row (the proof overlays `.tbl-dock`, `position: fixed`).
- «تاس بریز» in the merged bar: inline `DockSlot` in tutorials keeps it in the tray (as BGA's tray).
- Pawn hover preview (artboard: 110 px, «X، خانهٔ N؛ M خانه تا ۱۰۰.»): pawns are `<g>` in the board SVG; a clone in a portal doesn't render.
- The artboard's tray text (what the next roll does) has no live element.

## 6. Code changes
### 6.1 Shell (CODE-CHANGES v2 SH numbers; same rows as Ticket to Ride's and Ludo's §6.1)
| # | file:line | today | change |
| --- | --- | --- | --- |
| **SH6 + option A** (leader, 2026-11-29) | `apps/web/src/pages/Table.tsx:1482-1484` (`!t.isTutorial`, `FrameView` at `:1484`), `:701` (`GameView` classes), `apps/web/src/games/renderers.tsx:155` | real tables use `FrameView` (`table.css:246`: fixed, `overflow: hidden`, no page scroll); tutorials use plain `GameView` | add this game's bundle ref to a `BGA_LAYOUT` set (beside, not inside, `CONFIRMS_IN_RENDERER`). Real and tutorial tables both render through `GameView` with `tbl-screen--bga tbl-screen--<game>`; drop the `!t.isTutorial` branch. One frame for tutorial and real game, page scroll allowed (`../../frames/group-d2/SHELL-6.1.md`). |
| SH1 + SH2 | `Table.tsx:702-718` (`GameBar`), `:760-774` (`ActionDock`) | the dock is a row under the felt | one merged top bar: status, clock and tutorial buttons in the game bar (`BarSlot`); `.tbl-top` sticky |
| SH5 | `Table.tsx:760-774` (`.tbl-tutorial`) | full-width row under the table | foot of the rail, collapsed to title + «بیشتر ▾»; open = text capped at `min(33dvh, free space)`, only the text scrolls |
| SH3 + SH4 + SH11 | `packages/ui/src/bgv/tokens.css:355`, `apps/web/src/styles/table.css:29-30`, `bundle.css:432` | rail 296, scrolls inside, names ellipsized | rail 240, `overflow: visible`, only `.tbl-moves` a feed, sticky only when it fits, names wrap |
| SH7 + SH8 | renderer hover | no preview | preview in a portal on `<body>`: fixed, `--z-pop`, `bgvPlaceLayer`, `translate`/`transform` reset, `__fixLeft`, re-place on ResizeObserver / image load |
| SH9 + SH10 + SH13–SH15 | `.bgv-app__main` / `bundle.css:345`, `table.css:94`, `bundle.css:786-791` | wide gutters, table stretched to the window, no phone tabs | phone gutters 8 + 4; rows `gamebar auto 1fr`; game bar + tab bar one sticky header, cards wrap, title wraps; tabs per `config.js` |

### 6.2 Game code (`games/snakes-ladders/src/`)
| # | file:line | today | change |
| --- | --- | --- | --- |
| S1 | `renderer.css:3-6` (inline-size container; `@container (min-width:820px)` grid `600px \| side`; board ≤ 600) | board capped at 600 beside a side panel | centred column: board, tray, strip; board `max(609px, min(100vh − 226px, column − 120px))` from viewport units, no size containment; `.sl` carries the felt background |
| S2 | `renderer.tsx:186-191`, `renderer.css:21-22` | die + button in the side panel | tray plate at board width under the board, die 72, min 96 tall; above the board on phone and tablet (die 56 on phone) |
| S3 | `renderer.tsx:193-201`, `renderer.css:24-25` | vertical list in the side panel | strip under the tray, one cell per seat in a row (2 per row on phone) |
| S4 | `renderer.tsx:203-206` (`details.sl-log`) | repeats the rail log | removed when `!framed` too |
| S5 | `packages/ui/src/zoom.css:7` (`.zb__controls` above the board) | takes a row above the board | desktop: a column on the board's empty left margin (GLOBAL-SPEC §0.11) |
| S6 | `renderer.tsx:148` (`TurnIndicator` when `!framed`) | repeats the bar's status | hidden |
| S7 | `renderer.tsx:160-167` (pawns) | no preview | 110 px pawn preview in a portal on `<body>` (SH7) |

## 7. Open
1. Live run pending.
2. First-screen budget `100vh − 226px` (live page top 104 + felt padding + tray 96), not the artboard's 212: board 854 at 1920×1080 (artboard 868). Check that the tray's bottom is on the first screen at 1920×1080 and 1440×900.
3. Phone bleed `calc(100% + 24px)` + `margin-inline: -12px` instead of Ludo's `100vw` (a classic scrollbar inside `100vw` could push the page sideways). Align the two proofs after the live run.
4. The tutorial has 2 seats: the strip shows 2 cells (artboard 4).
