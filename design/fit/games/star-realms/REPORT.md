# Star Realms («قلمرو ستارگان») v2: BGA-style layout on the live page (CP3, prepared offline 2026-11-28; live run done 2026-11-29)

**Rule 2 (owner, 2026-11-27): exactly like BGA.**
- The page scrolls.
- No component scrolls inside itself; the log feed is the only exception.
- Nothing is shrunk to fit one screen.
- Cards are at least BGA's size.
- There is one merged top bar.

**Sources**
- **Design target:** [«میز بازی‌ها: گروه‌ها ۲» › 29. قلمرو ستارگان (گروه د۲)](https://claude.ai/artifact/V1bByScrS1HonALjhJMk6Q#page-star-realms), built by `group-d2-v2/tools/games/star-realms.js` (CP1 and CP2 passed).
- **Zones:** `../../frames/group-d2/bga-zones.md`, CP2 row «Star Realms».
- **BGA reference:** not on BGA; closest structure = Race for the Galaxy / Jump Drive (2-player card-engine duel), «ref/bga-capture/race-galaxy/» (فایل کارگاه طراحی؛ در این زیپ نیست).

**Live table:** the tutorial `/tables/7c8266b7-6ccb-463f-8d88-62c61bac959e`, as Metiow in the owner's Chrome.
- Tutorials render in `GameView` without the BGA shell variant (`Table.tsx:701`). Real tables use `FrameView`; decided: option A, see `../../frames/group-d2/SHELL-6.1.md` and §6.1 SH6.
- **Step 0:** press «بازی همه» (`rules.ts:175-191`, steps `:373-383`). Learner: authority 50, hand 4 Scouts + 1 Viper, **no base yet** (the Battle Station is in the deck; the inventory's "learner has a Battle Station" is wrong). Opponent: authority 10 behind the Trading Post outpost. Trade row: Freighter, Cutter, Wheel, Fighter, Patrol + Explorer. `.sr-fleet` is empty until «بازی همه».

## 1. Files
| file | what |
| --- | --- |
| `fit-proof.css` | the game part, scoped to `html.fp-star-realms`. It is added after the shared shell part, `../../frames/gd-shell.css` (rail 240, merged top bar, tutorial card collapsed, rail sticky only when it fits, hover portal, phone tabs). |
| `config.js` | the table path; the board, cards and zones the runner must find (a run that finds none FAILS); hover sources; phone tabs |
| `fit-proof.css` | the pastes for the live run, each 3 KB or less (11 chunks). `00-ORDER.md` gives the order: TM's generic audit, harness and place chunks 01–08b, then `20-…30-…` from this folder. Built by `group-d2-v2/tools/chunk.js star-realms`, which syntax-checks every chunk. |
| `data/` | the live measurements (written at the Chrome turn) |

Lint: `node group-d2-v2/tools/lint.js star-realms` finds all 45 classes used by the proof in the live code (0 missing). The game selectors were also grepped against the tutorial (`!framed`) branch: none is framed-only.

## 2. Zone table (BGA → ours on the live DOM)
| | BGA (RftG structure) | ours, live DOM | how (proof) | code (§6.2) |
| --- | --- | --- | --- | --- |
| A | top bar + instruction line | `.tbl-top` sticky, with `.tbl-dock` (status + clock + tutorial buttons) laid over the game bar's middle | shell CSS + `--fp-bar-*` measured by JS | SH1, SH5 |
| B | opponent's tableau row | `section.sr-side--opp`: head column 150 (name, authority 30 px, counts, «حمله») \| bases at row size | grid on `.sr-side` | P1, P2 |
| C | shared row (trade row) | `section.sr-row`: 5 cards + Explorer + trade-deck count; faces 160×194 | CSS | P1, P6 |
| D | own counters + in play | `.sr-pool` strip; `.sr-fleet` raised from `sm` (51 px) to the row size | CSS | P3 |
| E | own row + hand | `section.sr-side--me`: head column \| bases, hand, «بازی همه» / «پایان نوبت» | grid on `.sr-side` | P1, P2 |
| F | rail 240 + log | `.tbl-rail` 240; `.tbl-moves` is the only feed; `p.sr-last` hidden | shell + CSS | SH3, SH4, P4 |
| hover | – | card preview: the printed face (`<img>` of the hovered `.sr-slot` or hand `.sr-pick`, faces only) at 320 in a portal on `<body>`, `--z-pop`, `bgvPlaceLayer` + `translate: none` + `__fixLeft` | shared JS | P5 |
| tabs | BGA mobile: rows stacked | «تجارت و حریف \| میز و دست من \| بازیکنان» (trade row first), tab bar sticky with the game bar | shared JS + CSS | SH9, SH13–SH15 |

## 3. Measurements
**Live run 2026-11-29 (Claude in Chrome, Metiow, the tutorial table): after the proof, rule 2 PASSES at 2560×1215, 1920×1080 and 1440×900 and in every 768 and 390 tab.** Raw lines, with every fix made during the run, are in `data/live-2026-11-29.txt`:

```
# Star Realms, live CP3 run 2026-11-29 (tutorial /tables/7c8266b7-...). Columns as in ticket-to-ride/data. Reference RftG (not on BGA): cards scale, floor 112.
before-2560 / 1920 / 1440 | trade 6@93x113, base 1@93x113 (opponent's Trading Post), hand 5@93x113 | rail 296 | FAIL boardWhole (and cards < RftG 155 @1920)
after-2560x1215 | page 1215 | trade 6@200x243, base 200x243, hand 5@200x243 | rail 240 sticky | pop inline-end, translate none, on body | inner 0 | PASS
after-1920x1080 | page 1080 | trade 6@160x194, base 160x194, hand 5@160x194 | rail 240 sticky | pop inline-end (926,52 336x405) | inner 0 | PASS
after-1440x900  | page 900  | trade 6@130x158, base 130x158, hand 5@130x158 | rail 240 sticky | pop inline-end | inner 0 | PASS
after-768x1024 [تجارت و حریف] trade 150x182, base 150x182 / [میز و دست من] hand 150x182 / [بازیکنان] | tabs visible | inner 0 | PASS x3
after-390x844 [تجارت و حریف] trade 112x136, base 112x136 / [میز و دست من] hand 112x136 / [بازیکنان] | tabs visible | inner 0 | PASS x3
# cards in play (.sr-fleet) are empty at step 0 (CSS-only, not seen live)
```

Runner checks per run:
- no inner scroll (log excluded);
- the board whole once scrolled to and not covered;
- no covered controls, no clipped text, no overlap, no sideways overflow;
- hover layer on top;
- nothing off the board;
- configured cards and zones found.

Animations are paused while measuring (resting layout). The «before» runs show the live site today.

**Before (v1 phase-A measures, «workers/group-d2/games/star-realms/REPORT.md» (فایل کارگاه طراحی؛ در این زیپ نیست), and the inventory):**
- Printed faces are 93 px wide (`5.8rem`) at every desktop size; cards in play 51 px. Both are below RftG's floor of 112.
- The content is 658 px tall at every desktop width: the cards never grow with the column.
- The rail is 296 px; the tutorial card is a row in the dock.

## 4. Images
The live screenshots time out in the extension (TM, Gaia), so the visual target is [«میز بازی‌ها: گروه‌ها ۲» › 29. قلمرو ستارگان (گروه د۲)](https://claude.ai/artifact/V1bByScrS1HonALjhJMk6Q#page-star-realms) plus the tab sheets.

## 5. What the proof can't do in CSS (code only)
- The merged bar as one DOM row: the proof overlays `.tbl-dock` with `position: fixed`.
- The hover preview as a real component: the proof clones the face image. Turn-2 cards without a delivered face (Blob Fighter, Battle Pod) get no preview (their first `<img>` is the faction emblem).
- The artboard's deck/discard piles per side exist only in the framed branch (`.sr-piles`, `renderer.tsx:151-154`, `:219-222`); the tutorial keeps the text counts in the head (P2).
- `.sr-fleet` sits between the trade row and my side, not inside my row as on the artboard; moving a React node is not done in the proof (P3).

## 6. Code changes
### 6.1 Shell, shared by group D (CODE-CHANGES v2 SH numbers; GLOBAL-SPEC v3)
| # | file:line | today | change |
| --- | --- | --- | --- |
| **SH6 + option A** (leader, 2026-11-29) | `apps/web/src/pages/Table.tsx:1482-1484` (`!t.isTutorial`, `FrameView` at `:1484`), `:701` (`GameView` classes), `apps/web/src/games/renderers.tsx:155` | real group D tables use `FrameView` (`table.css:246`: fixed, `overflow: hidden`, no page scroll); tutorials use plain `GameView` | add this game's bundle ref to a `BGA_LAYOUT` set (beside, not inside, `CONFIRMS_IN_RENDERER`). Real and tutorial tables both render through `GameView` with `tbl-screen--bga tbl-screen--<game>`; drop the `!t.isTutorial` branch. One frame for tutorial and real game, page scroll allowed (`../../frames/group-d2/SHELL-6.1.md`). |
| SH1 + SH2 | `Table.tsx:702-718` (`GameBar`), `:760-774` (`ActionDock`) | the dock (status, clock, tutorial buttons) is a row under the felt | one merged top bar: the status, clock and tutorial buttons go into the game bar (`BarSlot`); `.tbl-top` sticky. The proof lays `.tbl-dock` over the bar's free middle. |
| SH5 | `Table.tsx:760-774` (`.tbl-tutorial` in the dock) | the tutorial card is a full-width row under the table | foot of the rail, under the player cards; collapsed to title + «بیشتر ▾». When open, capped at `min(33dvh, free space)` and only its text scrolls (`data-scroll-ok`). The proof appends it to `.tbl-rail`, order 9. |
| SH3 + SH4 + SH11 | `packages/ui/src/bgv/tokens.css:355` (`--rail-w:296px`), `apps/web/src/styles/table.css:29-30`, `bundle.css:432` | rail 296; it scrolls inside itself; names are cut by an ellipsis | rail 240; `overflow: visible`, only `.tbl-moves` is a feed; sticky only when the whole rail fits (a measured class); names wrap |
| SH7 + SH8 | the renderer's card hover (a lift only, no preview) | no preview | the preview goes in a portal on `<body>`: `position: fixed`, `--z-pop`, placed by `bgvPlaceLayer`. Reset `translate`/`transform`; `__fixLeft` handles the RTL scrollbar; re-place on ResizeObserver and image load. |
| SH9 + SH10 + SH13–SH15 | `.bgv-app__main` / `bundle.css:345` gutters, `table.css:94` grid rows, `bundle.css:786-791` (phone) | wide gutters; the table is stretched to the window height; on phone the rail strip scrolls sideways and there are no tabs | gutters 8 + 4 on phone; grid rows `gamebar auto 1fr`; phone and tablet = the game bar and a tab bar as one sticky header, player cards wrap, the game title wraps (GLOBAL-SPEC v3 §5). Per-game tab list: `config.js`. |

### 6.2 Code changes, file:line (`games/star-realms/src/`)
| # | file:line | today | change |
| --- | --- | --- | --- |
| P1 | `renderer.css:93`, `:110` (`.sr-card--face.sr-card--md{5.4rem → 5.8rem}`), `:9` (`.sr-card--md{5.2rem}`), `:37` (`.sr-empty`), `:57` (≤480 4.2rem) | faces 93 px at every desktop size | one size token: 160 at 1600–2399, 200 at ≥2400, 130 at 900–1599, 150 on tablet, 112 at ≤600; face height from the art (149/181); text cards and `.sr-empty` get min height `cw × 181/149` and 12 px text |
| P2 | `renderer.css:27` (`.sr-side`), `:29` (`.sr-side__head` centred row), `renderer.tsx:148-159`, `:216-224` | head centred above (opp) or between (me) the cards | ≥900: side = head column 150 \| cards; head stacked (name 15, authority 30, counts, «حمله»); show `.sr-piles` (tsx:151-154, 219-222) in the tutorial too |
| P3 | `renderer.tsx:194-203` (`.sr-fleet`, `SrCard size="sm"` at :198), `renderer.css:34` | cards in play 51 px, outside my row | in-play cards at row size (`size="md"`), rendered inside `section.sr-side--me` after the bases («در بازی») |
| P4 | `renderer.tsx:242-245` (`p.sr-last`), `:139` (`TurnIndicator`), both `!framed` | repeat the log and the shell's status | hidden (merged bar = status, `.tbl-moves` = last event) |
| P5 | `renderer.css:42` (`.sr-pick--can:hover` lift only) | no preview | hover/focus on a trade, base, fleet or hand card shows its face at 320 in a portal on `<body>` (`createPortal`, `position: fixed`, `--z-pop`), placed with `bgvPlaceLayer`; reset `translate`/`transform`; re-place on ResizeObserver and image load |
| P6 | `renderer.css:34` (`.sr-bases, .sr-hand, .sr-fleet, .sr-row{gap:.35rem; justify-content:center}`) | 5.6 px gaps, centred | gaps 12 (8 on phone), rows start-aligned after the head column |

## 7. Open
1. Live run: done 2026-11-29 (§3).
2. The trade row has no head on the live DOM (the artboard's «ردیف تجارت» head = framed-only `.sr-rowinfo`, tsx:177-181); the proof keeps `.sr-deckcount` under the Explorer. P2 could show `.sr-rowinfo` in both branches.
