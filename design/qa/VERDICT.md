# BGV design QA: verdict (2026-11-25, branch `feat/compete-2026-11`, PR #8, head 49a98cd8)

**Overall: FAIL.** The static gate is clean. The independent visual review found blockers in every page group, 17 screens were not captured, and about 20 captures show the wrong state. Per-group detail is in `sections/{table,time,chat,profile,play,account}.md` (local, git-ignored).

Run environment: an isolated stack for this branch (API 3100, web 5174, worker 3110) on database `boardgame_qa`, freshly migrated (0000 to 0032) and seeded. The QA specs were copied into `test-results/qa-e2e/` with the port and database names swapped, because the repo specs hard-code 5173 and `boardgame`. Desktop-1440 project.

## Gates
| Gate | Result |
|---|---|
| `ds-check --strict` app code (`apps/web/src`, `packages/ui/src`) | **0 errors** |
| DS007 legacy tokens in `games/*/renderer.css` | 123 (game art, all already on `main`) |
| `theme.css` / `styles.css` retired | yes |
| `packages/ui/src/vf/**` | **still present and imported** (`components.tsx`, `confetti.tsx` → `vf/lib/utils.ts`), already on `main` |
| tokens.css / bundle.css vs design/system | byte-identical |
| Components | `bgv.js`/`bgv.d.ts` are generated copies of the DS bundle (header/wrapper diff only), so nothing is missing |
| Favicon / manifest / theme-color | identical to `design/brand/favicon-production`, `#142B3B` |
| `ds-check-ignore` | 1 in app code (theme-color hex, reason given); the rest are in game art with reasons (blood-rage, chess, quoridor, set, the-mind) |
| Automated DOM audit (`summary.md`) | 76 PASS / 14 FAIL / 17 TODO / 12 spec-only of 119 |

## Coverage (visual review)
| Group | PASS | FAIL | Not captured | Spec-only |
|---|---|---|---|---|
| table | 0 | 7 | 1 | 0 |
| time | 0 | 7 | 1 | 2 |
| chat | 0 | 6 | 7 | 1 |
| profile | 0 | 14 | 5 | 0 |
| play | 10 | 23 | 2 | 1 (+6 concept) |
| account | 3 | 19 | 3 | 1 |
| **Total** | **13** | **76** | **19** | **11 (+6)** |

The automated audit passes many screens that the visual review fails. The audit checks tokens, overflow and DS class usage, not layout or state.

## Blockers
### Capture or state problems (fix the QA setup before judging)
- **Table and time screens** (Turn-Start/Warn/Critical/Timeout, Chat-Sheet*, Spectator, Hud-Bubbles, OpponentOffline): captured on a **finished** chess table. `setTurnLeft` in `e2e/design-qa.spec.ts` updates nothing when there is no pending deadline, and fails silently. It needs an in-progress table per state and should throw when 0 rows are updated.
- **QuickMatch (4) and OpenTables**: the error or 429 state («تعداد درخواست‌ها زیاد است»). The capture run hits the rate limit; raise it for QA or slow the run down.
- **Login-Otp, Login-Profile, Payment-Success/Failed, Celebration, AdminGames, Alert-Settings (wrong tab), My-Tables-Urgency (empty), Avatar-Builder-Mobile-Buy, Shop-Item-Sheet (owned item), Ranking (empty)**: the designed state was never reached.
- **Shell-Phone**: `screens.json` routes it to `/`, but the reference is phone `/tables`. Report it to the design owner; QA must not edit screens.json.
- **Not captured (needs data)**: Club-Desktop/Mobile, Group-Desktop, DM-Desktop, DM-Thread-Mobile, Club-Chat-Moderation/Report, Tournament-Desktop/Phone, Profile-Public-*. `qa-setup3` failed at the group invite (403, the accounts are not friends); run `qa-data` before `qa-setup3`. Also not captured: Mention-Compose and Msg-Menu-* (not run), Push-Lockscreen (manual), Table-Lobby-Guest (needs a guest flow).

### Product blockers
1. **Table frame** (table, time, chat): in-game tables are not built on `.bgv-tablescreen`. On phone the page is felt-dark instead of ivory with white HUD cards; there is no pink «ترک میز» leave button in the game bar; the chess renderer's own bar replaces the ActionDock. File: `apps/web/src/pages/Table.tsx` (+ `styles/table.css`). The chess redesign on the separate chess branch may already address part of this.
2. **Result dialog clipped** at 1440 and 390: the card is clipped on its left side (opponent column, «بازی دوباره», «حریف جدید», «بازپخش»). It is likely inside the felt stage, which hides overflow. The podium, rewards and rematch vote are missing, and «مساوی/تسلیم» still shows after the game ends. File: `Table.tsx`.
3. ~~Header everywhere~~ **not a defect**: the cream v2.4 header with the expanding search and the merged inbox are owner decisions (previous verdict 2026-11-17, line 28; DECISIONS.md). The reviewers flagged them because the v2.1 references predate those decisions. Only the extra theme toggle that truncates phone titles (Shop-Mobile «فروشگاه...») remains a polish item.
4. **GameDetail**: «بازی‌های بیشتر» box art is blank in all 8 captures (lazy loading in the full-page shot? verify in a real browser; `GameDetail.tsx:337`). The desktop «یادبگیر» columns are swapped and the info tiles/gallery are missing. The phone hero layout differs (2×2 stats, unclamped description, no «قوانین کامل»).
5. **MyTables**: the PageTabs strip, the turn-table quota card, the «در جریان / تمام‌شده» tabs and «اخیراً تمام‌شده» are missing (`MyTables.tsx`).
6. **Settings**: the selected theme preview is amber (must be navy); the mobile card header wraps. The tabs-vs-sectioned-page layout is a known **reference conflict awaiting an owner decision** (previous verdict, blocker 10), not counted here.
7. **Coins and Wallet**: no «خرید سکه» primary button or coin-pack section, and the balance is not the display number.
8. **MyProfile**: one desktop column and the mastery section are missing; an extra editor and invite card put three amber buttons on the page.
9. **Selections in amber where navy is required**: Studio «شما» row, Settings theme preview, onboarding active dot, Plans premium column; and the CreateTable selected mode card is barely visible.
10. **Lobby**: the «کپی» button covers the invite URL, and the rule tiles have grey fills inside a white card.

## Polish
- Footer: the eNamad seal is broken (external image; add a fallback); Telegram/Instagram links are missing; the blurb hard-codes «۶۸» while the catalog shows ۶۶.
- Dashboard greeting has a double space (`Dashboard.tsx:455`).
- 404 highlights «بیشتر» in the dock (it should have no active item); Offline leaves «بازی سریع»/«ساخت میز» enabled.
- Notifications adds «روشن/خاموش» text next to each switch. Push-Preprompt buttons are side by side instead of stacked.
- Onboarding title reads «آشنایی با باشگاه» instead of «آشنایی با بردگیم‌ورس».

## Relation to PR #8
This branch is cut from `main` and does not contain the chess redesign. Most blockers are in areas this PR did not redesign. GameDetail, MyProfile (three amber buttons, Studio «شما» amber), Settings and most of the wrong-state captures already appear in the 2026-11-17 verdict on `main`, so they are pre-existing. The table frame, the clipped result dialog, Coins/Wallet and MyTables were not itemised there and were not checked against `main` in this run, so their origin is unconfirmed. Items this PR touched and that need a look before merge: the GameDetail rules card (phase F), MyTables vacation tags (B), the Settings vacation and email cards (B, I), the Notifications push toggle (A), and the Dashboard «بازی‌های جدی، نوبتی» section (H). None of them is called out as a blocker by the reviewers, but none has a reference design either.

## Cleanup
Temporary reviewer crops (git-ignored, deletion blocked by the hook): `design/qa/sections/_crops`, `design/qa/sections/_tmp`, `design/qa/sections/.tmp-profile*`, `design/qa/_tmp_play`, `test-results/qa-acc`. The QA stack (3100/5174/3110) and database `boardgame_qa` are still running.
