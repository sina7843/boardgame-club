# El Dorado live proof (2026-11-29, tutorial 32d8ef76…)
```
1920x1080 B 1905x1654  f:noOverlap 0,0,3,0,0,0 {"market":[54,71,16,0],"hand":[108,142,4,3]}  (hand cards overlapping)
2560x1215 A 2545x1533 s f: 0,0,0,0,0,0 hv1,0 {"market":[120,158,16,0],"hand":[150,197,4,0]} map 700×1033
1920x1080 A 1905x1414 s f: 0,0,0,0,0,0 hv1,0 same cards; map 620×914, whole in the first screen
1440x900 A 1425x1961 s f:boardFits* 0 hv1,0 same cards; map 620×914 (whole, page scrolls)
768x1024 «نقشه» A 753x1594 f:boardFits* 0  map 699×1031
768x1024 «بازار» A 753x1304 f:boardFits (no map) 0 hv1,0 {"market":[124,163,16,0]}
768x1024 «دست من» A f:boardFits (no map) 0 hv1,0 {"hand":[130,171,4,0]}
390x844 «نقشه» A 375x1032 f:boardFits* 0 map 321×469
390x844 «بازار» A 375x1451 f:boardFits (no map) 0 hv1,0 {"market":[100,131,16,0]}
390x844 «دست من» A 375x976 f:boardFits (no map) 0 hv1,0 {"hand":[112,147,4,0]}
```
- **Before:** hand cards overlapped (3 overlaps), and market cards were 54×71.
- **After:** market 120×158 and hand 150×197 on desktop; no overlap anywhere.
- **Live fixes:**
  - At 768 the market row spilled by 11 px; market cards are now 124 wide.
  - At 390 the market row spilled by 23 px; market cards are now 100 wide (Heat, the reference, has 37×59 phone cards).
