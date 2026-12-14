# Sealed Bids («مزایده سربسته») v2: BGA-stand-in layout on the live page (CP3, prepared offline 2026-11-29)

**Rule 2 (owner, 2026-11-27): exactly like BGA.** The page scrolls; no component scrolls inside itself (the log feed is the only exception); nothing shrinks to fit; cards at least the reference size; one merged top bar.

**Sources**
- **Design target:** [«میز بازی‌ها: گروه‌ها ۲» › 19. مزایده سربسته (گروه ج۲)](https://claude.ai/artifact/V1bByScrS1HonALjhJMk6Q#page-sealed-bids) (CP1 and CP2 passed), module `group-c2-v2/tools/games/sealed-bids.js`.
- **Zones:** `group-c2-v2/work/sealed-bids-zones.md` and `../../frames/group-c2/bga-zones.md` (CP2 table; leader: the track, the bid rows and the tokens read right to left).
- **Reference:** not on BGA; stand-in BGA «For Sale» «ref/bga-capture/for-sale/» (فایل کارگاه طراحی؛ در این زیپ نیست) (table 954599466, 5p; bid boxes 548×109 3 per row, coins 60).

**Live table:** the tutorial `/tables/aa089e22-c579-4018-89d6-6951e526f1ed` («workers/group-c2/TABLES-CREATED.md» (فایل کارگاه طراحی؛ در این زیپ نیست)), as Metiow in the owner's Chrome. Tutorials render in `GameView` without the BGA variant (`Table.tsx:701`); real tables use `FrameView`; decided: option A (§6.1 SH6).

**Tutorial step 0** (`rules.ts:204-213`): 2 players, round 1 of 5 (prize 1), your five tokens all playable, nothing revealed yet. On the table: `.sb__round` («دور ۱ از ۵», «جایزه ۱ امتیاز»), the score table (2 rows), the action bar with the 5 tokens. `need` = `tok` only; the revealed chips (`.sb-reveal`) and the history table appear after round 1.

**Important:** the plaque strip (`.sb-prizes`) and the envelope row (`.sb-seats`) are rendered only when framed (`renderer.tsx:51-76`), so the tutorial has **no prize plaques**. The proof uses `.sb__round` as the band and turns the score table rows into the bid boxes; rendering both strips in the tutorial too is code (§6.2 S1).

## 1. Files
| file | what |
| --- | --- |
| `fit-proof.css` | the game part, scoped to `html.fp-sealed-bids`, added after the shared shell part `../../frames/gd-shell.css` (rail 240, merged top bar, tutorial card collapsed at the foot of the rail, rail sticky only when it fits, hover portal, phone tabs). |
| `config.js` | table path; board, cards and zones the runner must find (a run that finds none FAILS); hover sources; phone tabs. |
| `fit-proof.css` | the pastes for the live run, each ≤ 3 KB, order in `00-ORDER.md` (TM generic chunks 01–08b, then `20-…` from this folder: 12 chunks, 4 of them CSS). Built by `group-c2-v2/tools/chunk.js sealed-bids` (syntax-checked, «all chunks ok»). |
| `data/` | the live measurements (written at the Chrome turn). |

Lint: `node group-c2-v2/tools/lint.js sealed-bids` finds all 35 classes used by the proof in the live code (0 missing).

## 2. Zone table (reference → ours on the live DOM)
| | reference (For Sale) | ours, live DOM | how (proof) | code (§6.2) |
| --- | --- | --- | --- | --- |
| A | top bar + instruction line | `.tbl-top` sticky, `.tbl-dock` (status, clock, tutorial buttons) over the game bar's middle | shell | SH1, SH5 |
| B | «Properties Offered» band + deck block | `.sb__round` as one box: «دور n از ۵» + «جایزه n امتیاز» (32 px gold), RTL. No plaques live in the tutorial | CSS | S1, S2 |
| C | `#player_bid_zone`: one bid box per player, 3 per row, coins 60 | `.table-wrap > table.table`: `tbody` a 3-column grid (RTL, so seat 1 is at the right), each `tr` a box (name, «امتیاز: n», sealed / waiting); your row (`th` inline weight 800, `:84`) gets the seat-1 ring; header row hidden | CSS (`:has()` for your row) | S3 |
| C2 | coins put in, 60 | `.sb-reveal` (last round's chips, winner ringed ★) as a box under the bid boxes, chips 60 (72 at ≥2400); `details.sb__history` box under it | CSS | S4 |
| D | own coin hand (player-only) | `.actionbar` box with the seat-1 ring; `.hand` on the felt, tokens 88 (96 at ≥2400), 1 at the right; spent tokens greyed by the renderer | CSS | S5 |
| F | rail 240 + log | `.tbl-rail` 240, `.tbl-moves` the only feed | shell | SH3, SH4 |
| hover | – | token / chip preview: the chip image cloned into a portal on `<body>` at 144 px (2× the 72 px art) with the button's label («ژتون ۲ (مصرف‌شده)»), `--z-pop`, `bgvPlaceLayer` + `translate: none` + `__fixLeft` | shared JS | S6 |
| tabs | BGA mobile: one column | «مزایده \| ژتون‌های من \| بازیکنان»: round + bid boxes (1 per row on phone, 2 on tablet) + reveal + history / round + tokens (3 per row on phone, 93 at 390; 96 on tablet) / rail | shared JS + CSS | SH9, SH13–SH15 |

## 3. Measurements
**Live run 2026-11-29 (Claude in Chrome, Metiow, the tutorial table): after the proof, rule 2 PASSES at 2560×1215, 1920×1080 and 1440×900 and in every 768 and 390 tab** (leader accepted CP3, 2026-11-29). Raw lines, with any fix made during the run, are in `data/live-2026-11-29.txt`:

```
# Sealed Bids, live CP3 run 2026-11-29 (Claude in Chrome, Metiow, tutorial /tables/aa089e22-..., harness on robots.txt). Columns as in sushi-go/data.
# tutorial step 0: round 1 bid; no reveal yet (chip null: CSS-only)
before-2560x1215 | page 1215 | tokens 5@60x60 | rail 296 | FAIL boardWhole
before-1920x1080 | page 1080 | tokens 5@60x60 | rail 296 | FAIL boardWhole
before-1440x900 | page 900 | tokens 5@60x60 | rail 296 | FAIL boardWhole
after-2560x1215 | page 1215 | tokens 5@96x96 | rail 240 sticky | pop inline-end, on body | inner 0 | PASS
after-1920x1080 | page 1080 | tokens 5@88x88 (ref For Sale coins 60) | rail 240 sticky | pop inline-end, on body | inner 0 | PASS
after-1440x900 | page 900 | tokens 5@88x88 | rail 240 sticky | pop inline-end, on body | inner 0 | PASS
after-768x1024 [مزایده] | page 1024 | tabs visible | inner 0 | PASS
after-768x1024 [ژتون‌های من] | page 1024 | tokens 5@96x96 | tabs visible | inner 0 | PASS
after-768x1024 [بازیکنان] | page 1024 | tabs visible | inner 0 | PASS
after-390x844 [مزایده] | page 844 | tabs visible | inner 0 | PASS
after-390x844 [ژتون‌های من] | page 844 | tokens 5@93x93 | tabs visible | inner 0 | PASS
after-390x844 [بازیکنان] | page 844 | tabs visible | inner 0 | PASS
```

**Step-0 empty zones, artboard-proven:** at tutorial step 0 the reveal (bid chips per player) is still empty, so its size is not seen live. The rule is in `fit-proof.css` and is proven on the artboards: bid chips 60 at 1920 (For Sale coins 60), 72 at 2560; phone 56 (CP2 passed). Per the leader (2026-11-29) this counts as artboard-proven.

## 4. Images
Extension screenshots time out (TM, Gaia), so the visual target is [«میز بازی‌ها: گروه‌ها ۲» › 19. مزایده سربسته (گروه ج۲)](https://claude.ai/artifact/V1bByScrS1HonALjhJMk6Q#page-sealed-bids) and the tab sheets [«میز بازی‌ها: گروه‌ها ۲» › 19. مزایده سربسته (گروه ج۲)](https://claude.ai/artifact/V1bByScrS1HonALjhJMk6Q#page-sealed-bids).

## 5. What the proof can't do in CSS (code only)
- The merged bar as one DOM row (the proof overlays `.tbl-dock`).
- The hover preview as a real component (the proof clones the image).
- The prize band with the five plaques and the this-round box with the envelopes: framed-only today (`:51-76`), so the tutorial shows text only.
- Real bid boxes: the revealed chips of every past round and the tokens still in hand per player (the live table has name, score and status; the history is a separate table).
- Your own box marked by a class (the proof finds it by the inline `font-weight: 800`).

## 6. Code changes
### 6.1 Shell, shared by group C (CODE-CHANGES v2 SH numbers; GLOBAL-SPEC v3)
| # | file:line | today | change |
| --- | --- | --- | --- |
| **SH6 + option A** (leader, 2026-11-29) | `apps/web/src/pages/Table.tsx:1482-1484` (`!t.isTutorial`, `FrameView` at `:1484`), `:701` (`GameView` classes), `apps/web/src/games/renderers.tsx:155` | real group C tables use `FrameView` (`table.css:246`: fixed, `overflow: hidden`, no page scroll); tutorials use plain `GameView` | add this game's bundle ref to a `BGA_LAYOUT` set (beside, not inside, `CONFIRMS_IN_RENDERER`). Real and tutorial tables both render through `GameView` with `tbl-screen--bga tbl-screen--<game>`; drop the `!t.isTutorial` branch. One frame for tutorial and real game, page scroll allowed (`../../frames/group-d2/SHELL-6.1.md`). |
| SH1 + SH2 | `Table.tsx:702-718` (`GameBar`), `:760-774` (`ActionDock`) | the dock (status, clock, tutorial buttons) is a row under the felt | one merged top bar: the status, clock and tutorial buttons go into the game bar (`BarSlot`); `.tbl-top` sticky. The proof lays `.tbl-dock` over the bar's free middle. |
| SH5 | `Table.tsx:760-774` (`.tbl-tutorial` in the dock) | the tutorial card is a full-width row under the table | foot of the rail, under the player cards; collapsed to title + «بیشتر ▾». When open, capped at `min(33dvh, free space)` and only its text scrolls (`data-scroll-ok`). The proof appends it to `.tbl-rail`, order 9. |
| SH3 + SH4 + SH11 | `packages/ui/src/bgv/tokens.css:355` (`--rail-w:296px`), `apps/web/src/styles/table.css:29-30`, `bundle.css:432` | rail 296; it scrolls inside itself; names are cut by an ellipsis | rail 240; `overflow: visible`, only `.tbl-moves` is a feed; sticky only when the whole rail fits (a measured class); names wrap |
| SH7 + SH8 | the renderer's card hover (a lift only, no preview) | no preview | the preview goes in a portal on `<body>`: `position: fixed`, `--z-pop`, placed by `bgvPlaceLayer`. Reset `translate`/`transform`; `__fixLeft` handles the RTL scrollbar; re-place on ResizeObserver and image load. |
| SH9 + SH10 + SH13–SH15 | `.bgv-app__main` / `bundle.css:345` gutters, `table.css:94` grid rows, `bundle.css:786-791` (phone) | wide gutters; the table is stretched to the window height; on phone the rail strip scrolls sideways and there are no tabs | gutters 8 + 4 on phone; grid rows `gamebar auto 1fr`; phone and tablet = the game bar and a tab bar as one sticky header, player cards wrap, the game title wraps (GLOBAL-SPEC v3 §5). Per-game tab list: `config.js`. |



### 6.2 Code changes, file:line (`games/sealed-bids/src/`)
| # | file:line | today | change |
| --- | --- | --- | --- |
| S1 | `renderer.tsx:51-64` (`.sb-prizes`, `framed &&`), `:66-76` (`.sb-seats`, `framed &&`), `renderer.css:16`, `:43-49` | the plaque strip and envelope row exist only in a frame; plaques 5.5rem (current 10rem), centred | render both in the tutorial too (option A: one frame); band = the five plaques 160×79 (192 at ≥2400), done ones greyed with the winner, current ringed, **round 1 at the right** |
| S2 | `renderer.tsx:41-49` (`.sb__round`), `renderer.css:4-6` | a space-between line: «دور n از ۵» + «جایزه n» 1.25rem | the this-round box (300) at the band's end: prize big, sealed envelopes so far, «n از m پیشنهاد مهر شد» |
| S3 | `renderer.tsx:77-93` (`.table-wrap > table.table`), `:84` (own row by inline weight) | a score table | one bid box per player, 3 per row, RTL (`li.sb-box--me` for your own): name, score, revealed chips per past round (60, winner ★), this round's envelope or «در فکر…», tokens still in hand |
| S4 | `renderer.tsx:96-102` (`.sb-reveal`), `:103-122` (`details.sb__history`), `renderer.css:13` (`.sb-chip__img{3.75rem}`), `:23` | the last round's chips without names, then a history table | the revealed chips go into each player's bid box (S3); the history table stays as the round sheet |
| S5 | `renderer.tsx:124-141` (`ActionBar`, `Hand`, `.sb-tok`), `renderer.css:13`, `:14` | tokens 60 px in the generic action bar | your token row under the boxes: tokens 88 (96 at ≥2400), 1 at the right, spent ones greyed with their round |
| S6 | none (no preview) | – | hover/focus on a plaque, chip or token: preview in a portal on `<body>` (`createPortal`, fixed, `--z-pop`), `bgvPlaceLayer`, reset `translate`/`transform`, re-place on ResizeObserver and image load |
| S7 | `renderer.tsx:48` (`TurnIndicator` when `!framed`) | repeats the bar's status | hidden (merged bar) |


### 6.3 Assets delivered (owner's GPT batch 2, 2026-11-29)
| # | item | change |
| --- | --- | --- |
| A1 | copy `GPT-ASSETS/OUT/sealed-bids/*` (10 files: 5 × 144×144, 5 × 320×158) into `games/sealed-bids/src/art/` (same names overwrite the earlier, lower-resolution files) | provenance: `GPT-ASSETS/OUT/SOURCES.md` § sealed-bids |
| A2 | renderer | Bid chips `sealed-bids-bid-1..5.png` (144×144) and prize plaques `sealed-bids-round-1..5.png` (320×158), 2× the earlier files; same names. `sealed-bids-envelope.png` unchanged. |

The artboards (`artboards/`) use this art; re-measured clean at all 10 sizes and tabs, card sizes unchanged (≥ reference).

## 7. Open
1. Live run: at the Chrome turn. Only tutorial step 0 (round 1, 2 players) is proven; the revealed chips, the history and a 3–4 player box grid are styled but not measured.
2. Board = `.sb-bids > .table-wrap` (2 bid boxes, ≈ 96 px high): it always fits one screen.
3. Risk: turning `table/tbody/tr` into block/grid/flex drops the table semantics in the proof; the code change (S3) uses a list of boxes.
4. Risk: your own box is found by `tr:has(> th[style*="800"])`; if React serialises the inline style differently, only the ring is lost (no rule-2 effect).
5. Missing art: none for this layout (plaques, chips, envelope delivered). Nice to have: plaques and chips at 2× for 2560 and retina (`group-c2-v2/work/sealed-bids-assets.md`).
