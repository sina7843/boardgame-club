# Heat live proof (2026-11-29, tutorial dddd598c…)
```
1920x1080 B 1905x2017  f:boardFits 0,0,0,0,0,0 {"hand":[53,85,7,0],"racer":[1457,68,2,0]} circuit 1457×925
2560x1215 A 2545x2153 s f: 0,0,0,0,0,0 {"hand":[225,362,7,0]} circuit 1240×787
1920x1080 A 1905x2064 s f: 0,0,0,0,0,0 {"hand":[225,362,7,0]} circuit 1100×698 (whole in the first screen)
1440x900 A 1425x2201 s f: 0,0,0,0,0,0 {"hand":[212,341,7,0]} circuit 1027×652
768x1024 «مسیر» A 753x1108 f: 0 circuit 683×433
768x1024 «داشبورد من» A 753x2407 f:boardFits (no circuit) 0 {"hand":[225,362,7,0]}
768x1024 «رقیب‌ها» A f:boardFits (no circuit) 0
390x844 «مسیر» A 375x868 f: 0 circuit 305×194
390x844 «داشبورد من» A 375x2807 f:boardFits (no circuit) 0 {"hand":[147,236,7,0]}
390x844 «رقیب‌ها» A 375x856 f:boardFits (no circuit) 0
```
- **Before:** hand cards were 53×85, and the circuit ran 1457 px wide, taller than the screen.
- **After:** cards 225×362 (BGA 225×363) and 212×341 at 1440 (BGA 197×318). The circuit is 1100 / 1240 / 1027 (BGA 1031 at ≥ 1440).
- **To check:** at 1440 the circuit is 1027, 4 px under BGA's 1031.
- **No hover:** the hand is already at BGA's full card size.
- **Deviations:** see NOTES-proof.md (d). Rivals are rows in the race panel, and the circuit is the renderer's SVG.
