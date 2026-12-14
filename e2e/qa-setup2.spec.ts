// Design-QA setup (states), after qa-setup: appends screen-id keys to design/qa/tables.json ({ url, storage, opponent? }),
// read by e2e/design-qa.spec.ts. Every state that needs a running game gets its own in-progress table:
// - Table-Result-*: chess against a bot, resigned at once (finished).
// - Turn-*: one six-player uno table against bots each, parked on the viewer's turn (design-qa sets the time left).
// - Chat-*, Msg-Menu-*, Mention-Compose, Hud-Bubbles: a turn-based uno table between two people with chat (nothing
//   times out); a third account watches it for the Spectator screens.
// - Table-OpponentOffline: a live two-player uno table, parked; design-qa opens and closes the opponent (`opponent`).
// - Table-ConnectionLost: the viewer's own live table (bot uno), set offline by design-qa.
import { readFileSync, writeFileSync } from 'node:fs';
import { randomUUID } from 'node:crypto';
import { test, expect, type BrowserContext } from '@playwright/test';
import { parkTable, qaAccount, qaPost } from './helpers.ts';
test.skip(!process.env.BGV_QA_SETUP, 'design-QA setup: run with BGV_QA_SETUP=1 (see design/qa/README.md)');

const OUT = 'design/qa/app';
type Entry = { url: string; storage: string; opponent?: string };

test('qa state tables', async ({ browser }) => {
  test.setTimeout(15 * 60_000);
  const tables: Record<string, Entry> = JSON.parse(readFileSync('design/qa/tables.json', 'utf8'));
  const save = async (ctx: BrowserContext, key: string) => { const storage = `${OUT}/.storage-${key}.json`; await ctx.storageState({ path: storage }); return storage; };

  // Finished game: chess against a bot, resigned at once.
  const f = await qaAccount(browser, 'مینا');
  const bot = await qaPost(f.page, '/api/tables/bot', { gameId: 'chess', level: 'easy', playerCount: 2 });
  expect(bot.status()).toBe(201);
  const fid = (await bot.json()).id as string;
  const snap = await (await f.page.request.get(`/api/tables/${fid}`)).json();
  const res = await qaPost(f.page, `/api/tables/${fid}/commands`, { commandId: randomUUID(), expectedRevision: snap.game.revision, action: { type: 'resign' } });
  expect(res.status()).toBe(200);
  const fin = { url: `/tables/${fid}`, storage: await save(f.ctx, 'finished') };
  for (const k of ['Table-Result-Mobile', 'Table-Result-Desktop']) tables[k] = fin;
  await f.ctx.close();

  // Turn clock states (and the own-connection-lost screen): a live uno table against five bots each, on the viewer's turn.
  for (const k of ['Turn-Start-Mobile', 'Turn-Warn-Mobile', 'Turn-Critical-Mobile', 'Turn-Timeout-Mobile', 'Table-ConnectionLost-Mobile']) {
    const a = await qaAccount(browser, 'مینا');
    const r = await qaPost(a.page, '/api/tables/bot', { gameId: 'uno', level: 'easy', playerCount: 6 });
    expect(r.status(), `${k} bot table`).toBe(201);
    const id = (await r.json()).id as string;
    await parkTable(a.page, id, { myTurn: true });
    tables[k] = { url: `/tables/${id}`, storage: await save(a.ctx, k) };
    await a.ctx.close();
  }

  // Chat table: two people, turn-based (does not time out), a few messages each; a spectator watches it.
  const a = await qaAccount(browser, 'مینا');
  const b = await qaAccount(browser, 'نیلوفر');
  const t = await qaPost(a.page, '/api/tables', { gameId: 'uno', pace: 'turn', turnSeconds: 86400, visibility: 'public', competition: 'friendly', capacity: 2, reminders: false });
  expect(t.status(), await t.text()).toBe(201);
  const id = (await t.json()).id as string;
  expect((await qaPost(b.page, `/api/tables/${id}/join`)).status()).toBeLessThan(300);
  for (const p of [a, b]) await qaPost(p.page, `/api/tables/${id}/ready`, { ready: true });
  for (const [p, body] of [[b, 'سلام! آماده‌ای؟'], [a, 'آره، شروع کنیم 🎲'], [b, 'قول می‌دم آسون نگیرم 😄'], [a, 'منم همین‌طور!']] as const) {
    expect((await qaPost(p.page, `/api/tables/${id}/chat`, { body })).status(), 'table chat').toBeLessThan(300);
  }
  const chat: Entry = { url: `/tables/${id}`, storage: await save(a.ctx, 'chat'), opponent: await save(b.ctx, 'chat-opponent') };
  for (const k of ['Chat-Docked-Desktop', 'Chat-Sheet-Mobile', 'Chat-Sheet-Mobile-Dark', 'Msg-Menu-Others-Mobile', 'Msg-Menu-Mine-Mobile', 'Mention-Compose-Mobile', 'Hud-Bubbles-Mobile']) tables[k] = chat;
  const c = await qaAccount(browser, 'آرش');
  const spec = { url: `/tables/${id}`, storage: await save(c.ctx, 'spectator') };
  for (const k of ['Table-Spectator-Mobile', 'Chat-Spectator-Mobile']) tables[k] = spec;
  for (const x of [a, b, c]) await x.ctx.close();

  // Opponent offline: a live two-player table where the opponent is to move (their clock keeps running).
  const h = await qaAccount(browser, 'مینا');
  const g = await qaAccount(browser, 'سارا');
  const o = await qaPost(h.page, '/api/tables', { gameId: 'uno', pace: 'live', turnSeconds: 60, visibility: 'public', competition: 'friendly', capacity: 2, reminders: false });
  expect(o.status(), await o.text()).toBe(201);
  const oid = (await o.json()).id as string;
  await qaPost(g.page, `/api/tables/${oid}/join`);
  for (const p of [h, g]) await qaPost(p.page, `/api/tables/${oid}/ready`, { ready: true });
  await parkTable(h.page, oid);
  const s = await (await h.page.request.get(`/api/tables/${oid}`)).json() as { table: { mySeat: number }; game: { pendingSeats: number[] } };
  const [viewer, opponent] = s.game.pendingSeats.includes(s.table.mySeat) ? [g, h] : [h, g]; // the viewer waits, the opponent is on turn
  tables['Table-OpponentOffline-Mobile'] = { url: `/tables/${oid}`, storage: await save(viewer.ctx, 'offline-viewer'), opponent: await save(opponent.ctx, 'offline-opponent') };
  for (const x of [h, g]) await x.ctx.close();

  writeFileSync('design/qa/tables.json', JSON.stringify(tables));
  console.log('QA_TABLES2', Object.keys(tables).length);
});
