# King of Tokyo live proof (2026-11-29, tutorial 2a0e4e25…)
```
1920x1080 B 1905x1125  f:noOffBoard 0,0,0,0,1,0 {"shop":[163,96,3,0],"boards":[416,224,2,0]} Tokyo 224
2560x1215 A 2560x1215 s f: 0,0,0,0,0,0 hv1,0 {"shop":[174,185,3,0],"boards":[440,235,2,0]} Tokyo 420
1920x1080 A 1905x1139 s f: 0,0,0,0,0,0 hv1,0 {"shop":[174,185,3,0],"boards":[440,235,2,0]} Tokyo 420 (whole in the first screen)
1440x900 A 1425x1139 s f:boardFits* 0 hv1,0 same cards; Tokyo whole, its lower part below 900 (as on BGA, whose table is 1275 tall at 1440)
768x1024 «توکیو و تاس» A 753x1456 f:boardFits* 0 hv1,0 {"shop":[136,170,3,0]}
768x1024 «هیولاها» A 753x1028 f:boardFits (no Tokyo in this tab) 0 {"boards":[440,208,2,0]}
390x844 «توکیو و تاس» A 375x1517 f:boardFits* 0 hv1,0 {"shop":[136,170,3,0]} Tokyo 301
390x844 «هیولاها» A 375x1015 f:boardFits (no Tokyo) 0 {"boards":[301,208,2,0]}
```
Before: shop cards were 163×96 (wide, short) and Tokyo 224 px, with one piece off the board. After: shop and kept cards 174×185 (BGA 132×185) and Tokyo 420 (BGA board 420×400).
\* whole, below the fold; the page scrolls.

**Edited after the live run (proof author, 2026-11-29 03:01):** small fixes; re-checked on the replica at 2560, 1920 and 1440 (and 390 for King of Tokyo). Inner scroll none, overlaps 0, fails only boardFits for a board that is whole but below the fold.
