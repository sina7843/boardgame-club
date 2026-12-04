# Yahtzee («یاتزی») v2: BGA layout on the live page (CP3, prepared offline 2026-11-29; live run pending)

**Rule 2 (owner, 2026-11-27): exactly like BGA.** The page scrolls; no component scrolls inside itself (log excepted); nothing shrunk to fit one screen; parts at least BGA's size; one merged top bar.

**Sources**
- **Design target:** [«میز بازی‌ها: گروه‌ها ۱» › 18. یاتزی (گروه ب)](https://claude.ai/artifact/WtuLGubzzb81pLzevU1sP8#page-yahtzee) (CP1 and CP2 passed), built by `group-b-v2/tools/games/yahtzee.js`.
- **Zones:** `../../frames/group-b/bga-zones.md`, CP2 row «Yahtzee», «Live DOM → design», leader decisions (keep all sheet rows, page scroll allowed; labels on the right, RTL, OK).
- **BGA reference:** «ref/bga-capture/yahtzee/» (فایل کارگاه طراحی؛ در این زیپ نیست) (BGA «yatzy», table 954238080): dice table 730×150 fixed and centred (dice 70), score sheet full column width (2247 / 1620 / 1150), rows 45.

**Live table:** the tutorial `/tables/d4eaf5b3-b293-4ccd-841d-22e1cac7f8b8` (2 seats), as Metiow.
- `GameView` without the BGA variant (`Table.tsx:701`), `DockSlot` inline (`Table.tsx:744`). Real tables: option A, §6.1 SH6.
- **Step 0:** the learner (seat 0) has two open boxes (large straight, sixes); the opponent's sheet is complete at 226 (`rules.ts:131-138`). Instruction «نوبت شماست. «بریز» را بزنید تا هر ۵ تاس ریخته شود.» (`rules.ts:229`). No roll yet, so `.yz__felt` shows «هنوز تاسی ریخته نشده» and there are no dice or ghost values (`.yz-opt`); `need` is only the sheet rows.
- **Freeze guard:** no container query, no size containment added.

## 1. Files
| file | what |
| --- | --- |
| `fit-proof.css` | game part, scoped to `html.fp-yahtzee`, after `../../frames/gd-shell.css` |
| `config.js` | path; board `.yz__felt` (the dice table, always whole; the sheet is not the board: it is 826 tall plus the bar, so it can't be whole at 900, and page scroll is allowed); cards (`need`: row); zones; tabs. No hover (§5). |
| `fit-proof.css` | 11 pastes ≤ 3 KB; `00-ORDER.md`; built and checked by `group-b-v2/tools/chunk.js yahtzee` |
| `data/` | live measurements (Chrome turn) |

Lint: `node group-b-v2/tools/lint.js yahtzee`: 36 classes, 0 missing. Hand-checked: `.yz` :84, `.yz__live` :103, `.yz__sheets` :110, `.yz__sheetwrap` :111/:149, `.yz__sheet` :112/:150, `.yz-row--names` :115/:153, `.yz-row--section` :117/:155, `.yz-row--total` :183, `.yz-opt` :132/:170, `.yz__tray` :191, `.yz__felt` :192, `.yz-die` :30/:32, `.yz__roll` :207, `.yz__cup` :209, `.yz-submit` :215, `.yz__joker` :226.

## 2. Zone table
| | BGA (capture) | ours, live DOM | how (proof) | code (§6.2) |
| --- | --- | --- | --- | --- |
| A | top bar + instruction strip | `.tbl-top` + `.tbl-dock` overlay; `p.yz__live` hidden (round = bar, last write = rail log) | shell + CSS | SH1, SH5, Y4 |
| B | DICE TABLE 730×150 fixed, centred, dice 70 | `section.yz__tray` first (`order: -1`), a felt band; grid `[free \| .yz__felt 730×150 \| .yz__roll 236]`; dice 70. The tray art moves to `.yz__felt`: the tray draws it at size 0, the felt inherits it (`background-image: inherit`) | CSS | Y1 |
| C | (buttons in BGA's status bar) | `.yz__roll` column right of the tray: cup + «بریز (۱ از ۳)», then «ثبت در جدول …» (wraps) | CSS grid | Y1 |
| D | SCORE SHEET full width, rows 45, own column ghosts | the two `table.yz__sheet` stacked as one: second `thead` and `.yz-row--section` hidden, `table-layout: fixed`, label column 32 % on both, rows 46, names unclipped; own column = `.yz-colbg--me` tint + `.yz-col--me` header; ghosts = `.yz-opt` full cell, 36 tall; `overflow: visible` on `.yz__sheetwrap` (was an inner scroller) | CSS | Y2, Y3 |
| E | page gutters 2 px | `.bgv-app__main` and `.tbl-screen` padding-inline 2 px on desktop (game-scoped), so the sheet reaches BGA's width | CSS | Y5 |
| F | rail 240 + log | `.tbl-rail` 240, `.tbl-moves` the only feed | shell | SH3, SH4 |
| tabs | BGA mobile: tray, sheet | «تاس و جدول \| بازیکنان»: tray 730 at 768 / tab width + 24 on phone (dice ≈ 37), buttons wrap under it; sheet at tab width (+ 24 on phone), rows 40, label column 26 % | shared JS + CSS | SH9, SH13–SH15 |

`p.yz__joker` (joker note, step 3) follows the tray (`order: -1`), dark ink on a light plate.

## 3. Measurements
**Live run 2026-11-29 (Claude in Chrome, Metiow, this tutorial table, still active): after the proof, rule 2 PASSES at 2560×1215, 1920×1080 and 1440×900 and in every 768 and 390 tab.** Raw lines, with the fixes made during the run, from `data/live-2026-11-29.txt`:

```
# Yahtzee, live CP3 run 2026-11-29 (Claude in Chrome, Metiow, tutorial /tables/d4eaf5b3-b293-4ccd-841d-22e1cac7f8b8 (active, step 0: no roll yet), harness on robots.txt)
# key | page | tray (.yz__felt) | sheet (.yz__sheets) | rows | rail | tabs | rule 2
before-2560x1215 / 1920x1080 / 1440x900 | page 1230 | tray under the sheets (felt 960-1440x96, y 772) | two half sheets 982 wide, rows 26 | FAIL boardWhole (tray below the fold at 1440) (live today)
after-2560x1215 | page 1267 | tray 730x150 at y 147 (= BGA) | sheet 2285x934 (BGA 2247) | 13 rows @54 | rail 240 sticky | PASS
after-1920x1080 | page 1267 | tray 730x150 | sheet 1645x934 (BGA 1620) | rows 54 (BGA 45) | rail 240 sticky | PASS
after-1440x900 | page 1267 | tray 730x150 | sheet 1165x934 (BGA 1150) | rows 54 | rail 240 sticky | PASS
after-768x1024 [تاس و جدول] | page 1426 | tray 727x149 (BGA 730; iframe scrollbar) | sheet 727x780 | rows 44 | tabs visible | PASS
after-768x1024 [بازیکنان] | page 1024 | tabs visible | PASS
after-390x844 [تاس و جدول] | page 1328 | tray 373x77 (BGA 385x79; iframe scrollbar) | sheet 373x713 (BGA 370) | rows 40 | tabs visible | PASS
after-390x844 [بازیکنان] | page 844 | tabs visible | PASS
# 2 px gutters (leader OK). Page scroll for the sheet's last rows is allowed (leader). Dice and ghost values appear only after a roll (not run: a roll would advance the tutorial).
```

**Offline expectation (before the run):** Expected from the CSS (2 px gutters, classic scrollbar 15): sheet 2285 at 2560 (BGA 2247), 1645 at 1920 (1620), 1165 at 1440 (1150); tray 730×150 = BGA; rows 46 (45); sheet 826 tall for 2 seats (header 44 + 17 rows), so page scroll ≈ 170 px at 1440×900 and ≈ 30 at 1920×1080 (allowed, leader). Phone 390: sheet ≈ 373–388 (BGA 370), tray ≈ 373–388 × 77–80 (385×79).

**Before (v1, «workers/group-b/data/before-compact.txt» (فایل کارگاه طراحی؛ در این زیپ نیست), 2026-11-26):** page scroll 0 / 150 / 330 / 382 / 672 px at 2560 / 1920 / 1440 / 768 / 390; tray at the bottom, below the fold at 1920 and 1440; two sheets side by side (2117 wide at 2560, font 0.85rem); 2 clipped + 6 overlap, all false (visually-hidden captions, `colgroup`, now in the audit's hidden list); no board tagged.

## 4. Images
[«میز بازی‌ها: گروه‌ها ۱» › 18. یاتزی (گروه ب)](https://claude.ai/artifact/WtuLGubzzb81pLzevU1sP8#page-yahtzee) and [«میز بازی‌ها: گروه‌ها ۱» › 18. یاتزی (گروه ب)](https://claude.ai/artifact/WtuLGubzzb81pLzevU1sP8#page-yahtzee).

## 5. What CSS can't do (code only)
- The merged bar as one DOM row; the roll / record buttons in the bar (inline `DockSlot` keeps them beside the tray).
- One real table (one `thead`, a separator row): the proof hides the second header and the section bands of two tables.
- Category hover with the rule text (artboard: label → 260 px rule caption): no rule text exists in the live DOM.
- Upper-sum / bonus rows merged (CP2 open point 1): the leader kept all rows.

## 6. Code changes
### 6.1 Shell
Same rows as Snakes & Ladders and Ludo §6.1 (Ticket to Ride's §6.1: SH6 + option A, SH1 + SH2, SH5, SH3 + SH4 + SH11, SH7 + SH8, SH9 + SH10 + SH13–SH15).

### 6.2 Game code (`games/yahtzee/src/`)
| # | file:line | today | change |
| --- | --- | --- | --- |
| Y1 | `renderer.tsx:190-222` (tray after the sheets), `renderer.css:7-9` (art on `.yz__tray`), `:20` (`.yz-die` 3.1rem), `:25-26`, `:69` | tray under the sheets, dice 50, buttons under the dice | when `!framed`, render the tray before `.yz__sheets`; tray art on `.yz__felt` 730×150, dice 70; `.yz__roll` a 236 column right of it (cup + roll, record under) |
| Y2 | `renderer.tsx:110-187` (two tables), `renderer.css:28` (`overflow-x: auto`), `:29-31` (0.85rem, padding .25rem), `:68` (two columns) | two half-width sheets, small rows, each a scroller | one table full width: one header, no section bands, `table-layout: fixed`, label column 32 %, rows ≥ 46 (17 px), no `overflow` |
| Y3 | `renderer.css:32`, `:35` (header `max-inline-size` + ellipsis) | long names cut | names whole |
| Y4 | `renderer.tsx:102-107` (`p.yz__live`) | repeats the bar and the log | removed when `!framed` |
| Y5 | `Table.tsx` (`tbl-screen--yahtzee`), `table.css` | gutters 32 + 12 | 2 px gutters for this game (as Risk), or accept a sheet below BGA's width (leader) |
| Y6 | `renderer.tsx:101` (`TurnIndicator`) | repeats the status | hidden |
| Y7 | `renderer.tsx:121`, `:159` (label `th`) | no preview | rule caption preview on hover/focus in a portal (SH7) |
| A1 | `art/` | no die-face-2 art (SVG fallback, `renderer.tsx:14`) | add `yahtzee-die-2.png` (owner's GPT list) |

### 6.3 Assets delivered (owner's GPT batch 2, accepted by the leader 2026-11-29)
- **Delivered:** `yahtzee-die-2.png` (140×140). Source: `E:/AI/Claude/bgv-layout/GPT-ASSETS/OUT/yahtzee/`.
- **Code item A1:** copy it into `games/yahtzee/src/art/` and add face 2 to `DIE_ART` (`renderer.tsx:14-15`), so no face falls back to the SVG die. It is 2× the other faces (70×70); export the other five at 140 later for a uniform set (optional; at the 70 px display both are sharp).
- **Artboards:** re-rendered and measured clean (the scene's roll has no 2); sizes unchanged.

## 7. Open
1. Live run pending.
2. **Gutters:** the 2 px trim (Y5) is what makes the sheet ≥ BGA at every size (with a `100vw − 355px` column it would be 1565 / 2205 / 1085). Needs the leader's sign-off; 1440 has only 15 px to spare.
3. **Tray art inheritance:** verify live that `.yz__felt` shows the walnut tray and `.yz__tray` doesn't (fallback: leave the art on the whole tray band).
4. Dice size (70) and the ghost buttons appear only after a roll; this runner can't check them, because a roll would advance the tutorial for later runs.
