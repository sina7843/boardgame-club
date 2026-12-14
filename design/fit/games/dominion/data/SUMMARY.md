# Dominion live proof (2026-11-29, tutorial 5778267c…)
```
1920x1080 B 1920x1080  f:boardFits 0,0,0,0,0,0 {"supply":[58,74,16,0],"hand":[84,108,5,0]}
2560x1215 A 2560x1215 s f:boardFits* 0,0,0,0,0,0 hv1,0 {"supply":[130,166,16,0],"hand":[140,179,5,0]}
1920x1080 A 1905x1124 s f:boardFits* 0,0,0,0,0,0 hv1,0 same
1440x900 A 1425x1124 s f:boardFits* 0,0,0,0,0,0 hv1,0 same
768x1024 «ذخیره» A 753x1570 f:boardFits* 0 hv1,0 {"supply":[140,179,16,0]}
768x1024 «دست و دسته» A 753x1225 f:boardFits* 0 hv1,0 {"hand":[140,179,5,0]}
390x844 «ذخیره» A 375x1498 f:boardFits* 0 hv1,0 {"supply":[104,133,16,0]}
390x844 «دست و دسته» A 375x1314 f:boardFits* 0 hv1,0 {"hand":[104,133,5,0]}
```
\* Dominion has no board, so audit v2.1 finds none; not a layout fault.
Before: supply cards were 58×74 (unreadable) and hand cards 84×108. After: supply 130×166 (Splendor 124×164) and hand 140×179. Live fix: the phone supply spilled by 9 px; phone cards are now 104 wide (Splendor's phone cards are 60×81).
