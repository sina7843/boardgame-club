# Group D: the shell for real tables (§6.1, shared by all 11 games)

**Decided by the leader (2026-11-29): option A.** These 11 games render through `GameView`'s BGA variant for BOTH real and tutorial tables, as the heavy games do. That keeps the owner's rule «tutorial = same frame as the real game» and allows page scroll. The code item is CODE-CHANGES v2 **SH6**, with a per-game `BGA_LAYOUT` set; each REPORT §6.1 has the row.

The repo checked is `E:/AI/Claude/bgv-fit/repo` (main as checked out for the fit pass).

## What exists today
| table kind | view | shell | page scroll |
| --- | --- | --- | --- |
| tutorial | `GameView` (`apps/web/src/pages/Table.tsx:523`) | `.tbl-screen` without `--bga` (`Table.tsx:701`): game bar, a 360 rail (`table.css:80` is for `--bga` only; the base rail var comes from the DS `TableScreen`), the felt with the renderer, and the ActionDock with the tutorial card | yes (`.tbl-screen{min-block-size:100dvh}`, `table.css:27`) |
| **real group D table** (active or finished, not tutorial) | **`FrameView`** (`Table.tsx:849`, chosen at `:1484`) | `.tbl-gf`, which is **`position: fixed; inset: 0; overflow: hidden`** (`table.css:246`). Around it: a 380 rail (`.gf-body`, `table.css:255`) with `overflow: auto` (`.gf-rail`, `table.css:262`), a seats bar, and a bottom dock | **no**: the whole table is locked to one screen, and the rail scrolls inside itself |

The CP3 proof can only run on the tutorial tables, so it proves the layout inside `GameView`. Rule 2 says the page scrolls exactly like BGA's, with no component scrolling inside itself. **As written, `FrameView` can't meet rule 2 for any group D game**, so a real table would still look like the rejected one-screen pass.

## Options
**A (recommended): one shell.** Real group D tables use `GameView` in its BGA variant, as the five heavy games already do.
- Add the 11 bundle refs to a set like `BGA_LAYOUT` in `apps/web/src/games/renderers.tsx:155`. `CONFIRMS_IN_RENDERER` mixes in confirm behaviour, so a separate set is cleaner.
- `GameView` then adds `tbl-screen--bga tbl-screen--<game>` for these games (`Table.tsx:701`), and they skip `FrameView` at `:1484`.
- Result: tutorial and real table share one DOM. The proved `fit-proof.css` becomes the renderer and shell CSS for both, and there is one shell to maintain (with the heavy games).

**B: keep `FrameView`, and make it behave like BGA.**
- `.tbl-gf` becomes `position: static; overflow: visible`.
- `.gf-body` becomes `240px minmax(0,1fr)`.
- `.gf-rail` loses `overflow: auto`, and is sticky only when it fits.
- The seats bar and bottom dock merge into the top bar.
- Every group D proof would then need a second, FrameView version, with two shells to keep in step. Not recommended.

The per-game §6.2 rows (renderer files) are the same either way. The shell rows are in each REPORT §6.1, numbered SH1–SH15 as in CODE-CHANGES v2.
