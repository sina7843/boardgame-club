# Azul (آزول) v2: BGA layout on the live page (CP3, 2026-11-29)

**Rule 2 (owner, 2026-11-27): exactly like BGA.**
- The page scrolls.
- No component scrolls inside itself; the log feed is the only exception.
- Nothing is shrunk to fit one screen.
- Cards are at least the reference's size.
- One merged top bar.
- No card overlaps another.

**Design target:** [«میز بازی‌ها: گروه‌ها ۱» › 19. آزول (گروه د۱)](https://claude.ai/artifact/WtuLGubzzb81pLzevU1sP8#page-azul) (CP2 passed). Sizes: `../../frames/group-d1/CP2.md`; frame: `../../frames/group-d1/bga-zones.md` §0.
**Structural reference:** BGA Azul («ref/bga-capture/azul/» (فایل کارگاه طراحی؛ در این زیپ نیست)).
**Live table:** the tutorial `/tables/28c73eb1-02eb-48a8-807f-78fd5ce5d4d1`, measured in Claude in Chrome as Metiow (harness on robots.txt, pastes of 3 KB or less, one tab, paced 2.5 s).
- The tutorial shows GameView.
- Real tables will use the same view (SH6, option A).

## 1. Files
| file | what |
| --- | --- |
| `fit-proof.css` | the game's layout, scoped to `html.fp-azul` (desktop ≥ 900, tablet/phone tabs < 900) |
| `fit-proof.js` | `FP_CFG['azul']`: board selector, hover-zoom selector, tabs, zones and cards to measure |
| `../_shell/fit-proof-shell.{css,js}` | the group frame shared by all 11 games (§6.1) |
| `fit-proof.css` + «../_packed/» (فایل کارگاه طراحی؛ در این زیپ نیست) | the same code as pastes of 3 KB or less; order in «../LIVE-RUN.md» (فایل کارگاه طراحی؛ در این زیپ نیست) |
| «replica/» (فایل کارگاه طراحی؛ در این زیپ نیست) | offline results on the real renderer + engine (`group-d1-v2/replica/`), measure.json + PNGs |
| `live/SUMMARY.md` | the live numbers (§3) |
| `NOTES-proof.md` | the proof author's notes: replica test lines, zones, code rows, deviations, art |

## 2. Zone table (CP2 / reference → live DOM)
| CP2 zone | Live selector | How the proof does it |
|---|---|---|
| Table surface (BGA tiled background) | `.az` | Light tiled gradient. The «base-background-light.png» (تصویر در این زیپ نیست؛ متن کافی است) art is not shipped |
| Bag + «N کاشی در کیسه» (top-left) | `.az__round` («دور ۱، کیسه: ۱۰۰ کاشی») | White plate at the top of the factory column |
| Factories (9 at 4p, grid of 3) | `.az__market > .az-factory` | The ring becomes a grid: `position: static` turns off the inline left/top, and `transform: none`. Discs are 212 px at 1920, 272 at 2560 (column ≥ 2150) and 240 at 1440 (column ≤ 1400), 160 on phone, with tiles 68 / 89 / 78 (BGA 67 / 87 / 76; raised after the leader's CP3 note) |
| Centre pool «وسط میز» | `.az-center` | Plate under the factories with a CSS heading. Tiles are 46 px (CP2 ≈ 45). The centre's own `overflow: auto` and max-height are cleared |
| Boards stacked on the right, one size | `.az__boards > .az-board` (ul made `display: contents`) | Right column, every board 804 px wide (wall tiles 63 = CP2), your board first. The header becomes a white name strip with the score at the end and the seat colour bar |
| «در دست شما» line above your board | `.az > .turn` | Amber plate above your board («یک دسته کاشی هم‌رنگ انتخاب کنید» / «ردیف یا کف را انتخاب کنید») |
| Score track | `.az-track` | Hidden. CP2 has none, and the score is in the header strip and the rail |
| 1440 | same | Single column: round, factories in one row of 5, centre, turn line, boards |
| Tablet/phone tabs | `[data-fp-tab=factories / mine / others]` | Factories tab: 2 discs per row on phone. «صفحهٔ من»: the turn line and your board, which bleeds to 100 vw on phone (tiles 31 = CP2). «حریفان»: opponents' boards |

## 3. Measurements, live
Format: size[-tab] B(efore)/A(fter) page · flags (s = rail sticky) · audit fails · [covered, clipped, overlap, spill, offBoard, offX] · hover [tested, bad] · cards [w, h, count, overlaps].
```
1920x1080 B 1905x1661  f:boardFits 0,0,0,34,0,0 {"factory":[110,110,5,0],"board":[590,386,2,0],"walltile":[46,46,25,0]}
2560x1215 A 2545x1502 s f: 0,0,0,34,0,0 {"factory":[200,200,5,0],"board":[804,526,2,0],"walltile":[63,63,25,0]}
1920x1080 A 1905x1502 s f: 0,0,0,34,0,0 {"factory":[200,200,5,0],"board":[804,526,2,0],"walltile":[63,63,25,0]}
1440x900 A 1425x1803 s f:boardFits* 0,0,0,34,0,0 {"factory":[180,180,5,0],"board":[804,526,2,0],"walltile":[63,63,25,0]}
768x1024 «کارخانه‌ها» A 753x1079 f:boardFits (no board in this tab) 0,0,0,9,0,0 {"factory":[160,160,5,0]}
768x1024 «صفحهٔ من» A 753x1213 f: 0 {"board":[683,447,1,0],"walltile":[54,54,25,0]}
768x1024 «حریفان» A 753x1089 f: 0,0,0,25 {"board":[683,447,1,0]}
390x844 «کارخانه‌ها» A 375x1640 f:boardFits (no board) 0,0,0,9 {"factory":[160,160,5,0]}
390x844 «صفحهٔ من» A 375x1041 f: 0,0,0,1 {"board":[341,223,1,0],"walltile":[27,27,25,0]}
390x844 «حریفان» A  f:boardFits (no board)
```
- **Spill** (not a pass criterion): the tile images overflow their `.az-tile` span by 6–12 px. This is already true before the proof (34 at 1920 before), and it is renderer art (a shadow/inset), not layout.
- **Factory tiles (after the leader's CP3 note, offline):** raised from 64 to 68 / 89 / 78 at 1920 / 2560 / 1440 (BGA 67 / 87 / 76), discs 212 / 272 / 240. Replica re-check: no inner scroll, no overlap, fails none at 1920 and 2560. The CP2 artboards already had 68 / 89 / 78.
- **Wall tiles:** 63 (BGA 62).
- **Live fixes:**
  - The phone board bleed used 100vw, which counts the scrollbar and gave 8 px of sideways overflow; it now uses the measured gutter.
  - The collector now measures sideways overflow against `clientWidth`.
- **Deviation:** the phone wall tiles are 27 px (the replica gave 31). BGA's phone view shows a 12 px overview.


Offline replica numbers (same proof, tutorial step from NOTES (a)): «replica/measure.json» (فایل کارگاه طراحی؛ در این زیپ نیست).

## 4. Images
- **Replica shots:** `replica/<size>[-tab].png` and «-full.png» (تصویر در این زیپ نیست؛ متن کافی است). Live screenshots time out in the extension, so the visual reference is the replica plus the CP2 artboards.
- **Target:** صفحهٔ همان بازی روی بوم (جدول Canvas map در `design/HANDOFF-ALL.md`).

## 5. Remaining deviations from CP2 (what CSS could not do)
- **Factory count:** the tutorial is 2-player, so 5 factories in rows of 3+2 (CP2 shows 9 at 4p).
- **Bag:** no bag picture, only the round/bag text plate.
- **Picked tiles:** no «در دست شما» row; the status line takes its place.
- **Bar:** «به کف» and «انصراف» are not in the bar.
- **Phone «حریفان»:** empty until the opponent's fold button is pressed (renderer default).
- **Bonus key:** the renderer's own key sits under your board; CP2 has no separate key, since it is printed on the board art.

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

### 6.2 Azul, file:line
Repo: `E:/AI/Claude/bgv-fit/repo` (identical to the `665b380` copies for this game).

| file:line | today | change |
|---|---|---|
| renderer.tsx:160 | TurnIndicator in the felt when not framed | Status into the merged bar (CP2: «نوبت شما · گذاشتن کاشی» + hint). CP2 also has a «در دست شما: [tiles] …» line above your board showing the picked tiles; the live DOM has no picked-tiles view |
| renderer.tsx:153-158 | Row / floor / cancel buttons only via DockSlot when framed; in the tutorial GameView you place by tapping a line | CP2 bar: «به کف», «انصراف». CSS cannot add them |
| renderer.tsx:161 | `.az__round` text only | Bag art (`azul-bag.png` is already shipped, used only when framed at line 184) with «N کاشی در کیسه» |
| renderer.tsx:165-183, renderer.css:152-158 | Factories on a ring (inline `left/top` %, absolute, `translate(-50%,-50%)`), centre absolutely centred with `overflow: auto` | BGA/CP2 grid of factory discs (3 per row) and the centre pool as its own plate under them. Drop the inline ring positions (the proof overrides them with `position: static`) |
| renderer.css:157, 159 | Factory tiles `clamp(1rem, 6.2cqi, 1.9rem)` (≤ 30 px), centre tiles ≤ 24 px | 68 px factory tiles at 1920 (CP2), centre ≈ 45 px |
| renderer.tsx:267 | `open` defaults to false for opponents under 40 rem, so on phone their boards are folded to a summary and the «حریفان» tab shows no board | Open by default (CP2 phone «حریفان» shows whole boards); keep the fold button |
| renderer.tsx:284 | ScoreTrack drawn above every board when not framed | Drop it in GameView (CP2: score in the board's header strip) |
| renderer.css:109-110 | Opponent boards `min(100%, 27rem)`, own `min(100%, 38rem)` (608 px, wall tiles 48) | Every board the same size: 804 px with this art (wall tiles 63; CP2 754/63, BGA 62) |
| renderer.tsx:274-275 | «در نوبت» pill + score pill inside a centred pill header | CP2: full-width name strip, name and «شما» on the right, «N امتیاز» on the left, seat-colour edge |

## 7. Open
- Game art the CP2 target uses that the site doesn't ship (for the owner's GPT list):

- «base-background-light.png» (تصویر در این زیپ نیست؛ متن کافی است) (BGA table background).
- «base-player-board-1.png» (تصویر در این زیپ نیست؛ متن کافی است) is the CP2 board art. The site ships `azul-board.png`, a different crop with smaller tiles relative to its width. Hence 804 px instead of 754 px for 63 px tiles.
- Bag, factory and tiles are shipped («azul-bag/factory/tile-0..5.png» (تصویر در این زیپ نیست؛ متن کافی است)).
