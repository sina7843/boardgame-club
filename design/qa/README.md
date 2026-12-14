# Design-QA capture setup

`e2e/design-qa.spec.ts` captures every screen of `design/reference/screens.json`. Screens that need a state or data
(running tables, chat, payments, a club…) read it from `design/qa/tables.json`, which the setup specs write:
`{ "<screen id or game>": { "url": "/…", "storage": "design/qa/app/.storage-….json", "opponent"?: "…" } }`.
A mapped screen opens its own `url` with that account; table screens fall back to the game named in their state text.

## Run order (one command; Playwright runs the files alphabetically, which is the required order)

```sh
export BGV_QA_SETUP=1
pnpm exec playwright test e2e/qa-data.spec.ts e2e/qa-roles.spec.ts e2e/qa-setup.spec.ts e2e/qa-setup2.spec.ts e2e/qa-setup3.spec.ts --project=desktop-1440
BGV_QA_REUSE=1 BGV_QA_MODERATOR_STORAGE=design/qa/app/.storage-moderator.json BGV_QA_ADMIN_STORAGE=design/qa/app/.storage-admin.json \
  pnpm exec playwright test e2e/design-qa.spec.ts --project=desktop-1440   # BGV_QA_ONLY=Id1,Id2 or a page name narrows it
```

| Spec | Gives |
|---|---|
| `qa-data` | the default capture account (`.storage.json`): a friend, a DM, a group |
| `qa-roles` | moderator and admin accounts |
| `qa-setup` | writes `tables.json`: one live table per game (bots or extra accounts), parked; the waiting lobby |
| `qa-setup2` | finished table (Result), one parked uno-vs-bots table per Turn-* state and ConnectionLost, a turn-based chat table between two people (Chat-*, Msg-Menu-*, Mention, Hud-Bubbles) with a spectator, a live table with an `opponent` account (OpponentOffline) |
| `qa-setup3` | self-sufficient data account: friends, DM, group, club with chat, a running tournament, chess ratings («شما» row), XP (level-up), coins (purchase sheets), turn tables near their deadline (My-Tables-Urgency), a paid and a failed fake-gateway payment (separate account) |

Run the setup right before the capture: «parked» live tables have their turn deadline a day ahead, and the capture sets
the real time left (`setTurnLeft`, which throws when the table has no pending turn deadline). The worker must run
(Turn-Timeout, tournament start).

## Another stack (e.g. a worktree's QA stack)

The specs default to the dev stack. Point them elsewhere with env, no copies needed:
`BGV_QA_BASEURL=http://127.0.0.1:5174 BGV_QA_DB=boardgame_qa BGV_QA_PG_CONTAINER=<postgres container>`.
The Playwright config's `webServer` entries are for 5173; with a running stack, use a config whose `baseURL` matches.

## Rate limit

The API allows **300 requests per minute per signed-in user** (`apps/api/src/app.ts`, global `@fastify/rate-limit`);
it has no env variable. `OTP_REQUESTS_PER_IP_PER_10_MIN` (login only) is already raised in `playwright.config.ts`.
The capture spreads screens over several accounts (`tables.json`), and when a page still gets a 429 it waits for the
60-second window and loads it again (`rateLimited` in `audit.json`).

## Not driven automatically
QuickMatch searching/found/joining (needs a matchmaking queue with a second player), Push-Lockscreen (manual),
Table-Lobby-Guest (guest flow), Shell-Phone (`screens.json` routes it to `/`, the reference is phone `/tables`).
