# Res Arcana («جادوی کهن») v2: BGA layout on the live page (CP3, prepared offline 2026-11-28; live run done 2026-11-29)

**Rule 2 (owner, 2026-11-27): exactly like BGA.**
- The page scrolls.
- No component scrolls inside itself; the log feed is the only exception.
- Nothing is shrunk to fit one screen.
- Cards are at least BGA's size.
- There is one merged top bar.

**Sources**
- **Design target:** [«میز بازی‌ها: گروه‌ها ۲» › 26. جادوی کهن (گروه د۲)](https://claude.ai/artifact/V1bByScrS1HonALjhJMk6Q#page-res-arcana), built by `group-d2-v2/tools/games/res-arcana.js` (CP1 and CP2 passed).
- **Zones:** `../../frames/group-d2/bga-zones.md`, CP2 row «Res Arcana».
- **BGA reference:** «ref/bga-capture/res-arcana/» (فایل کارگاه طراحی؛ در این زیپ نیست) (table 954519309): fixed full-width bands that wrap.

**Live table:** the tutorial `/tables/63a1e81d-396d-4b3e-a507-593bb0782b5b`, as Metiow in the owner's Chrome.
- Tutorials render in `GameView` without the BGA shell variant (`Table.tsx:701`). Real tables use `FrameView`; decided: option A, see `../../frames/group-d2/SHELL-6.1.md` and §6.1 SH6.
- **Step 0:** play «جام زندگی» (`rules.ts:139-157`, steps `:271-277`). Learner: «جادوگر آتش» on the table, hand of 3, 5 gold / 1 life / 1 calm, 7 VP of 10. Rival: «کاهن سایه» on the table, 3 in hand, 7 VP. Shelf: every place of power (`rules.ts:136`) + 2 monuments.

## 1. Files
| file | what |
| --- | --- |
| `fit-proof.css` | the game part, scoped to `html.fp-res-arcana`. It is added after the shared shell part, `../../frames/gd-shell.css` (rail 240, merged top bar, tutorial card collapsed, rail sticky only when it fits, hover portal, phone tabs). |
| `config.js` | the table path; the board (`.ra-hand`: the shelf is about 870 px tall at 390, taller than the screen), cards and zones the runner must find (a run that finds none FAILS); hover sources; phone tabs |
| `fit-proof.css` | the pastes for the live run, each 3 KB or less (11 chunks). `00-ORDER.md` gives the order: TM's generic audit, harness and place chunks 01–08b, then `20-…30-…` from this folder. Built by `group-d2-v2/tools/chunk.js res-arcana`, which syntax-checks every chunk. |
| `data/` | the live measurements (written at the Chrome turn) |

Lint: `node group-d2-v2/tools/lint.js res-arcana` finds all 44 classes used by the proof in the live code (0 missing); game selectors grepped against the tutorial branch.

## 2. Zone table (BGA → ours on the live DOM)
| | BGA (capture) | ours, live DOM | how (proof) | code (§6.2) |
| --- | --- | --- | --- | --- |
| A | top bar + instruction line | `.tbl-top` sticky, with `.tbl-dock` laid over the game bar's middle | shell CSS + `--fp-bar-*` measured by JS | SH1, SH5 |
| B | opponent band (played 126×176) | `li.ra-rival`: head column 150 (name, VP, essences, hand) \| table cards 140×196 | grid on `.ra-rival`; rival `sm` plates zoomed to 140 | P1, P2 |
| C | market band (items 100×140, monuments 126×176, places 150×211) | `section.ra-shelf`: places 160×224, monuments 140×196, «بناهای دیگر» count | CSS | P1, P3 |
| D | own band | `section.ra-me`: head column (name, «N از ۱۰», essences 24×28) \| table cards 140×196 | grid on `.ra-me` | P1, P2 |
| E | hand row | `.ra-hand` (inside `.ra-me`) on felt, plates 140×196 with «بازی» / «دور انداختن»; pass button under it | CSS | P1 |
| F | rail 240 + log | `.tbl-rail` 240; `.tbl-moves` is the only feed | shell | SH3, SH4 |
| hover | – | plate preview: a clone of the hovered plate at 330 in a portal on `<body>` (action buttons left out), `--z-pop`, `bgvPlaceLayer` + `translate: none` + `__fixLeft` | shared JS + CSS zoom | P5 |
| tabs | BGA mobile: bands stacked | «بازار و حریف‌ها \| میز و دست من \| بازیکنان» (market first), tab bar sticky with the game bar | shared JS + CSS | SH9, SH13–SH15 |

## 3. Measurements
**Live run 2026-11-29 (Claude in Chrome, Metiow, the tutorial table): after the proof, rule 2 PASSES at 2560×1215, 1920×1080 and 1440×900 and in every 768 and 390 tab.** Raw lines, with every fix made during the run, are in `data/live-2026-11-29.txt`:

```
# Res Arcana, live CP3 run 2026-11-29 (tutorial /tables/63a1e81d-...). Columns as in ticket-to-ride/data. BGA (fixed): played 126x176, places 150x211, monuments 126x176.
before-2560 / 1920 / 1440 | places 5@102x86, monuments 2@102x86, my table 1@102x86, hand 3@102x86, rival 74x33 | rail 296 | FAIL boardWhole (and all < BGA)
after-2560x1215 | page 1275 | places 5@160x224, monuments 2@140x196, my table 140x196, hand 3@140x196, rival 140x196 | rail 240 sticky | pop inline-end, translate none, on body | inner 0 | PASS
after-1920x1080 | page 1275 | same sizes | rail 240 sticky | pop inline-end | inner 0 | PASS
after-1440x900  | page 1487 | same sizes (bands wrap) | rail 240 sticky | pop inline-end | inner 0 | PASS
after-768x1024 [بازار و حریف‌ها] places 160x224, monuments 140x196, rival 140x196 / [میز و دست من] table + hand 140x196 / [بازیکنان] | tabs visible | inner 0 | PASS x3
after-390x844 [بازار و حریف‌ها] places 150x210, monuments 126x176, rival 126x176 / [میز و دست من] table + hand 126x176 / [بازیکنان] | tabs visible | inner 0 | PASS x3
# plates are text cards enlarged with CSS zoom in the proof (code: real sizes, REPORT P1); no magic-item cards exist in the engine
```

Runner checks per run:
- no inner scroll (log excluded);
- the board whole once scrolled to and not covered;
- no covered controls, no clipped text, no overlap, no sideways overflow;
- hover layer on top;
- nothing off the board;
- configured cards and zones found.

Animations are paused while measuring (resting layout). The «before» runs show the live site today.

**Before (v1 phase-A measures, «workers/group-d2/games/res-arcana/REPORT.md» (فایل کارگاه طراحی؛ در این زیپ نیست), and the inventory):**
- Plates are 102 px wide (`6.4rem`), rivals' 74 px: below BGA's 126×176. Essence gems 18 px with 10 px numbers.
- The content is 626 px tall at every desktop width.
- The rail is 296 px; the tutorial card is a row in the dock.

## 4. Images
The live screenshots time out in the extension (TM, Gaia), so the visual target is [«میز بازی‌ها: گروه‌ها ۲» › 26. جادوی کهن (گروه د۲)](https://claude.ai/artifact/V1bByScrS1HonALjhJMk6Q#page-res-arcana) plus the tab sheets.

## 5. What the proof can't do in CSS (code only)
- The merged bar as one DOM row: the proof overlays `.tbl-dock` with `position: fixed`.
- The hover preview as a real component: the proof clones the plate.
- Cards are text plates (RULES E1: the engine's cards are not the printed ones). The proof enlarges them with CSS `zoom` so text grows with the plate; the code sets real sizes and font sizes (P1).
- The artboard's magic-item row («اشیای جادویی آزاد», 110×154) has no live DOM: the engine has no item cards. Nothing to map.
- The hand is inside `.ra-me`, not its own band; the proof gives it the felt background.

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

### 6.2 Code changes, file:line (`games/res-arcana/src/`)
| # | file:line | today | change |
| --- | --- | --- | --- |
| P1 | `renderer.css:17` (`.ra-card--md{6.4rem}`), `:18` (`--sm{4.6rem}`), `:19-26` (text .5–.68rem, gems .85rem), `:55` (≤480), `renderer.tsx:103` (rivals `ArcCard size="sm"`) | plates 102 / 74 px, text below 11 px | played, hand, monuments and rivals' cards 140×196; places 160×224 (`.ra-k--place`); ≤600 126×176 / 150×211; name 14 px, rows 11 px, gems 20 px; rivals at `md` |
| P2 | `renderer.css:28-32` (`.ra-rival`, centred heads), `:44` (`.ra-me{justify-items:center}`), `renderer.tsx:99-106`, `:120-153` | heads centred above the cards | ≥900: band = head column 150 (stacked) \| cards, gap 14; hand row on felt |
| P3 | `renderer.css:38-40` (`.ra-shelf` centred, gap .35rem), `renderer.tsx:108-118` (label h3 framed only, :109) | places and monuments mixed in one centred row | grouped places \| monuments with their labels in both branches; gap 16/14; count 13 px |
| P4 | `renderer.css:36` (`.is-tapped{transform:rotate(-8deg)}`) | a tapped card turns over its neighbours | no overlap: the slot turns 90° inside a 196×140 box (artboard `.ra2-tap`), or stays upright, dimmed, with «استفاده شد» (the proof does the latter) |
| P5 | `renderer.css:43` (`.ra-pick.is-can:hover` lift only) | no preview | hover/focus on any plate shows it at 330 in a portal on `<body>` (`createPortal`, `position: fixed`, `--z-pop`), placed with `bgvPlaceLayer`; reset `translate`/`transform`; re-place on ResizeObserver |
| P6 | `renderer.tsx:96` (`TurnIndicator` when `!framed`) | repeats the shell's status | hidden (shell CSS); `p.ra-round` (:97) kept, the bar does not show the round |

## 7. Open
1. Live run: done 2026-11-29 (§3).
2. `p.ra-round` stays above the rivals; it could move into the merged bar with SH1.
