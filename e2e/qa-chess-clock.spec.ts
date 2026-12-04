import { writeFileSync } from 'node:fs';
import { expect, test, type Browser, type Page } from '@playwright/test';
import { player } from './helpers.ts';

/** Chess v1.3 clock QA (/bgv-chess-qa §3, C1/C2/C4/C5) → design/qa/chess/clock-v13.json. QA tooling only. */
test.describe.configure({ mode: 'serial', timeout: 300_000 });
const VP = { width: 1440, height: 900 };
const out: Record<string, unknown> = {};
const save = () => writeFileSync('design/qa/chess/clock-v13.json', JSON.stringify(out, null, 2));

const square = (p: Page, n: string) => p.locator(`.ch-board button[aria-label^="${n}،"]`);
async function move(p: Page, from: string, to: string) {
  await square(p, from).click();
  await expect(square(p, to)).toHaveAttribute('aria-label', /حرکت به اینجا|زدن/);
  await square(p, to).click();
}
type Snap = { game: { clocks: { left: number[]; since: string; running: number | null; initialMs: number; first?: boolean } | null; deadline: { dueAt: string } | null } };
const snap = (p: Page, id: string) => p.evaluate(async (i) => (await fetch(`/api/tables/${i}`, { credentials: 'same-origin' })).json(), id) as Promise<Snap>;

async function friendGame(browser: Browser, clock: string) {
  const [w, b] = [await player(browser, VP, 'Ava'), await player(browser, VP, 'نیلوفر')];
  let id = '';
  w.on('response', (r) => { const m = /\/api\/tables\/([0-9a-f-]{36})/.exec(r.url()); if (m && !id) id = m[1]!; });
  await w.goto('/games/chess/new');
  await w.getByRole('radiogroup', { name: 'نوع بازی' }).getByRole('radio', { name: 'با دوست' }).click();
  await w.getByRole('radiogroup', { name: 'رنگ شما' }).getByRole('radio', { name: 'سفید' }).click();
  const moreBtn = w.getByRole('button', { name: 'زمان‌های بیشتر' });
  await w.waitForTimeout(300);
  if (/\+[1-9]/.test(clock) && await moreBtn.isVisible()) await moreBtn.click();
  const [m, i] = clock.split('+');
  const fa = (n: string) => Number(n).toLocaleString('fa-IR');
  const label = i === '0' ? new RegExp(String.raw`^${fa(m!)}\s*دقیقه$`) : new RegExp(String.raw`^${fa(m!)}\s*\+\s*${fa(i!)}$`);
  const order = ['1+0', '1+1', '3+0', '5+0', '3+2', '5+3', '10+0', '10+5']; // ROWS in ChessLobby.tsx, «زمان‌های بیشتر» open
  const tiles = w.locator('.chl-tile');
  await (/\+[1-9]/.test(clock) ? tiles.nth(order.indexOf(clock)) : tiles.filter({ hasText: label })).click();
  await w.getByRole('button', { name: 'بازی کن' }).click();
  const invite = (await w.getByRole('textbox', { name: 'لینک دعوت' }).inputValue()).replace(/^https?:\/\/[^/]+/, '');
  id ||= /tables\/([0-9a-f-]{36})/.exec(invite)?.[1] ?? '';
  await b.goto(invite);
  await b.getByRole('button', { name: 'پیوستن به میز' }).click();
  await expect(w.locator('.ch-board')).toBeVisible();
  await expect(b.locator('.ch-board')).toBeVisible();
  expect(id).not.toBe('');
  return { w, b, id };
}
const close = async (...ps: Page[]) => { for (const p of ps) await p.context().close(); };

for (const [clock, cls, firstS] of [['1+0', 'bullet', 15], ['3+2', 'blitz', 20], ['10+0', 'rapid', 30]] as const) {
  test(`C1 ${clock}: bank waits for the first move; first-move countdown ${firstS}s`, async ({ browser }) => {
    const { w, b, id } = await friendGame(browser, clock);
    const s0 = await snap(w, id);
    const due = s0.game.deadline ? Date.parse(s0.game.deadline.dueAt) - Date.parse(s0.game.clocks!.since) : null;
    await w.waitForTimeout(2000);
    const s1 = await snap(w, id);
    out[`C1_${cls}`] = { before: s0.game.clocks, dueInMsFromSince: due, after2s: s1.game.clocks, expectFirstS: firstS,
      pass: !!s0.game.clocks?.first && s0.game.clocks.left[0] === s0.game.clocks.initialMs && s1.game.clocks!.left[0] === s0.game.clocks.initialMs && due !== null && Math.abs(due - firstS * 1000) < 1500 };
    if (clock === '3+2') {
      await move(w, 'e2', 'e4'); await move(b, 'e7', 'e5');
      await w.waitForTimeout(800);
      const a = await snap(w, id);
      await w.waitForTimeout(1500);
      await move(w, 'g1', 'f3');
      await w.waitForTimeout(800);
      const c = await snap(w, id);
      const used = Date.parse(c.game.clocks!.since) - Date.parse(a.game.clocks!.since);
      out.C2_3plus2 = { afterFirstMoves: a.game.clocks, afterWhiteSecond: c.game.clocks, whiteUsedMs: used, pass: c.game.clocks!.left[0]! > a.game.clocks!.left[0]! - used + 1500 };
      // C5: both browsers show the same clock text (within display rounding).
      const tw = await w.getByRole('timer').first().getAttribute('aria-label');
      const tb = await b.getByRole('timer').first().getAttribute('aria-label');
      const tw2 = await w.getByRole('timer').nth(1).getAttribute('aria-label');
      const tb2 = await b.getByRole('timer').nth(1).getAttribute('aria-label');
      out.C5 = { white: [tw, tw2], black: [tb, tb2], pass: new Set([tw, tw2]).size === new Set([tw, tw2, tb, tb2]).size };
      // C4: own connection lost → clock keeps running, state shown as off/stale.
      await b.context().setOffline(true);
      await b.waitForTimeout(6000);
      await w.waitForTimeout(3000);
      const timerCls = await w.locator('[role="timer"]').evaluateAll((els) => els.map((e) => `${e.className} ${e.getAttribute('data-state') ?? ''}`));
      const sw = await snap(w, id);
      out.C4 = { offlineTimerClasses: timerCls, serverRunning: sw.game.clocks!.running, pass: sw.game.clocks!.running !== null && timerCls.some((c) => c.split(" ").includes("off")) };
      await b.context().setOffline(false);
    }
    save();
    await close(w, b);
  });
}

test('C2 1+0: no increment', async ({ browser }) => {
  const { w, b, id } = await friendGame(browser, '1+0');
  await move(w, 'e2', 'e4'); await move(b, 'e7', 'e5');
  await w.waitForTimeout(800);
  const a = await snap(w, id);
  await w.waitForTimeout(1500);
  await move(w, 'g1', 'f3');
  await w.waitForTimeout(800);
  const c = await snap(w, id);
  const used = Date.parse(c.game.clocks!.since) - Date.parse(a.game.clocks!.since);
  out.C2_1plus0 = { before: a.game.clocks, after: c.game.clocks, whiteUsedMs: used, pass: Math.abs(c.game.clocks!.left[0]! - (a.game.clocks!.left[0]! - used)) < 400 };
  save();
  await close(w, b);
});

test('A1–A2: labelled squares, live regions, keyboard select and review', async ({ browser }) => {
  const { w, b } = await friendGame(browser, '5+0');
  const labels = await w.locator('.ch-board button').evaluateAll((els) => els.map((e) => e.getAttribute('aria-label') ?? ''));
  const live = await w.locator('[aria-live]').count();
  await square(w, 'e2').focus();
  await w.keyboard.press('Enter');
  const enterSelects = /حرکت به اینجا/.test((await square(w, 'e4').getAttribute('aria-label')) ?? '');
  await square(w, 'e4').focus();
  await w.keyboard.press('Enter');
  await move(b, 'e7', 'e5');
  await move(w, 'g1', 'f3');
  await expect(w.locator('.ch-moves').first()).toContainText('Nf3');
  await w.locator('.ch-board button').first().focus();
  await w.keyboard.press('ArrowLeft');
  const reviewing = await w.locator('.ch-moves [aria-current], .ch-moves .is-cur, .ch-moves .is-current').first().textContent().catch(() => null);
  await w.keyboard.press('Escape');
  out.A = { squares: labels.length, allLabelled: labels.length === 64 && labels.every((l) => /^[a-h][1-8]،/.test(l)), liveRegions: live, enterSelects, arrowReview: reviewing,
    pass: labels.length === 64 && live > 0 && enterSelects };
  save();
  await close(w, b);
});
