# fit-shell (H0): verdict

**Shell: done. Per-game 9/9: not yet — expected; each failure belongs to the game's own H stage.**

Run: `FIT_GAMES=<slug> pnpm exec playwright test e2e/fit.spec.ts --project=desktop-1440 -g "six sizes"`, branch `fit/H0-shell`, local dev stack, tutorial tables (the spec's `tables()` helper). Raw rows: `report.json` (54 rows) and `report-<slug>.json`; logs `run-<slug>.log`; screenshots `<slug>/`.

## What H0 delivers (GLOBAL-SPEC v3.2 §1 shell rows)
| Row | Where | State |
|---|---|---|
| SH1/SH2 BarSlot, one sticky bar 56–64, slim bar < 1800 | `packages/ui/src/dock.tsx` (`BarSlot`, `BarSlotHost`, `useInBar`), `Table.tsx` GameView `.tbl-barslot` | done; renderers adopt in H1–H5 |
| SH3/SH4 rail 240 (brass 260, blood-rage 300 ≥ 1800), sticky only when it fits | `table.css` BGA section, `useRailFit` | done |
| SH5 tutorial card at rail foot, collapsed, text `data-scroll-ok` | `TutorialCard` in `Table.tsx` | done |
| SH6/S23 `BGA_LAYOUT`; tutorial in the real frame | `apps/web/src/games/renderers.tsx`, `Table.tsx` routing | done for the five heavy games; groups join in G1–G6 |
| SH7/SH8/SH13 `HoverLayer` (portal, `--z-pop`, RTL fix), `useIsPhone` (899), `useDockHeight` | `packages/ui/src/layer.tsx` | built; no renderer uses it yet (H1–H5) |
| SH9/SH10/SH14/SH18 gutters 0, gap 8, page scroll, phone rail wrap + dock space | `table.css` | done |
| SH11/SH12 names wrap, log name on its own line | `table.css` | done |
| SH16/SH19 | renderer-level | in each H stage |
| SH17 `scrollbar-gutter` | — | awaits leader approval (GLOBAL-SPEC §9) |

## Results (checks passed of 9, tutorial table)
| Game | 2560×1215 | 2560×1440 | 1920×1080 | 1440×900 | 768×1024 (tabs) | 390×844 (tabs) |
|---|---|---|---|---|---|---|
| terraforming-mars | 6 | 6 | 6 | 6 | 9,9,8,8,8 | 9,8,6,6,6 |
| blood-rage | 9 | 9 | 9 | 9 | 9 | 9,8,8,8 |
| ark-nova | 7 | 7 | 7 | 7 | 7,6,7 | 7,6,7 |
| gaia-project | 4 | 4 | 4 | 4 | 7 | 3,7,6,7 |
| brass | 8 | 8 | 8 | 7 | 9,8,9,8 | 8,7,8,7 |

## Failures → owner row (CODE-CHANGES §2)
| Game | Failing checks | Cause | Row / stage |
|---|---|---|---|
| terraforming-mars | boardWhole, noOverlap, hoverOnTop (desktop); boardWhole, noCovered, noHorizontal (phone) | action bar still in renderer, `.tm-zoom` z-index 6 child of card, board 100% wide, phone HQ grid | C1, C2, C6, C9 — H1 |
| blood-rage | boardWhole (phone tabs 2–4) | board taller than phone viewport | H2 rows |
| ark-nova | boardWhole, noOverlap (all); noHorizontal, noZoneScroll (tablet/phone) | renderer's fixed widths and inner scroller | H3 rows |
| gaia-project | boardWhole, boardNoScroll, noOffBoard, noZoneScroll, hoverOnTop (desktop); noClipped, noHorizontal (phone) | board in its own scroller, tooltips not portaled | H4 rows |
| brass | boardWhole (desktop), noOverlap (1440), noClipped (phone) | board height and phone card widths | H5 rows |

No failure points at the shell (bar, rail, tutorial card, gaps): the shell zones themselves pass noCovered/noClipped/noHorizontal at every size where the game's own renderer allows it (blood-rage 9/9 desktop).

## Spec fixes in this PR (`e2e/fit.spec.ts`, the handoff copy did not run)
- viewport passed as `{width,height}`;
- `origin` header on tutorial/bot/zoom POSTs (API origin guard → 403, empty report);
- lazy images: wait capped at 5 s;
- only visible tabs are clicked, click timeout 10 s (a hidden tab strip hung the run 30 min).
