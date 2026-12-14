# Citadels (دژ) v2: BGA layout on the live page (CP3, 2026-11-29)

**Rule 2 (owner, 2026-11-27): exactly like BGA.**
- The page scrolls.
- No component scrolls inside itself; the log feed is the only exception.
- Nothing is shrunk to fit one screen.
- Cards are at least the reference's size.
- One merged top bar.
- No card overlaps another.

**Design target:** [«میز بازی‌ها: گروه‌ها ۱» › 23. دژ (گروه د۱)](https://claude.ai/artifact/WtuLGubzzb81pLzevU1sP8#page-citadels) (CP2 passed). Sizes: `../../frames/group-d1/CP2.md`; frame: `../../frames/group-d1/bga-zones.md` §0.
**Structural reference:** not on BGA (only Citadels Duel, never captured); nearest captured BGA game: **Sea Salt & Paper** («ref/bga-capture/sea-salt-paper/» (فایل کارگاه طراحی؛ در این زیپ نیست)).
**Live table:** the tutorial `/tables/e925cf95-e635-4cdd-b09a-ac3b5b6bb597`, measured in Claude in Chrome as Metiow (harness on robots.txt, pastes of 3 KB or less, one tab, paced 2.5 s).
- The tutorial shows GameView.
- Real tables will use the same view (SH6, option A).

## 1. Files
| file | what |
| --- | --- |
| `fit-proof.css` | the game's layout, scoped to `html.fp-citadels` (desktop ≥ 900, tablet/phone tabs < 900) |
| `fit-proof.js` | `FP_CFG['citadels']`: board selector, hover-zoom selector, tabs, zones and cards to measure |
| `../_shell/fit-proof-shell.{css,js}` | the group frame shared by all 11 games (§6.1) |
| `fit-proof.css` + «../_packed/» (فایل کارگاه طراحی؛ در این زیپ نیست) | the same code as pastes of 3 KB or less; order in «../LIVE-RUN.md» (فایل کارگاه طراحی؛ در این زیپ نیست) |
| «replica/» (فایل کارگاه طراحی؛ در این زیپ نیست) | offline results on the real renderer + engine (`group-d1-v2/replica/`), measure.json + PNGs |
| `live/SUMMARY.md` | the live numbers (§3) |
| `NOTES-proof.md` | the proof author's notes: replica test lines, zones, code rows, deviations, art |

## 2. Zone table (CP2 / reference → live DOM)
| CP2 zone | Live selector | How the proof does it |
|---|---|---|
| Centre block: characters in call order, 4 per row, 149 wide | `.ct2__track > .ct2-slot > .ct2-ch` | Grid `repeat(4, 149px)`, call order 1→8 from the right as in CP2. The box and the heading «شخصیت‌های این دور، به ترتیب صدا زدن» are on the track (`::before`). Holder and «دزدیده» show under each card. |
| District deck / round line | `.ct2__round` («دور ۷، تاج: …، دسته: ۳۳») | A plate above the track. |
| Draft pool (while picking) | `.ct2__pool` | Takes the track's place in the centre (the renderer hides the track while picking). |
| Players column | `.ct2__cities`, `.ct2__me` (both `display: contents`) | Column 2 of a grid. The centre spans all rows, so both stacks start at the top. |
| Your block: characters, hand, strip, city | `.ct2__mine`, `.ct2__hand`, end button, `.ct2-city--me` | Fixed rows 1–6 in column 2. One gold-ringed box behind them (`.ct2::after`). The «دست شما» label is a `::before`. |
| Income/keep tools, ability panel | `.ct2__bar`, `.ct2__ability` | Placed inside your block above the hand (they are your actions). |
| Name strip | `.ct2-city__head` | Light strip: name, gold, cards, score; «شهر ۶/۸» at the end. |
| City row | `.ct2-city__row .ct2-d` | Cards 149 wide (194 tall: the art's ratio). |
| Opponent blocks | `.ct2-city:not(.ct2-city--me)` | Auto-placed under your block. |
| In-felt turn pill | `.ct2 > .turn` | Hidden (the merged bar shows it). |
| Column below 1440 (1440×900) | — | One column: centre on top, players below, as CP2 does at 1440. |
| Tab «شخصیت‌ها» | `[data-fp-tab=round]` | Round line, track or pool, tools. |
| Tab «دست و شهر من» | `[data-fp-tab=mine]` | Your characters, tools, hand, your city. |
| Tab «شهرها» | `[data-fp-tab=cities]` | Opponents' blocks only. |
| Phone | — | Cards 94 wide after the live-run patch (CP2: 103), 3 per row. Felt padding is cut to 2 px on phone. |

**Hover:** works for character and district cards (×1.6). The zoom selector skips cards the active tab hides.

## 3. Measurements, live
Format: size[-tab] B(efore)/A(fter) page · flags (s = rail sticky) · audit fails · [covered, clipped, overlap, spill, offBoard, offX] · hover [tested, bad] · cards [w, h, count, overlaps].
```
1920x1080 B 1920x1080  f:boardFits 0,0,0,0,0,0 {"chars":[64,94,8,0],"hand":[67,87,1,0],"cities":[46,60,12,0]}
2560x1215 A 2545x1537 s f:boardFits* 0,0,0,0,0,0 hv1,0 {"chars":[149,163,8,0],"hand":[149,194,1,0],"cities":[149,194,12,0]}
1920x1080 A 1905x1537 s f:boardFits* 0,0,0,0,0,0 hv1,0 same cards
1440x900 A 1425x2029 s f:boardFits* 0,0,0,0,0,0 hv1,0 same cards
768x1024 «شخصیت‌ها» A 753x1065 f:boardFits* 0,0,0,0,0,0 hv1,0 {"chars":[149,163,8,0]}
768x1024 «دست و شهر من» A 753x1477 f:boardFits* 0 hv1,0 {"hand":[149,194,1,0],"cities":[149,194,6,0]}
768x1024 «شهرها» A 753x1043 f:boardFits* 0 hv1,0 {"cities":[149,194,6,0]}
390x844 «شخصیت‌ها» A 375x1084 f:boardFits* 0,0,0,0,0,0 hv1,0 {"chars":[94,102,8,0]}
390x844 «دست و شهر من» A 375x1259 f:boardFits* 0 hv1,0 {"hand":[94,122,1,0],"cities":[94,122,6,0]}
390x844 «شهرها» A 375x898 f:boardFits* 0 hv1,0 {"cities":[94,122,6,0]}
```
\* Citadels has no board, so audit v2.1 finds none (boardFits needs one); not a layout fault.
Live fixes: the phone track and ability bar spilled .ct2 by 16 px. Fixed with phone cards at 94 px (reference Sea Salt & Paper: 87×121 at 390) and shell phone gutters of 6 px (the stage was 313 of 375 px).
Desktop cards 149 wide (SSP 149×208): characters 149×163 (square portrait + name), districts 149×194.


Offline replica numbers (same proof, tutorial step from NOTES (a)): «replica/measure.json» (فایل کارگاه طراحی؛ در این زیپ نیست).

## 4. Images
- **Replica shots:** `replica/<size>[-tab].png` and «-full.png» (تصویر در این زیپ نیست؛ متن کافی است). Live screenshots time out in the extension, so the visual reference is the replica plus the CP2 artboards.
- **Target:** صفحهٔ همان بازی روی بوم (جدول Canvas map در `design/HANDOFF-ALL.md`).

## 5. Remaining deviations from CP2 (what CSS could not do)
- **Character cards are 149×163, not 149×208.** The art's ratio is kept, and name and status aren't on the card (see c).
- **District cards are 149×194**, for the same reason (art ratio).
- **No deck card, no opponent card backs, no «شخصیت: …» in the strip.** The DOM doesn't render them (see c).
- **The centre's round line is text,** not a deck card.
- **The ability plate is in your block** (CP2 has the actions in the top bar). In the round tab it sits under the track.
- **Small art scaled up:** the faces look soft at 149 px.
- **Phone cards 94 px, not 103:** the live-run patch for the 375 px live viewport.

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

### 6.2 Citadels, file:line
Repo: `E:/AI/Claude/bgv-fit/repo` (identical to the `665b380` copies for this game).

| file:line | Today | Change |
|---|---|---|
| renderer.tsx:9–16, 19–35 (art imports) | Character art is 80×88 px and district art 80×104 px | At 149 px (CP2) and in the ×1.6 zoom these are 1.9–3× upscaled and blurry. Ship ≥ 300 px faces, or draw the cards as HTML (art square + name + colour line), as CP2 does with the 200 px portraits. |
| renderer.tsx:54–58 `CharToken` | Portrait image only; name printed in the art, no status line | Add the name and a status caption under the art («اکنون · سارا», «کشته شد», «کنار گذاشته (رو)»). Today only the holder shows (line 107). |
| renderer.tsx:100 | Round/crown/deck as one text line | Draw the district deck as a card back with the count («۴۱ کارت بنا») and the rules note beside it (CP2 centre block). |
| renderer.tsx:144–158 | Opponent hands are a count only («۲ کارت», line 151, and only when not framed) | Render a row of card backs per opponent (CP2 «۳ کارت در دست»). |
| renderer.tsx:147–154 | Strip has no current character | Add «شخصیت: …» (or «پنهان») to the strip. |
| renderer.tsx:160–174 | Your hand is a separate section after all cities | Render your hand inside your own city block, above the strip (CP2 hand row / strip / city row). |
| renderer.tsx:99 | `TurnIndicator` in the felt (GameView, not framed) | Hide it when the shell shows status in the bar. |
| renderer.css:10–11, 72–73 | District cards 4.2rem (hand) / 2.9rem (city) | Both 149 px wide (proof line 12). |
| renderer.css:19, 23, 64 | Track: `repeat(8, 1fr)` squeezed into 36rem, tokens max 4rem | `repeat(4, 149px)` (proof line 14). |
| renderer.css:42 | Cities: `auto-fit minmax(17rem, 1fr)` side by side | One block per player stacked in a 720 column next to a 648 centre block (proof lines 36–64). |

## 7. Open
- Game art the CP2 target uses that the site doesn't ship (for the owner's GPT list):

- **Large character portraits (CP2 uses 200 px `ch-*.webp`).** The site ships only 80×88 `cit-c-*.png`.
- **District scene art per colour («d-yellow/blue/green/red.webp» (تصویر در این زیپ نیست؛ متن کافی است)).** The site ships 17 small 80×104 printed faces.
- **District deck back:** CP2 draws a CSS stripe; the site ships no card back.
