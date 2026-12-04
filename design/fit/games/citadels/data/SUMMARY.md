# Citadels live proof (2026-11-29, tutorial e925cf95…)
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
