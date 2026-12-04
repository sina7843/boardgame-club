# Century: Spice Road (جاده ابریشم) v2: BGA layout on the live page (CP3, 2026-11-29)

**Rule 2 (owner, 2026-11-27): exactly like BGA.**
- The page scrolls.
- No component scrolls inside itself; the log feed is the only exception.
- Nothing is shrunk to fit one screen.
- Cards are at least the reference's size.
- One merged top bar.
- No card overlaps another.

**Design target:** [«میز بازی‌ها: گروه‌ها ۱» › 20. جاده ابریشم (گروه د۱)](https://claude.ai/artifact/WtuLGubzzb81pLzevU1sP8#page-century) (CP2 passed). Sizes: `../../frames/group-d1/CP2.md`; frame: `../../frames/group-d1/bga-zones.md` §0.
**Structural reference:** not on BGA; nearest BGA game: **Splendor** («ref/bga-capture/splendor/» (فایل کارگاه طراحی؛ در این زیپ نیست)).
**Live table:** the tutorial `/tables/658af63c-4ac7-4b33-9bcd-482cc0596bed`, measured in Claude in Chrome as Metiow (harness on robots.txt, pastes of 3 KB or less, one tab, paced 2.5 s).
- The tutorial shows GameView.
- Real tables will use the same view (SH6, option A).

## 1. Files
| file | what |
| --- | --- |
| `fit-proof.css` | the game's layout, scoped to `html.fp-century` (desktop ≥ 900, tablet/phone tabs < 900) |
| `fit-proof.js` | `FP_CFG['century']`: board selector, hover-zoom selector, tabs, zones and cards to measure |
| `../_shell/fit-proof-shell.{css,js}` | the group frame shared by all 11 games (§6.1) |
| `fit-proof.css` + «../_packed/» (فایل کارگاه طراحی؛ در این زیپ نیست) | the same code as pastes of 3 KB or less; order in «../LIVE-RUN.md» (فایل کارگاه طراحی؛ در این زیپ نیست) |
| «replica/» (فایل کارگاه طراحی؛ در این زیپ نیست) | offline results on the real renderer + engine (`group-d1-v2/replica/`), measure.json + PNGs |
| `live/SUMMARY.md` | the live numbers (§3) |
| `NOTES-proof.md` | the proof author's notes: replica test lines, zones, code rows, deviations, art |

## 2. Zone table (CP2 / reference → live DOM)
| CP2 zone | Live selector | How the proof does it |
|---|---|---|
| Market board (one sand surface) | `.ct` (no wrapper element exists) | `.ct` becomes a one-column grid. `.ct::before` draws the sand board behind grid rows 1–2. |
| Order row, label «کارت‌های سفارش (امتیاز)» | `.ct__orders > .ct-slot > .ct-order` | Flex row, LTR as on the board. The label is a `::before`. Cards are 124×172. |
| Merchant row and its label | `.ct__market > .ct-slot > .ct-card`, plus `.ct-on` (cubes left on a card) and `.ct-cost` (index) | Flex row, LTR, so the free slot 0 sits on the left. Cards are 124×172. The cubes and the index sit under the card. |
| Gold and silver coins on orders 1–2 | `.ct-slot .ct-coin--gold / --silver` | Moved inside the card corner (34 px), so nothing spills. |
| Own zone (white card under the board) | `.ct::after`, rows 3–4 | White surface behind the caravan row and the hand row. |
| Caravan 2×5 | `.ct-pl--me .ct-pl__card .ct-cv` | Slots 44 px, icons 36 px (same as CP2). |
| Won orders, coins, cards | `.ct-pl--me .ct-pl__side` | A plate beside the caravan. Live has counts only (see c). |
| Hand, label «دست شما» | `.ct__me` (flex), `.ct__hand` (contents) | Cards 124×172, wrapping, no overlap. |
| Played cards (faded in the hand) | `.ct__played > span .ct-card` | `display: contents`; the cards join the hand row at 50 % opacity and the «بازی‌شده:» label is hidden, as in the CP2 hand. |
| Trade/upgrade tool, rest/discard buttons | `.ct__tool`, `.ct__actions` | Full-width rows under the hand. |
| Opponent boards | `.ct-pl:not(.ct-pl--me)` | Hidden: the rail shows them. |
| In-felt turn pill | `.ct > .turn` | Hidden: the merged bar shows the turn. |
| Tab «بازار» | `[data-fp-tab=market]` | Orders and merchants only. |
| Tab «کاروان و دست» | `[data-fp-tab=mine]` | Caravan, stats and hand. Phone cards are 108×150, 3 per row. To fit three, the felt padding is cut to 2 px on phone. |

## 3. Measurements, live
Format: size[-tab] B(efore)/A(fter) page · flags (s = rail sticky) · audit fails · [covered, clipped, overlap, spill, offBoard, offX] · hover [tested, bad] · cards [w, h, count, overlaps].
```
1920x1080 B 1905x1314     f:boardFits 0,0,0,0,0,0 {"orders":[118,65,5,0],"market":[97,64,6,0],"hand":[70,64,3,0]}
2560x1215 A 2560x1215   s  f: 0,0,0,0,0,0 hv1,0 {"orders":[124,172,5,0],"market":[124,172,6,0],"hand":[124,172,3,0]}
1920x1080 A 1905x1159   s  f: 0,0,0,0,0,0 hv1,0 {"orders":[124,172,5,0],"market":[124,172,6,0],"hand":[124,172,3,0]}
1440x900 A 1425x1159   s  f: 0,0,0,0,0,0 hv1,0 {"orders":[124,172,5,0],"market":[124,172,6,0],"hand":[124,172,3,0]}
768x1024 «بازار» A 753x1522  f:boardFits (no board-type element in the market tab) 0,0,0,0,0,0 hv1,0 cards 124×172
768x1024 «کاروان و دست» A 753x1048  f: 0,0,0,0,0,0 hv1,0 {"hand":[124,172,3,0]}
768x1024 «بازیکنان» A  f:boardFits (no board) 0,0,0,0,0,0
390x844 «بازار» A 375x1795  f:boardFits (no board) 0,0,0,0,0,0 hv1,0 cards 108×150
390x844 «کاروان و دست» A 375x1306  f: 0,0,0,0,0,0 hv1,0 cards 108×150
```
Before: market cards 97×64 and order cards 118×65 (tiles, not cards). After: 124×172, at least Splendor's 124×164. The audit's "board" here is the caravan (the only large element it finds); Century has no board.


Offline replica numbers (same proof, tutorial step from NOTES (a)): «replica/measure.json» (فایل کارگاه طراحی؛ در این زیپ نیست).

## 4. Images
- **Replica shots:** `replica/<size>[-tab].png` and «-full.png» (تصویر در این زیپ نیست؛ متن کافی است). Live screenshots time out in the extension, so the visual reference is the replica plus the CP2 artboards.
- **Target:** صفحهٔ همان بازی روی بوم (جدول Canvas map در `design/HANDOFF-ALL.md`).

## 5. Remaining deviations from CP2 (what CSS could not do)
- **No deck backs, no spice/coin bank column:** the DOM doesn't exist (see c). The rows are centred on the board without the bank beside them.
- **Won orders appear as a count plate, not cards:** the cards aren't rendered (see c).
- **The «can buy» ring includes the index:** the yellow ring (`.ct-slot--can`) wraps the card plus the index/cubes under it, not just the card.
- **Tablet market row:** at 768 the merchant row wraps 5 + 1.
- **The «استراحت» button is in the felt:** it sits under the hand because the replica's `DockSlotHost` is null. On the live page it goes to the dock.

## 6. Code changes
### 6.1 Shared (group frame, CODE-CHANGES v2)
The proof's shell part (`../_shell/fit-proof-shell.{css,js}`) shows these SH items on the live page; group D adds no new shell item.

| SH | what group D needs (GLOBAL-SPEC v3) | proven live by |
| --- | --- | --- |
| SH1 | one merged top bar (56–64 px): game bar + status + this turn's buttons in one row, `.tbl-top` sticky | the dock laid into the game bar's free middle (`--fp-bar-*`); `bar` never overflowed at 1440 |
| SH3 | rail 240 for group D | `grid-template-columns: 240px minmax(0,1fr)` |
| SH4 | rail `overflow: visible`, sticky only when it fits; the log (`.tbl-moves`) is the only feed | `.fp-sticky` toggled by measurement (sticky at every desktop size in these tutorials) |
| SH5 | tutorial card collapsed at the foot of the rail (title + «بیشتر ▾», opens to at most 33dvh) | proof-owned clone in the rail, `order: 99` |
| SH6 | real group D tables render in GameView's BGA variant (`BGA_LAYOUT`, option A, `../../frames/group-d2/SHELL-6.1.md`) | the tutorial's GameView is the proven DOM |
| SH7 | hover layer in a portal on `<body>`, `--z-pop`, placed by `bgvPlaceLayer`, `translate: none` + `transform: none`, re-placed on resize/scroll/image load | `hv [1,0]` where the game has a zoom |
| SH8 | RTL: `position: fixed; left` corrected (`__fixLeft`) | in the hover placement |
| SH9 | gutters: phone 6 px table padding, 4 px felt (found live: a 313 px stage at 375) | shell phone block |
| SH11 | rail names wrap in 240 (found live: «Metiow» clipped) | shell |
| SH13 | one breakpoint, 899 px | the proof's media queries |

### 6.2 Century: Spice Road, file:line
Repo: `E:/AI/Claude/bgv-fit/repo` (identical to the `665b380` copies for this game).

| file:line | Today | Change |
|---|---|---|
| renderer.tsx:180–199 | Orders and merchants are drawn with no draw piles | Add a deck card (back plus count) at the start of each row: «سفارش» and «تاجر». The counts must be exposed in `CenturyView` (rules.ts `project`). |
| renderer.tsx:178–200 (new section) | No spice or coin bank on the board | Add `.ct__bank` beside the rows: the 4 spice art images (`century-spice-*.png`, 96 px) with names, then gold ×`view.gold` and silver ×`view.silver`. This is CP2's «ادویه‌ها و سکه‌ها» column. |
| renderer.tsx:216 | Won orders shown only as a count («۵ سفارش · ۳۲ امتیاز») | Render `view.won[me].map((id) => <OrderCard id={id} />)` in the own zone as «سفارش‌های تکمیل‌شده». |
| renderer.tsx:65 | Upgrade card shows only `▲▲` | Add the caption «{n} بار یک ادویه را یک پله بالا ببرید», as on CP2. |
| renderer.tsx:73 | Order card has no caption | Add «امتیاز» under the cubes. |
| renderer.tsx:185–186 | Coin count drawn on top of the coin art, which already prints «1» | Show the count as a small badge beside the coin, or drop it (the coin art is enough). |
| renderer.tsx:260 | Played pile is a separate faded strip labelled «بازی‌شده:» | Draw played cards inside the hand row, faded, and add a hint like «۲ کارت کم‌رنگ بازی شده‌اند؛ «استراحت» آن‌ها را برمی‌گرداند». |
| renderer.tsx:176 | `TurnIndicator` inside the felt when not framed (the tutorial GameView) | Hide it when the table shell shows the status in the bar. |
| renderer.css:16 | `.ct-card, .ct-order { inline-size: 100%; padding: .3rem }` without `box-sizing` | Add `box-sizing: border-box`. Today each face is 9 px wider than its slot, so neighbours overlap. |
| renderer.css:27–28, 57, 69, 114–115 | Order and merchant grids squeezed to 38rem/30rem, hand slots 4.4rem, cards 4rem tall | Use fixed 124×172 cards in wrapping flex rows (proof lines 15–16, 23–24). |
| renderer.css:9–11, 94 | Cube and spice icons in rem (9–19 px) | Size them in em inside the card (1.75em) so cards and the hover zoom scale (proof lines 5–12). |
| renderer.css:37–38 | Coins at −0.4rem outside the slot | Place them inside the card corner (proof lines 17–18). |

## 7. Open
- Game art the CP2 target uses that the site doesn't ship (for the owner's GPT list):

- **None missing:** CP2 uses `cube-*.png`, `spice-*.png`, «coin-gold.png» (تصویر در این زیپ نیست؛ متن کافی است) and «coin-silver.png» (تصویر در این زیپ نیست؛ متن کافی است), all of which the site ships (`games/century/src/art/`).
- **Deck backs:** a CSS stripe on CP2, not art. A printed back would be new art for the owner's list if he wants one.
