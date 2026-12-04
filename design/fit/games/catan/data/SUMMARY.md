# Catan live proof (2026-11-29, Claude in Chrome, tutorial table 49481650…)
| size / tab | page | inner | audit fails | covered,clipped,overlap,spill,offBoard,offX | hover | cards (w×h ×n, overlaps) | board |
|---|---|---|---|---|---|---|---|
| 1920 before | 1905×1588 | 0 | – | 0,0,0,0,0,0 | – | hand 112×185 ×5 | 875 wide |
| 2560 | 2545×1740 | 0 | none | 0,0,0,0,0,0 | 1/0 | hand 148×228 ×5, dev 148×228, 0 | 1022 (hex 166) |
| 1920 | 1905×1562 | 0 | none | 0,0,0,0,0,0 | 1/0 | hand 130×200 ×5, dev 130×200, 0 | 898 (hex 146) |
| 1440 | 1425×1464 | 0 | none | 0,0,0,0,0,0 | 1/0 | 130×200, 0 | 738 (hex 120) |
| 768 «نقشه» | 753×1548 | 0 | boardFits (whole, below the fold) | 0 | – | – | 679 |
| 768 «دست من» | 753×1323 | 0 | boardFits (no board in this tab) | 0 | 1/0 | 108×166 ×5, 0 | – |
| 768 «بازیکنان» | 768×1024 | 0 | boardFits (no board in this tab) | 0 | – | – | – |
| 390 «نقشه» | 375×1132 | 0 | boardFits (whole, below the fold) | 0 | – | – | 301 |
| 390 «دست من» | 375×1600 | 0 | boardFits (no board in this tab) | 0 | 1/0 | 108×166 ×5, 0 | – |
| 390 «بازیکنان» | 390×844 | 0 | boardFits (no board in this tab) | 0 | – | – | – |
Bar never overflows (desktop), rail sticky at all desktop sizes, no sideways overflow. Fixed during the run: rail names wrap (shell), dev help text in the hover, 148×228 cards at 2560 (container is .ct, threshold 2100).
