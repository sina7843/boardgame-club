# Group D1 v2, CP3 live matrix (2026-11-29, Claude in Chrome as Metiow, tutorial tables, GameView)

**Pass** = no inner scroll (log feed excluded) · no sideways overflow · top bar fits · 0 card overlaps · audit v2.1 covered / clipped / overlap / spill / offBoard all 0 · hover portal tested 1 / bad 0 where the game has a zoom.
**boardFits** on tablet/phone tabs that hold no board, or a board that is whole but below the fold, is not a fail (leader note, Gaia CP3).

| game | 2560×1215 | 1920×1080 | 1440×900 | 768 tabs | 390 tabs | key size, live (reference) | live fixes during the run |
|---|---|---|---|---|---|---|---|
| Catan | pass | pass | pass | pass (3) | pass (3) | hex 166 / 146 / 120 (BGA 158 / 140 / 117); hand cards 148×228 / 130×200 (BGA 141×212 / 126×189) | rail names wrap (shell); dev-card help text moved to the hover; 2560 card size |
| Carcassonne | pass | pass | pass | pass (2) | pass (2) | tiles 100 / 96 / 96 (BGA 89) | board selector copied into the frame window (runner) |
| Azul | pass | pass | pass | pass (4) | pass (4) | factory tiles 68 / 89 / 78 (BGA 67 / 87 / 76; raised offline after CP3); board tiles 63 (BGA 62) | phone board bleed (100vw counted the scrollbar) |
| King of Tokyo | pass | pass | pass | pass (3) | pass (3) | shop/kept cards 174×185 (BGA 132×185); Tokyo 420 | – |
| Heat | pass | pass | pass | pass (4) | pass (4) | hand cards 225×362 (BGA 225×363); circuit 1100 / 1240 / 1027 (BGA 1031) | – |
| Century | pass | pass | pass | pass (3) | pass (3) | cards 124×172 (Splendor 124×164) | – |
| Citadels | pass | pass | pass | pass (4) | pass (4) | cards 149 wide (Sea Salt & Paper 149×208); phone 94 | phone track spill; shell phone gutters 6 px |
| Cryptid | pass | pass | pass | pass (3) | pass (3) | map 1240 / 1113 / 1027 (hex ≈ 100 / 90 / 83; Carcassonne tile 89) | – |
| Dice Throne | pass | pass | pass | pass (3) | pass (3) | hero boards 1012×359; dice 64 | – |
| Dominion | pass | pass | pass | pass (3) | pass (3) | supply 130×166, hand 140×179 (Splendor 124×164) | phone supply spill |
| El Dorado | pass | pass | pass | pass (4) | pass (4) | market 120×158, hand 150×197; map whole in the first screen at 1920 | tablet and phone market spill |

Open points (code, not provable by CSS; see each game's NOTES-proof.md (c) and live/SUMMARY.md):
1. **Dice Throne phone:** the board is still the image, at 312×111. The CP2 rule needs the renderer to output an HTML ability list.
2. **Small gaps under the references:**
   - Heat circuit at 1440: 1027 vs 1031.
   - Cryptid map at 1440: hex ≈ 83 vs Carcassonne's 89 tile; the live column is 1059 px wide.
3. **Azul phone wall tiles:** 27 px (BGA's phone view is a 12 px overview).
4. **Real tables:** the leader chose option A (`group-d2-v2/cp3/SHELL-6.1.md`): real tables render in GameView's BGA variant, which this proof covers.

Per game: `games/<slug>/live/SUMMARY.md` (lines, before/after). Proof files: `games/<slug>/fit-proof.{css,js}`, shell «games/_shell/» (فایل کارگاه طراحی؛ در این زیپ نیست), pastes «games/_packed/» (فایل کارگاه طراحی؛ در این زیپ نیست) + `games/<slug>/live-chunks/` (all regenerated with the live fixes).
