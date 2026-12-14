# Cryptid live proof (2026-11-29, tutorial b109b8fe…)
```
1920x1080 B 1905x1670     f:boardFits 0,0,0,0,0,0 {"map":[832,745,1,0]} b398,407,832,745
2560x1215 A 2545x1663   s  f:boardFits* 0,0,0,0,0,0 {"map":[1240,1110,1,0]} b542,328,1240,1110
1920x1080 A 1905x1549   s  f:boardFits* 0,0,0,0,0,0 {"map":[1113,997,1,0]} b285,328,1113,997
1440x900 A 1425x1548   s  f:boardFits* 0,0,0,0,0,0 {"map":[1027,920,1,0]} b88,404,1027,920
768x1024 A 753x1347     f:boardFits* 0,0,0,0,0,0 {"map":[663,594,1,0]} b60,569,663,594
768x1024-clue / -players A  f:boardFits (no map in this tab) 0,0,0,0,0,0
390x844 A 375x1009     f: 0,0,0,0,0,0 {"map":[285,255,1,0]}
390x844-clue / -players A  f:boardFits (no map in this tab) 0,0,0,0,0,0
```
\* boardFits: the map is whole but taller than the first screen; the page scrolls (leader note, Gaia CP3: not a fail under rule 2).
Deviation: at 1440 the live column is 1059 wide, so the map is 1027 (hex ≈ 83 px; CP2 artboard 1113, reference Carcassonne tile 89). Wider would overflow the column.

**Edited after the live run (proof author, 2026-11-29 03:01):** small fixes; re-checked on the replica at 2560, 1920 and 1440 (and 390 for King of Tokyo). Inner scroll none, overlaps 0, fails only boardFits for a board that is whole but below the fold.
