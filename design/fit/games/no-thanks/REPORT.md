# No Thanks! («نه مرسی») v2: BGA layout on the live page (CP3, prepared offline 2026-11-29; live run pending)

**Rule 2 (owner, 2026-11-27): exactly like BGA.**
- The page scrolls.
- No component scrolls inside itself; the log feed is the only exception.
- Nothing is shrunk to fit one screen.
- Cards are at least BGA's size.
- There is one merged top bar.

**Sources**
- **Design target:** [«میز بازی‌ها: گروه‌ها ۲» › 8. نه مرسی (گروه ج۱)](https://claude.ai/artifact/V1bByScrS1HonALjhJMk6Q#page-no-thanks) (CP1 and CP2 passed), built by `group-c1-v2/tools/games/no-thanks.js`.
- **Zones:** `../../frames/group-c1/bga-zones.md`, CP2 row «No Thanks!».
- **BGA reference (substitute):** No Thanks! is on BGA, but no live table was found during the capture scans. The reference is **For Sale**, «ref/bga-capture/for-sale/» (فایل کارگاه طراحی؛ در این زیپ نیست) (table 954599466): a central offer band with the deck block, and one box per player, 3 per row; card heights fixed, widths following the column.

**Live table:** the tutorial `/tables/b826e290-5c3f-46ea-9dfb-99872b668a5e` (2 seats), as Metiow in the owner's Chrome.
- Tutorials render in `GameView` without the BGA shell variant (`Table.tsx:701`), and with no `FrameKindHost` (it is only in `FrameView`, `Table.tsx:1076`), so the renderer takes its `!framed` branch. Real tables use `FrameView`; decided: option A, see «workers/group-d2-v2/cp3/SHELL-6.1.md» (فایل کارگاه طراحی؛ در این زیپ نیست) and §6.1 SH6.
- **Step 0:** the end of the game, 3 cards left (`rules.ts:121-126`). Card 21 is up with 3 chips on it; the learner must take it («برمی‌دارم», `rules.ts:201`).
  - Visible: the deck (2 cards), card 21 with its chips, the two buttons, the own box (20 and 22, 17 chips) and the opponent's box (6, 7 and 15; chips «؟»).

## 1. Files
| file | what |
| --- | --- |
| `fit-proof.css` | the game part, scoped to `html.fp-no-thanks`. It is added after the shared shell part, `../../frames/gd-shell.css` (rail 240, merged top bar, tutorial card collapsed at the foot of the rail, rail sticky only when it fits, hover portal, phone tabs). |
| `config.js` | the table path; the board, cards and zones the runner must find (a run that finds none FAILS); hover sources; phone tabs |
| `fit-proof.css` | the pastes for the live run, each 3 KB or less. `00-ORDER.md` gives the order: TM's generic audit, harness and place chunks 01–08b, then `20-…29-…` from this folder. Built by `group-c1-v2/tools/chunk.js no-thanks`, which syntax-checks every chunk. |
| `data/` | the live measurements (written at the Chrome turn) |

Lint: `node group-c1-v2/tools/lint.js no-thanks` finds all 36 classes used by the proof in the live code (0 missing). The board, card, zone and tab selectors were also checked by hand against the renderer's `!framed` branch at step 0.

## 2. Zone table (For Sale's BGA zones → No Thanks on the live DOM)
| | BGA (For Sale) | ours, live DOM | how (proof) | code (§6.2) |
| --- | --- | --- | --- | --- |
| A | top bar + instruction line | `.tbl-top` sticky, with `.tbl-dock` (status + clock + tutorial buttons) laid over the game bar's middle | shell CSS + `--fp-bar-*` measured by JS | SH1, SH5 |
| B | offer band (cards 100×155) | `.nt__middle`: the card up for grabs at 150×228 with its chip pile | CSS | N1 |
| C | deck block (100×155, «×25») | `.nt-deck` at 102×155 with the count under it, beside the card | CSS | N1 |
| D | one box per player, 3 per row | `ul.nt__players`, 3 columns; each `li.nt-pl`: name, chips («؟» for others), its cards in runs at 102×155, every card free | CSS (run overlap removed) | N2, N3 |
| E | rail 240 + log | `.tbl-rail` 240; `.tbl-moves` is the only feed; `.nt__last` hidden (it repeats the log) | shell + CSS | SH3, SH4, N5 |
| hover | – | card preview: a clone of the card up for grabs or a run card in a portal on `<body>`, 240 px | shared JS + one CSS rule for the clone's size | N6 |
| tabs | BGA mobile: the bands scaled | «میز \| بازیکنان» (two tabs, as on the artboard), tab bar sticky with the game bar; «میز» = the card, the buttons and the boxes one per row | shared JS + CSS | SH9, SH13–SH15 |

## 3. Measurements
**Pending the Chrome turn.** Expected after the proof at step 0 (card sizes from the CP2 artboards, `../../frames/group-c1/bga-zones.md` CP2 table):

| size | card up for grabs | run cards | deck | boxes |
| --- | --- | --- | --- | --- |
| 2560×1215, 1920×1080, 1440×900 | 150×228 | 5 @ 102×155 (For Sale 100×155) | 102×155 | 2 of 3 columns (2 seats) |
| 768×1024 and 390×844 tabs | 150×228 | 102×155 | 102×155 | one per row |

Page heights from CP2 don't carry over: the mock has 5 seats, and step 0 has 2.

Runner checks per run:
- no inner scroll (log excluded);
- the board (`.nt__middle`) whole once scrolled to and not covered;
- no covered controls, no clipped text, no overlap, no sideways overflow;
- hover layer on top;
- nothing off the board;
- configured cards and zones found.

**Before (v1 phase A, 2026-11-26, «workers/group-c1/data/before.txt» (فایل کارگاه طراحی؛ در این زیپ نیست) and «workers/group-c1/games/no-thanks/REPORT.md» (فایل کارگاه طراحی؛ در این زیپ نیست)):**
- Measured at 2560×1440, 1920×1080, 1440×900, 768×1024 and 390×844 (not 2560×1215).
- v1's largest measured card is 74 px wide (the deck, `4.6rem`). By CSS the card up for grabs is 144×200 (`9rem × 12.5rem`), and run cards are 35×48 (`2.2rem × 3rem`), overlapped by 14 px: smaller than the reference's 100×155.
- Page scroll: 0 / 0 / 55 px at 2560 / 1920 / 1440, 131 at 768.
- The rail is 296 px, and the tutorial card is a row in the dock.

## 4. Images
The live screenshots time out in the extension (TM, Gaia), so the visual target is [«میز بازی‌ها: گروه‌ها ۲» › 8. نه مرسی (گروه ج۱)](https://claude.ai/artifact/V1bByScrS1HonALjhJMk6Q#page-no-thanks) plus the tab sheets `cp2-no-thanks-{768x1024,390x844}-tabs.png`.

## 5. What the proof can't do in CSS (code only)
- The merged bar as one DOM row: the proof overlays `.tbl-dock` with `position: fixed`.
- «برمی‌دارم» and «نه، مرسی!» in the merged bar. In tutorials `DockSlotHost` is null (`Table.tsx:744`), so they stay inline in `.nt__actions` (`renderer.tsx:84`).
- Run cards as card art: most run cards have no picture file and are drawn as coloured number tiles (`renderer.tsx:102`); CSS can only size them (N4).
- The offer text beside the card (artboard: «۲۱ با ۳ ژتون …»): not in the DOM.
- The hover preview as a real component: the proof clones the card.

## 6. Code changes
### 6.1 Shell, shared by groups C and D (CODE-CHANGES v2 SH numbers; GLOBAL-SPEC v3)
| # | file:line | today | change |
| --- | --- | --- | --- |
| **SH6 + option A** (leader, 2026-11-29) | `apps/web/src/pages/Table.tsx:1482-1484` (`!t.isTutorial`, `FrameView` at `:1484`), `:701` (`GameView` classes), `apps/web/src/games/renderers.tsx:155` | real group C tables use `FrameView` (`table.css:246`: fixed, `overflow: hidden`, no page scroll); tutorials use plain `GameView` | add this game's bundle ref to a `BGA_LAYOUT` set (beside, not inside, `CONFIRMS_IN_RENDERER`). Real and tutorial tables both render through `GameView` with `tbl-screen--bga tbl-screen--<game>`; drop the `!t.isTutorial` branch. One frame for tutorial and real game, page scroll allowed («workers/group-d2-v2/cp3/SHELL-6.1.md» (فایل کارگاه طراحی؛ در این زیپ نیست)). |
| SH1 + SH2 | `Table.tsx:702-718` (`GameBar`), `:760-774` (`ActionDock`) | the dock (status, clock, tutorial buttons) is a row under the felt | one merged top bar: the status, clock and tutorial buttons go into the game bar (`BarSlot`); `.tbl-top` sticky. The proof lays `.tbl-dock` over the bar's free middle. |
| SH5 | `Table.tsx:760-774` (`.tbl-tutorial` in the dock) | the tutorial card is a full-width row under the table | foot of the rail, under the player cards; collapsed to title + «بیشتر ▾». When open, capped at `min(33dvh, free space)` and only its text scrolls (`data-scroll-ok`). The proof appends it to `.tbl-rail`, order 9. |
| SH3 + SH4 + SH11 | `packages/ui/src/bgv/tokens.css:355` (`--rail-w:296px`), `apps/web/src/styles/table.css:29-30`, `bundle.css:432` | rail 296; it scrolls inside itself; names are cut by an ellipsis | rail 240; `overflow: visible`, only `.tbl-moves` is a feed; sticky only when the whole rail fits (a measured class); names wrap |
| SH7 + SH8 | the renderer's card hover (a lift only, no preview) | no preview | the preview goes in a portal on `<body>`: `position: fixed`, `--z-pop`, placed by `bgvPlaceLayer`. Reset `translate`/`transform`; `__fixLeft` handles the RTL scrollbar; re-place on ResizeObserver and image load. |
| SH9 + SH10 + SH13–SH15 | `.bgv-app__main` / `bundle.css:345` gutters, `table.css:94` grid rows, `bundle.css:786-791` (phone) | wide gutters; the table is stretched to the window height; on phone the rail strip scrolls sideways and there are no tabs | gutters 8 + 4 on phone; grid rows `gamebar auto 1fr`; phone and tablet = the game bar and a tab bar as one sticky header, player cards wrap, the game title wraps (GLOBAL-SPEC v3 §5). Per-game tab list: `config.js`. |
| **SH16** tutorial tab (leader, CP3 2026-11-29; shared with D2's Ticket to Ride) | the phone/tablet tab bar (`config.js` tabs, shell) | on phone and tablet the first tab opens | when it is the learner's move in a tutorial, open the tab that holds the expected action (and move to it on each new step) |

### 6.2 Code changes, file:line (`games/no-thanks/src/`)
| # | file:line | today | change |
| --- | --- | --- | --- |
| N1 | `renderer.css:13` (`.nt-card--big` 9rem × 12.5rem), `:17` (`.nt-card--empty`), `:5` (`.nt-deck` 4.6rem × 6.6rem) | the card up for grabs 144×200, the deck 74×106 | the card up for grabs 150×228 and the deck 102×155 (aspect 118/179), side by side in the offer band |
| N2 | `renderer.css:26` (`.nt__players` auto-fit 16rem) | boxes as many per row as fit | one box per player, 3 per row on desktop (For Sale), one per row on phone |
| N3 | `renderer.css:40` (`.nt-card--small` 2.2rem × 3rem), `:39` (run overlap `-0.9rem`) | run cards 35×48, overlapped | run cards 102×155, each free (gap 6, runs 18 apart) |
| N4 | `renderer.tsx:102` (run card: `gc(c)` picture if one exists, else a hue gradient with the number) | only 6, 25, 26 and 27 have picture files (`art/gc/`), so most run cards are coloured tiles | draw every card from the sprite `art/cards.webp`, as the card up for grabs already does (`cardArt`, `renderer.tsx:13`, `:63`) |
| N5 | `renderer.tsx:112` (`.nt__last` when `!framed`), `:49` (`TurnIndicator` when `!framed`) | repeat the shell's move log and status | removed once tutorials use the BGA frame |
| N6 | – (no hover handler on `.nt-card`) | no preview | hover or focus on the card up for grabs or a run card shows a 240 px preview in a portal on `<body>` (`createPortal`, `position: fixed`, `--z-pop`), placed with `bgvPlaceLayer`; reset `translate` and `transform`; re-place on ResizeObserver |
| N7 | `renderer.tsx:62-71` (the card with its chips only) | no line about the offer | the artboard's offer text beside the card («۲۱ با ۳ ژتون»: what taking or refusing means), optional |

### 6.3 Assets delivered (owner's second GPT batch, 2026-11-29; `E:/AI/Claude/bgv-layout/GPT-ASSETS/OUT/no-thanks/`, naming in «OUT/SOURCES.md» (فایل کارگاه طراحی؛ در این زیپ نیست))
- **Delivered:** nothing in this batch: the sprite already covers every card.

## 7. Open
1. **Run cards' art** (N4): the proof only sizes them. On the live page most of them show as coloured number tiles until the renderer draws them from the sprite.
2. With 2 seats the box row uses 2 of its 3 columns; the third stays empty, as For Sale's last row does.
