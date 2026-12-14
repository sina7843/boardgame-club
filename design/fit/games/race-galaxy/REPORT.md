# Race for the Galaxy («رقابت کهکشانی») v2: BGA layout on the live page (CP3, prepared offline 2026-11-28; live run done 2026-11-29)

**Rule 2 (owner, 2026-11-27): exactly like BGA.**
- The page scrolls.
- No component scrolls inside itself; the log feed is the only exception.
- Nothing is shrunk to fit one screen.
- Cards are at least BGA's size.
- There is one merged top bar.

**Sources**
- **Design target:** [«میز بازی‌ها: گروه‌ها ۲» › 27. رقابت کهکشانی (گروه د۲)](https://claude.ai/artifact/V1bByScrS1HonALjhJMk6Q#page-race-galaxy) (CP1 and CP2 passed), built by `group-d2-v2/tools/games/race-galaxy.js`.
- **Zones:** `../../frames/group-d2/bga-zones.md`, CP2 row «Race for the Galaxy».
- **BGA reference:** «ref/bga-capture/race-galaxy/» (فایل کارگاه طراحی؛ در این زیپ نیست) (table 954519641).

**Live table:** the tutorial `/tables/757a4a47-0a29-42fd-821b-3ee24369cba6`, as Metiow in the owner's Chrome.
- Tutorials render in `GameView` without the BGA shell variant (`Table.tsx:701`). Real tables use `FrameView`; decided: option A, see `../../frames/group-d2/SHELL-6.1.md` and §6.1 SH6.
- **Step 0:** late game; the learner has 9 worlds out and 5 cards in hand, and needs 3 more tableau cards. Step 0 is «توسعه»: stage `select`, the 5 `.rg-phase` buttons are live (`rules.ts:41-47`, `:180`, `:308-312`). There is no drawn/keep panel yet; the hand and both tableaus are visible.

## 1. Files
| file | what |
| --- | --- |
| `fit-proof.css` | the game part, scoped to `html.fp-race-galaxy`. It is added after the shared shell part, `../../frames/gd-shell.css` (rail 240, merged top bar, tutorial card collapsed, rail sticky only when it fits, hover portal, phone tabs). |
| `config.js` | the table path; the board, cards and zones the runner must find (a run that finds none FAILS); hover sources; phone tabs |
| `fit-proof.css` | the pastes for the live run, each 3 KB or less. `00-ORDER.md` gives the order: TM's generic audit, harness and place chunks 01–08b, then `20-…30-…` from this folder. Built by `group-d2-v2/tools/chunk.js race-galaxy`, which syntax-checks every chunk. |
| `data/` | the live measurements (written at the Chrome turn) |

Lint: `node group-d2-v2/tools/lint.js race-galaxy` finds all 39 classes used by the proof in the live code (0 missing). Each game class was also checked by hand against the JSX, because the lint regex matches substrings and skips `is-*` (`.is-me` is set at `renderer.tsx:133`).

## 2. Zone table (BGA → ours on the live DOM)
| | BGA (capture) | ours, live DOM | how (proof) | code (§6.2) |
| --- | --- | --- | --- | --- |
| A | top bar + instruction line | `.tbl-top` sticky, with `.tbl-dock` (status + clock + tutorial buttons) laid over the game bar's middle | shell CSS + `--fp-bar-*` measured by JS | SH1, SH5 |
| B | phase strip on top | `.rg-info` (round, VP pool, deck) then `section.rg-phases` as a wrapping strip of phase buttons (≥ 150 wide, icon 35 + title 14 + note 12) | CSS | P1 |
| C | (player view, derived) my hand | `section.rg-hand` under the strip, on felt; cards at the tableau size | grid `order` | P2 |
| D | one full-width tableau row per player; cards 112 / 155 / 197 at 1440 / 1920 / 2560 | `ul.rg-empires` after the hand (`order: 1`), own row first; each `li.rg-empire` = a 120 label column (name, VP, stats) + the cards; cards 158×222 (1920), 200×281 (≥2400), 120×168 (≤1599) | CSS `order` + flex row | P3 |
| E | – | card text (HTML cards; only one printed face, `renderer.tsx:33`) sized from the card width (name 9 %, tag 7.5 %, cost / VP 8 %) | CSS `calc(var(--cw) * …)` | P4 |
| F | rail 240 + log | `.tbl-rail` 240; `.tbl-moves` is the only feed | shell | SH3, SH4 |
| hover | – | card preview: a clone of the card's wrapper (`.rg-fly` / `.rg-pick`) in a portal on `<body>`, the card redrawn at 300 | shared JS + one CSS line | P5 |
| tabs | – | «مرحله و دست \| میزها \| بازیکنان», tab bar sticky with the game bar; cards 158 (112 at ≤600), centred | shared JS + CSS | SH9, SH13–SH15 |

## 3. Measurements
**Live run 2026-11-29 (Claude in Chrome, Metiow, the tutorial table): after the proof, rule 2 PASSES at 2560×1215, 1920×1080 and 1440×900 and in every 768 and 390 tab.** Raw lines, with every fix made during the run, are in `data/live-2026-11-29.txt`:

```
# Race for the Galaxy, live CP3 run 2026-11-29 (tutorial /tables/757a4a47-...). Columns as in ticket-to-ride/data. BGA tableau cards 197 / 155 / 112 wide at 2560 / 1920 / 1440.
before-2560 / 1920 / 1440 | hand 5@80x90, tableau 10@59x41 | rail 296 | FAIL boardWhole (and cards < BGA)
after-2560x1215 | page 1215 | hand 5@200x281, tableau 10@200x281 (BGA 197x280), phases 5@430x56 | rail 240 sticky | pop inline-end, translate none, on body | inner 0 | PASS
after-1920x1080 | page 1287 | hand 5@158x222, tableau 10@158x222 (BGA 155x220) | rail 240 sticky | pop inline-end | inner 0 | PASS
after-1440x900  | page 1088 | hand 5@120x168, tableau 10@120x168 (BGA 112x160) | rail 240 sticky | pop inline-end | inner 0 | PASS
after-768x1024 [مرحله و دست] hand 158x222 / [میزها] tableau 158x222, my row whole / [بازیکنان] | tabs visible | inner 0 | PASS x3
after-390x844 [مرحله و دست] hand 112x157 / [میزها] tableau 112x157 / [بازیکنان] | tabs visible | inner 0 | PASS x3
# board = my tableau row (.rg-empire.is-me), checked whole at desktop; on phone the row wraps 2 per line at 112 (881 tall), so the whole-row check is desktop-only (config boardDesk). BGA's own phone page is 648 px wide (zoomed out), not comparable.
```

Runner checks per run:
- no inner scroll (log excluded);
- the board whole once scrolled to and not covered;
- no covered controls, no clipped text, no overlap, no sideways overflow;
- hover layer on top;
- nothing off the board;
- configured cards and zones found.

Animations are paused while measuring (resting layout). The «before» runs show the live site today.

**Before (from the inventory, «work/cp3/inventory.md» (فایل کارگاه طراحی؛ در این زیپ نیست) §6):**
- Hand cards are 80 px wide, tableau cards 59 px; card text is 0.45–0.6rem (7–10 px), unreadable, with no preview.
- The tableaus come before the hand; the phases are a 5-column grid.
- The rail is 296 px, and the tutorial card is a row in the dock.

## 4. Images
The live screenshots time out in the extension (TM, Gaia), so the visual target is [«میز بازی‌ها: گروه‌ها ۲» › 27. رقابت کهکشانی (گروه د۲)](https://claude.ai/artifact/V1bByScrS1HonALjhJMk6Q#page-race-galaxy) plus the tab sheets `cp2-race-galaxy-{768x1024,390x844}-tabs.png`.

## 5. What the proof can't do in CSS (code only)
- The merged bar as one DOM row: the proof overlays `.tbl-dock` with `position: fixed`.
- «گذاشتن …» and «صرف‌نظر» in the merged bar: in tutorials `DockSlot` renders inline, so they stay in `.rg-bar` under the hand.
- The hand's label column («دست شما، N کارت») and the seat colour edge on each row don't exist in the live DOM.
- Printed card faces: only one card has art; the rest are HTML cards scaled up. BGA shows card art (asset note).
- The artboard's seven phase cards: the engine has five (RULES E4/E7, `renderer.css:70-72` comment).
- The hover preview as a real component: the proof clones the card's wrapper.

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

### 6.2 Code changes, file:line (`games/race-galaxy/src/`)
| # | file:line | today | change |
| --- | --- | --- | --- |
| P1 | `renderer.tsx:111-127` (`.rg-phases`), `renderer.css:8-13` (`repeat(5,…)`, title 0.75rem, note 0.52rem), `:63` (note hidden ≤480), `:68` | 5-column grid of small phase cards | a wrapping strip: buttons ≥ 150 wide (any width on phone), icon 35 beside title 14 / note 12; the note stays on phone |
| P2 | `renderer.tsx:150-175` (`.rg-hand`, last in the DOM), `renderer.css:53` | hand at the bottom, after every tableau | hand directly under the phase strip (JSX order: info, phases, drawn, hand, empires), on felt, cards left-aligned in reading order |
| P3 | `renderer.tsx:131-142` (`ul.rg-empires`, seat order), `renderer.css:21-28` (`.rg-empire` grid, head centred, `.rg-row` centred) | one centred block per player, own block in seat order | one row per player, own first: a 120 label column (name, VP, cards, military, chips, hand) + the cards in one wrapping row |
| P4 | `renderer.tsx:35-49` (`GalaxyCard`), `renderer.css:32-33` (`--md` 5rem, `--sm` 3.7rem), `:36`, `:39-40`, `:43-50` (text 0.45–0.6rem), `:94` | hand 80 px, tableau 59 px, text 7–10 px | one size for hand and tableau: 158×222 (1920), 200×281 (≥2400), 120×168 (≤1599), 158 / 112 on phone; text in proportion to the card width (name ≈ 14 px at 158) |
| P5 | `renderer.css:57` (hover lift only) | no preview | hover or focus on a hand or tableau card shows the card at 300 in a portal on `<body>` (`createPortal`, `position: fixed`, `--z-pop`), placed with `bgvPlaceLayer`; reset `translate` and `transform`; re-place on ResizeObserver |
| P6 | `renderer.tsx:108` (`TurnIndicator` when `!framed`) | repeats the shell's status | hidden (the merged bar carries the status) |

## 6.3 Assets delivered (owner's GPT batch, accepted by the leader 2026-11-29)
- **Delivered:** 28 text-free pictures `rg-c<id>.png` (246×345) for the card ids the pack lacked. Source: `GPT-ASSETS/OUT/race-galaxy/`.
- **Code item A1:** copy them into `games/race-galaxy/src/art/` with the same names. The renderer's HTML card frame (`.rg-card`) draws the name, cost and VP over or around the picture, so every card gets art. The artboards only use printed cards the pack already had, so no frame changed.

## 7. Open
1. Live run: done 2026-11-29 (§3).
2. `.rg` keeps its own space-art panel (`renderer.css:2-3`); the artboard puts the rows straight on the page. Visual only, not a zone change.
3. Cards are HTML except one printed face; the BGA-size floor is met by scaling the HTML card. Real card art is an asset decision.
