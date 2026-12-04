# Recorded implementation decisions

Execution defaults are in IMPLEMENTATION_DECISIONS.md. Exact dependency versions, rating algorithm, provider selection and operational capacity are to be recorded with evidence during implementation. Product name, real launch games, commercial prices and final limits remain open.

## Standing owner rule: polish every new game (2026-10-08, owner instruction, applies to all future work)

> «هر بازی که گفتم اضافه کن تا ۴ بار زیباتر و حرفه‌ای‌ترش می‌کنی، UI/UX بازی بهبود می‌دی، انیمیشن‌های جذاب می‌ذاری.»

Every game the owner asks to add is not done at "rules + working renderer". After it works, run up to **four**
successive visual/UX polish passes on it. Each pass: take screenshots at 360 and 1440, critique them, then improve the
look (physical board/pieces/cards, typography, colour), the UX (fewer taps, clear turn state, readable at 360,
one-tap moves within the shell's undo window) and add purposeful animations (moves, dice, card draws, captures,
scoring, result), always respecting `prefers-reduced-motion`. Stop early only when a pass finds nothing worth
changing. Re-run that game's E2E at 360 and 1440 after the passes and record what changed.

## DRAGON-00 (2026-10-06)

### Stack (exact versions, checked against npm registry peer ranges on 2026-10-06)

| Area | Choice | Reason |
|---|---|---|
| Runtime | Node.js 24 (tested 24.13.1, engines ≥ 24.11) | LTS; native TypeScript type stripping lets API/worker/scripts run `.ts` without a build tool |
| Package manager | pnpm 11.5.2, `allowBuilds: esbuild` | pnpm 11 blocks unapproved install scripts; esbuild (via drizzle-kit/vite) needs its binary check |
| Language | TypeScript 6.0.3, strict, `erasableSyntaxOnly` | TS 7.0.2 is latest but typescript-eslint 8.71 supports `<6.1.0` only |
| Lint | ESLint 10.12.0, typescript-eslint 8.71.0, react-hooks 7.1.1 | 8.71.1 and @vitejs/plugin-react 6.1.2 were < 24 h old and rejected by pnpm's `minimumReleaseAge` supply-chain policy; pinned previous releases instead of relaxing the policy |
| Web | React 19.3.0, react-dom 19.3.0, react-router 8.4.0, Vite 8.3.2, @vitejs/plugin-react 6.1.1 | IMPLEMENTATION_DECISIONS default; react-router 8 needs React ≥ 19.2.7 |
| API | Fastify 5.12.5, @fastify/cookie 11.1.2, @fastify/rate-limit 11.2.0, @fastify/swagger 9.9.1, fastify-type-provider-zod 7.0.0, zod 4.6.5 | one zod schema drives validation, serialization and OpenAPI |
| Realtime | socket.io / socket.io-client 4.8.4 | PRD |
| Data | PostgreSQL 18.6 (postgres:18.6-alpine), drizzle-orm 0.45.3, drizzle-kit 0.31.11, postgres.js 3.4.9 | typed SQL + generated, committed SQL migrations |
| Tests | Vitest 5.0.3, @playwright/test 1.63.0 (Chromium) | |
| Font | @fontsource/vazirmatn 5.3.0 (local files) | design doc; no CDN |

Not added on purpose: data-fetching library (a 40-line `useApi` hook covers phase 00), date library (native
`Intl` Persian calendar), dotenv (`node --env-file-if-exists`), Redis, separate API bundler.

### Product/engineering decisions

- **Workspace layout** follows IMPLEMENTATION_DECISIONS except `packages/game-engine`, which is created in DRAGON-01
  together with the command service (nothing to put in it yet). `packages/db` was added so API and worker share one
  schema/migration source.
- **Game metadata** (Persian names, rules summary, policies) lives in each game package next to its manifest and is
  seeded from the reviewed registry `packages/db/src/registry.ts`. Seed sets `status=active` only on first insert,
  so an admin suspension survives re-seeding.
- **Game cover art** lives in `games/*/src/cover.tsx` (renderer side), not in `packages/ui`, so the shared UI stays
  game-agnostic.
- **OTP**: 6-digit code, 120 s TTL, 5 attempts per challenge, 60 s resend delay, 5 codes/hour/mobile,
  10 requests/10 min/IP (configurable `OTP_REQUESTS_PER_IP_PER_10_MIN`). Code stored as HMAC-SHA256 keyed by
  `OTP_HASH_SECRET` and bound to the challenge id. Values are tunable defaults, not tested policy.
- **OTP provider**: only the development `fixture` adapter exists; it sends nothing and accepts `OTP_FIXTURE_CODE`.
  Production config refuses it → **blocker: choose an SMS provider and implement its `OtpDelivery` adapter**.
- **Sessions**: 30-day opaque cookie sessions stored hashed in PostgreSQL (revocable), not JWT.
- **Mobile privacy**: mobile only in `user_private`/`otp_challenges`; owner sees a masked number; public profile is an
  explicit allow-list. OTP challenges purged after 1 day by the worker.
- **Avatars**: six preset icons; uploads wait for the object-storage adapter.
- **CSRF**: Origin/Referer allow-list on all non-GET requests + SameSite=Lax + JSON bodies; no token header.
- **Roles**: global `admin` and `moderator` in `user_roles`; admin implies moderator. Group/club manager is a scoped
  membership role (phase 02). Roles are granted by the operator CLI (audited), not by any HTTP endpoint yet.
- **Display preferences** (theme, reduced motion, mute) are per device in localStorage; mute is honoured by game
  sounds once they exist (phase 01).
- **Dates**: stored `timestamptz` UTC; displayed Jalali in `Asia/Tehran`.
- **Ports**: PostgreSQL defaults to 5434 because 5433/5432 are commonly taken on developer machines.

## DRAGON-01 (2026-10-06)

- **Packages**: `packages/game-engine` (pure engine, registry, RNG, replay) and `packages/play` (authoritative
  runtime shared by API and worker). The worker imports `play` instead of calling the API.
- **RNG**: mulberry32, 32-bit state persisted per snapshot (`game_snapshots.rng`), seed from `crypto.randomInt` at
  start and recorded only in internal `game_events`. Not cryptographic; adequate for these rules, revisit for games
  where prediction would matter.
- **Logical time**: server `Date.now()` captured once per command and recorded with the input for replay; rules
  never read the clock.
- **One deadline key** (`turn`) per table plus an optional `reminder`; per-table `turnSeconds` options
  live 15/30/60/120/300 s, turn-based 12/24/48/72 h; reminder at ¼ of the turn before the deadline (max 6 h).
  Values are tunable defaults.
- **Turn-based concurrency limit** `TURN_TABLE_LIMIT` default 10; one open/active live table per user
  (also the FR-06 rule). Tutorial tables are excluded.
- **Ranked tables are refused** (`RANKED_NOT_AVAILABLE`) until the rating service exists (DRAGON-03); premium
  games refuse table creation (`PREMIUM_REQUIRED`) until entitlements exist. Both test games are free.
- **Tutorials** are server-side tables: private, friendly, untimed, seat 1 is a fixed script (`participants.kind =
  'script'`, no user). Completion is decided by the server (game result), not by a client claim. Replay and skip
  never erase a completion.
- **sealed-bids resignation** follows docs/GAME_MODULES.md literally: the resigned seat keeps auto-bidding its lowest
  token and keeps any points; placement is still by score.
- **Realtime fan-out** uses PostgreSQL `LISTEN/NOTIFY` (`table_changed`, `notification_created`): pushes happen only
  after commit and work for changes made by the worker. Single API instance assumed (multi-instance needs sticky
  sessions for Socket.IO polling).
- **Commands from the web client use HTTP**; the Socket.IO command path is implemented and tested for parity.
- **Rate limiting** keyed by signed-in user (IP for anonymous) so players behind carrier NAT do not throttle each
  other. Found when E2E clients shared one IP.
- **Outbox**: one processed flag per event; topics without a consumer stay queued (`tutorial.completed` waits for
  DRAGON-03). Rating/rewards can also read `game_results` directly.
- **Analytics**: no analytics pipeline exists in this delivery; the only export of game data is the outbox, whose
  payloads are tested to contain no hidden values.
- **Migration 0001** adds NOT NULL columns to tables that are empty in every environment so far (pre-release);
  a populated database would need defaults/backfill.
- **Admin UI** for incidents and version rollout is not built; the audited API endpoints exist (UI in DRAGON-04).

## DRAGON-02 (2026-10-06)

- **Matchmaking baseline**: rating 1500 for everyone until ratings exist; window 100 → +50 per step → cap 400;
  ready window 30 s / 15 min; queue TTL 15 min / 24 h (`defaultMatchConfig`). Friendly only.
- **One active ticket per player** enforced by a partial unique index; queued live tickets and live tables exclude
  each other. Decline re-queues everyone else; ready timeout re-queues only those who accepted.
- **Tickets get a `started` status** (migration 0003) so the one-active-ticket slot frees when the game starts.
- **DM policy** options are "friends" (default) and "nobody"; there is no "everyone" option in this delivery.
- **Table invitations** only to friends or members of a shared active group/club; invited users can open and join a
  private lobby without the link (`table_invites`).
- **Spectators cannot read table chat** (participants only), keeping chat out of spectator feeds.
- **Tournament tables are spectatable**: they stay `private` (nobody can join) but any signed-in user may watch with the spectator projection. `GET /api/tables/live` lists active public + tournament tables (player names only); the «میزهای باز» page has a «تماشا» section and tournament rounds link «تماشا» on active tables.
- **Only DMs create message notifications**; group/club/table chat is visible in place to avoid noise.
- **Moderation**: report-scoped evidence; appeals decided by another moderator; sanctions are `suspended`,
  `chat_restricted` or `warning`; suspended users keep access to sanctions/appeals/reports only.
- **Behaviour signals** are information only (no automatic penalty).
- **Worker health port** (`WORKER_HEALTH_PORT`) added so orchestrators and E2E runs can supervise the worker.
- **Timestamp precision**: JS Dates are millisecond-precise while PostgreSQL stores microseconds; queries comparing
  against a row's own timestamp exclude it by id (found in moderation evidence). The chat `before` cursor shares the
  limitation; two messages within the same millisecond at a page boundary could be skipped.
- **Bundle size**: the web bundle now exceeds Vite's 500 kB warning; route-level code splitting is scheduled for 04.

## DRAGON-03 (2026-10-06)

- **Rating**: Weng–Lin Bradley–Terry full pairing, own ~50-line implementation (no dependency); parameters in
  docs/PROGRESSION.md. Public rating = 60·mu; certainty gates (provisional < 5 games; leaderboard ≥10 games and
  sigma ≤ 6). The conservative mu − 3σ display was rejected after simulation showed volume-driven inflation.
- **Simulation model fix**: outcomes are drawn with Gumbel (logistic) noise to match Bradley–Terry; Gaussian noise
  had mis-scaled the "true" skills.
- **Ranked only via matchmaking**; hand-made tables are always friendly (collusion resistance).
- **Seasons platform-wide** (one active); freeze enforced by a database trigger with an audited correction path.
- **XP values, caps and mission targets** are version-1 tunable defaults, not tested commercial policy.
- **Outbox**: multiple idempotent consumers per topic; rating + rewards run in one transaction per event.
- **Payments**: `PaymentGateway` boundary; development-only fake gateway with a labelled in-app "bank" page; production
  default `PAYMENT_PROVIDER=none` (checkout disabled with a reason). Plans seeded inactive with null price.
  `PUBLIC_WEB_URL` added after E2E showed redirects landing on a different host than the session cookie.
- **Premium access**: per-game access + host-invites-free policy, start-time eligibility snapshot, higher (finite)
  turn-based cap; premium never touches rating, queue order or gameplay.
- **Currency** stored as integer Rial (`IRR`); the UI shows «ریال». Toman display is a product decision.

### Open items noticed (need user decision)

- The baseline `.gitignore` (from the packaging step) ignores `**/*.test.ts`, `**/*.spec.ts`, `/e2e/`,
  `/playwright.config.ts`, `/eslint.config.mjs`, `/compose.dev.yaml`, `CLAUDE.md`, `Requirements.md` and all status
  files. As a result tests, lint config and status/traceability docs would not be committed, and CI on a fresh
  clone cannot lint or test. The file was left unchanged pending the user's decision.

## DRAGON-04 (2026-10-06)

- **Images**: one multi-stage `docker/Dockerfile` with targets `api`, `worker`, `migrate`, `web`; Node runs the
  TypeScript sources by type stripping (no build step), so the workspace layout is kept in the image (workspace
  packages resolve to real paths outside `node_modules`). Runtime files root-owned, read-only root FS, uid 1000.
- **Reverse proxy = Caddy** serving the SPA and proxying `/api` (incl. WebSocket); one image works behind a TLS
  proxy (`SITE_ADDRESS=:8080`) or terminating TLS itself. Source maps are not shipped. `/api/metrics` is not routed.
- **CSP** forbids inline scripts (the theme bootstrap moved to `public/theme-init.js`); inline *styles* stay allowed
  because components use React `style` attributes.
- **Proxy trust by hop count** (`TRUST_PROXY_HOPS`, default 1) instead of `trustProxy: true`, so a client-supplied
  `X-Forwarded-For` cannot defeat per-IP OTP limits (found by the independent review).
- **Empty env values are unset**: Compose/Coolify pass `${X:-}` as `""`; config validation now ignores empty strings.
- **Metrics without a dependency**: hand-written Prometheus text (`apps/api/src/metrics.ts`); token compared in
  constant time; aggregate values only.
- **Backups**: WAL archiving + base backups encrypted with `age` in public-key mode (the DB host cannot decrypt);
  scripts use `pipefail`, temp-file + rename, and a restore completion marker (review findings). Off-host sync is
  an owner/infrastructure decision and remains a blocker.
- **Realtime performance fix**: subscribers of a table now share one viewer-independent read per change and each
  gets its own projection + access check (was: full snapshot per subscriber); independent reads run in parallel.
- **Missed-push race fixed**: `table.subscribe` joins the room before reading the snapshot; previously a change
  committed between read and join was never pushed (found by the load test: clients stuck on an old turn).
- **Load-test bots act like the UI**: the revision is taken at "click" time, not before thinking; earlier counts
  that classified rejected receipts as accepted were discarded and re-run.
- **Capacity statement** is the measured single-process bound on the test laptop (≤ 150 concurrent live players),
  not a production capacity claim.
- **axe-core**: `@axe-core/playwright@4.13.0` pinned (stable, outside the release-age window).
- **Cover art accessibility**: covers with an empty title are decorative (`aria-hidden`) because the surrounding
  link already carries the game name (axe `svg-img-alt`).

## After DRAGON-04: admin-controlled game settings (2026-10-07, owner request)

- **Owner request**: game choices (modes, time per move, player count, rule variants) must be adjustable in the admin
  panel. Implemented as "module declares the possible, admin chooses the offered": manifest `options` (replacing the
  unused `optionSchema`) + `games.play_settings` (migration 0005, additive) + `PUT /api/admin/games/:id/settings`.
- Validation lives in `@bg/play/game-settings.ts`; stored choices are clamped to the active module at read time.
- **Seed bug fixed**: re-seeding overwrote admin-owned `access`, modes and player range with code defaults on every
  deploy. Admin-owned fields are now written only on first insert (and narrowed to module support afterwards).
- Line Three gained variant `firstMove` (random | host). Default `random` draws the same RNG value as before, so
  existing tables and replays are unchanged; rulesVersion stays 1.0.0 (additive, default-preserving change).
- Chosen variants are stored per table, shown in the lobby and recorded with the engine start input.

## Working agreement (owner, 2026-10-07)

- **Commit at the end of every successfully completed request**, after the relevant checks pass, on the current
  working branch. Nothing is pushed or merged unless the owner asks.

## UNO (2026-10-07, owner request; owner states the game is licensed)

- Source: official Mattel rulebook 42001 (2001 edition, English section) supplied by the owner in `Rulebooks/`
  (kept out of git like other source inputs).
- Implemented as written: 108 cards (the 4 blank house-rule cards are not used), 7-card deal, start-card effects
  (Wild Draw 4 returned and redrawn; Draw 2 / Skip / Reverse / Wild as described), draw-one then optionally play
  only the drawn card, voluntary draw, two-player rules, UNO call with a catch window that closes when the next
  player begins their turn, self-catch, Wild Draw 4 bluff + challenge (hand shown only to the challenger),
  reshuffle of the discard pile, scoring to a target.
- Deviations (platform needs): the dealer is drawn by the engine RNG instead of a high-card draw; on timeout the
  engine draws one card and passes (accepts a pending +4); three consecutive timeouts remove the player; a resigning
  player's cards go back into the draw pile. Not implemented: partners and multi-table tournament variants.
- Admin variants: match length (500 official / 200 / one hand) and UNO penalty (4 per this rulebook / 2).
- Tutorial uses a fixed teaching deal through the new `TutorialScript.options` (never offered to hosts/admins).
- Card faces are original vector designs (no bitmap assets); every face carries the colour's Persian initial and a
  spoken label so colour is never the only signal.

## Game table like Board Game Arena (2026-10-07, owner request)

- Immersive mode is a `data-immersive` attribute set by the game view; shell parts carry `shell-nav`/`shell-main`
  classes. Lobby and result pages keep the normal shell.
- The table is always the "night" palette (`.table-night` reuses the dark tokens in either theme) so every renderer
  stays readable on felt without per-game changes; muted text on felt is lifted to #c8d4cc for contrast.
- Seat colours are only stripes and rings, never text colour. The status strip says «حرکت با شماست», not
  «نوبت شماست», because renderers already show the latter and tests match it in strict mode.

## VibeFarsi Anar redesign (2026-10-07, owner request) — supersedes the cobalt café entry below

- Source: VibeFarsi registry and MCP (vibefarsi.ir, MIT). Design language "Anar": clay depth shadows, pill controls,
  16px fields, 28px surfaces, 420ms spring motion, Vazirmatn (display 800). Registry files are vendored, not fetched at
  runtime; header comment in each file names the source.
- Colors are the owner's override of the MCP palette: "classy game café" — felt green primary (#21563e light,
  #5cbf8c dark), brass accent (#8a5d10 / #dcab4f), warm sage paper backgrounds. Tokens live in
  `packages/ui/src/theme.css`; `apps/web/scripts/contrast.mjs` measures them.
- Tailwind CSS v4 (`@tailwindcss/vite`) added for the vendored components; page classes in `styles.css` live in
  `@layer components` so utilities win.
- Prices are stored in Rial (what Zarinpal charges) and displayed in Toman (Rial / 10).
- E2E contexts run with `reducedMotion: 'reduce'` so screenshots show settled UI; the reduced-motion path is thereby
  covered too.
- VibeFarsi `cn` has no tailwind-merge; conflicting overrides use Tailwind's `!` modifier.

## Visual redesign "board-game café" (2026-10-07, owner request)

- Owner choices: café mood, theme follows the device, cobalt accent, Estedad font.
- Materials as the system: walnut wood for navigation (CSS-only grain), green felt for game tables and the "start a game"
  panel, card stock for panels. One accent (cobalt); the old purple palette was removed everywhere.
- Light "café by day" and dark "café at night"; with no saved choice the theme follows `prefers-color-scheme` live
  (no data-theme attribute), a saved choice overrides it. Default preference changed from dark to system.
- Shape rule: interactive controls are pills, inputs 12px, panels and cards 16px. Game cards read as game-box lids.
- Contrast is measured by `apps/web/scripts/contrast.mjs` (fails below AA) and checked in the browser with axe in both
  themes (`e2e/release.spec.ts` light, `e2e/theme.spec.ts` dark).
- Estedad (`@fontsource-variable/estedad` 5.3.0, OFL) is self-hosted; Vazirmatn removed.
- Visible em/en dashes replaced with Persian punctuation per the design brief.
- `docs/DESIGN_SYSTEM.md` is a protected source document and was not edited; this entry and the tokens file are
  the current reference.

## Real providers: Kavenegar and Zarinpal (2026-10-07, owner choice)

- Implemented from the VibeFarsi registry guides (`kavenegar-otp`, `zarinpal-payment`) behind the existing
  `OtpDelivery` and `PaymentGateway` boundaries; no SDK dependency, plain `fetch` with a 10 s timeout.
- Kavenegar: Verify Lookup with an approved template; logical errors arrive inside `return.status` (often HTTP 200)
  and are treated as delivery failures. The API key sits in the URL path, so URLs never reach logs or error text.
- Zarinpal: amounts stay in Rial end to end (our storage unit and Zarinpal's API unit; no Toman conversion).
  Callback `/api/payments/callback/zarinpal?Authority&Status`: NOK fails the payment without a verify call; OK verifies.
  Verify codes 100/101 are paid (101 = duplicate, idempotent), -50/-54/-55 are final failures, and **-51 stays pending**
  because Zarinpal also returns it for an unfinished payment (reconciliation runs while buyers may still be paying);
  abandoned payments expire after the 30-minute TTL.
- Production refuses `ZARINPAL_SANDBOX=true`. Merchant ids are validated by shape, not RFC UUID rules (Zarinpal ids
  are not guaranteed RFC-valid).

## Unmatched (2026-10-07, owner request)

- Sources: core rulebook `Rulebooks/Unmatched/rules_EN_Light.pdf` (owner-supplied, kept out of git); card values, BOOST
  and copy counts from the unmatched.cards deck database. Scope chosen by the owner: core rules + Battle of Legends
  Vol. 1 (Arthur, Medusa, Sinbad, Alice), duel and free-for-all. Team play and the other ~70 heroes / 24 maps are not
  implemented.
- The database lists a joke "mirror" variant of Medusa's ability, Gaze of Stone and A Momentary Glance; the official
  printed text is used instead.
- Battlefields: space centres and zones taken from published map geometry; adjacency lines and start spaces read by
  hand from the board art. The board is drawn as original vector shapes (no board art shipped).
- Platform deviations: the first player (start space 1) is drawn by the engine RNG instead of "youngest player"; heroes
  are picked in turn order, no duplicates; the map is a table option (random / Marmoreal / Sarpedon).
- Every decision is a server prompt with a fresh turn deadline. Timeout = most passive choice (maneuver without moving,
  no defence, skip "may"); three in a row remove the player. A leaver's fighters leave the board.
- Prophecy: the two kept cards are the first two picked; any further picks set the order on top of the deck.
  Bewilderment prevents all damage to its fighter until the combat ends (after-combat effects included).
  Restless Spirits may target any space in Merlin's zone(s), then one adjacent space.
- The defender is always asked for a defence card unless their hand is empty, so the attacker never learns that no
  usable card was held.
- Shell fix: the result screen's generic `win` reason no longer says "three in a row" (was Line Three wording for all games).

## Unmatched — Cobble & Fog (2026-10-07, owner request)

- Added Sherlock Holmes (+ Dr. Watson), Dracula (+ 3 Sisters), Jekyll & Hyde and the Invisible Man (all 30-card decks,
  values from the unmatched.cards database) and the SoHo and Baskerville Manor battlefields.
- Board data: the published map geometry lacks one zone on each new map (SoHo rooftops, Baskerville garden); those
  spaces/halves were added by hand from the board art (`navy` zone). Baskerville's four secret-passage spaces are
  mutually adjacent for movement only (never for attacks).
- "Your opponent" on a scheme in free-for-all (Invisible Man fog moves) = the next player in turn order; Holmes's
  "Choose an opponent" is a real choice. In combat it is always the other combatant.
- Elementary is played face up with a prediction 0–8 of the attack card's printed value; a correct guess cancels the
  attack card's effects (unless they are uncancellable Holmes effects) and its value is ignored.
- Do My Bidding: the returned attack card was already revealed, so it stays visible; the defender picks from the
  attacker's attack/versatile cards usable by the attacking fighter.
- Calming Research keeps the first picked card and puts the rest on the bottom (choosing "fewer than 3" is not offered).
  Coded Notes: the first picked card ends on top. Confirm Suspicion values offered: 0–8.
- Ravening Seduction: choose the fighter first, then move it up to 2 (0 allowed), then damage per adjacent Sister.
- Vanish: the Invisible Man is off the board (not defeated, cannot be targeted, his cards cannot be played) until he is
  placed at the start of his next turn; played as the first action, it ends the turn.
- "Started this turn in a space" (Momentous Shift, Emerge From Mist) is measured after start-of-turn effects.

## Chess (2026-10-07, owner request)

- FIDE basic rules: castling (not out of/through check), en passant, promotion to Q/R/B/N, check, checkmate, stalemate.
  Move generator verified by perft against the standard reference positions (start, Kiwipete, positions 3–5).
- Draws are automatic (no claim step): threefold repetition (key includes castling rights and a *capturable*
  en-passant square), fifty-move rule (100 half-moves), insufficient material (K v K, K+minor v K, K+B v K+B same
  shade), stalemate, and an accepted draw offer. An offer is sent with a move and lapses when the receiver moves.
- Time: the platform's per-turn deadline. On timeout the side to move loses (FIDE 6.9), or the game is drawn if the
  opponent has no mating material (lone king, or king + one bishop/knight). Variant: White = random (default) or host.
- `setup` accepts a `fen` option for engine tests only; the API rejects undeclared options (`OPTION_NOT_ALLOWED`),
  covered by `apps/api/test/chess.test.ts`.
- Pieces are Unicode chess glyphs (text presentation forced with U+FE0E), coloured by CSS; no image assets.
- Board coordinates stay literal (ltr); the board is shown from the viewer's side. Notation is standard SAN (Latin).

## Snakes and Ladders (مارپله) and Ludo (منچ) (2026-10-07, owner request)

- Both are traditional public-domain games; dice are rolled by the server RNG (never the client). Tutorials use a short
  scripted dice list (tutorial tables only; never projected).
- Snakes and Ladders: 2–6 players, classic 1943 "Chutes and Ladders" layout (9 ladders, 10 snakes), any number of
  tokens per square, start off the board, first player drawn by the engine. Variants: reaching 100 needs an exact roll
  (default: an overshoot does not move) or bounces back; optional extra roll on a 6 (default off). Ranking: the winner,
  then by square.
- Ludo / منچ: 2–4 players, Mensch ärgere Dich nicht rules — 40-square track, 4-square goal per colour, enter on a 6,
  a 6 rolls again (also when blocked), three tries when nothing can move without a 6, capture sends the piece to its
  yard, no landing on own pieces, no jumping over own pieces in the goal, exact count into the goal. Two players sit
  opposite. Not enforced (common house rules vary): compulsory capture and compulsory clearing of the start square;
  the player chooses freely, and a single possible move is played automatically. The game ends when the first player
  has all four pieces home; the others are ranked by total progress.
- Timeouts: the turn is played for the absent player (roll; Ludo moves the most advanced movable piece); three in a row
  remove the player. Resign: the player leaves (Ludo: their pieces leave the board); the last player standing wins.

## Catan (2026-10-07, owner request)

- Source: base-game rulebook `Rulebooks/Catan/catan_base_rules_2020_200707.pdf` (owner-supplied, kept out of git).
  Scope: base game for 3–4 players. The 5–6 player extension and Seafarers/Cities & Knights are not implemented.
- Maps: variable set-up (default) uses the rulebook's "fully random" option — terrain and number tokens shuffled,
  re-shuffled until no 6/8 are adjacent; harbor types shuffled over 9 fixed frame positions. "Beginners' map" uses the
  terrain/number layout of Illustration A; its harbor order and the preset starting pieces are not reproduced —
  everyone places with the normal set-up phase. The board is original vector art.
- Platform deviations: the starting player is drawn by the engine RNG (rulebook: highest roll). The almanac's combined
  trade/build phase is used (trade and build in any order after rolling). Domestic trade is an open offer from the
  current player; others accept/decline and the current player picks one partner; counter-offers go through table
  chat. Any other move by the current player withdraws the open offer.
- Resource counts of other players are public (counts only, as at a real table); which card was stolen is shown only
  to the thief and the victim. Development cards are hidden until played; victory point cards are revealed at the end.
- A 7 asks every player above 7 cards to discard at once (simultaneous decision, shared deadline). Robber victims are
  limited to adjacent players who hold cards; with one candidate the steal is automatic.
- Win: checked after every action of the current player and at the start of a turn, so Longest Road gained on another
  player's turn wins on your own turn. Largest Army set aside when its holder leaves and the rest tie.
- Timeout = minimum play for the absent player (best-dot set-up spot + first road; roll; robber on the hex hurting
  opponents most; steal from the first candidate; end turn; discards from the largest piles). Three in a row remove
  the player; a removed player's pieces stay (they block) but no longer produce.
- Tutorial tables have two seats: a fixed position on the beginners' map (learner at 8 VP, scripted roll of 8), five
  steps to 10 VP. Two players are only accepted for that tutorial deal.

## Risk (2026-10-07, owner request)

- No rulebook was supplied (`Rulebooks/` has none); classic Hasbro world-domination rules are implemented: 42
  territories / 6 continents (bonuses NA 5, SA 2, EU 5, AF 3, AS 7, AU 2), 3–6 players, starting armies 35/30/25/20,
  reinforcements max(3, ⌊territories/3⌋) + continents + card sets (4, 6, 8, 10, 12, 15, then +5; +2 on one pictured
  owned territory per turn), forced trade at 5+ cards, attack 1–3 dice vs defender up to 2 (ties to defender),
  occupation of at least the dice rolled, one fortify per turn, a card per turn with a conquest, eliminated players'
  cards pass to the eliminator (6+ → trade down immediately). The world map is original vector art.
- Platform deviations: first player and the territory deal use the engine RNG ("deal the cards" set-up); each player
  places all remaining starting armies in one action; the defender always rolls the maximum allowed; occupation is
  skipped when only one count is possible; the +2 card bonus goes to the lowest-index pictured territory you own.
- Variants: goal `world` (default) or `majority` (30 territories at the end of your own turn, a shorter online game);
  fortify through `connected` own territories (default) or `adjacent` only.
- Timeouts play the minimum (forced trade, all armies on the most threatened own territory, minimum occupation, no
  attack, no fortify); three in a row or resigning leaves the seat `abandoned` (its territories stay, can be conquered).
- Tutorial: two-seat fixed position, scripted dice, six steps to a majority win.

## «املاک» — Monopoly-style property trading (2026-10-08, owner request)

- Owner choices: Tehran streets and toman (original board, names and art; not the branded game), full trading,
  official rules by default with house rules as table options, and both end conditions as an option.
- Board: classic 40-square layout and economics (prices, rents, building costs, stations, utilities, taxes, 16 + 16
  cards adapted to Persian); money in units of 1,000 toman (salary 200 = ۲۰۰ هزار تومان, start 1,500).
- Rules: two server-rolled dice, doubles roll again, three doubles → jail; jail exits by doubles, bail (50), card, or
  forced bail after the third failed roll; buy or auction (sequential ascending, seats from the current player; a
  bidder must have the cash); rent doubles for a complete unimproved group (also if one is mortgaged); even building
  and selling, 32 houses / 12 hotels; mortgage half price, unmortgage +10%; multi-party debts (birthday, chairman).
- Simplifications: a debtor who could not pay even after selling and mortgaging everything is declared bankrupt
  automatically; on bankruptcy to the bank properties return unowned (no auction of them); assets passed to a player
  keep their mortgages without the 10% transfer fee; mortgaged property received in a trade costs the receiver 10%
  interest at once (the trade is refused if they cannot pay). Building/trading happen on your own turn (before or after
  rolling), not at any time. Selling a hotel needs 4 houses in the bank.
- Options: gameLength (bankruptcy | 35 rounds | 20 rounds → highest net worth), auction (on | off), freeParking
  jackpot (taxes and card fees), doubleGo (landing exactly on Go pays double).
- Timeouts play passively (roll, decline, pass, reject trade, end turn; debts: sell buildings then mortgage, else
  bankrupt); three in a row = bankrupt to the bank. Card deck order is never projected.
- Visual identity: physical board-game look, consistent with the other tabletop modules. It uses a walnut frame, a cream
  board with a faint girih pattern, and a Tehran skyline in the centre (Alborz, Milad, Azadi) drawn as original SVG,
  not taken from the branded game. Property info is shown as a «سند مالکیت» title-deed card. The drawn
  chance/chest card animates face up, and that animation is turned off under reduced motion.

## Ticket to Ride (2026-10-08, owner request)

- No rulebook supplied; classic base rules: 2–5 players, 45 trains, 110 cards (12 × 8 colours + 14 locomotives),
  5 face-up (3 face-up locomotives → redeal), turn = draw 2 cards / claim a route / draw 3 tickets (keep ≥1), face-up
  locomotive first ends the drawing and is not allowed as the second card, double routes never both for one player and
  closed for 2–3 players, last round when someone ends a turn with ≤2 trains (everyone incl. the trigger plays once
  more), route points 1/2/4/7/10/15/18/21, tickets ±, longest continuous path +10 (ties all), tie-break completed
  tickets then longest path. No tunnels, ferries or stations on any map (owner chose classic rules).
- Maps (option `map`, default `usa`): North America, Europe, Iran. Cities use real longitude/latitude; the route
  networks are our own data; ticket values are computed as the shortest connection in train cars, not hand-typed.
  The map art (projected cities, curved routes, land silhouette) is original vector art.
- Platform deviations: first player drawn by the engine; initial ticket choice is simultaneous; a turn with no possible
  action is passed and the game ends if every active player passes in a row.
- Timeouts: ticket choice keeps the cheapest minimum; a turn draws blind cards; three in a row or resigning leaves the
  seat `abandoned` (routes stay, cards discarded, ranked after active players).
- Tutorial: Iran map, two seats, learner has 7 trains, seven steps to a win in the last round with a scripted opponent.
- Shared UI fix found by the املاک 360px E2E: `SegmentedControl` used `whitespace-nowrap` in equal-width grid columns,
  so long option labels (any game's variants) overflowed the screen and the create-table button was covered. Labels
  now wrap inside their column (`whitespace-normal`, `min-h`), short labels look unchanged.

## Test server switch (2026-10-08, owner request)

- `ALLOW_TEST_PROVIDERS=true` (default `false`) lets `NODE_ENV=production` start with the OTP fixture (fixed code,
  no SMS), the fake payment gateway and the Zarinpal sandbox, so a public test deployment works before Kavenegar and
  Zarinpal are configured. With the fixture in production the code must not be an obvious one (123456/000000/111111).
  Without the switch production still fails closed. Login and plans pages label the test mode. Never on the live site.

## Coolify test deployment (2026-10-08, owner request)

- `compose.coolify.yaml` is for the current low-traffic TEST server: plain `postgres:18.6-alpine` with one named volume
  `boardgame_pgdata` (`PGDATA` pinned to `/var/lib/postgresql/data` because postgres 18 defaults elsewhere), no WAL
  archiving / PITR / off-site backup. `compose.prod.yaml` and `docker/postgres` stay unchanged for hardened production.
- No host ports; only `web` (Caddy, `expose: 8080`) gets the Coolify domain. Caddy `/data` and `/config` are tmpfs
  (Traefik terminates TLS, nothing to persist). Default Compose network instead of the prod internal/edge split,
  since Coolify attaches its own network to every service. `TRUST_PROXY_HOPS` defaults to 2 (Traefik -> Caddy).

## One-tap moves with an undo window; table chat alerts (2026-10-08, owner request)

- Moves no longer need a confirm step. The table shell holds every renderer action for 2 s ("حرکت شما تا لحظه‌ای دیگر
  ثبت می‌شود" + «انصراف», Escape also cancels) and only then sends it; the board is `busy` meanwhile. Resign keeps its
  dialog and skips the window. `localStorage bg.undoMs` overrides the delay (E2E sets 0; the undo test sets 2000).
- Confirm buttons removed where they only confirmed a single choice: line-three cell, sealed-bids chip, Catan
  settlement/city/road/robber, Unmatched attack and defence card and single-card boost/choice. Kept where a second real
  input exists: Arthur's boost, Elementary's prediction, multi-card picks, amounts (bids, trades, armies).
- Table chat: while the chat drawer is closed, a new message from another participant shows a toast
  («پیام در میز — نام: متن»), an unread count on «گفت‌وگوی میز», and a browser notification if enabled and the tab is
  hidden. Only on the table page; no server-side notification for table chat (it would flood turn-based players).
- Fullscreen: a game-bar button puts the whole page (`document.documentElement`) in fullscreen, so the status strip,
  hand, chat drawer, dialogs and toasts stay usable; ZoomBoard's own board-only fullscreen remains. Hidden where the
  Fullscreen API is missing (iPhone Safari). Leaving the table exits fullscreen.
- Catan shows no build targets while a move is held or in flight (a tap then would be ignored).
## «تخته‌نرد» (Backgammon, 2026-10-08, owner list batch 1)

- Standard rules: 15 checkers, server dice, opening roll (one die each, re-rolled on a tie, the higher die moves with
  both), "use as many dice as possible / the larger die" enforced by enumerating complete plays, hits and bar entry,
  bearing off (higher die only from the farthest point), gammon ×2 and backgammon ×3.
- A whole turn is one `play` action (the list of checker steps). The renderer builds it locally and sends it when no
  dice are left, so the 2 s undo window covers the whole turn instead of every checker.
- Options: gammons counted (default) or always 1 point; doubling cube off by default (common casual play in Iran),
  on as an option (double before rolling, take = ×2 and cube passes, drop = lose at the current value).
- Resign and three timeouts in a row concede a single game × cube; a timeout plays passively (take, roll, first legal
  play). The tutorial is an endgame that ends in a win, because tutorials complete only on a finished game.
- Look: walnut frame with a khatam inlay, ivory/ebony checkers, red/ivory points, dice that roll in, gold rings on
  movable checkers, dashed landings, move trails, bear-off slabs in the tray; reduced motion turns animations off.
## «چکرز» (Checkers, 2026-10-08, owner list batch 1)

- Default English/American draughts (WCDF): dark moves first, men move/capture forward only, compulsory capture
  (free choice between capture sequences), multi-jumps, crowning ends the move, kings move one square.
- Option "brazilian" (8×8 international rules): men capture backwards, flying kings, the longest capture is
  compulsory, crowning only when the move ends on the last row. Option firstMove (random / host plays dark).
- Draws: threefold repetition, 40 moves each without a capture or man move, or an accepted offer made with a move.
  A flag fall loses (like chess). The tutorial is a forced double jump followed by the winning capture.
- Look: maple/walnut board in a dark frame with coordinates, lacquered red vs ivory discs, gold rings on movable
  pieces, dots on next squares (multi-jumps tapped square by square, sent as soon as the path is unique), the last
  move slides in, captured pieces fade, a crown pops on promotion; board seen from the viewer's side.
## «اتللو» (Othello, 2026-10-08, owner list batch 1)

- World Othello Federation rules: standard centre start, black first, outflanking in eight directions, automatic
  pass when a player has no move, game over when neither can move; empty squares go to the winner; equal = draw.
  Option firstMove (random / host plays black). A flag fall loses. Tutorial: one outflank, then a three-disc capture
  that wipes out white.
- Look: green baize with brass lines and star points, glossy discs that drop in; outflanked discs turn over in a
  ripple from the new disc; legal squares dotted (ghost disc on hover); live disc counts with a black/white bar.
## «کوریدور» (Quoridor, 2026-10-08, owner list batch 1)

- Official rules for 2 and 4 players (10 / 5 walls), plus the common unofficial 3-player setup (bottom, left, top;
  7 walls). Pawn step or wall per turn; walls may not overlap/cross or cut any active pawn off its goal (BFS check);
  straight jumps over an adjacent pawn, diagonal side-steps when a wall or the edge is behind it.
- Others are placed by remaining distance when someone wins; resign / three timeouts remove a player (their pawn
  leaves the board); a timeout steps along a shortest path. Legal walls are computed on the client with the same
  `wallOk`; the server re-validates every wall.
- Look: oiled wooden tiles in grooves, dark walnut walls that drop in, glossy pawns in seat colours that slide,
  goal edges glowing in each player's colour, board turned so the viewer's start edge is at the bottom; walls are
  placed by tapping the groove crossings (preview on hover), with a horizontal/vertical toggle in viewer terms.
## «اونیتاما» (Onitama, 2026-10-08, owner list batch 1)

- Base game with the 16 standard cards (offsets from the owner's side, mirrored for blue), deal 2 + 2 + 1, the side
  card's colour starts, the used card swaps with the side card, pass = card exchange when no move exists, wins by
  the Way of the Stone and the Way of the Stream. House safety: threefold repetition (board + cards) is a draw.
  A flag fall loses. Cards are public information, so nothing is hidden in the view.
- Look: rice paper and ink lines, temple gates on both temples, vermilion vs indigo tokens (crowned masters), move
  cards with a 5×5 pattern and colour stamp (opponent's cards upside down, the side card labelled with who gets it
  next); targets coloured by card, a card picker when two cards reach the same square, sliding last move.
## «گو» (Go, 2026-10-08, owner list batch 2)

- Area (Chinese-style) scoring with komi (7.5 default; 6.5 / 5.5 / 0.5 options), board 9×9 default (13 / 19 options),
  suicide illegal, positional superko (server keeps every earlier board hash; the client shows the simple-ko point).
- End: two passes open a scoring phase; either player toggles dead groups (any change clears both acceptances),
  both accept to score, either may resume play (opponent of the resumer moves). Timeouts pass (three in a row lose);
  a timeout during scoring accepts the current marking. No handicap stones in this version.
- Look: kaya board with grain, ink lines, star points and coordinates; slate and shell stones that drop in; captured
  stones fade; last-move ring; ko square; territory squares and live score in the scoring phase; dead stones marked ×.
## «سانتورینی» (Santorini, 2026-10-08, owner list batch 2)

- Base game for two without god powers (stated in the rules text): setup placements, move (8 directions, up ≤ 1,
  down any) then build next to the moved worker (vacated square allowed), domes on level 3, piece supply 22/18/14/18,
  win by climbing onto level 3, lose when no whole turn exists. A turn is one action (from, to, build) composed on the
  board; a winning climb needs no build. Timeouts play a random legal turn (a winning one if available); three lose.
- Look: grassy island in an Aegean sea, whitewashed tiered towers with columns on level 3 and blue domes, level
  badges, workers that slide and stand on the towers, dashed gold move targets and blue build targets, ghost worker
  while choosing the build, new levels rise in.
## «تاک» (Tak, 2026-10-08, owner list batch 2)

- Standard rules: sizes 4/5/6 (15/21/30 stones, 0/1/1 capstones; 5×5 default), opening places an opponent flat,
  place flat/wall/capstone or move a controlled stack (carry limit = size, ≥ 1 per square, walls and capstones block,
  a lone capstone as the last drop flattens a wall), roads of flats and capstones between opposite edges win (the
  mover wins a double road), else full board / empty reserve → most top flats (equal = draw). No komi.
- Moves and placements are computed on the client (`allMoves`, `moveOk`) and re-validated on the server. Timeouts
  place a flat (or a random move); three in a row lose.
- Look: walnut board; birch and ebony stones drawn as square tiles with thickness, stacked in layers with a height
  badge; walls lean, capstones are domed; moves are built by tapping drop squares (dashed gold), the lifted part of
  the stack rises; the winning road glows.
## «آبالون» (Abalone, 2026-10-08, owner list batch 2)

- Standard layout on the 61-cell board, 1–3 marbles in a line move in-line or broadside, sumito (2>1, 3>1, 3>2) with
  an empty cell or the edge behind, six marbles off wins. House rule: after 200 moves, more marbles pushed off wins
  (equal = draw), so games always end. Moves are enumerated on the client (`legalMoves`), re-validated on the server.
  Timeouts play a random legal move; three in a row lose.
- Look: flat-topped walnut tray with brass rim and dimples, black glass vs white pearl marbles, six-slot trays of
  marbles pushed off, selection rings, direction arrows only where a move is legal, sliding marbles (pushed ones too),
  the marble pushed off fades at the edge; board turned so the viewer's marbles start at the bottom.
## «کندو» (Hive, 2026-10-08, owner list batch 2)

- Base game (no Mosquito/Ladybug/Pillbug): 1 Q, 2 S, 2 B, 3 G, 3 A each; first piece in the centre, second next to it,
  then placements touching only own pieces; Queen by the fourth own turn; no moves before the Queen; One Hive and
  Freedom to Move (ground slides need exactly one occupied common neighbour; beetles respect the climbing gate);
  queen 1, beetle 1 (climbs), grasshopper jumps, spider exactly 3, ant any distance; surround the Queen to win, both
  at once draws; forced pass when nothing is legal (two in a row draws). House limit: 300 turns → draw. No tournament
  "no queen on the first turn" rule. Timeouts play a random legal action; three in a row lose.
- Look: bakelite hex tiles (ivory/charcoal) with drawn insects in the classic bug colours, stacked tiles show the piece
  underneath and a height badge, the view fits the hive as it grows (zoomable), reserve strips for both players,
  dashed gold targets, placed tiles pop in, moved tiles slide, the trapped queen glows red.
- Fixed during polish: tiles had `pointer-events: none`, so pieces on the board could not be tapped (caught by E2E).
## «نه، مرسی!» (No Thanks!, 2026-10-08, owner list batch 3)

- Standard rules: cards 3–35 with nine removed unseen, 11 chips (9 for six, 7 for seven players), take with the chips or
  pay one to refuse, the taker continues, runs score only their lowest card, chips subtract, lowest total wins.
  Chip counts are secret until the end (projected only to their owner); deck and removed cards are never projected.
  The 2-player game is offered (unofficial, common) because tutorial tables have two seats. Result scores are shown
  as positive totals (lower is better). Timeouts refuse while chips last, otherwise take (no elimination).
- Look: bold numbered cards from cool to hot, a stacked red chip pile with a count, a face-down deck, players' cards
  grouped in runs with only the scoring card bright, big take/refuse buttons with the score impact of taking.
## «گاو شش» (6 nimmt!, 2026-10-08, owner list batch 3)

- Standard rules for 2–10 players: 104 cards with bullheads, ten cards each, four rows, simultaneous hidden choice,
  placement lowest first, the sixth card takes the row, a card below every row makes its owner choose a row, rounds
  until someone reaches 66 (option: one round), fewest bullheads wins. Hands, pending choices, the undealt deck and
  penalties collected in the running round are private; all choices of a turn are revealed together (including cards
  still waiting while a row choice is pending). Timeouts play the lowest card / the cheapest row for everyone the game
  waits on. Resign ends the game with the resigner last.
- Look: classic numbered cards coloured by penalty with bull heads, rows with a red «۶» danger slot and a bullhead
  total, revealed choices in order with who took what, rows turn into buttons for a forced choice, tap-to-play hand.
## «نامه عاشقانه» (Love Letter, 2026-10-08, owner list batch 3)

- Classic 16-card edition for 2–4 players (Guard ×5 … Princess), one card set aside (two players: three more face up),
  draw-and-play turns, all card effects incl. Handmaid protection, Prince on yourself, the set-aside card when the
  deck is empty, the Countess rule; round by last standing or highest card (tie → discard total; still tied → all tied
  win); tokens 7/5/4, option "short" (3 tokens). Hidden: hands, deck, set-aside card; a Priest look (and a Baron tie)
  is projected only to the players concerned. Timeouts play the lowest legal card (never the Princess) on a random
  target. Resign leaves the game; the last remaining player wins.
- Look: parchment cards with value, drawn emblem, name, effect and a wax seal; opponents with heart tokens, Handmaid
  shield, discard rows; private "only you see" banner; target buttons on players and a guess strip for the Guard.
## «جمجمه» (Skull, 2026-10-08, owner list batch 3)

- Standard rules for 3–6 (2-player offered as unofficial for tutorials): everyone places a first disc in turn order,
  then place or bid (bids from 1 up to every disc on the table; the maximum ends bidding at once), raise or pass,
  the challenger turns all their own discs first and then picks opponents' top discs; all roses → a point (two win);
  a skull → the challenger loses a random disc (only they learn which; engine RNG so replay is exact) and the skull's
  owner starts the next round; no discs left → out; last standing wins. Hidden: hands and placed stacks (counts
  public); owners see their own stack. Timeouts place a rose, pass, or flip the first possible stack.
- Look: tavern coasters — leather faces with a drawn rose or skull, patterned backs in seat colours, stacked per
  player, two-point mats, a bid strip with number chips, opponents' stacks become "turn" buttons in the reveal,
  turned discs flip up.## «کودتا» (Coup, 2026-10-08, owner list batch 3)

- Base game for 2–6 players: 15-card court (3 of each role), two influence and two coins each (two players: the
  starting player has one coin). Income, Foreign Aid (any Duke claim blocks), Coup (7, forced at 10+), Tax, Assassinate
  (3; Contessa blocks), Steal (2; Captain/Ambassador block), Exchange (draw 2, keep as many as held). One response
  window per claim: every other living player may challenge or accept, the target (anyone for Foreign Aid) may block;
  a block opens its own challenge window. A true claim costs the challenger an influence and the claimer reshuffles
  the shown card and redraws; a false one costs the claimer and cancels the action. A failed Assassin claim refunds
  the 3 coins; after a lost challenge on Assassinate/Steal the target still gets the chance to block. The first
  player to respond wins the window (no priority ordering between simultaneous challengers). Players choose which
  card to lose when two are face down. Hidden: face-down cards, the deck and the Ambassador's options.
  Timeouts: Income (or Coup on the first opponent at 10+), accept every response, lose the first face-down card,
  keep the first cards offered. Resign reveals both cards.
- Look: plum velvet court, gilt-framed role cards with drawn emblems (crown, dagger, anchor, scroll, fan) in role
  colours, coin pills that bump on change, a claim banner with role tags, action board coloured by claimed role,
  red challenge button, lost cards greyed with a ✕ badge and a flip-in animation, target players pulse while aiming.
- Polish passes (screenshots 360/1440): (1) lost cards keep their emblem readable with a ✕ badge instead of a cross
  over the art; the court uses two columns at 360; (2) the empty event log is hidden and "resolved" lines are dropped;
  (3) hover lifts on action/response buttons replaced by glow — the lift made a button "unstable" under the pointer
  (e2e click stalled at 1440); (4) the court/hand no longer shrink to a narrow column on the result screen.
## «بنگاه» (For Sale, 2026-10-08, owner list batch 4)

- Official 3–6 players plus an unofficial 2-player game (10 property and 10 cheque cards removed; needed for the
  2-seat tutorial). Properties 1–30, cheques 0,0,2–15 ×2; 3 players drop 6 of each, 4 players 2. Coins 18 (5–6: 14).
  Buying: raise or pass in turn; passing takes the cheapest card and refunds half the bid rounded down; the last
  bidder pays in full for the top card and starts the next round. Selling: simultaneous hidden picks, highest
  property takes the highest cheque. Score = cheques + coins; tie → more coins, else shared place. Properties in hand
  and won cheques are private until the end (counts and coins public). Timeouts pass / sell the cheapest property.
  Resign ends the game with the resigner last (same convention as «گاو شش»).
- Look: estate agent's desk; cream property cards with a building that grows by tier (reed hut → house → apartment
  → tower → domed palace), banknote-green cheques (0 is a red «باطل»), cards deal in with a stagger, coin and bid
  bumps, a −/+ bid stepper, pass button shows which card you'd get and what it costs.
- Polish passes (360/1440): (1) SVG text clipped — card SVGs forced to LTR so text anchors are right; sell buttons
  hug the cards; (2) result screen: player strip hidden, totals sorted by place with the winner framed and an
  explicit "cheques + coins = total" line.
## «اشرافی» (High Society, 2026-10-08, owner list batch 4)

- Official 3–5 players plus an unofficial 2-player game (for the 2-seat tutorial). Money 1 2 3 4 6 8 10 12 15 20 25;
  16 status cards (luxury 1–10, prestige ×3, passé, scandal, faux pas); the 4th red-frame card (prestige/scandal)
  ends the game unauctioned. Bids add money cards; passing takes them back. Normal cards: last bidder pays and wins;
  disgrace: the first to pass takes the card and keeps their money, everyone else pays. The winner/taker starts the
  next auction. Faux pas discards the owner's lowest luxury automatically (always optimal: status is monotonic in the
  luxury sum and the tie-break uses the highest card) or the next luxury won. End: the poorest player(s) are out
  unless everyone is equally poor; then status, money, highest luxury card. Hands are private, bids/spent/won public.
- Look: art-deco salon; ivory status cards with gilt numerals (red frames for prestige/scandal, grey for disgrace),
  four red lamps counting red cards, guilloché banknotes (20/25 in gold), tap-to-select note fan that lifts, the bid
  button states the total and the minimum, stage turns red for disgrace auctions, card reveal flip.
- Polish passes (360/1440): (1) stage card enlarged on wide screens; red-frame lamps labelled "قاب قرمز: n از ۴";
  (2) result: players sorted by place, final money shown with "کم‌پول‌ترین" marking the eliminated.
## «سوشی گردان» (Sushi Go!, 2026-10-08, owner list batch 4)

- Original Sushi Go! for 2–5: 108 cards, hands 10/9/8/7, three rounds, simultaneous hidden picks, hands pass to the
  next seat. Chopsticks: pick two, chopsticks return to the passed hand. Wasabi triples the next nigiri. Maki most 6
  / second 3 with ties split (rounded down); a tie for most gives no second. Puddings kept; most +6, fewest −6 (no
  penalty with two players), ties split; all equal → nothing. Score tie → more puddings, else shared place.
  Timeouts pick the first card. Resign ends the game with the resigner last.
- Look: sushi bar; dishes drawn on plates with rim colours per dish family, your hand on a moving conveyor belt
  (plates slide in), tableaux on wooden geta boards grouped by dish with running set points and maki count,
  freshly revealed plates pop in, per-round score table.
- Polish passes (360/1440): (1) pudding counter uses a plate icon instead of an emoji; (2) the middle dot " · "
  next to Persian numerals reads like «۰» — replaced with «،» here and in «کودتا»، «بنگاه»، «اشرافی»; (3) the round
  line is hidden on the result screen.
## «کاوشگران» (Lost Cities, 2026-10-08, owner list batch 4)

- Classic two-player game: five colours (2–10 plus three wagers), hands of 8, place (expedition strictly ascending,
  wagers only before numbers) or discard, then draw from the deck or a discard pile other than the one just used.
  The round ends with the last deck card; expedition = (sum − 20) × (1 + wagers), +20 for 8+ cards. Three rounds
  (option «یک دست»). The loser of a round starts the next (tie alternates) — the published rules differ between
  editions; this is recorded as our choice. Hands/deck hidden. Timeout: discard the lowest card, draw from the deck.
  Resign loses.
- Look: explorer's map table; five colour columns (desert/sea/mountain/jungle/volcano glyphs) with the rival's
  expedition above, parchment discard piles on the map, yours below, live per-expedition scores; striped wager cards;
  pick a card then «روی سفر …» / «دور بینداز» (or tap the glowing pile), piles and deck glow in the draw phase.
- Polish passes (360/1440): (1) stacked small cards show their value strip (top-aligned content, smaller overlap);
  (2) the rival's stack cascades the same way and sits against the map, so every card's value stays readable.
- `simultaneous-actions` capability declared for «سوشی گردان» and «بنگاه» (manifest is descriptive only).
## «هم‌فکر» (The Mind, 2026-10-08, owner list batch 4)

- Cooperative 2–4 players, live and friendly only (a team result has no rating meaning; asynchronous play makes no
  sense for a timing game). Level n deals n cards of 1–100; anyone may play their lowest card at any time — actions
  are ordered by arrival at the server. A card played while someone holds a lower one costs a life and discards
  every lower card. Throwing star: everyone still holding cards must agree; each discards their lowest card. Levels
  12/10/8; lives = players; one star; star after levels 2/5/8, life after 3/6/9 (max 5 lives, 3 stars).
  Turn timeout (a minute of silence): the lowest card on the table is played for its holder (never a mistake).
  Resign ends the game as a team loss.
- Team outcome convention (no SDK change): a team win is every seat at place 1 with reason 'win'; a loss is every
  seat at place 2. The generic result panel now shows «شما بردید» when every seat is first with reason 'win'
  (otherwise a shared first place stays «مساوی»). Server progression already treats equal places neutrally.
- Look: a quiet night table — the pile's top number glows and "breathes", card hue warms as numbers climb, hearts and
  throwing stars in the HUD, teammates show only face-down counts and star votes, one large «بگذار n» button, a red
  flash and a list of discarded cards on a mistake.
## «گوهرفروش» (Splendor, 2026-10-08, owner list batch 5)

- 2–4 players; gems 4/5/7 per colour plus 5 gold; 90 development cards in three levels (40/30/20) and 10 nobles.
  The cards are generated from per-colour cost patterns that follow the original's distribution (levels, prestige,
  cost shapes) rather than a card-for-card copy; nobles are 4+4 of adjacent colours or 3+3+3. Take three different
  gems (fewer only when fewer colours remain), two of a pile with four or more, reserve (face up or blind; max three;
  +1 gold) or buy (bonuses discount, gold is wild). Over ten tokens → return phase. The first eligible noble visits
  automatically at the end of the turn (a choice between two simultaneous nobles is not offered — rare; noted).
  Reaching 15 finishes the round; tie → fewer cards. A `pass` exists only when no other action is legal. Blind
  reserves are hidden from others ({ level } only); deck order hidden. Timeouts: take gems / buy / reserve blind.
- Look: jeweller's velvet; faceted gem chips, ivory cards with a gem-coloured crown band, points and cost pips, a
  faint gem watermark; level decks as striped tiles (معدن / کارگاه / کاروان) that reserve blind; nobles as turbaned
  portrait tiles; rival ledgers show bonuses (squares) and tokens (chips); tap gems to build a take (tap twice for a
  pair), tap a card for «خرید» / «رزرو», shortfall shown when unaffordable.
- Polish passes (360/1440): (1) cards keep a 5:7 shape and the market is capped at 36rem so desktop cards are not
  stretched; a gem watermark fills the card body.
## «کاشی‌کار» (Azul, 2026-10-08, owner list batch 5)

- Standard Azul for 2–4 (fixed coloured wall side): 100 tiles, 5/7/9 factories, factory or centre drafting with the
  first-player marker, pattern lines (one colour, not already on that wall row), floor penalties −1 −1 −2 −2 −2 −3 −3
  (excess tiles beyond seven go to the lid), automatic wall tiling with adjacency scoring, score floored at 0, bag
  refilled from the lid. Ends after the round in which a wall row is completed; bonuses rows 2 / columns 7 /
  colours 10; tie → more complete rows. Only the bag order is hidden (the manifest has no hidden-information flag).
  Timeout: take the smallest group onto the first legal line. Resign ends the game with the resigner last.
- Look: Isfahan tile-work; glazed tiles with an eight-point star (lapis, saffron, pomegranate, black-and-gold,
  turquoise), factories as round kiln plates in a 2×2 grid, a brass centre tray with the «۱» marker, boards in deep
  indigo with stepped pattern lines, a ghost-glazed 5×5 wall and the floor with penalty labels; pick a tile group,
  allowed lines glow; round gains summary.
- Polish passes (360/1440): (1) factory tile groups overflowed the fixed round plates and covered the boards (clicks
  intercepted at both sizes) — each factory tile is now its own button in a 2×2 grid.
## «کاروان» (Jaipur, 2026-10-08, owner list batch 5)

- Two-player Jaipur: 55 cards, market of five (three camels to start), hands of five with camels to the herd, take
  one good (hand limit 7), take all camels, exchange ≥2 market goods for hand goods and/or camels (no camels taken, no
  same type given), sell one type (precious goods need two) for the top tokens plus a hidden 3/4/5+ bonus. The round
  ends with three empty token piles or an unrefillable market; most camels +5; round winner by rupees, then bonus
  tokens, then goods tokens. Two seals win (or three rounds); option «یک دست». The round's loser starts the next.
  Hands, deck and bonus values are hidden (owners see their own bonus values; everything is shown at the end).
- Look: caravanserai market — a red carpet with an indigo and gold border holds the market, goods cards with drawn
  wares, brass-ringed token stacks showing the next value and how many remain, the rival's stall (card backs, herd,
  earnings). Selecting cards drives one action button (take / exchange n / sell n), a camel stepper for exchanges,
  and a separate «همهٔ شترها».
- Polish passes (360/1440): (1) the result screen shows both stalls (yours was hidden with the hand).
## «چهل‌تکه» (Patchwork, 2026-10-08, owner list batch 5)

- Two-player Patchwork, perfect information: 33 patches in a circle — a generated set following the original's sizes
  and cost/time/income ranges, not a piece-for-piece copy — the smallest one right after the neutral token; 9×9
  quilts; 53-space time track. The player behind moves (tie: whoever arrived last). Buy one of the three patches after
  the token (rotate/flip; must fit) or advance one past the opponent for one button per space. Income spaces 5…53 pay
  the buttons sewn on the quilt; the first to pass each leather space (20, 26, 32, 38, 44) places a 1×1 patch at
  once. First complete 7×7 square +7. End when both reach 53: buttons − 2 × empty squares; a score tie goes to the
  player who reached the end first. Timeout: advance (leather on the first empty cell). Resign loses.
- Look: quilter's table; printed fabrics per patch hue with stitched seams and wooden buttons, a linen time track
  (income squares in ochre, leather in brown, blue/red pawns), the next six patches with the first three
  highlighted, rotate/flip tools, green/red placement preview and «بدوز».
- Polish passes (360/1440): (1) sewn cells rendered as plain linen (the empty-cell background overrode the fabric
  classes) — fixed; (2) the time track is capped at 34rem so its squares are not huge on desktop.
## «قلمرو» (Kingdomino, 2026-10-08, owner list batch 5)

- Kingdomino for 2–4: 48 dominoes — a generated set following the original's terrain mix (wheat, forest, lake,
  grassland, swamp, mine; crowns concentrated on rarer terrain and higher numbers), not a copy. 2 players: 24
  dominoes and two kings each; 3 players: 36 and lines of three; 4 players: 48. The first line is picked in random
  king order; afterwards kings act in line order: place the domino (one half next to the castle or matching terrain,
  kingdom within 5×5; discard only when it cannot be placed) then pick from the next line, as one action. Score:
  region size × crowns; tie → largest region, then crowns. Only the deck order is hidden. Timeout: first legal
  placement (or discard) and the first free domino. Resign ends the game with the resigner last.
- Look: illuminated map; painted terrain squares (wheat stalks, tree crowns, lake ripples, meadow dots, reeds, ore),
  gold crowns, castle tile, numbered dominoes with coloured king markers in «این دور» / «دور بعد» lines; your 9×9
  field highlights every cell where the domino can start for the current rotation, with a live preview.
## «بازار سبزی» (Point Salad, 2026-10-08, owner list batch 6)

- 2–6 players; 108 double-sided cards (six vegetables × 18). The scoring rules are generated from the original's rule
  families — vegetable sets, ± per vegetable, even/odd, most/fewest of a vegetable, full sets, most/fewest in total —
  not a card-for-card copy. Three cards of each vegetable per player are used (2 players 36 … 6 players 108). Market:
  three rule piles with two vegetables under each; take a top rule or two vegetables (one if only one is left), then
  optionally flip one of your rules into its vegetable (sent in the same action). Slots refill from the pile above;
  an empty pile borrows from the bottom of the largest. Game ends when all cards are taken; most/fewest compare with
  everyone and ties share. Public information apart from pile order. Timeout: take the first vegetables.
- Look: greengrocer's stall; slatted crates with chalkboard rule cards (rules drawn with vegetable icons) and
  vegetables below; players show vegetable counts and their rules each with live points; tap a rule to flip it.
- Polish passes (360/1440): (1) at 360 the crates overflowed (two fixed 3rem vegetable slots plus a wide rule card) —
  slots now shrink to fit and rule cards on piles are compact.
## «بلوف حشره‌ها» (Cockroach Poker, 2026-10-08, owner list batch 6)

- 2–6 players; 64 cards (eight creatures × 8) all dealt. Give a hand card face down with a claim; the receiver calls
  «راست»/«دروغ» (a right call puts the card in front of the giver, a wrong one in front of the receiver, who then
  starts) or looks («peek», after which they must pass) and passes it on with a new claim to someone who has not seen
  it (never possible with two players; a blind pass is also accepted). Four of one creature face up, or having to give
  with an empty hand, loses. Hidden: hands and the card in play except to those who have seen it.
- Outcome convention: the loser is place 2 and everyone else shares place 1 with reason 'win'; the generic result
  panel now treats any shared first place under reason 'win' as a win (cooperative teams included) — draws keep
  reason 'draw'/'score' and still read «مساوی».
- Look: a smoky card room; creature cards with bold silhouettes on colour fields, the card in play sliding in with
  the claim in a speech bubble and who has seen it, face-up stacks grouped per creature with a throbbing warning at
  three, give/pass built from card + player + claim.
## «سیرک» (Scout, 2026-10-08, owner list batch 6)

- 45 cards (every pair of distinct numbers 1–10). 3 players drop the cards with a 10, 4 players the 9/10, 5 use all;
  2 players are an unofficial variant (cards with 9 or 10 removed, two rounds). Random orientation on the deal; each
  player decides once per round, simultaneously, whether to turn the whole hand over (reversing its order). Hand order
  is fixed. Show adjacent cards forming a set or a run (either direction) that beats the ring's show (more cards → set
  over run → higher lowest number) and capture it; or scout an end card (optionally flipped) into any gap, giving the
  show's owner a chip; Scout & Show once per round (if no show is then possible the turn simply ends). The round ends
  on an emptied hand or when everyone else scouted in a row back to the show's owner, who is then exempt from the
  hand penalty. Score: captured + chips − hand. One round per player.
- Look: circus ring — candy-striped ring with a sawdust centre holding the show, cards with the big top number, a
  star and the other number upside down at the bottom, hue rising with the value; orient choice shows both
  versions of your hand; scouting shows pulsing «+» gaps in the hand.
- Polish passes (360/1440): (1) the upside-down bottom number was pushed outside the card — now anchored inside;
  playing-card glyph replaced with words (it rendered as a box); the ring is visible while choosing the orientation.
## «راه ادویه» (Century: Spice Road, 2026-10-08, owner list batch 6)

- 2–5 players; spices turmeric < saffron < cardamom < cinnamon; caravan limit 10 (excess discarded — the UI offers
  the cheapest). Merchant cards (spice / upgrade N / repeatable trade) and 36 order cards (points = y1 r2 g3 b4 summed)
  are generated sets following the original's kinds and value curve, not copies. Starting hands «2 turmeric» +
  «upgrade 2»; starting spices by seat from the first player 3y, 4y, 4y, 3y+1r, 3y+1r. Play / acquire (one spice
  on each earlier market card; the UI pays the cheapest) / rest / claim (first slot gold 3, second silver 1 while
  2×players of each last). The 6th order (5th with 4–5 players) finishes the round. Score: orders + coins + non-turmeric
  spices; tie → later in turn order. Only deck orders are hidden. Timeout: rest, else play a spice card, else take the
  first market card.
- Look: caravanserai on the spice road; sandstone merchant cards (blue for upgrades, terracotta for trades), golden
  order cards with points and needed cubes, brass gold/silver coin badges, spice cubes left on market cards, a
  trade-count stepper and an upgrade picker with a live preview.
- Polish passes (360/1440): (1) a renderer crash when a selected card stopped being playable for one render (stale
  selection read with a non-null assertion) — the selection is now only used while legal; (2) order and market rows
  are capped at 38rem on desktop.
## «کاغذ و دریا» (Sea Salt & Paper, 2026-10-08, owner list batch 6)

- 2–4 players; 58 cards (duos crab/boat/fish/swimmer/shark, collectors shell/octopus/penguin/sailor, multipliers
  lighthouse/shoal/colony/captain, four mermaids). Card colours follow a fixed rotation over nine colours (mermaids
  white) instead of the printed colours. Draw two (keep one; the other goes to an empty discard pile first) or take a
  pile top; play duos (crab: search a pile, boat: extra turn, fish: draw, swimmer+shark: steal at random); with 7+
  points «بس» or «آخرین فرصت» with the original's caller/others scoring; an exhausted deck ends the round with no
  points; four mermaids win immediately (others share second). Target 40/35/30. Duo pairs count in hand and played.
  Hidden: hands, deck, the two drawn cards and a crab-searched pile (except to the searcher). Timeout: take a pile
  top (or draw and keep the first), then end the turn.
- Look: origami on a paper sea; folded-paper cards (two-tone crease) with geometric creatures, a striped paper deck,
  two discard piles on a watercolour sea, private draw-two choice, duo actions offered from the two selected cards,
  live hand points and «بس!» / «آخرین فرصت» once at 7.
## «آتش‌بازی» (Hanabi, 2026-10-08, owner list batch 7)

- Cooperative 2–5, friendly only; 50 cards, hands of 5 (4 with 4–5 players), 8 clue tokens, 3 fuses. Clue a colour or
  number (must touch a card; marks positive and negative knowledge), discard (+1 clue, not at 8), or play (wrong play
  burns a fuse; a finished colour returns a clue). Deck out → everyone one more turn. Outcome: three fuses (or resign)
  → team loss (everyone place 2); otherwise a team win carrying the stack total as score. Each viewer sees every hand
  but their own (own cards carry only the clue knowledge). Timeout: discard the oldest card (or clue at 8 tokens).
- Look: night sky; firework stacks that burst as they grow, glowing clue tokens and fuses, teammates' firework cards
  with the clues they hold (freshly clued cards flash), your own cards as patterned backs showing what you know,
  including «نه: …» negatives; discard pile shown.
- Polish (360/1440): stacks capped at 30rem; card sparks dimmed so numbers read clearly.
## «مسابقهٔ شترها» (Camel Up, 2026-10-08, owner list batch 7)

- First edition without crazy camels, 2–8 players (2 unofficial). Five camels on 16 spaces stack and carry the camels
  on top; five 1–3 dice drawn at random from the pyramid (+1 coin). Leg-bet tiles 5/3/2 per camel; one desert tile per
  player (oasis +1 on top / mirage −1 underneath; not space 1, not under camels, not on or beside another tile; owner
  +1 coin on landing), reset each leg. Leg scoring: tile value for the leader, 1 for second, −1 otherwise. Crossing
  space 16 ends the game; overall winner/loser bets pay 8, 5, 3, 2, 1, 1… in placing order, −1 if wrong. Coins never
  drop below 0. Start 3 coins. Hidden: overall bets (count public; own bets shown to you); all revealed at the end.
  Timeout: roll a die.
- Look: desert race course; 16 sand tiles in two rows with painted camels stacked (top drawn highest, hop animation),
  oasis/mirage badges, pyramid button with remaining dice and the last roll announced, leg-bet tiles in camel colours,
  secret overall-bet buttons per unused camel card.
- Polish (360/1440): «پایان» marker moved onto space 16; track capped at 42rem; bigger camels on desktop.
## «شهر تاس» (Machi Koro, 2026-10-08, owner list batch 7)

- Base game, 2–4 players, perfect information: start Wheat Field + Bakery + 3 coins; all 15 establishments on display
  (6 each; majors one per player); landmarks Train Station 4, Shopping Mall 10, Amusement Park 16, Radio Tower 22. Roll
  1 (or 2 with the station) dice; Radio Tower: one reroll; resolution red (counter-clockwise from the roller) → blue/
  green → purple (Stadium automatic; TV Station and Business Center ask the roller). Mall +1 for cup/bread cards.
  Build one card or landmark, or pass; doubles with the Amusement Park give another turn; four landmarks win.
  Timeout: roll one die, decline purple choices, build nothing.
- Look: toy town; establishment cards in their colours with activation numbers and effect lines, tumbling dice with
  the sum and everyone's income from the roll, supply grid with prices and stock, landmarks that light up gold.
## «غول‌های شهر» (King of Tokyo, 2026-10-08, owner list batch 7)

- 2–6 players, base rules with a single Tokyo spot at every count (no Tokyo Bay for 5–6 — a stated simplification).
  Six dice, up to three rolls keeping any; numbers score on three of a kind (+1 per extra), hearts heal outside Tokyo,
  bolts give energy, claws hit Tokyo from outside or everyone from Tokyo; a hit Tokyo monster may yield (the attacker
  enters); entering +1 VP, starting a turn inside +2 VP. Power cards: a curated 23-card set of base-style discard and
  keep effects with Persian names (not the full 66): VP/energy/heal/damage discards and keeps like armour, acid,
  regeneration, extra energy, bigger, herbivore, urbavore, alpha, solar, underdog. 2 energy sweeps the market. 20 VP
  or last monster alive wins. Timeouts: resolve what is on the table, stay in Tokyo, buy nothing.
- Look: neon city at night; skyline arena showing the monster in Tokyo (stomp animation), monster panels in their own
  hue with health and 20-point star bars and energy, chunky dice that lift when kept, comic-style power cards.
- Polish (360/1440): bar labels centred on the bars.
## «ارگ‌ها» (Citadels, 2026-10-08, owner list batch 7)

- 2–7 players with the eight base characters and the 54 coloured districts; purple special districts are left out
  (so the colour bonus is +3 for all four colours). Draft from the crowned player: one character removed face down,
  2/1 face up with 4/5 players (never the King); 2–3 players each take two characters in turn order (a simplified
  draft without the 2-player discard sequence). Characters called 1→8: 2 gold or draw 2 keep 1; build one district
  (Architect: +2 cards, three builds); Assassin kill, Thief rob (paid when the victim is called), Magician swap/redraw,
  King crown (also at round end if killed), Bishop protected, Merchant +1, Warlord destroy at cost − 1 (not completed
  cities, not the living Bishop); colour income automatic. No duplicate districts. Eighth district ends the game
  after the round: costs + 3 four colours + 4 first / + 2 other completed cities. Timeouts: first character, gold, end.
- Look: illuminated city chronicle; parchment district cards with colour banners and gold-coin costs, gilded
  character seals in a 1–8 track marking called, killed and robbed characters and their holders, the draft pool only
  for the picker, an ability panel for the active character.

## «قلعه‌سازان» (Carcassonne, 2026-10-08, owner list batch 8)

- 2–5 players, base game's 72 tiles (24 types, counts as published) with the start tile in the middle; farmers and
  fields are left out (the common beginner rule). Each player has 7 followers. Placing: the drawn tile must touch the
  map and match every touching edge; a tile with no legal spot anywhere is discarded. One follower may go on a city,
  road or monastery of the placed tile if that city/road has no follower yet. Completion: city 2 per tile + 2 per
  pennant, road 1 per tile, monastery 9 when surrounded; most followers score (ties all), followers return. End: city
  1 per tile + 1 per pennant, road 1 per tile, monastery 1 + neighbours. The stack order is hidden; the drawn tile is
  public. Timeout: first legal spot, no follower.
- Look: wheat-field tiles drawn in SVG (sandstone cities with dashed terracotta walls, cream roads, red-roofed
  monasteries, blue pennants) on a dark oak, scrollable/zoomable map (LTR, module coordinates); legal spots glow, the
  chosen spot shows a live preview of the rotated tile and follower; the last tile is outlined in its owner's colour.

## «لوبیاکاری» (Bohnanza, 2026-10-08, owner list batch 8)

- 2–5 players (the 2-player count uses the same rules), the ten base bean types (150 cards, published counts and
  beanometers; no cocoa/expansion beans). Five cards each; hand order is fixed and private. Turn: plant the first
  card (must) and the second (may) into a field holding the same bean or empty; flip two; the active player makes
  offers to one player at a time (face-up and/or hand cards given, bean types wanted; an empty want is a donation)
  that the target accepts (first matching cards from hand) or declines; ending the trade gives the active player the
  remaining face-up cards; everyone then plants what they received (any order, harvesting first if needed); the
  active player draws three. Harvest any time with the single-bean protection rule; coin cards leave play. Third
  field for 3 coins. Simplification: one pass through the deck (no reshuffles) — when the deck cannot supply a flip
  or draw, all fields are harvested and the most coins win (ties share). Other players cannot start their own trades.
- Look: market-garden table — tall seed-packet bean cards with beanometer strips (thresholds light up as a field
  grows), furrowed soil plots, a burlap trade cloth with the deck, an offer builder and a paper offer slip.

## «شگفتی‌ها: دوئل» (7 Wonders Duel, 2026-10-08, owner list batch 8)

- Two players; the 12 base wonders (8 drafted 4 + 4 in the A·B·B·A / B·A·A·B order), 10 progress tokens (5 on the
  board), 66 age cards + 7 guilds with Persian names and effects modelled on the base game (costs/values close to the
  published ones but not a verified one-to-one reproduction). Card structures: Age I 2-3-4-5-6, Age II 6-5-4-3-2,
  Age III 2-3-4-2-4-3-2 with 3 random guilds; alternate rows face down, revealed when uncovered. Build (resources,
  choice producers, trades at 2 + opponent brown/grey or 1 with a reserve; chains free), discard for 2 + yellow cards,
  or a wonder (max 7 total; Theology/replay wonders give another turn). Military tokens at 3/6 (2/5 coins), supremacy at
  9; science pairs → progress token, six symbols (law counts) win; civilian VP with blue tie-break otherwise.
- Simplifications: the weaker military player starts the next age (no choice prompt; tie → the player who did not
  take the last card); the Great Library offers three random out-of-game tokens only to its builder.
- Look: sandstone court with lapis wonder plates (gold when built), coloured effect bands on cards, age-specific card
  backs, a bronze conflict track with coin tokens and a sliding pawn, green progress discs.

## «قلمرو» (Dominion, 2026-10-08, owner list batch 9)

- 2–4 players with the base treasures/victory cards (no Curse pile, since no kingdom card gives curses) and the
  "first game" kingdom: Cellar, Moat, Merchant, Village, Workshop, Militia, Remodel, Smithy, Market, Mine (10 each).
  Province/Duchy/Estate piles 8 (2 players) or 12. Turn phases action → buy (playing treasures or buying ends the
  action phase) → cleanup. Choices of Cellar/Workshop/Remodel/Mine travel with the play command. Militia: every other
  player with more than 3 cards discards to 3 at the same time; Moat in hand reveals automatically. Merchant's +1
  applies to the first Silver played. End after the turn in which Provinces or three piles run out; ties share
  (no fewer-turns tie-break). Hidden: hands, deck order and discard piles below the top card.
- Look: royal ledger — parchment cards with a wax cost seal and a type band (gold treasure, green victory, red
  attack, blue reaction), supply piles on a crimson velvet board, the turn tally as pills.

## «نبرد ستاره‌ها» (Star Realms, 2026-10-08, owner list batch 9)

- Two players, 50 authority, 8 Scouts + 2 Vipers; first player draws 3. The 65-card trade deck is generated (original
  Persian names; costs and effects modelled on the four factions of the base game, not a verified reproduction; "or"
  choices folded into fixed effects; no base-destroy effects on ships). Explorers unlimited. Ally abilities fire
  automatically once per card per turn when another card of the faction is in play (bases included); scrap abilities
  are optional one-shots; Machine Cult scrap and Blob trade-row scrap are allowances; Star Empire discards are
  resolved by the opponent at the start of their next turn. Bases re-apply their primary ability at the start of each
  of their owner's turns; outposts must fall before other bases or the player. Authority ≤ 0 loses.
- Look: starfield bridge — faction-framed glowing cards with a faction emblem, red/blue authority orbs, trade row
  band, pooled trade/combat pills, fleet line of played ships.

## «خدمه: سیارهٔ نهم» and «خدمه: اعماق دریا» (The Crew ×2, 2026-10-08, owner list batch 9)

- Shared trick core in `games/the-crew/src/trick.ts` and a module factory (`crewModule`) used by both editions:
  40 cards (four colours 1–9, rockets 1–4 as trumps), follow suit, rocket 4 holder is commander and leads; one
  communication per player per mission between tricks (highest/lowest/only card of a colour, shown publicly).
  3–5 players; with 3 the one card that does not divide evenly is set aside face up (never rocket 4). The tutorial
  tables have two seats, so setup accepts 2 players only for the scripted tutorial deal. Cooperative outcome:
  success = everyone place 1 (reason win), failure/resign = everyone place 2. One mission per table.
- Planet Nine: host picks mission 1–10 (task count and order tokens: relative numbered order and "last");
  tasks are task cards drafted from the commander clockwise; a task fails if anyone but its owner wins it.
  Not the 50-mission logbook (no dead-zone/distress rules) — a compact mission ladder instead.
- Deep Sea: host picks a difficulty target (3–11); condition tasks (15 original conditions such as win a nine,
  win no tricks, exactly N tricks, last trick, no rockets, more pink than blue) are revealed until their difficulty
  sum reaches the target, then drafted. Not the published task-card list.
- Look: mission console — space theme (violet nebula) for Planet Nine, sea theme (teal depths) for Deep Sea; task
  cards with order tokens and ✓/✗ status, a trick table with player names, crew pills showing the communicated card.

## «پایگاه فضایی» (Space Base, 2026-10-08, owner list batch 10)

- 2–5 players, 12 sectors each with a starting ship; roll 2d6 and choose separate sectors or the sum — the roller's
  choice applies to everyone (simplification: in the published game each player chooses for themselves). Blue
  rewards for the roller's stations, red rewards for everyone else's deployed ships; buy at most one ship per turn
  (the old station is deployed); credits rise to income at the end of your turn; the game ends after the turn in
  which someone reaches 40 VP. Starting credits 3, 4, 5… in turn order.
- The ship list is generated (sector × level 1–3 × 2 variants = 72 shop ships with original names; rarer sectors pay
  more); no charge, colony or special-ability cards.
- Look: hangar console — gunmetal panels, cyan station rewards and amber deployed rewards per bay, dice that light
  up the bays they hit, a shipyard with level-coloured frames.

## «نبرد تاس» (Dice Throne, 2026-10-08, owner list batch 10)

- Two players; four original heroes (mountain warrior, shadow runner, fire-starter, guardian of light) with their own
  die faces, five abilities each (symbol counts with tiers, combos, small/large straights, an undefendable ultimate)
  and defence dice. 30 HP (shortened from 50 for a single-session duel), 2 CP (max 15), +1 CP per turn. Up to three
  rolls keeping any dice, extra rolls for 2 CP; defendable attacks wait for the defender's defence roll. Statuses:
  wound (1 HP per stack at upkeep, max 3), stun (lose the next offensive phase), shield (prevent 3 once). No card
  deck — CP only buys extra rolls and moves through abilities. Hero pick: first picker also plays first.
- Look: arena — stone floor, hero-coloured banners with a sliding health bar and status badges, chunky dice showing
  the hero's symbols (tap to keep), an ability board that lights up the combos your dice make.

## «راه الدورادو» (The Quest for El Dorado, 2026-10-08, owner list batch 10)

- 2–4 players on one fixed 11×6 hex map (odd-r offset; jungle/water/village costs 1–3, rubble = discard N cards,
  base camp = remove N cards, mountains blocked, four start hexes and four El Dorado hexes). The map is shorter than
  the published modular boards so an online race fits one session; no blockade tiles or caves.
- Start deck 3 explorers, 1 sailor, 4 travellers; hand of 4. A card's points can be spread over consecutive hexes of
  its colour (jokers fix their colour on first use), cards are never combined for one hex; occupied hexes are blocked.
  One purchase per turn with coin points (other cards count ½); the whole market (18 types, 3 each) is open from the
  start; single-use cards leave the game when used. Reaching El Dorado ends the game at the end of the round:
  arrivals share first place, the rest rank by distance.
- Look: explorer's map — parchment frame around an SVG hex jungle, glowing reachable hexes for the selected card,
  coloured expedition pawns, seed-packet style cards and a market strip.

## «آرکانا» (Res Arcana, 2026-10-08, owner list batch 10)

- 2–4 players. Original card set in the spirit of the game: 24 artifacts (each player is dealt 6: 3 in hand, 3 in a
  private deck), 4 mages (collect two essences), 5 places of power (cost, VP, collect or a VP power) and 6 monuments
  (4 gold, 2 VP, two face up). Essences fire/life/calm/death/gold, everyone starts with one of each. Round: collect,
  then single actions in turn until all pass (play, tap once per round, buy, discard for 1 gold or 2 of an essence,
  pass = draw 1; first to pass leads next round). Ends at the end of a round with someone on 10+ VP; most VP wins,
  ties share. Not included: attacks, dragons/creatures, reactions, "any essence" costs, mage/item drafting.
- Look: alchemist's table — faceted essence gems, vellum card plates (cost / collect / power rows), a velvet shelf
  for places of power and monuments, tapped cards tilt.

## «رقابت کهکشانی» (Race for the Galaxy, 2026-10-08, owner list batch 10)

- 2–4 players. Original generated card set: 3 start worlds, 32 worlds (production/windfall/military with four good
  colours) and 20 developments with simple powers (develop −1, settle −1, military, explore +1, consume +1). Hand of
  4 at start (no draw-6-discard-2). Each round every player secretly chooses one of five phases; chosen phases run
  in order for everyone with a bonus for the chooser (explore 4 instead of 2, develop −1, settle draws 1 afterwards,
  consume ×2, produce also fills windfalls). Placement pays in cards from hand; military worlds need military ≥
  defence. Consume turns each good into VP chips (no trade); hand limit 10. Ends after a round with a 12-card
  tableau or an empty chip pool (12 per player). Not included: trade, search, takeovers, 6-cost dev bonuses, goals.
- Look: star-chart command deck — five phase tiles with emoji glyphs (secret choice, then lit when chosen), planet
  orbs coloured by good with glowing goods, violet hex developments, empires waiting on others outlined in amber.

## Game screen: fullscreen target and stage restyle (2026-10-08)

- Fullscreen now targets the `.game` container, which fills the screen and scrolls itself. Fullscreen on `<html>`
  hid the board: browsers force `overflow: hidden` on a fullscreen root (measured: computed `overflow-y: hidden`),
  so anything below the fold could not be reached. Dialogs/drawers are native modal `<dialog>`s in the top layer and
  still show; toasts (fixed in `<body>`) are not visible while fullscreen.
- The table stage is a single graphite panel instead of walnut rim + felt + the game's own panel; the status strip
  is one slim sticky line with an accent edge for "your move" (no full-colour slab covering the board on phones);
  tutorial text appears once, in the tutorial panel. Phones hide the table subtitle line.

## «نبرد دریایی» (Battleship, 2026-10-08, owner request)

- Two players, 10×10 sea each, fleet 5/4/3/3/2 (aircraft carrier, battleship, destroyer, submarine, patrol boat),
  horizontal or vertical, no overlaps (touching allowed). Placement is simultaneous and secret (manual with a
  rotate toggle, or a local random layout to start from, then confirm); then single alternating shots — no extra
  shot on a hit (the classic rule). Sunk ships are announced and revealed; first to sink the whole fleet wins.
  Timeouts place a random fleet or fire at the first open cell.
- Look: two vintage nautical charts — parchment frame with sepia Persian coordinates (rows الف…د, columns ۱…۱۰),
  deep water with wave hatching, drawn steel hulls with deck guns, flame bursts for hits, splash rings for misses,
  darkened hulls when sunk; a fleet tray for placement.

## Generated art pipeline — pilot on «آنمچد» (Unmatched), 2026-10-09

- Art is generated with Higgsfield (GPT Image 2.5, 4K, medium quality, 1.25 credits per image) as **sprite sheets**:
  one sheet per asset family (here: 14 portraits + 4 card-type seals in a 5×4 grid; 4 arenas in a 2×2 grid).
  Prompts ask for original artwork (public-domain characters, no copying of the published game's art).
- `.playwright/art/crop.cjs` crops sheets with Chromium's canvas (no image library) — even grid cells, or panels
  found by scanning for the dark gutter — and encodes WebP into `games/<slug>/src/art/`. Raw sheets stay in the
  gitignored `.playwright/art/`.
- WebP, not traced SVG: tracing painted art either balloons the file or posterises it; WebP portraits are 8–15 KB.
  Vite emits each image as its own hashed file, loaded only when shown (one arena per match).
- Unmatched: `art.tsx` now frames the portraits/seals/arenas in SVG (`<image>`), replacing ~25 KB of hand-drawn
  vector art; the board's space network and paths are still drawn in code on top of the painted arena.

## املاک generated art (Priority A)
- Tokens (car, samovar, ship, horse, plane, top hat), house/hotel, space icons and corner art are WebP cut-outs from one 5×4 sheet (`amlak-icons`, 1.25 credits); background removed by border-connected flood-fill keying in `.playwright/art/crop.cjs` (`cutout` tolerance), so dark interiors survive.
- Centre is the Tehran-skyline quadrant of the shared 2×2 `backdrops` sheet (57 KB); a translucent paper plate keeps the title readable.
- Seats 7–8 keep the vector pawn silhouettes (only six token objects were generated); seat colour is carried by the disc under each token.

## Priority A generated-art redesign (24 games)
- Art for 24 games comes from 13 GPT-Image sheets (5×4 or 2×2, 4K medium, 1.25 credits each, ~16 credits total), several games per sheet. Each sheet is cut into per-asset WebP files under `games/<slug>/src/art/` (`.playwright/art/crop.cjs`; raw sheets stay out of git).
- Background removal on pieces: border-connected flood fill (`cutout`). Dark pieces on the charcoal sheet background (ebony chess set, robber, onyx, skull discs, risk miniatures) use an edge-aware mode (`step`), which grows only across smooth gradients so the piece outline stops it. Irregular sheets are cut with explicit `rect`s; `inset` trims bleed from neighbouring cells.
- Painted art is decoration only: board geometry (routes, hex polygons, tracks, territories, carcassonne tile features) stays vector and code-defined, so rules and hit areas do not depend on generated images. Text, numbers and aria stay in code.
- Not used: TtR cartouche/ticket/city/station (the vector versions stay readable or the game has no such element), Battleship ship (came with a water rectangle; the vector hulls stay), Dominion curse (the game has no curse card).
- Priority B (22 games) used 7 more sheets (~8.75 credits). Two sheets came out with irregular grids (6+4 columns, a 6-wide texture row), so they were cut with explicit rects. For Sale has only cottage and castle art because the sheet dropped two property cells, so cards 1–15 and 16–30 share one painting per half. No Thanks, Sealed Bids and Patchwork stay vector: their art is numbers and code-defined shapes.
- Priority C (9 abstract games) used 2 sheets (2.5 credits). Dark pieces were generated on a light background and light pieces on charcoal, so the flood-fill cutout separates both cleanly. The white go stone reuses the white Othello disc, because the generated "clamshell stone" came out as a seashell. Santorini keeps vector tower tiers (the tier image was a pre-stacked tower) and uses the painted dome. Abalone keeps its vector tray, since the honeycomb texture clashed with the dimples. Hive's dark tiles were lightened to slate so the painted bugs stay visible.
- Achievements (57) and trophy/level art: `tier` lives in `criteria` jsonb (no migration) and only picks the art. Level, mission-count and trophy-count achievements are checked in a second pass because they depend on awards made earlier in the same evaluation. Achievement progress on «پیشرفت» is computed live from the same ledger facts the server awards from.
- Weekly missions: a 20-mission catalog is seeded with only the original three active; re-seeding never overrides the admin's choice. The admin saves "this week's set" in one audited step (`PUT /admin/missions/active`, 1–8 missions); the set stays until the admin changes it (no per-week scheduling yet). No mission requires a win (Requirements §mission: «بدون برد اجباری»), so win-based goals exist only as achievements.
- Level-up/achievement celebration: "already celebrated" is per device (localStorage), so a player on two devices sees it once on each. Never shown on a table page.
- Game names: on the owner's instruction the catalog uses the real published titles, transliterated in Persian (e.g. املاک → مونوپولی, کاشی‌کار → آزول) with the original name beside them. Classic public-domain games keep their Persian names (تخته‌نرد، شطرنج، منچ، مارپله). The two labelled test games (سه‌خطی، مزایده سربسته) are unchanged.
- Catalog covers: one painted 800×450 WebP per game in `apps/web/public/covers/`, showing the real components of each game with no text. They were cut from four 4×4 GPT-Image 2.5 sheets (4K medium, 1.25 credits each, 5 credits total). The per-game SVG `cover.tsx` files were removed.

- Gaia Project faction board (2026-10-10): 14 faction portraits from one Higgsfield gpt_image_2_5 sheet (1.25 credits), cut to art/faction-*.webp. The board adds the printed terraforming wheel with each planet type's steps and the live mine ore cost (TERRAFORM_ORE at the player's level), numbered resource tracks (core CAP, now exported) and printed build costs (core BUILD_COST, now shared by minePlan/upgradeCost). Gleens' gaia cost is mirrored in the renderer.

- Gaia Project faction board (2026-10-10): 14 faction portraits from one Higgsfield gpt_image_2_5 sheet, cut to art/faction-*.webp. The board adds the printed terraforming wheel with each planet type's steps and the live mine ore cost (TERRAFORM_ORE at the player's level), numbered resource tracks (core CAP, now exported) and printed build costs (core BUILD_COST, now shared by minePlan/upgradeCost). The Gleens gaia-mine cost is mirrored in the renderer.

## Game of the day «بازی روز» (2026-10-10)
- Pick: FNV-1a hash of the Tehran date (fixed +03:30, same as `weekKey`) modulo the sorted ids of active, non-test games with an active published version; free games only when at least one exists. No table: the pick is recomputed, so an admin suspending/publishing a game mid-day can change that day's pick. There is no "tutorial-only" game concept in the catalog, so nothing else is excluded.
- The day is the Tehran date of the `game_results` row, not the outbox delivery time. Tutorial tables never count (rewardMatch skips them); cancelled tables have no result event. Only seated users (placements with a userId) get it.
- Bonus (+40 XP, `XP_RULES.dailyGame`) is a separate reward: not counted against or blocked by the 300 XP daily match cap, and not reduced for repeated opponents (it is once per day, so it cannot be farmed).
- Streak = consecutive Tehran days with a daily bonus; the card shows the current streak (ending today or yesterday). The `daily_streak` trophy track uses the best-ever run, so a trophy does not depend on when it is evaluated.
- New achievement definitions reach existing databases the same way earlier ones did: `pnpm db:seed` upserts `ACHIEVEMENTS` (on conflict key+version). No migration (criteria is jsonb). Existing deployments must re-run the seed after deploying.

## Bot opponents «بازی با ربات», waves 0–1 (2026-10-13)
- Scope change by explicit owner instruction: CLAUDE.md lists AI opponents as outside this delivery; the owner asked for them on 2026-10-13. Plan agreed with the owner: games of difficulty ≤ 6 (53 games) in waves; wave 0 = shared infrastructure, wave 1 = checkers, chess, othello, line-three, snakes-ladders. Games of difficulty ≥ 7 get no bot for now.
- Honesty rule (owner-approved): bots are never presented as people. Every bot seat has a persona name with a 🤖 badge and its level; there are no fake accounts and bots never appear in the lobby or open-table lists.
- Algorithmic bots only, no LLM or external API (zero API cost). Bots run in the worker as a `bot` scheduled deadline (a random 1–3 s «thinking» pause, +1 s when the bot has more than 12 options, then up to 1 s of deadline poll), through the same validate/apply path as players. A rejected or crashing bot choice falls back to the first legal non-resign action, so a bot bug cannot stall a table.
- Server load: bounded node budgets per level (never wall clock). Measured averages per decision (dev machine): chess hard ~49 ms, othello hard ~20 ms, checkers hard ~24 ms, everything else < 5 ms.
- Three levels (easy/medium/hard): search depth/node budget per level plus choice noise (easy plays a random move 35% of the time, otherwise one of the top three; medium picks the second-best move 15% of the time; hard always plays a best move).
- Bot moves in perfect-information games may read the full state; hidden-information games (later waves) must decide from `project(state, seat)` only (SDK contract on `GameBot`).
- XP: bot tables give 30% of match XP (6 for completion, 3 for first place) under separate rule ids `xp.bot_match`/`xp.bot_win`. They share the 300 XP daily match cap, and never count toward missions, achievements, game of the day, new-title XP, mastery or rating. Bot tables are always friendly/private; leaving one creates no moderator signal.
- «حریف پیدا نشد» offer: after 30 s in the queue the client offers a bot game; accepting cancels the queued ticket. Friendly multi-player queues: after 60 s (live) / 1 h (turn), two or more matched players start with medium bots in the empty seats; ranked queues and a lone player are never filled.
- Bot tables use live pace with the longest offered move time when the game supports live play, otherwise turn pace with the shortest turn; one live table at a time still applies.
- Deploy note: API and worker must run the same version. An older worker treats the new `bot` deadline as a turn timeout (seen locally with a stale worker process).
- Personas (owner request, same day): each bot seat gets a random, distinct persona from 16 (`BOT_PERSONAS` in contracts: name, avatar, style), stored per table in `settings.bot.personas`, so the name no longer reveals the level. Tables created before this fall back to the bot's order. The level is still shown next to the name.
- Styles (aggressive / balanced / cautious) change what a bot's evaluation prefers, never its search budget: chess (push pieces forward vs king shelter), checkers (advance vs home-row guard), othello (greedy disc count vs avoiding corner-adjacent squares). Line-three and snakes-ladders ignore style.
- Wave 2 (2026-10-13): ludo, yahtzee, backgammon, camel-up, battleship. Ludo: one-move heuristic (capture, enter, goal, threats within six behind, escaping). Yahtzee: «score now» (points minus a per-box par, +4 when on track for the upper bonus) vs «keep and reroll» estimated by sampling one reroll (6/24/80 samples by level); styles shift the reroll margin. Backgammon: whole plays scored one ply deep (pip race, blots within 12 pips of enemy checkers, made points, primes, hits, borne off); doubles when well ahead in the race (not easy), takes unless more than 20% behind. Camel Up and Battleship have hidden information, so their bots decide from their own projection: Camel Up samples the rest of the leg and race (60/250/900 samples) and values actions by expected coins (always lays an oasis); Battleship fires by a ship-placement probability map (easy hunts at random but finishes a wounded ship, medium picks among the five likeliest cells, hard the likeliest) and places its fleet at random.
- The runtime fallback (first legal non-resign hint) only rescues games whose hints are complete actions; for games with partial hints (backgammon `play`, yahtzee `roll`, battleship `fire`) a broken bot would resign. Covered by the bots never being rejected in the self-play tests.
- Wave 3 (2026-10-13): uno, no-thanks, sushi-go, point-salad, six-nimmt, love-letter, lost-cities. All decide from their own projection (hidden hands). UNO: card-usefulness heuristic, always calls UNO (easy forgets 30%), challenges a Wild Draw 4 from a 4+ card hand sometimes. No Thanks: take when the chips cover the points the card adds; a chip grows dearer as chips run low. Sushi Go: marginal value per card given picks left; chopsticks when the second card is worth 4+. Point Salad (public information): points now plus unfinished progress weighed by how much of the game is left. 6 nimmt!: samples opponents' cards from unseen cards (10/40/150) and plays the card with the lowest expected bullheads. Love Letter: card counting plus Priest knowledge; never discards the Princess by choice. Lost Cities: extends expeditions with small gaps, opens a colour only with enough of it in hand, draws discards deterministically (random discard draws stalled rounds).
- Measured hard-vs-easy wins (20 two-player games): uno 17, no-thanks 19, six-nimmt 17, lost-cities 19, sushi-go 14, love-letter 14, point-salad 32/40 after adding progress to its evaluation (11/20 before).
- Phone player strip shows only «ربات <level>» for bots (the style no longer fits next to «متوسط»); the full list in the players drawer shows level and style.

## Coins «سکه» (2026-10-13, owner request)
- Soft currency in an append-only `coin_ledger` (balance = sum; unique `source_key` per event). Earned coins are derived from `reward_ledger` rows at the end of every progression pass (`syncCoins`), so they follow every XP rule (daily cap, repeated opponents, bot share) and back-fill players who earned rewards before coins existed.
- Rates (`COIN_RULES`): match XP ÷ 4 (completed 5, first place 3, bot table 2), new title 5, tutorial 10, game of the day 15, weekly mission 20, achievement by trophy tier 10/20/40/75/150, reaching level n pays 10·n. Admin XP corrections and cosmetic badges pay no coins.
- Spend: only premium days (1 day = 200, 7 days = 1000). A pass starts where the latest premium period ends (including periods not started yet), source `coins` in `entitlements`; spends are taken under a per-user advisory lock after a balance check and are idempotent per client `requestId`. Coins never affect rating, matchmaking or results.
- Buy: `coin_packs` (500/1200/3000) sold through the same server-verified gateway path as plans (`payments.coin_pack_id`, exactly one product per payment). Like plans, price is null and the pack inactive until an admin sets both (audited). Coins are not transferable between players (no item market).
- Known limit: a subscription bought after a coin pass chains on subscriptions only, so it can overlap the pass; `premiumUntil` shows the current period, not chained future passes.

## Avatar builder «ساخت آواتار» (2026-10-13, owner request, approach A)
- Catalogue in code (`contracts/cosmetics.ts`), not admin uploads: no SVG sanitizing risk; item indexes are stored by players, so lists are append-only.
- The built avatar is a compact string (`v1:s1.f0.h1…`) in the existing `avatar_key`; every projection that already carries `avatarKey` shows it with no API change. Legacy icon keys stay valid (bots keep them).
- Unlock: free, coins (`user_cosmetics` row + coin_ledger debit under the same per-user lock as premium spends, idempotent per requestId), or earned live from level, achievements or any league placement at or above the tier (earned items never need a row and can't be bought).
- Profile: bio ≤160 (no control/bidi-control characters), reportable as target `bio`; moderators can clear it (audited). Showcase stores achievement keys the player owns; favourite games must be active.
- Spec/plan: `docs/superpowers/specs/2026-10-13-avatar-profile-design.md`, `docs/superpowers/plans/2026-10-13-avatar-profile.md`.

## Tournaments «تورنمنت» (2026-10-13, owner request)
- Owner decisions: admin-only creation; Swiss (fixed rounds) and knockout (top N of each table advance); live, scheduled start, next round opens automatically; all games allowed; tournament tables are friendly (no rating/league effect, XP and coins still apply).
- Paid tournaments: **explicit owner exception** to "no cash tournaments" in CLAUDE.md, limited to: entry free / coins / Toman (admin's choice); prizes fixed by the admin and paid by the platform (coins, premium days), never from entry fees; no prize pool, no cash withdrawal. The legal/gateway risk of prize pools was explained to the owner, who chose this shape.
- Toman refunds: Zarinpal (and the fake gateway) have no refund API, so a cancelled start, a withdrawal or a paid entry whose seat was gone before verification goes to `tournament_refunds`; an admin pays by hand and records the transfer reference (audited). Coins are returned at once (`refund:<debit id>` source key).
- Capacity: a Toman payment does not reserve a seat; the verified payment registers if the tournament is still open with a free seat, else it queues a refund (rare race, safe outcome).
- Seating: `groupSizes` keeps tables as even as possible and never under the game minimum; leftovers get a bye (1 point). Swiss groups by points (random among ties), knockout redraws every round. Table points = (opponents beaten + ½ tied) ÷ opponents.
- Absence: the arrival window is the table's `ready` deadline (default 180 s). Not ready (or suspended) = absent: a medium bot takes the seat when the game has a bot; without a bot the table starts without them if enough players remain, otherwise those present win by forfeit. In a live tournament table a missed move clock hands the seat to a bot for the rest of the table (games without a bot keep the module's own timeout rule). Absent players score 0; 2 absences eliminate (Swiss); in knockout an absent player is out.
- Knockout ties at the cut-off all go through; a final is a round with one table holding every remaining player. Safety stop at 30 rounds.
- A player cannot leave a tournament table before the start (`FORBIDDEN`); seat eligibility is basis `tournament` (access checked at registration).
- Spec: `docs/superpowers/specs/2026-10-13-tournaments-design.md`.

## Encyclopedia (دانشنامه) from BoardGameGeek
- Source: BGG's XML API2 now returns 401 without a registered app token, so `scripts/bgg-sync.mjs` reads the public geekdo JSON endpoints (`geekitems`, `dynamicinfo`) and writes a committed snapshot `apps/web/src/data/bgg.json` (facts only: year, designers, artists, publishers, players/best, time, age, weight, rating, rank, categories, mechanics). No runtime calls to BGG, so the site never depends on BGG availability from Iran.
- Persian text lives in `apps/web/src/data/bgg-fa.json` (tagline + condensed translated description per game) and `bgg-terms-fa.json` (Persian names for BGG category/mechanic ids). A re-sync never overwrites them; new ids fall back to the English term.
- BGG id mapping is in the script. Ludo maps to BGG «Pachisi» (2136), where BGG lists Ludo / Mensch ärgere Dich nicht as alternate names; test games have no entry and show no section.
- Data is client-side static content (not game state), lazily imported so it stays out of the main bundle. Every view links back to the BGG page and shows the snapshot date.

## Chat upgrades (2026-10-13, owner request)
- Quick chat «پیام آماده»: 14 fixed phrases/emoji (`QUICK_CHAT` in `packages/contracts/src/social.ts`) sent by id; the server stores the fixed text. Presets skip the word filter and stay allowed while typed chat is `chat_restricted` (harmless fixed text); the flood guard still applies.
- Flood guard: at most 5 messages per sender per 10 s across all conversations (`CHAT_TOO_FAST`, 429 + retry-after). Count-then-insert, so two parallel sends can pass one extra message.
- Slow mode: group/club owners, managers and moderators pick 0/10/30/60/300 s per conversation (`PUT /conversations/:id/slow-mode`, audited `chat.slow_mode`); managers are exempt.
- Word filter: fixed Persian/Finglish whole-word list plus a few unambiguous stems, masked with stars after normalization (Arabic ي/ك, ZWNJ, tatweel, diacritics, repeated letters). «کس» and Finglish «kon/koni» are excluded on purpose (common innocent words). No context model; reports and moderators cover the rest.
- Retries: client-generated `clientId` (unique per sender) makes a resend return the existing message. The web shows a sending message at once and keeps failed ones with «تلاش دوباره»; typed drafts persist per conversation in localStorage.
- Seen «دیده شد»: private chats only, from the other member's `lastReadAt`; pushed as `conversation.read`. Group/club/table chats show no read receipts.
- Typing «در حال نوشتن…»: socket-only (never stored), relayed to current members except muters, at most once per 2 s per socket and conversation.
- Edits: own messages for 120 s (database clock); the first body is kept in `original_body` and shown to moderators in report evidence. Replies must target a message of the same conversation.
- Unread counts per conversation and in total (`GET /me/conversations/unread`) for the nav badge; one grouped query replaces the per-conversation queries in `/me/conversations`.
- In-game: speech bubble at the sender's avatar for 6 s (rail on wide screens; the strip/list show it in place of the status line); quick-chat button in the game bar (native popover); after the result «بازی خوبی بود» / «یه دست دیگه؟» and «افزودن دوست» for human opponents who are not friends. Table chat already stayed open after the result; unchanged.
- Covers: the painted cover stays the resting image (one consistent 16:9 style across the grid); the real BGG box photo cross-fades in on hover. Box photos are self-hosted at `apps/web/public/covers/box/<gameId>.webp` (≤640 px, ~54 KB each, `scripts/bgg-box-images.py`). Touch devices never hover, so they skip that download; on the game page the cover is a toggle button (tap to show the box). Admin thumbnails keep the painted cover only.

## Launch promo: free premium on login, store hidden (2026-10-13)
- Owner request: Zarinpal is not ready at launch. Admin panel → «اشتراک و سکه» → «هدیهٔ پریمیوم افتتاح» turns the
  promo on/off and sets its days (stored in `app_settings` key `welcome_premium`; missing = off; changes audited).
- While on, each user gets the set days once, on OTP login (manual entitlement, reason «هدیهٔ افتتاح سایت»; never
  re-granted, also not after the days change). `/plans`, coin shop and coin packs are listed empty and plan checkout,
  coin spend and coin-pack checkout refuse with `PAYMENT_UNAVAILABLE`; the UI hides the empty sections.
- Turning it off reopens the store (sales still need a configured gateway). Granted gifts stay valid until they end.
- Gift reveal: the login that grants the gift returns `welcomeGiftDays`; the web app keeps it in `sessionStorage` and,
  once the player leaves the login/profile step, shows a wrapped gift box (`shell/WelcomeGift.tsx`). Opening it throws
  the lid off with confetti and «تبریک! N روز اشتراک پریمیوم رایگان بردید». Shown once; cleared only when closed.

## Matchmaking fills open tables; joiners sit ready (owner request, 2026-10-13)
- A friendly search first takes a free seat at a matching **public** open table (same game, pace, player count and
  time; not matchmade, tutorial or tournament), oldest first, through the normal `joinTable` checks. The API returns
  `{ tableId }` instead of a ticket id and the client opens the table. Ranked searches never use open tables, and a
  player who already has a ticket gets `ALREADY_QUEUED` as before.
- Joining a table seats the player **ready**. If the join fills the table and everyone (host included) is ready, the
  game starts in the same transaction. The host still declares ready once; a joiner may withdraw («لغو آمادگی»).
- Not done: players already waiting in the queue are not pulled into a public table created later.

## Board motion ignores layout shift (owner report, 2026-10-13)
- `useFlip` (packages/ui/src/motion.tsx) now measures resting layout (running animations are detached while measuring)
  and corrects each previous box by the shift of the nearest frame that still holds the piece, holds other pieces too
  and kept its size. A status line, undo bar or captured-pieces row moving the board no longer makes every piece fly
  (chess castling animated 11 pieces before, 2 now; e2e asserts it). The old page-scroll correction is covered by the
  same rule (the root moves with the scroll).
- Not covered: a board that changes size between two states still animates every piece by the resize.

## Site onboarding and «Getting Started» (owner request, 2026-10-13)
- One registry, `packages/contracts/src/onboarding.ts`: a guide is `tour` (highlight + note, «بعدی») or `walkthrough`
  (the player really does it). Walkthrough steps finish on a page path (`doneOn`) or a server check (`verify`:
  hosted a non-tutorial table, sat at someone else's table, customized the profile, sent/accepted a friend request) — the API refuses an unverified step with
  `ONBOARDING_STEP_NOT_DONE`. Adding a guide = one registry entry + `data-tour` anchors; a new check = one function in
  `apps/api/src/modules/onboarding/routes.ts`.
- Progress per user in `onboarding_progress` (migration 0012). Completion is derived from the current registry, so a
  step added later reopens that guide but never takes back a granted trophy.
- The achievement reuses the existing system: new type `onboarding` (= complete guides) in `goalFacts`, seed
  `getting_started` with count = number of guides; `user_achievements` PK + ledger source key make it once-only.
  It shows on the public profile and triggers the existing celebration.
- Nothing is forced: the welcome tour is offered by a dismissible banner on the dashboard; every guide has «رد کردن»,
  and `/guides` starts, resumes or replays any of them. Guides stay hidden on table pages.
- Table guides (owner request): «ساخت میز» (catalog → game → «ساخت میز» → server sees a hosted table) and «پیوستن به
  میز» (open tables → server sees a seat at another host's table; quick match or an invite link also count). They
  replace the earlier single «اولین میز» guide. The open guide is kept in sessionStorage so a reload resumes it; on
  desktop the card sits beside a target too tall to fit above or below it.
- Contextual `Hint` («?», tap or click) on progress, quick match, open tables and create table. Its «new» dot is
  per-device (localStorage); guide progress is server-side.

## Site pages: about, contact, terms, privacy, refund (user request, 2026-10-13)
- Explicit user request overrides the "no legal sections" default. Pages are `/about`, `/contact`, `/terms`, `/privacy`, `/refund`,
  linked from the shell footer (next to the eNamad seal), the mobile «بیشتر» menu, and the login screen notice.
- Content is stored in `app_settings` (`site_info`, `site_page:<slug>`), so no migration. An unsaved key serves the built-in
  Persian default copy (`apps/api/src/modules/site/defaults.ts`). Admin tab «صفحه‌های سایت» edits contact details and each page
  (audited), with preview and «بازگشت به متن پیش‌فرض».
- Body is plain text (blank line, `## `, `- `) rendered as React nodes, never as HTML, so there is no XSS from admin text.
- Contact defaults to the email only; empty fields (phone, address, postal code…) are hidden until the admin fills them.
- Default legal copy is a starting draft, not legal advice; review it with a lawyer before payments go live.
- Terms acceptance: `users.terms_version` + `terms_accepted_at` (migration 0013). Current version lives in app_settings
  `terms_version` ('v1' until bumped). A signed-in user with a completed profile and an older version gets a modal
  (checkbox + «می‌پذیرم») that reopens if dismissed; legal pages and /login stay readable. Admin edits to terms/privacy
  bump the version only when «همهٔ کاربران دوباره بپذیرند» is ticked, so typo fixes don't re-prompt everyone.
- Account deletion (Settings, type «حذف»): anonymise, not hard-delete, because tables, ledgers, chat and audit rows reference
  the user. Status `deleted`, profile cleared, `user_private` (mobile) deleted so the same number signs up fresh, friendships
  and settings removed, queued matchmaking cancelled, sessions revoked. Refused for staff roles and while in an
  open/active/paused table or a registered open/running tournament. Coins, premium and achievements are lost.
- Catalog tags: fixed 19-tag vocabulary (`GAME_TAG_FA` in @bg/game-sdk) declared per game in its module `catalog.tags`,
  copied to `games.tags` by the seed (refreshed on every deploy). Catalog chips filter with match-all (`tags @> [...]`),
  so each extra chip narrows results like the other filters. URL param `tags=card,dice` keeps it shareable.
- Friend referral (2026-10-13): each user gets one 8-char code (`users.referral_code`, issued on first `GET /me/referral`);
  link `/login?ref=CODE`, any `?ref=` is remembered in localStorage until sign-up. Only a verification that CREATES the
  account applies it (`referrals` row, PK = invited user, so once ever); bad/unknown codes are ignored, sign-up never fails.
  Invitee and inviter become accepted friends whether or not rewards are on. Rewards (`app_settings.referral`): coins
  and/or premium days for each side, new sign-ups only; premium extends past current premium; optional per-inviter cap
  on rewarded invites (later invites still make friends). Anti-abuse relies on OTP (one account per mobile) + the cap.
- API scaling (2026-10-14): `API_WORKERS` processes via `node:cluster` in the one api container, no Redis. Realtime
  already fanned out through PostgreSQL NOTIFY; the typing indicator (not stored) now publishes its own NOTIFY
  (`conversation_typing`, recipients chunked by 100 to stay under the 8 KB payload limit). Rate limits stay in memory,
  split `limit / N` per worker (exact upper bound, no extra query per request) instead of a shared store. With N > 1
  Socket.IO is WebSocket-only (no sticky sessions needed). The primary sums workers' metrics over IPC for `/metrics`.
  A worker dying within 10 s of start stops the container (no crash loop); later deaths are replaced.
- Move path (2026-10-14): NOTIFY `table_changed` carries `tableId:revision` from persistStep; the mover's reply and
  the push share one context load per revision (`tableContextAt`, 5 s per-process memo). lockTable joins the version
  row with `FOR UPDATE OF game_tables`. ~27 → ~20 statements per move.
- Production PostgreSQL sizing (2026-10-14): `shared_buffers=1GB`, `effective_cache_size=3GB` (env-overridable
  PG_SHARED_BUFFERS / PG_EFFECTIVE_CACHE_SIZE), 16 MB work_mem, 2 GB max_wal_size, SSD planner costs, in both compose
  files. Measured on the 4 vCPU / 8 GB test server: under 160 live players PostgreSQL used ~1 core on 128 MB defaults.
- Worker outbox (2026-10-14): claims 5 events at a time under a 1 s budget per 2 s tick (was 50 back to back). A
  finished game costs ~80 statements of rating/rewards/notifications (~25 ms PostgreSQL CPU locally); bursts of
  simultaneous game ends now drain over several ticks instead of competing with live moves. Rewards may lag
  ~1 min under extreme bursts.
- BGV design system redesign (2026-10-14, owner request: «همه بخش‌های سایت با این دیزاین، جز خود بازی‌ها»):
  - Source: the handoff folder BGV-DesignSystem-Handoff (v1.3), copied to `design/` (system, reference screens, brand,
    rules `design/CLAUDE.design-system.md`), guard `scripts/ds-check.mjs` + baseline `design/ds-baseline.json`,
    QA spec `e2e/design-qa.spec.ts`. The handoff's Claude hooks (PostToolUse + Stop guard) were NOT installed: project
    CLAUDE.md forbids Stop hooks/verification loops; the guard is run manually (`node scripts/ds-check.mjs`).
  - Components: `scripts/bgv-sync.mjs` turns the reference `bundle.js` (classic script over window.React) into the ES
    module `packages/ui/src/bgv/bgv.js` + `bgv.d.ts` (same code, 94 components) instead of hand-porting each file;
    exported as `@bg/ui/bgv`. One local fix applied in the sync script: OtpField accepted one digit per box
    (maxLength 1), so SMS one-time-code autofill and pasting the code filled only the first box — a multi-digit value
    now spreads over the boxes. To report upstream to the design-system owner.
  - Games untouched: the renderers were drawn on the retired VibeFarsi tokens, a few page classes and the legacy
    `@bg/ui` Button/TurnIndicator. Those values now live only in `packages/ui/src/game-legacy.css`, scoped to
    `.table-night` (the renderer wrapper inside the felt stage), plus `game-keyframes.css`; the old Tailwind colour
    mapping in app.css stays for the same reason (resolves to the scoped tokens). The renderer's own turn text and
    panels are kept (the DS says hide them; owner said do not change the games). The HUD shows only real snapshot
    data (seat, identity, turn ring, deadline clock, bot, final score) — there is no `publicSummary` per player yet.
  - Themes: BGV tokens switch only on `data-theme`, so "system" is resolved to light/dark in theme-init.js and kept
    live in prefs.tsx. theme-color #173A2D / #191B1A. Brand name «بردگیم‌ورس» (was «باشگاه بردگیم»), brand-kit
    favicon set, manifest and logo files under `public/brand`.
  - A live game hides the shell (`html[data-immersive]`); the table lobby stays inside the shell (as the reference).
  - Not built (no backend): shop, studio, wardrobe pages; rematch votes; reactions/mentions; push pre-prompt; per-player
    game stats in the HUD; several mock-only widgets (friends online, learning progress …). Omitted, not faked.

## Rematch, clock events, alert prefs
- Rematch votes live in `game_tables.settings.rematch` of the finished table (no table migration); the 30 s window starts at the first vote and expiry is evaluated lazily (snapshot `table.rematch.closed`), no worker job. Tutorial and tournament tables are not offered.
- Clock: the server emits `turn.started` (after each move that leaves a turn deadline) and `turn.autoMoved` (timeout fired, via NOTIFY `table_clock`). `turn.warning` (50% left) and `turn.critical` (last 10 s live / last hour turn-based) are derived by the client from `dueAt` (`turnThresholds` in contracts), avoiding per-table server timers.
- Alert prefs: `user_settings.alerts` jsonb (migration 0017), `GET/PUT /me/alert-prefs`; quiet hours are Tehran time. Theme/motion/mute stay on the device; the device mute also silences alert sounds.
- `/design` is admin-only in the SPA; `/dev-gateway` only works for the user's own `fake` provider payment (server decision endpoint), so it is inert otherwise.

## Table chat is readable by spectators (owner decision reversal)
Previously participants only. Now anyone who may view the table (non-tutorial; public, or tournament) can read table chat, receive pushes after subscribing, react and mute; only participants post (`canPost:false` otherwise). Private tables stay closed to non-members.

## Public profile record and table cosmetics (profile/shop/wardrobe/studio)
- No stats-privacy setting existed (`/me/settings` only had dmPolicy and notify), so a separate `GET/PUT /me/profile-privacy` (`user_settings.profile_privacy`: showStats / showRatings / showRecent, default all shown) was added instead of changing the shared settings body. showStats governs stats + mastery, showRatings governs ratings + best league, showRecent the recent list; level stays visible. Blocked in either direction: every section is null.
- `GET /users/:userId/card` counts every finished non-tutorial game for the totals; the recent list is public tables only and carries no table id.
- Five new kinds (cardBack `cb`, boardSkin `bk`, emote `em`, chatBubble `bu`, seatRing `sr`) are catalogue items with `art` (colours + pattern name + emote icon) and `rarity`; new unlock `{ premium: true }` (checked live with isPremium, not for sale with coins). Equipped keys live in `users.equipped` (jsonb); frame/title/banner are still equipped through `PATCH /me/profile`. Migration 0018_cosmetic_kinds (named by hand; 0016/0017 were already present).
- Table seats expose `cosmetics: { seatRing?, chatBubble?, emote? }` (catalogue keys). Premium lapse is not re-checked at the table.
- HUD dedupe (2026-10-14, owner approved): the renderers' own player panels are hidden with display-only CSS when the
  table HUD shows the game's publicSummary; anything the summary does not cover stays visible. The TurnIndicator line
  is kept in every game because one element carries both «نوبت …» and the what-to-do prompt; splitting it would need a
  markup change inside games/** (not done).
- Admin player management (2026-10-14): admins see masked mobiles only (full number is searchable, never returned).
  Admins cannot act on themselves or on staff accounts (roles are granted out of band). Closing an account is refused
  while the player sits at a running table or is registered in an open tournament, same as self-delete; suspend first.
- Reaction set (2026-10-14, owner decision): the last reaction emoji is 👏 (design-system README / `REACTION_EMOJIS`),
  not the 🎉 drawn in the chat artboards. Code already matches; the artboards are out of date on this point.
- DS cleanup round 1 (2026-10-14): Coins uses `Hero`, quick chat uses `QuickChat`, live turns show `CritBar` in the
  last 10 s, ZoomBoard controls use tokens, Confetti moved out of `vf/` with BGV default colours. Kept hand-built on
  purpose (DS component gaps, report upstream): Home and Tournament heroes (DS `Hero` renders the title as `h2` and its
  aside grid does not stack on phones); the chat composer (DS `Composer` has no edit mode, Escape-to-cancel, input ref
  or maxLength) — it already uses the exact `bgv-composer` classes. `bgv.js` errors (3) are in the DS bundle itself.
- Game palette (2026-10-14, owner decision, replaces "game art keeps the VibeFarsi palette"): the retired token names
  in `packages/ui/src/game-legacy.css` and the Tailwind `@theme` names in `apps/web/src/app.css` are now aliases of BGV
  tokens; the game stage carries `data-theme="dark"` (renderers were drawn for a dark table). Game art changes colour
  to the BGV palette; the owner checks the games visually. Strict ds-check app errors: 141 -> 3 (all inside the DS bundle).
- Presence (2026-10-14): online = a session heartbeat (`sessions.last_seen_at`, bumped by HTTP and by a live socket at
  most once a minute) within 150 s, so all API processes agree without sharing socket rooms. `GET /api/presence` only
  answers for yourself, friends and players seated with you; others are left out. «در حال بازی» = seated at a running
  live table. A closed tab reads online for up to ~2.5 min.
- Chess clock (2026-10-14, owner choice «option 1»): chess only, live games only, as the rule option «کنترل زمان»
  (none / 3+2 / 5+3 / 10+0 / 15+10, default none = per-move time). The runtime keeps each seat's bank in
  `game_tables.clock` (migration 0020); the turn deadline is the running bank; a flag fall uses chess's existing rule
  (loss, draw when the opponent cannot mate). Time during a platform incident is still charged (known ceiling).
  Web push (closed-app notifications) is dropped by the owner; game buttons in the ActionDock wait until the rest is done.
- Avatar frames (2026-10-15, default chosen while the owner was asked): cosmetic frames are drawn OUTSIDE the avatar
  and its seat / «شما» ring (`.has-frame::after`, frame SVG as a data URI from `frameSvg`), not inside the avatar art.
  The DS `Frame` stays for league tiers only. Preferred seat colour = the server seats a joiner in that seat when free.
- Game turn controls in the ActionDock (2026-10-15): renderers wrap their own turn buttons (roll, pass, end turn, draw,
  done, challenge …) in `<DockSlot>` from @bg/ui; the table page portals them into the dock, so labels, side effects
  (dice animations) and parameters stay with the game. Without a host they render in place. 43 buttons in 27 games were
  wrapped mechanically (single-line buttons only); buttons that belong to an in-board panel (auction bid pass, per-card
  pass, in-prompt choices) stay on the board. Multi-line buttons in other games still render on the board.
- Navy/amber site theme (2026-10-15): the owner's palette is mapped onto the existing BGV token names in
  design/system/tokens.css + tokens.json (copied to packages/ui/src/bgv/tokens.css), so no component changed. Primary,
  invite and accent are all amber #E8A642 with navy text. Their names without a BGV slot (secondary, hero-*,
  nav-active-*, input-bg, disabled-*, shadow-button, *-active) are not added because no component reads them. Remaining
  shadows keep their shape with a navy tint. Seat, coin and tier colours are unchanged. Text pairs were checked against
  WCAG AA (all ≥ 4.5, borders ≥ 3).
- SEO (2026-10-15): canonical domain https://boardgameverse.ir. `apps/web/scripts/seo.ts` runs after `vite build` and
  writes <route>/index.html for public routes (home, /games, every registry game, /wiki, /guides, /ranking,
  /tournaments, site pages) with their own title, description, Open Graph, canonical, JSON-LD (WebSite / BoardGame) and
  readable text in #root that React replaces on mount; plus robots.txt (private routes disallowed) and sitemap.xml.
  Caddy serves those files and falls back to dist/spa.html, the untouched shell. Unknown routes still answer 200,
  so the NotFound page adds noindex. No SSR; dynamic pages (profiles, clubs, tournaments by id) are not prerendered.
- Cafe Bazaar Android app (2026-10-15, owner instruction, "روش ب"): `apps/android` is a Capacitor 8.5.2 WebView shell
  that loads https://boardgameverse.ir (`server.url`), so every site deploy reaches the app without a new release.
  This is an owner-requested exception to "no native apps": no game or business logic lives in the shell. Bazaar's
  payment rules (developers.cafebazaar.ir, rules/payment, read 2026-10-15) require Bazaar billing for every digital sale
  (subscriptions, coins, avatars, paid access) and forbid links to an outside purchase. The app therefore sells nothing
  for money: it appends `BGVBazaar/<ver>` to the user agent, and for those requests the API lists no plans or coin
  packs, marks paid tournament entry unavailable, and refuses the three checkouts with PAYMENT_UNAVAILABLE. Coins
  earned in play still spend, and premium bought on the site still applies. The UA marker is not a security
  boundary; spoofing it only hides the store from yourself. Bazaar billing (Poolakey + server receipt check) is a
  separate later task. Offline: `www/index.html` is the Capacitor `server.errorPath` page. Back button: @capacitor/app
  default (WebView history, then exit). Release signing reads `~/.bgv/bazaar-keystore.properties` (created by
  `apps/android/create-keystore.cmd`, outside the repo). Application ID `ir.boardgameverse.app` is permanent once published.
  Local build machine: Google's SDK/Maven hosts are blocked from Iran, so the SDK came from edgedl.me.gvt1.com via the
  local proxy and `~/.gradle/init.d/google-mirror.gradle` rewrites google() to that host (machine config, not repo).

## Tournament hardening for chess / head-to-head Swiss (2026-10-21, owner request)
- Tournaments carry `options` (validated with `resolveOptions`, e.g. chess clock `10+5`) that every round table is created with. Two-player games that offer `firstMove=host` get it set automatically; seat 0 (host) goes to whoever has moved first less often.
- Head-to-head Swiss pairing is Dutch-style with backtracking: no rematches while a rematch-free pairing exists, bye to the lowest player without one, rematch only as a last resort. Swiss of 3+ per table keeps the old score-grouping. Rounds are capped to opponents (`rounds <= entrants - 1`) at creation and at start.
- Head-to-head tables are never given to a bot: a no-show forfeits at once (opponent 1 point), a clock timeout is the game's own rule. Tables of 3+ keep the bot stand-in.
- Ranking: points, Buchholz, Sonneborn-Berger, wins. Direct encounter is not implemented. Players still tied share the rank and split the prizes of the places they occupy (floor). Byes are ignored in Buchholz/SB (no virtual opponent).
- Points and wins are derived (`recomputeStandings`) from table results + pairing byes (1) + requested byes (½, max 2); arbiter overrides therefore stay consistent.
- Arbiter (admin, audited): disqualify a running player (table forfeited, never ranked or paid) and set a table result. Overriding an already scored knockout round is refused.
- Optional check-in window (`checkinMinutes`): unconfirmed players are withdrawn and refunded at the start. Optional break between rounds (`roundGapSeconds`). Detail returns one round at a time (`?round=`); standings CSV at `/api/tournaments/:id/standings.csv`.
- Not done: late registration after the start, rating-based round-1 seeding, push notification when check-in opens, engine-detection analytics.

## Admin ratings, PGN and FIDE tie-breaks (2026-10-21, owner request)
- Admin can set a player's rating for any game and pace (`POST /admin/ratings`, `GET /admin/users/:id/ratings`), also for a game never played: the `ratings` row is created with `mu = rating / 60`; certainty (`sigma`) is kept if the row exists, else 5. Games played, history and leagues are untouched, so an admin-set rating alone does not reach the leaderboard (needs 10 games). Audited (`rating.set`, with before/after and reason).
- Game record: optional `GameModule.exportRecord`; chess exports PGN. `GET /tables/:id/record` serves finished games only (admins: any time, so nobody can feed a running game to an engine); `GET /admin/tournaments/:id/games` bundles a tournament. Tutorial tables never.
- Head-to-head Swiss ranking follows the FIDE Tie-Break Regulations (Handbook C.07, from 2026-03-01), as published in the tournament rules: BH-Cut1, BH, Sonneborn-Berger, direct encounter, wins (byes/forfeit wins count), wins with Black; still tied = shared rank, prize split. The Esports World Cup chess event has no Swiss stage or Swiss tie-break rule, so FIDE (the world-championship standard) is used. Unplayed rounds use a virtual opponent as in Art. 16, in our reading (own points before the round + awarded points + a draw per later round, capped at a draw per round and, for forfeits, at the scheduled opponent's score): the chief arbiter should confirm this before an official event. ARO (rating-based) is not used. Games with 3+ players per table keep the simpler Buchholz/SB/wins order.
- ARO (FIDE Art. 10.1) added after Buchholz in head-to-head Swiss: average of the opponents' display ratings (game + pace) fixed in `tournament_entries.start_rating` when the event starts, played games only (byes and forfeits excluded), rounded half up. Used only if every player of the event had a rating (Art. 10: rating-based tie-breaks are dropped with unrated players). Order is now BH-Cut1, BH, ARO, Sonneborn-Berger, direct encounter, wins, Black wins.
- Round-1 seeding: head-to-head Swiss players are ranked by points, then by the start rating (unrated = 1500, ties drawn), so the Dutch pairing meets top half against bottom half. Same order seeds later score groups.

## Chess round 2: time classes, clocks, fair play, draw rules, playoff (2026-10-21, owner request)
- Rating modes: a rating is kept per game and mode. Live tables with a chess clock use the time class (bullet < 3 min, blitz < 10, rapid < 60, else classical; estimate = base + 60 × increment), other live tables `live`, turn tables `turn`. Leaderboards, profile, admin editor, tournament seeding and ARO read the class of the event (`ratingModeOf`). Old `live`/`turn` ratings stay as they are.
- Move times: every action on a clock table or tournament table is stored in `move_times` (time used, lag credit, mover's clock afterwards). PGN carries `{[%clk]}` comments. Clock options accept `a/b+i` (host/guest minutes).
- Lag compensation: the client reports its measured lag (min of recent API round trips); the server credits at most min(report, quota, time used). Quota 1.5 s, +0.1 s per move. Reported values are client claims, bounded by the quota; the deadline job itself is not extended.
- Fair play: players can report a tournament opponent after the game; tournament players' page hidden/shown is stored (disclosed in the tournament rules); admins get move-time statistics (mean, median, coefficient of variation, fast moves), hidden time and indicator flags next to the PGN. Flags never act by themselves.
- Chess draw rules (table options): `minDrawMove` (no draw by agreement before move N), `drawRule` = `fide` (threefold/50 moves need `claimDraw`; five-fold/75 automatic) or `auto` (default, as before). A draw offer is allowed once per five own moves. The claim applies to the current position only (not to an intended move).
- Playoff: `playoff = armageddon` on head-to-head Swiss with host-first-move games. When exactly two players are level for first after every tie-break, a table outside the standings is played: colours by lot, White 5 min / Black 4 min (`5/4+0`), a draw of any kind wins for Black. No-show or timeout follow the normal tournament rules. More than two level players share the prize as before.
- Tournament views: live top boards (3 highest-scoring active tables), per-player results for a cross-table, TPR when everybody is rated (normal-distribution approximation of the FIDE conversion table, within a few points; not the printed table).

## Design system v2.1 handoff (2026-10-29, owner request)
- Synced `design/` (system, reference, brand, docs), `scripts/ds-check|ds-qa-report|qa-pages`, `e2e/design-qa.spec.ts`, `apps/web/public` and the design-system CI workflow from `BGV-DesignSystem-Handoff-v2.1`; the nine retired reference screens and Sidebar/NavItem files were removed. `scripts/bgv-sync.mjs` now also copies the self-hosted fonts; the `@fontsource` imports were dropped from `main.tsx` (packages stay in `package.json`).
- Shell: the sidebar is gone. `SiteHeader` (five destinations, search, quick play, messages, notifications, avatar) with an `AccountMenu` popover built from this app's routes, `SiteSearch` over `/games` (phone: `/search` sheet), `SiteFooter` on public pages only, `MoreGroup`/`MoreTile` on «بیشتر», floating dock with four items. Header links carry `data-tour` via an effect because the DS header cannot.
- Not installed on purpose: `design/install.mjs` and the handoff's `.claude/` hooks (a Stop hook and automatic checks conflict with CLAUDE.md). `design/ds.config.json` is the handoff's (adds `retiredClasses`, DS016).
- Not done yet (phases 2b+ of the plan): new Home (member/guest), `GameCard` expansion, `LoginSheet` at a table for guests, `Stepper` in the login flow, `StateBlock kind="guest"` pages. The avatar button shows initials (the DS header takes no custom avatar art).

## Design system v2.1, phase 2b (2026-10-29, owner request)
- Home: member and guest variants. Hero asks «امشب چی بازی کنیم؟» with «بازی سریع» in the hero (the header hides it on `/`); member hero shows the live table or the last game with «بازی سریع / تغییر بازی»; guest hero has a box-photo collage, trust line and «ورود فقط وقتی پشت میز می‌نشینی». Facet chips (همه، دونفره، مهمانی، با ربات، همکاری) filter the shelves; shelves: recent (members), popular (most open tables; catalogue order for guests), quick two-player games (members) / party (guests); open tables row and tournament banner; «چطور کار می‌کند؟» for guests.
- `GameCard` uses the box photo (`/covers/box/<id>.webp`) and falls back to a house box for our own games. `Stepper` replaces the login dots; `StateBlock kind="guest"` on messages, open tables, my tables and quick match.
- Not done: guests cannot watch live tables or sit at a table with `LoginSheet` (the API needs an account to list or view tables; a 2-minute held seat needs a backend change); weekly leaderboard and «تماشا» sections of the reference homes; inline-expanding GameCard panel.

## 3D box art and home gaps (2026-10-29, owner: decide everything)
- Box photos stay the self-hosted BGG photos (`/covers/box/<id>.webp`); no third-party 3D renders scraped from the web (mixed licensing and inconsistent angles). The 3D look is CSS (`.box3d` in home.css): perspective turn, spine, lit face, floor shadow; calmer on hover, off under reduced motion.
- Home: last-game hero plate shows the 3D box; «برترین‌های <بازی محبوب>» podium (top 3 of that game's live leaderboard, hidden under 3 ranked players). The footer store button stays off (no store app); the enamad seal is an external image and only fails offline.

## Design QA second pass (2026-10-29)
- Guest table lobby (`Table-Lobby-Guest-Mobile`) is deferred: it needs an unauthenticated read of an open public table plus a server-held seat (2 min) before login. Not faked in the UI.
- Phone table HUD: DS `strip` layout for ≤5 players (board above the fold); `duel` only for the finished two-player result.
- «خبرتان کنیم؟» also appears in the lobby of a turn-based table (asked once per device), restyled like the DS pre-prompt.
- QA runs without the worker so live tables do not expire; `design/qa/pw.noworker.config.ts`.

## Gaia Project table handoff v1.4, phase G0 (2026-10-29, owner request)
- Package installed as-is: `design/games/gaia-project/` and its `.claude` commands/agent. DS v2.1 handoff was already in the repo; the 3 files that differ (`ds.config.json`, `e2e/design-qa.spec.ts`, `scripts/ds-qa-report.mjs`) are newer in the repo and kept.
- `PublicSummary` seats gain optional generic `turnOrder`, `income`, `power` (game-sdk + contracts schema). Gaia fills them; the faction travels as badge key `faction:<id>`.
- Game-specific rail panels go through `SEAT_CARDS` in `apps/web/src/games/renderers.tsx` (keyed like `RENDERERS`): the game returns PlayerCard props, the shell keeps head, clock and states. Gaia's is `gaiaSeatCard`.
- Art copied into `games/gaia-project/src/art/` with its sub-folders (bundled by Vite, only imported files ship). Old flat files stay until the phase that replaces them (G1 map, G2 research, G3 faction boards); CDN/LFS still open.
- The renderer's old player boards and turn line are gone (G3/G4): zone 3 (faction boards) and the action bar replace them.

## Gaia Project table, phases G1–G6 (2026-10-29, owner request)
- Renderer rewritten on the handoff art: map from `art/space-sectors` placed on the engine's axial grid (120 px column pitch, 140 px row, sector image anchored on its centre hex, rotation = 60°·`rotation`); sector art at rotation 0 was checked against the engine's sector 1 ring order. Planets come from the art; the renderer draws only pieces (structures, gaiaformers, satellites, gaia-planet token, lost planet).
- Board positions come straight from `layout.json` (copied to `games/gaia-project/src/design/` with `content-id-map.json`; art resolved by path through `import.meta.glob`). Map piece widths are scaled from the 4-player frame to the actual map size, so 2- and 3-player maps keep the same piece size.
- Undo before confirm: a turn is a local draft run through the engine's own `validate`/`apply`/`legalActions` on a state rebuilt from the public view (`ins` 0, `turnDone` false; only while nothing is pending). An engine test checks that this rebuilt state applies every legal move exactly like the server. «تأیید» sends the steps one at a time without the shell's undo window (`CONFIRMS_IN_RENDERER`); a step the server rejects drops the rest.
- Auto-charge is engine state (`PlayerState.auto`, action `autoCharge`, free, any seat, any time); `flow()` answers the head leech when the setting allows. Default `free`: 1-power charges are taken without asking (HANDOFF decision 9). Custom leeches (Taklons) and VP shortfalls are always asked. «دفعهٔ بعد نپرس» sets «تا N امتیاز» to the current offer's cost.
- Disabled reasons are engine error codes (most relevant code among the candidate actions) with a short Persian line; the detailed «۴ لازم، ۱ دارید» wording is not built.
- Not designed yet, built from the suggested pattern (for design review): faction choice as cards (portrait + home planet + abilities); faction special action as an orange button in the owned-tiles row; spectator = same table without the bar; 2-player map uses the `*outlined` sector backs; English/dark phone reuse the Persian light layout with DS tokens.
- English game layer covers the renderer's own strings and faction names; content tile texts (`labelFa`) stay Persian (no English content in the engine). Zoom (Kit 2) is a 2× scale on hover/focus with a 300 ms delay plus `title` text, not a popover with rule text.

## Gaia table performance and motion (2026-10-29, owner request)
- No `useFlip` on the Gaia table: it measured pieces against the page, so any reflow above a board (action bar growing, sheet, zoom) animated every piece. Pieces glide by their own `left/top` transition (board-relative) and a piece new in this state fades in once (`gp-new`, tracked in refs so StrictMode's double render cannot mark everything new).
- Piece strokes are one CSS filter per layer (plus a second layer for the viewer's own pieces), not a filter chain per image.
- Engine work in the renderer is memoized per snapshot/draft step; boards are `memo`; the shell passes a stable `onAction`. Phones render only the open tab and load half-size board/sector art from `art-sm/` via `srcset`.
- `contain: layout` only (no paint containment): paint containment would clip the 2× hover zoom at board edges.
- Batch command (platform): `{ type: 'batch', actions: [...] }` (1–30 steps, no nested batch or resign, not in tutorials) is validated step by step through the module and stored all-or-nothing, one revision and input event per step, so replay stays per action. Gaia sends a multi-step turn as one batch.
- Gaia view log trimmed to the last 40 entries (engine keeps 80). Server `legalActions` caching not built: measured 0.9 ms average, 2.8 ms max per call (4 players, 124 moves).

## Blood Rage («خشم خون») added (2026-10-29, owner request; BGA allowed as reference)
- Source: rules and the 82 base-game cards (copies per 2/3/4/5 players) from the Board Game Arena help pages and the official rule summary; **all code, art and Persian text are original** (no BGA assets were copied). Base game only: 4 identical clans (a 5th is just another colour), no expansions.
- Rebuilt, not scanned (the printed board and tracks are not available as text): a ring of 8 provinces around Yggdrasil (Manheim 3, Alfheim 2, Jotunheim 3; 3–5 villages), 4 fjords between neighbouring pairs, stat tracks of 6 steps (Rage 6–11, Axes 3–8, Horns 4–9; +10 at the 4th/5th step, +20 at the last), pillage tokens 2× Rage / Axes / Horns / 5 glory plus the Yggdrasil token, ship strength 3, leader 2, warrior 1. If a physical board or scan is supplied these constants live in `games/blood-rage/src/data.ts`.
- Interpretations: Widespread = most strength in 2 different provinces; Experts in Arms = every warrior 2; Masters in Arms = pairs 6, an odd warrior 2; Fire Giant / Troll destroy enemy figures only; Odin's Smite takes the opponent's first warrior; the Volur Witch always flees to Yggdrasil when she would be destroyed in an outer province; Frigga's Protection applies to battle losses only; Heimdall's Eye/Gaze are decided after the other cards are known; a clan with no card in hand skips the card step; tied battle = everybody loses; equal final glory = shared place.
- Optional card effects are asked one at a time through a queue of decisions (free invasion, Succor, Thor's Domain, Blessing, Hammers, Prowess, Protection, Tide, late cards, stat raises).
- Resign: the clan's figures leave the board, it plays defaults for the rest and ranks below the others (later resignation better); one clan left wins. Tutorial: the third Age from a fixed position, 8 steps, the learner wins.
- Not done: bots, a hint highlighter for the tutorial in the UI, the 5th-clan expansions.

### Blood Rage: real board layout (2026-10-30, owner request)
- The board picture from the official rulebook (https://cdn.1j1ju.com/medias/88/21/c2-blood-rage-rulebook.pdf, page 4) is used as the map
  (`apps/web/public/games/blood-rage/board.webp`, upscaled from 441 px). Owner states they are allowed to use it; licence not verified by me.
- The rules data now follows that picture: ring myr, elv, ang, mus, hor, utg, and, gim; villages 3/4/5/5/4/3/3/5 (counted by eye from the
  picture); fjords elv–ang, mus–hor, utg–and, gim–myr; regions Manheim = myr/elv/ang, Jotunheim = mus/hor/utg, Alfheim = and/gim.
- Village and token coordinates in `renderer.tsx` (`SLOTS`) were read off the picture by hand. Still reconstructed: the stat track steps and the ship strength.
- Catalog cover and box use the cover from Wikipedia (https://en.wikipedia.org/wiki/Blood_Rage_(board_game)).
- 2026-10-30: map and card art now come from Board Game Arena's own Blood Rage client files (owner request and stated permission;
  licence not verified by me): `board.webp` (island, from BGA `img/board.png` 1600 px), `sea.webp` (`img/bg-see.jpg`), `cards.webp`
  (`img/cards.jpg`, 14 × 11 sprite of card illustrations; cells mapped by English card name in `ART` in `renderer.tsx`). Version folder
  `220513-1624` was found through the Wayback Machine index. Card text stays in Persian on top of the art.

### BGA client art for every game (2026-10-30, owner request)
- Owner asked for real art in every game and states they may use it (licence not verified by me). Source: Board Game Arena's
  client files, `https://x.boardgamearena.net/data/themereleases/current/games/<slug>/<version>/img/...`. The version folder of
  every game is in the `gamefilter`/game list JSON of `https://en.boardgamearena.com/gamepanel?game=<slug>`; each game's
  `<slug>.css` names its images. Downloads stay in gitignored `design/qa/<game>/ref`, index in `design/qa/bga-index.json`.
- Azul (`azul` 260626-1038): tiles (`tile-*.svg`), factory, table backgrounds and the printed player board. The renderer lays
  lines, wall and floor on the board at BGA's pixel positions (740 × 484 board, `--u` = 1 board px); the wall gets BGA's white wash
  so placed tiles stand out from the printed spots. Score track and bonus key stay as our own elements.
- Splendor (`splendor` 261022-1506): card pictures (`cards.webp`, 6 × 6 sprite: rows sapphire, onyx, ruby, emerald, diamond;
  two pictures per level, chosen by card id parity; last row = deck backs, cut to `back-1..3.webp`), noble portraits
  (`nobles.webp`, 5 × 3, noble id → cell) and the wooden-rim gem tokens (`gem-*.webp`). Costs and points stay our own overlay.
- Kingdomino (`kingdomino` 260901-1959): the six terrain textures are single squares cut from BGA `img/tiles.jpg`
  (crown-free squares). Our domino set is still the reconstructed one; real BGA dominoes not mapped yet.
- Carcassonne (`carcassonne` 260513-1508): every tile type A–X is drawn from BGA `img/tiles_second_edition.jpg`
  (its first 72 cells are the base game, grouped by type; one picture per type in `art/tiles.webp`, 6 × 4). The pictures
  of G, H and I are turned against our canonical edges (`ART_OFF`). Followers stay our own SVG meeples.
- Hive (`hive` 260123-1639): bug icons from BGA `img/tokens90_new.png`; the hex tiles and felt stay ours.
- Jaipur (`jaipur` 250812-1233): full card pictures from `img/cards.png` and the printed goods coins from `img/tokens.png`
  (the coin shown is the one with the stack's top value). Onitama (`onitama` 251029-1923): pawns and the board paper
  (grid area of `img/board.jpg`). Sushi Go (`sushigo` 231219-1413): card pictures (top of each card, without the English
  caption) replace our plates. The Jaipur e2e now picks «یک دست» from the setup select (the form became a select).
- Card games from BGA client sprites (2026-10-30): Lost Cities (`cards.png`, colour × value; our white/red expeditions are
  renamed «ویرانه»/«دره» to match the purple ruins and red canyon art), Love Letter (portraits; the printed values are
  cropped off because our edition numbers King/Countess/Princess 6/7/8), Hanabi (card faces), 6 nimmt! (card faces carry
  number and heads), No Thanks! (face-up card), Skull (flower and skull coasters). The 6 nimmt! and Lost Cities e2e pick
  «یک دست» from the setup select.
- More BGA client art (2026-10-30): Abalone (board and marbles; the board picture sets the SVG viewBox so its holes sit on
  our grid), Catan (terrain hexes from `terrains_hexes.png`, cropped so the printed hex fills our pointy-top clip; robber),
  Coup (portraits), The Crew and The Crew: Deep Sea (card sprites `cards-space.webp` / `cards-sea.webp`, picked per table
  theme in CSS), King of Tokyo (monster figures; «خفاش غول» became «بیگانه» to match Alienoid), Point Salad (vegetable
  discs), Sea Salt & Paper (origami photos: the printed card of the same kind and colour, else the first of that kind; our
  colour stays as the frame), 7 Wonders Duel (one card picture per colour). Not changed: classic games (BGA art is 50–64 px,
  lower than ours), Heat cars (ours are larger), Santorini (BGA draws it in 3D), Quoridor (irregular photo atlas).
- Ticket to Ride (`tickettoride` 261008-1415): train cards are BGA `img/train-cards.jpg`, turned upright. The map stays
  ours (our Iran map has no BGA counterpart). The TTR e2e picks the map from the setup select; the Lost Cities e2e keeps
  its radio («یک دست» is a radio there, a select in 6 nimmt!).
- Patchwork: fabrics are one 64 px square cut from each of the 33 BGA patch pictures (`fabrics.webp`, 11 × 3); patch id
  n wears square n on every cell, so the cloth survives any turn or flip. BGA's pictures are scaled per piece and do not
  map one-to-one to our shapes, so whole-piece pictures are not used.
- Space Base: ship pictures per level (starting, 1, 2, 3) and sector from the BGA card sheets, cut above the printed
  numbers (`ships.webp`, 12 × 4); our generated stats stay in code.
- Terraforming Mars: city, greenery, ocean and special tiles (BGA `tiles.png`; the player-marker square is painted over
  with the texture below it) and the resource, card-resource and parameter icons (`resources.png`). The fighter icon and
  Mars surface stay. Res Arcana: essences are the BGA essence tokens. Not changed: Race for the Galaxy (BGA ships its
  card faces separately; its goods are flat SVG shapes, plainer than ours).
- Ark Nova: animal (401–528), sponsor (201–264) and conservation project (101–132) cards show their BGA photo
  (`photos.webp`, 16 × 14; projects come from `projects.jpg` in id order; sponsors are
  cropped to the picture, clear of printed icons and name). Our card ids are the printed numbers, so each card gets its
  own photo. Brass: cotton, manufacturer, coal, iron, canal, rail and merchant pictures are BGA icons; pottery, brewery,
  beer and our map stay. Not changed: For Sale (BGA client art holds only box art and backs).
- Beyond BGA (2026-10-30, owner: "search the whole internet"): Dominion card art is the printed 2nd-edition illustration
  of each base card (scans from github.com/connorburt/dominion-cards; actions cropped to the picture window, treasures
  and victory cards below their printed value). Machi Koro buildings and landmarks are the printed card art from
  github.com/Color-Kat/machicoro, cropped between the (Russian) name and effect text. The Dominion Strategy wiki sits
  behind a bot challenge, so it was not used.
- Bohnanza beans are the printed (German edition) card pictures from github.com/Alyarafa20/bohnanza-demo-gui; the
  printed bean counts left in some pictures equal ours (same deck). Unmatched cards show the printed card picture of each
  card (scans from github.com/ntta/unmatched-scraper; our card slugs are theirs), keyed hero/slug in `card-art.ts`; a
  card the scans lack keeps the portrait art. Dice Throne hero portraits are the printed Barbarian, Pyromancer, Shadow
  Thief and Paladin art from the hero leaflets and guides in github.com/LoJo97/dice-throne and
  github.com/btgaffor/dice-throne. Looked at and not used: Star Realms and Race for the Galaxy (our decks are our own
  cards), Uno (only a flat fan redraw found), Cockroach Poker (64 × 99 px scans), Camel Up (no usable assets).
- For Sale property cards are the printed 2nd-edition cards (all 30) from github.com/rayvax/for-sale-board-game
  (`props.webp`, card v at cell v − 1); the printed corner values replace our overlaid number and tier label (both stay
  in the aria-label). Not used: the El Dorado and Citadels images found on GitHub are AI-generated fan art, not the
  printed art, so they are no better than ours.

## Home page rebuilt on the designed markup (2026-10-30, owner request)
- `Dashboard.tsx` mirrors design/reference/html/play/Home-Guest.html and Home-Member.html block for block (cx-* classes). Their page CSS is generated into `apps/web/src/styles/home-ref.css` by `scripts/home-ref-css.py` (shell rules dropped, each page's rules scoped under `.cx-guest` / `.cx-member`); rerun it when the design hands over a new home. That generated file is excluded from ds-check like `bundle.css`: the design's own CSS has 91 literal shadows/radii/colours.
- New public `GET /home`: live public/tournament tables and the people seated at running tables, sessions seen in 5 minutes, four tables to watch (seats, whose turn, deadline, spectators), weekly XP leaders (Tehran week, reward_ledger), popularity by tables started in 7 days, quick-match queue per game. Names and avatars only, as on the public leaderboards; no game state.
- Truthful copy where the design states something the product does not do: «بدون ورود تماشا کن» became «ببین چه بازی‌هایی در جریان است…» (watching needs an account; the guest «تماشا» goes to login); «حدود ۲۰ ثانیه تا پیدا شدن حریف» is not shown (no estimate); «دنبال میز X‌اند» only when someone is really queued, else «سر میز X‌اند».
- «تیمی» is the cooperative facet; «زنده الان» links to /tables. Test games never lead «محبوب این هفته».
- The welcome-tour banner is gone from home (not in the design); the tour starts from /guides. «دوستان آنلاین» and «ادامهٔ یادگیری» (not in the design) are removed. Footer: «بازی‌های محبوب» column and the Cafe Bazaar link (cafebazaar.ir/app/ir.boardgameverse.app; 404 until the app is published).

## Shell and shop/friends pages against the references (2026-10-30)
- Phone top bar: the page title never reached it on a fresh load (the page's effect ran before the shell's listener); the shell now starts from the last title. Sibling pages share the reference title («پیشرفت و رتبه», «پیام‌ها و دوستان», «اشتراک و سکه») and sub-pages get the designed back arrow (shop/wardrobe/studio → /me/profile, own profile → /more, avatar → /me/studio, a user → /friends, a club → /clubs, a thread → /messages).
- Page tabs follow the references: social = پیام‌ها/دوستان/باشگاه‌ها with unread and friend counts (گروه‌ها stays in «بیشتر»); plans/coins = اشتراک/سکه‌ها; the shop and wardrobe have the four commerce tabs on desktop only.
- Shop: seasonal bundle is the felt hero (no end date is shown because bundles have none); items show rarity and kind. Friends: four tabs (the referral invite moved under «یافتن»; old ?tab=invite links land there), incoming requests as one strip, profile link field with copy.
- Tabs could shrink inside their scrolling row, so labels overlapped on phones: `.bgv-tab` no longer shrinks.
- «نوبت شماست» toast/tone only when my seat becomes pending; later `turn.started` events while it stays pending only move the timers (they came after every move, hence the stacked toasts).
- The public profile «پروفایل دریافت نشد» capture was the QA harness without a friend to open, not an app error (checked with a real user at 390).

## Header search and admin tables (2026-10-30, owner request)
- Search: the desktop popover now closes on a click/focus outside it and after navigating; Enter (also the phone keyboard's search key) with no row picked opens the only match, else /games?q=…; «بستن» on a directly opened /search goes home instead of leaving the site.
- Admin «میزها» tab (/admin?tab=tables): every table newest first with status counts, game and player-name filters, tutorials hidden by default; seats with placements, bot/left marks, moves (revision), result reason and dates; player names link to «بازیکنان». API GET /admin/tables (admin only) returns seats, revision and the stored outcome, never game state. The admin tabs now live in the URL (?tab=).

## Ranking, profiles, wardrobe and studio against the references (2026-10-30)
- Ranking: league tiles (mine outlined with progress) above the table, my rank / history / trends aside; player search and «فقط دوستان» filter the loaded board (top 100). Phone (Ranking-Mobile): game + mode only, season-named league card with one bar, no aside.
- Public profile: main column (trophies, recent games with covers, mastery cards) and aside (favourites with rating, ratings, clubs, mutual friends). Phone: centred head, stats card and three tabs (نمای کلی / بازی‌ها / جام‌ها).
- Own profile renders the same page (`ProfilePage own`) plus the completeness card (one chip per item) and six shortcuts; editing stays below (#profile-edit). The page h1 is now the player's name.
- Wardrobe: three-column sections, emote tiles show their table slot (tap adds/removes), frames end with a «قاب‌های بیشتر» tile to the shop; favourite seat colour moved under the sections.
- Studio: one tabbed editor (آواتار, قاب, معرفی و لقب, بنر, بازی‌های محبوب, ویترین, کازمتیک میز). Frames and table cosmetics are worn at once as in the wardrobe; profile fields stay a draft (dot on the tab, count in the head) until «ذخیرهٔ همه», and the live preview shows the draft title. The design has no bio field, so «لقب» became «معرفی و لقب».

## Admins watch any table silently (2026-10-30, owner request)
- A site admin may open every table (private and tutorial too) at /tables/:id as a spectator: the server projects the spectator view (no hidden information, no legal actions). For admins the socket writes no `table_watchers` row, so the players' spectator count and the home page's «تماشاگر» never include them, and no notification is sent. Moderators are not included.

## Remaining pages against the references (2026-10-30)
- Club: members switch between نمای کلی / گفت‌وگو (with online members) / اعضا / درخواست‌ها. The design's «میزها» and «رویدادها» have no backend and are left out.
- Settings: one page in two groups (account across devices; this device). Old ?tab= links scroll to their group.
- Moderation: shared admin nav led by «نظارت» on /mod and /admin (tab list in pages/adminTabs.ts), role badge, counts on the tabs.
- Create table: four mode cards (link, live, ranked → quick match, bot). The game's first pace stays the default and «تنظیمات بیشتر» is open by default, because ~60 game e2e flows choose pace, time and options in this form.
- Game page: rules summary (first four sections) with «قوانین کامل»; the design's «نمای بازی» preview card needs per-game screenshots that do not exist yet, so it is left out.
- Catalog: competition and access selects removed (not in the design; ranked play starts from quick match).
- Notifications: five switches; «خلاصهٔ روزانه» from the design has no backend, so quiet hours take its place.

## Design system v2.2 handoff (2026-11-11, owner request)
- `BGV-DesignSystem-Handoff-v2.2/repo` compared file by file with the repo. `design/system`, `design/reference`, `apps/web/public` and the `packages/ui/src/bgv` copies (tokens.css, bundle.css, bgv.js/bgv.d.ts with `Chip size="lg"`, reference/) were already identical (owner's copy). Taken from the handoff: version-bumped docs (`design/README.md`, `CLAUDE.design-system.md`, `DECISIONS.md`, `IMPLEMENTATION-PLAN.md`, `MIGRATION-v1.6-to-v2.1.md`, `LINKS.md`, `START-HERE.md`) and `.claude/skills/bgv-design-system/SKILL.md`. Kept ours: `e2e/design-qa.spec.ts` and `scripts/ds-qa-report.mjs` (local live-table extensions), `design/ds.config.json` except step 3 below.
- Migration steps: `python scripts/home-ref-css.py` regenerated `apps/web/src/styles/home-ref.css` from the tokenized v2.2 home references; its line was removed from `exclude` in `design/ds.config.json`; `ds-check --strict` on it: 0 errors, 0 warnings.
- Home category rows are `Chip size="lg"` (old `cx-d-pill`/`cx-e-cat` gone). «زنده الان» stays a link to /tables with the same chip classes written by hand, because `Chip`'s `icon` prop cannot draw the live dot; `a.bgv-chip` gets no underline (home.css). Member home shows counts only on «همه» and «زنده الان», like the reference.
- Game name «ترافورمینگ مارس» (was «تررافورمینگ») in `games/terraforming-mars/src/definition.ts`, its renderer.css comment and `e2e/terraforming-mars.spec.ts`.
- Raw handoff folder ignored in `.gitignore`, like v2.1. `design/install.mjs` not run (hooks conflict with CLAUDE.md, same as v2.1).

## Game handoff packs Edit-Pack-EE.1 (2026-11-11, owner request: install only)
- Installed in order, each `repo/` merged into the root (no existing file overwritten): Ark Nova v1.0 → `design/games/ark-nova/`, Blood Rage v1.0 → `design/games/blood-rage/`, Brass v1.0 → `design/games/brass/`, Terraforming Mars v2.0 → `design/games/terraforming-mars/`, each with its local `.claude` commands (`/bgv-<game>-implement|qa|fix`) and QA agent. The Gaia pack (v1.4) is byte-identical to `design/games/gaia-project/` already in the repo (built in 507d230), so nothing changed for it.
- Owner chose install only: the tables themselves (phases A0–A6, R0–R6, B0–B6, T0–T6) are not built yet; renderers and engines are unchanged.
- Art and rulebook PDFs are committed with the packs, like the Gaia pack (largest file 16 MB). The CDN / Git LFS question each START-HERE raises stays open.
- `design/games/brass/tools/engine/node_modules` is ignored by the root `.gitignore`, so Brass's design-side engine tool needs its two stub packages re-copied from the pack to run; the site does not use it.
- The Blood Rage START-HERE says the repo has no Blood Rage engine; it does (`games/blood-rage`). Check that engine against `design/games/blood-rage/ENGINE.md` at phase R0.
- The raw `Edit-Pack-EE.1/` folder is ignored.

## Complete design handoff BGV-Complete-Handoff-2026-11 (2026-11-13, owner request)
- Branch `design/complete-handoff-2026-11` (not `main`: a push to `main` can deploy the live site).
- `repo/` copied over the root: DS v2.4.3 in `design/system` (Peyda font, tokens, components), 122+ reference screens, brand/favicons (also `apps/web/public` favicons), `design/games/{chess,group-a,group-b,group-c,group-d}` new, `gaia-project` v1.7, `terraforming-mars` v2.2, `brass`/`ark-nova`/`blood-rage` v1.2 (these replace the v1.0/v2.0 packs installed on 2026-11-11, which were never committed), 68 `RULES.md`, `.claude` commands/agents incl. `/bgv-start`. No stale files left from the older packs.
- Kept ours instead of the handoff copy (the handoff ships the older v2.1/v2.2 versions): `e2e/design-qa.spec.ts`, `scripts/ds-qa-report.mjs` (live-table QA extensions) and `design/ds.config.json` (`bgv.js` exclude).
- The zip's `CLAUDE.md`, `README.md`, `docs/` and per-package `START-HERE.md`/`LINKS.md` kept in `design/handoff-2026-11/`; the local `CLAUDE.md` imports its `CLAUDE.md`. Its «Repo facts» are as of 2026-11-10 (main `6421fb9`, TM typo): already outdated (DS v2.2 merged in `8c10613`, typo fixed).
- `node design/install.mjs` run on owner request: `ds:*` scripts in `package.json`; local `.claude/settings.json` gained the ds-check PostToolUse and Stop hooks (this overrides the «no Stop hooks» line of `CLAUDE.md` for this machine); baseline kept.
- Not done by the install: `packages/ui/src/bgv` still carries DS v2.2 (Vazirmatn); syncing it to v2.4.3 is phase 1 (`/bgv-implement`).

## Design system v2.4.3 phase 1 (branch design/ds-v2.4.3, stacked on design/complete-handoff-2026-11 / PR #1)
- packages/ui synced by scripts/bgv-sync.mjs (now copies fonts/peyda, normalises the CRLF bundle.js, exposes `emojify`). Peyda preloaded (400/700) from main.tsx; Vazirmatn override removed.
- Thousands separator «,» wherever toLocaleString('fa-IR') is used; ranges «X تا Y»; tabular-nums only on the chess scoresheet and score tables.
- Game names from design/GAME_NAMES.md (31 renamed; owner decisions at its top). Blood Rage is not in the table: «بلاد ریج» as in every design.
- Shell: theme toggle in SiteHeader/TopBar/AppShell; expanding header search; footer columns «با بردگیم‌ورس» / «راهنما و پشتیبانی»; «همراه ما باشید» only when VITE_SOCIAL_TELEGRAM / VITE_SOCIAL_INSTAGRAM are set (the DS default shows placeholders). No header «بازی سریع» on /, /games, /games/:id (those pages carry their own; Shell/OpenTables references still show it elsewhere).
- Chat: own messages right, others left (mirrors DS v2.4.1); emoji-only messages stay strings so Message draws the image emoji; the table bubble uses emojify.
- Box art everywhere (img.bgv-box, GameBox); painted covers gone. Chess/checkers/go/othello/backgammon boxes from the reference (were gameplay photos).
- Home = v2.4 landing (guest + member). /home now also returns public open tables (openTables, open[3], openByGame) so guests see «میزهای در حال پر شدن».
- Catalog: «ویترین» hero carousel, tabs, six category tiles; cards without category tags.
- scripts/home-ref-css.py generates the page CSS of home + catalog from the references and tokenizes the v2.4 literals (palette match, token fallbacks dropped, z-index/radius scales, small table). Reported to design: the v2.4 L-/T-/J-/gh- blocks were not tokenized.
- e2e/design-qa.spec.ts: full-page captures, both themes' tokens allowed (dark bands on light pages); report accepts Peyda.
- Waiting on the owner: (1) `/t/<code>` table links and the «کد میز داری؟» box need a short code per table = DB migration (needs approval + a backup of the live DB first); (2) real Telegram/Instagram addresses; (3) game page sections without data in the code (reviews/ratings, FAQ, screenshots, designer/publisher sheet) need a content model.
- Local: Windows reserved port 5434 (WinNAT range 5433–5532); the dev DB runs as boardgame-dev-postgres-alt on 127.0.0.1:55434 until `net stop winnat && net start winnat` is run as admin.
- 2026-11-13 owner: short table links approved without a backup (no live tables yet). Migration 0026: game_tables.code by trigger (4 chars, no look-alikes); GET /api/t/:code (private tables only for their players); /t/:code route and «کد میز داری؟» forms. Invite links of private tables stay /tables/<id>?invite=… (a code alone never opens a private table).
- 2026-11-13 owner: game page content wanted. Migration 0027: game_contents (validated JSON per game, admin editor on the admin game page, audited) and game_reviews (one per player per game after a finished non-tutorial table; author edits/deletes; moderators hide, audited). Screenshots are site paths (/games/<id>/… or /covers/…), no external images.


## Group A–D frame and QA round 1 (2026-11-17/18)
- Tests follow the frame: renderer player panels are hidden in the frame, so e2e reads `.gf-seat`, `.gf-stage--mine` and `.gf-stage[data-rev]` instead; dock buttons (`DockSlot`) render outside the renderer root, so tests look them up page-wide or in `.tbl-dock`.
- RULES fixes applied (BGA/rulebook beats engine): cockroach-poker two-player limit 5 of a kind (tutorial deal now gives the rival four stink bugs and copy says «پنجمین»); bohnanza three players start with three fields and cannot buy; space-base buying drops credits to income.
- Skull E1 (challenger starts the next round) NOT applied: the tutorial runtime plays one bot reply per step and the new rule makes the rival start round 2, so the approved tutorial would stall. Owner question: new tutorial copy, or keep the old starter rule for the tutorial only.
- Game bar meta adds «N بازیکن» (group QA: every group asked for the player count).
- Unmapped or missing art is listed in docs/reports/2026-11-18-groups-a-d.md §8; nothing was drawn.

## Owner decisions 2026-11-18
- Skull E1 applied (BGA: a challenger who is still in starts the next round; the skull's owner only when the challenger is out). The tutorial was re-scripted: the rival, still in after hitting the learner's skull, opens round 2; the learner then wins by raising to 3 after the rival passes. To support it, `TutorialStep.then?: Action[]` (game-sdk) lists further scripted seat-1 actions; `packages/play` applies them in order after `reply` while seat 1 is still to act.
- The Crew keeps the long name «کرو: در جستجوی سیارهٔ نهم» (overrides the «کرو» line at the top of design/GAME_NAMES.md).
- Missing art: placeholders for now (owner). A placeholder always names the piece (text on the piece's shape) so it is never mistaken for final art; replaced 1:1 when the file arrives.

## BGA-style tables in the shell (2026-11-19)
- The five handoff tables (Gaia, TM, Brass, Ark Nova, Blood Rage) are the `CONFIRMS_IN_RENDERER` set; the shell gives them: no chat column (chat sheet from the game bar), a 360px rail (300px for Gaia/Ark Nova/Blood Rage per their references), a frame-less felt, no shared chips or shell dock (except tutorials), no shell phone strip (renderers draw compact chips), and the turn pill portaled into the renderer's `[data-shell-clock]`.
- Player panels: the renderer's own panels are hidden inside the shell; the shell rail shows seat cards built by each game's `*SeatCard(seat, turn)` from the new optional public `summary.seats[].detail` (SDK `object`, contracts `z.custom<object>`). Never hidden information.
- `<RailSlot>` now works in the table view too (desktop rail); `.rail-top` content goes above the player cards.

## Group A–D frame on phones (2026-11-19)
- The page scrolls on phones (no inner felt scroller); the game bar and the dock area (game actions, own bar, گفت‌وگو / رویدادها / گزینه‌ها) are sticky. «گزینه‌ها» opens the rules and leave sheet.
- QA from round 6 fails a table only for blockers; small size differences are polish.
- Game CSS is global, so class prefixes must be unique per game (`.sb`, `.cr`, `.tm` collided; group C renamed its side).

## Live-site fixes (1 Azar 1405 / 2026-11-22, branch fix/live-2026-11-22)
- Scroll on navigation: the app owns it (`history.scrollRestoration = 'manual'`). A new navigation goes to the top or to `#hash`; Back/Forward restores the position saved per history entry in sessionStorage, retrying for about 2s while async content loads. In-page tab changes don't scroll. Focus moves use `preventScroll`.
- Header inbox: the chat icon is removed. One bell «پیام‌ها و اعلان‌ها» shows the summed unread badge and opens an inbox with DS `Tabs` (پیام‌ها / اعلان‌ها). DS `SiteHeader` has no merged-inbox prop, so SiteChrome portals the bell into a slot inside `.bgv-siteheader__actions`, before the avatar. Workaround: replace it with a DS prop when the design system gets one (design/system is read-only here).
- Box images: game box art is contain-fit in a definite slot. It shows the whole box at its own ratio and touches the frame on one axis. The rule is applied in the app layer (home-ref.css), not in the DS `.bgv-box`. The small 56px thumbs keep a 5px inset for the drop shadow.
- Category peeks on /games use one box per category (strategic gaia-project, family ticket-to-ride, card uno, classic chess, party coup, two-player jaipur), 82px wide, rotate(-14deg).
- Turn toast: «نوبت شماست» is shown only when the tab is hidden (the turn pill and prompt already announce it on the open table; on phones the toast covered the opponent's clock). The ToastProvider drops an identical earlier toast instead of stacking it. This applies to every game.
- Favicon set v244 (navy #142B3B tile, #F2B13C figures), cache-busted with `?v=244`; the same files are in design/brand/favicon-production.

## Competitive features phase A: Web Push, turn badges, tournament calendar (2026-11-25, branch feat/compete-2026-11)
- Push is sent from `notify()` in the worker (`packages/play/src/push.ts`), right after the in-app row is inserted, so it inherits the notify prefs, mute and block checks. The payload is `{title, body, url, tag}`: title «بردگیم‌ورس», body and url = the same `textFa`/`href` the notification list shows (`toNotificationItem`). Tag = kind + table/conversation/tournament id, so a newer push replaces the older one.
- Quiet hours: `inQuietHours` moved from apps/web to `@bg/contracts` and is used by both the web alerts and the worker. During quiet hours the push is skipped; the in-app row stays.
- Failures never touch the outbox: `deliverPush` catches everything, deletes a subscription only on 404/410, and sends with a 5 s timeout and a 6 h TTL.
- Keys: the API gets only `WEB_PUSH_PUBLIC_KEY` (served by `GET /push/key`, 404 when unset). The worker alone gets the private key and subject (compose: worker service only). With any value missing, the worker logs `webPush: disabled` at start and sends nothing. The web app then keeps the old tab-only Notification.
- SSRF guard: the worker POSTs to user-supplied endpoints. The API accepts only `https://` endpoints with no port on the browser push services (FCM, Mozilla, Apple, Windows; `isPushEndpoint` in contracts). Ten subscriptions at most per account (oldest dropped). An endpoint re-posted by another account moves to that account. Logout and account close remove subscriptions.
- Service worker `apps/web/public/sw.js`: push and notificationclick only, no fetch handler or cache. It skips the system notification when a site tab is focused (the in-app toast covers it). While push is active, the tab does not also show its own Notification. Caddy serves sw.js with `no-cache`.
- Badge: `setTurnBadge(n)` in usePageTitle.ts adds «(n)» with Persian digits before the tab title and calls `navigator.setAppBadge`/`clearAppBadge`. The count is the header's my-turn count (Layout `useTurns`). The favicon is not drawn on (logo rule 10).
- Calendar: `GET /tournaments/:id/calendar.ics` returns one VEVENT (DTSTART = startsAt in UTC, no DTEND because tournament length varies, VALARM -PT15M, URL = `PUBLIC_WEB_URL/tournaments/:id`), escaped and folded at 75 octets. The tournament page shows a secondary «افزودن به تقویم» button while registration is open.
- `@types/web-push` 3.6.4 was added as a dev dependency next to the approved `web-push` 4.0.0, because web-push 4 ships no types. Its named exports match v4.
- Known limit: if the VAPID key pair is rotated, existing browser subscriptions keep the old key and the push service answers 403 (not 404/410), so those rows stay until the user turns notifications off and on again. Add a 403 cleanup if keys are ever rotated.

## Competitive features phase B: vacation and one-time extra time (2026-11-25, branch feat/compete-2026-11)
- Storage: `users.vacation_until`, `users.vacation_last_ended_at` (user level, always present, unlike `user_settings`) and `participants.extra_time_used` (per seat per table). Migration 0029_turn_vacation.
- Scope: both features apply only when `vacationApplies(table)`: `pace = 'turn'`, not a tutorial, no `settings.tournament`. Live, tutorial and tournament tables keep today's timeout path. Game modules are untouched: `extendTurn` runs in `fireDeadline` before `applyTimeout`.
- Vacation is handled at fire time, not when it starts: a turn deadline that fires while a pending human is on vacation gets a new turn deadline at `max(vacation_until) + turnSeconds` (same revision) and no timeout. If the table has reminders on, one «last hour» reminder is scheduled for the new deadline. The reminder chain for this turn has already fired, so it stops after that one. While someone is on vacation, reminder deadlines skip that player (SQL filter on the recipients).
- Cooldown: `vacation_last_ended_at` holds the planned end at start and `now()` when the player ends early. A new vacation needs `vacation_until <= now()` and `vacation_last_ended_at <= now() - 7 days`, checked in one conditional UPDATE, so concurrent requests cannot both start one. Errors: `VACATION_ACTIVE` and `VACATION_COOLDOWN` (409). Ending early does not move deadlines that were already pushed.
- Extra time: when no pending human is on vacation and at least one pending human seat has `extra_time_used = false`, those seats are marked as used and the deadline moves to `now + min(turnSeconds, 24 h)`. They get a `reminder` notification (outbox `table.reminder` with `extraTime: true`, dedupe `extra:<seats>`): «مهلت اضافه شروع شد: … برای نوبت خود در «بازی» وقت دارید.», linking to `/tables/:id`. Bots and scripts never qualify, because only `kind = 'human'` rows count. The next timeout for that seat runs the game's normal rule.
- Shared deadline: several pending seats (simultaneous turns) share one deadline. A push for vacation, or one seat's extra time, gives everyone pending the same extra time. This is accepted.
- Public data: `seatView.onVacationUntil` and `seatView.extraTimeUsed` are sent only on vacation-eligible tables that are not finished. `MyTableItem.seats[].onVacationUntil` is sent on active eligible tables. The extension NOTIFYs `table_changed` without a revision (full snapshot push), so the reused context cache does not hide the new deadline.
- UI: Settings › حساب has a «مرخصی» card (Select 1 to 7 days, primary «شروع مرخصی», secondary «پایان زودتر مرخصی», and a StateBlock with the next allowed Jalali date during the cooldown). The table seat card `sub` and the frame player bar show `Badge tone="info" icon="sun"` «در مرخصی تا <Jalali date>». After use, the seat shows «مهلت اضافه مصرف شد». The UI cannot tell publicly whether the seat is inside its extra time right now, so it does not show a live «in extra time» state. MyTables shows «<name> در مرخصی تا …».

## Competitive features phase C: reputation «اعتبار» (2026-11-25, branch feat/compete-2026-11)
- Computed on read, never stored: `reputationFrom({signals, finishedGames, now})` in `packages/play/src/reputation.ts` (pure, unit-tested) and `reputations(db, userIds)` (two queries for any number of players, no N+1). Start 100; signals of the last 90 days: `timeout_loss` −5, `ready_no_show` −2, `resigned` −5 only when the signal's table has 3+ human seats (counted from `participants`, `behavior_signals.table_id` already existed); +1 per finished game in the window; clamp 0 to 100.
- «Finished game» = finished, non-tutorial table **without bots**. Profile `gamesPlayed` counts bot games too; reputation does not, so nobody can farm it against bots. The newcomer rule («تازه‌وارد», fewer than 5 finished games) uses the all-time count; the +1 uses the 90-day count.
- Visibility: the band is shown on every profile that is not blocked, **even when the owner hides stats** (it is a trust signal, like the seat badge). The number is sent only on the owner's own profile and to moderators/admins (profile card and the moderation report detail). A newcomer never gets a number.
- Seats: the band is in `seatView.reputation` only while the table is `open` (the lobby, where people decide to sit) and in `GET /tables` `seated[].reputation`. Running tables do not compute it, so the move/snapshot path gets no extra queries.
- «حداقل اعتبار» (70 | 90) is stored in `game_tables.settings.minReputation` (no migration) and accepted only for public turn-based tables (`VALIDATION_FAILED` otherwise). Join checks it under the table lock: `REPUTATION_TOO_LOW` (403) «اعتبار شما برای این میز کافی نیست». Newcomers meet 70 (when their score also does) but never 90.
- Matchmaking: quick match seats a player at a public open table through `joinTable`, so a table's minimum is enforced there and a refused table is skipped. Turn-based tickets may also carry `minReputation` (new column `matchmaking_tickets.min_reputation`, migration 0030_ticket_min_reputation): two tickets are grouped only when each player meets the other's minimum, and a ticket's minimum also filters which open tables it may sit at (everyone already seated must meet it). Live queues reject the option.
- UI: neutral `Badge` «اعتبار: <band>» (number appended when the server sent it) on the profile header (desktop and phone) and lobby seats; `Segmented` «حداقل اعتبار» (بدون شرط / ۷۰ / ۹۰) in create-table (public + turn only) and quick match (turn only); the requirement as a meta item in the lobby and open-tables list; moderators see «اعتبار ۹۰ روز اخیر» in the report detail.

## Competitive features phase D: search with Finglish, aliases and typos (2026-11-25, branch feat/compete-2026-11)
- One matcher in `packages/contracts/src/search.ts`: `GAME_ALIASES` (all 68 slugs: other Persian names from design/GAME_NAMES.md and older site names, plus common Finglish spellings), `damerauLevenshtein` (optimal string alignment), `matchGames(query, games)` and `gameSearchText(game)`.
- Ranking: 0 name prefix (also with spaces/ZWNJ removed, so «تخته نرد» and «takhtenard» meet), 1 name contains, 2 alias prefix or contains (contains only from 3 characters), 3 typo: every query token is a prefix of, or within the typo budget of, a word (or the word's same-length prefix) of a name or alias, or the whole space-free query is near a whole space-free name. Budget: 0 under 4 characters, 1 for 4 to 7, 2 for 8 or more. Stable within a rank, so the catalog order breaks ties.
- Header `SiteSearch` (and the phone /search sheet) uses `matchGames` instead of its local `fold`, keeps at most six results and passes the DS `hint` «فارسی، انگلیسی یا فینگلیش بنویسید».
- Server: `games.search_text` = `gameSearchText` (names + aliases, normalized). It is written by the catalog seed, which updates content columns on existing rows; production runs that seed after migrations in the `migrate` one-shot (docker/Dockerfile CMD), so live rows get the aliases on the next deploy with no manual SQL. `GET /games?q=` stays an ILIKE contains: aliases and Finglish match there, typos only in the header. So «همهٔ نتیجه‌ها» on the games page may show fewer games than the header for a misspelled query (accepted; typo search on the server would need pg_trgm or loading the catalog).

## Competitive features phase H: home positioning (2026-11-25, branch feat/compete-2026-11)
- Guest hero: headline «امشب چی بازی کنیم؟» and kicker unchanged (COPY-FINAL keeps them). The sub-line (COPY-FINAL row 45) now reads «{n} بردگیم محبوب، از دورهمی تا سنگین؛ زنده یا نوبتی و کامل فارسی. با دوستانت میز بساز یا هم‌بازی پیدا کن.», so heavy, turn-based and fully Persian are stated without dropping the row-45 call to action.
- New section «بازی‌های جدی، نوبتی» (guest: after «بازی محبوب این هفته»; member: same place). Games = `/games` summaries with `difficulty === 'hard'` and `paces` including `turn` (catalog data, nothing hard-coded; today 8 games), in the same popularity order as the shelf, at most six. It reuses `ShelfCard` in `.cx-b-shelf` (box via `img.bgv-box`, ModeTag row, Persian name with the Latin name as the other home shelves render it). On phones `.cx-b-shelf` already becomes the edge-to-edge snap row, the same behaviour as `.bgv-hscroll`. Adding `.bgv-hscroll` itself would turn the desktop grid into a row, so it is not added. The «همه» link opens `/games?difficulty=hard&mode=turn`.
- Pace preselection: GameDetail has no pace choice (paces are shown, not chosen), so cards link to `/games/:id` with no query parameter.

## Competitive features phase E: replay and result image (2026-11-25, branch feat/compete-2026-11)
- `GET /tables/:id/replay?rev=N` (packages/play/src/replay.ts): finished tables only (`REPLAY_NOT_AVAILABLE`, 409). Access goes through the same check as viewing a table: `viewAccess` was pulled out of `buildTableSnapshot` and is now shared. Tutorial tables are refused for everyone, the owner and admins included. Private tables are for members only; public and tournament tables are open to any signed-in user; guests get 401.
- Every revision is `projectFor(module, snapshot, { kind: 'spectator' })`. The requester's seat and admin role are never used for projection. The response also carries the public summary (`publicSummary`, clamped like the live HUD), seat names (display name or bot persona) and the result. `rev` runs from 1 to `total` (= the table revision) and is clamped into that range. When `rev` is omitted, revision 1 is returned.
- Caching: finished snapshots never change, so the replay sends `Cache-Control: private, max-age=86400`. The global onSend hook in apps/api/src/app.ts now sets `no-store` only when the route has not set a cache header itself. The replay is the only route that sets one.
- Profile recent games (`publicRecord.recent[]`) gains `tableId` so each row can link to its replay. Only public tables are listed, and anyone signed in can already watch a public table, so this exposes nothing new. The private-table test now checks that the private table's id never appears.
- `tableLobby.finishedAt` (optional) was added so the result image shows the real finish date.
- Web `/tables/:id/replay` (apps/web/src/pages/Replay.tsx): TableScreen with GameBar, a HUD rail (names plus the public summary's primary score; places on the last revision) and the game's renderer on the felt stage, unchanged and read-only (`legalActions: []`, `busy`, `mySeat: null`). The controls sit in the DS `ActionDock` slot of the frame: icon Buttons «اول / قبلی / بعدی / آخر», the DS `Slider`, and a live counter «حرکت X از Y». The dock holds no game actions. Keys: Home/End, and the arrows follow the reading direction (RTL: ← next), via `replayKey` in apps/web/src/lib/replay.ts. Keys typed inside inputs (the slider included) are left to the input. Revisions are cached in memory, and rev±1 is prefetched.
- No «chevrons» icon exists in the DS set: «اول/آخر» use `arrow-right`/`arrow-left`, and «قبلی/بعدی» use `chevron-right`/`chevron-left`.
- Chess keeps its own in-renderer history stepping. Its result foot also gets «بازپخش» and «تصویر نتیجه».
- Result image (apps/web/src/lib/resultImage.ts): a 1200×630 PNG drawn on a canvas with no dependency. Colours, the radius and the fonts (`--font-fa`, `--font-latin`) are read from the DS tokens at runtime with getComputedStyle, after `document.fonts.ready`. Text is drawn RTL. Content: the Persian and Latin game names, up to five places with names and public scores, the Jalali finish date and boardgameverse.ir. The image is shared through `navigator.share({files})` when `canShare` allows it; otherwise it downloads. The «تصویر نتیجه» button sits next to «اشتراک نتیجه» and is hidden on tutorials.

## Competitive features phase F: full public rules (2026-11-25, branch feat/compete-2026-11)
- Source: the 68 `design/games/**/RULES.md` files. The folder name is the game slug: 68 RULES.md files for 68 `games/<slug>` packages, with no missing slug and no orphan file. chess's extra `RULES-FIDE-TABLE.md` and `RULES-TEST-REPORT.md` are not used.
- Delivery: a build-time step, `apps/web/scripts/rules.ts`, run first by both `dev` and `build` in apps/web/package.json. It writes the public part of each file to `apps/web/src/generated/rules/<slug>.md`. That folder is gitignored and is never committed, so it cannot drift from design/. `src/lib/rules.ts` loads the files with `import.meta.glob(..., { query: '?raw' })`, so each game becomes its own hashed lazy chunk and the browser fetches only the game on screen. design/ is inside the Docker build context, and the Dockerfile build stage runs `pnpm --filter @bg/web build`, so the image gets the files without any Dockerfile change. A public/ `.md` file was rejected: Caddy falls back to `/spa.html` for missing paths, so an absent rules file would come back as a 200 HTML page.
- What players see (`src/lib/rulesPublic.ts`, `publicRules`): the `# title` and the rule sections. The preamble (sources, engine path, design mock, column legend) is dropped. So is every h2 or h3 whose squashed heading (no ZWNJ, spaces, digits or punctuation) contains موتور, رابط کاربری, مراحلی که بازیکن, طرح, پیاده‌سازی, تست, engine, qa, todo or handoff. That covers «تفاوت موتور با دفترچه», «قانون‌هایی که رابط کاربری ندارند» and «مراحلی که بازیکن می‌بیند» (22 group-d files, which describe the UI). Each audit table «# | قانون | دفترچه | موتور | طرح» becomes a list of its «قانون» cells. A row whose engine cell starts with ❌ is not played on the site, so it is dropped. A table without a «قانون» column is dropped rather than guessed at. Cell cleanup removes parenthesised audit notes («پیش‌فرض BGA», «تصمیم مالک»، «قاب مشترک», E-numbers, file refs), «؛» clauses that mention the design mock (طرح, §), and code identifiers. A standalone «موتور» becomes «سایت».
- Known ceiling: the cleanup works on patterns, not on meaning. Some rule texts still read like audit notes, for example the-mind «… در بازی اصلی نیست و برداشته می‌شود؛ بازیکن غایب طبق قاب مشترک …», and BGA is still mentioned where the rule itself cites it. A proper fix is an editorial `rulesFa` pass per game. The data stays in design/, which is read-only, until that happens.
- Renderer: `Markdown` in apps/web/src/games/RulesDoc.tsx is a minimal renderer, since no markdown library was installed. It builds React elements only (headings with a level shift and h2 ids, paragraphs, ul/ol, bold/italic/code, tables, blockquote) and never uses dangerouslySetInnerHTML. Long text is justified (`.rules-doc__body`, screens.css, logical properties and tokens only). The DS has no prose class.
- UI: GameDetail «یاد بگیر» gets a «قوانین کامل {نام}» card (`#rules`), collapsed until opened, so the chunk loads on demand. It has a secondary toggle Button (no chevron-up in the DS icon set, so «x» is used when open), a table of contents from the h2s, and StateBlock for missing or error. The hero link «قوانین کامل» now points to `#rules` and opens the card. Table page: TableScreen frame = ghost icon Button «قوانین بازی» (book-open) in the GameBar actions plus «قوانین کامل بازی» in the «بازیکنان و قوانین» drawer. Group frame = «قوانین کامل بازی» at the top of the existing «قوانین و ترک میز» sheet. Both open the same DS bottom `Sheet` (`GameRulesSheet`).

## Competitive features phase G: daily missions and time-limited events (2026-11-25, branch feat/compete-2026-11)
- Daily missions reuse `mission_definitions.period`. The column already existed with `'weekly'`, so the values are `'weekly' | 'daily'` and no migration is needed for missions. The 10 seeded daily definitions are all active and use only existing goal types; none requires a win. Each Tehran day (`tehranDate`, fixed +03:30), `pickDailyMissions` takes three: the active daily definitions are sorted by id, FNV-1a of the date picks a start, and the next two follow, wrapping. The pick is deterministic and needs no admin action. An admin can switch a daily definition off (`PATCH /admin/missions/:id`). The weekly picker `PUT /admin/missions/active` now touches weekly rows only and refuses daily ids with 404.
- Daily progress counts results by the Tehran day of the game result (`game_results.created_at`). The weekly missions keep their `meta.week`. Reward: XP from each definition (15 to 30, below the weekly 30 to 100), paid as a `kind: 'mission'` row with rule id `mission_daily.<key>` and source key `mission-daily:<key>:v<n>:<day>:<user>`, plus `COIN_RULES.dailyMission` = 5 coins (`DAILY_MISSION_COINS`). Daily XP sits outside the daily match XP cap, like weekly missions. Bot tables never count, because their rule ids are separate. Daily completions do not count toward the «missions» trophies, which stay weekly only.
- Events: new table `events` (migration 0031_events) holds slug, Persian title and description, UTC `starts_at`/`ends_at` (CHECK ends > starts), nullable `game_ids text[]` (null = all games), `goals jsonb [{type, count}]` (mission types only), nullable `reward_cosmetic` (an existing catalogue key) and `active` (default off). No seeded event.
- No event_progress table. Points and goal progress are computed on read from reward_ledger, which already holds one row per result and player under a unique source key, so redelivery cannot double-count. A point is +1 for each `xp.match_completed` row and +1 for each `xp.first_place` row whose result falls inside the window and the game filter. Anti-farming reuses the XP outcome: rows the XP rules set to 0 (daily cap reached, first place against a repeated opponent) give nothing, and repeated-opponent games give nothing either. `rewardMatch` now writes `repeated: true` into the metadata of those rows. Bot tables use their own rule ids and never count. Leaderboard: top 100 plus my rank, ordered by points desc, then by when the total was reached (latest counted result asc), then by user id.
- Event reward: inside the same outbox transaction (`evaluateGoals` → `evaluateEvents`), an active event that started and ended less than a day ago (to cover late deliveries) grants its cosmetic once all goals are met. The grant is a 0-amount `kind: 'cosmetic'` ledger row, rule `event.reward`, source key `event:<eventId>:<user>`, so it happens once. Cosmetic ownership (`cosmeticProgress`) reads those rows into `owned`. An owned item is unlocked whatever its unlock rule says, so no new `event` unlock type and no new art were needed. Buying an item already won in an event gives ALREADY_OWNED.
- Admin: `GET/POST /admin/events`, `PUT /admin/events/:id` (the whole definition), `PATCH /admin/events/:id {active}`. The server rejects end ≤ start, unknown game ids and unknown cosmetic keys (VALIDATION_FAILED), and a duplicate slug (SLUG_TAKEN). Every change is audited. The admin UI takes game ids as text (comma-separated), with no game picker. Public: `GET /events` (active only: live, upcoming, ended) and `GET /events/:slug` (404 if inactive; guests see the board with `me: null`).
- Skipped (YAGNI): a notification 24 h before an event ends; a separate event points ledger; per-event point rules (fixed +1/+1, `EVENT_POINTS`).

## Competitive features phase I: email (2026-11-25, branch feat/compete-2026-11)
- Dependency `nodemailer` 10.4.1 (plus `@types/nodemailer` 8.0.2, dev) in packages/play, where both the API (verification code) and the worker (digest, reminder) get it. Env: `SMTP_HOST`, `SMTP_PORT` (default 587; 465 = implicit TLS, other ports require STARTTLS except 25), `SMTP_USER`, `SMTP_PASSWORD`, `SMTP_FROM`. Host and from both unset = email off. The API refuses to start with a partial set (some SMTP_* set but not host + from). Nothing is ever faked: no fixture sender exists.
- Storage (migration 0032_email): `user_private.email` (unique, lowercased, only written after the code is confirmed), `email_verified_at`, `email_digest` (default true), `email_digest_day` (Tehran date of the last digest). Pending codes live in a new `email_verifications` table, modelled on `otp_challenges`: HMAC-SHA256 hash of `email:<id>:<code>` with `OTP_HASH_SECRET`, compared with `timingSafeEqual`, 10-minute TTL, 5 attempts. Limits match the OTP style: 60 s between codes per account, 5 codes per hour per account and 5 per hour per address (the 6th gets `RATE_LIMITED`). An address already verified by another account gives `EMAIL_TAKEN` (409, new error code), both on request and on verify (verify holds an advisory lock on the address). Verify errors are returned out of the transaction, so the attempt counter commits. Error codes otherwise reuse the OTP ones (`OTP_INVALID`, `OTP_EXPIRED`, `OTP_TOO_MANY_ATTEMPTS`, `OTP_RESEND_TOO_SOON`, `OTP_DELIVERY_FAILED`); `SERVICE_UNAVAILABLE` when email is off. When the SMTP send fails the row is closed (it still counts toward the limits), so no address shows as pending.
- API (apps/api/src/modules/email/routes.ts): `POST /me/email {email}`, `POST /me/email/verify {code}`, `DELETE /me/email`, `PUT /me/email/digest {digest}`, `GET /email/unsubscribe?token=`. All mutations return 204; the web refreshes `/me`. `GET /me` gains `email: {address, pending, digest, available}`. The owner sees the full address. `available` is true when the API has an SMTP sender. Account deletion already drops `user_private`; it now also deletes the account's verification rows.
- One flag, `email_digest`, controls both the daily digest and the tournament reminder. The unsubscribe link in either email turns it off, so a link never leaves the other kind running. The in-app preferences also apply: `notify.turn` off stops the digest and `notify.invite` off stops the reminder, the same mapping `notify()` uses for turn and tournament notifications.
- Unsubscribe token: `<userId>.<first 32 chars of base64url HMAC-SHA256(OTP_HASH_SECRET, "email-unsubscribe:<userId>")>`, compared in constant time. It has no expiry, so an old email's link still works. The link is a GET, so it works from any mail client; it answers with a tiny Persian RTL HTML page (400 for an invalid token). Emails also carry a `List-Unsubscribe` header. One-click POST (RFC 8058) is skipped because the origin guard blocks cross-site POSTs. The worker needs `OTP_HASH_SECRET` to sign links: compose (prod and Coolify) now passes it to the worker. Without it the worker logs `email: disabled (OTP_HASH_SECRET not set)`.
- Worker loops (`email-digest`, `email-tournament`, every 60 s) start only when email is on. The start log says `email: on` or `disabled (…)`. Digest: runs from 09:00 to 11:59 Tehran (fixed +03:30), so a worker restarted after 09:00 still sends that morning but never in the evening. Each user is claimed for the Tehran day with a conditional update before sending, so there is at most one digest per user per day. On SMTP failure the claim is released and retried on the next tick. Users without a my-turn table are claimed too, so they are not re-scanned that day (a turn that arrives after the scan waits for the next morning). Users on vacation are skipped. Content: active, non-tutorial, turn-based tables where `isMyTurn` is true (from `listMyTables`, so the same truth as /tables/mine): Persian game name, time left («۵ ساعت مانده», «بدون مهلت»), a link to `/tables/<id>`, and a «میزهای من» button. No game state. Reminder: `tournament_entries.email_reminded_at` is claimed the same way, for open tournaments starting within the next hour and registered entries.
- Templates (packages/play/src/email.ts): HTML with `dir="rtl"` plus a plain-text part. Inline styles with the DS light hex values (email clients need inline CSS). packages/play is outside ds-check's include list, so no ignore comment is needed; the app UI still uses tokens only.
- Health: `/health/ready` `checks.email` is `ok` (SMTP sender configured, not probed) or `disabled`. It is informational and never fails readiness. The `healthResponse` check enum gains `disabled`.
- Web: «ایمیل» card in Settings → حساب, shown only when `me.email.available`. Add form (TextField type email, primary «ارسال کد»), then the code step (6-digit numeric TextField, «تأیید», ghost «ارسال دوباره» and «تغییر ایمیل»), then the verified view (address in `<bdi dir="ltr">`, success Badge «تأییدشده», secondary «حذف ایمیل», Switch «ایمیل‌های یادآوری»). The DS icon set has no mail icon, so the section uses `send`.
- Skipped (YAGNI): purging old `email_verifications` rows (small, rate-limited table); probing SMTP in readiness; a per-kind email preference.

## Chess live fix (handoff v1.3, 2026-11-25, branch fix/chess-live-2026-11-23)
- Presence comes from the socket.io engine heartbeat (pingInterval 2 s + pingTimeout 3 s ≈ 5 s silence); a clean close waits 5 s before «قطع». The old session-based presence check in the chess frame is gone.
- Chess (own-frame) tables send every move with no undo window (`bg.undoMs` no longer applies there), so a premove leaves the moment the turn arrives. Other games keep the undo window.
- First-move deadline by class in `packages/play/src/runtime.ts`: bullet 15 s, blitz 20 s, rapid and longer 30 s.
- Draw offers: no limit in normal games; `options.drawOfferEvery` (own moves) is the hook for tournaments.
- Draw decline is a client-side status banner and `notify` sound only. Putting it into the table chat needs a system-message sender (a migration): owner question, not done.
- Invite links stay `/tables/<id>?invite=…` (2026-11-13 decision); `/t/<code>` is the table URL for seated players and public tables, and `/tables/<uuid>` redirects there when allowed.
- Friendly private two-player chess tables start when the invited friend joins (U3); limited to chess so other games keep their ready step. The phone Dock is hidden on every table page.
- Achievement/notification popups are held on table pages, `/play` and new-table forms, and shown on the next ordinary page.
- Bot ratings in the lobby and the bot bar (حدود ۵۰۰ / ۹۰۰ / ۱,۳۰۰) are estimates from the bot search budgets, not measured; the design's 800/1,200/1,600 are samples. Bot personas stay random per table, so the lobby shows level letters, not names. Owner question.
- Own-move sound plays at the click (optimistic), by the same priority; `ChessView.checking` (legal moves that give check, computed by the rules) lets the renderer pick `move-check` without computing rules. A server rejection (`frame.rejected`) plays `illegal`.
- Sounds: the owner-approved `chesslike` set, mp3 only (no ogg fallback bundled). The site theme picked in board settings is written to `bg.prefs` and PrefsProvider re-reads it on `bg:prefs`.
- Move-list first/last buttons use single chevrons: the DS icon set has no double chevron.
- `Server-Timing: exec, view` on POST /commands so the live 1.35 s move latency can be split into server and network time; the server part was not measured locally (short code path).

## Developer handoff ALL-2026-11 (lean zip, 2026-12-04, branch feat/handoff-2026-11)
- Merged `BGV-Developer-Handoff-2026-11/repo/` over the root: 2,157 new files added as-is (`design/fit/**` v3.2 specs, reports, artboard HTML and 1,101 new art files; `design/HANDOFF-ALL.md`; `design/live-fix/`; `design/games/ART-IN-REPO.json`; `e2e/fit.spec.ts`, `e2e/fit-audit.js`; new `/bgv-fit`, `/bgv-fit-qa`, `/bgv-live-site-fix` commands, local only since `.claude/` is git-ignored).
- Kept the repo version of files the zip carries in an older state: `.github/workflows/design-system.yml` (`package-manager-cache: false`), `design/ds.config.json` (bgv.js and fonts excluded), `scripts/ds-qa-report.mjs` (Peyda allowed, lobby/phone-task exceptions), `scripts/qa-pages.mjs` (eslint globals) and `e2e/design-qa.spec.ts` (QA round 2 fixtures).
- Dropped the "lean" rewrites the zip makes to existing docs (image paths → canvas links, `reference/dc` → `reference/html`, «در این زیپ نیست» notes): this repo still has the reference images and `reference/dc` sources, so the old paths stay correct. Taken from existing docs: the Jaipur discard-pile rules (S9, A13), the "Layout precedence → design/fit" notes in the package commands, the new `/bgv-start`, and the install.mjs end message.
- `e2e/fit-audit.js` is excluded from eslint (browser code that must stay byte-identical to `design/fit/audit/fit-audit.js`).
- `e2e/fit.spec.ts` is the QA gate of phases fit-shell/heavy/groups; it is not in CI and is expected to fail until those phases are built.
