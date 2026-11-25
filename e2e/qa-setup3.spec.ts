// Design-QA setup (data), after qa-setup2 (reads and appends design/qa/tables.json). Self-sufficient: makes its own
// accounts and friendships. Writes design/qa/app/.storage-{moderator,admin}.json (pass them as BGV_QA_MODERATOR_STORAGE /
// BGV_QA_ADMIN_STORAGE) and maps page screens to { url, storage } of an account that has the data:
// friends, DM, group, club with chat, a running tournament, ratings («شما» row), XP for a level-up, coins for a purchase,
// turn tables near their deadline, and a paid and a failed payment (on a separate account, so the main one stays free).
// Dev database writes (ratings, XP, coins, deadlines, roles) go through qaSql (BGV_QA_DB / BGV_QA_PG_CONTAINER).
import { readFileSync, writeFileSync } from 'node:fs';
import { test, expect, type Page } from '@playwright/test';
import { QA_HDR, qaAccount, qaPost, qaSql, type QaAccount } from './helpers.ts';
test.skip(!process.env.BGV_QA_SETUP, 'design-QA setup: run with BGV_QA_SETUP=1 (see design/qa/README.md)');

const OUT = 'design/qa/app';
type Entry = { url: string; storage: string; opponent?: string };
const ok = async <R extends { status(): number; text(): Promise<string> }>(r: R, what: string) => {
  expect(r.status(), `${what}: ${(await r.text()).slice(0, 200)}`).toBeLessThan(300);
  return r;
};

test('qa data', async ({ browser }) => {
  test.setTimeout(12 * 60_000);
  const tables: Record<string, Entry> = JSON.parse(readFileSync('design/qa/tables.json', 'utf8'));
  const store = async (a: QaAccount, key: string) => { const p = `${OUT}/.storage-${key}.json`; await a.ctx.storageState({ path: p }); return p; };

  const role = async (name: string, r: 'moderator' | 'admin') => {
    const a = await qaAccount(browser, name);
    qaSql(`insert into user_roles (user_id, role) values ('${a.id}', '${r}') on conflict do nothing`);
    await store(a, r);
    return a;
  };
  const mod = await role('ناظر سایت', 'moderator'); await mod.ctx.close();
  const admin = await role('مدیر سایت', 'admin');

  const owner = await qaAccount(browser, 'مینا');
  const friend = await qaAccount(browser, 'نیلوفر');
  const p3 = await qaAccount(browser, 'آرش');
  const p4 = await qaAccount(browser, 'سارا');

  // Tournament first: it needs a minute's notice; the worker starts it while the rest is set up.
  const tr = await ok(await qaPost(admin.page, '/api/admin/tournaments', {
    gameId: 'chess', titleFa: `جام پاییزهٔ شطرنج ${Date.now() % 1000}`, descriptionFa: 'تورنمنت سوئیسی نوبتی؛ هر روز یک حرکت.', format: 'swiss', pace: 'turn', turnSeconds: 86400,
    tableSize: 2, rounds: 3, minEntrants: 2, maxEntrants: 16, startsAt: new Date(Date.now() + 75_000).toISOString(), entryKind: 'free', entryAmount: 0,
    prizes: [{ place: 1, coins: 500, premiumDays: 30 }, { place: 2, coins: 250, premiumDays: 0 }]
  }), 'create tournament');
  const tid = (await tr.json()).id as string;
  for (const p of [owner, friend, p3, p4]) await ok(await qaPost(p.page, `/api/tournaments/${tid}/register`), 'register');

  // Friends (group invites and DMs need them), a DM thread and a group.
  for (const other of [friend, p3]) {
    await ok(await qaPost(owner.page, '/api/friends/requests', { userId: other.id }), 'friend request');
    await ok(await qaPost(other.page, `/api/friends/requests/${owner.id}/accept`), 'friend accept');
  }
  const dm = await ok(await qaPost(owner.page, '/api/conversations/direct', { userId: friend.id }), 'dm');
  const dmId = (await dm.json()).id as string;
  for (const [p, body] of [[owner, 'سلام نیلوفر! امشب کاتان؟'], [friend, 'سلام! آره، ساعت ۹ میز می‌سازم.'], [owner, 'عالیه، منم میام 🎲']] as const) {
    await ok(await qaPost(p.page, `/api/conversations/${dmId}/messages`, { body }), 'dm message');
  }
  const g = await ok(await qaPost(owner.page, '/api/groups', { name: 'جمع کاتانی‌ها' }), 'group');
  const gid = (await g.json()).id as string;
  for (const other of [friend, p3]) {
    await ok(await qaPost(owner.page, `/api/groups/${gid}/invites`, { userId: other.id }), 'group invite');
    await ok(await qaPost(other.page, `/api/groups/${gid}/accept`), 'group accept');
  }

  // A club (owner = the viewer, so the moderator menu shows) with members and chat.
  const slug = `qa-meeples-${Date.now() % 100000}`;
  await ok(await qaPost(owner.page, '/api/clubs', { slug, name: 'میپل‌های تهران', description: 'هر پنجشنبه بازی‌های استراتژی؛ تازه‌واردها خوش آمدید.', joinPolicy: 'open' }), 'club');
  for (const p of [friend, p3, p4]) await ok(await qaPost(p.page, `/api/clubs/${slug}/join`), 'club join');
  const club = await (await owner.page.request.get(`/api/clubs/${slug}`)).json() as { conversationId: string | null };
  if (club.conversationId) {
    for (const [p, body] of [[friend, 'کسی پایهٔ آزول امشبه؟'], [p3, 'من هستم، ساعت ۸'], [owner, 'میز رو ساختم، بیاید 🎲'], [p4, 'این پیام تبلیغاتیه، روی لینک بزنید']] as const) {
      await ok(await qaPost(p.page, `/api/conversations/${club.conversationId}/messages`, { body }), 'club message');
    }
  } else console.log('club has no conversation');

  // Ratings for the leaderboard (the viewer included), XP for a level-up, coins for a purchase.
  qaSql(`insert into ratings (user_id, game_id, mode, mu, sigma, games_played)
    select id, 'chess', 'live', 22 + (abs(hashtext(id::text)) % 900) / 100.0, 3.5, 12 + abs(hashtext(id::text)) % 40 from users where status = 'active'
    on conflict (user_id, game_id, mode) do update set mu = excluded.mu, sigma = excluded.sigma, games_played = excluded.games_played`);
  qaSql(`insert into reward_ledger (user_id, rule_id, rule_version, kind, amount, reason, source_key) values ('${owner.id}', 'manual.qa', 1, 'manual', 1000, 'design QA', 'qa-xp-${owner.id}') on conflict do nothing`);
  qaSql(`insert into coin_ledger (user_id, amount, rule_id, reason, source_key) values ('${owner.id}', 5000, 'manual.qa', 'design QA', 'qa-coins-${owner.id}') on conflict do nothing`);

  // Turn tables near their deadline (My-Tables-Urgency): turn-based two-player tables hosted by p4 (the joining seat moves
  // first in these games); the ones where the viewer moves get 25 min, 50 min, 3 h and 10 h left.
  const ids: string[] = [];
  for (const gameId of ['chess', 'othello', 'checkers', 'backgammon']) {
    const r = await qaPost(p4.page, '/api/tables', { gameId, pace: 'turn', turnSeconds: 86400, visibility: 'public', competition: 'friendly', capacity: 2, reminders: false });
    if (r.status() !== 201) { console.log('turn table failed', gameId, r.status(), (await r.text()).slice(0, 160)); continue; }
    const id = (await r.json()).id as string;
    await qaPost(owner.page, `/api/tables/${id}/join`);
    for (const p of [owner, p4]) await qaPost(p.page, `/api/tables/${id}/ready`, { ready: true });
    ids.push(id);
  }
  await owner.page.waitForTimeout(1500);
  const mine = (await (await owner.page.request.get('/api/me/tables')).json() as { items: { id: string; isMyTurn: boolean }[] }).items.filter((t) => ids.includes(t.id) && t.isMyTurn);
  mine.forEach((t, i) => qaSql(`update scheduled_deadlines set due_at = now() + interval '${[25, 50, 180, 600][i]} minutes' where table_id = '${t.id}' and deadline_key = 'turn' and status = 'pending'`));
  console.log('urgent turn tables', mine.length);

  // Payments: the admin prices the monthly plan; a separate account pays once and fails once through the fake gateway.
  const plans = await (await admin.page.request.get('/api/admin/plans')).json() as { items: { id: string; key: string }[] };
  const monthly = plans.items.find((p) => p.key === 'premium-monthly')!;
  await ok(await admin.page.request.patch(`/api/admin/plans/${monthly.id}`, { headers: QA_HDR, data: { priceAmount: 990_000, active: true, reason: 'قیمت آزمایشی QA' } }), 'price plan');
  const payer = await qaAccount(browser, 'پیام');
  const pay = async (p: Page, decision: 'paid' | 'failed') => {
    const c = await (await ok(await qaPost(p, '/api/subscriptions/checkout', { planId: monthly.id }), 'checkout')).json() as { orderId: string; redirectUrl: string };
    const authority = new URL(c.redirectUrl).searchParams.get('authority')!;
    const d = await (await ok(await qaPost(p, `/api/payments/fake/${encodeURIComponent(authority)}/decision`, { decision }), 'decision')).json() as { callbackUrl: string };
    await p.request.get(d.callbackUrl, { maxRedirects: 0 }); // the callback verifies server-side, then redirects to the result page
    return `/payments/result?order=${encodeURIComponent(c.orderId)}`;
  };
  const payerStorage = await store(payer, 'payer');
  tables['Payment-Failed-Mobile'] = { url: await pay(payer.page, 'failed'), storage: payerStorage };
  tables['Payment-Success-Mobile'] = { url: await pay(payer.page, 'paid'), storage: payerStorage };
  await admin.page.request.patch(`/api/admin/plans/${monthly.id}`, { headers: QA_HDR, data: { active: false, reason: 'پایان آزمون QA' } });

  // Wait for the worker to start the tournament (round one seated).
  let status = '';
  for (let i = 0; i < 90 && status !== 'running'; i++) {
    const t = await (await owner.page.request.get(`/api/tournaments/${tid}`)).json() as { status?: string; tournament?: { status: string } };
    status = t.status ?? t.tournament?.status ?? '';
    if (status !== 'running') await owner.page.waitForTimeout(2000);
  }
  console.log('tournament status', status);

  // The stored session keeps localStorage: let the app record the new level now, so only Celebration-LevelUp (which resets
  // the record) shows the level-up dialog, not every page captured with this account.
  await owner.page.goto('/'); await owner.page.locator('dialog.celebrate').waitFor({ timeout: 15_000 }).catch(() => undefined);
  await owner.page.keyboard.press('Escape');
  const os = await store(owner, 'owner');
  const map: Record<string, string> = {
    'Profile-Public-Desktop': `/users/${friend.id}`, 'Profile-Public-Mobile': `/users/${friend.id}`, 'Profile-Public-Mobile-Dark': `/users/${friend.id}`,
    'Group-Desktop': `/groups/${gid}`, 'DM-Desktop': `/messages/${dmId}`, 'DM-Thread-Mobile': `/messages/${dmId}`,
    'Club-Desktop': `/clubs/${slug}`, 'Club-Mobile': `/clubs/${slug}`, 'Club-Chat-Moderation-Desktop': `/clubs/${slug}`, 'Club-Chat-Report-Desktop': `/clubs/${slug}`,
    'Tournament-Desktop': `/tournaments/${tid}`, 'Tournament-Phone': `/tournaments/${tid}`,
    'Ranking-Desktop': '/ranking?game=chess', 'Ranking-Mobile': '/ranking?game=chess',
    'My-Tables-Urgency-Mobile': '/tables/mine', 'Celebration-LevelUp-Mobile': '/',
    'Shop-Item-Sheet-Mobile': '/shop', 'Avatar-Builder-Mobile-Buy': '/me/avatar'
  };
  for (const [k, url] of Object.entries(map)) tables[k] = { url, storage: os };
  for (const x of [admin, owner, friend, p3, p4, payer]) await x.ctx.close();
  writeFileSync('design/qa/tables.json', JSON.stringify(tables));
});
