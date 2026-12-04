# Battleship («نبرد دریایی») v2: BGA layout on the live page (CP3, prepared offline 2026-11-29; live run pending)

**Rule 2 (owner, 2026-11-27): exactly like BGA.** Page scrolls; no inner scroll (log excepted); nothing shrunk to one screen; at least BGA's size; one merged top bar.

**Sources**
- **Design target:** [«میز بازی‌ها: گروه‌ها ۱» › 17. نبرد دریایی (گروه ب)](https://claude.ai/artifact/WtuLGubzzb81pLzevU1sP8#page-battleship) (CP1 and CP2 passed), built by `group-b-v2/tools/games/battleship.js`.
- **Zones:** `../../frames/group-b/bga-zones.md`, CP2 row «Battleship», «Live DOM → design», leader decision (one sea per tab on phone/tablet, whole at the tab width).
- **BGA reference:** «ref/bga-capture/battleship/» (فایل کارگاه طراحی؛ در این زیپ نیست) («Battleships Pencil & Paper», table 953758480): one sheet 752×852, own grid (26 px cells) top-left, FLEET list top-right, target grid (40 px cells) bottom-right.

**Live table:** the tutorial `/tables/85636d40-c71b-46a8-b070-09290984c145`, as Metiow. `GameView` without the BGA variant; real tables option A (§6.1 SH6).
- **Phase: FIRE.** `rules.ts:106-120` places both fleets and sets `phase = 'fire'`; every step is a shot (`rules.ts:236-241`). Step 0: «به خانهٔ روشن در دریای حریف (ج۷) شلیک کنید.» `view.last` is null, so `.bs-report` is the hidden placeholder (`renderer.tsx:172`; hidden by the proof). `.bs-tray` never renders in the tutorial; a placement layout is included for real tables (own chart large, ship tray as a column beside it).
- **Freeze guard:** no container query, no size containment; the charts' `100cqb` caps (`renderer.css:89-92`) are overridden.

## 1. Files
| file | what |
| --- | --- |
| `fit-proof.css` | game part, scoped to `html.fp-battleship`, after `../../frames/gd-shell.css` |
| `config.js` | path; board = the enemy chart's frame; cards (`need`: target cells, own cells, fleet pills); zones; tabs. No hover (§5). |
| `fit-proof.css` | 11 pastes ≤ 3 KB; `00-ORDER.md`; built by `group-b-v2/tools/chunk.js battleship` |
| `data/` | live measurements |

Lint: 34 classes, 0 missing. Hand-checked: `.bs` :159, `.bs-report` :168/:172, `.bs-seas` :174, `.bs-chart(--mine/--enemy)` :63, `.bs-chart__head` :64, `.bs-chart__frame` :65, `.bs-cell` :85-86, `.bs-hull` :46, `.bs-tray` :187, `.bs-tray__ships` :188, `.bs-tray__ship` :193, `.bs-fleets` :213.

## 2. Zone table
| | BGA (capture) | ours, live DOM | how (proof) | code (§6.2) |
| --- | --- | --- | --- | --- |
| A | top bar + instruction strip | `.tbl-top` + `.tbl-dock` overlay; `.turn` hidden | shell | SH1, SH5, B6 |
| B | one sheet 752×852 fixed, centred | `.bs[data-phase="fire"]`: paper sheet, `max(752px, min((100vh − 110px) × 752/852, 100vw − 355px))`, aspect 752/852; `.bs-seas` and its unclassed `div` `display: contents`; children placed absolutely in percent of the sheet | CSS | B1, B4 |
| C | own grid top-left (288) | `section.bs-chart--mine`: left 3.5 %, top 1.6 %, width 38.4 % | CSS | B1 |
| D | FLEET list top-right | `ul.bs-fleets`: right 4 %, top 3.4 %, width 50 %, two columns (opponent, you), ships stacked | CSS | B2 |
| E | target grid bottom-right (441) | `section.bs-chart--enemy`: right 5.2 %, top 41 %, width 58.8 % (the tagged board) | CSS | B1 |
| F | – | `p.bs-report` bottom-left box: left 3.5 %, bottom 3 %, width 30 % | CSS | B3 |
| G | rail 240 + log | `.tbl-rail` 240, `.tbl-moves` the only feed | shell | SH3, SH4 |
| place | – | `.bs[data-phase="place"]`: grid `[own chart max(441, min(100vh − 170, column − 320)) \| .bs-tray 260]`, ships stacked, no tray scroll | CSS | B5 |
| tabs | BGA scales the sheet | «دریای حریف \| دریای من \| بازیکنان»: enemy chart + report / own chart + fleets (+ tray), each on a paper card, whole at the tab width | shared JS + CSS `order` | SH9, SH13–SH15 |

The shell strips the felt, so the sheet is painted paper with dark ink; the live light-on-felt colours (headers, small text, fleet pills, report) are reset.

## 3. Measurements
**Live run 2026-11-29 (Claude in Chrome, Metiow, this tutorial table, still active): after the proof, rule 2 PASSES at 2560×1215, 1920×1080 and 1440×900 and in every 768 and 390 tab.** Raw lines, with the fixes made during the run, from `data/live-2026-11-29.txt`:

```
# Battleship, live CP3 run 2026-11-29 (Claude in Chrome, Metiow, tutorial /tables/85636d40-c71b-46a8-b070-09290984c145 (active, fire phase), harness on robots.txt)
# key | page | enemy chart (big) | own chart (small) | fleets | cells | rail | tabs | rule 2
after-2560x1215 | page 1215 | enemy 573x604 at 1017,545 | own 375x407 | fleets 488x203 | target cells 71@52 | rail 240 sticky | PASS
after-1920x1080 | page 1080 | enemy 503x535 (BGA big grid 441) | own 329x362 (BGA 288) | fleets 428x203 | cells 46 (BGA 40) | rail 240 sticky | PASS
after-1440x900 | page 956 | enemy 442x474 | own 289x322 | fleets 376x203 | cells 40 (= BGA) | rail 240 sticky | PASS (sheet cut by the fold as BGA's; target chart whole once scrolled to)
after-768x1024 [دریای حریف] | page 1112 | enemy chart, cells 64 | tabs visible | PASS
after-768x1024 [دریای من] | page 1199 | own chart, cells 64; fleets 10 pills | tabs visible | PASS
after-768x1024 [بازیکنان] | page 1024 | tabs visible | PASS
after-390x844 [دریای حریف] | page 844 | enemy 364x394, cells 32 (BGA ≈ 21) | tabs visible | PASS
after-390x844 [دریای من] | page 880 | own 349x379, cells 31; fleets | tabs visible | PASS
after-390x844 [بازیکنان] | page 844 | tabs visible | PASS
# fixes during the run (shared): (1) tab rule (see Ludo); (2) the phone players tab FAILED noOverlap first: the live phone rail is a 3-column grid, so the move log was squeezed to 118 px and its lines collided. Shell now makes the phone rail a wrapping flex row with the log and tutorial full width (shared/gd-shell.css:44). Re-run: PASS.
```

**Offline expectation (before the run):** Expected from the CSS: sheet 975×1105 at 2560×1215 (target 573, own 374), 856×970 at 1920×1080 (503 / 329; artboard 517 / 338), 752×852 at 1440×900 (442 / 289; BGA 441 / 288; cut by the fold on the first screen as BGA's, the target chart whole once scrolled to). Tabs: chart ≈ tab width − 20 at 768 (≈ 700–720; artboard 728), ≈ 330–350 at 390 (artboard 350, BGA 232).

**Before (v1, `before-compact.txt`, 2026-11-26):** enemy chart 564×564 at 2560 and 1920, 548 at 1440, 302 at 768, 273 at 390; page scroll 0 / 166 / 328 / 217 / 892 px; charts side by side (1.6fr / 1fr, `renderer.css:94`) under a 64rem cap; fleets a full-width strip (1475×49); one clipped title at 390.

## 4. Images
[«میز بازی‌ها: گروه‌ها ۱» › 17. نبرد دریایی (گروه ب)](https://claude.ai/artifact/WtuLGubzzb81pLzevU1sP8#page-battleship), [«میز بازی‌ها: گروه‌ها ۱» › 17. نبرد دریایی (گروه ب)](https://claude.ai/artifact/WtuLGubzzb81pLzevU1sP8#page-battleship).

## 5. What CSS can't do (code only)
- Merged bar as one DOM row.
- Ship art in the fleet lists (artboard: ship image + «N خانه» per row) and the fleet hover preview: the live list is text pills only.
- Placement tabs: the tab list is fixed per config, so in placement the first tab («دریای حریف») would be empty (tutorial unaffected).
- The sheet's own coordinate labels: the live charts use the parchment art's printed labels.

## 6. Code changes
### 6.1 Shell
Same rows as Snakes & Ladders and Ludo §6.1 (Ticket to Ride's §6.1 rows, SH6 option A etc.).

### 6.2 Game code (`games/battleship/src/`)
| # | file:line | today | change |
| --- | --- | --- | --- |
| B1 | `renderer.tsx:174-184` (`.bs-seas`, own chart in an unclassed `div`), `renderer.css:12-13` (64rem cap, auto-fit grid), `:87-95` (`100cqb` caps, 1.6fr / 1fr) | two charts side by side, height-capped by container units | one sheet: own chart small top-left, enemy chart big bottom-right, sized from the viewport (`max(752px, min((100vh − 110px) × 752/852, column))`) |
| B2 | `renderer.tsx:212-221` (`ul.bs-fleets`), `renderer.css:53-56` | full-width text strip | two lists top-right; each row the ship art (`SHIPS`, already imported :9-18) + name + length; hover preview (SH7) |
| B3 | `renderer.tsx:167-172` | centred pill above the charts | bottom-left box of the sheet; no placeholder needed |
| B4 | `renderer.css:4-5`, `:15-18`, `:53-56` (light ink for the felt) | light on felt | paper sheet, dark ink (BGA's paper look) |
| B5 | `renderer.tsx:186-210`, `renderer.css:89`, `:97` (`.bs-tray__ships` `overflow-x: auto`), `:100` | chart capped by `100cqb`, tray row scrolls | placement: own chart large, tray a column beside it, no scroll |
| B6 | `renderer.tsx:166` (`TurnIndicator`) | repeats the status | hidden |

## 7. Open
1. Live run pending.
2. The sheet's children are absolutely placed. The own chart's bottom (≈ 0.40 × sheet width + 30 px) may dip into the enemy chart's header band by ≈ 15 px at 752, in the x-range 36–42 %, where only the enemy header's empty left part is. Check by eye at the run (the artboard needed the target moved to top 41 % for the same reason).
3. At 1440×900 the sheet is 852 tall and cut by the fold on the first screen (as BGA's); only the target chart is checked whole.
4. Placement layout is unchecked live (the tutorial never reaches it).
