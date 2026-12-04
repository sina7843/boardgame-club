# Dice Throne live proof (2026-11-29, tutorial da2f4afa…)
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
