# The Crew: Mission Deep Sea («کرو: اعماق دریا») v2: BGA layout on the live page (CP3, prepared offline 2026-11-29; live run pending)

**Rule 2 (owner, 2026-11-27): exactly like BGA.**
- The page scrolls.
- No component scrolls inside itself; the log feed is the only exception.
- Nothing is shrunk to fit one screen.
- Cards are at least BGA's size.
- There is one merged top bar.

**Sources**
- **Design target:** [«میز بازی‌ها: گروه‌ها ۲» › 10. کرو: اعماق دریا (گروه ج۱)](https://claude.ai/artifact/V1bByScrS1HonALjhJMk6Q#page-crew-deep-sea) (CP1 and CP2 passed), built by `group-c1-v2/tools/games/crew-deep-sea.js`.
- **Zones:** `../../frames/group-c1/bga-zones.md`, CP2 row «The Crew: Deep Sea», and open point 3 (own hand under the table).
- **BGA reference:** «ref/bga-capture/crew-deep-sea/» (فایل کارگاه طراحی؛ در این زیپ نیست) (table 954509407, 4 players; trick numbers from the in-trick pass in `NOTES.md`).

**Live table:** the tutorial `/tables/e6cefc83-7334-4eb3-87df-ede095cb0daf` (2 seats), as Metiow in the owner's Chrome.
- Tutorials render in `GameView` without the BGA shell variant (`Table.tsx:701`). Real tables use `FrameView`; decided: option A, see `../../frames/group-d2/SHELL-6.1.md` and §6.1 SH6.
- **The renderer is shared.** `games/crew-deep-sea/src/renderer.tsx:4` imports `CrewTable` from `@bg/game-the-crew`, so every class and line in §6.2 lives in `games/the-crew/src/` (also used by The Crew: Planet Nine, `the-crew/src/renderer.tsx:168-170`).
- **Step 0:** task draft (`crew-deep-sea/src/rules.ts:96-107`). Three open tasks: «دست‌کم یک ۹ ببرید» (no art, a text label), «دقیقاً ۱ دست ببرید» and «دست آخر را ببرید» (task art). The learner is commander and is asked to take the nine task (`rules.ts:113`). The trick is empty («اول وظیفه‌ها پخش می‌شوند»). The learner's hand is p9, g2, b8, r4: none of these has delivered art, so all four are sprite cards (`crew-deep-sea/src/renderer.tsx:27`).

## 1. Files
| file | what |
| --- | --- |
| `fit-proof.css` | the game part, scoped to `html.fp-crew-deep-sea`. It is added after the shared shell part, `../../frames/gd-shell.css` (rail 240, merged top bar, tutorial card collapsed at the foot of the rail, rail sticky only when it fits, hover portal, phone tabs). |
| `config.js` | the table path; the board, cards and zones the runner must find (a run that finds none FAILS); hover sources; phone tabs |
| `lint.js` | a copy of `group-c1-v2/tools/lint.js` that also scans `games/the-crew/src` (and resolves its root two levels up). The shared lint scans only `games/crew-deep-sea/src`, so it reports the 25 `cw-*` classes as missing. |
| `fit-proof.css` | the pastes for the live run, each 3 KB or less. `00-ORDER.md` gives the order: TM's generic chunks 01–08b, then `20-…30-…` from this folder. Built by `group-c1-v2/tools/chunk.js crew-deep-sea`, which syntax-checks every chunk ("all chunks ok", 11 chunks). |
| `data/` | the live measurements (written at the Chrome turn) |

Lint: `node lint.js crew-deep-sea` (this folder's copy) finds all 45 classes used by the proof in the live code (0 missing). Each game class was also checked by hand against the `!framed` JSX at step 0.

## 2. Zone table (BGA → ours on the live DOM)
| | BGA (capture) | ours, live DOM | how (proof) | code (§6.2) |
| --- | --- | --- | --- | --- |
| A | top bar + instruction line | `.tbl-top` sticky, with `.tbl-dock` (status + clock + tutorial buttons) laid over the game bar's middle | shell CSS + `--fp-bar-*` measured by JS | SH1, SH5 |
| B | mission strip (50) | not rendered; the draft pool `section.cw-tasks` sits in its place as a dark strip | – | K1 |
| C | tasks in each owner's row (the capture shows no draft step) | `section.cw-tasks`: one common strip on top (our choice for the draft step), task cards 86×135 (the text task drawn as an 86×135 dashed card) | CSS | K2 |
| D | player rows in the corners, 402×147 | `li.cw-mate` rows, at least 402 wide: the rival's top-left above the mat, your own bottom-left under it; name, cards in hand, tricks won, communication card (64) or radio token (34) | `ul.cw-crew{display:contents}`, grid order | K3 |
| E | trick mat 422×300, cards 86×134 | `section.cw-trick` as a dark mat, at least 422×200, cards 96×151 | CSS | K4 |
| F | own hand (player only) | `section.cw-me` under the table: 96×151, 10 px apart, wrapping; no overlap | CSS order | K5 |
| G | played-cards grid | not rendered | – | K6 |
| H | rail 240 + log | `.tbl-rail` 240; `.tbl-moves` is the only feed | shell | SH3, SH4 |
| hover | – | task preview in a portal on `<body>`, 220 px (the task image, or the text task cloned whole). Cards get no preview: a cloned sprite card loses its picture outside `.cw--sea` | shared JS | K7 |
| tabs | BGA pans its 850 px design | «میز \| دست من \| بازیکنان», tab bar sticky with the game bar; rows and the mat span the column, cards keep 96×151 and wrap | shared JS + CSS | SH9, SH13–SH15 |

## 3. Measurements
**Pending the Chrome turn.** Expected after the proof (from the CP2 artboards and the CSS):

| what | 2560×1215 | 1920×1080 | 1440×900 | 768 tabs | 390 tabs |
| --- | --- | --- | --- | --- | --- |
| task cards | 86×135 | 86×135 | 86×135 | 86×135 | 86×135 |
| hand (4 sprite cards) | 96×151 | 96×151 | 96×151 | 96×151 | 96×151 |
| player rows | ≥402 wide | ≥402 | ≥402 | full width | full width |
| trick cards | none at step 0 (96×151 by CSS) | | | | |

- Rule 2 should PASS at every size: the renderer has no inner scroll, and the board (`.cw-trick`, 200 px tall at step 0) fits any screen.
- The artboards are 4 seats and the tutorial has 2, so only card sizes carry over, not page heights. The rows are shorter than BGA's 147 because the live rows carry no task cards or hand backs (K2, K3).

**Before (v1 phase A, «workers/group-c1/data/before.txt» (فایل کارگاه طراحی؛ در این زیپ نیست); v1 measured 2560×1440, not 2560×1215, with the game root tagged as the board):**
- The largest card is 56 px wide (task art) at every size; from the CSS, hand and trick cards are 46×66, against BGA's 86×134.
- The game is a 352×427 column filling 7 % of the stage at 2560 and 16 % at 1920.
- Page scroll is 0 / 0 / 24 px at 2560 / 1920 / 1440, and 467 px at 390.
- The rail is 296 px, and the tutorial card is a row in the dock.

## 4. Images
The visual target is [«میز بازی‌ها: گروه‌ها ۲» › 10. کرو: اعماق دریا (گروه ج۱)](https://claude.ai/artifact/V1bByScrS1HonALjhJMk6Q#page-crew-deep-sea) (BGA left, ours right) plus the tab sheets `cp2-crew-deep-sea-{768x1024,390x844}-tabs.png`.

## 5. What the proof can't do in CSS (code only)
- The merged bar as one DOM row: the proof overlays `.tbl-dock` with `position: fixed`.
- «ارتباط (یک بار)» in the merged bar: in tutorials `Dock` renders inline (`DockSlotHost` is null, `Table.tsx:744`).
- The mission strip and the played-cards grid: the renderer has neither (K1, K6), though the view carries `mission` and `won`.
- Tasks in their owners' rows and hand backs in the rows: the tasks are one common list (K2, K3).
- One fixed slot per seat on the trick mat: the live trick is a row in play order (K4).
- Card previews: the portal needs the sea theme or an image (K7).

## 6. Code changes
### 6.1 Shell (d2's CODE-CHANGES v2 SH numbers, the same items as group D; GLOBAL-SPEC v3)
| # | file:line | today | change |
| --- | --- | --- | --- |
| **SH6 + option A** (leader, 2026-11-29) | `apps/web/src/pages/Table.tsx:1482-1484` (`!t.isTutorial`, `FrameView` at `:1484`), `:701` (`GameView` classes), `apps/web/src/games/renderers.tsx:155` | real group C tables use `FrameView` (`renderers.tsx:176`, `GROUP_BCD`) (`table.css:246`: fixed, `overflow: hidden`, no page scroll); tutorials use plain `GameView` | add this game's bundle ref to a `BGA_LAYOUT` set (beside, not inside, `CONFIRMS_IN_RENDERER`). Real and tutorial tables both render through `GameView` with `tbl-screen--bga tbl-screen--<game>`; drop the `!t.isTutorial` branch. One frame for tutorial and real game, page scroll allowed (`../../frames/group-d2/SHELL-6.1.md`). |
| SH1 + SH2 | `Table.tsx:702-718` (`GameBar`), `:760-774` (`ActionDock`) | the dock (status, clock, tutorial buttons) is a row under the felt | one merged top bar: the status, clock and tutorial buttons go into the game bar (`BarSlot`); `.tbl-top` sticky. The proof lays `.tbl-dock` over the bar's free middle. |
| SH5 | `Table.tsx:760-774` (`.tbl-tutorial` in the dock) | the tutorial card is a full-width row under the table | foot of the rail, under the player cards; collapsed to title + «بیشتر ▾». When open, capped at `min(33dvh, free space)` and only its text scrolls (`data-scroll-ok`). The proof appends it to `.tbl-rail`, order 9. |
| SH3 + SH4 + SH11 | `packages/ui/src/bgv/tokens.css:355` (`--rail-w:296px`), `apps/web/src/styles/table.css:29-30`, `bundle.css:432` | rail 296; it scrolls inside itself; names are cut by an ellipsis | rail 240; `overflow: visible`, only `.tbl-moves` is a feed; sticky only when the whole rail fits (a measured class); names wrap |
| SH7 + SH8 | the renderer's card hover (a lift only, no preview) | no preview | the preview goes in a portal on `<body>`: `position: fixed`, `--z-pop`, placed by `bgvPlaceLayer`. Reset `translate`/`transform`; `__fixLeft` handles the RTL scrollbar; re-place on ResizeObserver and image load. |
| SH9 + SH10 + SH13–SH15 | `.bgv-app__main` / `bundle.css:345` gutters, `table.css:94` grid rows, `bundle.css:786-791` (phone) | wide gutters; the table is stretched to the window height; on phone the rail strip scrolls sideways and there are no tabs | gutters 8 + 4 on phone; grid rows `gamebar auto 1fr`; phone and tablet = the game bar and a tab bar as one sticky header, player cards wrap, the game title wraps (GLOBAL-SPEC v3 §5). Per-game tab list: `config.js`. |
| **SH16** tutorial tab (leader, CP3 2026-11-29; shared with D2's Ticket to Ride) | the phone/tablet tab bar (`config.js` tabs, shell) | on phone and tablet the first tab opens | when it is the learner's move in a tutorial, open the tab that holds the expected action (and move to it on each new step) |

### 6.2 Code changes, file:line (`games/the-crew/src/`, shared with Planet Nine: every item is scoped to the deep-sea theme, `theme="sea"` / `.cw--sea`; leader, CP3)
| # | file:line | today | change |
| --- | --- | --- | --- |
| K1 | not rendered (`rules.ts:19` `mission`; task `difficulty` per task) | no mission strip | a 50 px strip on top: mission number, difficulty total, trick n of N, radio messages used |
| K2 | `renderer.tsx:101-116` (`section.cw-tasks`, one common list), `:107` (task art or text), `renderer.css:19-20`, `:80` (`.cw-task__img` 56px) | tasks 56 wide in a common strip | open tasks in a strip on top while drafting (our choice: the capture has no draft step); once owned, each task card (86×135) in its owner's row; the text-only conditions drawn on a task card frame |
| K3 | `renderer.tsx:118-129` (`ul.cw-crew` pills), `:123` (counts only when `!framed`), `renderer.css:35-36` | small pills in one centred row | one 402-wide row per player in BGA's corner order: tasks, communication zone (card 64 + radio token), name, the face-down hand with its count |
| K4 | `renderer.tsx:131-138` (`section.cw-trick`, a row in play order), `renderer.css:12` (`.cw-card--md` 2.9rem × 4.1rem), `:45-46` | trick cards 46×66 | the trick mat (≥422 wide): one fixed slot per seat, cards 96×151 |
| K5 | `renderer.tsx:140-158` (`section.cw-me`), `:142-151` (`.cw-hand`), `renderer.css:54-56` (overlapping row, negative margin), `:68` (phone: 2.45rem cards) | an overlapping row of 46×66 cards | a flat row of 96×151 under the table, 10 px apart, wrapping; no overlap; the same size on phone |
| K6 | not rendered (the view's `won[seat]` holds every finished trick) | no played-cards grid | the grid under the hand: 1–9 per suit plus submarines 1–4, played numbers dimmed |
| K7 | `renderer.css:74` (`.cw--sea .cw-card` sprite needs the theme ancestor), `:59-62` (`.cw-pick` lift only) | no preview | previews in a portal on `<body>` that carries the theme class (or uses the card image), 200 px for cards and 220 px for tasks, placed with `bgvPlaceLayer` |
| K8 | `renderer.tsx:98` (`TurnIndicator` when `!framed`) | repeats the shell's status | hidden (the merged bar carries the status) |
| K9 | `games/crew-deep-sea/src/renderer.tsx:27` (11 of 40 card faces), `:28` (4 task arts) | the other cards keep the BGA sprite; other tasks are text | the full deep-sea set (asset note) |

### 6.3 Assets delivered (owner's second GPT batch, 2026-11-29; `E:/AI/Claude/bgv-layout/GPT-ASSETS/OUT/crew-deep-sea/`, naming in «OUT/SOURCES.md» (فایل کارگاه طراحی؛ در این زیپ نیست))
- **Delivered:** the full deck: 36 suit cards + 4 submarines (159×250, a new style that replaces the 11 old faces too), a card back, and task cards by condition and argument (`task-<cond>[-arg].png`, `task-card-<card>.png`; 255×400, Persian text). The artboards now use the back for every hand/deck back.

| # | copy and code | today | after |
| --- | --- | --- | --- |
| A1 | copy all `OUT/crew-deep-sea/*.png` → `games/crew-deep-sea/src/art/` (replace the 11 old faces); import them and give `cards` (`renderer.tsx:27`) all 40 cards + the back; build `task` (`:28`) from the condition and its argument (`task-card-<id>` for «win card X», `task-noColor-<suit>`, `task-moreThan-<a><b>`, `task-rocket-<n>`, `task-tricksExact-<n>`, the rest by name) | 11 faces, 4 task pictures, CSS backs | every card, back and task has art; all of it stays in the deep-sea theme (`.cw--sea`), so The Crew (C2) is untouched |

## 7. Open
1. Live run: pending.
2. **Unresolved: shared module.** Every K item edits `games/the-crew/src/`, which The Crew: Planet Nine uses too (outside this group). Either scope the changes to `theme="sea"` (`.cw--sea`) or have the leader assign the Planet Nine side. I have not decided this.

**Decided (leader, CP3 2026-11-29):** item 2: every K item is scoped to the deep-sea theme (`theme="sea"` / `.cw--sea`), so The Crew (Planet Nine, group C2) does not change. C2 owns the base game's layout.
