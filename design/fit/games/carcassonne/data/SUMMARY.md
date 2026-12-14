# Carcassonne live proof (2026-11-29, tutorial eeb97f8d…)
Format: size[-tab] B/A page flags fails n[covered,clipped,overlap,spill,offBoard,offX] hover cards board
```
1920x1080 B 1920x1080     f: 0,0,0,0,0,0 hvnull {"tile":[64,64,8,0]} b646,222,320,320
2560x1215 A 2560x1215   s  f: 0,0,0,0,0,0 hvnull {"tile":[100,100,8,0]} b872,113,500,500
1920x1080 A 1920x1080   s  f: 0,0,0,0,0,0 hvnull {"tile":[96,96,8,0]} b562,113,480,480
1440x900 A 1440x900   s  f: 0,0,0,0,0,0 hvnull {"tile":[96,96,8,0]} b322,253,480,480
768x1024 A 753x1195     f: 0,0,0,0,0,0 hvnull {"tile":[80,80,8,0]} b192,600,400,400
768x1024-players A 768x1024     f:boardFits (no board in this tab)
390x844 A 375x1078     f:boardFits (board whole, below the fold) 0,0,0,0,0,0 {"tile":[57,57,8,0]} b61,600,283,283
390x844-players A 390x844     f:boardFits (no board in this tab)
```
Tiles 96/100 (BGA 89) at desktop; no hover zoom in the target (BGA has none). Live fix: `__bgvBoardSel` must be copied into the frame window (runner patched).
