# Dice Throne (دایس ترون) v2: BGA layout on the live page (CP3, 2026-11-29)

**Rule 2 (owner, 2026-11-27): exactly like BGA.**
- The page scrolls.
- No component scrolls inside itself; the log feed is the only exception.
- Nothing is shrunk to fit one screen.
- Cards are at least the reference's size.
- One merged top bar.
- No card overlaps another.

**Design target:** [«میز بازی‌ها: گروه‌ها ۱» › 21. دایس ترون (گروه د۱)](https://claude.ai/artifact/WtuLGubzzb81pLzevU1sP8#page-dice-throne) (CP2 passed). Sizes: `../../frames/group-d1/CP2.md`; frame: `../../frames/group-d1/bga-zones.md` §0.
**Structural reference:** not on BGA; nearest BGA game: **King of Tokyo** («ref/bga-capture/king-of-tokyo/» (فایل کارگاه طراحی؛ در این زیپ نیست)).
**Live table:** the tutorial `/tables/da2f4afa-8b4c-4751-bef7-44a5a1821b76`, measured in Claude in Chrome as Metiow (harness on robots.txt, pastes of 3 KB or less, one tab, paced 2.5 s).
- The tutorial shows GameView.
- Real tables will use the same view (SH6, option A).

## 1. Files
| file | what |
| --- | --- |
| `fit-proof.css` | the game's layout, scoped to `html.fp-dice-throne` (desktop ≥ 900, tablet/phone tabs < 900) |
| `fit-proof.js` | `FP_CFG['dice-throne']`: board selector, hover-zoom selector, tabs, zones and cards to measure |
| `../_shell/fit-proof-shell.{css,js}` | the group frame shared by all 11 games (§6.1) |
| `fit-proof.css` + «../_packed/» (فایل کارگاه طراحی؛ در این زیپ نیست) | the same code as pastes of 3 KB or less; order in «../LIVE-RUN.md» (فایل کارگاه طراحی؛ در این زیپ نیست) |
| «replica/» (فایل کارگاه طراحی؛ در این زیپ نیست) | offline results on the real renderer + engine (`group-d1-v2/replica/`), measure.json + PNGs |
| `live/SUMMARY.md` | the live numbers (§3) |
| `NOTES-proof.md` | the proof author's notes: replica test lines, zones, code rows, deviations, art |

## 2. Zone table (CP2 / reference → live DOM)
| CP2 zone | Live selector | How the proof does it |
|---|---|---|
| Dice strip («تاس‌های حمله»), dice 64 | `.dt-tray`: `.dt-dice`, `.dt-rolls`, `.dt-defdice`, `.dt-bar` | First row; a light card. Dice are 64 px, defence dice beside them, buttons at the end. On the live page the buttons go to the dock via `DockSlot`. |
| Opponent block | `.dt-board--opp` | Second row. The header «صفحهٔ حریف آموزشی، نگهبان روشنایی» comes from the section's `aria-label` (`::before`). |
| Combat strip | `.dt-log` (the renderer's last 3 events) | Light strip between the two boards. |
| Your block (gold ring) | `.dt-board--mine` | Fourth row. |
| Hero board, 1012 wide | `.dt-b > img` plus `button.dt-box` hotspots | 1012 px at 2560, 1920 and 1440. The hotspots scale with the board. |
| Meters (HP 88, CP 64, statuses) | `.dt-stats` | Left of the board as on CP2. Above the board when the column is under 1200 (1440) or at 2560, so the board stays 1012. |
| 2560: the two blocks side by side | `@container (min-width: 2150px)` | You on the right, the opponent on the left. Dice strip and combat strip span both. |
| In-felt turn pill | `.dt > .turn` | Hidden (the merged bar shows it). |
| Tab «نبرد» | `[data-fp-tab=fight]` | Dice strip, combat strip, your board. |
| Tab «حریف» | `[data-fp-tab=rival]` | Opponent board. |
| Hover | `.dt-dice .dt-die`, `.dt-defdice .dt-die` | ×2. Boards don't zoom (already full size). |

## 3. Measurements, live
Format: size[-tab] B(efore)/A(fter) page · flags (s = rail sticky) · audit fails · [covered, clipped, overlap, spill, offBoard, offX] · hover [tested, bad] · cards [w, h, count, overlaps].
```
1920x1080 B 1920x1080  f: 0,0,0,0,0,0 {"dice":[60,60,5,0],"boards":[260,92,2,0]}
2560x1215 A 2560x1215 s f: 0,0,0,0,0,0 hv1,0 {"dice":[64,64,5,0],"boards":[1012,359,2,0]}  (boards side by side)
1920x1080 A 1905x1090 s f: 0,0,0,0,0,0 hv1,0 {"dice":[64,64,5,0],"boards":[1012,359,2,0]}
1440x900 A 1425x1298 s f: 0,0,0,0,0,0 hv1,0 {"dice":[64,64,5,0],"boards":[1012,359,2,0]}
768x1024 «نبرد» A 753x1139 f: 0 hv1,0 {"dice":[64,64,5,0],"boards":[679,241,1,0]}
768x1024 «حریف» A 768x1024 f: 0 {"boards":[694,246,1,0]}
390x844 «نبرد» A 375x1004 f:boardFits (whole, below the fold) 0 hv1,0 {"dice":[56,56,5,0],"boards":[312,111,1,0]}
390x844 «حریف» A 390x844 f: 0 {"boards":[324,115,1,0]}
```
Before: the hero boards were 260×92 thumbnails. After: 1012×359 on desktop (the full board).
Open, code only (NOTES-proof.md (c) row 1): on phone the board is still the image at 312×111. The CP2 rule (wide board → HTML ability list on phone) needs the renderer to output that list; CSS can't create it.


Offline replica numbers (same proof, tutorial step from NOTES (a)): «replica/measure.json» (فایل کارگاه طراحی؛ در این زیپ نیست).

## 4. Images
- **Replica shots:** `replica/<size>[-tab].png` and «-full.png» (تصویر در این زیپ نیست؛ متن کافی است). Live screenshots time out in the extension, so the visual reference is the replica plus the CP2 artboards.
- **Target:** صفحهٔ همان بازی روی بوم (جدول Canvas map در `design/HANDOFF-ALL.md`).

## 5. Remaining deviations from CP2 (what CSS could not do)
- **Main issue, rule failure on tablet and phone:** the boards are the printed image at full row width (710×252 on tablet, 344×122 on phone). That is not the ability list the rule asks for, and on phone it is unreadable. `renderer.tsx` has no HTML ability list; the ability text exists only inside the PNG, so the «site's HTML ability list» CP2 mentions doesn't exist. Code change (c) row 1 is required.
- **Possible stopgap, not built:** `cfg.after` could put the board image URL into a CSS variable, so pseudo-elements show one crop per ability. This is for the coordinator to decide.
- **Board height 359, not 310:** the image's ratio is 874×310, so at 1012 wide it is 359 tall.
- **No hero portrait/name header or status chips beside the name:** the header is the `aria-label` text.
- **The combat strip is the last 3 events,** not CP2's attack summary.
- **Pyro and paladin dice are plain symbol faces:** their art is pending upstream, per the renderer comment at line 20.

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

### 6.2 Dice Throne, file:line
Repo: `E:/AI/Claude/bgv-fit/repo` (identical to the `665b380` copies for this game).

| file:line | Today | Change |
|---|---|---|
| renderer.tsx:55–95 (`HeroBoard`) | Board drawn only as the 874×310 image; ability text exists only inside the image (plus hotspot `aria-label`s for lit abilities) | **Required for tablet/phone (CP2 rule):** render an HTML ability list from `hero.abilities` (name, `needText(hero, a)`, `a.tiers.map(effText)`), one card per ability, lit when `abilityEffect` matches. Each item is a button when `attacks.has(i)`. Show it under 900 px instead of the image. CSS cannot create this list. |
| renderer.tsx:66 | The block's only title is the section `aria-label` | Add a visible header: name, hero, status chips («زخم ×۲», «سپر ×۱»). The proof prints the `aria-label`. |
| renderer.tsx:151, 167, 197 | Order: opponent board, tray, your board | CP2 order: dice strip first, then opponent, combat strip, you. The proof uses `order`. |
| renderer.tsx:198 | Combat line is the last-3 log, only when not framed | Add a real combat strip: attacker, ability, damage/heal, «X بعد از حمله با تاس‌های دفاع جواب می‌دهد». |
| renderer.tsx:150 | `TurnIndicator` in the felt | Hide it in the table shell (the bar shows it). |
| renderer.css:5–6 | Board `--bw: 340px` (opponent 260) | 1012 for both (proof line 5). |
| renderer.css:13–16 | HP 72 / CP text-only | HP 88 and CP 64 rings (proof lines 8–11). |
| renderer.css:33–34 | Dice 60 | 64 (proof line 23). |
| renderer.css:49–56 | At ≤ 480 the HP/CP turn into pills; with the larger rings the numbers fall outside | Keep the rings (proof's phone block). |

## 7. Open
- Game art the CP2 target uses that the site doesn't ship (for the owner's GPT list):

- **Dice faces:** pyro, paladin and shadow-4 are missing. The site ships warrior 1–6 and shadow 1, 2, 3, 5, 6.
- **Boards and statuses:** CP2 uses the site's own boards and status icons. Nothing else is missing.
