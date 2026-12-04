# Azul live proof (2026-11-29, tutorial 28c73eb1…)
```
1920x1080 B 1905x1661  f:boardFits 0,0,0,34,0,0 {"factory":[110,110,5,0],"board":[590,386,2,0],"walltile":[46,46,25,0]}
2560x1215 A 2545x1502 s f: 0,0,0,34,0,0 {"factory":[200,200,5,0],"board":[804,526,2,0],"walltile":[63,63,25,0]}
1920x1080 A 1905x1502 s f: 0,0,0,34,0,0 {"factory":[200,200,5,0],"board":[804,526,2,0],"walltile":[63,63,25,0]}
1440x900 A 1425x1803 s f:boardFits* 0,0,0,34,0,0 {"factory":[180,180,5,0],"board":[804,526,2,0],"walltile":[63,63,25,0]}
768x1024 «کارخانه‌ها» A 753x1079 f:boardFits (no board in this tab) 0,0,0,9,0,0 {"factory":[160,160,5,0]}
768x1024 «صفحهٔ من» A 753x1213 f: 0 {"board":[683,447,1,0],"walltile":[54,54,25,0]}
768x1024 «حریفان» A 753x1089 f: 0,0,0,25 {"board":[683,447,1,0]}
390x844 «کارخانه‌ها» A 375x1640 f:boardFits (no board) 0,0,0,9 {"factory":[160,160,5,0]}
390x844 «صفحهٔ من» A 375x1041 f: 0,0,0,1 {"board":[341,223,1,0],"walltile":[27,27,25,0]}
390x844 «حریفان» A  f:boardFits (no board)
```
- **Spill** (not a pass criterion): the tile images overflow their `.az-tile` span by 6–12 px. This is already true before the proof (34 at 1920 before), and it is renderer art (a shadow/inset), not layout.
- **Factory tiles (after the leader's CP3 note, offline):** raised from 64 to 68 / 89 / 78 at 1920 / 2560 / 1440 (BGA 67 / 87 / 76), discs 212 / 272 / 240. Replica re-check: no inner scroll, no overlap, fails none at 1920 and 2560. The CP2 artboards already had 68 / 89 / 78.
- **Wall tiles:** 63 (BGA 62).
- **Live fixes:**
  - The phone board bleed used 100vw, which counts the scrollbar and gave 8 px of sideways overflow; it now uses the measured gutter.
  - The collector now measures sideways overflow against `clientWidth`.
- **Deviation:** the phone wall tiles are 27 px (the replica gave 31). BGA's phone view shows a 12 px overview.
