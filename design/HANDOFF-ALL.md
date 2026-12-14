# boardgameverse: the one developer handoff (ALL, 2026-11)

You are applying the complete design handoff of **boardgameverse.ir** (repo `github.com/sina7843/boardgame-club`, pnpm monorepo, games in `games/<slug>`). This file is the single source of instructions for this handoff. `/bgv-start` reads it every session.

Everything here was merged from six earlier deliveries, in this order. Where two of them shipped the same path, the later one won:
1. Complete-2026-11: design system v2.4.3, site pages, every game package and its `RULES.md`.
2. Chess v1.3, which replaces the chess v1.2 that was inside Complete.
3. Live-site fixes of 1 Azar: `design/live-fix/` and favicon v2.4.4.
4. Fit layout v2.0, the five heavy games with BGA structure.
5. Fit layout v2.1, the 62 group games.
6. The Jaipur discard-pile update.

This is the **lean** handoff, which contains only what is needed to implement. `docs/CONTENTS.md` (at the zip root) lists what was kept and what was dropped.

- **Images:** no rendered, reference or BGA images ship. The visual target is the canvases (see "Canvas map" at the end). They are for the human developer: **Claude Code can't open claude.ai artifacts.** Claude Code works from these specs:
  - the `.md` specs and px tables (`design/fit/games/<slug>/REPORT.md`, `design/fit/GLOBAL-SPEC.md`);
  - the proof CSS and JS (`fit-proof.css`, `fit-proof.js`);
  - each frame's HTML source (`design/fit/games/<slug>/artboards/<name>.html`);
  - the old table designs' HTML source (`design/games/<pkg>/reference/{html,dc}/`).
- **Art:** art already in the repo was removed from the zip. This zip was diffed against `boardgame-club` main @ `665b380` (2 Azar). Art files that commit already holds with the same bytes are not shipped; `design/games/ART-IN-REPO.json` maps each one to its repo path. Every file in `design/fit/assets/OUT` (1,101) is new, so `COPY-MAP.json` is complete.

## Which document wins
- **Table layout** (zones, sizes, rail, bar, tutorial card, tabs, scrolling): `design/fit/GLOBAL-SPEC.md` (v3.2), then `design/fit/CODE-CHANGES.md` (v3), then `design/fit/games/<slug>/REPORT.md`.
  - These override any layout in `design/games/*/HANDOFF.md`, `layout.json` and `reference/`.
  - The old shared group frame (`FrameView`) is retired (SH6): real and tutorial tables use the BGA variant of `GameView`.
- **Rules, art, components, copy, seat colours, test hooks:** `design/games/<pkg>/` (HANDOFF, COMPONENTS, `RULES.md`, `art/`). Fit does not change any of these.
- **Chess:** `design/games/chess/` (v1.3). Chess is outside the fit work: anything its documents leave open follows Chess.com.
- **Design system:** `design/CLAUDE.design-system.md` and `design/system/`. Never edit DS files from a game.
- If two documents still disagree, the newer one wins: fit v3.2 over Complete, and chess v1.3 over chess v1.2. Write the case in the PR.

## Phases (one phase = one branch + one PR + its QA)
`/bgv-start` runs these in order. It detects what is already in the repo, and skips or verifies those phases.

| # | Phase id | Build | QA (must pass) | Evidence that it is done |
| --- | --- | --- | --- | --- |
| 1 | `ds-pages` | `node design/install.mjs`, then `/bgv-implement` | `/bgv-qa` | `design/qa/summary.md` verdict passes |
| 2 | `chess` | `/bgv-chess-implement` if the chess table is not on v1.x; else `/bgv-chess-livefix` | `/bgv-chess-qa` | `design/qa/chess/VERDICT.md` passes and every item of `design/games/chess/livefix/CHESS-FIX-SPEC.md` is closed |
| 3 | `live-site-fix` | `/bgv-live-site-fix` (`design/live-fix/FIX-LIVE-SITE.md`) | the "چطور چک کنی" check of each item, run by the same command | `docs/evidence/live-fix/VERDICT.md` passes |
| 4 | `fit-shell` | `/bgv-fit H0` | `/bgv-fit-qa` | shared shell in code (`BarSlotHost`, `BGA_LAYOUT`, tutorial in the real frame) and `docs/evidence/fit/VERDICT.md` |
| 5 | `heavy` | per game, H1 to H5: pre-check, then `/bgv-fit Hn` | `/bgv-fit-qa <slug>`, plus `/bgv-<pkg>-qa` for rules and components | for each game, `docs/evidence/fit/report.json` is 9/9 green at 6 sizes and screenshots match `design/fit/games/<slug>/artboards/` |
| 6 | `groups` | per stage, G1 to G6: pre-check, then `/bgv-fit Gn`; then A0, `node design/fit/assets/copy-assets.mjs` | `/bgv-fit-qa <slugs>`, plus `/bgv-group<x>-qa` | the same as phase 5, for every game of the stage |

The stage list (H0, H1–H5, G1–G6, A0, with the games of each) lives in one place: `design/fit/CODE-CHANGES.md` §۰. `/bgv-fit` reads it from there.

**Pre-check (phases 5 and 6).** Fit changes the layout of games that are already playable on the site. Before `/bgv-fit` touches a game:
- confirm the game itself is implemented: its engine, its renderer, and its components from `design/games/<pkg>/`;
- if it is not, run that package's `/bgv-<pkg>-implement <slug>` first (Gaia `gaia`, TM `tm`, Brass `brass`, Ark Nova `arknova`, Blood Rage `bloodrage`; groups `groupa`, `groupb`, `groupc`, `groupd`) and build the layout from `design/fit`, never from the old frame.

**Branches:**
- `ds/pages`
- `chess/v1.3`
- `fix/live-2026-11-22`
- `fit/H0-shell`
- `fit/H1-terraforming-mars` … `fit/G6-group-d2`
- `fit/A0-art`

Never push to `main`: every push to `main` builds images and can redeploy the live site.

## The marker: `design/.bgv-applied.json`
This handoff does not ship the marker; `/bgv-start` creates it in the repo and keeps it up to date. Shape:
```json
{ "handoff": "ALL-2026-11", "updated": "<ISO date>",
  "phases": { "ds-pages": { "status": "verified", "branch": "ds/pages", "pr": "<url or #>", "evidence": "design/qa/summary.md", "at": "<ISO date>" } },
  "fit": { "H0": "verified", "H1": "in-progress" } }
```
- `status` is one of `not-started`, `in-progress`, `qa-failed`, `verified`, or `skipped-already-applied` (that last one also needs evidence).
- The marker is a cache. Evidence in the repo always wins:
  - QA verdict files;
  - `docs/evidence/fit/report.json`;
  - merged branches and PRs;
  - the code signals in the table above.
- A phase marked done without evidence gets verified again, not skipped.
- A phase with evidence but no marker entry is recorded as `skipped-already-applied`.

## Non-negotiable rules (owner decisions; they override anything older)
- **DS tokens and components only.**
  - No page-local overrides of DS components.
  - Shadows stay the hard «printed» `--shadow-float`.
- **Persian copy:** natural Persian, as written in the designs (`design/COPY-FINAL.md`). Ranges are written «X تا Y», never with a hyphen.
- **Persian digits:**
  - no `tabular-nums` and no letter-spacing;
  - never put «·» beside a Persian digit; use `.bgv-sep` or «،».
- **Thousands separator:** a plain comma between Persian digits, «۲,۴۸۰», for 1000 or more.
  - `toLocaleString('fa-IR')` gives «٬»; replace it with ','.
  - Never use a separator in years, codes or clocks.
- **Box art:** the shared box class with `filter: drop-shadow`, never `box-shadow`. No gameplay photos in place of box art. Box slots have fixed sizes (live-site fix ۲).
- **Chat:** own messages on the right, others on the left, send button on the right.
- **Game names:** from `design/GAME_NAMES.md`.
- **Rules source priority:** BGA implementation, then the official rulebook, then the printed board. Fix the «بالا» (high) items of each `RULES.md` engine-gap list first.
- **No invented game art.**
  - Use only the art already in `games/<slug>/src/art`, `design/games/*/art` (new or changed files only), and `design/fit/assets/OUT`.
  - If a piece is missing, stop and ask.
  - Never ship BGA images or files.
- **Fit:**
  - no component scrolls inside itself, only the page (exceptions carry `data-scroll-ok`: the log, the open tutorial text, and the map at zoom above 1);
  - no card smaller than BGA;
  - no new pixel number that is not in the documents.

## Repo facts (dated; verify, don't trust)
- 2026-11-10 (Complete):
  - `main` was at `6421fb9` with DS v2.1.13;
  - CI was red (`pnpm lint`, and `setup-node` in the design-system workflow);
  - the live site ran the Coolify TEST compose, with no DB backup and no PITR.
- 2026-11-29 (fit): every file:line in `design/fit/CODE-CHANGES.md` refers to commit `665b380`. If lines have moved, find each change by its «امروز» (today) column.
- Always:
  - take a DB backup before any migration;
  - fix `nameFa` «تررافورمینگ» → «ترافورمینگ مارس» in `games/terraforming-mars/src/definition.ts` and its e2e test, if still there.

## Stop and ask before
- any DB migration;
- any push to `main`;
- any rule change that contradicts a `RULES.md`;
- any missing art;
- any layout number not in `design/fit`.

## Design sources (read-only canvases)
- Design system: https://claude.ai/artifact/3DPEkKeSg5PfZjphyRMMCu
- Site pages: https://claude.ai/artifact/61m4wUqVQ373pFLzuqsier
- Game tables, chess and the five heavy games (fit v2 frames on each game page): https://claude.ai/artifact/NhRomGy1qHDxcE3QoYedhU
- Groups 1 (A, B, D1): https://claude.ai/artifact/WtuLGubzzb81pLzevU1sP8
- Groups 2 (C1, C2, D2): https://claude.ai/artifact/V1bByScrS1HonALjhJMk6Q

## Canvas map (visual target, for the human developer)

Claude Code can't open these links; it implements from the `.md`, `.css` and `.html` specs. The owner must share each canvas from its Share menu.

| Game (slug) | Canvas | Page |
| --- | --- | --- |
| `abalone` | «میز بازی‌ها: گروه‌ها ۱» https://claude.ai/artifact/WtuLGubzzb81pLzevU1sP8 | [1. آبالون (گروه الف)](https://claude.ai/artifact/WtuLGubzzb81pLzevU1sP8#page-abalone) |
| `amlak` | «میز بازی‌ها: گروه‌ها ۱» https://claude.ai/artifact/WtuLGubzzb81pLzevU1sP8 | [12. املاک (گروه ب)](https://claude.ai/artifact/WtuLGubzzb81pLzevU1sP8#page-amlak) |
| `ark-nova` | «میز بازی‌ها» https://claude.ai/artifact/NhRomGy1qHDxcE3QoYedhU | [۵. آرک نوا](https://claude.ai/artifact/NhRomGy1qHDxcE3QoYedhU#page-ark-nova) |
| `azul` | «میز بازی‌ها: گروه‌ها ۱» https://claude.ai/artifact/WtuLGubzzb81pLzevU1sP8 | [19. آزول (گروه د۱)](https://claude.ai/artifact/WtuLGubzzb81pLzevU1sP8#page-azul) |
| `backgammon` | «میز بازی‌ها: گروه‌ها ۱» https://claude.ai/artifact/WtuLGubzzb81pLzevU1sP8 | [5. تخته‌نرد (گروه الف)](https://claude.ai/artifact/WtuLGubzzb81pLzevU1sP8#page-backgammon) |
| `battleship` | «میز بازی‌ها: گروه‌ها ۱» https://claude.ai/artifact/WtuLGubzzb81pLzevU1sP8 | [17. نبرد دریایی (گروه ب)](https://claude.ai/artifact/WtuLGubzzb81pLzevU1sP8#page-battleship) |
| `blood-rage` | «میز بازی‌ها» https://claude.ai/artifact/NhRomGy1qHDxcE3QoYedhU | [۶. بلاد ریج](https://claude.ai/artifact/NhRomGy1qHDxcE3QoYedhU#page-blood-rage) |
| `bohnanza` | «میز بازی‌ها: گروه‌ها ۲» https://claude.ai/artifact/V1bByScrS1HonALjhJMk6Q | [1. جالیز (گروه ج۱)](https://claude.ai/artifact/V1bByScrS1HonALjhJMk6Q#page-bohnanza) |
| `brass` | «میز بازی‌ها» https://claude.ai/artifact/NhRomGy1qHDxcE3QoYedhU | [۴. برس](https://claude.ai/artifact/NhRomGy1qHDxcE3QoYedhU#page-brass) |
| `camel-up` | «میز بازی‌ها: گروه‌ها ۱» https://claude.ai/artifact/WtuLGubzzb81pLzevU1sP8 | [14. شترسواری (گروه ب)](https://claude.ai/artifact/WtuLGubzzb81pLzevU1sP8#page-camel-up) |
| `carcassonne` | «میز بازی‌ها: گروه‌ها ۱» https://claude.ai/artifact/WtuLGubzzb81pLzevU1sP8 | [28. کارکاسون (گروه د۱)](https://claude.ai/artifact/WtuLGubzzb81pLzevU1sP8#page-carcassonne) |
| `catan` | «میز بازی‌ها: گروه‌ها ۱» https://claude.ai/artifact/WtuLGubzzb81pLzevU1sP8 | [27. کاتان (گروه د۱)](https://claude.ai/artifact/WtuLGubzzb81pLzevU1sP8#page-catan) |
| `century` | «میز بازی‌ها: گروه‌ها ۱» https://claude.ai/artifact/WtuLGubzzb81pLzevU1sP8 | [20. جاده ابریشم (گروه د۱)](https://claude.ai/artifact/WtuLGubzzb81pLzevU1sP8#page-century) |
| `checkers` | «میز بازی‌ها: گروه‌ها ۱» https://claude.ai/artifact/WtuLGubzzb81pLzevU1sP8 | [8. چکرز (گروه الف)](https://claude.ai/artifact/WtuLGubzzb81pLzevU1sP8#page-checkers) |
| `chess` | «میز بازی‌ها» https://claude.ai/artifact/NhRomGy1qHDxcE3QoYedhU | [۱. شطرنج، میز مسابقه](https://claude.ai/artifact/NhRomGy1qHDxcE3QoYedhU#page-chess) |
| `citadels` | «میز بازی‌ها: گروه‌ها ۱» https://claude.ai/artifact/WtuLGubzzb81pLzevU1sP8 | [23. دژ (گروه د۱)](https://claude.ai/artifact/WtuLGubzzb81pLzevU1sP8#page-citadels) |
| `cockroach-poker` | «میز بازی‌ها: گروه‌ها ۲» https://claude.ai/artifact/V1bByScrS1HonALjhJMk6Q | [4. سوسک پوکرباز (گروه ج۱)](https://claude.ai/artifact/V1bByScrS1HonALjhJMk6Q#page-cockroach-poker) |
| `coup` | «میز بازی‌ها: گروه‌ها ۲» https://claude.ai/artifact/V1bByScrS1HonALjhJMk6Q | [11. کودتا (گروه ج۱)](https://claude.ai/artifact/V1bByScrS1HonALjhJMk6Q#page-coup) |
| `crew-deep-sea` | «میز بازی‌ها: گروه‌ها ۲» https://claude.ai/artifact/V1bByScrS1HonALjhJMk6Q | [10. کرو: اعماق دریا (گروه ج۱)](https://claude.ai/artifact/V1bByScrS1HonALjhJMk6Q#page-crew-deep-sea) |
| `cryptid` | «میز بازی‌ها: گروه‌ها ۱» https://claude.ai/artifact/WtuLGubzzb81pLzevU1sP8 | [29. کریپتید (گروه د۱)](https://claude.ai/artifact/WtuLGubzzb81pLzevU1sP8#page-cryptid) |
| `dice-throne` | «میز بازی‌ها: گروه‌ها ۱» https://claude.ai/artifact/WtuLGubzzb81pLzevU1sP8 | [21. دایس ترون (گروه د۱)](https://claude.ai/artifact/WtuLGubzzb81pLzevU1sP8#page-dice-throne) |
| `dominion` | «میز بازی‌ها: گروه‌ها ۱» https://claude.ai/artifact/WtuLGubzzb81pLzevU1sP8 | [22. دومینیون (گروه د۱)](https://claude.ai/artifact/WtuLGubzzb81pLzevU1sP8#page-dominion) |
| `el-dorado` | «میز بازی‌ها: گروه‌ها ۱» https://claude.ai/artifact/WtuLGubzzb81pLzevU1sP8 | [24. معبد الدورادو (گروه د۱)](https://claude.ai/artifact/WtuLGubzzb81pLzevU1sP8#page-el-dorado) |
| `for-sale` | «میز بازی‌ها: گروه‌ها ۲» https://claude.ai/artifact/V1bByScrS1HonALjhJMk6Q | [3. حراجی (گروه ج۱)](https://claude.ai/artifact/V1bByScrS1HonALjhJMk6Q#page-for-sale) |
| `gaia-project` | «میز بازی‌ها» https://claude.ai/artifact/NhRomGy1qHDxcE3QoYedhU | [۲. پروژه گایا](https://claude.ai/artifact/NhRomGy1qHDxcE3QoYedhU#page-gaia) |
| `go` | «میز بازی‌ها: گروه‌ها ۱» https://claude.ai/artifact/WtuLGubzzb81pLzevU1sP8 | [11. گو (گروه الف)](https://claude.ai/artifact/WtuLGubzzb81pLzevU1sP8#page-go) |
| `hanabi` | «میز بازی‌ها: گروه‌ها ۲» https://claude.ai/artifact/V1bByScrS1HonALjhJMk6Q | [9. هانابی (گروه ج۱)](https://claude.ai/artifact/V1bByScrS1HonALjhJMk6Q#page-hanabi) |
| `heat` | «میز بازی‌ها: گروه‌ها ۱» https://claude.ai/artifact/WtuLGubzzb81pLzevU1sP8 | [25. هیت (گروه د۱)](https://claude.ai/artifact/WtuLGubzzb81pLzevU1sP8#page-heat) |
| `high-society` | «میز بازی‌ها: گروه‌ها ۲» https://claude.ai/artifact/V1bByScrS1HonALjhJMk6Q | [6. طبقه اشرافی (گروه ج۱)](https://claude.ai/artifact/V1bByScrS1HonALjhJMk6Q#page-high-society) |
| `hive` | «میز بازی‌ها: گروه‌ها ۱» https://claude.ai/artifact/WtuLGubzzb81pLzevU1sP8 | [9. کندو (گروه الف)](https://claude.ai/artifact/WtuLGubzzb81pLzevU1sP8#page-hive) |
| `jaipur` | «میز بازی‌ها: گروه‌ها ۲» https://claude.ai/artifact/V1bByScrS1HonALjhJMk6Q | [2. جایپور (گروه ج۱)](https://claude.ai/artifact/V1bByScrS1HonALjhJMk6Q#page-jaipur) |
| `king-of-tokyo` | «میز بازی‌ها: گروه‌ها ۱» https://claude.ai/artifact/WtuLGubzzb81pLzevU1sP8 | [26. پادشاه توکیو (گروه د۱)](https://claude.ai/artifact/WtuLGubzzb81pLzevU1sP8#page-king-of-tokyo) |
| `kingdomino` | «میز بازی‌ها: گروه‌ها ۲» https://claude.ai/artifact/V1bByScrS1HonALjhJMk6Q | [33. کینگ‌دومینو (گروه د۲)](https://claude.ai/artifact/V1bByScrS1HonALjhJMk6Q#page-kingdomino) |
| `line-three` | «میز بازی‌ها: گروه‌ها ۱» https://claude.ai/artifact/WtuLGubzzb81pLzevU1sP8 | [6. دوز (گروه الف)](https://claude.ai/artifact/WtuLGubzzb81pLzevU1sP8#page-line-three) |
| `lost-cities` | «میز بازی‌ها: گروه‌ها ۲» https://claude.ai/artifact/V1bByScrS1HonALjhJMk6Q | [5. شهرهای گمشده (گروه ج۱)](https://claude.ai/artifact/V1bByScrS1HonALjhJMk6Q#page-lost-cities) |
| `love-letter` | «میز بازی‌ها: گروه‌ها ۲» https://claude.ai/artifact/V1bByScrS1HonALjhJMk6Q | [7. نامه عاشقانه (گروه ج۱)](https://claude.ai/artifact/V1bByScrS1HonALjhJMk6Q#page-love-letter) |
| `ludo` | «میز بازی‌ها: گروه‌ها ۱» https://claude.ai/artifact/WtuLGubzzb81pLzevU1sP8 | [16. منچ (گروه ب)](https://claude.ai/artifact/WtuLGubzzb81pLzevU1sP8#page-ludo) |
| `machi-koro` | «میز بازی‌ها: گروه‌ها ۲» https://claude.ai/artifact/V1bByScrS1HonALjhJMk6Q | [30. ماچی کورو (گروه د۲)](https://claude.ai/artifact/V1bByScrS1HonALjhJMk6Q#page-machi-koro) |
| `no-thanks` | «میز بازی‌ها: گروه‌ها ۲» https://claude.ai/artifact/V1bByScrS1HonALjhJMk6Q | [8. نه مرسی (گروه ج۱)](https://claude.ai/artifact/V1bByScrS1HonALjhJMk6Q#page-no-thanks) |
| `onitama` | «میز بازی‌ها: گروه‌ها ۱» https://claude.ai/artifact/WtuLGubzzb81pLzevU1sP8 | [3. اونیتاما (گروه الف)](https://claude.ai/artifact/WtuLGubzzb81pLzevU1sP8#page-onitama) |
| `othello` | «میز بازی‌ها: گروه‌ها ۱» https://claude.ai/artifact/WtuLGubzzb81pLzevU1sP8 | [2. اتللو (گروه الف)](https://claude.ai/artifact/WtuLGubzzb81pLzevU1sP8#page-othello) |
| `patchwork` | «میز بازی‌ها: گروه‌ها ۲» https://claude.ai/artifact/V1bByScrS1HonALjhJMk6Q | [31. چهل‌تکه (گروه د۲)](https://claude.ai/artifact/V1bByScrS1HonALjhJMk6Q#page-patchwork) |
| `point-salad` | «میز بازی‌ها: گروه‌ها ۲» https://claude.ai/artifact/V1bByScrS1HonALjhJMk6Q | [14. بازار سبزی (گروه ج۲)](https://claude.ai/artifact/V1bByScrS1HonALjhJMk6Q#page-point-salad) |
| `quoridor` | «میز بازی‌ها: گروه‌ها ۱» https://claude.ai/artifact/WtuLGubzzb81pLzevU1sP8 | [10. کوریدور (گروه الف)](https://claude.ai/artifact/WtuLGubzzb81pLzevU1sP8#page-quoridor) |
| `race-galaxy` | «میز بازی‌ها: گروه‌ها ۲» https://claude.ai/artifact/V1bByScrS1HonALjhJMk6Q | [27. رقابت کهکشانی (گروه د۲)](https://claude.ai/artifact/V1bByScrS1HonALjhJMk6Q#page-race-galaxy) |
| `res-arcana` | «میز بازی‌ها: گروه‌ها ۲» https://claude.ai/artifact/V1bByScrS1HonALjhJMk6Q | [26. جادوی کهن (گروه د۲)](https://claude.ai/artifact/V1bByScrS1HonALjhJMk6Q#page-res-arcana) |
| `risk` | «میز بازی‌ها: گروه‌ها ۱» https://claude.ai/artifact/WtuLGubzzb81pLzevU1sP8 | [13. ریسک (گروه ب)](https://claude.ai/artifact/WtuLGubzzb81pLzevU1sP8#page-risk) |
| `santorini` | «میز بازی‌ها: گروه‌ها ۱» https://claude.ai/artifact/WtuLGubzzb81pLzevU1sP8 | [7. سانتورینی (گروه الف)](https://claude.ai/artifact/WtuLGubzzb81pLzevU1sP8#page-santorini) |
| `scout` | «میز بازی‌ها: گروه‌ها ۲» https://claude.ai/artifact/V1bByScrS1HonALjhJMk6Q | [12. اسکات (گروه ج۲)](https://claude.ai/artifact/V1bByScrS1HonALjhJMk6Q#page-scout) |
| `sea-salt-paper` | «میز بازی‌ها: گروه‌ها ۲» https://claude.ai/artifact/V1bByScrS1HonALjhJMk6Q | [20. کاغذ و دریا (گروه ج۲)](https://claude.ai/artifact/V1bByScrS1HonALjhJMk6Q#page-sea-salt-paper) |
| `sealed-bids` | «میز بازی‌ها: گروه‌ها ۲» https://claude.ai/artifact/V1bByScrS1HonALjhJMk6Q | [19. مزایده سربسته (گروه ج۲)](https://claude.ai/artifact/V1bByScrS1HonALjhJMk6Q#page-sealed-bids) |
| `set` | «میز بازی‌ها: گروه‌ها ۲» https://claude.ai/artifact/V1bByScrS1HonALjhJMk6Q | [17. ست (گروه ج۲)](https://claude.ai/artifact/V1bByScrS1HonALjhJMk6Q#page-set) |
| `six-nimmt` | «میز بازی‌ها: گروه‌ها ۲» https://claude.ai/artifact/V1bByScrS1HonALjhJMk6Q | [22. گاو شش (گروه ج۲)](https://claude.ai/artifact/V1bByScrS1HonALjhJMk6Q#page-six-nimmt) |
| `skull` | «میز بازی‌ها: گروه‌ها ۲» https://claude.ai/artifact/V1bByScrS1HonALjhJMk6Q | [15. جمجمه (گروه ج۲)](https://claude.ai/artifact/V1bByScrS1HonALjhJMk6Q#page-skull) |
| `snakes-ladders` | «میز بازی‌ها: گروه‌ها ۱» https://claude.ai/artifact/WtuLGubzzb81pLzevU1sP8 | [15. مارپله (گروه ب)](https://claude.ai/artifact/WtuLGubzzb81pLzevU1sP8#page-snakes-ladders) |
| `space-base` | «میز بازی‌ها: گروه‌ها ۲» https://claude.ai/artifact/V1bByScrS1HonALjhJMk6Q | [24. اسپیس بیس (گروه د۲)](https://claude.ai/artifact/V1bByScrS1HonALjhJMk6Q#page-space-base) |
| `splendor` | «میز بازی‌ها: گروه‌ها ۲» https://claude.ai/artifact/V1bByScrS1HonALjhJMk6Q | [32. کهربا (گروه د۲)](https://claude.ai/artifact/V1bByScrS1HonALjhJMk6Q#page-splendor) |
| `star-realms` | «میز بازی‌ها: گروه‌ها ۲» https://claude.ai/artifact/V1bByScrS1HonALjhJMk6Q | [29. قلمرو ستارگان (گروه د۲)](https://claude.ai/artifact/V1bByScrS1HonALjhJMk6Q#page-star-realms) |
| `sushi-go` | «میز بازی‌ها: گروه‌ها ۲» https://claude.ai/artifact/V1bByScrS1HonALjhJMk6Q | [18. سوشی گردان (گروه ج۲)](https://claude.ai/artifact/V1bByScrS1HonALjhJMk6Q#page-sushi-go) |
| `tak` | «میز بازی‌ها: گروه‌ها ۱» https://claude.ai/artifact/WtuLGubzzb81pLzevU1sP8 | [4. تاک (گروه الف)](https://claude.ai/artifact/WtuLGubzzb81pLzevU1sP8#page-tak) |
| `terraforming-mars` | «میز بازی‌ها» https://claude.ai/artifact/NhRomGy1qHDxcE3QoYedhU | [۳. ترافورمینگ مارس](https://claude.ai/artifact/NhRomGy1qHDxcE3QoYedhU#page-tm) |
| `the-crew` | «میز بازی‌ها: گروه‌ها ۲» https://claude.ai/artifact/V1bByScrS1HonALjhJMk6Q | [21. کرو (گروه ج۲)](https://claude.ai/artifact/V1bByScrS1HonALjhJMk6Q#page-the-crew) |
| `the-mind` | «میز بازی‌ها: گروه‌ها ۲» https://claude.ai/artifact/V1bByScrS1HonALjhJMk6Q | [16. ذهن (گروه ج۲)](https://claude.ai/artifact/V1bByScrS1HonALjhJMk6Q#page-the-mind) |
| `ticket-to-ride` | «میز بازی‌ها: گروه‌ها ۲» https://claude.ai/artifact/V1bByScrS1HonALjhJMk6Q | [25. بلیت قطار (گروه د۲)](https://claude.ai/artifact/V1bByScrS1HonALjhJMk6Q#page-ticket-to-ride) |
| `unmatched` | «میز بازی‌ها: گروه‌ها ۲» https://claude.ai/artifact/V1bByScrS1HonALjhJMk6Q | [23. آنمچد (گروه د۲)](https://claude.ai/artifact/V1bByScrS1HonALjhJMk6Q#page-unmatched) |
| `uno` | «میز بازی‌ها: گروه‌ها ۲» https://claude.ai/artifact/V1bByScrS1HonALjhJMk6Q | [13. اونو (گروه ج۲)](https://claude.ai/artifact/V1bByScrS1HonALjhJMk6Q#page-uno) |
| `wonders-duel` | «میز بازی‌ها: گروه‌ها ۲» https://claude.ai/artifact/V1bByScrS1HonALjhJMk6Q | [28. عجایب هفت‌گانه: دوئل (گروه د۲)](https://claude.ai/artifact/V1bByScrS1HonALjhJMk6Q#page-wonders-duel) |
| `yahtzee` | «میز بازی‌ها: گروه‌ها ۱» https://claude.ai/artifact/WtuLGubzzb81pLzevU1sP8 | [18. یاتزی (گروه ب)](https://claude.ai/artifact/WtuLGubzzb81pLzevU1sP8#page-yahtzee) |

Older table designs (components, panels, cards; layout superseded by `design/fit`): the group and game pages of «میز بازی‌ها» https://claude.ai/artifact/NhRomGy1qHDxcE3QoYedhU. Site pages and the design system: https://claude.ai/artifact/61m4wUqVQ373pFLzuqsier.
