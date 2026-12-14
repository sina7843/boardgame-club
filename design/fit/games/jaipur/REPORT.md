# Jaipur («جایپور») v2: BGA layout on the live page (CP3; live PASS 2026-11-29; discard pile added and re-run live 2026-11-30)

**Rule 2 (owner, 2026-11-27): exactly like BGA.**
- The page scrolls.
- No component scrolls inside itself; the log feed is the only exception.
- Nothing is shrunk to fit one screen.
- Cards are at least BGA's size.
- There is one merged top bar.

**Sources**
- **Design target:** [«میز بازی‌ها: گروه‌ها ۲» › 2. جایپور (گروه ج۱)](https://claude.ai/artifact/V1bByScrS1HonALjhJMk6Q#page-jaipur) (CP1 and CP2 passed), built by `group-c1-v2/tools/games/jaipur.js`.
- **Zones:** `../../frames/group-c1/bga-zones.md`, CP2 row «Jaipur».
- **BGA reference:** «ref/bga-capture/jaipur/» (فایل کارگاه طراحی؛ در این زیپ نیست) (table 954749960, 2 players).

**Live table:** the tutorial `/tables/2c73f08c-5bea-4530-ba38-3327d2850c04` (2 seats), as Metiow in the owner's Chrome (runs 2026-11-29 and 2026-11-30).
- Tutorials render in `GameView` without the BGA shell variant (`Table.tsx:701`), and with no `FrameKindHost` (it is only in `FrameView`, `Table.tsx:1076`), so the renderer takes its `!framed` branch. Real tables use `FrameView`; decided: option A, see «workers/group-d2-v2/cp3/SHELL-6.1.md» (فایل کارگاه طراحی؛ در این زیپ نیست) and §6.1 SH6.
- **Step 0:** the end of a round; the diamond and gold tokens are gone (`rules.ts:136-151`). The market holds 3 camels and 2 spices; the learner must take all the camels (`rules.ts:294`).
  - Visible: the token stacks (diamond and gold empty, so greyed), the opponent's stall (4 cards in hand, 2 camels), the market, the deck, the own hand (silver, spice, cloth) with 1 camel, the action row.
  - `.jp__results` appears only after a round.

## 1. Files
| file | what |
| --- | --- |
| `fit-proof.css` | the game part, scoped to `html.fp-jaipur`. It is added after the shared shell part, `../../frames/gd-shell.css` (rail 240, merged top bar, tutorial card collapsed at the foot of the rail, rail sticky only when it fits, hover portal, phone tabs). |
| `config.js` | the table path; the board, cards and zones the runner must find (a run that finds none FAILS); hover sources; phone tabs |
| `fit-proof.css` | the pastes for the live run, each 3 KB or less. `00-ORDER.md` gives the order: TM's generic audit, harness and place chunks 01–08b, then `20-…30-…` from this folder. Built by `group-c1-v2/tools/chunk.js jaipur`, which syntax-checks every chunk. |
| `data/` | the live measurements (written at the Chrome turn) |

Lint: `node group-c1-v2/tools/lint.js jaipur` finds all 44 classes used by the proof in the live code (0 missing). The board, card, zone and tab selectors were also checked by hand against the renderer's `!framed` branch at step 0.

## 2. Zone table (BGA → ours on the live DOM)
| | BGA (capture) | ours, live DOM | how (proof) | code (§6.2) |
| --- | --- | --- | --- | --- |
| A | top bar + instruction line | `.tbl-top` sticky, with `.tbl-dock` (status + clock + tutorial buttons) laid over the game bar's middle | shell CSS + `--fp-bar-*` measured by JS | SH1, SH5 |
| B | goods token stacks (78) + bonus piles + camel token, left third | `.jp__tokens` as the left column: 6 goods stacks one per line (coin 78 + count beside it), the 3 bonus stacks in a row under them. At 1599 and below, one row of 9 under the trading area (artboard rule; BGA cuts its board there) | `.jp` grid areas (LTR) | J1, J6 |
| C | discard pile (141×184) above the draw deck (141×209) | `.jp__deck` as the middle column: deck back 124 wide with the count. **Discard pile (owner, 2026-11-30):** on the artboards it sits above the deck, the top sold card face up at 124×172 with a count badge. The live game keeps no discard yet, so the proof draws an empty 124×172 slot «دورریخته» above the deck (`.jp__deck::before`). In the tablet and phone «بازار» tab the slot sits beside the deck, as on the 768/390 artboards (124×172 at 768, 100×139 at 390) | `.jp__market{display:contents}` + placeholder slot | J5 (D1–D8) |
| D | opponent's hand (124×172 backs) + herd | `.jp-stall` (LTR): name, 4 backs at 124×172, the herd's camel card at 124×172 with ×n, coins | CSS | J2 |
| E | market: 5 cards 124×172 | `.jp__carpet`, one row of 5, card pictures 124×172 plus the live name band under each | grid area | J1 |
| F | own hand + herd | `.jp__me` (LTR): the action row on top, the hand (124×172, free, wrapping) and the herd's camel card beside it | CSS (fan removed) | J1, J3 |
| G | rail 240 + log | `.tbl-rail` 240; `.tbl-moves` is the only feed; `.jp__last` hidden (it repeats the log) | shell + CSS | SH3, SH4, J7 |
| hover | – | card preview: a copy of the market or hand card picture in a portal on `<body>`, 220 px, caption = the good's name | shared JS | J8 |
| tabs | BGA mobile: the board scaled to 30 % | «بازار \| دست من \| بازیکنان», tab bar sticky with the game bar; «بازار» = round line, opponent, market + deck, tokens; «دست من» = the action row, hand and herd | shared JS + CSS | SH9, SH13–SH15 |

## 3. Measurements
**Live, 2026-11-30 (discard pile re-run; Claude in Chrome, Metiow, the original tutorial; raw lines `data/live-2026-11-30.txt`):** rule 2 PASSES at every size and in every tab. The discard is an empty placeholder slot (the engine keeps no discard yet, J5).

| size | before (live today) | after (proof) | discard slot | page |
| --- | --- | --- | --- | --- |
| 2560×1215 | market 94×131, backs 15×22, herd 26×34, coins 32; FAIL boardWhole, noOverlap (hand fan) | market, hand, backs, herd, deck 124×172; coins 78; rail 240 sticky; hover pop on `<body>`, translate none | 124×172 above the deck | 1215 |
| 1920×1080 | same; FAIL | same; PASS | 124×172 above the deck | 1080 |
| 1440×900 | same, page 1123; FAIL | same; PASS (hover captured) | 124×172 above the deck | 1088 |
| 768 tabs | – | PASS ×3: 124×172 everywhere, tab bar on screen | 124×172 beside the deck («بازار») | 1424 / 1024 / 1024 |
| 390 tabs | – | PASS ×3: market 61×85 (BGA 39×54), backs 66×92, coins 60, deck 100×139, hand 124×172 | 100×139 beside the deck («بازار») | 1137 / 1112 / 844 |

The 2026-11-29 run (before the discard) passed the same way: `data/live-2026-11-29.txt`.

**Planned before the run.** Expected after the proof at step 0 (card sizes from the CP2 artboards, `../../frames/group-c1/bga-zones.md` CP2 table):

| size | market | hand | opponent's backs | herd | tokens | deck |
| --- | --- | --- | --- | --- | --- | --- |
| 2560×1215, 1920×1080 | 5 @ 124×172 picture (BGA 124×172) + name band | 3 @ 124×172 | 4 @ 124×172 | 124×172 | 9 @ 78 (BGA 78), left column | 124 wide |
| 1440×900 | same | same | same | same | 9 @ 78 in one row under the trading area | same |
| 768×1024 tabs | 124×172 | 124×172 | 124×172 | 124×172 | 78 | 124 |
| 390×844 tabs | about 66×92 in one row (BGA 39×54) | 124×172 | 66×92 | own 124×172, opponent's 66×92 | 60 | 100 |

Page heights from CP2 don't carry over: the mock's hands and tokens differ from step 0.

Runner checks per run:
- no inner scroll (log excluded);
- the board (`.jp__carpet`, the market) whole once scrolled to and not covered;
- no covered controls, no clipped text, no overlap, no sideways overflow;
- hover layer on top;
- nothing off the board;
- configured cards and zones found.

**Before (v1 phase A, 2026-11-26, «workers/group-c1/data/before.txt» (فایل کارگاه طراحی؛ در این زیپ نیست) and «workers/group-c1/games/jaipur/REPORT.md» (فایل کارگاه طراحی؛ در این زیپ نیست)):**
- Measured at 2560×1440, 1440×900, 768×1024 and 390×844. The 1920×1080 run failed (the iframe was reset by a parallel run), so there is no 1920 before-value.
- The largest card is 94 px wide on desktop (`5.9rem`, BGA 124): smaller than BGA. It is 67 at 768 and 58 at 390.
- The hand overlaps (a fan); the opponent's backs are 15×22 stripes; the coins are 32 px (BGA 78).
- Page scroll: 0 at 2560, 223 px at 1440, 218 at 768.
- The rail is 296 px, and the tutorial card is a row in the dock.

## 4. Images
The live screenshots time out in the extension (TM, Gaia), so the visual target is [«میز بازی‌ها: گروه‌ها ۲» › 2. جایپور (گروه ج۱)](https://claude.ai/artifact/V1bByScrS1HonALjhJMk6Q#page-jaipur) plus the tab sheets `cp2-jaipur-{768x1024,390x844}-tabs.png`.

## 5. What the proof can't do in CSS (code only)
- The merged bar as one DOM row: the proof overlays `.tbl-dock` with `position: fixed`.
- The action row («یک کالا | شترها | معاوضه | فروش» + «تأیید») in the merged top bar (artboard): the renderer has no `DockSlot`, so it stays on top of the own hand (`renderer.tsx:190-201`).
- The opponent's backs as card art: the proof only sizes the live `<i>` stripes to 124×172 (J2).
- The discard pile and the camel bonus token don't exist in the live game: §6.2 (J5 D1–D7, J6). The proof only reserves the discard slot (empty, dashed) to prove the layout.
- The hover preview as a real component: the proof copies the card picture.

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
| **SH16** tutorial tab (leader, CP3 2026-11-29; shared with D2's Ticket to Ride) | the phone/tablet tab bar (`config.js` tabs, shell) | on phone and tablet the first tab opens; in this game the tutorial's step-0 action sits in another tab | when it is the learner's move in a tutorial, open the tab that holds the expected action (and move to it on each new step) |

**Discard pile (J5, owner 2026-11-30) and the shell:** no new shell item. The discard is a game zone inside `.jp__market` (middle column); its top-card preview uses the same SH7/SH8 portal as every card (J5 D7). SH16 still applies: the tutorial step-0 action is unchanged by the discard.
### 6.2 Code changes, file:line (`games/jaipur/src/`)
| # | file:line | today | change |
| --- | --- | --- | --- |
| J1 | `renderer.css:84-86` (`.jp-card--md` 4.2rem; 5.9rem from 900 px), `:106-107` (deck 4.2rem / 5.9rem), `:108-115` (≤600 px: 3.6rem), `:73` (`.jp-coin` 2rem), `:23` (bonus coin 1.6rem) | cards 94 px wide on desktop, coins 32 (BGA 124 and 78) | card pictures 124×172 at every size except the 390 market and opponent rows (66×92, one fixed row); coins 78 (60 below 600 px); the board order of BGA: tokens \| deck \| opponent / market / own (LTR), tokens under the trading area at 1599 and below |
| J2 | `renderer.tsx:140` (`.jp-stall__hand` as `<i>`), `renderer.css:33` (0.95rem × 1.35rem stripes) | the opponent's hand is a row of small stripes | one back per card at 124×172 drawn with the existing art `art/gc/jaipur-back.png` (already imported as `deckBack`, `renderer.tsx:8`) |
| J3 | `renderer.css:51` and `:103` (hand fan margins), `:49` (`.jp__hand --w`) | the hand overlaps | every card free, wrapping; 7 cards fit in two rows at worst |
| J4 | `renderer.tsx:141` (`.jp-stall__herd`), `:180-189` (`.jp__herd`), `renderer.css:16` (`.jp-card--sm` 1.6rem × 2.1rem) | herds are a 26 px camel icon with ×n | the herd as a camel card 124×172 with a count badge, on the right of the hand row (BGA paddock) |
| **J5** discard pile (owner, 2026-11-30; rules: SC rulebook p.3 «Défausse», p.5 sold cards go face up on the discard; `RULES.md` S9, A13, E4) | see D1–D8 below | the game keeps no discard pile: sold cards vanish (`rules.ts:212-220`) | sold cards go face up on a discard pile beside the deck, as on BGA; the top card shows with a count |
| J5 D1 state | `rules.ts:23-40` (`JaipurState`) | no discard | add `discard: Good[]` (oldest first, top = last) |
| J5 D2 round reset | `rules.ts:89-102` (`newRound`), called from `:125` (`endRound`) and `:135` (setup) | – | `s.discard = [];` with the other per-round fields |
| J5 D3 tutorial seed | `rules.ts:138-151` (`options.deal === 'tutorial'`) | the tutorial's tokens show 22 goods already sold, but nothing is in a discard | seed `s.discard` with the sold cards so the pile matches the tokens: diamond 5, gold 5, silver 3, cloth 3, spice 2, leather 4 (counted from `TOKENS` minus the tokens left at `:142`); order them so the top is a plausible last sale (for example the 3 silver last). The tutorial keeps the whole deck that `newRound` dealt (`:90-95`), so seeding alone would put more than 55 cards in play: also remove those 22 cards from `s.deck` (as far as it holds them) after the fixed top is set (`:148-150`; the 6 fixed top cards stay on top). The script never reads the deck size (only `refill`, `:104`, and the shared counter, `:282`), so the steps still work with the shorter deck. |
| J5 D4 sell | `rules.ts:212-220` (`case 'sell'`) | `hand.splice(…)` drops the cards | after the splice loop: `s.discard.push(...Array<Good>(a.count).fill(a.good));`. Exchange and take don't touch it. The timeout auto-sell (`onTimeout`, `:258-268`) calls `jaipurModule.apply` with a normal sell action (`:266`), so it goes through this case and needs no change. |
| J5 D5 view | `rules.ts:42-60` (`JaipurView`), `:230-238` (`project`) | `deckCount` only | add `discardTop: Good \| null` and `discardCount: number` (public to both players and spectators: the pile is face up). Old saved states: read `s.discard ?? []` in `project` and in D4 (`(s.discard ??= []).push(…)`), so games already in progress keep working; the state is plain JSON (only the action has a zod schema, `:66-70`, unchanged). Replay (`packages/game-engine/src/index.ts:189-200`) re-runs seed + inputs, so it needs no change. Tests: add a discard check to the sell test, `packages/game-engine/test/jaipur.test.ts:50-56`. |
| J5 D6 zone | `renderer.tsx:154` (`.jp__deck` alone, inside `.jp__market`), `renderer.css:105-107` and `:113-114` (deck rules) | deck only | a `.jp__discard` zone just before `.jp__deck` (`data-flip-anchor="discard"`): `<GoodCard c={view.discardTop} />` at the card size (124×172; 100 on phone) with a count badge (`fa(view.discardCount)`), label «دورریخته»; when empty, a dashed slot of the same size, so the deck doesn't jump. The optimistic view for a queued sell (`renderer.tsx:52`, `{ ...v, hand: without(…) }`) must also set `discardTop: q.good` and `discardCount: v.discardCount + q.count`, or the sold cards fly to a stale pile. Sold hand cards fly there: `renderer.tsx:176` `exit="tokens"` → `exit="discard"` (the comment at `:105-106` changes with it). Layout: discard above the deck in the middle column, as on the artboards and BGA (`#discard_container` above `#deck`). |
| J5 D8 rules text | `definition.ts:37` (`rulesFa`, the sell line) | the player rules don't mention a discard | add one sentence after it: «کارت‌های فروخته رو به بالا روی دورریخته می‌روند.» (the word «دورریخته» is what the site already uses, for example «آخرین کارت دورریخته» in another renderer) |
| J5 D7 hover | J8's portal | – | the discard's top card gets the same 220 px preview as market and hand cards (caption «دورریخته: <good>، n کارت»); the proof's artboard does this (`data-zoom` on the discard). |
| J6 | `renderer.tsx:129-134` (bonus stacks 3, 4, 5 only) | no camel bonus token | the camel token (5) beside the bonus piles, art `art/gc/jaipur-t-camel_bonus-5.png` (exists) |
| J7 | `renderer.tsx:158-165` (`.jp__last` when `!framed`), `:112` (`TurnIndicator` when `!framed`) | repeat the shell's move log and status | removed once tutorials use the BGA frame |
| J8 | `renderer.css:40-43` (`.jp-pick` pick lift only) | no preview | hover or focus on a market or hand card shows a 220 px preview in a portal on `<body>` (`createPortal`, `position: fixed`, `--z-pop`), placed with `bgvPlaceLayer`; reset `translate` and `transform`; re-place on ResizeObserver and image load |
| J9 | `renderer.tsx:190-201` (`.jp__actions` inline) | the action row sits over the own hand | in the merged top bar (`DockSlot`, not imported today: `:6`), as on the artboard |

### 6.3 Assets delivered (owner's second GPT batch, 2026-11-29; `E:/AI/Claude/bgv-layout/GPT-ASSETS/OUT/jaipur/`, naming in «OUT/SOURCES.md» (فایل کارگاه طراحی؛ در این زیپ نیست))
- **Delivered:** every goods token value, the bonus token faces (3/4/5), and the board picture (1275×861, BGA's board size). The artboards now draw the block on the board picture at ≥1600, keeping its 1275:861 ratio (1532×1035 at 1920 and 2560; BGA's board is 1275×861); below 1600 and on phone the block keeps the CSS frame, because the picture would stretch.

| # | copy and code | today | after |
| --- | --- | --- | --- |
| A1 | copy `OUT/jaipur/jaipur-t-*.png` → `games/jaipur/src/art/gc/` (the glob at `renderer.tsx:15` picks them up by name) | only the top token of each stack has art | every token value has art; a stack can show its real top token after every sale |
| A2 | copy `OUT/jaipur/jaipur-board.png` → `games/jaipur/src/art/`; use it as the background of `.jp__carpet` (`renderer.tsx:148`) at ≥1600, at least 1275×861 | CSS stripes and colours | the board picture as on BGA |
| A3 | discard pile (J5): **no new art.** The top card uses the existing good faces (`ART[c]`, `GoodCard`); the empty slot is CSS | – | – |

## 7. Open
1. **Discard pile** (J5): add it to the game, or leave it out? The CP2 artboard shows it.
2. **Phone tab order:** step 0 asks for «شترها» in the action row, which is in «دست من», while the camels are in «بازار». Until J9, start on «دست من» when it is the learner's move?
3. Not seen at step 0: `.jp__results` and the camel stepper (`.jp__camgive`). CSS places them, but they are not measured live.

**Decided (owner, 2026-11-30), replacing item 1 below:** Jaipur gets its discard pile, as on BGA. Artboards rebuilt with it (above the deck, top card face up + count), code items J5 D1–D8, rules `RULES.md` S9/A13/E4 (patched copy `design/games/group-c/jaipur/RULES.md`; the repo mirror `design/games/group-c/jaipur/RULES.md` takes it as is), live proof with an empty placeholder slot (§3).

**Earlier (leader, CP3 2026-11-29, superseded for item 1):** item 1: no discard pile. Our game's rules and view have none, and a layout pass adds no rules; it is an owner question for later. The CP2 artboards were rebuilt without it (deck only), re-measured clean and the compares redone. J5 is withdrawn. Item 2: shell item SH16 (§6.1) opens the tab that holds the expected action.
