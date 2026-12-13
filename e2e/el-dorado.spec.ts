import { expect, test, type Page } from '@playwright/test';
import { motionLog, player, recordMotion, pickPlayers } from './helpers.ts';

// «راه الدورادو» end to end: the tutorial (water, split jungle points, buy, refill, rubble, arrive, end of round) and a full three-player race.
test.describe.configure({ mode: 'serial', timeout: 900_000 });
const GAME = 'el-dorado';
const RESULT = /بردید|باختید|مساوی/;
const shot = (project: string, name: string) => `docs/evidence/games/${GAME}/${project}-${name}.png`;
const only = (name: string) => test.skip(!['mobile-360', 'desktop-1440'].includes(name), 'game flows run at 360 and 1440');

test('interactive tutorial: water, jungle, buy, rubble, arrive', async ({ browser }, info) => {
  only(info.project.name);
  const p = await player(browser, info.project.use.viewport ?? null, 'نوآموز');
  await p.goto(`/games/${GAME}`);
  await p.getByRole('button', { name: 'آموزش تعاملی' }).click();
  for (const step of ['۱', '۲', '۳', '۴', '۵', '۶', '۷', '۸']) {
    const label = p.getByText(new RegExp(`آموزش: مرحله ${step} از ۸`));
    await expect(label).toBeVisible();
    if (step === '۲') await p.screenshot({ path: shot(info.project.name, 'tutorial-move'), fullPage: true });
    // Rubble is paid with cards: mark the first hand card (the sailor) «برای آوار» before the hex lights up.
    if (step === '۶') await p.locator('.ed-me .ed-mini', { hasText: 'برای آوار' }).first().click();
    for (let i = 0; i < 3 && (await label.count()); i++) {
      const h = p.locator('.ed .ed-hint:not([disabled]), .tbl-barslot .ed-hint:not([disabled])').first();
      if (!(await h.count())) break;
      await h.click();
      // A click either selects a card (label stays) or sends the step's move (label goes); wait briefly to tell which.
      await expect.poll(() => label.count(), { timeout: 1500 }).toBe(0).catch(() => undefined);
    }
  }
  await expect(p.getByRole('heading', { name: 'آموزش کامل شد' })).toBeVisible();
  await p.context().close();
});

const BUY = ['پیشگام', 'راه‌گشا', 'ماجراجو', 'ناخدا', 'پیشاهنگ', 'همه‌کاره'];
/** Clicks a lit hex in a higher row than the pawn (rows grow toward El Dorado); false when none. */
async function advance(p: Page, row: number) {
  const lit = p.locator('.ed .ed-hex--can, .tbl-barslot .ed-hex--can');
  for (let i = 0; i < await lit.count(); i++) {
    const hex = Number(await lit.nth(i).getAttribute('data-hex'));
    if (Math.floor(hex / 6) > row) { await lit.nth(i).click(); return true; }
  }
  return false;
}

async function turn(p: Page, n: number): Promise<boolean> {
  const game = p.locator('.ed');
  const end = p.locator('.ed, .tbl-dock, .tbl-barslot').getByRole('button', { name: 'پایان نوبت', exact: true });
  if (!(await end.count())) return false;
  // The mover is this page's own seat (only the mover has «پایان نوبت»): the frame's own bar / seat cards carry data-turn.
  const mover = p.locator('.gf-bar[data-turn], .gf-seat[data-turn], .tbl-rail .bgv-pcard.is-turn');
  if (!(await mover.count())) return false; // between turns no seat is marked
  const seat = Number(await mover.first().getAttribute('data-seat'));
  const row = Math.floor(Number(await game.locator(`circle[data-seat="${seat}"]`).getAttribute('data-hex')) / 6);
  if (await advance(p, row)) return true;
  const cards = game.locator('.ed-hand .ed-pick:not([disabled])');
  for (let i = 0; i < await cards.count(); i++) {
    await cards.nth(i).click();
    if (await advance(p, row)) return true;
    await cards.nth(i).click();
  }
  if (n % 2 === 0) for (const name of BUY) {
    const buy = game.locator('.ed-buy.is-can:not([disabled])').filter({ hasText: name });
    if (await buy.count()) { await buy.first().click(); return true; }
  }
  const dump = p.locator('.ed, .tbl-dock, .tbl-barslot').getByRole('button', { name: 'پایان نوبت و دور ریختن دست' });
  await (await dump.count() ? dump : end).click({ timeout: 5000 }).catch(() => undefined); // an earlier click may already have ended the turn
  return true;
}

test('three players race to the result', async ({ browser }, info) => {
  only(info.project.name);
  const vp = info.project.use.viewport ?? null;
  const pages = [await player(browser, vp, 'Ava'), await player(browser, vp, 'بهار'), await player(browser, vp, 'Cyrus')];
  const [host] = pages as [Page, Page, Page];
  await host.goto(`/games/${GAME}/new`);
  await host.getByRole('radiogroup', { name: 'حالت بازی' }).getByRole('radio', { name: 'زنده', exact: true }).click();
  await pickPlayers(host, 3);
  await host.getByRole('button', { name: 'ساخت میز' }).first().click();
  const invite = (await host.getByRole('textbox', { name: 'لینک دعوت' }).inputValue()).replace(/^https?:\/\/[^/]+/, '');
  for (const g of pages.slice(1)) { await g.goto(invite); await g.getByRole('button', { name: 'پیوستن به میز' }).click(); }
  await pages[0]!.getByRole('button', { name: 'آماده‌ام' }).click(); // joiners already sit ready
  await expect(host.locator('.ed-board')).toBeVisible();

  for (let n = 0; n < 4000; n++) {
    if (await host.getByRole('heading', { name: RESULT }).count()) break;
    let acted = false;
    for (const p of pages) {
      const before = await p.locator('.ed').getAttribute('data-seq');
      if (!(await turn(p, n))) continue;
      await expect.poll(() => p.locator('.ed').getAttribute('data-seq'), { timeout: 10_000 }).not.toBe(before);
      if (n === 30) for (const [i, q] of pages.entries()) await q.screenshot({ path: shot(info.project.name, `mid-${i}`), fullPage: true });
      acted = true;
      break;
    }
    if (!acted) await host.waitForTimeout(100);
  }
  for (const p of pages) await expect(p.getByRole('heading', { name: RESULT })).toBeVisible();
  await host.screenshot({ path: shot(info.project.name, 'result'), fullPage: true });
  for (const p of pages) await p.context().close();
});

test('undo window: the pawn moves and the played card leaves the hand at once, undo brings both back', async ({ browser }, info) => {
  only(info.project.name);
  const p = await player(browser, info.project.use.viewport ?? null, 'نوآموز');
  await recordMotion(p);
  await p.goto(`/games/${GAME}`);
  await p.getByRole('button', { name: 'آموزش تعاملی' }).click();
  await expect(p.getByText(/آموزش: مرحله ۱ از/)).toBeVisible();
  await p.evaluate(() => localStorage.setItem('bg.undoMs', '4000'));
  await p.waitForTimeout(800);
  const hand = p.locator('.ed-hand .ed-slot');
  const n = await hand.count();
  const pawn = p.locator('.ed circle[data-seat="0"]'); // the art is an image; this ring carries the position
  const start = await pawn.getAttribute('data-hex');
  await p.locator('.ed-hand .ed-hint').click();
  const target = p.locator('.ed-hex.ed-hint');
  const to = await target.getAttribute('data-hex');
  await motionLog(p);
  await target.click();
  await expect(p.getByRole('button', { name: 'انصراف', exact: true })).toBeVisible();
  await expect(pawn).toHaveAttribute('data-hex', to!);
  await expect(hand).toHaveCount(n - 1);
  await p.waitForTimeout(700);
  expect((await motionLog(p)).some((m) => m.ghost === 'exit')).toBe(true);
  await p.getByRole('button', { name: 'انصراف', exact: true }).click();
  await expect(pawn).toHaveAttribute('data-hex', start!);
  await expect(hand).toHaveCount(n);
  await p.waitForTimeout(700);
  expect((await motionLog(p)).some((m) => m.ghost === 'fly')).toBe(true);
  await p.context().close();
});
